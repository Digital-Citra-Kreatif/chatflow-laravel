<?php
namespace ChatFlow\Laravel\Tests\Sunrice;

use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Mcp\ChatFlowServer;
use ChatFlow\Laravel\Mcp\Guide;
use ChatFlow\Laravel\Submissions\Repository;
use ChatFlow\Laravel\Tests\Core\Fixtures;
use ChatFlow\Laravel\Tests\Sunrice\Fixtures\User;
use Sunrice\Admin\Actions\Ai\CreateAiToken;
use Sunrice\Admin\Activity\Activity;

/** The tools at the panel's MCP address, with real access tokens (what each tool does: tests/Mcp). */
final class AgentToolsTest extends SunriceTestCase {
	use Fixtures;

	private const READS  = array( 'chatflow_form_reference', 'chatflow_get_form', 'chatflow_get_submission', 'chatflow_list_forms', 'chatflow_list_submissions' );
	private const EDITOR = array( 'sunrice.ai.connect', 'chatflow.manage-forms', 'chatflow.view-submissions', 'chatflow.export-submissions' );

	private string $token = '';

	public function test_an_agent_makes_a_form_and_the_activity_log_shows_it(): void {
		$this->token( $this->admin( ...self::EDITOR ) );
		$form = $this->ok( 'chatflow_create_form', Guide::words()['example'] );
		$this->assertStringEndsWith( '/admin/chatflow/forms/' . $form['id'], $form['editUrl'] );
		$form = $this->ok( 'chatflow_update_form', array( 'id' => $form['id'], 'draftRevision' => $form['draftRevision'], 'title' => 'Inquiry', 'settings' => array( 'language' => 'en' ) ) );
		$this->ok( 'chatflow_publish_form', array( 'id' => $form['id'], 'draftRevision' => $form['draftRevision'] ) );
		$this->ok( 'chatflow_export_submissions', array( 'formId' => $form['id'] ) );
		$this->ok( 'chatflow_delete_form', array( 'id' => $form['id'] ) );
		$this->ok( 'chatflow_restore_form', array( 'id' => $form['id'] ) );

		$log = Activity::query()->where( 'subject_type', 'chat form' )->orderBy( 'id' )->get();
		$this->assertSame( array( 'created', 'updated', 'published', 'exported', 'trashed', 'restored' ), $log->pluck( 'action' )->all() );
		$this->assertSame( array( array( 'ai', 'Test agent', 'Inquiry' ) ), $log->skip( 1 )->map( static fn( Activity $line ): array => array( $line->source, $line->via, $line->subject_label ) )->unique()->values()->all() );
		$this->assertSame( array( 'title', 'language' ), $log[1]->properties['changed'] );
	}

	public function test_a_read_only_token_reads_what_its_user_may_and_changes_nothing(): void {
		$form = $this->form();
		$id   = ( new Repository() )->savePartial( array( 'form_id' => $form->id(), 'form_version' => 1, 'status' => 'completed', 'answers' => array( 'name' => 'Ada' ) ) )->id();
		$this->token( $this->admin( ...self::EDITOR ), true );
		$this->assertSame( self::READS, $this->tools() );
		$this->assertSame( 'Contact', $this->ok( 'chatflow_get_form', array( 'id' => $form->id() ) )['title'] );
		$this->assertSame( 1, $this->ok( 'chatflow_list_forms' )['total'] );
		$this->assertSame( 1, $this->ok( 'chatflow_list_submissions' )['total'] );
		$this->assertSame( 'Ada', $this->ok( 'chatflow_get_submission', array( 'id' => $id ) )['answers'][0]['answer'] );
		foreach ( array_diff( $this->all(), self::READS ) as $tool ) {
			$this->assertStringContainsString( 'not found', $this->rpc( 'tools/call', array( 'name' => $tool, 'arguments' => array( 'id' => $form->id(), 'formId' => $form->id(), 'draftRevision' => $form->draftRevision() ) ) )['error']['message'], $tool );
		}

		$this->token( $this->admin( 'sunrice.ai.connect' ), true );
		$this->refused( 'chatflow_list_forms' );
		$this->refused( 'chatflow_list_submissions' );
	}

	public function test_a_full_token_does_no_more_than_its_user(): void {
		$form = $this->form();
		$this->token( $this->admin( 'sunrice.ai.connect', 'chatflow.view-submissions' ) );
		$this->ok( 'chatflow_list_submissions' );
		$about = array( 'id' => $form->id(), 'formId' => $form->id(), 'draftRevision' => $form->draftRevision(), 'title' => 'X' );
		foreach ( array_diff( $this->all(), array( 'chatflow_list_submissions', 'chatflow_get_submission' ) ) as $tool ) {
			$this->refused( $tool, $about );
		}
		$this->token( $this->admin( 'sunrice.ai.connect', 'chatflow.manage-forms' ) );
		$this->ok( 'chatflow_list_forms' );
		foreach ( array( 'chatflow_list_submissions', 'chatflow_get_submission', 'chatflow_export_submissions' ) as $tool ) {
			$this->refused( $tool, $about );
		}
	}

	public function test_an_exported_file_is_fetched_without_the_token(): void {
		$form = $this->form();
		$user = $this->admin( ...self::EDITOR );
		$this->token( $user );
		$link = $this->ok( 'chatflow_export_submissions', array( 'formId' => $form->id(), 'asFile' => true ) )['downloadUrl'];
		$this->app['auth']->forgetGuards();
		$this->get( $link )->assertOk()->assertDownload();
		$user->revokePermissionTo( 'chatflow.export-submissions' );
		$this->get( $link )->assertNotFound();
	}

	private function form(): Form {
		$forms = new FormRepository();
		$form  = $forms->create( 'Contact', self::schema(), array() );
		$forms->publish( $form->id(), $form->draftRevision() );
		return $forms->getDraft( $form->id() );
	}

	/** @return list<string> */
	private function all(): array {
		return array_map( static fn( string $tool ): string => ( new $tool() )->name(), ChatFlowServer::TOOLS );
	}

	/** @return list<string> The ChatFlow tools this token is offered. */
	private function tools(): array {
		$names = array_values( array_filter( array_column( $this->rpc( 'tools/list' )['result']['tools'], 'name' ), static fn( string $name ): bool => str_starts_with( $name, 'chatflow_' ) ) );
		sort( $names );
		return $names;
	}

	private function token( User $user, bool $read_only = false ): void {
		$this->token = app( CreateAiToken::class )->handle( $user, 'Test agent', $read_only )[1];
	}

	/** @param array<string,mixed> $arguments
	 *  @return array<string,mixed> */
	private function ok( string $tool, array $arguments = array() ): array {
		$result = $this->rpc( 'tools/call', array( 'name' => $tool, 'arguments' => (object) $arguments ) )['result'];
		$this->assertFalse( $result['isError'], $tool . ': ' . $result['content'][0]['text'] );
		return json_decode( $result['content'][0]['text'], true, 512, JSON_THROW_ON_ERROR );
	}

	/** @param array<string,mixed> $arguments */
	private function refused( string $tool, array $arguments = array() ): void {
		$result = $this->rpc( 'tools/call', array( 'name' => $tool, 'arguments' => (object) $arguments ) )['result'];
		$this->assertTrue( $result['isError'], $tool );
		$this->assertStringContainsString( "You don't have permission", $result['content'][0]['text'] );
	}

	/** @param array<string,mixed> $params
	 *  @return array<string,mixed> */
	private function rpc( string $method, array $params = array() ): array {
		return $this->postJson( '/mcp', array( 'jsonrpc' => '2.0', 'id' => 1, 'method' => $method, 'params' => (object) $params ), array( 'Authorization' => 'Bearer ' . $this->token ) )->json();
	}
}
