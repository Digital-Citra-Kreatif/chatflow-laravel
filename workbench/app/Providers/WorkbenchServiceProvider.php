<?php
namespace Workbench\App\Providers;

use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Templates\Templates;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use Sunrice\Admin\Actions\Permissions\SyncPermissions;
use Workbench\App\Models\User;

/** The host-app glue the browser tests need: a one-click login as a panel super admin. */
final class WorkbenchServiceProvider extends ServiceProvider {
	public function boot(): void {
		config( array( 'chatflow.uploads.enabled' => true ) );
		require_once __DIR__ . '/../spam-clock.php';

		// Test-only: Turnstile with made-up keys and a stand-in for Cloudflare that accepts "good-token".
		config( array( 'chatflow.defaults.spam.siteKey' => 'workbench-site-key', 'chatflow.defaults.spam.secretKey' => 'workbench-secret-key' ) );
		Http::fake( array( 'challenges.cloudflare.com/*' => static fn( $request ) => Http::response( array( 'success' => 'good-token' === $request['response'] ) ) ) );

		// Test-only: signs in a fixed super admin (every panel and ChatFlow permission) and
		// redirects. Named "login" so ChatFlow's standalone admin sends guests here.
		Route::middleware( 'web' )->get(
			'/workbench/login',
			static function () {
				$user = User::query()->where( 'email', 'admin@example.com' )->first();
				if ( ! $user ) {
					$user = ( new User() )->forceFill( array( 'name' => 'Admin', 'email' => 'admin@example.com', 'password' => Hash::make( 'a-strong-password-123' ) ) );
					$user->save();
				}
				app( SyncPermissions::class )->handle();
				$user->assignRole( SyncPermissions::superAdminRole() );
				auth()->login( $user );
				return redirect( (string) request()->query( 'to', '/admin/chatflow/forms' ) );
			}
		)->name( 'login' );

		// Test-only: publishes a new form from a template, without the time trap so the
		// browser tests can answer it through the public API straight away.
		Route::middleware( 'web' )->get(
			'/workbench/forms/{template}',
			static function ( string $template ) {
				$forms = new FormRepository();
				$form  = ( new Templates( $forms ) )->create( $template );
				abort_unless( $form instanceof Form, 404 );
				$settings                       = $form->settings();
				$settings['spam']['minSeconds'] = 0;
				// ?appearance={"theme":"dark",…} and ?spam={"rateLimit":1} adjust the published form.
				foreach ( array( 'appearance', 'spam', 'display', 'completion' ) as $group ) {
					$extra = json_decode( (string) request()->query( $group, '' ), true );
					if ( is_array( $extra ) ) {
						$settings[ $group ] = array_replace( $settings[ $group ] ?? array(), $extra );
					}
				}
				$form                           = $forms->saveDraft( $form->id(), $form->schema(), $settings, $form->draftRevision() );
				$form                           = $forms->publish( $form->id(), $form->draftRevision() );
				return response()->json( array( 'id' => $form->id(), 'version' => $form->version(), 'title' => $form->title(), 'slug' => $form->slug() ) );
			}
		)->where( 'template', '[a-z0-9-]+' );

		// Test-only: publishes a form from the schema and settings posted as JSON (?draft=1 only saves it).
		// With an "id" it publishes a new version of that form.
		Route::post(
			'/workbench/forms',
			static function () {
				$forms = new FormRepository();
				$settings = array_replace_recursive( array( 'spam' => array( 'minSeconds' => 0 ) ), request()->json( 'settings', array() ) );
				$id    = (int) request()->json( 'id', 0 );
				$form  = $id ? $forms->saveDraft( $id, request()->json( 'schema' ), $settings, $forms->getDraft( $id )->draftRevision() ) : $forms->create( (string) request()->json( 'title', 'Test form' ), request()->json( 'schema' ), $settings );
				$form  = $form instanceof Form && ! request()->boolean( 'draft' ) ? $forms->publish( $form->id(), $form->draftRevision() ) : $form;
				abort_unless( $form instanceof Form, 422, $form instanceof Form ? '' : (string) json_encode( $form->data() ) );
				return response()->json( array( 'id' => $form->id(), 'version' => $form->version(), 'title' => $form->title(), 'slug' => $form->slug() ) );
			}
		);

		// Test-only: a long page with a form embedded in it (?mode=inline|launcher|popup).
		Route::middleware( 'web' )->get(
			'/workbench/embed/{id}',
			static fn( int $id ) => \Illuminate\Support\Facades\Blade::render(
				'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Embed</title></head><body style="margin:0;font-family:sans-serif"><main><h1>Page with a form</h1><p style="height:40vh">Intro text.</p><x-chatflow::form :id="$id" :mode="$mode" /><p style="height:150vh">More content below the form.</p></main></body></html>',
				array( 'id' => $id, 'mode' => (string) request()->query( 'mode', 'inline' ) )
			)
		)->whereNumber( 'id' );

		// Test-only: a small site around one form (?form=ID): real pages under /workbench/site/…, whose links
		// change the page with pushState and leave the chat in place, like a site that swaps its content.
		Route::middleware( 'web' )->get(
			'/workbench/site/{path?}',
			static fn( string $path = '' ) => \Illuminate\Support\Facades\Blade::render(
				<<<'BLADE'
				<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Site</title>
				<style>.own{display:none}body:has(cff-chat[hidden]) .own{display:block}</style></head>
				<body style="margin:0;font-family:sans-serif"><nav>@foreach(['', 'pricing', 'blog', 'blog/first-post', 'contact'] as $page)<a href="/workbench/site{{ $page ? '/'.$page : '' }}?form={{ $form }}">{{ $page ?: 'home' }}</a> @endforeach</nav>
				<main><h1>{{ $path ?: 'home' }}</h1><p style="height:200vh">Page content.</p></main>
				<button type="button" data-cff-open="{{ $form }}">Chat with us</button> <button type="button" onclick="window.opened = ChatFlow.open({{ $form }})">Open by script</button><p class="own">The site's own button</p>
				<x-chatflow::form :id="$form" />
				<script>
				const show = () => document.querySelector('h1').textContent = location.pathname.replace('/workbench/site', '').slice(1) || 'home';
				document.querySelector('nav').addEventListener('click', (event) => { event.preventDefault(); history.pushState({}, '', event.target.href); show(); });
				window.addEventListener('popstate', show);
				</script></body></html>
				BLADE,
				array( 'path' => $path, 'form' => (int) request()->query( 'form' ) )
			)
		)->where( 'path', '.*' );
	}
}
