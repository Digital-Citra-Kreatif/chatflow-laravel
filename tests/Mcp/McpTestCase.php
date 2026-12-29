<?php
namespace ChatFlow\Laravel\Tests\Mcp;

use ChatFlow\Laravel\ChatFlowServiceProvider;
use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Mcp\ChatFlowServer;
use ChatFlow\Laravel\Tests\Admin\AdminTestCase;
use Illuminate\Foundation\Auth\User;
use Illuminate\Support\Facades\Gate;
use Laravel\Mcp\Server\McpServiceProvider;

/** The tools in an app without the Sunrice panel: ChatFlow's own server and gates. */
abstract class McpTestCase extends AdminTestCase {
	protected ?User $agent = null;

	protected function getPackageProviders( $app ): array {
		return array( McpServiceProvider::class, ChatFlowServiceProvider::class );
	}

	/**
	 * Calls a tool as $agent and answers with its text, and whether it is an error.
	 *
	 * @param array<string,mixed> $arguments
	 * @return array{0:string,1:bool,2:list<string>}
	 */
	protected function ask( string $tool, array $arguments = array() ): array {
		$this->agent ??= $this->admin();
		$name          = ( new $tool() )->name();
		$server        = ChatFlowServer::actingAs( $this->agent )->tool( $tool, $arguments );
		$result        = ( fn(): array => $this->response->toArray() )->call( $server );
		$this->assertArrayHasKey( 'result', $result, $name . ' is not offered.' );
		$texts = array_column( $result['result']['content'], 'text' );
		return array( $texts[0], $result['result']['isError'], $texts );
	}

	/**
	 * @param array<string,mixed> $arguments
	 * @return array<string,mixed>
	 */
	protected function ok( string $tool, array $arguments = array() ): array {
		[$text, $error] = $this->ask( $tool, $arguments );
		$this->assertFalse( $error, $text );
		return json_decode( $text, true, 512, JSON_THROW_ON_ERROR );
	}

	/** @param array<string,mixed> $arguments */
	protected function refused( string $tool, array $arguments = array() ): string {
		[$text, $error] = $this->ask( $tool, $arguments );
		$this->assertTrue( $error, $text );
		return $text;
	}

	/** Lets the agent do these things and nothing else. */
	protected function allow( string ...$abilities ): void {
		foreach ( ChatFlowServiceProvider::ABILITIES as $ability ) {
			Gate::define( $ability, static fn( $user = null ): bool => in_array( $ability, $abilities, true ) );
		}
	}

	/** As an app does for a token that may only read. */
	protected function readOnly(): void {
		Gate::define( ChatFlowServiceProvider::AGENT_WRITE, static fn( $user = null ): bool => false );
	}

	protected function form(): Form {
		$form = ( new FormRepository() )->create( 'Contact form', self::emailSchema(), array( 'completion' => array( 'defaultEndingId' => 'end_thanks' ) ) );
		$this->assertInstanceOf( Form::class, $form );
		return $form;
	}
}
