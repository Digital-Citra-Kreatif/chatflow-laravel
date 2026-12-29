<?php
namespace ChatFlow\Laravel\Tests\Api;

use ChatFlow\Laravel\Submissions\Submission;
use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Submissions\SessionService;
use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Tests\TestCase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Str;
use PHPUnit\Framework\Attributes\DataProvider;

final class VisitorJourneyTest extends TestCase {
	use VisitorApi;

	public function test_public_form_is_cacheable_with_etag(): void {
		$form     = $this->form();
		$response = $this->getJson( self::API . 'forms/' . $form->id() );
		$response->assertOk()->assertHeader( 'Cache-Control', 'max-age=60, must-revalidate, public' );
		$etag = $response->headers->get( 'ETag' );
		$this->assertMatchesRegularExpression( '/^"[a-f0-9]{64}"$/', $etag );
		$this->assertSame( $form->version(), $response->json( 'form.version' ) );
		$this->assertStringContainsString( '"appearance":{}', $response->getContent() );
		$this->assertStringContainsString( '"phrases":{}', $response->getContent() );
		$this->assertStringContainsString( '"media":{}', $response->getContent() );

		$this->getJson( self::API . 'forms/' . $form->id(), array( 'If-None-Match' => $etag ) )->assertStatus( 304 )->assertHeader( 'ETag', $etag );
		$this->getJson( self::API . 'forms/' . $form->id() . '?version=1' )->assertOk();
		$this->getJson( self::API . 'forms/' . $form->id() . '?version=abc' )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_invalid_version' )->assertHeader( 'Cache-Control', 'no-store, private' );
		$this->getJson( self::API . 'forms/999' )->assertNotFound()->assertJsonPath( 'code', 'cff_not_found' )->assertJsonPath( 'data.status', 404 );
		$this->getJson( self::API . 'forms/' . $form->id() . '/' )->assertOk();
	}

	public function test_engagement_and_start_token(): void {
		$form = $this->form();
		$this->getJson( self::API . 'forms/' . $form->id() . '/engagement' )->assertOk()
			->assertJson( array( 'captcha' => array( 'provider' => 'none', 'siteKey' => '' ), 'analytics' => array( 'enabled' => false, 'consentRequired' => false, 'respectDnt' => true ) ) )
			->assertJsonStructure( array( 'captcha', 'analytics', 'shownToken' ) )
			->assertHeader( 'Cache-Control', 'no-store, private' );
		$this->postJson( self::API . 'forms/' . $form->id() . '/start-token', array( 'version' => 9 ) )->assertStatus( 409 )->assertJsonPath( 'data.version', 1 );
		$token = $this->postJson( self::API . 'forms/' . $form->id() . '/start-token', array( 'version' => 1 ) )->assertOk()->assertJsonPath( 'version', 1 );
		$this->assertStringStartsWith( 's1.', $token->json( 'startToken' ) );
	}

	public function test_full_visitor_journey(): void {
		$form      = $this->form();
		$completed = array();
		Event::listen(
			'chatflow.submission_completed',
			function ( ...$args ) use ( &$completed ): void {
				$completed[] = array( $args, DB::transactionLevel() );
			}
		);
		$partials = 0;
		Event::listen( 'chatflow.submission_partial_saved', function () use ( &$partials ): void {
			++$partials;
		} );
		$started = 0;
		Event::listen( 'chatflow.session_started', function () use ( &$started ): void {
			++$started;
		} );

		$token    = $this->startToken( $form );
		$key      = (string) Str::uuid();
		$response = $this->start( $form, $token, $key );
		$response->assertCreated()->assertHeader( 'Cache-Control', 'no-store, private' );
		$session = $response->json();
		$this->assertMatchesRegularExpression( '/^[a-f0-9-]{36}$/', $session['sessionId'] );
		$this->assertSame( 0, $session['revision'] );
		$this->assertSame( 'active', $session['status'] );
		$this->assertStringStartsWith( 's1.', $session['requestToken'] );
		$this->assertStringStartsWith( 'r1.', $session['resumeToken'] );
		$this->assertSame( 'step_name', $session['currentStepId'] );
		$raw = $response->getContent();
		$this->assertStringContainsString( '"answers":{}', $raw );
		$this->assertStringContainsString( '"hidden":{}', $raw );
		$this->assertStringContainsString( '"url":{"utm_source":"x"}', $raw );
		$this->assertSame( 1, $started );

		// Idempotent replay of the start returns the same session.
		$this->start( $form, $token, $key )->assertCreated()->assertJsonPath( 'sessionId', $session['sessionId'] );
		$this->assertSame( 1, Database::query( 'sessions' )->count() );

		$this->getJson( self::API . 'sessions/' . $session['sessionId'], array( 'X-CFF-Request-Token' => $session['requestToken'] ) )->assertOk()->assertJsonPath( 'sessionId', $session['sessionId'] );
		$this->getJson( self::API . 'sessions/' . $session['sessionId'], array( 'X-CFF-Request-Token' => 'bad' ) )->assertUnauthorized()->assertJsonPath( 'code', 'cff_invalid_credential' );

		$patched = $this->mutate( 'PATCH', $session, array( 'version' => 1, 'revision' => 0, 'answers' => array( 'name' => 'Ann' ), 'stepTimings' => array( 'step_name' => 1200 ) ) );
		$patched->assertOk()->assertJsonPath( 'revision', 1 )->assertJsonPath( 'answers.name', 'Ann' )->assertJsonPath( 'currentStepId', 'step_age' );
		$this->assertSame( 1, $partials );

		$this->mutate( 'PATCH', $session, array( 'version' => 1, 'revision' => 0, 'answers' => array( 'name' => 'Bob' ) ) )
			->assertStatus( 409 )->assertJsonPath( 'code', 'cff_revision_conflict' )->assertJsonPath( 'data.revision', 1 );
		$this->mutate( 'PATCH', $session, array( 'version' => 2, 'revision' => 1, 'answers' => array( 'name' => 'Bob' ) ) )
			->assertStatus( 409 )->assertJsonPath( 'code', 'cff_version_conflict' );
		$this->mutate( 'PATCH', $session, array( 'version' => 1, 'revision' => 1, 'answers' => array( 'age' => 'old' ) ) )
			->assertStatus( 422 )->assertJsonPath( 'code', 'cff_validation_failed' );

		$session = $patched->json();
		$key     = (string) Str::uuid();
		$done    = $this->submit( $session, self::answers(), array( 'honeypot' => '' ), $key );
		$done->assertOk()->assertJsonPath( 'submission.status', 'completed' )->assertJsonPath( 'ending.id', 'end_thanks' )->assertJsonPath( 'ending.messages.0', 'Thanks Ann' );
		$uuid = $done->json( 'submission.uuid' );
		$row  = Database::query( 'submissions' )->where( 'uuid', $uuid )->first();
		$this->assertSame( 'completed', $row->status );
		$this->assertSame( array( 'name' => 'Ann', 'age' => 30, 'color' => 'red' ), json_decode( $row->answers, true ) );
		$this->assertSame( '127.0.0.0', $row->ip );
		$this->assertSame( 'x', json_decode( $row->meta, true )['utm'] ?? 'x' );
		$this->assertSame( 'completed', Database::query( 'sessions' )->value( 'status' ) );

		// The receipt replays after completion; the session itself is closed for reads.
		$this->submit( $session, self::answers(), array( 'honeypot' => '' ), $key )->assertOk()->assertJsonPath( 'submission.uuid', $uuid );
		$this->submit( $session, self::answers(), array( 'honeypot' => '' ) )->assertUnauthorized();
		$this->getJson( self::API . 'sessions/' . $session['sessionId'], array( 'X-CFF-Request-Token' => $session['requestToken'] ) )->assertUnauthorized();

		$this->assertCount( 1, $completed );
		[ $args, $level ] = $completed[0];
		$this->assertInstanceOf( Submission::class, $args[0] );
		$this->assertInstanceOf( Form::class, $args[1] );
		$this->assertSame( $uuid, $args[0]->uuid() );
		$this->assertSame( 'completed', $args[0]->status() );
		$this->assertLessThanOrEqual( 1, $level ); // The test's own wrapping transaction only.
	}

	public function test_resume_and_restart(): void {
		$form      = $this->form();
		$abandoned = array();
		Event::listen( 'chatflow.submission_abandoned', function ( ...$args ) use ( &$abandoned ): void {
			$abandoned[] = $args;
		} );
		$session = $this->start( $form )->assertCreated()->json();
		$resume  = $session['resumeToken'];
		$session = $this->mutate( 'PATCH', $session, array( 'version' => 1, 'revision' => 0, 'answers' => array( 'name' => 'Ann' ) ) )->assertOk()->json();
		$this->assertArrayNotHasKey( 'resumeToken', $session );

		$resumed = $this->postJson( self::API . 'sessions/resume', array( 'formId' => $form->id() ), array( 'X-CFF-Resume-Token' => $resume ) );
		$resumed->assertOk()->assertJsonPath( 'sessionId', $session['sessionId'] )->assertJsonPath( 'answers.name', 'Ann' )->assertJsonPath( 'revision', 1 );
		$this->postJson( self::API . 'sessions/resume', array( 'formId' => $form->id() ), array( 'X-CFF-Resume-Token' => 'r1.bad' ) )->assertUnauthorized();

		$closed = $this->mutate( 'DELETE', $session, array( 'version' => 1, 'revision' => 1 ) );
		$closed->assertOk()->assertExactJson( array( 'closed' => true ) );
		$this->assertSame( 'abandoned', Database::query( 'submissions' )->value( 'status' ) );
		$this->assertNotNull( Database::query( 'submissions' )->value( 'abandoned_at' ) );
		$this->assertSame( 'closed', Database::query( 'sessions' )->value( 'status' ) );
		$this->assertCount( 1, $abandoned );
		$this->assertInstanceOf( Submission::class, $abandoned[0][0] );
		$this->postJson( self::API . 'sessions/resume', array( 'formId' => $form->id() ), array( 'X-CFF-Resume-Token' => $resumed->json( 'resumeToken' ) ) )->assertUnauthorized();
	}

	/** Start a session with the page's "shown" token, as the runtime does. */
	private function startShown( Form $form, string $shown ): array {
		return $this->postJson(
			self::API . 'sessions',
			array(
				'formId'     => $form->id(),
				'version'    => $form->version(),
				'meta'       => array( 'pageUrl' => 'http://localhost/contact' ),
				'prefill'    => (object) array(),
				'shownToken' => $shown,
			),
			array(
				'X-CFF-Start-Token' => $this->startToken( $form ),
				'Idempotency-Key'   => (string) Str::uuid(),
			)
		)->assertCreated()->json();
	}

	private function shownToken( Form $form, int $ago ): string {
		return SessionService::signer()->issue( 'shown', array( 'formId' => $form->id(), 'version' => $form->version() ), time() - $ago, 86400 );
	}

	public function test_the_engagement_config_signs_when_the_form_was_shown(): void {
		$form  = $this->form();
		$token = $this->getJson( self::API . 'forms/' . $form->id() . '/engagement' )->assertOk()->json( 'shownToken' );
		$this->assertIsString( $token );
		$claims = SessionService::signer()->verify( $token, 'shown', array( 'formId' => $form->id(), 'version' => $form->version() ), time() );
		$this->assertNotNull( $claims );
		$this->assertEqualsWithDelta( time(), $claims['iat'], 2 );
	}

	/** A session started on the first touch (lazyStart) and answered in one click is not spam: the trap counts from when the form was shown. */
	public function test_the_time_trap_counts_from_when_the_form_was_shown(): void {
		$form = $this->form( array( 'spam' => array( 'minSeconds' => 5 ) ) );
		$this->submit( $this->startShown( $form, $this->shownToken( $form, 10 ) ), self::answers() )->assertOk();
		$this->assertSame( 'completed', Database::query( 'submissions' )->value( 'status' ) );
	}

	/** @return array<string, array{0: callable(Form, Form): string}> */
	public static function untrustedShownTokens(): array {
		return array(
			'shown just now'       => array( fn( Form $form ) => SessionService::signer()->issue( 'shown', array( 'formId' => $form->id(), 'version' => $form->version() ), time(), 86400 ) ),
			'for another form'     => array( fn( Form $form, Form $other ) => SessionService::signer()->issue( 'shown', array( 'formId' => $other->id(), 'version' => $other->version() ), time() - 10, 86400 ) ),
			'a start token'        => array( fn( Form $form ) => SessionService::signer()->issue( 'start', array( 'formId' => $form->id(), 'version' => $form->version() ), time() - 10 ) ),
			'tampered'             => array( fn( Form $form ) => 's1.' . rtrim( strtr( base64_encode( (string) json_encode( array( 'purpose' => 'shown', 'iat' => time() - 10 ) ) ), '+/', '-_' ), '=' ) . '.forged' ),
		);
	}

	#[DataProvider( 'untrustedShownTokens' )]
	public function test_a_shown_token_that_does_not_verify_counts_for_nothing( callable $token ): void {
		$form  = $this->form( array( 'spam' => array( 'minSeconds' => 5 ) ) );
		$other = $this->form( array(), 'Other' );
		$this->submit( $this->startShown( $form, $token( $form, $other ) ), self::answers() )->assertOk();
		$row = Database::query( 'submissions' )->where( 'form_id', $form->id() )->first();
		$this->assertSame( 'spam', $row->status );
		$this->assertSame( array( 'time_trap' ), json_decode( $row->spam_reasons, true ) );
	}

	public function test_the_time_trap_counts_from_a_cached_page_with_an_older_version(): void {
		$old   = $this->form( array( 'spam' => array( 'minSeconds' => 5 ) ) );
		$shown = $this->shownToken( $old, 10 );
		$forms = new FormRepository();
		$draft = $forms->saveDraft( $old->id(), $old->schema(), $old->settings(), $old->draftRevision() );
		$form  = $forms->publish( $old->id(), $draft->draftRevision() );
		$this->assertSame( 2, $form->version() );
		$this->submit( $this->startShown( $form, $shown ), self::answers() )->assertOk();
		$this->assertSame( 'completed', Database::query( 'submissions' )->value( 'status' ) );
	}

	public function test_spam_is_stored_but_answered_like_success(): void {
		$form      = $this->form( array( 'spam' => array( 'minSeconds' => 60 ) ) );
		$completed = 0;
		Event::listen( 'chatflow.submission_completed', function () use ( &$completed ): void {
			++$completed;
		} );

		$session = $this->start( $form )->json();
		$this->submit( $session, self::answers() )->assertOk()->assertJsonPath( 'submission.status', 'completed' );
		$row = Database::query( 'submissions' )->first();
		$this->assertSame( 'spam', $row->status );
		$this->assertSame( array( 'time_trap' ), json_decode( $row->spam_reasons, true ) );

		$form    = $this->form( array(), 'Second' );
		$session = $this->start( $form )->json();
		$this->submit( $session, self::answers(), array( 'honeypot' => 'https://spam.example' ) )->assertOk()->assertJsonPath( 'submission.status', 'completed' );
		$row = Database::query( 'submissions' )->where( 'form_id', $form->id() )->first();
		$this->assertSame( 'spam', $row->status );
		$this->assertSame( array( 'honeypot' ), json_decode( $row->spam_reasons, true ) );
		$this->assertSame( 0, $completed );
	}

	/** The submission and its notifications are stored together: a failure in between keeps neither. */
	public function test_a_submission_is_never_stored_without_its_notifications(): void {
		$form    = $this->form();
		$session = $this->start( $form )->json();
		$broken  = true;
		DB::beforeExecuting(
			static function ( string $query ) use ( &$broken ): void {
				if ( $broken && str_contains( $query, Database::table( 'deliveries' ) ) ) {
					throw new \RuntimeException( 'Database went away' );
				}
			}
		);
		$this->submit( $session, self::answers() )->assertStatus( 500 );
		$this->assertSame( 0, Database::query( 'submissions' )->where( 'status', 'completed' )->count() );

		// The visitor presses Submit again.
		$broken = false;
		$this->submit( $session, self::answers() )->assertOk();
		$this->assertSame( 1, Database::query( 'submissions' )->where( 'status', 'completed' )->count() );
		$this->assertSame( array( 'async' ), Database::query( 'deliveries' )->pluck( 'channel' )->all() );
	}

	public function test_submit_rate_limit(): void {
		$form  = $this->form( array( 'spam' => array( 'rateLimit' => 1, 'rateWindowSeconds' => 300 ) ) );
		$first = $this->start( $form )->json();
		$this->submit( $first, self::answers() )->assertOk();
		$second = $this->start( $form )->json();
		$this->submit( $second, self::answers() )->assertStatus( 429 )->assertJsonPath( 'code', 'cff_submit_rate_limit' );
		// Seconds until a submit would pass, at most the window plus the weighted fade.
		$this->assertGreaterThan( 0, $this->submit( $second, self::answers() )->json( 'data.retryAfter' ) );
		$this->assertSame( 'active', Database::query( 'sessions' )->where( 'public_id', $second['sessionId'] )->value( 'status' ) );
	}

	public function test_the_submit_limit_counts_an_ipv6_network_once(): void {
		$form = $this->form( array( 'spam' => array( 'rateLimit' => 1 ) ) );
		foreach ( array( '2001:db8:1:2::1' => 200, '2001:db8:1:2:9:9:9:9' => 429, '2001:db8:1:3::1' => 200 ) as $ip => $status ) {
			$this->withServerVariables( array( 'REMOTE_ADDR' => $ip ) );
			$this->submit( $this->start( $form )->json(), self::answers() )->assertStatus( $status );
		}
	}

	/** A transaction the database ended for a deadlock runs again, and its events still fire once. */
	public function test_a_deadlock_is_retried_without_repeating_events(): void {
		$form    = $this->form();
		$started = 0;
		Event::listen( 'chatflow.session_started', static function () use ( &$started ): void {
			++$started;
		} );
		$token = $this->startToken( $form );
		$tries = 0;
		DB::beforeExecuting(
			static function ( string $query ) use ( &$tries ): void {
				// The statement after the session is stored, inside the transaction.
				if ( str_starts_with( $query, 'update' ) && str_contains( $query, Database::table( 'requests' ) ) && 1 === ++$tries ) {
					throw new \PDOException( 'SQLSTATE[40001]: Serialization failure: 1213 Deadlock found when trying to get lock; try restarting transaction' );
				}
			}
		);
		// Only the outermost transaction runs again, so leave the test's own one meanwhile.
		DB::commit();
		try {
			$this->start( $form, $token )->assertCreated();
			$this->assertSame( array( 2, 1, 1 ), array( $tries, $started, Database::query( 'sessions' )->count() ) );
		} finally {
			foreach ( array( 'forms', 'form_versions', 'sessions', 'requests', 'rate_limits' ) as $table ) {
				Database::query( $table )->delete();
			}
			DB::beginTransaction();
		}
	}

	public function test_start_requires_valid_token_and_key(): void {
		$form = $this->form();
		$this->start( $form, 'bad' )->assertUnauthorized()->assertJsonPath( 'code', 'cff_invalid_credential' );
		$this->start( $form, null, 'not-a-uuid' )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_invalid_idempotency_key' );
	}

	public function test_login_limits_use_the_auth_guard(): void {
		$form = $this->form( array( 'limits' => array( 'requireLogin' => true ) ) );
		$this->start( $form )->assertUnauthorized()->assertJsonPath( 'code', 'cff_login_required' );
		$this->actingAs( $this->user( 7 ) );
		$this->start( $form )->assertCreated();
	}

	public function test_unavailable_features(): void {
		$form    = $this->form();
		$session = $this->start( $form )->json();
		$headers = array( 'X-CFF-Request-Token' => $session['requestToken'] );
		$this->postJson( self::API . 'sessions/' . $session['sessionId'] . '/magic-link', array( 'channel' => 'email', 'consent' => true ), $headers )->assertOk()->assertExactJson( array( 'accepted' => true ) );
		$this->postJson( self::API . 'sessions/magic-resume', array( 'formId' => $form->id() ), array( 'X-CFF-Magic-Token' => 'x' ) )->assertUnauthorized()->assertJsonPath( 'code', 'cff_magic_invalid' );
		$this->post( self::API . 'sessions/' . $session['sessionId'] . '/uploads', array( 'fieldId' => 'f', 'file' => \Illuminate\Http\UploadedFile::fake()->create( 'a.txt', 1 ) ), $headers )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_upload_field' );
		$this->post( self::API . 'sessions/' . $session['sessionId'] . '/uploads', array( 'fieldId' => 'f', 'file' => \Illuminate\Http\UploadedFile::fake()->create( 'a.txt', 1 ) ), array( 'X-CFF-Request-Token' => 'bad' ) )->assertUnauthorized();

		$events = self::API . 'sessions/' . $session['sessionId'] . '/events';
		$this->postJson( $events, array( 'events' => array( array( 'event' => 'view', 'stepId' => '' ) ) ), $headers )->assertOk()->assertExactJson( array( 'stored' => 0 ) );
		$this->postJson( $events, array( 'events' => array( array( 'event' => 'nope' ) ) ), $headers )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_events_invalid' );
		$this->postJson( $events, array( 'events' => array() ), array( 'X-CFF-Request-Token' => 'bad' ) )->assertUnauthorized()->assertJsonPath( 'code', 'cff_unauthorized' );
	}

	/** A redirect the server refuses must not cost the owner the submission. */
	public function testARefusedRedirectStillCompletesTheSubmission(): void {
		$repository                      = new \ChatFlow\Laravel\Forms\FormRepository();
		$schema                          = self::schema();
		$schema['endings'][0]['type']    = 'redirect';
		$schema['endings'][0]['url']     = 'http://shop.example.org/thanks';
		$form                            = $repository->create( 'Redirect', $schema, array( 'spam' => array( 'minSeconds' => 0 ) ) );
		$form                            = $repository->publish( $form->id(), $form->draftRevision() );
		$response                        = $this->submit( $this->start( $form )->json(), self::answers() );
		$response->assertOk()->assertJsonMissingPath( 'redirectUrl' )->assertJsonPath( 'submission.status', 'completed' );
		$this->assertDatabaseHas( 'cff_submissions', array( 'uuid' => $response->json( 'submission.uuid' ), 'status' => 'completed' ) );
	}

	public function test_a_question_with_show_if_is_only_asked_and_accepted_when_it_is_met(): void {
		$repository                  = new FormRepository();
		$schema                      = self::schema();
		$schema['steps'][1]['showIf'] = array( 'all' => array( array( 'field' => 'name', 'op' => 'eq', 'value' => 'Ann' ) ) );
		$draft                       = $repository->create( 'Conditional', $schema, array( 'spam' => array( 'minSeconds' => 0 ) ) );
		$form                        = $repository->publish( $draft->id(), $draft->draftRevision() );
		$this->assertSame( $schema['steps'][1]['showIf'], $form->schema()['steps'][1]['showIf'] );

		$session = $this->start( $form )->json();
		$this->submit( $session, array( 'name' => 'Ben', 'age' => 30, 'color' => 'red' ) )->assertStatus( 422 );
		$this->submit( $session, array( 'name' => 'Ben', 'color' => 'red' ) )->assertOk();
		$this->submit( $this->start( $form )->json(), array( 'name' => 'Ann', 'age' => 30, 'color' => 'red' ) )->assertOk();
	}
}
