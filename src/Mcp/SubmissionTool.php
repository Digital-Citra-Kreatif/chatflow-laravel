<?php
namespace ChatFlow\Laravel\Mcp;

use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;

/** The inbox's filters, the same for listing and exporting. */
abstract class SubmissionTool extends Tool {
	private const FILTERS = array( 'formId', 'search', 'from', 'to', 'isRead', 'isStarred', 'device', 'utmSource', 'utmCampaign', 'fieldKey', 'operator', 'value' );

	/** @return array<string,mixed> */
	protected static function filters( Request $request ): array {
		$filters = array_filter( $request->all( self::FILTERS ), static fn( mixed $value ): bool => null !== $value && '' !== $value );
		$status  = $request->get( 'status' ) ?? 'completed';
		return 'all' === $status ? $filters : $filters + array( 'status' => $status );
	}

	/** @return array<string,mixed> */
	protected static function filterSchema( JsonSchema $schema ): array {
		return array(
			'formId'      => $schema->integer()->min( 1 ),
			'status'      => $schema->string()->enum( array( 'completed', 'partial', 'abandoned', 'spam', 'trash', 'all' ) )->description( 'completed by default; all is everything but the trash.' ),
			'search'      => $schema->string()->description( 'Text in any answer.' ),
			'from'        => $schema->string()->description( 'YYYY-MM-DD, in the site\'s time zone.' ),
			'to'          => $schema->string()->description( 'YYYY-MM-DD, that day included.' ),
			'isRead'      => $schema->boolean(),
			'isStarred'   => $schema->boolean(),
			'device'      => $schema->string()->description( 'desktop or mobile.' ),
			'utmSource'   => $schema->string(),
			'utmCampaign' => $schema->string(),
			'fieldKey'    => $schema->string()->description( 'Compare the answer to this question (its key), with operator and value.' ),
			'operator'    => $schema->string()->enum( array( 'eq', 'neq', 'contains', 'not_contains', 'starts_with', 'is_empty', 'is_not_empty', 'gt', 'gte', 'lt', 'lte' ) ),
			'value'       => $schema->string(),
		);
	}
}
