<?php
namespace ChatFlow\Laravel\Support;

use Illuminate\Database\DeadlockException;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;

/** Transaction and JSON helpers with the same surface as the plugin's Submissions\Database. */
final class Database {
	private const ATTEMPTS = 3;

	/** Table name with the configured prefix. */
	public static function table( string $name ): string {
		return (string) config( 'chatflow.table_prefix', 'cff_' ) . $name;
	}

	/** @return \Illuminate\Database\Query\Builder */
	public static function query( string $name ) {
		return DB::table( self::table( $name ) );
	}

	/**
	 * Runs $callback in a transaction, again when the database ended it for a deadlock or lock
	 * conflict. A returned Error rolls back and is returned. Throwables roll back and become a
	 * 500 storage error.
	 *
	 * @template T
	 * @param callable():T $callback
	 * @return T|Error
	 */
	public static function transaction( callable $callback ): mixed {
		$failed = null;
		try {
			return DB::transaction(
				static function () use ( $callback, &$failed ) {
					$result = $callback();
					if ( Error::is( $result ) ) {
						$failed = $result;
						throw new RollbackSignal();
					}
					return $result;
				},
				self::ATTEMPTS
			);
		} catch ( RollbackSignal ) {
			return $failed;
		} catch ( \Throwable $e ) {
			if ( $e instanceof DeadlockException && DB::transactionLevel() > 0 ) {
				// The transaction around this one is gone as well: that one runs again.
				throw $e;
			}
			self::report( $e );
			return self::error( 'cff_storage_error', 'The request could not be stored.', 500 );
		}
	}

	/**
	 * Reports an exception. A database error is logged without the values it was about, which can
	 * be a visitor's answers: Laravel puts them in the message, and so do some databases.
	 */
	public static function report( \Throwable $e ): void {
		if ( $e instanceof \PDOException ) {
			$code = implode( ' ', array_filter( array( $e->errorInfo[0] ?? (string) $e->getCode(), $e->errorInfo[1] ?? '' ), 'is_scalar' ) );
			$e    = new \RuntimeException( "ChatFlow database error {$code}" . ( $e instanceof QueryException ? ': ' . $e->getSql() : '' ) );
		}
		report( $e );
	}

	/** LIKE that ignores case: PostgreSQL's own LIKE does not. */
	public static function like(): string {
		return 'pgsql' === DB::connection()->getDriverName() ? 'ILIKE' : 'LIKE';
	}

	/** Runs $callback after the current transaction commits (immediately when none is open). */
	public static function afterCommit( callable $callback ): void {
		DB::afterCommit( $callback );
	}

	/** @param array<string,mixed> $data */
	public static function error( string $code, string $message, int $status, array $data = array() ): Error {
		return new Error( $code, $message, array_merge( array( 'status' => $status ), $data ) );
	}

	/** UTC timestamp in the stored format. */
	public static function now(): string {
		return gmdate( 'Y-m-d H:i:s' );
	}

	public static function json( mixed $value ): string {
		$json = json_encode( $value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRESERVE_ZERO_FRACTION );
		if ( false === $json ) {
			throw new \InvalidArgumentException( 'Value cannot be encoded as JSON.' );
		}
		return $json;
	}

	/** @return array<mixed> */
	public static function decode( mixed $json ): array {
		if ( ! is_string( $json ) || '' === $json ) {
			return array();
		}
		$value = json_decode( $json, true );
		return is_array( $value ) ? $value : array();
	}
}

/** @internal */
final class RollbackSignal extends \RuntimeException {}
