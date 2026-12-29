<?php
namespace ChatFlow\Laravel\Tracking;

use Symfony\Component\HttpFoundation\Request;

final class IpResolver {
	/** Cloudflare edge ranges (https://www.cloudflare.com/ips/). */
	public const CLOUDFLARE_RANGES = array( '173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22', '141.101.64.0/18', '108.162.192.0/18', '190.93.240.0/20', '188.114.96.0/20', '197.234.240.0/22', '198.41.128.0/17', '162.158.0.0/15', '104.16.0.0/13', '104.24.0.0/14', '172.64.0.0/13', '131.0.72.0/22', '2400:cb00::/32', '2606:4700::/32', '2803:f800::/32', '2405:b500::/32', '2405:8100::/32', '2a06:98c0::/29', '2c0f:f248::/32' );

	/** Networks a proxy on the same machine or in the same data centre connects from. */
	private const PRIVATE_RANGES = array( '127.0.0.0/8', '10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16', '::1/128', 'fc00::/7' );

	/**
	 * The visitor's address. "automatic" follows the forwarded addresses back from the nearest
	 * one, past the proxies it knows: private networks, Cloudflare and the proxies the app trusts
	 * (Laravel's TrustProxies). The first other address is the visitor; anything beyond it is
	 * only what the visitor claims.
	 *
	 * @param array<string,mixed> $server
	 * @param array<string,mixed> $settings */
	public function resolve( array $server, array $settings = array() ): string {
		$remote = self::normalize( $server['REMOTE_ADDR'] ?? '' );
		$mode   = $settings['mode'] ?? 'automatic';
		if ( '' === $remote ) {
			return '';
		}
		if ( 'custom' === $mode ) {
			return self::custom( $remote, $server, $settings );
		}
		if ( 'cloudflare' === $mode ) {
			return self::inRanges( $remote, self::CLOUDFLARE_RANGES ) ? ( self::normalize( $server['HTTP_CF_CONNECTING_IP'] ?? '' ) ?: $remote ) : $remote;
		}
		if ( 'automatic' !== $mode ) {
			return $remote;
		}
		$request = new Request( array(), array(), array(), array(), array(), $server );
		// Nearest first; Laravel leaves out the proxies it trusts.
		$hops = $request->isFromTrustedProxy() ? $request->getClientIps() : array( $remote, ...self::chain( $server['HTTP_X_FORWARDED_FOR'] ?? '' ) );
		if ( empty( $server['HTTP_X_FORWARDED_FOR'] ) && array( $remote ) === array_map( self::normalize( ... ), $hops ) && self::inRanges( $remote, self::PRIVATE_RANGES ) ) {
			$hops[] = $server['HTTP_X_REAL_IP'] ?? '';
		}
		foreach ( $hops as $hop ) {
			$ip = self::normalize( $hop );
			if ( '' === $ip ) {
				break;
			}
			if ( self::inRanges( $ip, self::CLOUDFLARE_RANGES ) ) {
				// Came through Cloudflare, which always sets this header itself.
				$visitor = self::normalize( $server['HTTP_CF_CONNECTING_IP'] ?? '' );
				if ( '' !== $visitor ) {
					return $visitor;
				}
			} elseif ( ! self::inRanges( $ip, self::PRIVATE_RANGES ) ) {
				return $ip;
			}
		}
		return self::normalize( $hops[0] ) ?: $remote;
	}

	/**
	 * Mode "custom": the configured header, from the configured proxies only.
	 *
	 * @param array<string,mixed> $server
	 * @param array<string,mixed> $settings */
	private static function custom( string $remote, array $server, array $settings ): string {
		$ranges = $settings['trustedRanges'] ?? array();
		if ( ! self::inRanges( $remote, $ranges ) ) {
			return $remote;
		}
		$header = $settings['header'] ?? 'HTTP_X_FORWARDED_FOR';
		$value  = $server[ $header ] ?? '';
		if ( 'HTTP_CF_CONNECTING_IP' === $header || 'HTTP_X_REAL_IP' === $header ) {
			return self::normalize( $value ) ?: $remote;
		}
		foreach ( self::chain( $value ) as $hop ) {
			$ip = self::normalize( $hop );
			if ( '' === $ip ) {
				return $remote;
			}
			if ( ! self::inRanges( $ip, $ranges ) ) {
				return $ip;
			}
		}
		return $remote;
	}

	/** The addresses of an X-Forwarded-For header, nearest first. @return list<string> */
	private static function chain( mixed $header ): array {
		return is_string( $header ) && '' !== $header && strlen( $header ) <= 2048 ? array_reverse( array_map( 'trim', explode( ',', $header ) ) ) : array();
	}

	/** A valid address, else ''. IPv4 written as IPv6 (::ffff:192.0.2.1), as dual-stack servers report it, becomes plain IPv4. */
	private static function normalize( mixed $ip ): string {
		$binary = is_string( $ip ) && filter_var( $ip, FILTER_VALIDATE_IP ) ? inet_pton( $ip ) : false;
		if ( false === $binary ) {
			return '';
		}
		return 16 === strlen( $binary ) && str_starts_with( $binary, str_repeat( "\0", 10 ) . "\xff\xff" ) ? (string) inet_ntop( substr( $binary, 12 ) ) : $ip;
	}

	/** What a limit per visitor counts: the IPv4 address, or the /64 network of an IPv6 one, since one connection gets a whole /64. */
	public static function network( string $ip ): string {
		$binary = str_contains( $ip, ':' ) ? inet_pton( $ip ) : false;
		return false === $binary ? $ip : inet_ntop( substr( $binary, 0, 8 ) . str_repeat( "\0", 8 ) ) . '/64';
	}

	/**
	 * @param list<string> $ranges */
	public static function inRanges( string $ip, array $ranges ): bool {
		$address = filter_var( $ip, FILTER_VALIDATE_IP ) ? inet_pton( $ip ) : false;
		if ( false === $address ) {
			return false;
		}
		foreach ( $ranges as $range ) {
			$parts   = explode( '/', $range );
			$network = filter_var( $parts[0], FILTER_VALIDATE_IP ) ? inet_pton( $parts[0] ) : false;
			$bits    = isset( $parts[1] ) ? (int) $parts[1] : strlen( $address ) * 8;
			if ( false === $network || strlen( $network ) !== strlen( $address ) || $bits < 0 || $bits > strlen( $address ) * 8 ) {
				continue;
			}
			$bytes = intdiv( $bits, 8 );
			if ( substr( $address, 0, $bytes ) === substr( $network, 0, $bytes ) && ( 0 === $bits % 8 || ( ord( $address[ $bytes ] ) & ( 255 << ( 8 - $bits % 8 ) ) ) === ( ord( $network[ $bytes ] ) & ( 255 << ( 8 - $bits % 8 ) ) ) ) ) {
				return true;
			}
		}
		return false;
	}

	public static function anonymize( string $ip ): string {
		$binary = filter_var( $ip, FILTER_VALIDATE_IP ) ? inet_pton( $ip ) : false;
		if ( false === $binary ) {
			return '';
		}
		$keep  = 4 === strlen( $binary ) ? 3 : 6;
		$value = inet_ntop( substr( $binary, 0, $keep ) . str_repeat( "\0", strlen( $binary ) - $keep ) );
		return $value ? $value : '';
	}

	/**
	 * @return list<string> */
	public static function cloudflareRanges(): array {
		return self::CLOUDFLARE_RANGES;
	}
}
