<?php
namespace ChatFlow\Laravel\Forms;

/**
 * A form's "Show on" setting (display.launcher): the pages a launcher or pop-up shows on, and the
 * button visitors get on the others. Only an address's path is kept; the browser compares it with
 * the page the visitor is on (resources/js/shared/pages.ts).
 */
final class ShowOn {
	public const MAX_PAGES  = 100;
	public const MAX_LENGTH = 500;

	/** The path of a typed or pasted address, "/blog/*" for a whole section; null when it isn't one. */
	public static function path( string $address ): ?string {
		$typed = trim( $address );
		$local = (string) preg_replace( '#^https?://[^/?\#]+#i', '', $typed );
		$path  = (string) preg_replace( '/[?#].*$/s', '', $local );
		if ( '' === $path && $local !== $typed ) {
			return '/';
		}
		if ( mb_strlen( $path ) > self::MAX_LENGTH || ! preg_match( '#^/(?!/)[^*\\\\\x00-\x1f]*$#D', (string) preg_replace( '#/\*/*$#D', '/', $path ) ) ) {
			return null;
		}
		return rtrim( $path, '/' ) ?: '/';
	}

	/**
	 * A form's launcher settings as plain arrays: straight from a request, an empty section is an object.
	 *
	 * @param array<string,mixed> $settings
	 * @return array<string,mixed>
	 */
	public static function launcher( array $settings ): array {
		$launcher = json_decode( (string) json_encode( $settings['display'] ?? null ), true )['launcher'] ?? null;
		return is_array( $launcher ) ? $launcher : array();
	}

	/** Whether the button on other pages may link there: a path on this site, https, mailto: or tel:. */
	public static function safeLink( string $url ): bool {
		return (bool) preg_match( '#^(?:/(?!/)[^\\\\\s\x00-\x1f]*|https://[^/?\#\s@\\\\]+(?:[/?\#][^\s\\\\\x00-\x1f]*)?|mailto:[^\s\\\\\x00-\x1f]+|tel:[+0-9().\s-]{3,40})$#iDu', $url );
	}

	/**
	 * The button for the pages the chat isn't shown on, when it is complete.
	 *
	 * @param array<string,mixed> $launcher
	 * @return array{label:string,url:string,icon:string,newTab:bool}|null
	 */
	public static function button( array $launcher ): ?array {
		$button = $launcher['elsewhere'] ?? array();
		$label  = trim( $button['label'] ?? '' );
		$url    = $button['url'] ?? '';
		if ( ! self::offersButton( $launcher ) || '' === $label || ! self::safeLink( $url ) ) {
			return null;
		}
		return array(
			'label'  => $label,
			'url'    => $url,
			'icon'   => $button['icon'] ?? 'whatsapp',
			'newTab' => $button['newTab'] ?? false,
		);
	}

	/**
	 * A list as it is saved: paths only, without empty lines and repeats. An address that can't be
	 * read stays as typed, for the validator to name.
	 *
	 * @param list<mixed> $addresses
	 * @return list<mixed>
	 */
	public static function normalize( array $addresses ): array {
		$pages = array();
		foreach ( $addresses as $address ) {
			$page = is_string( $address ) ? self::path( $address ) ?? trim( $address ) : $address;
			if ( '' !== $page && ! in_array( $page, $pages, true ) ) {
				$pages[] = $page;
			}
		}
		return $pages;
	}

	/**
	 * What is wrong with a form's list or button, in the admin's language.
	 *
	 * @param array<string,mixed> $settings Valid against the settings schema.
	 * @return list<array{path:string,code:string,message:string}>
	 */
	public static function issues( array $settings ): array {
		$launcher = self::launcher( $settings );
		$pages    = $launcher['pages'] ?? array();
		$issues   = array();
		if ( count( $pages ) > self::MAX_PAGES ) {
			$issues[] = self::issue( 'too_many_pages', array( 'max' => self::MAX_PAGES ) );
		}
		foreach ( $pages as $page ) {
			if ( null === self::path( $page ) ) {
				$issues[] = self::issue( 'invalid_page', array( 'address' => mb_strimwidth( $page, 0, 80, '…' ) ) );
			}
		}
		$url = $launcher['elsewhere']['url'] ?? '';
		if ( '' !== $url && ! self::safeLink( $url ) ) {
			$issues[] = self::issue( 'invalid_button_link', array(), 'elsewhere/url' );
		}
		return $issues;
	}

	/**
	 * What only matters once visitors get the form: a draft may still wait for its first page, or its button's link.
	 *
	 * @param array<string,mixed> $settings
	 * @return list<array{path:string,code:string,message:string}>
	 */
	public static function publishIssues( array $settings ): array {
		$launcher = self::launcher( $settings );
		$issues   = array();
		if ( 'only' === ( $launcher['showOn'] ?? 'all' ) && empty( $launcher['pages'] ) ) {
			$issues[] = self::issue( 'no_pages' );
		}
		if ( self::offersButton( $launcher ) && ! self::button( $launcher ) ) {
			$issues[] = self::issue( 'incomplete_button', array(), 'elsewhere' );
		}
		return $issues;
	}

	/** @param array<string,mixed> $launcher */
	private static function offersButton( array $launcher ): bool {
		return 'all' !== ( $launcher['showOn'] ?? 'all' ) && 'button' === ( $launcher['elsewhere']['show'] ?? 'nothing' );
	}

	/**
	 * @param array<string,string|int> $values
	 * @return array{path:string,code:string,message:string}
	 */
	private static function issue( string $code, array $values = array(), string $setting = 'pages' ): array {
		return array(
			'path'    => '/display/launcher/' . $setting,
			'code'    => $code,
			'message' => (string) __( 'chatflow::admin.' . $code, $values ),
		);
	}
}
