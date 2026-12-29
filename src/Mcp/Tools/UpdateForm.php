<?php
namespace ChatFlow\Laravel\Mcp\Tools;

use ChatFlow\Laravel\Forms\EditLock;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Forms\Patch;
use ChatFlow\Laravel\Mcp\FormTool;
use ChatFlow\Laravel\Support\Error;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tools\Annotations\IsDestructive;

#[IsDestructive]
#[Description( 'Change a ChatFlow form\'s draft. Send only what changes, in the shape chatflow_get_form returns: questions, options, endings and emails merge by id, settings by name, and everything left out stays as it is. "remove": true takes an item out, "after": "other_id" places it, null clears a setting; conditions, rules and plain lists are replaced whole. Visitors see it only after chatflow_publish_form.' )]
final class UpdateForm extends FormTool {
	protected const DOES = 'change forms';

	protected string $name = 'chatflow_update_form';

	protected function run( Request $request ): Response {
		$id      = self::whole( $request, 'id' );
		$changes = array( 'schema' => self::object( $request, 'schema' ), 'settings' => self::object( $request, 'settings' ) );
		$title   = $request->get( 'title' );
		if ( null === $title && array( 'schema' => array(), 'settings' => array() ) === $changes ) {
			return Response::error( 'Nothing to change: send title, schema or settings with what is different.' );
		}
		if ( null !== $title && '' === trim( (string) $title ) ) {
			return Response::error( 'title must not be empty.' );
		}
		$revision = self::whole( $request, 'draftRevision' );
		$missing  = $this->missing( $id );
		if ( $missing ) {
			return $missing;
		}
		$forms = new FormRepository();
		$draft = $forms->getDraft( $id );
		// Changes for another revision may name items that are not there any more: the conflict comes first.
		$current  = $draft->draftRevision() === $revision;
		$schema   = $current ? Patch::apply( $draft->schema(), $changes['schema'], 'schema' ) : $draft->schema();
		$settings = $current ? Patch::apply( $draft->settings(), $changes['settings'], 'settings' ) : $draft->settings();
		$form     = EditLock::whileClosed( $id, static fn() => $forms->saveDraft( $id, $schema, $settings, $revision, null === $title ? null : (string) $title ) );
		if ( $form instanceof Error ) {
			return $this->failed( $form, $schema );
		}
		self::announce( 'updated', $form, array( 'changed' => array( ...( null === $title ? array() : array( 'title' ) ), ...array_keys( $changes['schema'] ), ...array_keys( $changes['settings'] ) ) ) );
		return $this->saved( $form, $form->version() ? 'Visitors still get the published version. Publish the draft with chatflow_publish_form when the user agrees.' : 'This is a draft. Publish it with chatflow_publish_form when the user agrees.' );
	}

	public function schema( JsonSchema $schema ): array {
		return array(
			'id'            => $schema->integer()->min( 1 )->required(),
			'draftRevision' => $schema->integer()->min( 0 )->required()->description( 'From chatflow_get_form or your last change. The change is refused when someone else changed the form since.' ),
			'title'         => $schema->string(),
			'schema'        => $schema->object()->description( 'Only what changes in the bot, steps, endings, variables or outcomes, e.g. {"steps": [{"id": "step_name", "required": true}]}' ),
			'settings'      => $schema->object()->description( 'Only the settings that change, e.g. {"appearance": {"primary": "#0f766e"}}' ),
		);
	}
}
