<?php
namespace ChatFlow\Laravel\Forms;

use ChatFlow\Laravel\Submissions\Uploads;
use Opis\JsonSchema\Validator;
use Opis\JsonSchema\Errors\ErrorFormatter;
use Opis\JsonSchema\Errors\ValidationError;

final class SchemaValidator {
	public const V1_TYPES      = array( 'short_text', 'long_text', 'email', 'phone', 'number', 'rating', 'scale', 'nps', 'slider', 'date', 'single_choice', 'multi_choice', 'yes_no', 'consent', 'hidden', 'statement', 'summary' );
	public const ENABLED_TYPES = array( ...self::V1_TYPES, 'address', 'media', 'file_upload', 'calculated' );

	/** @param array<string,mixed> $schema
	 *  @return list<array{path:string,code:string,message:string}>
	 */
	public function validate( array $schema ): array {
		$errors = $this->validateDocument( $schema, 'form' );
		if ( $errors ) {
			return $errors;
		}
		$ids       = array();
		$keys      = array();
		$steps     = array_column( $schema['steps'], 'id' );
		$endings   = array_column( $schema['endings'], 'id' );
		$variables = array_column( $schema['variables'] ?? array(), 'key' );
		foreach ( $schema['steps'] as $index => $step ) {
			$path = '/steps/' . $index;
			if ( 'hidden' === $step['type'] && 'cookie' === ( $step['settings']['source'] ?? '' ) && ! \ChatFlow\Laravel\Security\CookieSources::allows( $step['settings']['sourceKey'] ?? $step['key'] ) ) {
				$errors[] = $this->error( $path . '/settings/sourceKey', 'restricted_cookie', \ChatFlow\Laravel\Security\CookieSources::MESSAGE );
			}
			$this->unique( $step['id'], $ids, $path . '/id', $errors );
			$this->unique( $step['key'], $keys, $path . '/key', $errors );
			$values = array();
			foreach ( $step['options'] ?? array() as $oi => $option ) {
				$this->unique( $option['id'], $ids, $path . '/options/' . $oi . '/id', $errors );
				$this->unique( $option['value'], $values, $path . '/options/' . $oi . '/value', $errors );
			}
			if ( in_array( $step['type'], array( 'single_choice', 'multi_choice' ), true ) && empty( $step['options'] ) ) {
				$errors[] = $this->error( $path . '/options', 'missing_options', 'Choice fields need at least one option.' );
			}
			$this->checkRules( $step['logic'] ?? array(), $schema, $path . '/logic', $errors );
			foreach ( $step['options'] ?? array() as $oi => $option ) {
				$this->checkRules( $option['logic'] ?? array(), $schema, $path . '/options/' . $oi . '/logic', $errors );
			}
			if ( isset( $step['showIf'] ) ) {
				$this->checkCondition( $step['showIf'], $schema, $path . '/showIf', $errors );
			}
			$v = $step['validation'] ?? array();
			if ( 'file_upload' === $step['type'] && ( isset( $step['defaultValue'] ) || ( $v['maxBytes'] ?? 0 ) > Uploads::MAX_BYTES
				|| array_diff( $v['mimeTypes'] ?? array(), array( 'image/png', 'image/jpeg', 'application/pdf' ) ) ) ) {
				$errors[] = $this->error( $path . '/validation', 'invalid_upload', 'Use PNG, JPEG or PDF up to 5 MiB without a default file.' );
			}
			if ( in_array( $step['type'], array( 'rating', 'scale', 'nps' ), true ) && ( isset( $v['min'] ) || isset( $v['max'] ) || isset( $v['step'] ) ) ) {
				$errors[] = $this->error( $path . '/validation', 'unsupported_validation', 'Score fields use a fixed numeric range.' );
			}
			if ( 'slider' === $step['type'] ) {
				$min       = $v['min'] ?? 0;
				$max       = $v['max'] ?? 100;
				$step_size = $v['step'] ?? 1;
				if ( ! ( is_int( $min ) || is_float( $min ) ) || ! ( is_int( $max ) || is_float( $max ) ) || ! ( is_int( $step_size ) || is_float( $step_size ) ) || ! is_finite( (float) $min ) || ! is_finite( (float) $max ) || abs( (float) $min ) > 10000 || abs( (float) $max ) > 10000 || $min >= $max || $step_size <= 0 || $step_size > $max - $min ) {
					$errors[] = $this->error( $path . '/validation', 'invalid_range', 'Slider bounds and increment must form a valid finite range.' );
				}
			}
			foreach ( array( array( 'minLength', 'maxLength' ), array( 'minSelections', 'maxSelections' ), array( 'min', 'max' ) ) as $pair ) {
				if ( isset( $v[ $pair[0] ], $v[ $pair[1] ] ) && $v[ $pair[0] ] > $v[ $pair[1] ] ) {
					$errors[] = $this->error( $path . '/validation', 'invalid_range', 'Minimum must not exceed maximum.' );
				}
			}
		}
		foreach ( $schema['endings'] as $index => $ending ) {
			$this->unique( $ending['id'], $ids, '/endings/' . $index . '/id', $errors );
			if ( 'redirect' === $ending['type'] && empty( $ending['url'] ) ) {
				$errors[] = $this->error( '/endings/' . $index . '/url', 'missing_url', 'Redirect endings need a URL.' );
			}
			foreach ( $ending['buttons'] ?? array() as $bi => $button ) {
				$this->unique( $button['id'], $ids, '/endings/' . $index . '/buttons/' . $bi . '/id', $errors );
				if ( 'link' === $button['action'] && empty( $button['url'] ) ) {
					$errors[] = $this->error( '/endings/' . $index . '/buttons/' . $bi . '/url', 'missing_url', 'Link buttons need a URL.' );
				}
			}
		}
		if ( isset( $schema['bot']['contact']['url'] ) && ! self::contactUrl( (string) $schema['bot']['contact']['url'] ) ) {
			$errors[] = $this->error( '/bot/contact/url', 'invalid_url', 'The contact link must be an https, http, WhatsApp (wa.me), tel: or mailto: link.' );
		}
		foreach ( $schema['groups'] ?? array() as $index => $group ) {
			$this->unique( $group['id'], $ids, '/groups/' . $index . '/id', $errors );
			foreach ( $group['stepIds'] as $sid ) {
				if ( ! in_array( $sid, $steps, true ) ) {
					$errors[] = $this->error( '/groups/' . $index . '/stepIds', 'unknown_step', 'Group references an unknown step.' );
				}
			}
		}
		$variable_keys = array();
		foreach ( $schema['variables'] ?? array() as $index => $variable ) {
			$this->unique( $variable['key'], $variable_keys, '/variables/' . $index . '/key', $errors );
			$type = gettype( $variable['default'] );
			if ( ( 'number' === $variable['type'] && ! in_array( $type, array( 'integer', 'double' ), true ) ) || ( 'number' !== $variable['type'] && $type !== $variable['type'] ) ) {
				$errors[] = $this->error( '/variables/' . $index . '/default', 'type', 'Variable default must match its type.' );
			}
		}
		return array_merge( $errors, \ChatFlow\Laravel\Logic\PowerDiagnostics::diagnose( $schema ) );
	}

	/** @param array<string,mixed> $settings
	 *  @param array<string,mixed>|null $schema
	 *  @return list<array{path:string,code:string,message:string}>
	 */
	public function validateSettings( array $settings, ?array $schema = null ): array {
		$errors  = $this->validateDocument( (object) $settings, 'settings' ) ?: ShowOn::issues( $settings );
		$default = $settings['completion']['defaultEndingId'] ?? null;
		if ( $schema && $default && ! in_array( $default, array_column( $schema['endings'], 'id' ), true ) ) {
			$errors[] = $this->error( '/completion/defaultEndingId', 'unknown_ending', 'Unknown default ending.' );
		}
		return $errors;
	}

	/** @param array<string,mixed> $schema
	 *  @param list<string> $enabled_types
	 *  @return list<array{path:string,code:string,message:string}>
	 */
	public function validatePublishable( array $schema, array $enabled_types = self::ENABLED_TYPES ): array {
		$errors = $this->validate( $schema );
		if ( $errors ) {
			return $errors;
		}
		$uploads = 0;
		foreach ( $schema['steps'] as $index => $step ) {
			if ( 'file_upload' === $step['type'] && ++$uploads > Uploads::MAX_FIELDS ) {
				$errors[] = $this->error( '/steps/' . $index . '/type', 'upload_limit', (string) __( 'chatflow::admin.upload_limit', array( 'max' => Uploads::MAX_FIELDS ) ) );
				break;
			}
			if ( ! in_array( $step['type'], $enabled_types, true ) ) {
				$errors[] = $this->error( '/steps/' . $index . '/type', 'unsupported_type', 'This known field type is not enabled in this release.' );
			}
		}
		return $errors;
	}

	/** What the JSON schema refuses also says by which `rule` (its keyword), with the number that is the `limit` or the names that are `missing`.
	 *
	 *  @param array<string,mixed>|object $document
	 *  @return list<array{path:string,code:string,message:string,rule?:string,limit?:int|float,missing?:list<string>}>
	 */
	private function validateDocument( array|object $document, string $kind ): array {
		$json = json_encode( $document, JSON_THROW_ON_ERROR );
		if ( strlen( $json ) > 1048576 ) {
			return array( $this->error( '', 'too_large', 'Schema exceeds 1 MiB.' ) );
		}
		$definition = json_decode( file_get_contents( dirname( __DIR__, 2 ) . '/resources/schema/' . $kind . '.schema.json' ), false, 512, JSON_THROW_ON_ERROR );
		$validator  = new Validator();
		$validator->setMaxErrors( 100 );
		// Stored JSON comes back as PHP arrays, where an empty object and an empty list look the
		// same ("[]"). Read an empty one as an object wherever only an object is allowed, so a
		// draft saved with an empty section (display.launcher: {}) can still be published.
		$data   = self::emptyObjects( json_decode( $json, false, 512, JSON_THROW_ON_ERROR ), $definition, $definition );
		$result = $validator->validate( $data, $definition );
		if ( $result->isValid() ) {
			return array();
		}
		$errors    = array();
		$formatter = new ErrorFormatter();
		$describe  = static function ( ValidationError $error, ?string $message = null ) use ( $formatter ): array {
			$args = $error->args();
			return array(
				'message' => $formatter->formatErrorMessage( $error, $message ),
				'rule'    => $error->keyword(),
			) + array_filter(
				array(
					'limit'   => $args['max'] ?? $args['min'] ?? null,
					'missing' => $args['missing'] ?? null,
				),
				static fn( mixed $value ): bool => null !== $value
			);
		};
		foreach ( $formatter->format( $result->error(), false, $describe ) as $path => $details ) {
			$errors[] = array_merge( $this->error( $path, 'schema', $details['message'] ), $details );
		}
		return $errors;
	}

	/** @param list<array<string,mixed>> $rules
	 *  @param array<string,mixed> $schema
	 *  @param list<array{path:string,code:string,message:string}> $errors
	 */
	private function checkRules( array $rules, array $schema, string $path, array &$errors ): void {
		foreach ( $rules as $i => $rule ) {
			$action  = $rule['then'];
			$targets = 'end' === $action['action'] ? array_column( $schema['endings'], 'id' ) : array_column( $schema['steps'], 'id' );
			if ( isset( $action['to'] ) && ! in_array( $action['to'], $targets, true ) ) {
				$errors[] = $this->error( $path . '/' . $i . '/then/to', 'unknown_target', 'Rule references an unknown target.' );
			}
			if ( 'set_variable' === $action['action'] && ! in_array( $action['key'], array_column( $schema['variables'] ?? array(), 'key' ), true ) ) {
				$errors[] = $this->error( $path . '/' . $i . '/then/key', 'unknown_variable', 'Unknown variable.' );
			}
			$this->checkCondition( $rule['if'], $schema, $path . '/' . $i . '/if', $errors );
		}
	}

	/** @param array<string,mixed> $condition
	 *  @param array<string,mixed> $schema
	 *  @param list<array{path:string,code:string,message:string}> $errors
	 */
	private function checkCondition( array $condition, array $schema, string $path, array &$errors ): void {
		foreach ( array( 'all', 'any' ) as $group ) {
			if ( isset( $condition[ $group ] ) ) {
				foreach ( $condition[ $group ] as $i => $child ) {
					$this->checkCondition( $child, $schema, $path . '/' . $group . '/' . $i, $errors );
				}
				return;
			}
		}
		$source = $condition['source'] ?? 'answer';
		if ( 'url' !== $source ) {
			$keys = array_column( 'variable' === $source ? ( $schema['variables'] ?? array() ) : $schema['steps'], 'key' );
			if ( ! in_array( $condition['field'], $keys, true ) ) {
				$errors[] = $this->error( $path . '/field', 'unknown_field', 'Condition references an unknown field.' );
			}
		}
		if ( ! in_array( $condition['op'], array( 'is_empty', 'is_not_empty' ), true ) && ! array_key_exists( 'value', $condition ) ) {
			$errors[] = $this->error( $path . '/value', 'missing_value', 'This operator needs a value.' );
		}
	}

	/** @param array<string,bool> $seen
	 *  @param list<array{path:string,code:string,message:string}> $errors
	 */
	private function unique( string $value, array &$seen, string $path, array &$errors ): void {
		if ( isset( $seen[ $value ] ) ) {
			$errors[] = $this->error( $path, 'duplicate', 'Identifiers and keys must be unique.' );
		}
		$seen[ $value ] = true;
	}

	/** @return array{path:string,code:string,message:string} */
	private function error( string $path, string $code, string $message ): array {
		return array(
			'path'    => $path,
			'code'    => $code,
			'message' => $message,
		);
	}

	/** An absolute link visitors may open directly (merge tags are allowed in the path and query). */
	public static function contactUrl( string $url ): bool {
		// No credentials in the authority part; plain PHP so it also runs outside WordPress.
		return (bool) preg_match( '#^(?:https?://[^/?\#\s@:]+(?::\d{1,5})?(?:[/?\#]\S*)?|mailto:\S+|tel:[+0-9().\s-]{3,40})$#iD', $url );
	}

	/** Replaces [] with {} where the schema allows an object but no array. */
	private static function emptyObjects( mixed $value, object $node, object $root ): mixed {
		while ( isset( $node->{'$ref'} ) && str_starts_with( $node->{'$ref'}, '#/$defs/' ) ) {
			$node = $root->{'$defs'}->{substr( $node->{'$ref'}, 8 )} ?? new \stdClass();
		}
		$types = (array) ( $node->type ?? array() );
		if ( array() === $value ) {
			return in_array( 'object', $types, true ) && ! in_array( 'array', $types, true ) ? new \stdClass() : $value;
		}
		if ( is_object( $value ) ) {
			foreach ( get_object_vars( $value ) as $key => $child ) {
				$schema = $node->properties->{$key} ?? ( is_object( $node->additionalProperties ?? null ) ? $node->additionalProperties : null );
				if ( $schema ) {
					$value->{$key} = self::emptyObjects( $child, $schema, $root );
				}
			}
		} elseif ( is_array( $value ) && is_object( $node->items ?? null ) ) {
			foreach ( $value as $index => $child ) {
				$value[ $index ] = self::emptyObjects( $child, $node->items, $root );
			}
		}
		return $value;
	}
}
