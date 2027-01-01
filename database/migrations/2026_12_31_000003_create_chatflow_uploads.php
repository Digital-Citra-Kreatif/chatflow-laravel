<?php

use ChatFlow\Laravel\Support\Database;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
	public function up(): void {
		Schema::create( Database::table( 'uploads' ), static function ( Blueprint $table ): void {
			$table->uuid( 'uuid' )->primary();
			$table->uuid( 'session_uuid' )->index();
			$table->unsignedBigInteger( 'form_id' );
			$table->unsignedBigInteger( 'form_version' );
			$table->string( 'field_id' );
			$table->string( 'extension', 4 );
			$table->unsignedBigInteger( 'submission_id' )->nullable()->index();
			$table->dateTime( 'expires_at' )->nullable()->index();
		} );
	}

	public function down(): void {
		Schema::dropIfExists( Database::table( 'uploads' ) );
	}
};
