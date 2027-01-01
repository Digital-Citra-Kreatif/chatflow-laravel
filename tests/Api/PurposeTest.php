<?php
namespace ChatFlow\Laravel\Tests\Api;

use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Forms\Purpose;
use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Support\Error;
use ChatFlow\Laravel\Tests\TestCase;

final class PurposeTest extends TestCase {
	use VisitorApi;

	private function menu( int $quote, int $support ): array {
		return array(
			'purpose' => array(
				'question' => 'How can we help?',
				'choices'  => array(
					array( 'label' => 'Quote', 'formId' => $quote ),
					array( 'label' => 'Help', 'formId' => $support ),
				),
			),
		);
	}

	public function test_only_current_published_choices_resolve_and_the_opener_cannot_start(): void {
		$forms   = new FormRepository();
		$quote   = $this->form( array(), 'Quote' );
		$support = $this->form( array(), 'Help' );
		$other   = $this->form();
		$menu    = $this->form( $this->menu( $quote->id(), $support->id() ) );
		$path    = self::API . 'forms/' . $menu->id();
		$this->getJson( $path )->assertOk()->assertJsonPath( 'form.purpose.choices', array( 'Quote', 'Help' ) );
		$this->postJson( $path . '/start-token', array( 'version' => 1 ) )->assertNotFound();
		foreach ( array( '0', '1' ) as $index ) {
			$this->getJson( $path . '/purpose/' . $index . '?version=1&formId=' . $other->id() )
				->assertOk()->assertJsonPath( 'form.id', '0' === $index ? $quote->id() : $support->id() )->assertJsonMissingPath( 'form.settings' );
		}
		foreach ( array( '0', '2?version=1', '0?version=2', '01?version=1' ) as $invalid ) {
			$this->getJson( $path . '/purpose/' . $invalid )->assertNotFound();
		}
		$this->assertSame( array( array( 'id' => $support->id(), 'title' => 'Help' ), array( 'id' => $quote->id(), 'title' => 'Quote' ) ), Purpose::options( $other->id() ) );
		$forms->trash( $quote->id() );
		$this->getJson( $path . '/purpose/0?version=1' )->assertNotFound();
		$this->getJson( $path . '/purpose/1?version=1' )->assertOk();
		$this->assertSame( 0, Database::query( 'sessions' )->count() );
		$this->assertSame( 0, Database::query( 'submissions' )->count() );
	}

	public function test_destination_receives_its_own_runtime_language_and_wording(): void {
		app()->setLocale( 'en' );
		app( 'translator' )->addLines( array( 'runtime.continue' => 'Continuer' ), 'fr', 'chatflow' );
		$quote = $this->form( array( 'language' => 'fr', 'phrases' => array( 'continue' => 'Suivant' ) ) );
		$help  = $this->form();
		$menu  = $this->form( $this->menu( $quote->id(), $help->id() ) + array( 'language' => 'id' ) );
		$path  = self::API . 'forms/' . $menu->id() . '/purpose/';
		$this->getJson( $path . '0?version=1' )->assertOk()
			->assertJsonPath( 'runtime.locale', 'fr' )
			->assertJsonPath( 'runtime.phrases.continue', 'Continuer' )
			->assertJsonPath( 'form.phrases.continue', 'Suivant' );
		$this->getJson( $path . '1?version=1' )->assertOk()->assertJsonPath( 'runtime.locale', 'en' );
	}

	public function test_incomplete_self_draft_duplicate_and_nested_routes_cannot_publish(): void {
		$forms = new FormRepository();
		$a     = $this->form()->id();
		$b     = $this->form()->id();
		$menu  = $this->form( $this->menu( $a, $b ) );
		$draft = $forms->create( 'Draft', self::schema() );
		$from  = $forms->create( 'Opener', self::schema() );
		foreach ( array( 0, $a, $draft->id(), $from->id(), $menu->id(), 999999 ) as $target ) {
			$from = $forms->saveDraft( $from->id(), self::schema(), $this->menu( $a, $target ), $from->draftRevision() );
			$this->assertInstanceOf( Error::class, $forms->publish( $from->id(), $from->draftRevision() ) );
		}
		$invalid = $this->menu( $a, $b );
		$invalid['purpose']['choices'][0]['formId'] = 'https://example.org';
		$this->assertInstanceOf( Error::class, $forms->create( 'Invalid', self::schema(), $invalid ) );
	}
}
