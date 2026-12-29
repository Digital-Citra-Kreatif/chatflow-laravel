<?php
namespace ChatFlow\Laravel\Tests\Mcp;

use ChatFlow\Laravel\Fields\Registry;
use ChatFlow\Laravel\Mcp\Guide;
use ChatFlow\Laravel\Mcp\Tools\FormReference;

/** The reference agents read keeps up with the schemas and the field types. */
final class GuideTest extends McpTestCase {
	public function test_every_setting_has_words_and_no_words_are_left_over(): void {
		$settings = array_keys( Guide::settings() );
		$words    = array_keys( Guide::words()['settings'] );
		$this->assertSame( array(), array_values( array_diff( $settings, $words ) ), 'Describe these in resources/schema/reference.json, or list them in leftOut.' );
		$this->assertSame( array(), array_values( array_diff( $words, $settings ) ), 'These are not in the schemas any more.' );
	}

	public function test_every_setting_is_in_a_topic(): void {
		$sections = array_merge( ...array_column( Guide::TOPICS, 1 ) );
		$missing  = array_filter( array_keys( Guide::settings() ), static fn( string $name ): bool => ! in_array( explode( '.', $name )[0], array( ...$sections, 'schemaVersion', 'steps', 'endings' ), true ) );
		$this->assertSame( array(), array_values( $missing ) );
	}

	public function test_every_field_type_is_described_with_settings_that_exist(): void {
		$this->assertEqualsCanonicalizing( ( new Registry() )->types(), array_keys( Guide::words()['fieldTypes'] ) );
		foreach ( Guide::words()['fieldTypes'] as $type => $field ) {
			foreach ( $field['settings'] as $path ) {
				$name = str_starts_with( $path, 'validation.' ) ? $path : 'step.' . $path;
				$this->assertTrue( isset( Guide::settings()[ $name ] ) || in_array( $name, Guide::words()['leftOut'], true ), "{$type}: {$path}" );
			}
		}
	}

	public function test_it_lists_what_this_site_offers(): void {
		config( array( 'chatflow.field_types' => array( 'short_text', 'email' ) ) );
		[$text] = $this->ask( FormReference::class );
		$this->assertStringContainsString( '- short_text:', $text );
		$this->assertStringNotContainsString( '- rating:', $text );
		foreach ( array_keys( Guide::TOPICS ) as $topic ) {
			$this->assertFalse( $this->ask( FormReference::class, array( 'topic' => $topic ) )[1] );
		}
		$this->assertStringContainsString( 'after_submit', $this->refused( FormReference::class, array( 'topic' => 'webhooks' ) ) );
	}
}
