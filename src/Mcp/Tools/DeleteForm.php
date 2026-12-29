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
#[Description( 'Move a ChatFlow form to the trash. A live form goes offline at once. Its submissions stay, and chatflow_restore_form brings it back. Ask the user first. Deleting for good is for a person in the admin.' )]
final class DeleteForm extends FormTool {
	protected const DOES = 'delete forms';

	protected string $name = 'chatflow_delete_form';

	protected function run( Request $request ): Response {
		$id      = self::whole( $request, 'id' );
		$missing = $this->missing( $id );
		if ( $missing ) {
			return $missing;
		}
		$forms  = new FormRepository();
		$result = EditLock::whileClosed( $id, static fn() => $forms->trash( $id ) );
		if ( $result instanceof Error ) {
			return $this->failed( $result );
		}
		$form = $forms->getDraft( $id, true );
		self::announce( 'trashed', $form );
		return $this->json( array( 'id' => $id, 'title' => $form->title(), 'status' => 'trash', 'next' => 'chatflow_restore_form brings it back.' ) );
	}

	public function schema( JsonSchema $schema ): array {
		return array( 'id' => $schema->integer()->min( 1 )->required() );
	}
}
