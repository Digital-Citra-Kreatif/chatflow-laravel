<?php
namespace ChatFlow\Laravel\Tests;

use ChatFlow\Laravel\ChatFlowServiceProvider;
use ChatFlow\Laravel\Support\Hooks;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Orchestra\Testbench\TestCase as Orchestra;

use function Orchestra\Testbench\default_migration_path;
use function Orchestra\Testbench\load_migration_paths;

abstract class TestCase extends Orchestra {
	use RefreshDatabase;

	protected function getPackageProviders( $app ): array {
		return array( ChatFlowServiceProvider::class );
	}

	protected function defineEnvironment( $app ): void {
		$app['config']->set( 'app.key', 'base64:' . base64_encode( str_repeat( 'k', 32 ) ) );
		$app['config']->set( 'app.url', 'http://localhost' );
		// SQLite in memory, or the server the DB_* variables describe (see README, Testing).
		$app['config']->set( 'database.default', getenv( 'CHATFLOW_TEST_CONNECTION' ) ?: 'testing' );
		// Every class has the same tables (users included): a database server is migrated once per run.
		load_migration_paths( $app, default_migration_path() );
		$app['config']->set( 'mail.default', 'array' );
		$app['config']->set( 'queue.default', 'sync' );
	}

	protected function tearDown(): void {
		Hooks::reset();
		\ChatFlow\Laravel\Support\Settings::resolveUsing( null );
		parent::tearDown();
	}
}
