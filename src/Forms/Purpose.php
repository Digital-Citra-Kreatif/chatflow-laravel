<?php
namespace ChatFlow\Laravel\Forms;

use ChatFlow\Laravel\Support\Database;

/** The opener never starts a session. A destination must itself be a regular published form. */
final class Purpose {
	public static function destination( FormRepository $forms, int $source, int $id ): ?Form {
		if ( $id <= 0 || $source === $id ) {
			return null;
		}
		$form = $forms->getPublished( $id );
		return $form && ! isset( $form->settings()['purpose'] ) ? $form : null;
	}

	/** @return list<array{path:string,code:string,message:string}> */
	public static function publishIssues( FormRepository $forms, Form $source ): array {
		$purpose = $source->settings()['purpose'] ?? null;
		if ( ! $purpose ) {
			return array();
		}
		$labels = array();
		$ids    = array();
		foreach ( $purpose['choices'] as $choice ) {
			$label = mb_strtolower( trim( $choice['label'] ) );
			$id    = $choice['formId'];
			if ( '' === trim( $purpose['question'] ) || '' === $label || isset( $labels[ $label ] ) || isset( $ids[ $id ] ) || ! self::destination( $forms, $source->id(), $id ) ) {
				return array( array( 'path' => '/purpose', 'code' => 'invalid_purpose', 'message' => (string) __( 'chatflow::admin.invalid_purpose' ) ) );
			}
			$labels[ $label ] = true;
			$ids[ $id ]       = true;
		}
		return array();
	}

	/** Only published titles and IDs from this installation. Draft settings may differ.
	 * @return list<array{id:int,title:string}>
	 */
	public static function options( int $source ): array {
		$rows = Database::query( 'forms' )
			->join( Database::table( 'form_versions' ) . ' as v', static function ( $join ) {
				$join->on( 'v.form_id', '=', Database::table( 'forms' ) . '.id' )
					->on( 'v.version', '=', Database::table( 'forms' ) . '.version' );
			} )
			->where( 'status', 'publish' )->where( 'v.form_id', '<>', $source )
			->orderBy( 'v.form_title' )->select( 'v.form_id', 'v.form_title', 'v.settings' )->cursor();
		$options = array();
		foreach ( $rows as $row ) {
			if ( ! isset( json_decode( $row->settings, true )['purpose'] ) ) {
				$options[] = array( 'id' => (int) $row->form_id, 'title' => $row->form_title );
			}
		}
		return $options;
	}
}
