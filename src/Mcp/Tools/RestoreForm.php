<?php
namespace ChatFlow\Laravel\Mcp\Tools;

use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Mcp\FormTool;
use ChatFlow\Laravel\Support\Error;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tools\Annotations\IsDestructive;

#[IsDestructive( false )]
#[Description( 'Take a ChatFlow form out of the trash. It gets the status it had: a form that was live is live again at once.' )]
final class RestoreForm extends FormTool {
	protected const DOES = 'restore forms';

	protected string $name = 'chatflow_restore_form';

	protected function run( Request $request ): Response {
		$id    = self::whole( $request, 'id' );
		$forms = new FormRepository();
		if ( 'trash' !== $forms->getDraft( $id, true )?->status() ) {
			return Response::error( "Form {$id} is not in the trash. chatflow_list_forms with status trash lists the forms that are." );
		}
		$form = $forms->restore( $id );
		if ( $form instanceof Error ) {
			return $this->failed( $form );
		}
		self::announce( 'restored', $form );
		return $this->saved( $form, 'publish' === $form->status() ? 'The form is live again.' : 'The form is a draft again.' );
	}

	public function schema( JsonSchema $schema ): array {
		return array( 'id' => $schema->integer()->min( 1 )->required() );
	}
}
