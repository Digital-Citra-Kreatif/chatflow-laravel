<?php
namespace ChatFlow\Laravel\Tests\Api;

use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Frontend\Renderer;
use ChatFlow\Laravel\Privacy\Export;
use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Support\Settings;
use ChatFlow\Laravel\Tests\TestCase;
use Illuminate\Support\Str;

final class VisitorDetailsTest extends TestCase {
	use VisitorApi;

	private const DETAILS = array(
		'pageUrl'         => 'https://site.test/contact',
		'referrer'        => 'https://search.test/',
		'landingPage'     => 'https://site.test/',
		'landingReferrer' => 'https://search.test/',
		'utm'             => array( 'source' => 'news' ),
		'clickIds'        => array( 'gclid' => 'click-1' ),
		'query'           => '?ref=abc&utm_source=news',
	);

	/**
	 * Sends the form with the given visitor details and returns what was stored.
	 *
	 * @param array<string,mixed> $meta
	 * @param array<string,string> $headers
	 * @return array<string,mixed>
	 */
	private function stored( Form $form, array $meta = self::DETAILS, array $headers = array() ): array {
		$session = $this->withHeaders( $headers )->postJson(
			self::API . 'sessions',
			array( 'formId' => $form->id(), 'version' => $form->version(), 'meta' => $meta, 'prefill' => (object) array() ),
			array( 'X-CFF-Start-Token' => $this->startToken( $form ), 'Idempotency-Key' => (string) Str::uuid() )
		)->assertCreated()->json();
		$uuid = $this->submit( $session, self::answers() )->assertOk()->json( 'submission.uuid' );
		$row  = (array) Database::query( 'submissions' )->where( 'uuid', $uuid )->first();
		return array( 'meta' => array_diff_key( json_decode( $row['meta'], true ), array( 'duration_ms' => 0 ) ), 'answers' => json_decode( $row['answers'], true ), 'row' => $row );
	}

	private function withHidden( array $settings = array() ): Form {
		$schema = self::schema();
		foreach ( array( 'ref' => array( 'source' => 'url' ), 'campaign' => array( 'source' => 'meta', 'sourceKey' => 'utm_source' ) ) as $key => $source ) {
			array_unshift( $schema['steps'], array( 'id' => 'step_' . $key, 'key' => $key, 'type' => 'hidden', 'label' => $key, 'messages' => array(), 'settings' => $source ) );
		}
		$repository = new \ChatFlow\Laravel\Forms\FormRepository();
		$form       = $repository->create( 'Hidden', $schema, array_replace_recursive( array( 'completion' => array( 'defaultEndingId' => 'end_thanks' ), 'spam' => array( 'minSeconds' => 0 ) ), $settings ) );
		$this->assertInstanceOf( Form::class, $form );
		return $repository->publish( $form->id(), $form->draftRevision() );
	}

	public function test_visitor_details_are_stored_without_any_setup(): void {
		$form = $this->form();
		$html = Renderer::render( $form->id() );
		$this->assertStringContainsString( 'tracking.js', $html );
		$this->assertMatchesRegularExpression( '/"tracking":\{"enabled":true,"consentRequired":false,"respectDnt":true,"days":30\}/', $html );
		$stored = $this->stored( $form );
		$this->assertSame( 'https://site.test/contact', $stored['row']['page_url'] );
		$this->assertSame( 'https://search.test/', $stored['row']['referrer'] );
		$this->assertSame( 'https://site.test/', $stored['row']['landing_page'] );
		$this->assertSame( 'news', $stored['row']['utm_source'] );
		$this->assertSame( array( 'gclid' => 'click-1' ), $stored['meta']['click_ids'] );
		$this->assertSame( 'ref=abc&utm_source=news', $stored['meta']['query'] );
		$this->assertSame( '127.0.0.0', $stored['meta']['ip'] );
	}

	public function test_the_forms_switch_turns_them_off(): void {
		$form = $this->form( array( 'privacy' => array( 'storeMeta' => false ) ) );
		$this->assertStringNotContainsString( 'cffTracking', Renderer::render( $form->id() ) );
		$stored = $this->stored( $form );
		$this->assertSame( array( 'context' ), array_keys( $stored['meta'] ) );
		$this->assertSame( array(), $stored['meta']['context']['meta'] );
		$this->assertNull( $stored['row']['page_url'] );
	}

	public function test_values_of_sensitive_parameters_are_never_stored(): void {
		$sensitive = array( 'token', 'access_token', 'accessToken', 'reset-token', 'password', 'pwd', 'code', 'oobCode', 'auth_code', 'sig', 'signature', 'X-Amz-Signature', 'key', 'api_key', 'apiKey', 'secret', 'otp', 'session_id', 'email', 'mc_eid', 'mkt_tok', '_hsenc', 'user[password]' );
		$query     = implode( '&', array_map( static fn( $name ) => rawurlencode( $name ) . '=hidden-value', $sensitive ) );
		$stored    = $this->stored( $this->form(), array( 'query' => '?' . $query . '&next=' . rawurlencode( '/x?token=hidden-value' ) . '&jwt2=eyJhbGciOi.hidden-value&keyword=red%20shoes&a%5B%5D=1&a%5B%5D=2&flag' ) );
		$this->assertStringNotContainsString( 'hidden-value', (string) json_encode( $stored['row'] ) );
		$this->assertSame( 'keyword=red%20shoes&a%5B%5D=1&a%5B%5D=2&flag=', $stored['meta']['query'] );
	}

	public function test_a_query_string_cannot_grow_the_submission(): void {
		$stored = $this->stored( $this->form(), array( 'query' => '?q=' . str_repeat( '%20', 600 ) . '&long=' . str_repeat( 'x', 100 ) ) );
		$this->assertLessThanOrEqual( 2000, strlen( $stored['meta']['query'] ) );
		$this->stored( $this->form(), array( 'query' => str_repeat( 'a&', 1000 ) ) );
	}

	public function test_unusual_details_never_refuse_the_chat(): void {
		$stored = $this->stored( $this->form(), array( 'timezone' => 'Asia/Calcutta', 'pageTitle' => str_repeat( '日', 500 ), 'utm' => array( 'campaign' => str_repeat( '日', 255 ) ) ) );
		$this->assertSame( 'Asia/Calcutta', $stored['meta']['timezone'] );
		$this->assertSame( str_repeat( '日', 85 ), $stored['row']['utm_campaign'] );
		$this->assertArrayNotHasKey( 'timezone', $this->stored( $this->form(), array( 'timezone' => 'Etc/Unknown' ) )['meta'] );
	}

	public function test_hidden_fields_get_their_value_whatever_is_stored(): void {
		$needed = array( 'urlParams' => array( 'ref' => 'abc' ), 'utm' => array( 'source' => 'news' ) );
		$cases  = array(
			'switched off'   => array( array( 'privacy' => array( 'storeMeta' => false ) ), array() ),
			'do not track'   => array( array(), array( 'DNT' => '1' ) ),
			'global privacy' => array( array(), array( 'Sec-GPC' => '1' ) ),
		);
		foreach ( $cases as $case => [ $settings, $headers ] ) {
			$stored = $this->stored( $this->withHidden( $settings ), $needed, $headers );
			$this->assertSame( 'abc', $stored['answers']['ref'], $case );
			$this->assertSame( 'news', $stored['answers']['campaign'], $case );
			$this->assertSame( array( 'context' ), array_keys( $stored['meta'] ), $case );
			$this->flushHeaders();
		}
	}

	public function test_a_site_can_wait_for_consent(): void {
		config()->set( 'chatflow.defaults.privacy.waitForConsent', true );
		$form = $this->form();
		$this->assertSame( array( 'context' ), array_keys( $this->stored( $form )['meta'] ) );
		$this->assertSame( 'https://site.test/contact', $this->stored( $form, self::DETAILS + array( 'consentGranted' => true ) )['meta']['page_url'] );
	}

	public function test_a_site_that_asked_for_consent_before_still_does(): void {
		// Their published config file knows nothing of privacy.waitForConsent.
		config()->set( 'chatflow.defaults', array( 'tracking' => array( 'enabled' => true, 'consentRequired' => true ) ) );
		$this->assertTrue( Settings::get()['privacy']['waitForConsent'] );
		// The old defaults, as published with the config file, did not track at all.
		config()->set( 'chatflow.defaults', array( 'tracking' => array( 'enabled' => false, 'consentRequired' => true ) ) );
		$this->assertFalse( Settings::get()['privacy']['waitForConsent'] );
	}

	public function test_the_query_string_is_in_the_export(): void {
		$form = $this->form();
		$this->stored( $form );
		$this->actingAs( $this->user( 1 ) );
		( new Export() )->create( array( 'formId' => $form->id(), 'columns' => array( 'meta.page_url', 'meta.query' ) ) );
		$file = Export::directory() . '/' . Database::query( 'exports' )->value( 'storage_key' );
		$this->assertStringContainsString( 'https://site.test/contact,ref=abc&utm_source=news', (string) file_get_contents( $file ) );
		unlink( $file );
	}
}
