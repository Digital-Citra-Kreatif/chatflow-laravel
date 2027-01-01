<?php
namespace ChatFlow\Laravel\Mcp;

use ChatFlow\Laravel\Fields\Registry;
use ChatFlow\Laravel\Templates\Templates;

/**
 * What a form is made of, written for AI agents from the same schemas that check every form and
 * the site's own field types, so it can't describe a setting that isn't there. What a setting is
 * for comes from resources/schema/reference.json; a test fails when one has no words there.
 */
final class Guide {
	/** Topic => [what it is about, the definitions it lists]. */
	public const TOPICS = array(
		'overview'     => array( 'How a form is built, how to change one, the question types and a complete example. Start here.', array() ),
		'questions'    => array( 'Opening a form by purpose, question options, validation and the bot.', array( 'purpose', 'step', 'option', 'validation', 'bot' ) ),
		'logic'        => array( 'Conditions on earlier answers, rules (jump, show, hide, end), scores and choosing an ending.', array( 'condition', 'rule', 'action', 'variables', 'variable', 'outcomes' ) ),
		'after_submit' => array( 'Endings, buttons, redirects and emails.', array( 'ending', 'button', 'completion', 'notifications', 'notification' ) ),
		'design'       => array( 'Colours, fonts, chat style, language and built-in texts.', array( 'appearance', 'language', 'phrases' ) ),
		'placement'    => array( 'Inline, full page, chat button or pop-up; "Show on" and "On other pages".', array( 'display' ) ),
		'security'     => array( 'Spam protection, limits, privacy and saved progress.', array( 'spam', 'limits', 'privacy', 'sessions' ) ),
	);

	private const PATTERNS = array(
		'^[a-zA-Z][a-zA-Z0-9_-]{0,63}$' => 'an id: letters, digits, _ and -, starting with a letter, at most 64',
		'^[a-z][a-z0-9_]{0,63}$'        => 'a key: lowercase letters, digits and _, starting with a letter, at most 64',
	);

	/** @var array<string,mixed>|null */
	private static ?array $words = null;

	/** @return array<string,mixed> */
	public static function words(): array {
		return self::$words ??= self::read( 'reference' );
	}

	public static function topic( string $topic ): string {
		[$about, $sections] = self::TOPICS[ $topic ];
		$text               = array( "# {$topic}\n\n{$about}" );
		if ( 'overview' === $topic ) {
			$text[] = self::overview();
		}
		$settings = self::settings();
		foreach ( $sections as $section ) {
			$lines = array();
			foreach ( $settings as $name => $setting ) {
				if ( $name === $section || str_starts_with( $name, $section . '.' ) ) {
					$words   = self::words()['settings'][ $name ] ?? '';
					$lines[] = $name === $section
						? ( str_starts_with( $setting['type'], 'list' ) ? ucfirst( $setting['type'] ) . '. ' : '' ) . $words
						: '- ' . substr( $name, strlen( $section ) + 1 ) . ": {$setting['type']}" . ( $setting['required'] ? ', required' : '' ) . '. ' . $words;
				}
			}
			$text[] = "## {$section}" . ( '' !== self::where( $section ) ? ' (' . self::where( $section ) . ')' : '' ) . "\n\n" . implode( "\n", array_filter( array_map( 'rtrim', $lines ) ) );
		}
		if ( 'design' === $topic ) {
			$phrases = require dirname( __DIR__, 2 ) . '/lang/en/runtime.php';
			$text[]  = "### Names for phrases, with their English text\n\n" . implode( "\n", array_map( static fn( string $key, string $phrase ): string => "- {$key}: {$phrase}", array_keys( $phrases ), $phrases ) );
		}
		return implode( "\n\n", $text );
	}

	/**
	 * Every setting an agent may use, by its name: a definition of the schema and the path in it
	 * ("step.label"), or the path from the top ("display.launcher.pages").
	 *
	 * @return array<string,array{type:string,required:bool}>
	 */
	public static function settings(): array {
		$found = array();
		foreach ( array( 'form', 'settings' ) as $kind ) {
			$root = self::read( $kind . '.schema' );
			$seen = array();
			self::walk( $root, '', $root, $found, $seen );
		}
		return $found;
	}

	/**
	 * What belongs at a place in a form, for an error about it: "/steps/2/type" gives the types.
	 */
	public static function expected( string $path ): string {
		$parts = array_filter( explode( '/', $path ), static fn( string $part ): bool => '' !== $part );
		$root  = self::read( isset( self::read( 'settings.schema' )['properties'][ $parts[1] ?? '' ] ) ? 'settings.schema' : 'form.schema' );
		$nodes = array( $root );
		foreach ( $parts as $part ) {
			// A condition and an action have several shapes: what fits in any of them.
			$nodes = array_filter( array_map( static fn( array $node ): mixed => $node['properties'][ $part ] ?? $node['items'] ?? $node['additionalProperties'] ?? null, self::shapes( $nodes, $root ) ), 'is_array' );
		}
		return implode( ' or ', array_unique( array_map( static fn( array $node ): string => isset( $node['properties'] )
			? '{' . implode( ', ', array_map( static fn( string $name ): string => $name . ( in_array( $name, $node['required'] ?? array(), true ) ? ' (required)' : '' ), array_keys( $node['properties'] ) ) ) . '}'
			: self::type( $node, $root ), self::shapes( $nodes, $root ) ) ) );
	}

	/**
	 * @param array<array<string,mixed>> $nodes
	 * @param array<string,mixed>        $root
	 * @return list<array<string,mixed>>
	 */
	private static function shapes( array $nodes, array $root ): array {
		return array_merge( ...array_map( static fn( array $node ): array => self::resolve( $node, $root )['oneOf'] ?? array( self::resolve( $node, $root ) ), array_values( $nodes ) ) );
	}

	private static function overview(): string {
		$words = self::words();
		$types = array();
		foreach ( Registry::enabledTypes() as $type ) {
			$field   = $words['fieldTypes'][ $type ] ?? array( 'about' => 'A type this site added.', 'answer' => 'text', 'settings' => array() );
			$types[] = "- {$type}: {$field['about']}" . ( $field['answer'] ? " Answer: {$field['answer']}." : '' ) . ( $field['settings'] ? ' Takes ' . implode( ', ', $field['settings'] ) . '.' : '' );
		}
		$json      = static fn( mixed $value ): string => (string) json_encode( $value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE );
		$templates = implode( "\n", array_map( static fn( array $item ): string => "- {$item['id']}: {$item['title']}. {$item['description']}", Templates::catalog() ) );
		$topics    = implode( "\n", array_map( static fn( string $name, array $topic ): string => "- {$name}: {$topic[0]}", array_keys( self::TOPICS ), self::TOPICS ) );
		$types     = implode( "\n", $types );
		return <<<MD
		A form has a title and two objects, the same in chatflow_get_form, chatflow_create_form and chatflow_update_form:

		- schema: the bot, steps (the questions, in order), endings, and optionally variables and outcomes.
		- settings: completion, notifications (emails), appearance, phrases, language, display, spam, limits, privacy, sessions. Leave out what the user didn't ask for: the site's defaults apply.

		Every question needs id, key, type, label and messages. The question itself goes in messages, as the bot says it; label is its short name in the inbox and emails. Conditions, merge tags ({{name}}) and exports use a question's key; jumps and other rules use its id.

		## Changing a form

		chatflow_update_form takes only what changes:
		- Objects merge: {"appearance": {"primary": "#0f766e"}} leaves the other colours. null removes a setting.
		- Questions, options, endings, buttons and emails merge by id: {"steps": [{"id": "step_name", "messages": ["Hi! What's your name?"]}]} changes that question only.
		- A new id adds an item at the end, or after another with "after": "step_name" ("after": null puts it first). The same "after" moves an item that is there.
		- "remove": true takes an item out: {"steps": [{"id": "step_phone", "remove": true}]}. Also change the rules and conditions that use it.
		- Conditions, rules (logic) and lists of plain values, such as pages or an email's to, are replaced as a whole: send all of it.

		## Question types

		{$types}

		Unless a type says otherwise, a question also takes required, helpText, showIf, hiddenByDefault, logic and, for contact details, settings.autocomplete and settings.inputMode.

		## Templates for chatflow_create_form

		{$templates}

		## A complete example

		{$json( $words['example'] )}

		## More

		{$topics}
		MD;
	}

	/** Where a definition is used, for the ones whose name doesn't say it. */
	private static function where( string $section ): string {
		return array(
			'step'         => 'schema.steps[]',
			'option'       => 'schema.steps[].options[]',
			'validation'   => 'schema.steps[].validation',
			'bot'          => 'schema.bot',
			'condition'    => 'showIf, conditions and if: one comparison, or {"all": […]} or {"any": […]} of conditions',
			'rule'         => 'logic[] of a question or an option; the first jump or end that applies wins',
			'action'       => 'a rule\'s then',
			'variables'    => 'schema.variables',
			'variable'     => 'schema.variables[]',
			'outcomes'     => 'schema.outcomes[]',
			'ending'       => 'schema.endings[]',
			'button'       => 'schema.endings[].buttons[]',
			'notification' => 'settings.notifications.admin[] and .autoresponders[]',
		)[ $section ] ?? 'settings.' . $section;
	}

	/**
	 * @param array<string,mixed>                             $node
	 * @param array<string,mixed>                             $root
	 * @param array<string,array{type:string,required:bool}>  $found
	 * @param array<string,bool>                              $seen
	 */
	private static function walk( array $node, string $path, array $root, array &$found, array &$seen ): void {
		if ( in_array( $path, self::words()['leftOut'], true ) ) {
			return;
		}
		if ( isset( $node['$ref'] ) ) {
			$path = substr( $node['$ref'], 8 );
			if ( isset( $seen[ $path ] ) ) {
				return;
			}
			$seen[ $path ] = true;
			$node          = self::resolve( $node, $root );
		}
		$branches = $node['oneOf'] ?? array();
		foreach ( $branches as $branch ) {
			// Needed whatever the shape: "op" isn't, for a condition that is a list of others.
			$branch['required'] = array_intersect( ...array_column( $branches, 'required' ) );
			self::walk( $branch, $path, $root, $found, $seen );
		}
		if ( in_array( $path, self::words()['whole'], true ) ) {
			return;
		}
		foreach ( $node['properties'] ?? array() as $name => $child ) {
			$at = '' === $path ? $name : $path . '.' . $name;
			if ( in_array( $at, self::words()['leftOut'], true ) ) {
				continue;
			}
			$type         = self::type( $child, $root );
			$before       = $found[ $at ]['type'] ?? $type;
			$found[ $at ] = array(
				'type'     => str_contains( $before, $type ) ? $before : $before . ' | ' . $type,
				'required' => ( $found[ $at ]['required'] ?? true ) && in_array( $name, $node['required'] ?? array(), true ),
			);
			self::walk( $child, $at, $root, $found, $seen );
			if ( isset( $child['items'] ) ) {
				self::walk( $child['items'], $at, $root, $found, $seen );
			}
		}
	}

	/**
	 * @param array<string,mixed> $node
	 * @param array<string,mixed> $root
	 */
	private static function type( array $node, array $root ): string {
		if ( isset( $node['$ref'] ) ) {
			$name = substr( $node['$ref'], 8 );
			return ( str_contains( 'aeo', $name[0] ) ? 'an ' : 'a ' ) . $name;
		}
		if ( isset( $node['anyOf'] ) ) {
			return implode( ' or ', array_map( static fn( array $branch ): string => self::type( $branch, $root ), $node['anyOf'] ) );
		}
		if ( isset( $node['enum'] ) || isset( $node['const'] ) ) {
			return implode( ' | ', array_map( static fn( mixed $value ): string => (string) $value, $node['enum'] ?? array( $node['const'] ) ) );
		}
		$types = (array) ( $node['type'] ?? array() );
		$limit = static fn( string $min, string $max, string $unit = '' ): string => match ( true ) {
			isset( $node[ $min ], $node[ $max ] ) => " from {$node[ $min ]} to {$node[ $max ]}{$unit}",
			isset( $node[ $max ] )                => " of at most {$node[ $max ]}{$unit}",
			! empty( $node[ $min ] )              => " of at least {$node[ $min ]}{$unit}",
			default                               => '',
		};
		return implode( ' or ', array_map( static fn( string $type ): string => match ( $type ) {
			'array'   => 'list, each ' . ( isset( $node['items'] ) ? self::type( $node['items'], $root ) : 'any value' ) . ( isset( $node['maxItems'] ) ? ", at most {$node['maxItems']} items" : '' ),
			'string'  => match ( true ) {
				'date-time' === ( $node['format'] ?? '' ) => 'date and time with its time zone',
				isset( $node['pattern'] )                 => self::PATTERNS[ $node['pattern'] ] ?? 'text matching ' . $node['pattern'],
				default                                   => 'text' . $limit( 'minLength', 'maxLength', ' characters' ),
			},
			'integer' => 'whole number' . $limit( 'minimum', 'maximum' ),
			'number'  => 'number' . $limit( 'minimum', 'maximum' ) . ( isset( $node['exclusiveMinimum'] ) ? " above {$node['exclusiveMinimum']}" : '' ),
			'boolean' => 'true or false',
			'object'  => 'an object',
			default   => $type,
		}, $types ) );
	}

	/**
	 * @param array<string,mixed> $node
	 * @param array<string,mixed> $root
	 * @return array<string,mixed>
	 */
	private static function resolve( array $node, array $root ): array {
		return isset( $node['$ref'] ) ? $root['$defs'][ substr( $node['$ref'], 8 ) ] : $node;
	}

	/** @return array<string,mixed> */
	private static function read( string $file ): array {
		static $files = array();
		return $files[ $file ] ??= json_decode( (string) file_get_contents( dirname( __DIR__, 2 ) . '/resources/schema/' . $file . '.json' ), true, 512, JSON_THROW_ON_ERROR );
	}
}
