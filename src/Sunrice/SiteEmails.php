<?php
namespace ChatFlow\Laravel\Sunrice;

use Carbon\CarbonImmutable;
use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Frontend\Phrases;
use ChatFlow\Laravel\Integrations\Payload;
use ChatFlow\Laravel\Logic\Interpolator;
use ChatFlow\Laravel\Notifications\Mailer;
use ChatFlow\Laravel\Notifications\Renderer;
use ChatFlow\Laravel\Submissions\Repository;
use ChatFlow\Laravel\Submissions\Submission;
use ChatFlow\Laravel\Support\Database;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Str;
use Sunrice\Admin\Actions\Permissions\SyncPermissions;
use Sunrice\Admin\Panel;
use Sunrice\Notifications\Definition;
use Sunrice\Notifications\Engine;
use Sunrice\Notifications\Letter;
use Sunrice\Notifications\Registry;
use Sunrice\Notifications\Renderer as Template;
use Sunrice\Notifications\Store;

/**
 * A new submission as an event of sunrice/notifications (optional), for site-wide rules beside
 * each form's own emails. There is no built-in rule, so nothing is sent until someone makes one.
 *
 * The outbox stores the hand-over with the submission and tries it again when it fails. The
 * package then keeps one delivery per submission, rule and address, however often it happens.
 */
final class SiteEmails {
	public const EVENT = 'chatflow.submission';

	/** A submission's page in the panel. */
	private const PAGE = 'sunrice.admin.chatflow.submissions.show';
	/** The package takes texts up to 10,000 bytes. */
	private const MAX_BYTES = 9900;
	/** Field keys, and labels written like one, that ask for the visitor's own name, not a company's. */
	private const OWN_NAME = '/^(?:(?:.+_)?(?:your|full|first)_name|name|nama|(?:.+_)?nama_(?:anda|kamu|lengkap|depan|panggilan))$/D';
	/** Stands for a line break: the package's templates have none for a tag's value. */
	private const LINE = "\u{2028}";

	private function __construct( private Submission $submission, private Form $form ) {}

	public static function register( Registry $registry ): void {
		$registry->register(
			new Definition(
				...self::labels(),
				key: self::EVENT,
				// The editor starts a condition with the first one: the ID stays when a form is renamed.
				types: array(
					'form_id'           => 'number',
					'form'              => 'text',
					'submission_number' => 'number',
					'date'              => 'text',
					'name'              => 'text',
					'email'             => 'text',
					'phone'             => 'text',
					'answers'           => 'text',
					'page'              => 'text',
					'source'            => 'text',
					'panel_address'     => 'text',
				),
				sample: array(
					'form_id'           => 1,
					'form'              => 'Contact',
					'submission_number' => 128,
					'date'              => '29 December 2026 14:05 UTC',
					'name'              => 'Ayu',
					'email'             => 'ayu@example.org',
					'phone'             => '+6281234567890',
					'answers'           => "• Name: Ayu\n• Email: ayu@example.org\n• Message: Hello",
					'page'              => 'https://example.org/contact',
					'source'            => 'google / cpc / spring',
					'panel_address'     => 'https://example.org/admin/chatflow/submissions/128',
				),
				values: static fn( self $source ): array => self::values( $source->submission, $source->form ),
				identity: static fn( self $source ): string => $source->submission->uuid(),
				recipients: array( 'submission_viewers' => static fn(): array => self::viewers() ),
				messages: array(
					'en' => array(
						'subject'   => 'New submission: {form}',
						'preheader' => 'No. {submission_number}, {date}',
						'heading'   => 'New submission: {form}',
						'body'      => '<p>{answers}</p><p>No. {submission_number}, {date}</p><p>Open it in the panel: {panel_address}</p>',
					),
					'id' => array(
						'subject'   => 'Kiriman baru: {form}',
						'preheader' => 'No. {submission_number}, {date}',
						'heading'   => 'Kiriman baru: {form}',
						'body'      => '<p>{answers}</p><p>No. {submission_number}, {date}</p><p>Buka di panel: {panel_address}</p>',
					),
				),
				locale: static fn( self $source ): string => self::locale( $source->form ),
				deliver: self::deliver( ... ),
				prepare: self::prepare( ... ),
			)
		);
	}

	/**
	 * The words of the editor, in the panel's language. Before 0.1.2 the package only takes a name.
	 *
	 * @return array<string,mixed>
	 */
	private static function labels(): array {
		if ( ! property_exists( Definition::class, 'choices' ) ) {
			return array( 'label' => 'ChatFlow · New chat submission' );
		}
		return array(
			'label'           => static fn(): string => __( 'ChatFlow · New chat submission' ),
			'fieldLabels'     => array(
				'form_id'           => static fn(): string => __( 'Form' ),
				'form'              => static fn(): string => __( 'Form name' ),
				'submission_number' => static fn(): string => __( 'Submission number' ),
				'date'              => static fn(): string => __( 'Date and time' ),
				'name'              => static fn(): string => __( 'Visitor’s name' ),
				'email'             => static fn(): string => __( 'Visitor’s email' ),
				'phone'             => static fn(): string => __( 'Visitor’s phone' ),
				'answers'           => static fn(): string => __( 'All answers' ),
				'page'              => static fn(): string => __( 'Page with the chat' ),
				'source'            => static fn(): string => __( 'Where the visitor came from' ),
				'panel_address'     => static fn(): string => __( 'Address of the submission in the panel' ),
			),
			'recipientLabels' => array( 'submission_viewers' => static fn(): string => __( 'Staff who can see chat submissions' ) ),
			'choices'         => array( 'form_id' => self::forms( ... ) ),
			'overlapLabel'    => static fn(): string => __( 'Every active rule that matches is sent.' ),
		);
	}

	/**
	 * Names by ID, with the ID behind a name that several forms have. A form in the trash or deleted is
	 * there only while a rule names it, so the rule says which form it was about.
	 *
	 * @return array<int,string>
	 */
	private static function forms(): array {
		$used  = self::formsInRules();
		$rows  = Database::query( 'forms' )->where( 'status', '<>', 'trash' )->orWhereIn( 'id', $used )->orderBy( 'title' )->orderBy( 'id' )->get( array( 'id', 'title', 'status' ) );
		$names = $rows->mapWithKeys( static fn( object $row ): array => array( (int) $row->id => '' === trim( $row->title ) ? __( 'Untitled form' ) : $row->title ) )->all();
		$count = array_count_values( $names );
		foreach ( $rows as $row ) {
			$name = $names[ $row->id ];
			$name = $count[ $name ] > 1 ? "{$name} ({$row->id})" : $name;
			$list[ (int) $row->id ] = 'trash' === $row->status ? sprintf( __( '%s (in the trash)' ), $name ) : $name;
		}
		foreach ( array_diff( $used, array_keys( $names ) ) as $id ) {
			$list[ $id ] = sprintf( __( 'Deleted form (%d)' ), $id );
		}
		return $list ?? array();
	}

	/** @return list<int> */
	private static function formsInRules(): array {
		$ids = array();
		foreach ( app( Store::class )->rules() as $rule ) {
			foreach ( self::EVENT === $rule['event'] ? $rule['conditions'] ?? array() : array() as $condition ) {
				if ( 'form_id' === $condition['field'] ) {
					$ids[] = (int) $condition['value'];
				}
			}
		}
		return array_values( array_unique( $ids ) );
	}

	/** Hands a completed submission to the site's rules. */
	public static function dispatch( Submission $submission, Form $form ): void {
		app( Engine::class )->dispatch( self::EVENT, new self( $submission, $form ) );
	}

	/**
	 * Keeps no answers with the delivery: they are read when it is sent.
	 *
	 * @param array<string,mixed> $rule
	 * @param array<string,mixed> $values
	 * @param list<string>        $addresses
	 */
	private static function deliver( self $source, string $id, array $rule, array $values, string $locale, array $addresses ): void {
		foreach ( $addresses as $address ) {
			app( Engine::class )->enqueue(
				self::EVENT,
				$source->submission->uuid(),
				$id,
				$address,
				array(
					'submission' => $source->submission->id(),
					'messages'   => $rule['messages'],
					'locale'     => $locale,
				)
			);
		}
	}

	/**
	 * The email of one delivery, or null when the submission is gone, in the trash or spam by now.
	 *
	 * @param array<string,mixed> $payload
	 */
	private static function prepare( array $payload, string $address ): ?\Closure {
		$submission = ( new Repository() )->get( $payload['submission'] );
		$form       = 'completed' === $submission?->status() ? ( new FormRepository() )->getVersion( $submission->formId(), $submission->formVersion() ) : null;
		if ( ! $form ) {
			return null;
		}
		$values             = self::values( $submission, $form );
		$values['answers']  = str_replace( "\n", self::LINE, $values['answers'] );
		[ $subject, $body ] = app( Template::class )->render( array( 'messages' => $payload['messages'] ), $values, $payload['locale'] );
		$letter             = new Letter( str_replace( self::LINE, ' ', $subject ), str_replace( self::LINE, "<br>\n", $body ) );
		return static function () use ( $address, $letter ): void {
			if ( null === Mail::to( $address )->send( $letter ) && ! Mail::isFake() ) {
				throw new \RuntimeException( 'The mailer did not send the email.' );
			}
		};
	}

	/** @return array<string,int|string> */
	private static function values( Submission $submission, Form $form ): array {
		$payload = Payload::build( $submission, $form, 'submission.completed' );
		$contact = array(
			'name'  => '',
			'email' => '',
			'phone' => '',
		);
		$answers = array();
		foreach ( Renderer::fields( $payload, $form, false ) as $field ) {
			$value     = str_replace( array( "\r\n", "\r" ), "\n", Interpolator::readable( $field['value'] ) );
			$answers[] = '• ' . $field['label'] . ': ' . $value;
			$own_name  = 'short_text' === $field['type'] && preg_grep( self::OWN_NAME, array( $field['key'], Str::slug( $field['label'], '_' ) ) );
			$kind      = $own_name ? 'name' : $field['type'];
			if ( '' === ( $contact[ $kind ] ?? null ) ) {
				$contact[ $kind ] = self::short( $value );
			}
		}
		$date = CarbonImmutable::parse( $submission->createdAt() )->timezone( config( 'app.timezone', 'UTC' ) );
		return array(
			'form_id'           => $form->id(),
			'form'              => self::short( $form->title() ),
			'submission_number' => $submission->id(),
			'date'              => $date->locale( self::locale( $form ) )->isoFormat( 'D MMMM YYYY HH:mm' ) . ' ' . $date->format( 'T' ),
			'answers'           => self::shorten( implode( "\n", $answers ), self::MAX_BYTES ),
			'page'              => self::shorten( $payload['meta']['page_url'] ?? '', self::MAX_BYTES ),
			'source'            => self::short( self::source( $payload['meta'] ) ),
			'panel_address'     => Route::has( self::PAGE ) ? route( self::PAGE, array( 'id' => $submission->id() ) ) : Renderer::adminLink( $submission->id() ),
		) + $contact;
	}

	/** The campaign, else the site the visitor came from. @param array<string,mixed> $meta */
	private static function source( array $meta ): string {
		$utm      = $meta['utm'] ?? array();
		$campaign = array_filter( array( $utm['source'] ?? '', $utm['medium'] ?? '', $utm['campaign'] ?? '' ), 'strlen' );
		$referrer = (string) parse_url( $meta['referrer'] ?? '', PHP_URL_HOST );
		return $campaign ? implode( ' / ', $campaign ) : ( parse_url( $meta['page_url'] ?? '', PHP_URL_HOST ) === $referrer ? '' : $referrer );
	}

	/**
	 * Addresses of the panel's users who may see submissions, super admins included.
	 *
	 * @return list<string>
	 */
	private static function viewers(): array {
		if ( ! app()->bound( Panel::class ) ) {
			return array();
		}
		$may   = static fn( $permission ) => $permission->where( 'name', 'chatflow.view-submissions' );
		$users = app( Panel::class )->getUserModel()::query()->where(
			static fn( $user ) => $user->whereHas( 'permissions', $may )->orWhereHas(
				'roles',
				static fn( $role ) => $role->where( 'name', SyncPermissions::superAdminRole() )->orWhereHas( 'permissions', $may )
			)
		);
		return $users->limit( 100 )->pluck( 'email' )->filter( static fn( $email ): bool => is_string( $email ) && Mailer::isEmail( $email ) )->values()->all();
	}

	private static function locale( Form $form ): string {
		$locale = Phrases::locale( array( 'form' => $form->settings() ) );
		return preg_match( '/^id(?:[-_]|$)/i', $locale ) ? 'id' : $locale;
	}

	/** One line, also fit for a subject. */
	private static function short( string $text ): string {
		return self::shorten( trim( preg_replace( '/\s+/u', ' ', $text ) ?? '' ), 300 );
	}

	private static function shorten( string $text, int $bytes ): string {
		return strlen( $text ) > $bytes ? mb_strcut( $text, 0, $bytes ) . '…' : $text;
	}
}
