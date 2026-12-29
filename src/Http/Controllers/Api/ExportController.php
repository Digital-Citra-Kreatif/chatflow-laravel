<?php
namespace ChatFlow\Laravel\Http\Controllers\Api;

use ChatFlow\Laravel\Privacy\Export;
use Symfony\Component\HttpFoundation\Response;

final class ExportController extends Controller {
	public function __invoke( string $token ): Response {
		$file = ( new Export() )->open( $token );
		return $file instanceof Response ? $file : $this->respond( $file );
	}
}
