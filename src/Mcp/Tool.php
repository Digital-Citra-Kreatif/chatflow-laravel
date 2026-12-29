<?php
namespace ChatFlow\Laravel\Mcp;

use ChatFlow\Laravel\ChatFlowServiceProvider;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\ResponseFactory;
use Laravel\Mcp\Server\Tools\Annotations\IsReadOnly;

// The Sunrice panel takes only its own kind of tool; other apps have laravel/mcp alone.
class_alias( class_exists( \Sunrice\Admin\Ai\Tool::class ) ? \Sunrice\Admin\Ai\Tool::class : \Laravel\Mcp\Server\Tool::class, __NAMESPACE__ . '\HostTool' );

/**
 * A ChatFlow tool for AI agents, in the Sunrice panel or an app's own server (ChatFlowServer).
 * It works as the signed-in user: ABILITY is checked before anything runs, and a tool that
 * changes something is only offered when the gate "chatflow.agent-write" agrees.
 */
abstract class Tool extends HostTool {
	/** The gate this tool needs. */
	protected const ABILITY = 'chatflow.manage-forms';

	/** What the user may not do without it, as in "You don't have permission to …". */
	protected const DOES = 'manage forms';

	/** @return Response|ResponseFactory */
	abstract protected function run( Request $request ): mixed;

	/** @return Response|ResponseFactory */
	final public function handle( Request $request ): mixed {
		if ( ! $this->shouldRegister() || ! $this->can( static::ABILITY ) ) {
			return Response::error( "You don't have permission to " . static::DOES . '. ' . ( $this->shouldRegister() ? 'Ask an administrator of this site for it.' : 'This access token is read-only.' ) );
		}
		try {
			return $this->run( $request );
		} catch ( \InvalidArgumentException $problem ) {
			// Filters and partial changes say what is wrong with them.
			return Response::error( $problem->getMessage() );
		}
	}

	public function shouldRegister(): bool {
		return $this->isReadOnly() || Gate::allows( ChatFlowServiceProvider::AGENT_WRITE );
	}

	public function isReadOnly(): bool {
		return array() !== ( new \ReflectionClass( $this ) )->getAttributes( IsReadOnly::class );
	}

	protected function can( string $ability, mixed $arguments = array() ): bool {
		return Auth::check() && Gate::allows( $ability, $arguments );
	}

	protected function json( mixed $content ): Response {
		return Response::json( $content );
	}
}
