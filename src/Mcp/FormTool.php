<?php
namespace ChatFlow\Laravel\Mcp;

use ChatFlow\Laravel\Admin\FormsList;
use ChatFlow\Laravel\Forms\EditLock;
use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Support\Error;
use ChatFlow\Laravel\Support\Hooks;
use Illuminate\Support\Facades\Route;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;

/** What the tools that work on one form share: finding it, describing it, and explaining what is wrong. */
abstract class FormTool extends Tool {
	/**
	 * What an agent needs to know about a form beside its content.
	 *
	 * @return array<string,mixed>
	 */
	protected static function summary( Form $form ): array {
		$live  = ( new FormRepository() )->getPublished( $form->id() );
		$panel = Route::has( 'sunrice.admin.chatflow.forms.edit' );
		$edit  = match ( true ) {
			'trash' === $form->status()          => null,
			$panel                               => route( 'sunrice.admin.chatflow.forms.edit', array( 'id' => $form->id() ) ),
			Route::has( 'chatflow.admin.index' ) => FormsList::item( $form )['editUrl'],
			default                              => null,
		};
		return array(
			'id'                    => $form->id(),
			'title'                 => $form->title(),
			'status'                => $form->status(),
			'draftRevision'         => $form->draftRevision(),
			'publishedVersion'      => $form->version() ?: null,
			'hasUnpublishedChanges' => $live && array( $live->title(), $live->schema(), $live->settings() ) != array( $form->title(), $form->schema(), $form->settings() ),
			'editUrl'               => $edit,
			'shareUrl'              => FormsList::shareUrl( $form ),
			'embed'                 => FormsList::embed( $form ),
		);
	}

	/**
	 * A form's settings as an agent gets them: without its integrations, whose addresses, headers and
	 * keys are secrets. An update leaves those as they are.
	 */
	protected static function settings( Form $form ): object {
		return (object) array_diff_key( $form->settings(), array( 'integrations' => true ) );
	}

	/** The answer to a change that worked, with what may not work as meant yet. */
	protected function saved( Form $form, string $next ): Response {
		return $this->json( self::summary( $form ) + array(
			'warnings' => Checks::warnings( $form ),
			'next'     => $next,
		) );
	}

	/** Why an agent may not change this form now, or null when it may. */
	protected function blocked( int $id ): ?Response {
		$form = ( new FormRepository() )->getDraft( $id, true );
		if ( ! $form ) {
			return Response::error( "There is no form {$id}. chatflow_list_forms lists them." );
		}
		if ( 'trash' === $form->status() ) {
			return Response::error( "Form {$id} is in the trash. Restore it first with chatflow_restore_form." );
		}
		$lock = EditLock::free( $id );
		return $lock instanceof Error ? $this->failed( $lock ) : null;
	}

	/**
	 * A refused change, in words an agent can act on.
	 *
	 * @param array<string,mixed> $schema What was sent, to name the question a problem is in.
	 */
	protected function failed( Error $error, array $schema = array() ): Response {
		$data = $error->data();
		return Response::error( match ( $error->code() ) {
			'cff_revision_conflict' => "Conflict, nothing was saved: the draft changed since you read it and is at draftRevision {$data['draftRevision']} now. Read the form again with chatflow_get_form, check that your change still fits what is there, and send it with the new draftRevision.",
			'cff_form_locked'       => "Conflict, nothing was changed: someone has this form open in the builder. Ask the user to close it, or try again in {$data['retryAfter']} seconds, after reading the form again.",
			'cff_invalid_schema'    => "Nothing was saved. Fix these and send it again:\n- " . implode( "\n- ", Checks::explain( $data['errors'], $schema ) ),
			'cff_immutable_id'      => 'Nothing was saved. ' . ( isset( $data['used'] )
				? "\"{$data['used']}\" was already used in this form and belongs to the id \"{$data['id']}\", so that old submissions keep their meaning: use that id for it, or choose another name."
				: "The id \"{$data['id']}\" was already used in this form for something else, and old submissions still point to it: choose a new id." ),
			default                 => $error->message(),
		} );
	}

	/**
	 * Tells the app about a change an agent made, as the event "chatflow.agent_changed_form"; the
	 * Sunrice panel writes its activity log from it.
	 *
	 * @param string                                     $action  created, updated, published, trashed, restored or exported (its submissions).
	 * @param array{changed?:list<string>,note?:string}  $details The parts that changed, or a note.
	 */
	public static function announce( string $action, Form $form, array $details = array() ): void {
		Hooks::action( 'agent_changed_form', array( $action, $form, $details ) );
	}

	/**
	 * An object argument. Some clients send it as JSON text.
	 *
	 * @return array<string,mixed>
	 */
	protected static function object( Request $request, string $name ): array {
		$value = $request->get( $name ) ?? array();
		$value = is_string( $value ) ? json_decode( $value, true ) : $value;
		if ( ! is_array( $value ) || ( $value && array_is_list( $value ) ) ) {
			throw new \InvalidArgumentException( $name . ' must be a JSON object.' );
		}
		return $value;
	}

	protected static function whole( Request $request, string $name ): int {
		$value = filter_var( $request->get( $name ), FILTER_VALIDATE_INT );
		if ( false === $value || $value < 0 ) {
			throw new \InvalidArgumentException( $name . ' must be a whole number' . ( 'draftRevision' === $name ? ': the draftRevision chatflow_get_form or your last change gave you.' : '.' ) );
		}
		return $value;
	}
}
