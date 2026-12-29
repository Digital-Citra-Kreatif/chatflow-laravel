<?php
namespace ChatFlow\Laravel\Mcp\Tools;

use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Mcp\Checks;
use ChatFlow\Laravel\Mcp\FormTool;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tools\Annotations\IsReadOnly;

#[IsReadOnly]
#[Description( 'Read one ChatFlow form completely: its questions, endings, conditions, emails, design and other settings, in the shape chatflow_create_form and chatflow_update_form take, with the draftRevision a change needs. state draft (default) is what the builder shows; published is what visitors get now.' )]
final class GetForm extends FormTool {
	protected const ABILITY = 'chatflow.forms.view';
	protected const DOES    = 'view forms';

	protected string $name = 'chatflow_get_form';

	protected function run( Request $request ): Response {
		$id    = self::whole( $request, 'id' );
		$forms = new FormRepository();
		$draft = $forms->getDraft( $id, true );
		if ( ! $draft ) {
			return Response::error( "There is no form {$id}. chatflow_list_forms lists them." );
		}
		$state = 'published' === $request->get( 'state' ) ? 'published' : 'draft';
		$form  = 'draft' === $state ? $draft : $forms->getPublished( $id );
		if ( ! $form ) {
			return Response::error( "Form {$id} is not live: visitors get nothing. Read its draft instead." );
		}
		return $this->json(
			self::summary( $draft ) + array(
				'state'    => $state,
				'warnings' => 'draft' === $state ? Checks::warnings( $form ) : array(),
				'schema'   => $form->schema(),
				'settings' => self::settings( $form ),
			)
		);
	}

	public function schema( JsonSchema $schema ): array {
		return array(
			'id'    => $schema->integer()->min( 1 )->required(),
			'state' => $schema->string()->enum( array( 'draft', 'published' ) ),
		);
	}
}
