<?php
namespace ChatFlow\Laravel\Mcp\Tools;

use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Forms\Patch;
use ChatFlow\Laravel\Mcp\FormTool;
use ChatFlow\Laravel\Support\Error;
use ChatFlow\Laravel\Templates\Templates;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tools\Annotations\IsDestructive;

#[IsDestructive( false )]
#[Description( 'Create a ChatFlow form as a draft that visitors don\'t see yet: from scratch with schema (see chatflow_form_reference), or from a template, with schema and settings as changes to it. The answer has its id, draftRevision and warnings about what may not work as meant.' )]
final class CreateForm extends FormTool {
	protected const DOES = 'create forms';

	protected string $name = 'chatflow_create_form';

	protected function run( Request $request ): Response {
		$start    = array( 'title' => '', 'schema' => array( 'schemaVersion' => 1, 'bot' => array( 'name' => 'Assistant' ) ), 'settings' => array() );
		$template = $request->get( 'template' );
		if ( null !== $template ) {
			$start = Templates::definition( (string) $template );
			if ( $start instanceof Error ) {
				return Response::error( 'Unknown template. Choose one of: ' . implode( ', ', array_column( Templates::catalog(), 'id' ) ) . '.' );
			}
		}
		$title = trim( (string) ( $request->get( 'title' ) ?? $start['title'] ) );
		if ( '' === $title ) {
			return Response::error( 'title is required: the name of the form in the admin.' );
		}
		$schema = Patch::apply( $start['schema'], self::object( $request, 'schema' ), 'schema' );
		$form   = ( new FormRepository() )->create( $title, $schema, Patch::apply( $start['settings'], self::object( $request, 'settings' ), 'settings' ) );
		if ( $form instanceof Error ) {
			return $this->failed( $form, $schema );
		}
		self::announce( 'created', $form );
		return $this->saved( $form, 'This is a draft. Publish it with chatflow_publish_form when the user agrees.' );
	}

	public function schema( JsonSchema $schema ): array {
		return array(
			'title'    => $schema->string()->description( 'Its name in the admin. A template brings its own.' ),
			'template' => $schema->string()->enum( array_column( Templates::catalog(), 'id' ) ),
			'schema'   => $schema->object()->description( 'bot, steps and endings, and optionally variables and outcomes. With a template: only the changes, as in chatflow_update_form.' ),
			'settings' => $schema->object()->description( 'Emails, design, display ("Show on") and the rest. Leave out what should follow the site\'s defaults.' ),
		);
	}
}
