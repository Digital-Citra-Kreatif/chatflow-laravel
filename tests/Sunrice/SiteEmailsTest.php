<?php
namespace ChatFlow\Laravel\Tests\Sunrice;

use Carbon\CarbonImmutable;
use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Notifications\DeliverNotification;
use ChatFlow\Laravel\Notifications\Outbox;
use ChatFlow\Laravel\Submissions\Repository;
use ChatFlow\Laravel\Sunrice\SiteEmails;
use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Tests\Api\VisitorApi;
use ChatFlow\Laravel\Tests\Sunrice\Fixtures\NotificationsPanelProvider;
use ChatFlow\Laravel\Tests\Sunrice\Fixtures\TestPanelProvider;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Exceptions;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\DataProvider;
use Spatie\Permission\Models\Role;
use Sunrice\Notifications\Definition;
use Sunrice\Notifications\Deliver;
use Sunrice\Notifications\NotificationsServiceProvider;
use Sunrice\Notifications\Registry;
use Sunrice\Notifications\Store;
use Symfony\Component\Mime\Email;

/** Site-wide emails with sunrice/notifications, which is optional: see CONTRIBUTING.md to run these. */
final class SiteEmailsTest extends SunriceTestCase {
	use VisitorApi;

	private const EDITOR = '/admin/email-notifications';

	public static function setUpBeforeClass(): void {
		if ( ! class_exists( NotificationsServiceProvider::class ) ) {
			self::markTestSkipped( 'Needs sunrice/notifications.' );
		}
		parent::setUpBeforeClass();
	}

	protected function getPackageProviders( $app ): array {
		$panel = str_contains( $this->name(), 'without_the_editor' ) ? TestPanelProvider::class : NotificationsPanelProvider::class;
		return array( ...array_diff( parent::getPackageProviders( $app ), array( TestPanelProvider::class ) ), NotificationsServiceProvider::class, $panel );
	}

	/** @return list<Email> */
	private function sent(): array {
		return array_map( static fn( $message ) => $message->getOriginalMessage(), iterator_to_array( $this->app['mailer']->getSymfonyTransport()->messages() ) );
	}

	/** @return list<string> "recipient: subject", sorted */
	private function outbox(): array {
		$mails = array_map( static fn( Email $mail ): string => $mail->getTo()[0]->getAddress() . ': ' . $mail->getSubject(), $this->sent() );
		sort( $mails );
		return $mails;
	}

	/** Saves an active rule of the default text, changed as given. @param array<string,mixed> $changes */
	private function rule( array $changes = array() ): string {
		return app( Store::class )->save(
			null,
			$changes + array(
				'enabled'   => true,
				'to'        => array(),
				'addresses' => array( 'site@example.org' ),
			) + app( Registry::class )->get( SiteEmails::EVENT )->defaults()
		);
	}

	/** @return array<string,mixed> */
	private static function only( Form $form ): array {
		return array( 'conditions' => array( array( 'field' => 'form_id', 'op' => '=', 'value' => $form->id() ) ) );
	}

	/** @return array<string,mixed> */
	private static function ownEmail(): array {
		return array( 'notifications' => array( 'admin' => array( array( 'id' => 'own', 'enabled' => true, 'to' => array( 'team@example.org' ), 'subject' => 'Own email', 'body' => '{{all_answers}}' ) ) ) );
	}

	/** A visitor fills in and sends the form. @param array<string,mixed> $extra */
	private function send( Form $form, array $extra = array(), ?array $answers = null ): void {
		$meta    = array(
			'pageUrl' => 'http://localhost/contact?utm_source=news&token=abc',
			'utm'     => array( 'source' => 'news', 'medium' => 'email', 'campaign' => 'spring' ),
		);
		$session = $this->postJson(
			self::API . 'sessions',
			array( 'formId' => $form->id(), 'version' => $form->version(), 'meta' => $meta ),
			array( 'X-CFF-Start-Token' => $this->startToken( $form ), 'Idempotency-Key' => (string) Str::uuid() )
		);
		$this->submit( $session->assertCreated()->json(), $answers ?? self::answers(), $extra )->assertOk();
	}

	/** The hand-over of the last submission to the rules. */
	private function handOver(): object {
		return Database::query( 'deliveries' )->where( 'channel', Outbox::SITE_EMAILS )->orderByDesc( 'id' )->first();
	}

	/** Runs the next automatic attempt of the last hand-over. */
	private function attempt(): void {
		$id = $this->handOver()->id;
		Database::query( 'deliveries' )->where( 'id', $id )->update( array( 'status' => 'pending', 'next_attempt_at' => Database::now() ) );
		( new DeliverNotification( $id ) )->handle();
	}

	public function test_nothing_is_sent_until_someone_makes_a_rule(): void {
		$this->assertSame( array(), app( Store::class )->rules() );
		$this->assertFalse( app( Registry::class )->get( SiteEmails::EVENT )->defaults()['enabled'] );
		$this->send( $this->form( self::ownEmail() ) );
		$this->rule( array( 'enabled' => false ) );
		$this->send( $this->form() );
		$this->assertSame( array( 'team@example.org: Own email' ), $this->outbox() );
	}

	public function test_a_rule_for_all_forms_and_one_for_a_single_form(): void {
		$contact = $this->form();
		$quote   = $this->form( array(), 'Quote' );
		$this->rule();
		$this->rule( self::only( $quote ) + array( 'addresses' => array( 'sales@example.org' ) ) );
		$this->send( $contact );
		$this->assertSame( array( 'site@example.org: New submission: Contact form' ), $this->outbox() );
		// The ID still matches after a new name.
		$forms = new FormRepository();
		$draft = $forms->getDraft( $quote->id() );
		DB::table( Database::table( 'forms' ) )->where( 'id', $quote->id() )->update( array( 'title' => 'Price request' ) );
		$this->assertInstanceOf( Form::class, $forms->publish( $quote->id(), $draft->draftRevision() ) );
		$this->send( $forms->getPublished( $quote->id() ) );
		$this->assertSame( array( 'sales@example.org: New submission: Price request', 'site@example.org: New submission: Contact form', 'site@example.org: New submission: Price request' ), $this->outbox() );
	}

	public function test_one_email_per_submission_however_often_it_happens(): void {
		$this->rule( array( 'addresses' => array( 'site@example.org', 'Site@example.org' ) ) );
		$form = $this->form();
		$this->send( $form );
		$submission = ( new Repository() )->get( (int) $this->handOver()->submission_id );
		$outbox     = new Outbox();
		$outbox->schedule( $outbox->enqueue( $submission, $form, 'submission.completed' ) );
		$this->attempt();
		( new Repository() )->update( $submission->id(), array( 'status' => 'trash' ) );
		( new Repository() )->update( $submission->id(), array( 'status' => 'completed' ) );
		$this->assertTrue( $outbox->retry( $this->handOver()->id, $submission->id() ) );
		$this->assertCount( 1, $this->sent() );
		$this->assertSame( 1, DB::table( 'sn_deliveries' )->count() );
	}

	public function test_spam_reaches_no_rule(): void {
		$this->rule();
		$this->send( $this->form(), array( 'honeypot' => 'I am a bot' ) );
		$this->assertSame( 'spam', Database::query( 'submissions' )->value( 'status' ) );
		$this->assertSame( 0, Database::query( 'deliveries' )->count() );
		$this->assertSame( array(), $this->sent() );
	}

	/** Nobody waits for the package: the visitor gets an answer and the form's own email goes out. */
	public function test_a_broken_rule_stops_nothing_and_is_tried_again(): void {
		Exceptions::fake();
		$key  = $this->rule();
		$good = DB::table( 'sn_rules' )->value( 'settings' );
		DB::table( 'sn_rules' )->update( array( 'settings' => 'broken' ) );
		$this->send( $this->form( self::ownEmail() ) );
		$this->assertSame( array( 'team@example.org: Own email' ), $this->outbox() );
		$this->assertSame( array( 'pending', 'worker_exception' ), array( $this->handOver()->status, $this->handOver()->last_error ) );
		DB::table( 'sn_rules' )->where( 'key', $key )->update( array( 'settings' => $good ) );
		$this->attempt();
		$this->attempt();
		$this->assertSame( 'sent', $this->handOver()->status );
		$this->assertSame( array( 'site@example.org: New submission: Contact form', 'team@example.org: Own email' ), $this->outbox() );
	}

	public function test_missing_tables_stop_nothing(): void {
		if ( 'sqlite' !== DB::connection()->getDriverName() ) {
			$this->markTestSkipped( 'Dropping a table ends the test\'s transaction here.' );
		}
		Exceptions::fake();
		Schema::drop( 'sn_rules' );
		Schema::drop( 'sn_deliveries' );
		$this->send( $this->form( self::ownEmail() ) );
		$this->assertSame( 'completed', Database::query( 'submissions' )->value( 'status' ) );
		$this->assertSame( array( 'team@example.org: Own email' ), $this->outbox() );
		$this->assertSame( 'pending', $this->handOver()->status );
	}

	/** The form's own email is tried again by itself; a site-wide one is not. */
	public function test_a_mail_error(): void {
		$this->rule();
		$form    = $this->form( self::ownEmail() );
		$mailer  = $this->app['config']->get( 'mail' );
		$this->app['config']->set( 'mail.mailers.down', array( 'transport' => 'smtp', 'host' => '127.0.0.1', 'port' => 1, 'timeout' => 1 ) );
		$this->app['config']->set( 'mail.default', 'down' );
		Exceptions::fake();
		$this->send( $form );
		$this->app['config']->set( 'mail', $mailer );
		$this->assertSame( 'uncertain', DB::table( 'sn_deliveries' )->value( 'status' ) );
		$own = Database::query( 'deliveries' )->where( 'channel', 'admin_mail' )->first();
		$this->assertSame( array( 'pending', 'mail_exception' ), array( $own->status, $own->last_error ) );
		Database::query( 'deliveries' )->where( 'id', $own->id )->update( array( 'next_attempt_at' => Database::now() ) );
		$this->artisan( 'chatflow:retry-deliveries' )->assertSuccessful();
		$this->assertSame( array( 'team@example.org: Own email' ), $this->outbox() );
	}

	public function test_a_submission_in_the_trash_is_skipped_and_no_answers_are_kept(): void {
		$this->rule();
		Queue::fake( array( Deliver::class ) );
		$this->send( $this->form() );
		$payload = decrypt( DB::table( 'sn_deliveries' )->value( 'payload' ) );
		$this->assertStringNotContainsString( 'Ann', json_encode( $payload ) );
		( new Repository() )->update( (int) $this->handOver()->submission_id, array( 'status' => 'trash' ) );
		Queue::pushed( Deliver::class )->each( fn( Deliver $job ) => $this->app->call( array( $job, 'handle' ) ) );
		$this->assertSame( 'skipped', DB::table( 'sn_deliveries' )->value( 'status' ) );
		$this->assertSame( array(), $this->sent() );
	}

	/** @return array<string,array{string,string,string}> */
	public static function languages(): array {
		return array(
			'English'    => array( 'en', 'New submission: Contact form', 'Open it in the panel: ' ),
			'Indonesian' => array( 'id', 'Kiriman baru: Contact form', 'Buka di panel: ' ),
		);
	}

	#[DataProvider( 'languages' )]
	public function test_the_email_speaks_the_forms_language( string $language, string $subject, string $panel ): void {
		$this->rule();
		$this->send( $this->form( array( 'language' => $language ) ) );
		[ $mail ] = $this->sent();
		$this->assertSame( $subject, $mail->getSubject() );
		$sent = CarbonImmutable::parse( Database::query( 'submissions' )->value( 'created_at' ), 'UTC' );
		$this->assertStringContainsString( $sent->locale( $language )->isoFormat( 'D MMMM YYYY HH:mm' ) . ' UTC', $mail->getHtmlBody() );
		$this->assertStringContainsString( $panel . 'http://localhost/admin/chatflow/submissions/' . $this->handOver()->submission_id . '<', $mail->getHtmlBody() );
	}

	public function test_every_tag_and_what_visitors_type_is_text(): void {
		$schema            = self::schema();
		$schema['steps'][] = array( 'id' => 'step_message', 'key' => 'message', 'type' => 'long_text', 'label' => 'Message & more', 'messages' => array( 'Tell us' ) );
		$schema['steps'][] = array( 'id' => 'step_email', 'key' => 'email', 'type' => 'email', 'label' => 'Email', 'messages' => array( 'Email?' ) );
		$schema['steps'][] = array( 'id' => 'step_phone', 'key' => 'phone', 'type' => 'phone', 'label' => 'Phone', 'messages' => array( 'Phone?' ) );
		$schema['steps'][] = array( 'id' => 'step_hidden', 'key' => 'internal', 'type' => 'hidden', 'label' => 'Internal', 'messages' => array(), 'defaultValue' => 'secret-value' );
		$forms             = new FormRepository();
		$draft             = $forms->create( 'Contact form', $schema, array( 'completion' => array( 'defaultEndingId' => 'end_thanks' ), 'spam' => array( 'minSeconds' => 0 ) ) );
		$this->assertInstanceOf( Form::class, $draft );
		$form              = $forms->publish( $draft->id(), $draft->draftRevision() );
		$this->assertInstanceOf( Form::class, $form );
		$tags = implode( '', array_map( static fn( string $tag ): string => "<p>{$tag}={{$tag}};</p>", array_keys( app( Registry::class )->get( SiteEmails::EVENT )->types ) ) );
		$this->rule( array( 'messages' => array_fill_keys( array( 'en', 'id' ), array( 'subject' => '{name}: {answers}', 'preheader' => '', 'heading' => 'New', 'body' => $tags ) ) ) );
		$this->send(
			$form,
			array(),
			array(
				'message' => "First & <b>bold</b>\nSecond 1 < 2 {email} <script>alert(1)</script>",
				'email'   => 'ann@example.org',
				'phone'   => '+6281234567890',
			) + self::answers()
		);
		[ $mail ] = $this->sent();
		$html     = $mail->getHtmlBody();
		$id       = $this->handOver()->submission_id;
		foreach ( array(
			"form_id={$form->id()};",
			'form=Contact form;',
			"submission_number={$id};",
			'name=Ann;',
			'email=ann@example.org;',
			'phone=+6281234567890;',
			'page=http://localhost/contact;',
			"panel_address=http://localhost/admin/chatflow/submissions/{$id};",
			"answers=• Name: Ann<br>\n• Age: 30<br>\n• Color: Red<br>\n• Message &amp; more: First &amp; bold<br>\nSecond 1 &lt; 2 {email}<br>\n",
			'source=news / email / spring;',
		) as $text ) {
			$this->assertStringContainsString( $text, $html );
		}
		$this->assertDoesNotMatchRegularExpression( '~<script|<b>bold|secret-value|Internal|utm_source|token~i', $html );
		$this->assertStringStartsWith( 'Ann: • Name: Ann • Age: 30', $mail->getSubject() );
		$this->assertSame( array( 'site@example.org' ), array_map( static fn( $to ) => $to->getAddress(), $mail->getTo() ) );
	}

	public function test_a_very_long_answer_still_arrives(): void {
		$this->rule();
		$this->send( $this->form(), array(), array( 'name' => str_repeat( 'é', 6000 ) ) + self::answers() );
		$this->assertCount( 1, $this->sent() );
		$this->assertStringContainsString( 'é…', $this->sent()[0]->getHtmlBody() );
	}

	public function test_submission_viewers_are_the_staff_who_may_see_submissions(): void {
		$direct = $this->admin( 'chatflow.view-submissions' );
		$this->admin( 'chatflow.manage-forms' );
		$role = Role::findOrCreate( 'support', 'web' );
		$role->givePermissionTo( 'chatflow.view-submissions' );
		$support = $this->admin();
		$support->assignRole( $role );
		$owner = $this->admin();
		$owner->assignRole( 'super-admin' );
		$this->rule( array( 'to' => array( 'submission_viewers' ), 'addresses' => array() ) );
		$this->send( $this->form() );
		$expected = array( $direct->email, $support->email, $owner->email );
		sort( $expected );
		$this->assertSame( $expected, array_map( static fn( string $line ): string => strstr( $line, ':', true ), $this->outbox() ) );
	}

	public function test_a_rule_made_in_the_panel(): void {
		$form   = $this->form();
		$editor = $this->admin( 'notifications.manage', 'chatflow.view-submissions', 'chatflow.manage-forms' );
		$this->actingAs( $editor )->withSession( array( '_token' => 't' ) );
		$event = $this->get( self::EDITOR )->assertOk()->inertiaProps( 'events' )[ SiteEmails::EVENT ];
		$this->assertSame( array( 'submission_viewers' ), $event['recipients'] );
		$rule = array( 'enabled' => true ) + self::only( $form ) + $event['defaults'];
		$post = fn( array $rule ) => $this->postJson( self::EDITOR, array( 'action' => 'save', 'rule' => $rule ), array( 'X-CSRF-TOKEN' => 't' ) );
		// Other addresses need a permission of their own.
		$post( array( 'addresses' => array( 'site@example.org' ) ) + $rule )->assertForbidden();
		$post( $rule )->assertOk();
		$this->send( $form );
		$this->send( $this->form( array(), 'Other' ) );
		$this->assertSame( array( $editor->email . ': New submission: Contact form' ), $this->outbox() );
	}

	public function test_the_editor_has_names_in_the_panels_language_and_the_forms_to_choose_from(): void {
		$contact = $this->form();
		$first   = $this->form( array(), 'Quote' );
		$second  = $this->form( array(), 'Quote' );
		$trashed = $this->form( array(), 'Old' );
		$key     = $this->rule( self::only( $trashed ) + array( 'name' => 'Our own name' ) );
		( new FormRepository() )->trash( $trashed->id() );
		$this->actingAs( $this->admin( 'notifications.manage', 'notifications.route' ) )->withSession( array( '_token' => 't' ) );
		$page  = $this->get( self::EDITOR )->assertOk();
		$event = $page->inertiaProps( 'events' )[ SiteEmails::EVENT ];
		$this->assertSame( 'ChatFlow · New chat submission', $event['label'] );
		$rule = $page->inertiaProps( 'rules' )[ $key ];
		$this->assertSame( 'Our own name', $rule['name'] );
		// A rule for a form that is gone stays as it was, and can still be saved.
		$this->postJson( self::EDITOR, array( 'action' => 'save', 'key' => $key, 'rule' => $rule ), array( 'X-CSRF-TOKEN' => 't' ) )->assertOk();
		$this->assertSame( self::only( $trashed )['conditions'], app( Store::class )->rules()[ $key ]['conditions'] );
		if ( ! property_exists( Definition::class, 'choices' ) ) {
			return; // 0.1.1 has nothing but the name.
		}
		$this->assertSame(
			array(
				array( 'value' => $contact->id(), 'label' => 'Contact form' ),
				array( 'value' => $trashed->id(), 'label' => 'Old (in the trash)' ),
				array( 'value' => $first->id(), 'label' => "Quote ({$first->id()})" ),
				array( 'value' => $second->id(), 'label' => "Quote ({$second->id()})" ),
			),
			$event['choices']['form_id']
		);
		$this->assertSame( 'Every active rule that matches is sent.', $event['overlap'] );
		$this->app->setLocale( 'id' );
		$event = app( Registry::class )->get( SiteEmails::EVENT )->editor();
		$this->assertSame( 'ChatFlow · Kiriman chat baru', $event['label'] );
		$this->assertSame( array( 'submission_viewers' => 'Staf yang bisa melihat kiriman chat' ), $event['labels']['recipients'] );
		$words = json_decode( (string) file_get_contents( __DIR__ . '/../../lang/id.json' ), true );
		$this->assertSame( array(), array_diff( $event['labels']['fields'], $words ) );
		$this->assertSame( $words['Every active rule that matches is sent.'], $event['overlap'] );
	}

	public function test_a_rule_names_a_form_that_is_gone_or_has_no_name(): void {
		if ( ! property_exists( Definition::class, 'choices' ) ) {
			$this->markTestSkipped( 'Needs sunrice/notifications 0.1.2.' );
		}
		$labels  = static fn(): array => array_column( app( Registry::class )->get( SiteEmails::EVENT )->editor()['choices']['form_id'], 'label', 'value' );
		$form    = $this->form();
		$unnamed = $this->form( array(), 'Soon without a name' );
		Database::query( 'forms' )->where( 'id', $unnamed->id() )->update( array( 'title' => '' ) );
		$this->assertSame( array( $unnamed->id() => 'Untitled form', $form->id() => 'Contact form' ), $labels() );
		$this->rule( self::only( $form ) );
		Database::query( 'forms' )->where( 'id', $form->id() )->delete();
		$this->assertSame( array( $unnamed->id() => 'Untitled form', $form->id() => "Deleted form ({$form->id()})" ), $labels() );
	}

	/** As the editor says: each rule that matches sends its own. */
	public function test_every_matching_rule_is_sent(): void {
		$this->rule();
		$this->rule();
		$this->send( $this->form() );
		$this->assertCount( 2, $this->sent() );
	}

	public function test_the_emails_tab_points_to_the_editor_for_who_may_open_it(): void {
		$form = $this->form();
		$page = '/admin/chatflow/forms/' . $form->id();
		$this->actingAs( $this->admin( 'chatflow.manage-forms' ) )->get( $page )->assertInertia( fn( Assert $props ) => $props->where( 'siteEmails', null ) );
		$this->actingAs( $this->admin( 'chatflow.manage-forms', 'notifications.manage' ) )->get( $page )->assertInertia( fn( Assert $props ) => $props->where( 'siteEmails', 'http://localhost' . self::EDITOR ) );
	}

	public function test_rules_work_without_the_editor_in_the_panel(): void {
		$form = $this->form();
		$this->rule();
		$this->send( $form );
		$this->assertCount( 1, $this->sent() );
		$this->actingAs( $this->admin( 'chatflow.manage-forms' ) )->get( '/admin/chatflow/forms/' . $form->id() )->assertInertia( fn( Assert $props ) => $props->where( 'siteEmails', null ) );
	}
}
