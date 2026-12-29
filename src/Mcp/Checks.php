<?php
namespace ChatFlow\Laravel\Mcp;

use ChatFlow\Laravel\Fields\Registry;
use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Logic\Diagnostics;
use ChatFlow\Laravel\Spam\Turnstile;
use ChatFlow\Laravel\Submissions\Ending;

/** What is wrong with a form, or may not work as meant, in words that name the place and the way out. */
final class Checks {
	/** Tags an email takes beside the answers. */
	private const EMAIL_TAGS = array( 'all_answers', 'meta_table', 'form_title', 'submission_id', 'site_name', 'date', 'admin_link' );

	/**
	 * Validation errors, one line each.
	 *
	 * @param list<array{path:string,code:string,message:string}> $errors
	 * @param array<string,mixed>                                 $schema
	 * @return list<string>
	 */
	public static function explain( array $errors, array $schema ): array {
		$lines = array();
		foreach ( $errors as $error ) {
			// The part an error about a combination of values points to says nothing about each value.
			$expected = 'schema' === $error['code'] ? Guide::expected( $error['path'] ) : '';
			$lines[]  = self::place( $error['path'], $schema ) . ': ' . rtrim( $error['message'], '.' ) . '.' . ( '' !== $expected ? ' Expected: ' . $expected . '.' : '' );
		}
		return $lines;
	}

	/**
	 * What doesn't stop a form from being saved, but may not do what its author means.
	 *
	 * @return list<string>
	 */
	public static function warnings( Form $form ): array {
		$schema   = $form->schema();
		$settings = $form->settings();
		$found    = array_map( static fn( array $issue ): string => self::place( $issue['path'], $schema ) . ': ' . $issue['message'], Diagnostics::diagnoseSchema( $schema ) );
		$keys     = array_column( array_filter( $schema['steps'], static fn( array $step ): bool => ! in_array( $step['type'], array( 'statement', 'summary', 'media' ), true ) ), 'type', 'key' );
		foreach ( array_diff( array_unique( array_column( $schema['steps'], 'type' ) ), Registry::enabledTypes() ) as $type ) {
			$found[] = "The question type {$type} is not available on this site: the form can't be published with it.";
		}
		foreach ( $schema['steps'] as $index => $step ) {
			$found = array_merge( $found, self::unknownTags( self::place( '/steps/' . $index, $schema ), array( ...$step['messages'], $step['helpText'] ?? '' ), $keys ) );
		}
		foreach ( $schema['endings'] as $index => $ending ) {
			$place = self::place( '/endings/' . $index, $schema );
			$found = array_merge( $found, self::unknownTags( $place, array( ...$ending['messages'] ?? array(), $ending['url'] ?? '' ), $keys ) );
			if ( 'redirect' === $ending['type'] && ! self::opens( $ending['url'], $form ) ) {
				$found[] = "{$place}.url: visitors will not be redirected there. Use an https address or a path on this site; when an answer fills in the website itself, list it in settings.completion.allowedRedirectHosts.";
			}
			foreach ( $ending['buttons'] ?? array() as $button ) {
				if ( 'link' === $button['action'] && ! self::opens( $button['url'], $form ) ) {
					$found[] = "{$place}.buttons ({$button['id']}).url: the button will not show. Use an https address or a path on this site.";
				}
			}
		}
		foreach ( array( 'admin', 'autoresponders' ) as $list ) {
			foreach ( $settings['notifications'][ $list ] ?? array() as $email ) {
				$place = "settings.notifications.{$list} ({$email['id']})";
				$found = array_merge( $found, self::unknownTags( $place, array( $email['subject'], $email['body'] ), $keys + array_flip( self::EMAIL_TAGS ) ) );
				if ( $email['enabled'] && 'admin' === $list && empty( $email['to'] ) ) {
					$found[] = "{$place}: not sent, because to is empty.";
				}
				if ( $email['enabled'] && 'autoresponders' === $list && 'email' !== ( $keys[ $email['emailField'] ?? '' ] ?? null ) ) {
					$found[] = "{$place}: not sent, because emailField must be the key of an email question.";
				}
			}
		}
		if ( 'turnstile' === ( $settings['spam']['captcha'] ?? null ) && ! Turnstile::ready() ) {
			$found[] = 'settings.spam.captcha: Turnstile does nothing until an administrator adds this site\'s Turnstile keys.';
		}
		return array_values( array_unique( $found ) );
	}

	/** "/steps/2/type" as "schema.steps[2] (step_city).type". */
	private static function place( string $path, array $schema ): string {
		if ( '' === trim( $path, '/' ) ) {
			return 'The form';
		}
		$parts = explode( '/', substr( $path, 1 ) );
		$node  = $schema;
		$text  = in_array( $parts[0], array( 'schemaVersion', 'bot', 'steps', 'groups', 'endings', 'outcomes', 'flowPositions', 'experiments', 'variables' ), true ) ? 'schema' : 'settings';
		foreach ( $parts as $part ) {
			$node  = is_array( $node ) ? $node[ $part ] ?? null : null;
			$text .= ctype_digit( $part ) ? "[{$part}]" . ( is_string( $node['id'] ?? null ) ? " ({$node['id']})" : '' ) : '.' . $part;
		}
		return $text;
	}

	/**
	 * @param list<string>        $texts
	 * @param array<string,mixed> $known
	 * @return list<string>
	 */
	private static function unknownTags( string $place, array $texts, array $known ): array {
		preg_match_all( '/\{\{\s*([^{}|]*?)\s*(?:\|[^{}]*)?\}\}/', implode( ' ', $texts ), $tags );
		$unknown = array_filter( array_unique( $tags[1] ), static fn( string $tag ): bool => ! str_starts_with( $tag, 'meta:' ) && ! isset( $known[ preg_replace( '/^answer:/', '', $tag ) ] ) );
		return $unknown ? array( $place . ': no question has the key ' . implode( ', ', $unknown ) . ', so that merge tag stays empty.' ) : array();
	}

	private static function opens( string $url, Form $form ): bool {
		return null !== Ending::validateUrl( str_replace( ' ', '%20', (string) preg_replace( '/\{\{[^{}]*\}\}/', 'x', $url ) ), $form, true, $url );
	}
}
