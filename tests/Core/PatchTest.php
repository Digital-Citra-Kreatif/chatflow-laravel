<?php
namespace ChatFlow\Laravel\Tests\Core;

use ChatFlow\Laravel\Forms\Patch;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class PatchTest extends TestCase {
	private const FORM = array(
		'bot'       => array( 'name' => 'Bot', 'contact' => array( 'url' => 'tel:123', 'label' => 'Call' ) ),
		'steps'     => array(
			array( 'id' => 'a', 'key' => 'a', 'messages' => array( 'A?', 'Really?' ), 'showIf' => array( 'field' => 'z', 'op' => 'eq', 'value' => 1 ) ),
			array( 'id' => 'b', 'key' => 'b', 'options' => array( array( 'id' => 'b1', 'label' => 'One' ), array( 'id' => 'b2', 'label' => 'Two' ) ) ),
		),
		'variables' => array( array( 'key' => 'score', 'default' => 0 ) ),
		'pages'     => array( '/a', '/b' ),
	);

	public function test_what_is_left_out_stays(): void {
		$this->assertSame( self::FORM, Patch::apply( self::FORM, array() ) );
		$this->assertSame( self::FORM, Patch::apply( self::FORM, self::FORM ) );
		// An empty object and an empty list look the same here, so neither may empty what is there.
		$this->assertSame( self::FORM, Patch::apply( self::FORM, array( 'bot' => array(), 'steps' => array(), 'variables' => array() ) ) );
		$form = Patch::apply( self::FORM, array( 'bot' => array( 'contact' => array( 'label' => 'Ring' ) ), 'steps' => array( array( 'id' => 'b', 'options' => array( array( 'id' => 'b2', 'label' => '2' ) ) ) ) ) );
		$this->assertSame( array( 'url' => 'tel:123', 'label' => 'Ring' ), $form['bot']['contact'] );
		$this->assertSame( self::FORM['steps'][0], $form['steps'][0] );
		$this->assertSame( array( 'One', '2' ), array_column( $form['steps'][1]['options'], 'label' ) );
	}

	public function test_what_is_replaced_whole(): void {
		$form = Patch::apply( self::FORM, array( 'pages' => array( '/c' ), 'steps' => array( array( 'id' => 'a', 'messages' => array( 'B?' ), 'showIf' => array( 'any' => array() ) ) ) ) );
		$this->assertSame( array( '/c' ), $form['pages'] );
		$this->assertSame( array( 'B?' ), $form['steps'][0]['messages'] );
		$this->assertSame( array( 'any' => array() ), $form['steps'][0]['showIf'] );
		$this->assertSame( array(), Patch::apply( self::FORM, array( 'pages' => array() ) )['pages'] );
	}

	public function test_null_removes_a_setting(): void {
		$form = Patch::apply( self::FORM, array( 'bot' => array( 'contact' => null, 'color' => null ), 'steps' => array( array( 'id' => 'a', 'showIf' => null ) ) ) );
		$this->assertSame( array( 'name' => 'Bot' ), $form['bot'] );
		$this->assertArrayNotHasKey( 'showIf', $form['steps'][0] );
	}

	/** @param list<array<string,mixed>> $steps
	 *  @param list<string>              $order */
	#[DataProvider( 'places' )]
	public function test_items_are_added_moved_and_removed( array $steps, array $order ): void {
		$form = Patch::apply( self::FORM, array( 'steps' => $steps ) );
		$this->assertSame( $order, array_column( $form['steps'], 'id' ) );
		$this->assertStringNotContainsString( 'after', (string) json_encode( $form ) );
	}

	/** @return array<string,array{list<array<string,mixed>>,list<string>}> */
	public static function places(): array {
		return array(
			'added at the end'    => array( array( array( 'id' => 'c' ) ), array( 'a', 'b', 'c' ) ),
			'added after another' => array( array( array( 'id' => 'c', 'after' => 'a' ) ), array( 'a', 'c', 'b' ) ),
			'added first'         => array( array( array( 'id' => 'c', 'after' => null ) ), array( 'c', 'a', 'b' ) ),
			'after a new one'     => array( array( array( 'id' => 'c', 'after' => 'a' ), array( 'id' => 'd', 'after' => 'c' ) ), array( 'a', 'c', 'd', 'b' ) ),
			'moved'               => array( array( array( 'id' => 'a', 'after' => 'b' ) ), array( 'b', 'a' ) ),
			'removed'             => array( array( array( 'id' => 'a', 'remove' => true ) ), array( 'b' ) ),
			'all removed'         => array( array( array( 'id' => 'a', 'remove' => true ), array( 'id' => 'b', 'remove' => true ) ), array() ),
		);
	}

	/** @param array<string,mixed> $changes */
	#[DataProvider( 'mistakes' )]
	public function test_mistakes_are_named( array $changes, string $message ): void {
		$this->expectExceptionMessage( $message );
		Patch::apply( self::FORM, $changes, 'schema' );
	}

	/** @return array<string,array{array<string,mixed>,string}> */
	public static function mistakes(): array {
		return array(
			'no id'           => array( array( 'steps' => array( array( 'id' => 'a' ), array( 'label' => 'B' ) ) ), 'schema.steps[1] needs its id' ),
			'not a list'      => array( array( 'steps' => array( 'a' => array( 'label' => 'B' ) ) ), 'schema.steps is a list' ),
			'nothing to take' => array( array( 'steps' => array( array( 'id' => 'x', 'remove' => true ) ) ), 'schema.steps has no "x" to remove. It has: a, b.' ),
			'unknown place'   => array( array( 'steps' => array( array( 'id' => 'a', 'after' => 'a' ) ) ), 'schema.steps[a].after' ),
			'inside an item'  => array( array( 'steps' => array( array( 'id' => 'b', 'options' => array( array( 'label' => 'B' ) ) ) ) ), 'schema.steps[b].options[0] needs its id' ),
		);
	}
}
