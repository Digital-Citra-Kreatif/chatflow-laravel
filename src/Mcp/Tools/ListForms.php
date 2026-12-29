<?php
namespace ChatFlow\Laravel\Mcp\Tools;

use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Forms\Statistics;
use ChatFlow\Laravel\Mcp\Tool;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tools\Annotations\IsReadOnly;

#[IsReadOnly]
#[Description( 'List the ChatFlow forms, last changed first, with their status, live version and submission counts. 50 per page.' )]
final class ListForms extends Tool {
	protected const ABILITY = 'chatflow.forms.view';
	protected const DOES    = 'view forms';

	protected string $name = 'chatflow_list_forms';

	protected function run( Request $request ): Response {
		$page   = max( 1, (int) $request->get( 'page', 1 ) );
		$result = ( new FormRepository() )->paginate(
			array(
				'page'    => $page,
				'perPage' => 50,
				'search'  => mb_substr( (string) $request->get( 'search', '' ), 0, 200 ),
				'status'  => (string) $request->get( 'status', '' ),
			)
		);
		return $this->json(
			array(
				'total' => $result['total'],
				'page'  => $page,
				'pages' => max( 1, (int) ceil( $result['total'] / 50 ) ),
				'forms' => array_map(
					static fn( Form $form ): array => array(
						'id'      => $form->id(),
						'title'   => $form->title(),
						'status'  => $form->status(),
						'version' => $form->version(),
						'slug'    => $form->slug(),
					) + Statistics::get( $form->id() ),
					$result['items']
				),
			)
		);
	}

	public function schema( JsonSchema $schema ): array {
		return array(
			'search' => $schema->string()->description( 'Part of the title.' ),
			'status' => $schema->string()->enum( array( 'draft', 'publish', 'trash' ) )->description( 'publish is live. Without it: drafts and live forms.' ),
			'page'   => $schema->integer()->min( 1 ),
		);
	}
}
