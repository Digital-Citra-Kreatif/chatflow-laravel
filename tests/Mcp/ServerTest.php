<?php
namespace ChatFlow\Laravel\Tests\Mcp;

use ChatFlow\Laravel\Mcp\ChatFlowServer;
use Illuminate\Testing\TestResponse;
use Laravel\Mcp\Facades\Mcp;

/** The server an app without the panel puts at an address of its own. */
final class ServerTest extends McpTestCase {
	public function test_it_is_off_until_the_app_gives_it_an_address(): void {
		foreach ( app( 'router' )->getRoutes() as $route ) {
			$this->assertStringNotContainsString( 'mcp', $route->uri() );
		}
	}

	public function test_it_works_over_http_behind_the_apps_own_sign_in(): void {
		Mcp::web( '/mcp/chatflow', ChatFlowServer::class )->middleware( 'auth.basic.once' );
		$this->app['router']->aliasMiddleware( 'auth.basic.once', \Illuminate\Auth\Middleware\Authenticate::class );
		$this->rpc( 'tools/list' )->assertUnauthorized();
		$this->actingAs( $this->admin() );
		$tools = collect( $this->rpc( 'tools/list' )->assertOk()->json( 'result.tools' ) )->keyBy( 'name' );
		$this->assertSameSize( ChatFlowServer::TOOLS, $tools );
		$hint = static fn( string $hint ): array => $tools->filter( static fn( array $tool ): bool => $tool['annotations'][ $hint ] ?? false )->keys()->sort()->values()->all();
		$this->assertSame( array( 'chatflow_form_reference', 'chatflow_get_form', 'chatflow_get_submission', 'chatflow_list_forms', 'chatflow_list_submissions' ), $hint( 'readOnlyHint' ) );
		$this->assertSame( array( 'chatflow_delete_form', 'chatflow_publish_form', 'chatflow_update_form' ), $hint( 'destructiveHint' ) );
		$this->assertFalse( $this->rpc( 'tools/call', array( 'name' => 'chatflow_list_forms', 'arguments' => (object) array() ) )->json( 'result.isError' ) );
		$this->readOnly();
		$this->assertCount( 5, $this->rpc( 'tools/list' )->json( 'result.tools' ) );
	}

	/** Locally ChatFlow's admin is open to everyone; an agent still needs a user. */
	public function test_nobody_signed_in_gets_nothing(): void {
		$this->allow( 'chatflow.manage-forms', 'chatflow.view-submissions' );
		Mcp::web( '/mcp/open', ChatFlowServer::class );
		$this->assertTrue( $this->rpc( 'tools/call', array( 'name' => 'chatflow_list_forms', 'arguments' => (object) array() ), '/mcp/open' )->json( 'result.isError' ) );
	}

	/** @param array<string,mixed> $params */
	private function rpc( string $method, array $params = array(), string $url = '/mcp/chatflow' ): TestResponse {
		return $this->postJson( $url, array( 'jsonrpc' => '2.0', 'id' => 1, 'method' => $method, 'params' => (object) $params ) );
	}
}
