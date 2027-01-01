<?php
namespace ChatFlow\Laravel\Frontend;

use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Forms\PublicProjection;
use ChatFlow\Laravel\Forms\ShowOn;

/**
 * Embed markup for a published form: the <cff-chat> element with its inline
 * public envelope, followed (once per request) by the runtime module script and,
 * for a form that stores visitor details, the tracking config and script.
 */
final class Renderer {
	/** Icons for the button on other pages, the same as the chat's contact link (resources/js/runtime/chat.tsx). */
	private const ICONS = array(
		'whatsapp' => 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z',
		'chat'     => 'M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.2 22l4.5-2.2c1 .3 2.1.5 3.3.5 5.5 0 10-3.9 10-8.6S17.5 3 12 3z',
		'phone'    => 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
		'email'    => 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3zM5.2 7l6.8 4.2L18.8 7z',
	);

	private const PRINTED          = 'chatflow.runtime_printed';
	private const TRACKING_PRINTED = 'chatflow.tracking_printed';

	/** @var array<string,string> */
	private static array $versions = array();

	/**
	 * @param array<string,mixed> $options mode, presentation, height, position, theme, auto_open, scroll_percent, bottom_offset
	 */
	public static function render( int $id, array $options = array() ): string {
		$form = ( new FormRepository() )->getPublished( $id );
		if ( ! $form ) {
			return ''; }
		$envelope = PublicProjection::build( $form );
		if ( in_array( $options['theme'] ?? '', array( 'auto', 'light', 'dark' ), true ) ) {
			$envelope['form']['appearance']->theme = $options['theme'];
		}
		$data           = json_encode( $envelope, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRESERVE_ZERO_FRACTION );
		$height         = max( 200, min( 2000, (int) ( self::given( $options['height'] ?? null ) ?? $form->settings()['display']['height'] ?? 600 ) ) );
		// Left out, the mode is the form's own (Settings → General), as height and position are.
		$requested_mode = self::given( $options['mode'] ?? null ) ?? $form->settings()['display']['mode'] ?? 'inline';
		$mode           = in_array( $requested_mode, array( 'inline', 'fullpage', 'launcher', 'popup' ), true ) ? $requested_mode : 'inline';
		$launcher       = $form->settings()['display']['launcher'] ?? array();
		$position       = (string) ( $options['position'] ?? '' );
		$position       = 'left' === ( '' === $position ? ( $launcher['position'] ?? 'right' ) : $position ) ? 'left' : 'right';
		$floating       = in_array( $mode, array( 'launcher', 'popup' ), true );
		// Extra space below a launcher or pop-up button, to clear cookie bars.
		$bottom_offset  = self::given( $options['bottom_offset'] ?? null ) ?? $launcher['bottomOffset'] ?? 0;
		$bottom_offset  = is_numeric( $bottom_offset ) ? max( 0, min( 400, (int) $bottom_offset ) ) : 0;
		// A launcher or pop-up takes no room before the runtime loads: the host is a fixed, empty
		// box and only its placeholder button shows, fixed in the corner. Once the runtime's own
		// styles take over nothing on the page has moved.
		// "Show on": the browser decides from the address, so a cached page and a page changed without
		// a reload are right too. Until it has, the button waits; the element's own "hidden" then says
		// the chat isn't on this page, which only works without an inline display.
		$show_on        = $floating ? self::showOn( $launcher ) : '';
		$style          = $floating
			? ( $show_on ? '' : 'display:block;' ) . 'position:fixed;bottom:0;' . $position . ':0;width:0;height:0;z-index:2147480000'
			: 'display:block;min-height:' . $height . 'px';
		$presentation = '';
		if ( 'inline' === $mode && 'conversation' === ( $options['presentation'] ?? '' ) ) {
			$presentation = ' data-presentation="conversation"';
			$style        = 'display:block;height:var(--cff-height,' . $height . 'px)';
		}
		// Options the embed leaves out fall back to the form's own launcher settings.
		$auto_open      = $options['auto_open'] ?? '';
		$auto_open      = '' === $auto_open || null === $auto_open ? ( $launcher['autoOpenSeconds'] ?? '' ) : $auto_open;
		$scroll_percent = $options['scroll_percent'] ?? '';
		$scroll_percent = '' === $scroll_percent || null === $scroll_percent ? ( $launcher['scrollPercent'] ?? '' ) : $scroll_percent;
		$delay          = is_numeric( $auto_open ) ? max( 0, min( 3600, (int) $auto_open ) ) : '';
		$scroll         = is_numeric( $scroll_percent ) ? max( 0, min( 100, (int) $scroll_percent ) ) : '';
		// The chat's text in the form's language, from Laravel's lang files.
		$locale         = Phrases::locale( $envelope );
		$phrases        = Phrases::forRuntime( $locale );
		$rest_url       = url( trim( (string) config( 'chatflow.api.prefix', 'chatflow/api/v1' ), '/' ) ) . '/';
		$markup         = '<cff-chat data-mode="' . e( $mode ) . '" data-position="' . e( $position ) . '" data-auto-open="' . e( (string) $delay ) . '" data-scroll-percent="' . e( (string) $scroll ) . '"' . ( $bottom_offset ? ' data-bottom-offset="' . $bottom_offset . '"' : '' ) . $show_on . $presentation . ' data-form-id="' . $id . '" data-rest-url="' . e( $rest_url ) . '" data-locale="' . e( $locale ) . '"' . ( $phrases ? ' data-phrases="' . e( (string) json_encode( $phrases, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ) ) . '"' : '' ) . ' style="' . $style . '">' . ( $floating ? self::placeholder( $envelope, $position, $bottom_offset, '' === $show_on ) : '<span data-cff-loading>' . e( Phrases::get( 'loading', $envelope ) ) . '</span>' ) . '<script type="application/json" data-cff-schema>' . $data . '</script></cff-chat>';
		$elsewhere      = $floating ? ShowOn::button( $launcher ) : null;
		if ( $elsewhere ) {
			$markup = self::elsewhere( $elsewhere, $markup, $envelope, $position, $bottom_offset );
		}
		return $markup . self::tracking( $envelope['form']['tracking'] ) . self::scripts();
	}

	/**
	 * Remembers the visitor's first page and campaign, for the first form on the page that stores visitor
	 * details. Consent given by the site's own script, before or after this one, is kept.
	 *
	 * @param array<string,mixed> $options
	 */
	private static function tracking( array $options ): string {
		$request = request();
		if ( ! $options['enabled'] || $request->attributes->get( self::TRACKING_PRINTED ) ) {
			return '';
		}
		$request->attributes->set( self::TRACKING_PRINTED, true );
		return '<script>window.cffTracking=Object.assign(' . json_encode( $options ) . ',window.cffTracking);</script>' . self::module( 'tracking.js', 'cff-tracking-js' );
	}

	/** Runtime script tags, printed at most once per request. */
	public static function scripts(): string {
		$request = request();
		if ( $request->attributes->get( self::PRINTED ) ) {
			return '';
		}
		$request->attributes->set( self::PRINTED, true );
		// The loader brings in the runtime: at once, or for launcher-only pages once the page is idle
		// or the visitor reaches for the button.
		return self::module( 'loader.js', 'cff-runtime-js', array( 'data-runtime' => self::src( 'runtime.js' ) ) );
	}

	/**
	 * The form's "Show on" list for the browser (resources/js/shared/pages.ts), addresses separated
	 * by spaces; nothing for "All pages".
	 *
	 * @param array<string,mixed> $launcher
	 */
	private static function showOn( array $launcher ): string {
		$show_on = $launcher['showOn'] ?? 'all';
		if ( ! in_array( $show_on, array( 'only', 'except' ), true ) ) {
			return '';
		}
		$base = self::base();
		return ' data-show-on="' . $show_on . '" data-pages="' . e( implode( ' ', str_replace( ' ', '%20', $launcher['pages'] ?? array() ) ) ) . '"' . ( '' === $base ? '' : ' data-base="' . e( $base ) . '"' );
	}

	/** The path of an app installed in a subfolder ("/shop"), else ''. */
	private static function base(): string {
		return rtrim( (string) parse_url( url( '/' ), PHP_URL_PATH ), '/' );
	}

	/**
	 * The chat's markup with the form's own button for the pages it isn't shown on. The button follows
	 * the element's "hidden" in CSS alone, so exactly one of the two shows.
	 *
	 * @param array{label:string,url:string,icon:string,newTab:bool} $button
	 * @param array<string,mixed>                                    $envelope
	 */
	private static function elsewhere( array $button, string $chat, array $envelope, string $side, int $offset ): string {
		$base  = self::base();
		$url   = str_starts_with( $button['url'], '/' ) && ! str_starts_with( $button['url'] . '/', $base . '/' ) ? $base . $button['url'] : $button['url'];
		$name  = $button['label'] . ( $button['newTab'] ? ' (' . Phrases::get( 'opensNewTab', $envelope ) . ')' : '' );
		$icon  = self::ICONS[ $button['icon'] ] ?? null;
		// With an icon it is the launcher's round button, named for screen readers and on hover; without one, a label.
		$shape = $icon ? 'width:60px;height:60px;border-radius:50%' : 'height:48px;max-width:min(240px,calc(100vw - 32px));padding:0 20px;border-radius:24px;font-size:16px;font-weight:600;line-height:48px';
		return '<style>[data-cff-elsewhere]{display:none}cff-chat[hidden]+[data-cff-elsewhere]{display:grid}</style>' . $chat
			. '<a data-cff-elsewhere href="' . e( $url ) . '"' . ( $button['newTab'] ? ' target="_blank" rel="noopener"' : '' ) . ' aria-label="' . e( $name ) . '"' . ( $icon ? ' title="' . e( $button['label'] ) . '"' : '' )
			. ' style="' . self::corner( $envelope, $side, $offset ) . ';z-index:2147480000;box-sizing:border-box;text-decoration:none;' . $shape . '">'
			. ( $icon ? self::icon( $icon ) : '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%">' . e( $button['label'] ) . '</span>' ) . '</a>';
	}

	/**
	 * The launcher's button before the runtime has loaded, drawn like the runtime's own toggle.
	 *
	 * @param array<string,mixed> $envelope
	 */
	private static function placeholder( array $envelope, string $side, int $offset, bool $visible ): string {
		return '<button type="button" data-cff-placeholder aria-label="' . e( Phrases::get( 'openChat', $envelope ) ) . '" style="' . self::corner( $envelope, $side, $offset ) . ';display:' . ( $visible ? 'grid' : 'none' ) . ';width:60px;height:60px;padding:0;border:0;border-radius:50%;cursor:pointer">' . self::icon( self::ICONS['chat'] ) . '</button>';
	}

	private static function icon( string $path ): string {
		return '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path fill="currentColor" d="' . $path . '"/></svg>';
	}

	/**
	 * The launcher's place and colours as inline styles: the brand colour when set, else the style's
	 * default, with a readable icon colour.
	 *
	 * @param array<string,mixed> $envelope
	 */
	private static function corner( array $envelope, string $side, int $offset ): string {
		$appearance = (array) ( $envelope['form']['appearance'] ?? array() );
		$messaging  = 'messaging' === ( $appearance['style'] ?? '' );
		$brand      = is_string( $appearance['primary'] ?? null ) && preg_match( '/^#[0-9a-f]{6}$/i', $appearance['primary'] ) ? $appearance['primary'] : null;
		$background = $brand ?? ( $messaging ? '#3390ec' : '#171717' );
		$icon       = self::textOn( $background );
		// The runtime's toggle is 16px from the corner, 12px on screens up to 480px wide. Inline
		// styles have no media queries: the clamp() adds the extra 4px only above that width.
		$edge = 'calc(12px + clamp(0px, (100vw - 480.5px) * 1000, 4px))';
		return 'position:fixed;bottom:calc(' . $edge . ' + ' . $offset . 'px);' . $side . ':' . $edge . ';place-items:center;background:' . $background . ';color:' . $icon . ';box-shadow:0 6px 24px #0003';
	}

	/** Black or white text on a background, whichever contrasts more: the runtime's buttonTextColor(). */
	private static function textOn( string $hex ): string {
		$light = self::luminance( $hex );
		$dark  = self::luminance( '#171717' );
		return ( $light + 0.05 ) / ( $dark + 0.05 ) >= 1.05 / ( $light + 0.05 ) ? '#171717' : '#ffffff';
	}

	/** Relative luminance of a #rrggbb colour (WCAG). */
	private static function luminance( string $hex ): float {
		$channel = static function ( string $part ): float {
			$value = hexdec( $part ) / 255;
			return $value <= 0.04045 ? $value / 12.92 : ( ( $value + 0.055 ) / 1.055 ) ** 2.4;
		};
		return 0.2126 * $channel( substr( $hex, 1, 2 ) ) + 0.7152 * $channel( substr( $hex, 3, 2 ) ) + 0.0722 * $channel( substr( $hex, 5, 2 ) );
	}

	/** @param array<string,string> $attributes */
	private static function module( string $file, string $id, array $attributes = array() ): string {
		$extra = '';
		foreach ( $attributes as $name => $value ) {
			$extra .= ' ' . $name . '="' . e( $value ) . '"';
		}
		return '<script type="module" data-no-optimize="1" data-cfasync="false" src="' . e( self::src( $file ) ) . '" id="' . $id . '"' . $extra . '></script>';
	}

	private static function src( string $file ): string {
		return asset( 'vendor/chatflow/runtime/' . $file ) . '?v=' . self::version( $file );
	}

	private static function version( string $file ): string {
		if ( ! isset( self::$versions[ $file ] ) ) {
			$path                   = __DIR__ . '/../../dist/runtime/' . $file;
			$public                 = public_path( 'vendor/chatflow/runtime/' . $file );
			$path                   = is_readable( $public ) ? $public : $path;
			$hash                   = is_readable( $path ) ? hash_file( 'sha256', $path ) : false;
			self::$versions[ $file ] = false === $hash ? '1' : substr( $hash, 0, 12 );
		}
		return self::$versions[ $file ];
	}

	private static function given( mixed $value ): mixed {
		return null === $value || '' === $value ? null : $value;
	}
}
