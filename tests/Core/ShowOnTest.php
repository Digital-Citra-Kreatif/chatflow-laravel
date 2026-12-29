<?php
namespace ChatFlow\Laravel\Tests\Core;

use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Forms\ShowOn;
use ChatFlow\Laravel\Frontend\Renderer;
use ChatFlow\Laravel\Support\Error;
use ChatFlow\Laravel\Tests\Api\VisitorApi;
use ChatFlow\Laravel\Tests\TestCase;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\URL;

/** "Show on": which pages a launcher or pop-up shows on by itself. */
final class ShowOnTest extends TestCase {
	use VisitorApi;

	/** @param array<string,mixed> $launcher */
	private function launcher( array $launcher ): Form {
		return $this->form( array( 'display' => array( 'mode' => 'launcher', 'launcher' => $launcher ) ) );
	}

	/** @param array<string,mixed> $launcher */
	private function draft( array $launcher ): Form|Error {
		return ( new FormRepository() )->create( 'Draft', self::schema(), array( 'display' => array( 'launcher' => $launcher ) ) );
	}

	/** @return list<array{path:string,code:string,message:string}> */
	private function errors( Form|Error $result ): array {
		$this->assertInstanceOf( Error::class, $result );
		return $result->data()['errors'];
	}

	public function test_addresses_are_read_the_same_way_as_in_the_builder(): void {
		foreach ( json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/fixtures/page-addresses.json' ), true ) as $case ) {
			$this->assertSame( $case['path'], ShowOn::path( $case['typed'] ), $case['typed'] );
		}
		$this->assertNotNull( ShowOn::path( '/' . str_repeat( 'a', 499 ) ) );
		$this->assertNull( ShowOn::path( '/' . str_repeat( 'a', 500 ) ) );
	}

	public function test_the_list_is_saved_as_paths_and_survives_publishing_duplicating_and_importing(): void {
		$button = array( 'show' => 'button', 'label' => 'WhatsApp us', 'url' => 'https://wa.me/6281234567890', 'icon' => 'whatsapp', 'newTab' => true );
		$form  = $this->launcher( array( 'showOn' => 'only', 'pages' => array( 'https://Example.org/pricing/?a=1', '/pricing', ' ', '/blog/*' ), 'elsewhere' => $button ) );
		$saved = array( 'showOn' => 'only', 'pages' => array( '/pricing', '/blog/*' ), 'elsewhere' => $button );
		$forms = new FormRepository();
		$this->assertSame( $saved, $form->settings()['display']['launcher'] );
		$copy = $forms->duplicate( $form->id() );
		$this->assertSame( $saved, $copy->settings()['display']['launcher'] );
		// An exported form is imported as a new one, from its schema and settings.
		$this->assertSame( $saved, $forms->create( 'Imported', $form->schema(), $form->settings() )->settings()['display']['launcher'] );
	}

	public function test_a_change_reaches_visitors_when_published(): void {
		$form     = $this->launcher( array( 'showOn' => 'only', 'pages' => array( '/pricing' ) ) );
		$forms    = new FormRepository();
		$settings = $form->settings();
		$settings['display']['launcher']['pages'] = array( '/contact' );
		$draft = $forms->saveDraft( $form->id(), $form->schema(), $settings, $form->draftRevision() );
		$this->assertStringContainsString( 'data-pages="/pricing"', Renderer::render( $form->id() ) );
		$forms->publish( $draft->id(), $draft->draftRevision() );
		$this->assertStringContainsString( 'data-pages="/contact"', Renderer::render( $form->id() ) );
	}

	public function test_problems_are_named(): void {
		$errors = $this->errors( $this->draft( array( 'showOn' => 'except', 'pages' => array( '/ok', 'pricing' ) ) ) );
		$this->assertSame( array( '/display/launcher/pages', 'invalid_page' ), array( $errors[0]['path'], $errors[0]['code'] ) );
		$this->assertStringContainsString( '“pricing” is not a page address', $errors[0]['message'] );
		$this->assertCount( 1, $errors );

		$pages = array_map( static fn( int $i ): string => '/p' . $i, range( 1, 101 ) );
		$this->assertSame( 'Show on: the list can hold up to 100 pages.', $this->errors( $this->draft( array( 'pages' => $pages ) ) )[0]['message'] );
		$this->assertInstanceOf( Form::class, $this->draft( array( 'pages' => array_slice( $pages, 1 ) ) ) );
		$this->assertSame( 'schema', $this->errors( $this->draft( array( 'showOn' => 'some' ) ) )[0]['code'] );
		$this->assertSame( 'schema', $this->errors( $this->draft( array( 'pages' => array( array( '/x' ) ) ) ) )[0]['code'] );

		app()->setLocale( 'id' );
		$this->assertStringContainsString( '“pricing” bukan alamat halaman', $this->errors( $this->draft( array( 'pages' => array( 'pricing' ) ) ) )[0]['message'] );
	}

	public function test_only_these_pages_needs_a_page_to_publish_but_not_to_save(): void {
		$forms = new FormRepository();
		$draft = $this->draft( array( 'showOn' => 'only', 'pages' => array() ) );
		$this->assertInstanceOf( Form::class, $draft );
		$errors = $this->errors( $forms->publish( $draft->id(), $draft->draftRevision() ) );
		$this->assertSame( 'no_pages', $errors[0]['code'] );
		$this->assertStringContainsString( 'the list is empty', $errors[0]['message'] );
		// Leaving out no page at all is simply every page.
		$except = $this->draft( array( 'showOn' => 'except' ) );
		$this->assertInstanceOf( Form::class, $forms->publish( $except->id(), $except->draftRevision() ) );
	}

	public function test_the_element_is_always_printed_and_carries_the_list(): void {
		$form = $this->launcher( array( 'showOn' => 'except', 'pages' => array( '/', '/tentang kami', '/a"b' ) ) );
		$html = Renderer::render( $form->id() );
		$this->assertStringContainsString( ' data-show-on="except" data-pages="/ /tentang%20kami /a&quot;b" data-form-id=', $html );
		$this->assertStringNotContainsString( 'data-base', $html );
		// The button waits for the browser's decision, and "hidden" can hide the element.
		$this->assertStringContainsString( ' style="position:fixed;bottom:0;', $html );
		$this->assertMatchesRegularExpression( '/data-cff-placeholder [^>]*display:none;/', $html );
		$this->assertStringContainsString( 'data-show-on="except"', Renderer::render( $form->id(), array( 'mode' => 'popup' ) ) );
	}

	public function test_other_modes_and_other_forms_print_what_they_did(): void {
		$form = $this->launcher( array( 'showOn' => 'only', 'pages' => array( '/pricing' ) ) );
		$this->assertStringNotContainsString( 'data-show-on', Blade::render( '<x-chatflow::form :id="$id" mode="inline" />', array( 'id' => $form->id() ) ) );
		$this->get( '/chat/' . $form->slug() )->assertOk()->assertDontSee( 'data-show-on', false );
		foreach ( array( array(), array( 'showOn' => 'all', 'pages' => array( '/pricing' ) ) ) as $launcher ) {
			$html = Renderer::render( $this->launcher( $launcher )->id() );
			$this->assertStringNotContainsString( 'data-show-on', $html );
			$this->assertStringContainsString( 'style="display:block;position:fixed;', $html );
			$this->assertMatchesRegularExpression( '/data-cff-placeholder [^>]*display:grid;/', $html );
		}
	}

	public function test_an_app_in_a_subfolder_tells_the_browser(): void {
		$form = $this->launcher( array( 'showOn' => 'only', 'pages' => array( '/pricing' ) ) );
		URL::forceRootUrl( 'http://localhost/shop' );
		$this->assertStringContainsString( 'data-pages="/pricing" data-base="/shop"', Renderer::render( $form->id() ) );
	}

	/** @param array<string,mixed> $button */
	private function withButton( array $button, array $launcher = array() ): Form {
		return $this->launcher( array_replace( array( 'showOn' => 'only', 'pages' => array( '/pricing' ), 'elsewhere' => array_replace( array( 'show' => 'button', 'label' => 'WhatsApp us', 'url' => 'https://wa.me/6281234567890' ), $button ) ), $launcher ) );
	}

	public function test_unsafe_button_links_are_refused(): void {
		foreach ( json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/fixtures/button-links.json' ), true ) as $case ) {
			$this->assertSame( $case['safe'], ShowOn::safeLink( $case['url'] ), $case['url'] );
			$result = $this->draft( array( 'elsewhere' => array( 'show' => 'button', 'label' => 'Go', 'url' => $case['url'] ) ) );
			if ( $case['safe'] ) {
				$this->assertInstanceOf( Form::class, $result );
				continue;
			}
			$errors = $this->errors( $result );
			$this->assertSame( array( '/display/launcher/elsewhere/url', 'invalid_button_link' ), array( $errors[0]['path'], $errors[0]['code'] ), $case['url'] );
		}
		$this->assertSame( 'schema', $this->errors( $this->draft( array( 'elsewhere' => array( 'icon' => 'skull' ) ) ) )[0]['code'] );
	}

	public function test_the_button_needs_a_label_and_a_link_to_publish(): void {
		$forms = new FormRepository();
		foreach ( array( array(), array( 'label' => 'WhatsApp' ), array( 'label' => ' ', 'url' => '/contact' ) ) as $button ) {
			$launcher = array( 'showOn' => 'except', 'pages' => array( '/pricing' ), 'elsewhere' => array( 'show' => 'button' ) + $button );
			$draft    = $this->draft( $launcher );
			$this->assertInstanceOf( Form::class, $draft );
			$this->assertSame( 'incomplete_button', $this->errors( $forms->publish( $draft->id(), $draft->draftRevision() ) )[0]['code'] );
			// Shown on every page, the chat has no other pages.
			$all = $this->draft( array( 'showOn' => 'all' ) + $launcher );
			$this->assertInstanceOf( Form::class, $forms->publish( $all->id(), $all->draftRevision() ) );
		}
	}

	public function test_the_button_is_a_link_in_the_launchers_place(): void {
		$form = $this->withButton( array( 'label' => 'Chat "now" <b>', 'newTab' => true ), array( 'position' => 'left', 'bottomOffset' => 80 ) );
		$html = Renderer::render( $form->id() );
		$this->assertStringStartsWith( '<style>[data-cff-elsewhere]{display:none}cff-chat[hidden]+[data-cff-elsewhere]{display:grid}</style><cff-chat ', $html );
		$this->assertStringContainsString( '</cff-chat><a data-cff-elsewhere href="https://wa.me/6281234567890" target="_blank" rel="noopener" aria-label="Chat &quot;now&quot; &lt;b&gt; (opens in a new tab)" title="Chat &quot;now&quot; &lt;b&gt;" style="position:fixed;bottom:', $html );
		preg_match( '/data-cff-placeholder [^>]*style="(.*?);display:none/', $html, $launcher );
		$this->assertStringContainsString( ' style="' . $launcher[1] . ';', substr( $html, (int) strpos( $html, '<a data-cff-elsewhere' ) ) );
		$this->assertStringContainsString( ' + 80px);left:', $launcher[1] );
		$this->assertStringContainsString( '<a data-cff-elsewhere', Renderer::render( $form->id(), array( 'mode' => 'popup' ) ) );
		$this->assertStringNotContainsString( 'data-cff-elsewhere', Renderer::render( $form->id(), array( 'mode' => 'inline' ) ) );
	}

	public function test_the_button_without_an_icon_shows_its_label(): void {
		$html = Renderer::render( $this->withButton( array( 'icon' => 'none', 'url' => '/contact' ) )->id() );
		$this->assertMatchesRegularExpression( '#<a data-cff-elsewhere href="/contact" aria-label="WhatsApp us" style="[^"]*"><span [^>]*>WhatsApp us</span></a>#', $html );
	}

	public function test_nothing_is_printed_unless_the_button_is_chosen(): void {
		$this->assertStringNotContainsString( 'data-cff-elsewhere', Renderer::render( $this->withButton( array( 'show' => 'nothing' ) )->id() ) );
		$this->assertStringNotContainsString( 'data-cff-elsewhere', Renderer::render( $this->withButton( array(), array( 'showOn' => 'all' ) )->id() ) );
		$this->assertStringNotContainsString( 'data-cff-elsewhere', Renderer::render( $this->launcher( array( 'showOn' => 'only', 'pages' => array( '/' ) ) )->id() ) );
	}

	public function test_the_buttons_page_is_the_apps_in_a_subfolder(): void {
		$ids = array_map( fn( string $url ): int => $this->withButton( array( 'url' => $url ) )->id(), array( '/contact', '/shop/contact', '/shopping' ) );
		URL::forceRootUrl( 'http://localhost/shop' );
		foreach ( array( '/shop/contact', '/shop/contact', '/shop/shopping' ) as $i => $href ) {
			$this->assertStringContainsString( '<a data-cff-elsewhere href="' . $href . '"', Renderer::render( $ids[ $i ] ) );
		}
	}
}
