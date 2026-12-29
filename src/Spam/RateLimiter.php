<?php
namespace ChatFlow\Laravel\Spam;

use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Support\Error;
use ChatFlow\Laravel\Support\Secret;
use ChatFlow\Laravel\Support\Settings;
use Illuminate\Support\Facades\DB;

/**
 * Sliding-window limit per HMAC-hashed identity: a counter per fixed window, plus the
 * previous window's count weighted by how much of it still overlaps the last $window
 * seconds. A fixed window alone let about twice the limit through around a boundary.
 */
final class RateLimiter {
	/** New chats allowed per form and IP address per 10 minutes (defaults.spam.startLimit). */
	public static function startLimit(): int {
		$limit = Settings::get()['spam']['startLimit'] ?? 300;
		return is_numeric( $limit ) ? max( 1, (int) $limit ) : 300;
	}

	/** After a refused consume(): seconds until the next request would be allowed. */
	public int $retryAfter = 0;

	public function consume( string $identity, int $limit, int $window, ?int $now = null ): bool {
		$now    ??= time();
		$window   = max( 1, min( 86400, $window ) );
		$index    = intdiv( $now, $window );
		$bucket   = self::bucket( $identity, $index );
		// Each window's count is kept one window longer: the next window still reads it.
		$expires  = gmdate( 'Y-m-d H:i:s', ( $index + 2 ) * $window );
		$hits     = Database::transaction(
			static function () use ( $bucket, $expires ): int {
				// One statement: reading first and inserting after lets parallel visitors deadlock.
				$grammar = DB::connection()->getQueryGrammar();
				Database::query( 'rate_limits' )->upsert(
					array(
						'bucket_hash' => $bucket,
						'hits'        => 1,
						'expires_at'  => $expires,
					),
					array( 'bucket_hash' ),
					// Qualified: PostgreSQL treats a bare column as ambiguous next to "excluded".
					array( 'hits' => DB::raw( $grammar->wrapTable( Database::table( 'rate_limits' ) ) . '.' . $grammar->wrap( 'hits' ) . ' + 1' ) )
				);
				// The row stays locked until the transaction ends, so this is this request's own count.
				return (int) Database::query( 'rate_limits' )->where( 'bucket_hash', $bucket )->value( 'hits' );
			}
		);
		if ( Error::is( $hits ) ) {
			throw new \RuntimeException( 'ChatFlow storage failed.' );
		}
		$previous = (int) Database::query( 'rate_limits' )->where( 'bucket_hash', self::bucket( $identity, $index - 1 ) )->value( 'hits' );
		$elapsed  = $now - $index * $window;
		// The previous window's count, weighted by its overlap (integer maths: no rounding drift).
		if ( $hits + intdiv( $previous * ( $window - $elapsed ), $window ) <= $limit ) {
			return true;
		}
		$this->retryAfter = self::wait( $hits, $previous, $limit, $window, $elapsed );
		return false;
	}

	/**
	 * When the weighted count leaves room for one more request: still in this window, as the
	 * previous window's share fades; otherwise in the next one, as this window's share fades.
	 */
	private static function wait( int $hits, int $previous, int $limit, int $window, int $elapsed ): int {
		// The first second t with count * (window - t) < room * window.
		$first = static fn( int $count, int $room ): int => $window - intdiv( $room * $window + $count - 1, $count ) + 1;
		if ( $hits + 1 <= $limit && $previous > 0 ) {
			$wait = $first( $previous, $limit - $hits ) - $elapsed;
		} else {
			$wait = $window - $elapsed + ( $hits < $limit ? 0 : max( 0, $first( $hits, $limit ) ) );
		}
		return max( 1, min( 2 * $window, $wait ) );
	}

	private static function bucket( string $identity, int $index ): string {
		return hash_hmac( 'sha256', '1:' . $identity . ':' . $index, Secret::derive( 'cff-rate-limit' ) );
	}
}
