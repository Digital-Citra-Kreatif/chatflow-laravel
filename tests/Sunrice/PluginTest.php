<?php
namespace ChatFlow\Laravel\Tests\Sunrice;

use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Tests\Core\Fixtures;
use Inertia\Testing\AssertableInertia as Assert;
use Sunrice\Admin\Panel;

final class PluginTest extends SunriceTestCase {
	use Fixtures;

	public function test_it_registers_permissions_and_navigation(): void {
		$permissions = app( Panel::class )->getPermissions();
		foreach ( array( 'chatflow.manage-forms', 'chatflow.view-submissions', 'chatflow.edit-submissions', 'chatflow.delete-submissions', 'chatflow.export-submissions' ) as $name ) {
			$this->assertArrayHasKey( $name, $permissions );
		}
		$nav = json_encode( app( Panel::class )->navigationFor( $this->admin( 'chatflow.view-submissions' ) ), JSON_UNESCAPED_SLASHES );
		$this->assertStringContainsString( 'chatflow/submissions', $nav );
		$this->assertStringNotContainsString( 'chatflow/forms', $nav );
	}

	public function test_pages_need_their_permission(): void {
		$this->get( '/admin/chatflow/forms' )->assertRedirect();
		$form = $this->form();
		foreach ( array( '/admin/chatflow/forms', '/admin/chatflow/forms/create', "/admin/chatflow/forms/{$form}" ) as $url ) {
			$this->actingAs( $this->admin( 'chatflow.view-submissions' ) )->get( $url )->assertForbidden();
		}
		$this->actingAs( $this->admin( 'chatflow.manage-forms' ) )->get( '/admin/chatflow/submissions' )->assertForbidden();
	}

	public function test_only_panel_permissions_grant_access(): void {
		// ChatFlow's "viewChatFlow" fallback allows everyone in the local environment;
		// inside the panel a user without the permission is still refused.
		$this->assertTrue( app()->environment( 'local' ) );
		$this->actingAs( $this->admin() )->getJson( '/admin/chatflow/api/admin/forms' )->assertForbidden();
		$this->actingAs( $this->admin() )->get( '/admin/chatflow/forms' )->assertForbidden();
	}

	public function test_forms_page_lists_forms_with_counts(): void {
		$live  = $this->form( 'Live form', true );
		$draft = $this->form( 'Draft form' );
		$this->actingAs( $this->admin( 'chatflow.manage-forms' ) )
			->get( '/admin/chatflow/forms?search=form' )
			->assertOk()
			->assertInertia(
				fn( Assert $page ) => $page->component( 'ChatFlow/Forms/Index', false )
					->where( 'forms.total', 2 )
					->where( 'forms.from', 1 )
					->where( 'forms.to', 2 )
					->where( 'counts.all', 2 )
					->where( 'counts.publish', 1 )
					->where( 'filters.search', 'form' )
					->where( 'forms.data.0.id', $draft )
					->where( 'forms.data.1.id', $live )
					->where( 'forms.data.1.shareUrl', fn( $url ) => str_ends_with( (string) $url, '/chat/live-form/' ) )
					->where( 'config.restUrl', 'http://localhost/admin/chatflow/api/' )
					->has( 'config.nonce' )
			);
	}

	public function test_builder_and_inbox_pages(): void {
		$form  = $this->form();
		$admin = $this->admin( 'chatflow.manage-forms', 'chatflow.view-submissions' );
		$this->actingAs( $admin )->get( "/admin/chatflow/forms/{$form}" )
			->assertInertia( fn( Assert $page ) => $page->component( 'ChatFlow/Builder', false )->where( 'formId', $form )->where( 'config.formId', $form ) );
		$this->actingAs( $admin )->get( '/admin/chatflow/forms/999' )->assertNotFound();
		$this->actingAs( $admin )->get( '/admin/chatflow/submissions' )
			->assertInertia( fn( Assert $page ) => $page->component( 'ChatFlow/Submissions/Index', false )->where( 'config.capabilities.view_submissions', true ) );
		$this->actingAs( $admin )->get( '/admin/chatflow/submissions/999' )->assertNotFound();
	}

	public function test_panel_template_names_and_descriptions_follow_the_panel_language(): void {
		config( array( 'sunrice-admin.locale' => 'id' ) );
		$items = $this->actingAs( $this->admin( 'chatflow.manage-forms' ) )->getJson( '/admin/chatflow/api/admin/templates' )->assertOk()->json( 'items' );
		$contact = collect( $items )->firstWhere( 'id', 'contact-request' );
		$this->assertSame( 'Permintaan kontak', $contact['title'] );
		$this->assertSame( 'Minta nama, email, topik, pesan, dan izin untuk membalas.', $contact['description'] );
		$this->assertSame( 'en_US', $contact['locale'] );
	}

	public function test_a_repeated_trash_action_reports_the_error_in_the_panel_language(): void {
		config( array( 'sunrice-admin.locale' => 'id' ) );
		$this->actingAs( $this->admin( 'chatflow.manage-forms' ) );
		$form = $this->form();
		$this->assertTrue( ( new FormRepository() )->trash( $form ) );
		$this->withSession( array( '_token' => 'token-1' ) )->withHeader( 'X-CSRF-TOKEN', 'token-1' );
		$this->post( "/admin/chatflow/forms/{$form}/trash" )->assertSessionHas( 'error', 'Formulir tidak ditemukan.' );
	}

	public function test_the_admin_api_works_under_the_panel(): void {
		$admin = $this->admin( 'chatflow.manage-forms' );
		$this->actingAs( $admin )->getJson( '/admin/chatflow/api/admin/templates' )->assertOk()->assertJsonStructure( array( 'items' ) );
		// Writes need the session's CSRF token in a header, as in the standalone admin.
		$this->actingAs( $admin )->postJson( '/admin/chatflow/api/admin/templates/lead-capture' )->assertStatus( 419 );
		$this->actingAs( $admin )->withSession( array( '_token' => 'token-1' ) )
			->postJson( '/admin/chatflow/api/admin/templates/lead-capture', array(), array( 'X-CSRF-TOKEN' => 'token-1' ) )
			->assertCreated();
		$this->actingAs( $admin )->getJson( '/admin/chatflow/api/admin/nope' )->assertNotFound()->assertJsonPath( 'code', 'rest_no_route' );
	}

	public function test_exports_download_from_the_panel(): void {
		$form  = $this->form();
		$admin = $this->admin( 'chatflow.export-submissions' );
		$job   = $this->actingAs( $admin )->withSession( array( '_token' => 't' ) )
			->postJson( '/admin/chatflow/api/admin/submissions/export', array( 'formId' => $form ), array( 'X-CSRF-TOKEN' => 't' ) )
			->assertOk()->json();
		$this->assertSame( 'ready', $job['status'] );
		$this->assertStringStartsWith( 'http://localhost/admin/chatflow/api/admin/exports/', $job['downloadUrl'] );
		$this->actingAs( $admin )->get( $job['downloadUrl'] )->assertOk()->assertHeader( 'Content-Type', 'text/csv; charset=UTF-8' );
	}

	public function test_dashboard_widgets(): void {
		$form = $this->form( 'Widget form', true );
		$repository = new \ChatFlow\Laravel\Submissions\Repository();
		$id         = $repository->savePartial( array( 'form_id' => $form, 'form_version' => 1 ) )->id();
		$repository->complete( $id, array( 'status' => 'completed' ) );
		$panel   = app( Panel::class );
		$keys    = static fn( $user ): array => array_map( static fn( $widget ) => $widget->key, $panel->widgetsFor( $user ) );
		$viewer  = $this->admin( 'chatflow.view-submissions' );
		$this->assertContains( 'chatflow.unread', $keys( $viewer ) );
		$this->assertNotContains( 'chatflow.unread', $keys( $this->admin( 'chatflow.manage-forms' ) ) );
		$widgets = array();
		foreach ( $panel->widgetsFor( $viewer ) as $widget ) {
			$widgets[ $widget->key ] = $widget->resolve( $viewer );
		}
		$this->assertSame( 1, $widgets['chatflow.unread']['value'] );
		$this->assertSame( '+1 today', $widgets['chatflow.unread']['delta'] );
		$this->assertSame( "Response #{$id}", $widgets['chatflow.latest']['rows'][0]['title'] );
		$this->assertSame( 'Widget form', $widgets['chatflow.latest']['rows'][0]['meta'] );
		$this->assertSame( "chatflow/submissions/{$id}", $widgets['chatflow.latest']['rows'][0]['url'] );

		Database::query( 'forms' )->where( 'id', $form )->update( array( 'title' => '' ) );
		app()->setLocale( 'id' );
		$words = array();
		foreach ( $panel->widgetsFor( $viewer ) as $widget ) {
			$words[ $widget->key ] = $widget->resolve( $viewer );
		}
		$this->assertSame( '+1 hari ini', $words['chatflow.unread']['delta'] );
		$this->assertSame( "Kiriman #{$id}", $words['chatflow.latest']['rows'][0]['title'] );
		$this->assertSame( 'Formulir tanpa nama', $words['chatflow.latest']['rows'][0]['meta'] );
	}

	public function test_the_dashboard_tells_about_emails_that_were_not_sent(): void {
		$id     = ( new \ChatFlow\Laravel\Submissions\Repository() )->savePartial( array( 'form_id' => $this->form( 'Widget form', true ), 'form_version' => 1 ) )->id();
		$viewer = $this->admin( 'chatflow.view-submissions' );
		$notice = static function () use ( $viewer ): ?array {
			foreach ( app( Panel::class )->widgetsFor( $viewer ) as $widget ) {
				if ( 'chatflow.unsent' === $widget->key ) {
					return $widget->resolve( $viewer );
				}
			}
			return array( 'missing' => true );
		};
		$this->assertNull( $notice() );
		$delivery = ( new \ChatFlow\Laravel\Notifications\Outbox() )->insert( $id, 1, 'submission.completed', 'admin_mail', 'a', array(), 'k' );
		$set      = static fn( string $status ) => Database::query( 'deliveries' )->where( 'id', $delivery )->update( array( 'status' => $status, 'attempts' => 1, 'last_error' => 'mail_exception', 'updated_at' => Database::now() ) );
		$set( 'pending' );
		$this->assertSame( 'warning', $notice()['tone'] );
		$this->assertStringContainsString( 'delivery=retrying', $notice()['link']['url'] );
		$set( 'failed' );
		$this->assertSame( 'danger', $notice()['tone'] );
		$this->assertStringContainsString( ': 1.', $notice()['text'] );
		$this->assertStringContainsString( 'delivery=failed', $notice()['link']['url'] );
		app()->setLocale( 'id' );
		$this->assertStringContainsString( 'gagal terkirim', $notice()['text'] );
	}

	public function test_standalone_admin_guests_go_to_the_panel_sign_in(): void {
		$this->get( '/chatflow/admin' )->assertRedirect( route( 'sunrice.admin.login' ) );
	}

	public function test_list_actions(): void {
		$form  = $this->form();
		$admin = $this->admin( 'chatflow.manage-forms' );
		$this->withSession( array( '_token' => 'token-1' ) )->withHeader( 'X-CSRF-TOKEN', 'token-1' );
		$this->actingAs( $admin )->post( "/admin/chatflow/forms/{$form}/duplicate" )->assertRedirect()->assertSessionHas( 'success' );
		$this->assertSame( 2, Database::query( 'forms' )->count() );

		$this->actingAs( $admin )->post( "/admin/chatflow/forms/{$form}/trash" )->assertSessionHas( 'success_action' );
		$this->assertSame( 'trash', Database::query( 'forms' )->where( 'id', $form )->value( 'status' ) );
		$this->actingAs( $admin )->post( "/admin/chatflow/forms/{$form}/restore" )->assertSessionHas( 'success' );
		$this->assertSame( 'draft', Database::query( 'forms' )->where( 'id', $form )->value( 'status' ) );

		// Only trashed forms can be deleted permanently.
		$this->actingAs( $admin )->delete( "/admin/chatflow/forms/{$form}" )->assertNotFound();
		$this->actingAs( $admin )->post( "/admin/chatflow/forms/{$form}/trash" );
		$this->actingAs( $admin )->delete( "/admin/chatflow/forms/{$form}" )->assertSessionHas( 'success' );
		$this->assertNull( Database::query( 'forms' )->where( 'id', $form )->value( 'id' ) );
	}

	private function form( string $title = 'Contact', bool $publish = false ): int {
		$repository = new FormRepository();
		$form       = $repository->create( $title, self::schema(), array( 'completion' => array( 'defaultEndingId' => 'end_thanks' ) ) );
		$this->assertInstanceOf( \ChatFlow\Laravel\Forms\Form::class, $form );
		if ( $publish ) {
			$repository->publish( $form->id(), $form->draftRevision() );
		}
		return $form->id();
	}
}
