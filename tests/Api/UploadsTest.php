<?php
namespace ChatFlow\Laravel\Tests\Api;

use ChatFlow\Laravel\Submissions\Repository;
use ChatFlow\Laravel\Submissions\Uploads;
use ChatFlow\Laravel\Support\Database;
use ChatFlow\Laravel\Tests\TestCase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Illuminate\Testing\TestResponse;

final class UploadsTest extends TestCase {
	use VisitorApi { schema as baseSchema; }

	protected static function schema(): array {
		$schema = self::baseSchema();
		$schema['steps'] = array( $schema['steps'][0], array(
			'id' => 'file', 'key' => 'attachment', 'type' => 'file_upload', 'label' => 'Attachment', 'messages' => array( 'Attach a file?' ),
		) );
		return $schema;
	}

	protected function setUp(): void {
		parent::setUp();
		config()->set( 'chatflow.uploads.enabled', true );
	}

	protected function tearDown(): void {
		Database::query( 'uploads' )->update( array( 'expires_at' => Database::now() ) );
		Uploads::sweep();
		parent::tearDown();
	}

	private function upload( array $session, ?UploadedFile $file = null, string $field = 'file' ): TestResponse {
		return $this->post( self::API . 'sessions/' . $session['sessionId'] . '/uploads',
			array( 'fieldId' => $field, 'file' => $file ?? UploadedFile::fake()->image( 'private.png' ) ),
			array( 'X-CFF-Request-Token' => $session['requestToken'] ) );
	}

	public function test_session_isolation_retry_and_private_download(): void {
		$form = $this->form();
		$session = $this->start( $form )->json();
		$id = $this->upload( $session )->assertCreated()->assertDontSee( 'private.png' )->json( 'uploadId' );
		$answers = array( 'name' => 'Test', 'attachment' => $id );
		$this->start( $form, null, null, $answers )->assertUnprocessable();
		$this->submit( $this->start( $form )->json(), $answers )->assertUnprocessable();
		$this->assertSame( 0, Database::query( 'submissions' )->count() );
		$key = (string) Str::uuid();
		$this->submit( $session, $answers, array(), $key )->assertOk();
		$this->submit( $session, $answers, array(), $key )->assertOk();
		$this->upload( $session )->assertUnauthorized();
		$submission = Database::query( 'submissions' )->sole();
		$this->assertStringNotContainsString( $id, $submission->answers );
		$url = '/chatflow/admin/api/admin/uploads/' . $id;
		$this->getJson( $url )->assertUnauthorized();
		Gate::define( 'chatflow.view-submissions', static fn( $user ) => 2 === $user->id );
		$this->actingAs( $this->user( 1 ) )->getJson( $url )->assertForbidden();
		$this->actingAs( $this->user( 2 ) )->getJson( $url )->assertOk()->assertDownload( 'attachment.png' )->assertHeader( 'X-Content-Type-Options', 'nosniff' );
		$this->getJson( '/chatflow/admin/api/admin/submissions/' . $submission->id )->assertJsonPath( 'answers.attachment', $id );
		config()->set( 'chatflow.uploads.enabled', false );
		$this->getJson( $url )->assertNotFound();
		$this->assertTrue( ( new Repository() )->delete( $submission->id ) );
		$this->assertFileDoesNotExist( storage_path( 'chatflow-private/' . $id ) );
	}

	public function test_edit_remove_skip_spam_and_expiry(): void {
		$form = $this->form();
		$session = $this->start( $form )->json();
		$patch = function ( $id ) use ( &$session ) {
			$session = $this->mutate( 'PATCH', $session, array( 'version' => 1, 'revision' => $session['revision'], 'answers' => array( 'name' => 'Test', 'attachment' => $id ) ) )->assertOk()->json();
		};
		$first = $this->upload( $session )->assertCreated()->json( 'uploadId' );
		$patch( $first );
		$next = $this->upload( $session, UploadedFile::fake()->image( 'second.jpg' ) )->assertCreated()->json( 'uploadId' );
		$this->assertFileExists( storage_path( 'chatflow-private/' . $first ) );
		$patch( $next );
		$this->assertFileDoesNotExist( storage_path( 'chatflow-private/' . $first ) );
		$patch( null );
		$this->submit( $session, array( 'name' => 'Test', 'attachment' => null ) )->assertOk();
		$this->assertSame( 0, Database::query( 'uploads' )->count() );
		$session = $this->start( $form )->json();
		$id = $this->upload( $session )->json( 'uploadId' );
		$this->submit( $session, array( 'name' => 'Test', 'attachment' => $id ), array( 'honeypot' => 'bot' ) )->assertOk();
		$this->assertSame( 0, Database::query( 'uploads' )->count() );
		$this->upload( $this->start( $form )->json() )->assertCreated();
		Database::query( 'uploads' )->update( array( 'expires_at' => Database::now() ) );
		Uploads::sweep();
		$this->assertSame( 0, Database::query( 'uploads' )->count() );
	}

	public function test_pdf_restart_and_orphan_cleanup(): void {
		$session = $this->start( $this->form() )->json();
		$pdf = "%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n";
		$pages = strlen( $pdf );
		$pdf .= "2 0 obj\n<< /Type /Pages /Kids [] /Count 0 >>\nendobj\n";
		$offset = strlen( $pdf );
		$pdf .= sprintf( "xref\n0 3\n0000000000 65535 f \n0000000009 00000 n \n%010d 00000 n \ntrailer\n<< /Size 3 /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n", $pages, $offset );
		$id = $this->upload( $session, UploadedFile::fake()->createWithContent( 'test.pdf', $pdf ) )->assertCreated()->json( 'uploadId' );
		$this->mutate( 'DELETE', $session, array( 'version' => 1, 'revision' => 0 ) )->assertOk();
		$this->assertFileDoesNotExist( storage_path( 'chatflow-private/' . $id ) );
		$orphan = storage_path( 'chatflow-private/' . Str::uuid() );
		touch( $orphan, time() - 7200 );
		Uploads::sweep();
		$this->assertFileDoesNotExist( $orphan );
	}

	public function test_invalid_files_disabled_and_throttle(): void {
		$session = $this->start( $this->form() )->json();
		$this->upload( $session, null, 'step_name' )->assertUnprocessable();
		foreach ( array( UploadedFile::fake()->image( 'x.png' )->size( 5121 ), UploadedFile::fake()->createWithContent( 'x.pdf', "%PDF-1.7\ninvalid" ),
			UploadedFile::fake()->createWithContent( 'x.jpg', UploadedFile::fake()->image( 'x.png' )->get() ), UploadedFile::fake()->createWithContent( 'x.php', 'test' ) ) as $file ) {
			$this->upload( $session, $file )->assertUnprocessable();
		}
		config()->set( 'chatflow.uploads.enabled', false );
		for ( $i = 0; $i < 7; ++$i ) {
			$this->upload( $session )->assertUnprocessable();
		}
		$this->upload( $session )->assertStatus( 429 );
		$this->assertSame( 0, Database::query( 'uploads' )->count() );
	}
}
