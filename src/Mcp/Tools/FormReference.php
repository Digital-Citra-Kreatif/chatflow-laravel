<?php
namespace ChatFlow\Laravel\Mcp\Tools;

use ChatFlow\Laravel\Mcp\Guide;
use ChatFlow\Laravel\Mcp\Tool;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tools\Annotations\IsReadOnly;

#[IsReadOnly]
#[Description( 'How to build ChatFlow forms: question types, conditions, endings and redirects, emails, design, "Show on" and spam protection, with a complete example. Read the overview (the default) before you create or change a form, then the topics you need.' )]
final class FormReference extends Tool {
	protected const ABILITY = 'chatflow.forms.view';
	protected const DOES    = 'view forms';

	protected string $name = 'chatflow_form_reference';

	protected function run( Request $request ): Response {
		$topic = $request->get( 'topic' ) ?? 'overview';
		return is_string( $topic ) && isset( Guide::TOPICS[ $topic ] )
			? Response::text( Guide::topic( $topic ) )
			: Response::error( 'Unknown topic. Choose one of: ' . implode( ', ', array_keys( Guide::TOPICS ) ) . '.' );
	}

	public function schema( JsonSchema $schema ): array {
		$topics = array_map( static fn( string $name, array $topic ): string => "{$name}: {$topic[0]}", array_keys( Guide::TOPICS ), Guide::TOPICS );
		return array( 'topic' => $schema->string()->enum( array_keys( Guide::TOPICS ) )->description( implode( ' ', $topics ) ) );
	}
}
