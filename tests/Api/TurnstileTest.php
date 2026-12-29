<?php
namespace ChatFlow\Laravel\Tests\Api;

use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Frontend\Renderer;
use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Tests\TestCase;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

final class TurnstileTest extends TestCase {
	use VisitorApi;

	private const ON = array( 'spam' => array( 'captcha' => 'turnstile' ) );

	protected function setUp(): void {
		parent::setUp();
		Http::preventStrayRequests();
		config()->set( 'chatflow.defaults.spam.siteKey', 'public-key' );
		config()->set( 'chatflow.defaults.spam.secretKey', 'private-key' );
	}

	/** @return array<string,mixed> */
	private function engagement( Form $form ): array {
		return $this->getJson( self::API . 'forms/' . $form->id() . '/engagement' )->assertOk()->json( 'captcha' );
	}

	public function test_it_is_off_until_a_form_turns_it_on(): void {
		$form = $this->form();
		$this->assertSame( array( 'provider' => 'none', 'siteKey' => '' ), $this->engagement( $form ) );
		$this->submit( $this->start( $form )->json(), self::answers() )->assertOk();
		Http::assertNothingSent();
	}

	public function test_a_verified_visitor_is_accepted_once_per_submission(): void {
		Http::fake( array( 'challenges.cloudflare.com/*' => Http::response( array( 'success' => true, 'action' => 'cff_submit' ) ) ) );
		$form = $this->form( self::ON );
		$this->assertSame( array( 'provider' => 'turnstile', 'siteKey' => 'public-key' ), $this->engagement( $form ) );
		$session = $this->start( $form )->json();
		$key     = (string) Str::uuid();
		$done    = $this->submit( $session, self::answers(), array( 'captchaToken' => 'token-1' ), $key )->assertOk()->json( 'submission.uuid' );
		$this->submit( $session, self::answers(), array( 'captchaToken' => 'token-1' ), $key )->assertOk()->assertJsonPath( 'submission.uuid', $done );
		$this->assertSame( 'completed', Database::query( 'submissions' )->value( 'status' ) );
		Http::assertSentCount( 1 );
		Http::assertSent( static fn( Request $request ) => 'https://challenges.cloudflare.com/turnstile/v0/siteverify' === $request->url() && array( 'secret' => 'private-key', 'response' => 'token-1' ) === array_diff_key( $request->data(), array( 'idempotency_key' => 1 ) ) && Str::isUuid( $request['idempotency_key'] ) );
	}

	public function test_a_solved_check_counts_for_one_session_only(): void {
		// Like Cloudflare: a used token is good again only when asked with the same key.
		$used = array();
		Http::fake( static function ( Request $request ) use ( &$used ) {
			$first = $used[ $request['response'] ] ??= $request['idempotency_key'];
			return Http::response( $first === $request['idempotency_key'] ? array( 'success' => true ) : array( 'success' => false, 'error-codes' => array( 'timeout-or-duplicate' ) ) );
		} );
		$form = $this->form( self::ON );
		$key  = (string) Str::uuid();
		$this->submit( $this->start( $form )->json(), self::answers(), array( 'captchaToken' => 'token-1' ), $key )->assertOk();
		$this->submit( $this->start( $form )->json(), self::answers(), array( 'captchaToken' => 'token-1' ), $key )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_spam_verification' );
		$this->assertSame( 1, Database::query( 'submissions' )->where( 'status', 'completed' )->count() );
	}

	public function test_an_unverified_visitor_can_try_again(): void {
		Http::fake( array( 'challenges.cloudflare.com/*' => Http::sequence()
			->push( array( 'success' => false, 'error-codes' => array( 'timeout-or-duplicate' ) ) )
			->push( array( 'success' => true, 'action' => 'another_form' ) )
			->push( array( 'success' => true ) ) ) );
		$session = $this->start( $this->form( self::ON ) )->json();
		// Without a token there is nothing to ask Cloudflare.
		$this->submit( $session, self::answers() )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_spam_verification' );
		Http::assertNothingSent();
		$this->submit( $session, self::answers(), array( 'captchaToken' => 'used' ) )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_spam_verification' );
		$this->submit( $session, self::answers(), array( 'captchaToken' => 'elsewhere' ) )->assertStatus( 422 );
		$this->assertSame( 0, Database::query( 'submissions' )->where( 'status', 'completed' )->count() );
		$this->submit( $session, self::answers(), array( 'captchaToken' => 'fresh' ) )->assertOk();
	}

	public function test_failed_checks_are_limited_before_cloudflare_is_asked(): void {
		Http::fake( array( 'challenges.cloudflare.com/*' => Http::response( array( 'success' => false, 'error-codes' => array( 'invalid-input-response' ) ) ) ) );
		$form    = $this->form( self::ON );
		$session = $this->start( $form )->json();
		for ( $i = 0; $i < 10; $i++ ) {
			$this->submit( $session, self::answers(), array( 'captchaToken' => 'made-up-' . $i ) )->assertStatus( 422 );
		}
		$refused = $this->submit( $session, self::answers(), array( 'captchaToken' => 'made-up' ) )->assertStatus( 429 )->assertJsonPath( 'code', 'cff_submit_rate_limit' );
		$this->assertGreaterThan( 0, $refused->json( 'data.retryAfter' ) );
		Http::assertSentCount( 10 );
		// Another visitor on the same network is not held up.
		$this->submit( $this->start( $form )->json(), self::answers(), array( 'captchaToken' => 'made-up' ) )->assertStatus( 422 );
	}

	public function test_a_wrong_key_or_an_unreachable_service_is_logged_without_the_secret(): void {
		$logged = array();
		Log::shouldReceive( 'warning' )->twice()->andReturnUsing( static function ( ...$entry ) use ( &$logged ): void {
			$logged[] = json_encode( $entry );
		} );
		$calls = 0;
		Http::fake( static function () use ( &$calls ) {
			if ( ! $calls++ ) {
				return Http::response( array( 'success' => false, 'error-codes' => array( 'invalid-input-secret' ) ) );
			}
			throw new ConnectionException( 'Timed out' );
		} );
		$session = $this->start( $this->form( self::ON ) )->json();
		foreach ( array( 'one', 'two' ) as $token ) {
			$this->submit( $session, self::answers(), array( 'captchaToken' => $token ) )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_spam_verification' );
		}
		$this->assertStringContainsString( 'invalid-input-secret', $logged[0] );
		$this->assertStringNotContainsString( 'private-key', implode( $logged ) );
	}

	public function test_a_form_without_site_keys_still_accepts_submissions(): void {
		config()->set( 'chatflow.defaults.spam.secretKey', '' );
		$form = $this->form( self::ON );
		$this->assertSame( 'none', $this->engagement( $form )['provider'] );
		$this->submit( $this->start( $form )->json(), self::answers() )->assertOk();
	}

	public function test_the_secret_never_reaches_the_browser(): void {
		$form = $this->form( self::ON );
		$html = Renderer::render( $form->id() ) . $this->getJson( self::API . 'forms/' . $form->id() )->getContent() . $this->getJson( self::API . 'forms/' . $form->id() . '/engagement' )->getContent();
		$this->assertStringNotContainsString( 'private-key', $html );
	}

	public function test_a_form_can_turn_off_a_site_wide_default(): void {
		config()->set( 'chatflow.defaults.spam.captcha', 'turnstile' );
		$this->assertSame( 'turnstile', $this->engagement( $this->form() )['provider'] );
		$this->assertSame( 'none', $this->engagement( $this->form( array( 'spam' => array( 'captcha' => 'none' ) ) ) )['provider'] );
	}
}
