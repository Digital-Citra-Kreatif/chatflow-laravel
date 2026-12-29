<?php
namespace ChatFlow\Laravel\Tests\Unit;

use PHPUnit\Framework\TestCase;

/** The README, the developer docs and the user guide link to pages and images that exist. */
final class DocsTest extends TestCase {
	private function root(): string {
		return dirname( __DIR__, 2 );
	}

	public function test_links_lead_somewhere(): void {
		$broken = array();
		foreach ( array_merge( ...array_map( 'glob', array( $this->root() . '/*.md', $this->root() . '/docs/*.md', $this->root() . '/guide/*/*.md' ) ) ) as $file ) {
			$text = (string) preg_replace( '/^```.*?^```/ms', '', (string) file_get_contents( $file ) );
			preg_match_all( '/\]\(([^)\s]+)\)/', $text, $links );
			foreach ( $links[1] as $link ) {
				if ( preg_match( '/^https?:/', $link ) ) {
					continue;
				}
				// The panel's own way to link from the guide to the developer docs.
				$target           = preg_replace( '#^docs:chatflow/(.+)$#', '../../docs/$1.md', $link );
				[ $path, $anchor ] = explode( '#', $target . '#' );
				$path             = '' === $path ? $file : dirname( $file ) . '/' . $path;
				if ( ! file_exists( $path ) || ( '' !== $anchor && ! in_array( $anchor, $this->anchors( $path ), true ) ) ) {
					$broken[] = substr( $file, strlen( $this->root() ) + 1 ) . ': ' . $link;
				}
			}
		}
		$this->assertSame( array(), $broken );
	}

	public function test_the_guide_has_the_same_pages_in_each_language(): void {
		$pages = static fn( string $language ): array => array_map( 'basename', glob( dirname( __DIR__, 2 ) . "/guide/{$language}/*.md" ) ?: array() );
		$this->assertNotEmpty( $pages( 'en' ) );
		$this->assertSame( $pages( 'en' ), $pages( 'id' ) );
	}

	/** @return list<string> The headings of a page as GitHub names them. */
	private function anchors( string $file ): array {
		preg_match_all( '/^#+ (.+)$/m', (string) file_get_contents( $file ), $headings );
		return array_map( static fn( string $heading ): string => str_replace( ' ', '-', (string) preg_replace( '/[^\w\- ]/', '', strtolower( $heading ) ) ), $headings[1] );
	}
}
