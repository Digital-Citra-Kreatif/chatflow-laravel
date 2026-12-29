<?php
namespace ChatFlow\Laravel\Spam;

use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Support\Settings;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Ramsey\Uuid\Uuid;

/** Cloudflare Turnstile: the widget runs in the visitor's browser, its token is checked here on submit. */
final class Turnstile {
	private const VERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

	/** Whether the site has both keys. */
	public static function ready(): bool {
		$spam = Settings::get()['spam'];
		return '' !== (string) $spam['siteKey'] && '' !== (string) $spam['secretKey'];
	}

	/** Whether this form asks for it. Without keys no visitor could pass, so the form then goes without. */
	public static function active( Form $form ): bool {
		return 'turnstile' === ( $form->settings()['spam']['captcha'] ?? Settings::get()['spam']['captcha'] ) && self::ready();
	}

	/**
	 * Asks Cloudflare whether the token is good. A service that cannot be reached counts as a no: the
	 * visitor can try again.
	 *
	 * @param string $request Names the submit request, its session included: a retry of the same request
	 *                        gets the same verdict, while a used token is refused everywhere else.
	 */
	public static function verify( mixed $token, string $request ): bool {
		if ( ! is_string( $token ) || '' === $token || strlen( $token ) > 2048 ) {
			return false;
		}
		try {
			$result = Http::asForm()->connectTimeout( 3 )->timeout( 8 )->post(
				self::VERIFY,
				array(
					'secret'          => (string) Settings::get()['spam']['secretKey'],
					'response'        => $token,
					'idempotency_key' => Uuid::uuid5( Uuid::NAMESPACE_URL, $request )->toString(),
				)
			)->json();
		} catch ( \Throwable $e ) {
			Log::warning( 'ChatFlow could not reach Cloudflare Turnstile.', array( 'error' => $e->getMessage() ) );
			return false;
		}
		$errors = array_filter( (array) ( $result['error-codes'] ?? array() ), 'is_string' );
		if ( ! is_array( $result ) || array_intersect( $errors, array( 'missing-input-secret', 'invalid-input-secret', 'bad-request', 'internal-error' ) ) ) {
			Log::warning( 'Cloudflare Turnstile refused the check. Is the secret key right?', array( 'codes' => array_values( $errors ) ) );
			return false;
		}
		// Cloudflare's test keys leave out the action.
		return true === ( $result['success'] ?? false ) && 'cff_submit' === ( $result['action'] ?? 'cff_submit' );
	}
}
