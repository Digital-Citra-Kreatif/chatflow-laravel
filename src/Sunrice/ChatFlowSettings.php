<?php
namespace ChatFlow\Laravel\Sunrice;

use ChatFlow\Laravel\Support\Settings as SiteSettings;
use Sunrice\Admin\Resources\Forms\Form;
use Sunrice\Admin\Resources\Forms\NumberInput;
use Sunrice\Admin\Resources\Forms\Secret;
use Sunrice\Admin\Resources\Forms\Section;
use Sunrice\Admin\Resources\Forms\Select;
use Sunrice\Admin\Resources\Forms\TextInput;
use Sunrice\Admin\Settings\Encrypted;
use Sunrice\Admin\Settings\Settings;

/**
 * Settings → ChatFlow: the site-wide defaults every form starts from (forms can override
 * most of them in the builder). Each field left empty follows config/chatflow.php, whose
 * value its placeholder shows, so installing the plugin changes nothing until an admin
 * saves a value here. Read through ChatFlow\Laravel\Support\Settings::get().
 */
final class ChatFlowSettings extends Settings {
	public ?string $defaultTheme = null;

	public ?string $privacyIp      = null;
	public ?string $storeMeta      = null;
	public ?string $storeUserAgent = null;
	public ?string $respectDnt     = null;
	public ?string $waitForConsent = null;

	public ?string $retentionEnabled = null;
	public ?int $retentionDays       = null;
	public ?int $partialDays         = null;

	public ?string $honeypotEnabled = null;
	public ?int $minSeconds         = null;
	public ?int $rateLimit          = null;
	public ?int $rateWindowSeconds  = null;
	public ?int $startLimit         = null;
	public ?string $turnstileSiteKey = null;
	#[Encrypted]
	public ?string $turnstileSecretKey = null;

	public ?string $fromName   = null;
	public ?string $fromEmail  = null;
	public ?string $replyTo    = null;
	public ?string $logoUrl    = null;
	public ?string $brandColor = null;
	public ?string $footerText = null;

	private const THEMES = array(
		'light' => 'Light',
		'dark'  => 'Dark',
		'auto'  => 'Follow the visitor’s device',
	);
	private const IP     = array(
		'full'       => 'Store in full',
		'anonymized' => 'Store anonymized',
		'none'       => 'Do not store',
	);
	private const ON_OFF = array(
		'on'  => 'Yes',
		'off' => 'No',
	);

	public static function key(): string {
		return 'chatflow';
	}

	public static function label(): string {
		return 'ChatFlow';
	}

	public static function description(): ?string {
		return 'Defaults for every form. A form can have its own for most of them, in the builder. An empty field uses the default it shows.';
	}

	public static function form( Form $form ): Form {
		$config = SiteSettings::fromConfig();
		return $form->schema(
			array(
				Section::make( 'Appearance' )->columns( 2 )->schema(
					array(
						Select::make( 'defaultTheme' )->label( 'Chat theme' )->options( self::THEMES )->placeholder( self::inherit( __( self::THEMES[ $config['defaultTheme'] ] ?? $config['defaultTheme'] ) ) ),
					)
				),
				Section::make( 'Privacy' )->columns( 2 )->schema(
					array(
						Select::make( 'privacyIp' )->label( 'IP addresses' )->options( self::IP )->placeholder( self::inherit( __( self::IP[ $config['privacy']['ip'] ] ?? $config['privacy']['ip'] ) ) ),
						self::onOff( 'storeMeta', __( 'Store tracking details' ), $config['privacy']['storeMeta'] )
							->help( __( 'Page, referrer, landing page, UTM, ad click IDs and the query string. Values that look like a password, code or token are left out.' ) ),
						self::onOff( 'storeUserAgent', 'Store browser and device', $config['privacy']['storeUserAgent'] ),
						self::onOff( 'respectDnt', 'Respect Do Not Track', $config['privacy']['respectDnt'] ),
						self::onOff( 'waitForConsent', __( 'Wait for the visitor’s consent' ), $config['privacy']['waitForConsent'] )
							->help( __( 'Tracking details, IP address and device are stored only after your cookie banner reports the visitor’s consent. The developer docs show how to connect it (Privacy).' ) ),
					)
				),
				Section::make( 'Retention' )->description( 'Submissions older than this are deleted automatically, every hour.' )->columns( 2 )->schema(
					array(
						self::onOff( 'retentionEnabled', 'Delete old submissions automatically', $config['retention']['enabled'] ),
						NumberInput::make( 'retentionDays' )->label( 'Keep submissions for (days)' )->integer()->min( 1 )->max( 36500 )
							->placeholder( self::inherit( $config['retention']['days'] ) ),
						NumberInput::make( 'partialDays' )->label( 'Keep partial and abandoned ones for (days)' )->integer()->min( 1 )->max( 36500 )
							->placeholder( self::inherit( $config['retention']['partialDays'] ?? __( 'as long as the others' ) ) ),
					)
				),
				Section::make( 'Spam protection' )->columns( 2 )->schema(
					array(
						self::onOff( 'honeypotEnabled', 'Hidden honeypot field', $config['spam']['honeypotEnabled'] ),
						NumberInput::make( 'minSeconds' )->label( 'Minimum seconds to answer' )->integer()->min( 0 )->max( 3600 )
							->placeholder( self::inherit( $config['spam']['minSeconds'] ) ),
						NumberInput::make( 'rateLimit' )->label( 'Submissions per visitor IP per window' )->integer()->min( 1 )->max( 10000 )
							->placeholder( self::inherit( $config['spam']['rateLimit'] ) ),
						NumberInput::make( 'rateWindowSeconds' )->label( 'Rate window (seconds)' )->integer()->min( 1 )->max( 86400 )
							->placeholder( self::inherit( $config['spam']['rateWindowSeconds'] ) ),
						NumberInput::make( 'startLimit' )->label( 'New chats per form and IP address per 10 minutes' )->integer()->min( 1 )->max( 100000 )
							->placeholder( self::inherit( $config['spam']['startLimit'] ) )
							->help( 'Many visitors can share one address (mobile networks, offices): keep this well above one person’s use.' ),
						TextInput::make( 'turnstileSiteKey' )->label( __( 'Cloudflare Turnstile site key' ) )->maxLength( 200 )->placeholder( self::inherit( $config['spam']['siteKey'] ) )
							->help( __( 'From the Turnstile page in your Cloudflare dashboard. Then turn Turnstile on for a form under Settings → Spam protection.' ) ),
						Secret::make( 'turnstileSecretKey' )->label( __( 'Cloudflare Turnstile secret key' ) )->maxLength( 200 )
							->help( __( 'Stored encrypted and never shown again. Leave empty to keep the current key.' ) ),
					)
				),
				Section::make( 'Emails' )->description( 'Sender and look of notification emails and autoresponders.' )->columns( 2 )->schema(
					array(
						TextInput::make( 'fromName' )->label( 'From name' )->maxLength( 100 )->placeholder( self::inherit( $config['email']['fromName'] ) ),
						TextInput::make( 'fromEmail' )->label( 'From address' )->email()->maxLength( 190 )->placeholder( self::inherit( $config['email']['fromEmail'] ) ),
						TextInput::make( 'replyTo' )->label( 'Reply-to address' )->email()->maxLength( 190 )->placeholder( self::inherit( $config['email']['replyTo'] ) ),
						TextInput::make( 'logoUrl' )->label( 'Logo URL' )->url()->maxLength( 2000 )->placeholder( self::inherit( $config['email']['logoUrl'] ) ),
						TextInput::make( 'brandColor' )->label( 'Brand colour' )->color()->placeholder( (string) $config['email']['brandColor'] ),
						TextInput::make( 'footerText' )->label( 'Footer text' )->maxLength( 300 )->placeholder( self::inherit( $config['email']['footerText'] ) ),
					)
				),
			)
		);
	}

	/**
	 * The saved values in ChatFlow's site settings shape; unset ones are null.
	 *
	 * @return array<string,mixed>
	 */
	public function overrides(): array {
		return array(
			'defaultTheme' => $this->defaultTheme,
			'privacy'      => array(
				'ip'             => $this->privacyIp,
				'storeMeta'      => self::bool( $this->storeMeta ),
				'storeUserAgent' => self::bool( $this->storeUserAgent ),
				'respectDnt'     => self::bool( $this->respectDnt ),
				'waitForConsent' => self::bool( $this->waitForConsent ),
			),
			'retention'    => array(
				'enabled'     => self::bool( $this->retentionEnabled ),
				'days'        => $this->retentionDays,
				'partialDays' => $this->partialDays,
			),
			'spam'         => array(
				'honeypotEnabled'   => self::bool( $this->honeypotEnabled ),
				'minSeconds'        => $this->minSeconds,
				'rateLimit'         => $this->rateLimit,
				'rateWindowSeconds' => $this->rateWindowSeconds,
				'startLimit'        => $this->startLimit,
				'siteKey'           => self::text( $this->turnstileSiteKey ),
				'secretKey'         => self::text( $this->turnstileSecretKey ),
			),
			'email'        => array(
				'fromName'   => self::text( $this->fromName ),
				'fromEmail'  => self::text( $this->fromEmail ),
				'replyTo'    => self::text( $this->replyTo ),
				'logoUrl'    => self::text( $this->logoUrl ),
				'brandColor' => self::text( $this->brandColor ),
				'footerText' => self::text( $this->footerText ),
			),
		);
	}

	private static function onOff( string $name, string $label, mixed $inherited ): Select {
		return Select::make( $name )->label( $label )->options( self::ON_OFF )->placeholder( self::inherit( (bool) $inherited ) );
	}

	private static function inherit( mixed $value ): string {
		$value = is_bool( $value ) ? ( $value ? __( 'Yes' ) : __( 'No' ) ) : (string) ( $value ?? '' );
		return '' === $value ? __( 'Default: empty' ) : sprintf( __( 'Default: %s' ), $value );
	}

	private static function bool( ?string $value ): ?bool {
		return null === $value ? null : 'on' === $value;
	}

	private static function text( ?string $value ): ?string {
		return null === $value || '' === trim( $value ) ? null : trim( $value );
	}
}
