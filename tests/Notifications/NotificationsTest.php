<?php
namespace ChatFlow\Laravel\Tests\Notifications;

use ChatFlow\Laravel\ChatFlow;
use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Notifications\DeliverNotification;
use ChatFlow\Laravel\Notifications\Html;
use ChatFlow\Laravel\Notifications\Outbox;
use ChatFlow\Laravel\Notifications\Renderer;
use ChatFlow\Laravel\Submissions\Submission;
use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Tests\Admin\AdminTestCase;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Str;
use Symfony\Component\Mime\Email;

final class NotificationsTest extends AdminTestCase {
	/** @return list<Email> */
	private function sent(): array {
		return array_map( static fn( $message ) => $message->getOriginalMessage(), iterator_to_array( $this->app['mailer']->getSymfonyTransport()->messages() ) );
	}

	/** Stores and queues the notifications of an event, as a submit or the sweep does. */
	private static function notify( Submission $submission, Form $form, string $event = 'submission.completed' ): void {
		$outbox = new Outbox();
		$outbox->schedule( $outbox->enqueue( $submission, $form, $event ) );
	}

	/** @return array<string,mixed> */
	private static function notifications(): array {
		return array(
			'notifications' => array(
				'admin'          => array(
					array(
						'id'         => 'admin_1',
						'enabled'    => true,
						'to'         => array( 'owner@example.org' ),
						'cc'         => array( 'cc@example.org' ),
						'emailField' => 'email',
						'subject'    => 'New entry from {{name}} on {{form_title}}',
						'body'       => "<p>Hello <script>alert(1)</script><strong>team</strong></p>\n\n{{all_answers}}\n\n{{admin_link}}\n\n[cff_button url=\"https://example.org/?n={{name}}\"]Open[/cff_button]<a href=\"javascript:alert(1)\" onclick=\"x()\">bad</a>",
					),
				),
				'autoresponders' => array(
					array(
						'id'         => 'auto_1',
						'enabled'    => true,
						'emailField' => 'email',
						'subject'    => 'Thanks {{name}}',
						'body'       => 'We received your answers.',
					),
				),
			),
		);
	}

	public function test_completed_event_queues_and_sends_admin_mail_and_autoresponder(): void {
		$form       = $this->published( self::notifications() );
		$submission = $this->submission( $form, array( 'name' => 'Ada' ) );
		self::notify( $submission, $form );

		$rows = Database::query( 'deliveries' )->where( 'submission_id', $submission->id() )->orderBy( 'id' )->get();
		$this->assertSame( array( 'admin_mail', 'autoresponder', 'async' ), $rows->pluck( 'channel' )->all() );
		$this->assertSame( array( 'sent', 'sent', 'sent' ), $rows->pluck( 'status' )->all() );
		$this->assertSame( 1, (int) $rows[0]->attempts );

		$sent = $this->sent();
		$this->assertCount( 2, $sent );
		$admin = $sent[0];
		$this->assertSame( 'New entry from Ada on Contact form', $admin->getSubject() );
		$this->assertSame( 'owner@example.org', $admin->getTo()[0]->getAddress() );
		$this->assertSame( 'cc@example.org', $admin->getCc()[0]->getAddress() );
		$this->assertSame( 'ada@example.org', $admin->getReplyTo()[0]->getAddress() );
		$html = (string) $admin->getHtmlBody();
		$this->assertStringContainsString( '<strong>team</strong>', $html );
		$this->assertStringNotContainsString( '<script', $html );
		$this->assertStringNotContainsString( 'javascript:', $html );
		$this->assertStringNotContainsString( 'onclick', $html );
		$this->assertStringContainsString( '<th style="padding:8px;border-bottom:1px solid #ddd;text-align:left">Name</th>', $html );
		$this->assertStringContainsString( 'http://localhost/chatflow/admin?page=cff-submissions&amp;submission=' . $submission->id(), $html );
		$this->assertStringContainsString( 'href="https://example.org/?n=Ada"', $html );
		$this->assertStringContainsString( '<h2>Contact form</h2>', $html );
		$this->assertStringContainsString( 'Name: Ada', (string) $admin->getTextBody() );

		$auto = $sent[1];
		$this->assertSame( 'Thanks Ada', $auto->getSubject() );
		$this->assertSame( 'ada@example.org', $auto->getTo()[0]->getAddress() );
		$this->assertStringNotContainsString( 'page=cff-submissions', (string) $auto->getHtmlBody() );

		$notes = Database::query( 'submission_notes' )->where( 'submission_id', $submission->id() )->where( 'type', 'delivery' )->pluck( 'body' )->all();
		$this->assertContains( 'admin_mail_sent', array_map( static fn( $body ) => json_decode( $body, true )['code'], $notes ) );

		// The same event again is deduplicated.
		self::notify( $submission, $form );
		$this->assertSame( 3, Database::query( 'deliveries' )->count() );
		$this->assertCount( 2, $this->sent() );
	}

	public function test_jobs_use_the_configured_queue_and_respect_filters(): void {
		Queue::fake();
		$this->app['config']->set( 'chatflow.queue.connection', 'redis' );
		$this->app['config']->set( 'chatflow.queue.name', 'mail' );
		$form       = $this->published( self::notifications() );
		$submission = $this->submission( $form );
		self::notify( $submission, $form );
		Queue::assertPushed( DeliverNotification::class, static fn( DeliverNotification $job ) => 'redis' === $job->connection && 'mail' === $job->queue );
		Queue::assertPushed( DeliverNotification::class, 3 );

		ChatFlow::filter(
			'email_args',
			static function ( array $args ): array {
				$args['subject'] = 'Filtered';
				return $args;
			}
		);
		$id = (int) Database::query( 'deliveries' )->where( 'channel', 'admin_mail' )->value( 'id' );
		( new DeliverNotification( $id ) )->handle();
		$this->assertSame( 'Filtered', $this->sent()[0]->getSubject() );
	}

	public function test_failures_retry_with_backoff_then_fail(): void {
		Queue::fake();
		$settings                                         = self::notifications();
		$settings['notifications']['admin'][0]['to']      = array( 'not-an-email' );
		$settings['notifications']['autoresponders']      = array();
		$form                                             = $this->published( $settings );
		$submission                                       = $this->submission( $form );
		$id = ( new Outbox() )->enqueue( $submission, $form, 'submission.completed' )[0];

		( new DeliverNotification( $id ) )->handle();
		$row = Database::query( 'deliveries' )->where( 'id', $id )->first();
		$this->assertSame( 'pending', $row->status );
		$this->assertSame( 'mail_invalid_recipient', $row->last_error );
		$this->assertEqualsWithDelta( time() + 60, strtotime( $row->next_attempt_at . ' UTC' ), 5 );
		// Not due yet.
		( new DeliverNotification( $id ) )->handle();
		$this->assertSame( 1, (int) Database::query( 'deliveries' )->where( 'id', $id )->value( 'attempts' ) );

		// The waits grow and add up to about a day.
		$waited = 60;
		foreach ( array( 300, 900, 3600, 7200, 14400, 28800, 28800 ) as $wait ) {
			Database::query( 'deliveries' )->where( 'id', $id )->update( array( 'next_attempt_at' => Database::now() ) );
			( new DeliverNotification( $id ) )->handle();
			$row = Database::query( 'deliveries' )->where( 'id', $id )->first();
			$this->assertSame( 'pending', $row->status );
			$this->assertEqualsWithDelta( time() + $wait, strtotime( $row->next_attempt_at . ' UTC' ), 5 );
			$waited += $wait;
		}
		$this->assertEqualsWithDelta( 86400, $waited, 3600 );
		// An admin does not have to wait for it.
		$this->assertTrue( ( new Outbox() )->retry( $id, $submission->id() ) );
		Database::query( 'deliveries' )->where( 'id', $id )->update( array( 'attempts' => 8, 'last_error' => 'mail_invalid_recipient' ) );
		$this->assertSame( array( 'failed' => 0, 'retrying' => 1, 'days' => 7 ), Outbox::summary() );
		Database::query( 'deliveries' )->where( 'id', $id )->update( array( 'next_attempt_at' => Database::now() ) );
		( new DeliverNotification( $id ) )->handle();
		$row = Database::query( 'deliveries' )->where( 'id', $id )->first();
		$this->assertSame( 'failed', $row->status );
		$this->assertSame( 9, (int) $row->attempts );
		$this->assertSame( array( 'failed' => 1, 'retrying' => 0, 'days' => 7 ), Outbox::summary() );
		$this->assertCount( 0, $this->sent() );

		// Manual retry through the API.
		$this->signIn();
		$this->api( 'POST', 'submissions/' . $submission->id() . '/retry', array( 'deliveryId' => $id ) )->assertOk()->assertExactJson( array( 'queued' => true ) );
		$this->assertSame( 'pending', Database::query( 'deliveries' )->where( 'id', $id )->value( 'status' ) );
		$this->api( 'POST', 'submissions/' . $submission->id() . '/retry', array( 'deliveryId' => $id ) )->assertStatus( 409 );
		$activity = $this->api( 'GET', 'submissions/' . $submission->id() . '/activity?page=1&perPage=100' )->assertOk();
		$this->assertContains( $id, array_column( $activity->json( 'deliveries' ), 'id' ) );
		$this->assertNotEmpty( $activity->json( 'items' ) );
	}

	public function test_abandoned_event_notifies_admins_only_when_enabled(): void {
		$settings                                     = self::notifications();
		$settings['notifications']['notifyAbandoned'] = true;
		$form                                         = $this->published( $settings );
		$submission                                   = $this->submission( $form, array(), 'abandoned' );
		self::notify( $submission, $form, 'submission.abandoned' );
		$this->assertSame( array( 'admin_mail' ), Database::query( 'deliveries' )->pluck( 'channel' )->all() );

		$quiet = $this->published( self::notifications() );
		self::notify( $this->submission( $quiet, array(), 'abandoned' ), $quiet, 'submission.abandoned' );
		$this->assertSame( 1, Database::query( 'deliveries' )->count() );
	}

	public function test_recovery_requeues_interrupted_deliveries(): void {
		$form       = $this->published( self::notifications() );
		$submission = $this->submission( $form );
		Queue::fake();
		$ids = ( new Outbox() )->enqueue( $submission, $form, 'submission.completed' );
		Database::query( 'deliveries' )->where( 'id', $ids[0] )->update( array( 'status' => 'processing', 'attempts' => 1, 'next_attempt_at' => gmdate( 'Y-m-d H:i:s', time() - 1 ) ) );
		$this->artisan( 'chatflow:retry-deliveries' )->assertSuccessful();
		$this->assertSame( 'pending', Database::query( 'deliveries' )->where( 'id', $ids[0] )->value( 'status' ) );
		Queue::assertPushed( DeliverNotification::class, 3 );
	}

	public function test_preview_test_send_resend_and_content_templates(): void {
		$this->signIn();
		$form = $this->published( self::notifications() );
		$preview = $this->api( 'POST', 'notifications/preview', array( 'formId' => $form->id(), 'notificationId' => 'admin_1', 'answers' => array( 'name' => 'Preview person' ) ) )->assertOk();
		$this->assertSame( 'New entry from Preview person on Contact form', $preview->json( 'subject' ) );
		$this->assertStringContainsString( '<!doctype html>', $preview->json( 'html' ) );
		$this->assertStringContainsString( 'Preview person', $preview->json( 'plain' ) );
		$this->api( 'POST', 'notifications/preview', array( 'formId' => $form->id(), 'notificationId' => 'missing' ) )->assertNotFound();
		$this->api( 'POST', 'notifications/preview', array( 'formId' => $form->id(), 'notificationId' => 'admin_1', 'answers' => 'x' ) )->assertStatus( 422 );

		$this->api( 'POST', 'notifications/test', array( 'formId' => $form->id(), 'notificationId' => 'admin_1', 'to' => 'bad' ) )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_invalid_email' );
		$this->api( 'POST', 'notifications/test', array( 'formId' => $form->id(), 'notificationId' => 'admin_1', 'to' => 'tester@example.org' ) )->assertOk()->assertExactJson( array( 'sent' => true, 'to' => 'tester@example.org' ) );
		$sent = $this->sent();
		$this->assertCount( 1, $sent );
		$this->assertSame( 'tester@example.org', $sent[0]->getTo()[0]->getAddress() );
		$this->assertSame( array(), $sent[0]->getCc() );
		$this->assertSame( 0, Database::query( 'deliveries' )->count() );

		$submission = $this->submission( $form );
		$this->api( 'POST', 'submissions/' . $submission->id() . '/resend', array( 'requestId' => 'nope' ) )->assertStatus( 422 );
		$request = (string) Str::uuid();
		$this->api( 'POST', 'submissions/' . $submission->id() . '/resend', array( 'requestId' => $request ) )->assertStatus( 202 )->assertExactJson( array( 'queued' => 2 ) );
		$this->api( 'POST', 'submissions/' . $submission->id() . '/resend', array( 'requestId' => $request ) )->assertStatus( 202 );
		$this->assertSame( 2, Database::query( 'deliveries' )->where( 'event', 'notification.resend' )->count() );
		$this->assertCount( 3, $this->sent() );

		$this->api( 'GET', 'notifications/templates' )->assertOk()->assertExactJson( array( 'items' => array() ) );
		$saved = $this->api( 'POST', 'notifications/templates', array( 'title' => 'Welcome', 'subject' => 'Hi {{name}}', 'body' => '<p>Hi</p><script>x</script>' ) )->assertOk();
		$this->assertSame( '<p>Hi</p>', $saved->json( 'items.0.body' ) );
		$this->api( 'POST', 'notifications/templates', array( 'title' => '', 'subject' => '', 'body' => '' ) )->assertStatus( 422 );
		$this->api( 'GET', 'notifications/templates' )->assertOk()->assertJsonCount( 1, 'items' );
		$this->api( 'DELETE', 'notifications/templates', array( 'id' => $saved->json( 'items.0.id' ) ) )->assertOk()->assertExactJson( array( 'items' => array() ) );
		$this->api( 'DELETE', 'notifications/templates', array( 'id' => 'x' ) )->assertStatus( 422 );
	}

	public function test_emails_show_choices_and_yes_or_no_as_the_visitor_saw_them(): void {
		$schema = array(
			'schemaVersion' => 1,
			'bot'           => array( 'name' => 'Assistant' ),
			'steps'         => array(
				self::question( 'plan', 'single_choice', array( array( 'id' => 'o1', 'value' => 'opt_1', 'label' => 'Small & simple' ), array( 'id' => 'o2', 'value' => 'opt_2', 'label' => 'Large' ) ) ),
				self::question( 'extras', 'multi_choice', array( array( 'id' => 'o3', 'value' => 'opt_3', 'label' => 'Delivery' ), array( 'id' => 'o4', 'value' => 'other', 'label' => 'Something else' ) ) ),
				self::question( 'member', 'yes_no' ),
				self::question( 'news', 'yes_no' ),
			),
			'endings'       => array( array( 'id' => 'end', 'type' => 'message', 'messages' => array( 'Thanks' ) ) ),
		);
		$form    = new Form( 1, 'Order', 'order', $schema, array( 'language' => 'id', 'phrases' => array( 'no' => 'Belum' ) ), 1, 1, 'publish' );
		$answers = array( 'plan' => 'opt_1', 'extras' => array( 'opt_3', array( 'value' => 'other', 'other' => 'Gift wrap' ) ), 'member' => true, 'news' => false );
		$row     = array( 'id' => 1, 'uuid' => (string) Str::uuid(), 'form_id' => 1, 'form_version' => 1, 'status' => 'completed', 'answers' => (string) json_encode( $answers ), 'meta' => '{}', 'ending_id' => 'end', 'created_at' => '2026-01-01 00:00:00' );
		$email   = ( new Renderer() )->render( array( 'subject' => '{{plan}} / {{member}}', 'body' => '{{all_answers}} [cff_button url="https://example.org/?plan={{plan}}"]{{plan}}[/cff_button]' ), new Submission( $row, $form ), $form );

		$this->assertSame( 'Small & simple / Ya', $email['subject'] );
		foreach ( array( 'plan: Small & simple', 'extras: Delivery, Something else: Gift wrap', 'member: Ya', 'news: Belum' ) as $line ) {
			$this->assertStringContainsString( $line, $email['plain'] );
		}
		$this->assertStringContainsString( '>Small &amp; simple</td>', $email['html'] );
		$this->assertStringContainsString( '>Belum</td>', $email['html'] );
		// An address keeps the stored value, which the page behind it expects.
		$this->assertStringContainsString( 'https://example.org/?plan=opt_1', $email['html'] );
	}

	public function test_only_the_team_gets_hidden_fields_in_all_answers(): void {
		$this->signIn();
		$schema            = self::emailSchema();
		$schema['steps'][] = self::question( 'campaign', 'hidden' );
		$settings          = self::notifications();
		$settings['notifications']['autoresponders'][0]['body'] = '{{all_answers}}';
		$repository = new FormRepository();
		$form       = $repository->create( 'Contact form', $schema, $settings );
		$form       = $repository->publish( $form->id(), $form->draftRevision() );
		$submission = $this->submission( $form, array( 'campaign' => 'spring-sale' ) );
		$both       = static fn( string $html, string $plain ): string => $html . $plain;
		$mails      = fn(): array => array_map( static fn( Email $mail ): string => $both( (string) $mail->getHtmlBody(), (string) $mail->getTextBody() ), $this->sent() );
		$body       = array( 'formId' => $form->id(), 'submissionId' => $submission->id() );

		self::notify( $submission, $form );
		$this->api( 'POST', 'submissions/' . $submission->id() . '/resend', array( 'requestId' => (string) Str::uuid() ) )->assertStatus( 202 );
		foreach ( array( 'admin_1', 'auto_1' ) as $id ) {
			$this->api( 'POST', 'notifications/test', $body + array( 'notificationId' => $id, 'to' => 'tester@example.org' ) )->assertOk();
		}
		// Delivered, resent and tested: each time the team's email has it in both parts, the visitor's in neither.
		$this->assertSame( array( 2, 0, 2, 0, 2, 0 ), array_map( static fn( string $mail ): int => substr_count( $mail, 'spring-sale' ), $mails() ) );
		foreach ( $mails() as $mail ) {
			$this->assertStringContainsString( 'ada@example.org', $mail );
		}
		foreach ( array( 'admin_1' => 2, 'auto_1' => 0 ) as $id => $count ) {
			$preview = $this->api( 'POST', 'notifications/preview', $body + array( 'notificationId' => $id ) )->assertOk();
			$this->assertSame( $count, substr_count( $both( $preview->json( 'html' ), $preview->json( 'plain' ) ), 'spring-sale' ) );
		}

		// Named by its own tag it is shown to everyone.
		$settings['notifications']['autoresponders'][0]['body'] = 'From {{campaign}}';
		$named = ( new Renderer() )->render( $settings['notifications']['autoresponders'][0], $submission, $form );
		$this->assertStringContainsString( 'From spring-sale', $named['html'] );
		$this->assertStringContainsString( 'From spring-sale', $named['plain'] );
	}

	/** @param list<array<string,string>> $options
	 *  @return array<string,mixed> */
	private static function question( string $key, string $type, array $options = array() ): array {
		return array_filter( array( 'id' => 'step_' . $key, 'key' => $key, 'type' => $type, 'label' => $key, 'messages' => array( '?' ), 'options' => $options ) );
	}

	public function test_repeating_an_earlier_resend_leaves_the_newer_one(): void {
		$this->signIn();
		Queue::fake();
		$submission = $this->submission( $this->published( self::notifications() ) );
		$first      = (string) Str::uuid();
		$pending    = fn(): array => Database::query( 'deliveries' )->where( 'event', 'notification.resend' )->where( 'status', 'pending' )->orderBy( 'id' )->pluck( 'id' )->all();
		$this->api( 'POST', 'submissions/' . $submission->id() . '/resend', array( 'requestId' => $first ) )->assertStatus( 202 );
		$old = $pending();
		$this->api( 'POST', 'submissions/' . $submission->id() . '/resend', array( 'requestId' => (string) Str::uuid() ) )->assertStatus( 202 );
		$new = $pending();
		$this->assertCount( 2, $new );
		$this->assertSame( array(), array_intersect( $old, $new ) );
		$this->api( 'POST', 'submissions/' . $submission->id() . '/resend', array( 'requestId' => $first ) )->assertStatus( 202 );
		$this->assertSame( $new, $pending() );
	}

	public function test_a_test_send_reports_a_mail_failure_at_once(): void {
		$this->signIn();
		$form = $this->published( self::notifications() );
		$body = array( 'formId' => $form->id(), 'notificationId' => 'admin_1', 'to' => 'tester@example.org' );
		Mail::shouldReceive( 'send' )->andThrow( new \RuntimeException( 'Connection refused by smtp.internal' ) );
		$english = $this->api( 'POST', 'notifications/test', $body )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_test_failed' )->assertJsonPath( 'data.reason', 'mail_exception' )->json( 'message' );
		$this->assertStringContainsString( 'was not sent', $english );
		$this->assertStringNotContainsString( 'smtp.internal', $english );
		$this->app->setLocale( 'id' );
		$this->assertStringContainsString( 'gagal dikirim', $this->api( 'POST', 'notifications/test', $body )->json( 'message' ) );
	}

	/** A custom queued action that fails is tried again on the same schedule as an email. */
	public function test_previews_and_test_sends_use_the_filtered_payload(): void {
		$this->signIn();
		$form       = $this->published( self::notifications() );
		$submission = $this->submission( $form );
		$name       = $submission->answers()['name'];
		ChatFlow::filter(
			'submission_payload',
			static function ( array $payload ): array {
				$payload['answers']['name'] = 'Hidden';
				return $payload;
			}
		);
		$body    = array( 'formId' => $form->id(), 'notificationId' => 'admin_1', 'submissionId' => $submission->id() );
		$preview = $this->api( 'POST', 'notifications/preview', $body )->assertOk();
		$this->assertSame( 'New entry from Hidden on Contact form', $preview->json( 'subject' ) );
		$this->api( 'POST', 'notifications/test', $body + array( 'to' => 'tester@example.org' ) )->assertOk();
		$this->assertSame( 'New entry from Hidden on Contact form', $this->sent()[0]->getSubject() );
		$this->assertStringNotContainsString( $name, (string) $this->sent()[0]->getHtmlBody() );
	}

	public function test_an_outdated_cookie_field_is_never_in_a_test_send(): void {
		$this->signIn();
		$form              = $this->published( self::notifications() );
		$schema            = $form->schema();
		$schema['steps'][] = array( 'id' => 'step_c', 'key' => 'session', 'type' => 'hidden', 'settings' => array( 'source' => 'cookie', 'sourceKey' => 'laravel_session' ) );
		// Published before the cookie rules, which refuse such a form today.
		Database::query( 'form_versions' )->where( 'form_id', $form->id() )->update( array( 'schema' => Database::json( $schema ) ) );
		$this->api( 'POST', 'notifications/test', array( 'formId' => $form->id(), 'notificationId' => 'admin_1', 'to' => 'tester@example.org' ) )->assertStatus( 422 )->assertJsonPath( 'code', 'cff_restricted_cookie' );
		$this->assertCount( 0, $this->sent() );
	}

	public function test_a_failing_async_listener_is_retried(): void {
		$form       = $this->published();
		$submission = $this->submission( $form );
		$calls      = 0;
		Event::listen(
			'chatflow.submission_completed_async',
			static function () use ( &$calls ): void {
				if ( 1 === ++$calls ) {
					throw new \RuntimeException( 'CRM down' );
				}
			}
		);
		self::notify( $submission, $form );
		$row = Database::query( 'deliveries' )->where( 'channel', 'async' )->first();
		$this->assertSame( array( 'pending', 'hook_exception', 1 ), array( $row->status, $row->last_error, (int) $row->attempts ) );

		Database::query( 'deliveries' )->where( 'id', $row->id )->update( array( 'next_attempt_at' => Database::now() ) );
		$this->artisan( 'chatflow:retry-deliveries' )->assertSuccessful();
		$this->assertSame( 2, $calls );
		$this->assertSame( 'sent', Database::query( 'deliveries' )->where( 'id', $row->id )->value( 'status' ) );
	}

	public function test_the_summary_and_the_inbox_filter_find_unsent_notifications(): void {
		$this->signIn();
		$form = $this->published( self::notifications() );
		Queue::fake();
		$ids = array();
		foreach ( array( 'failed', 'pending', 'sent', 'failed' ) as $i => $status ) {
			$submission = $this->submission( $form );
			$ids[ $i ]  = $submission->id();
			self::notify( $submission, $form );
			Database::query( 'deliveries' )->where( 'submission_id', $submission->id() )->update( array( 'status' => $status, 'attempts' => 1, 'last_error' => 'sent' === $status ? '' : 'mail_exception' ) );
		}
		// One that gave up long ago is not news, but the filter still finds it.
		Database::query( 'deliveries' )->where( 'submission_id', $ids[3] )->update( array( 'updated_at' => gmdate( 'Y-m-d H:i:s', time() - 8 * 86400 ) ) );
		$this->api( 'GET', 'notifications/summary' )->assertOk()->assertExactJson( array( 'failed' => 1, 'retrying' => 1, 'days' => 7 ) );
		$this->assertSame( array( $ids[3], $ids[0] ), array_column( $this->api( 'GET', 'submissions?delivery=failed&sort=id' )->json( 'items' ), 'id' ) );
		$this->assertSame( array( $ids[1] ), array_column( $this->api( 'GET', 'submissions?delivery=retrying' )->json( 'items' ), 'id' ) );
		$this->api( 'GET', 'submissions?delivery=x' )->assertStatus( 422 );

		// A custom action that failed is not an email.
		$custom = $this->submission( $form );
		self::notify( $custom, $form );
		Database::query( 'deliveries' )->where( 'submission_id', $custom->id() )->where( 'channel', 'async' )->update( array( 'status' => 'failed', 'last_error' => 'exception' ) );
		$this->api( 'GET', 'notifications/summary' )->assertExactJson( array( 'failed' => 1, 'retrying' => 1, 'days' => 7 ) );
		$this->assertNotContains( $custom->id(), array_column( $this->api( 'GET', 'submissions?delivery=failed' )->json( 'items' ), 'id' ) );

		// Sending the emails again replaces the failed ones; the custom action is not an email and stays.
		$this->api( 'POST', 'submissions/' . $ids[0] . '/resend', array( 'requestId' => (string) Str::uuid() ) )->assertStatus( 202 );
		$this->assertSame( array( 'async' ), Database::query( 'deliveries' )->where( 'submission_id', $ids[0] )->where( 'status', 'failed' )->pluck( 'channel' )->all() );
		$this->assertSame( 2, Database::query( 'deliveries' )->where( 'submission_id', $ids[0] )->where( 'status', 'cancelled' )->count() );
	}

	public function test_sanitiser_keeps_the_allowlist_only(): void {
		$this->assertSame( '<p style="color:red">Hi <b>there</b> friend</p>', Html::clean( '<p style="color:red" class="x">Hi <b>there</b> <span>friend</span></p><style>p{}</style><!-- c -->' ) );
		$this->assertSame( '<a>x</a><img alt="y">', Html::clean( '<a href="javascript:alert(1)">x</a><img src="data:image/png;base64,AA" alt="y" onerror="z">' ) );
		$this->assertSame( '<p>x</p>', Html::clean( '<p style="background:url(x)">x</p>' ) );
		$this->assertSame( "<p>a<br />\nb</p>\n<p>c</p>\n", Html::autop( "a\nb\n\nc" ) );
	}
}
