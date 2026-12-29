<?php
namespace ChatFlow\Laravel\Mcp\Tools;

use ChatFlow\Laravel\Forms\EditLock;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Mcp\FormTool;
use ChatFlow\Laravel\Support\Error;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tools\Annotations\IsDestructive;

#[IsDestructive]
#[Description( 'Put a ChatFlow form\'s draft live, replacing the version visitors get now. Ask the user first. There is no unpublishing: chatflow_delete_form takes a form offline, and it can be restored.' )]
final class PublishForm extends FormTool {
	protected const DOES = 'publish forms';

	protected string $name = 'chatflow_publish_form';

	protected function run( Request $request ): Response {
		$id       = self::whole( $request, 'id' );
		$revision = self::whole( $request, 'draftRevision' );
		$missing  = $this->missing( $id );
		if ( $missing ) {
			return $missing;
		}
		$forms = new FormRepository();
		$form  = EditLock::whileClosed( $id, static fn() => $forms->publish( $id, $revision ) );
		if ( $form instanceof Error ) {
			return $this->failed( $form, $forms->getDraft( $id )?->schema() ?? array() );
		}
		self::announce( 'published', $form );
		return $this->saved( $forms->getDraft( $id ), 'The form is live. Visitors meet it at shareUrl, or where a developer put the embed code.' );
	}

	public function schema( JsonSchema $schema ): array {
		return array(
			'id'            => $schema->integer()->min( 1 )->required(),
			'draftRevision' => $schema->integer()->min( 0 )->required()->description( 'The draft you mean to publish, from chatflow_get_form or your last change.' ),
		);
	}
}
