<?php
namespace ChatFlow\Laravel\Submissions;

use ChatFlow\Laravel\Fields\Registry;
use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Support\Error;
use Illuminate\Database\Query\Builder;
use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

/** Only the authenticated session and completed inbox detail ever receive upload IDs. */
final class Uploads {
	public const MAX_FIELDS = 6;
	public const MAX_BYTES = 5242880;
	private const TYPES = array( 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png', 'pdf' => 'application/pdf' );

	public static function enabled(): bool {
		return in_array( 'file_upload', Registry::enabledTypes(), true );
	}

	public static function limit(): int {
		$limit = self::MAX_BYTES;
		foreach ( array( 'upload_max_filesize' => 0, 'post_max_size' => 65536 ) as $setting => $overhead ) {
			$bytes = ini_parse_quantity( (string) ini_get( $setting ) );
			if ( $bytes > 0 ) {
				$limit = min( $limit, max( 1, $bytes - $overhead ) );
			}
		}
		return $limit;
	}

	private static function disk(): FilesystemAdapter {
		$root = storage_path( 'chatflow-private' );
		$public = realpath( public_path() );
		$storage = realpath( storage_path() );
		if ( ! $public || ! $storage || is_link( $root ) || str_starts_with( $storage . '/', $public . '/' ) ) {
			throw new \RuntimeException( 'Private storage unavailable.' );
		}
		return Storage::build( array( 'driver' => 'local', 'root' => $root, 'visibility' => 'private', 'directory_visibility' => 'private' ) );
	}

	private static function valid( UploadedFile $file, string $extension, array $rules ): bool {
		$mime = self::TYPES[ $extension ] ?? null;
		if ( ! $mime || ! $file->isValid() || $file->getSize() < 1 || $file->getSize() > min( self::limit(), $rules['maxBytes'] ?? self::MAX_BYTES )
			|| ( ! empty( $rules['mimeTypes'] ) && ! in_array( $mime, $rules['mimeTypes'], true ) )
			|| $mime !== ( new \finfo( FILEINFO_MIME_TYPE ) )->file( $file->getPathname() ) ) {
			return false;
		}
		$bytes = $file->get();
		if ( 'pdf' === $extension ) {
			if ( ! preg_match( '/\A%PDF-(?:1\.[0-7]|2\.0)[\r\n]/', $bytes ) || ! preg_match( '/startxref\s+(\d+)\s+%%EOF\s*\z/', $bytes, $match ) ) {
				return false;
			}
			$offset = (int) $match[1];
			return $offset > 0 && $offset < strlen( $bytes ) && preg_match( '/\G(?:xref\s|\d+\s+\d+\s+obj\s*<<[^>]*\/Type\s*\/XRef\b)/', $bytes, $unused, 0, $offset )
				&& preg_match( '~/Root\s+\d+\s+\d+\s+R\b~', $bytes )
				&& ! preg_match( '~/(?:JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia)\b~i', $bytes );
		}
		$size = @getimagesizefromstring( $bytes );
		return $size && $size['mime'] === $mime && $size[0] * $size[1] <= 16000000
			&& str_ends_with( $bytes, 'png' === $extension ? "IEND\xaeB\x60\x82" : "\xff\xd9" )
			&& function_exists( 'imagecreatefromstring' ) && false !== @imagecreatefromstring( $bytes );
	}

	private static function pending( array $session ): Builder {
		return Database::query( 'uploads' )->where( 'session_uuid', $session['public_id'] )->where( 'form_id', $session['form_id'] )
			->where( 'form_version', $session['form_version'] )->whereNull( 'submission_id' )->where( 'expires_at', '>', Database::now() );
	}

	/** Called with the active session locked. Keep its saved file until a replacement answer commits. */
	public static function store( array $session, Form $form, string $field, UploadedFile $file, string $uuid ): array|Error {
		$step = array_column( $form->schema()['steps'], null, 'id' )[ $field ] ?? null;
		if ( ! self::enabled() || 'file_upload' !== ( $step['type'] ?? null ) ) {
			return Database::error( 'cff_upload_field', 'Select a configured upload field.', 422 );
		}
		$extension = strtolower( $file->getClientOriginalExtension() );
		if ( ! self::valid( $file, $extension, $step['validation'] ?? array() ) ) {
			return Database::error( 'cff_upload_invalid', 'Check the file type and size.', 422 );
		}
		$saved = Database::decode( $session['context'] )['_answers'][ $step['key'] ] ?? '';
		self::discard( self::pending( $session )->where( 'field_id', $field )->where( 'uuid', '!=', $saved ?: $uuid ) );
		// Each question can have a saved answer and one replacement awaiting its PATCH.
		if ( self::pending( $session )->count() >= 2 * self::MAX_FIELDS ) {
			return Database::error( 'cff_upload_limit', 'Upload limit reached.', 429 );
		}
		Database::query( 'uploads' )->insert( array(
			'uuid' => $uuid, 'session_uuid' => $session['public_id'], 'form_id' => $form->id(), 'form_version' => $form->version(),
			'field_id' => $field, 'extension' => $extension, 'expires_at' => min( $session['expires_at'], gmdate( 'Y-m-d H:i:s', time() + 3600 ) ),
		) );
		if ( ! self::disk()->put( $uuid, $file->get(), 'private' ) ) {
			return Database::error( 'cff_storage_error', 'The file could not be stored.', 503 );
		}
		return array( 'uploadId' => $uuid, 'name' => 'attachment.' . $extension, 'bytes' => $file->getSize(), 'mime' => self::TYPES[ $extension ] );
	}

	/** Validate the entire replay and claim only on a clean submit, in the submission transaction. */
	public static function sync( Form $form, array $session, array $answers, ?int $submission, bool $close ): ?Error {
		$previous = Database::decode( $session['context'] )['_answers'] ?? array();
		$removed = array();
		$keep = array();
		foreach ( $form->schema()['steps'] as $step ) {
			if ( 'file_upload' !== $step['type'] ) {
				continue;
			}
			$old = $previous[ $step['key'] ] ?? null;
			if ( $old && $old !== ( $answers[ $step['key'] ] ?? null ) ) {
				$removed[] = $old;
			}
			if ( ! isset( $answers[ $step['key'] ] ) ) {
				continue;
			}
			$id = $answers[ $step['key'] ];
			$file = self::enabled() ? self::pending( $session )->where( 'uuid', $id )->lockForUpdate()->first() : null;
			if ( ! $file || $file->field_id !== $step['id'] || ! self::disk()->exists( $id ) ) {
				return Database::error( 'cff_upload_owner', 'Select an owned upload.', 422 );
			}
			$keep[] = $id;
		}
		if ( $keep && ( $submission || ! $close ) ) {
			// The locked rows may cross the expiry boundary during this transaction.
			Database::query( 'uploads' )->whereIn( 'uuid', $keep )->update( array(
				'submission_id' => $submission,
				'expires_at' => $submission ? null : $session['expires_at'],
			) );
		}
		// An earlier PATCH can arrive after a newer file has been staged.
		if ( $close ) {
			self::discard( self::pending( $session ) );
		} elseif ( $removed ) {
			self::discard( self::pending( $session )->whereIn( 'uuid', $removed ) );
		}
		return null;
	}

	public static function discardSubmission( int $id, array $sessions ): void {
		self::discard( Database::query( 'uploads' )->where( 'submission_id', $id )->orWhereIn( 'session_uuid', $sessions ) );
	}

	/** Mark unavailable now. A failed unlink remains eligible for the next sweep. */
	public static function discard( Builder $query ): void {
		$ids = $query->lockForUpdate()->pluck( 'uuid' )->all();
		if ( $ids ) {
			Database::query( 'uploads' )->whereIn( 'uuid', $ids )->update( array( 'expires_at' => Database::now(), 'submission_id' => null ) );
			Database::afterCommit( static fn() => self::purge( $ids ) );
		}
	}

	private static function purge( array $ids ): void {
		try {
			$disk = self::disk();
			foreach ( $ids as $id ) {
				if ( $disk->delete( $id ) ) {
					Database::query( 'uploads' )->where( 'uuid', $id )->delete();
				}
			}
		} catch ( \Throwable ) {
			report( new \RuntimeException( 'ChatFlow private file cleanup failed.' ) );
		}
	}

	public static function sweep(): void {
		Database::query( 'uploads' )->where( 'expires_at', '<=', Database::now() )->chunkById( 100, static function ( $rows ) {
			Database::transaction( static function () use ( $rows ) {
				self::discard( Database::query( 'uploads' )->whereIn( 'uuid', $rows->pluck( 'uuid' ) )->where( 'expires_at', '<=', Database::now() ) );
			} );
		}, 'uuid' );

		// A process may have stopped after writing a file but before committing its row.
		if ( ! is_dir( storage_path( 'chatflow-private' ) ) ) {
			return;
		}
		$disk = self::disk();
		$batch = array();
		foreach ( new \DirectoryIterator( $disk->path( '' ) ) as $file ) {
			$id = $file->getFilename();
			if ( Str::isUuid( $id ) && $file->isFile() && $file->getMTime() < time() - 3600 ) {
				$batch[] = $id;
				if ( count( $batch ) >= 200 ) {
					self::removeOrphans( $disk, $batch );
					$batch = array();
				}
			}
		}
		self::removeOrphans( $disk, $batch );
	}

	private static function removeOrphans( FilesystemAdapter $disk, array $ids ): void {
		if ( $ids ) {
			$known = Database::query( 'uploads' )->whereIn( 'uuid', $ids )->pluck( 'uuid' )->all();
			$disk->delete( array_diff( $ids, $known ) );
		}
	}

	public static function download( string $uuid ): Response {
		$file = self::enabled() ? Database::query( 'uploads' )->where( 'uuid', $uuid )->whereNotNull( 'submission_id' )->first() : null;
		if ( ! $file || ! Database::query( 'submissions' )->where( 'id', $file->submission_id )->where( 'status', 'completed' )->exists() || ! self::disk()->exists( $uuid ) ) {
			abort( 404 );
		}
		return self::disk()->download( $uuid, 'attachment.' . $file->extension, array( 'Content-Type' => 'application/octet-stream', 'X-Content-Type-Options' => 'nosniff' ) );
	}
}
