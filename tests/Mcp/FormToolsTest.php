<?php
namespace ChatFlow\Laravel\Tests\Mcp;

use ChatFlow\Laravel\Forms\EditLock;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Mcp\ChatFlowServer;
use ChatFlow\Laravel\Mcp\Guide;
use ChatFlow\Laravel\Mcp\Tools\CreateForm;
use ChatFlow\Laravel\Mcp\Tools\DeleteForm;
use ChatFlow\Laravel\Mcp\Tools\FormReference;
use ChatFlow\Laravel\Mcp\Tools\GetForm;
use ChatFlow\Laravel\Mcp\Tools\ListForms;
use ChatFlow\Laravel\Mcp\Tools\PublishForm;
use ChatFlow\Laravel\Mcp\Tools\RestoreForm;
use ChatFlow\Laravel\Mcp\Tools\UpdateForm;
use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Templates\Templates;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use PHPUnit\Framework\Attributes\DataProvider;

final class FormToolsTest extends McpTestCase {
	public function test_a_form_from_nothing_to_live(): void {
		$changes = array();
		Event::listen( 'chatflow.agent_changed_form', static function ( string $action, $form, array $details ) use ( &$changes ): void {
			$changes[] = array( $action, $form->id(), $details['changed'] ?? array() );
		} );
		$form = $this->ok( CreateForm::class, Guide::words()['example'] );
		$this->assertSame( 'draft', $form['status'] );
		$this->assertSame( array(), $form['warnings'] );
		$this->assertNull( $form['publishedVersion'] );
		$this->assertStringContainsString( (string) $form['id'], $form['editUrl'] );

		$live = $this->ok( PublishForm::class, array( 'id' => $form['id'], 'draftRevision' => $form['draftRevision'] ) );
		$this->assertSame( array( 'publish', 1, false ), array( $live['status'], $live['publishedVersion'], $live['hasUnpublishedChanges'] ) );
		$this->assertStringContainsString( 'project-inquiry', $live['shareUrl'] );

		$changed = $this->ok( UpdateForm::class, array( 'id' => $form['id'], 'draftRevision' => $live['draftRevision'], 'schema' => array( 'steps' => array( array( 'id' => 'step_name', 'messages' => array( 'Who are you?' ) ) ) ) ) );
		$this->assertTrue( $changed['hasUnpublishedChanges'] );
		$draft     = $this->ok( GetForm::class, array( 'id' => $form['id'] ) );
		$published = $this->ok( GetForm::class, array( 'id' => $form['id'], 'state' => 'published' ) );
		$this->assertSame( array( 'Who are you?' ), $draft['schema']['steps'][0]['messages'] );
		$this->assertSame( Guide::words()['example']['schema'], $published['schema'] );
		$this->assertSame( array_slice( $published['schema']['steps'], 1 ), array_slice( $draft['schema']['steps'], 1 ) );
		$this->assertSame( $published['settings'], $draft['settings'] );
		$this->assertSame( Guide::words()['example']['settings'], $draft['settings'] );

		$this->ok( DeleteForm::class, array( 'id' => $form['id'] ) );
		$this->assertNull( ( new FormRepository() )->getPublished( $form['id'] ) );
		$this->assertSame( 'trash', $this->ok( GetForm::class, array( 'id' => $form['id'] ) )['status'] );
		$this->assertStringContainsString( 'in the trash', $this->refused( UpdateForm::class, array( 'id' => $form['id'], 'draftRevision' => 1, 'title' => 'X' ) ) );
		$this->assertSame( 'publish', $this->ok( RestoreForm::class, array( 'id' => $form['id'] ) )['status'] );
		$this->assertSame( array( 'created', 'published', 'updated', 'trashed', 'restored' ), array_column( $changes, 0 ) );
		$this->assertSame( array( 'steps' ), $changes[2][2] );
	}

	/** What an agent reads, it can send back: nothing changes and nothing is lost. */
	#[DataProvider( 'templates' )]
	public function test_every_template_makes_a_form_that_survives_a_round_trip( string $template ): void {
		$form = $this->ok( CreateForm::class, array( 'template' => $template ) );
		$read = $this->ok( GetForm::class, array( 'id' => $form['id'] ) );
		$this->ok( UpdateForm::class, array_intersect_key( $read, array_flip( array( 'id', 'draftRevision', 'title', 'schema', 'settings' ) ) ) );
		$again = $this->ok( GetForm::class, array( 'id' => $form['id'] ) );
		$this->assertSame( array( $read['title'], $read['schema'], $read['settings'] ), array( $again['title'], $again['schema'], $again['settings'] ) );
		$copy = $this->ok( CreateForm::class, array_intersect_key( $read, array_flip( array( 'title', 'schema', 'settings' ) ) ) );
		$this->assertSame( $read['schema'], $this->ok( GetForm::class, array( 'id' => $copy['id'] ) )['schema'] );
		$this->ok( PublishForm::class, array( 'id' => $copy['id'], 'draftRevision' => $copy['draftRevision'] ) );
	}

	/** @return array<string,array{string}> */
	public static function templates(): array {
		$ids = array( 'imajiner-survey', 'contact-request', 'customer-feedback', 'lead-capture', 'health-intake', 'product-recommender', 'feedback-nps', 'appointment-request' );
		return array_combine( $ids, array_map( static fn( string $id ): array => array( $id ), $ids ) );
	}

	public function test_the_templates_tested_are_all_there_are(): void {
		$this->assertEqualsCanonicalizing( array_keys( self::templates() ), array_column( Templates::catalog(), 'id' ) );
	}

	public function test_a_template_with_changes(): void {
		$form = $this->ok( CreateForm::class, array( 'template' => 'contact-request', 'title' => 'Ask us', 'schema' => array( 'bot' => array( 'name' => 'Sari' ) ), 'settings' => '{"appearance":{"primary":"#0f766e"}}' ) );
		$read = $this->ok( GetForm::class, array( 'id' => $form['id'] ) );
		$this->assertSame( array( 'Ask us', 'Sari', '#0f766e' ), array( $read['title'], $read['schema']['bot']['name'], $read['settings']['appearance']['primary'] ) );
		$this->assertNotEmpty( $read['schema']['steps'] );
		$this->assertStringContainsString( 'contact-request', $this->refused( CreateForm::class, array( 'template' => 'nope' ) ) );
	}

	public function test_invalid_input_names_the_field_and_the_way_out(): void {
		$this->assertStringContainsString( 'title is required', $this->refused( CreateForm::class ) );
		$this->assertStringContainsString( '(steps, endings) are missing', $this->refused( CreateForm::class, array( 'title' => 'X' ) ) );
		$this->assertStringContainsString( 'schema must be a JSON object', $this->refused( CreateForm::class, array( 'title' => 'X', 'schema' => array( 1 ) ) ) );
		$form   = $this->form();
		$update = fn( array $changes ): string => $this->refused( UpdateForm::class, array( 'id' => $form->id(), 'draftRevision' => $form->draftRevision() ) + $changes );
		$text   = $update( array( 'schema' => array( 'steps' => array( array( 'id' => 'step_name', 'type' => 'textbox' ) ) ) ) );
		$this->assertStringContainsString( 'schema.steps[0] (step_name).type', $text );
		$this->assertStringContainsString( 'short_text', $text );
		$this->assertStringContainsString( 'settings.spam.minSeconds: ', $update( array( 'settings' => array( 'spam' => array( 'minSeconds' => 99 ) ) ) ) );
		$this->assertStringContainsString( 'needs its id', $update( array( 'schema' => array( 'steps' => array( array( 'label' => 'X' ) ) ) ) ) );
		$this->assertStringContainsString( 'It has: step_name, step_age', $update( array( 'schema' => array( 'steps' => array( array( 'id' => 'step_nope', 'remove' => true ) ) ) ) ) );
		$this->assertStringContainsString( 'Nothing to change', $update( array() ) );
		$this->assertStringContainsString( 'title must not be empty', $update( array( 'title' => ' ' ) ) );
		$this->assertStringContainsString( 'choose another name', $update( array( 'schema' => array( 'steps' => array( array( 'id' => 'step_age', 'remove' => true ), array( 'id' => 'step_new', 'key' => 'age', 'type' => 'number', 'label' => 'Age', 'messages' => array( 'Age?' ) ) ) ) ) ) );
		$this->assertSame( $form->schema(), ( new FormRepository() )->getDraft( $form->id() )->schema() );
		$this->assertStringContainsString( 'no form 999', $this->refused( GetForm::class, array( 'id' => 999 ) ) );
		$this->assertStringContainsString( 'not live', $this->refused( GetForm::class, array( 'id' => $form->id(), 'state' => 'published' ) ) );
		$this->assertStringContainsString( 'not in the trash', $this->refused( RestoreForm::class, array( 'id' => $form->id() ) ) );
	}

	public function test_a_form_that_cannot_go_live_says_why(): void {
		$form = $this->form();
		$form = $this->ok( UpdateForm::class, array( 'id' => $form->id(), 'draftRevision' => $form->draftRevision(), 'settings' => array( 'display' => array( 'mode' => 'launcher', 'launcher' => array( 'showOn' => 'only' ) ) ) ) );
		$this->assertStringContainsString( 'settings.display.launcher.pages', $this->refused( PublishForm::class, array( 'id' => $form['id'], 'draftRevision' => $form['draftRevision'] ) ) );
	}

	public function test_warnings_tell_what_would_quietly_not_work(): void {
		$form = $this->form();
		$text = implode( "\n", $this->ok(
			UpdateForm::class,
			array(
				'id'            => $form->id(),
				'draftRevision' => $form->draftRevision(),
				'schema'        => array( 'endings' => array( array( 'id' => 'end_away', 'type' => 'redirect', 'url' => 'http://example.com', 'messages' => array( 'Bye {{nickname}}' ) ) ) ),
				'settings'      => array(
					'spam'          => array( 'captcha' => 'turnstile' ),
					'notifications' => array(
						'admin'          => array( array( 'id' => 'team', 'enabled' => true, 'subject' => 'New: {{name}}', 'body' => '{{all_answers}}' ) ),
						'autoresponders' => array( array( 'id' => 'thanks', 'enabled' => true, 'emailField' => 'name', 'subject' => 'Hi', 'body' => 'Hi' ) ),
					),
				),
			)
		)['warnings'] );
		foreach ( array( '(end_away).url: visitors will not be redirected', 'nickname', 'admin (team): not sent, because to is empty', 'autoresponders (thanks): not sent', 'Turnstile does nothing' ) as $warning ) {
			$this->assertStringContainsString( $warning, $text );
		}
		$this->assertStringNotContainsString( 'all_answers', $text );
	}

	public function test_a_stale_revision_changes_nothing(): void {
		$form  = $this->form();
		$stale = array( 'id' => $form->id(), 'draftRevision' => $form->draftRevision() );
		( new FormRepository() )->saveDraft( $form->id(), $form->schema(), $form->settings(), $form->draftRevision(), 'Changed by Rina' );
		$text = $this->refused( UpdateForm::class, $stale + array( 'title' => 'Mine', 'schema' => array( 'steps' => array( array( 'id' => 'gone', 'remove' => true ) ) ) ) );
		$this->assertStringContainsString( 'Conflict', $text );
		$this->assertStringContainsString( 'draftRevision ' . ( $form->draftRevision() + 1 ), $text );
		$this->assertStringContainsString( 'Conflict', $this->refused( PublishForm::class, $stale ) );
		$now = ( new FormRepository() )->getDraft( $form->id() );
		$this->assertSame( array( 'Changed by Rina', 'draft' ), array( $now->title(), $now->status() ) );
	}

	/** Also the token's own user: their open builder would save over the agent, or lose its draft. */
	public function test_a_form_open_in_the_builder_is_left_alone(): void {
		$form        = $this->form();
		$this->agent = $this->admin();
		$this->actingAs( $this->agent );
		$this->assertTrue( EditLock::acquire( $form->id() ) );
		$about = array( 'id' => $form->id(), 'draftRevision' => $form->draftRevision() );
		foreach ( array( UpdateForm::class => $about + array( 'title' => 'Mine' ), PublishForm::class => $about, DeleteForm::class => array( 'id' => $form->id() ) ) as $tool => $arguments ) {
			$this->assertMatchesRegularExpression( '/open in the builder.* in 1[45]\d seconds/', $this->refused( $tool, $arguments ) );
		}
		$this->assertSame( 'Contact form', ( new FormRepository() )->getDraft( $form->id() )->title() );
		$this->travel( EditLock::WINDOW + 1 )->seconds();
		Database::query( 'forms' )->where( 'id', $form->id() )->update( array( 'locked_until' => gmdate( 'Y-m-d H:i:s', time() - 1 ) ) );
		$this->ok( UpdateForm::class, $about + array( 'title' => 'Mine' ) );
	}

	/** Nobody can open the builder between the check and the change, and the app hears of a new version once it is stored. */
	public function test_the_builder_lock_is_checked_in_the_transaction_of_the_change(): void {
		$form   = $this->form();
		$level  = DB::transactionLevel();
		$during = EditLock::whileClosed( $form->id(), static fn(): int => DB::transactionLevel() );
		$this->assertSame( $level + 1, $during );
		$told = null;
		Event::listen( 'chatflow.form_published', static function () use ( &$told ): void {
			$told = DB::transactionLevel();
		} );
		$this->allow( 'chatflow.manage-forms' );
		$this->ok( PublishForm::class, array( 'id' => $form->id(), 'draftRevision' => $form->draftRevision() ) );
		$this->assertSame( $level, $told );
	}

	public function test_permissions_and_read_only_tokens(): void {
		$form  = $this->form();
		$about = array( 'id' => $form->id(), 'draftRevision' => $form->draftRevision() );
		$reads = array( FormReference::class => array(), ListForms::class => array(), GetForm::class => $about );
		$writes = array( CreateForm::class => array( 'template' => 'contact-request' ), UpdateForm::class => $about + array( 'title' => 'X' ), PublishForm::class => $about, DeleteForm::class => $about, RestoreForm::class => $about );
		$this->allow( 'chatflow.view-submissions', 'chatflow.export-submissions' );
		foreach ( $reads + $writes as $tool => $arguments ) {
			$this->assertStringContainsString( "don't have permission", $this->refused( $tool, $arguments ) );
		}
		$this->allow( 'chatflow.manage-forms' );
		$this->readOnly();
		foreach ( $reads as $tool => $arguments ) {
			$this->assertFalse( $this->ask( $tool, $arguments )[1] );
		}
		foreach ( $writes as $tool => $arguments ) {
			ChatFlowServer::actingAs( $this->agent )->tool( $tool, $arguments )->assertNotRegistered();
		}
		$this->assertSame( 1, Database::query( 'forms' )->count() );
		$this->assertSame( 'Contact form', ( new FormRepository() )->getDraft( $form->id() )->title() );
	}

	public function test_integrations_stay_secret_and_stay_put(): void {
		$form  = $this->form();
		$hooks = array( 'integrations' => array( 'webhooks' => array( array( 'id' => 'crm', 'enabled' => false, 'url' => 'https://example.com/hook-abc', 'events' => array( 'completed' ), 'secret' => 'hush-hush', 'headers' => array( 'X-Key' => 'hush-hush' ) ) ) ) );
		$form  = ( new FormRepository() )->saveDraft( $form->id(), $form->schema(), $form->settings() + $hooks, $form->draftRevision() );
		[$text] = $this->ask( GetForm::class, array( 'id' => $form->id() ) );
		$this->assertStringNotContainsString( 'hush-hush', $text );
		$this->assertStringNotContainsString( 'hook-abc', $text );
		$this->ok( UpdateForm::class, array( 'id' => $form->id(), 'draftRevision' => $form->draftRevision(), 'settings' => array( 'language' => 'id' ) ) );
		$this->assertEquals( $hooks['integrations'], ( new FormRepository() )->getDraft( $form->id() )->settings()['integrations'] );
	}

	public function test_forms_are_listed_and_found(): void {
		$this->form();
		$this->published( array(), 'Live form' );
		$this->assertSame( 2, $this->ok( ListForms::class )['total'] );
		$this->assertSame( array( 'Live form' ), array_column( $this->ok( ListForms::class, array( 'status' => 'publish' ) )['forms'], 'title' ) );
		$this->assertSame( 'Invalid status.', $this->refused( ListForms::class, array( 'status' => 'gone' ) ) );
	}
}
