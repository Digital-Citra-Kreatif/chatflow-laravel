<?php
namespace ChatFlow\Laravel\Tests\Sunrice;

use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Notifications\Renderer;
use ChatFlow\Laravel\Submissions\Repository;
use ChatFlow\Laravel\Tests\Core\Fixtures;
use Illuminate\Support\Facades\Route;
use Inertia\Testing\AssertableInertia as Assert;

/** The panel with the standalone admin turned off (CHATFLOW_ADMIN_ENABLED=false), as SUNRICE.md suggests. */
final class PanelOnlyTest extends SunriceTestCase {
	use Fixtures;

	protected function defineEnvironment( $app ): void {
		parent::defineEnvironment( $app );
		$app['config']->set( 'chatflow.admin.enabled', false );
	}

	public function test_every_page_works(): void {
		$this->assertFalse( Route::has( 'chatflow.admin.index' ) );
		$form       = $this->publishedForm();
		$submission = $this->submission( $form );
		$this->actingAs( $this->admin( 'chatflow.manage-forms', 'chatflow.view-submissions', 'chatflow.export-submissions' ) );
		foreach ( array( 'forms', 'forms/create', 'forms/' . $form->id(), 'submissions', 'submissions/' . $submission ) as $page ) {
			$this->get( '/admin/chatflow/' . $page )->assertOk()->assertInertia( fn( Assert $props ) => $props->where( 'config.adminUrl', 'http://localhost/admin/chatflow/forms' ) );
		}
		$this->getJson( '/admin/chatflow/api/admin/submissions/' . $submission )->assertOk();
		$job = $this->withSession( array( '_token' => 't' ) )->postJson( '/admin/chatflow/api/admin/submissions/export', array( 'formId' => $form->id() ), array( 'X-CSRF-TOKEN' => 't' ) )->assertOk()->json();
		$this->get( $job['downloadUrl'] )->assertOk();
	}

	public function test_emails_link_to_the_submission_in_the_panel(): void {
		$form       = $this->publishedForm();
		$submission = ( new Repository() )->get( $this->submission( $form ) );
		$html       = ( new Renderer() )->render( array( 'subject' => 'New', 'body' => '{{admin_link}}' ), $submission, $form, true )['html'];
		$url        = 'http://localhost/admin/chatflow/submissions/' . $submission->id();
		$this->assertStringContainsString( 'href="' . $url . '"', $html );
		$this->actingAs( $this->admin( 'chatflow.view-submissions' ) )->get( $url )->assertOk();
	}

	private function submission( Form $form ): int {
		return ( new Repository() )->savePartial( array( 'form_id' => $form->id(), 'form_version' => $form->version(), 'status' => 'completed', 'answers' => array( 'name' => 'Ada' ) ) )->id();
	}
}
