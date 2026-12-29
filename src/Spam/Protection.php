<?php
namespace ChatFlow\Laravel\Spam;

use ChatFlow\Laravel\Forms\Form;
use ChatFlow\Laravel\Support\Settings;

final class Protection {
	/**
	 * The honeypot and the time trap. Turnstile is checked before (SessionService::mutate); Akismet is
	 * not available in this version.
	 *
	 * @param array<string,mixed> $body
	 * @return list<string> */
	public function reasons( Form $form, array $body, int $started ): array {
		$settings = array_merge( Settings::get()['spam'], $form->settings()['spam'] ?? array() );
		$reasons  = array();
		if ( ( $settings['honeypotEnabled'] ?? true ) && '' !== ( $body['honeypot'] ?? '' ) ) {
			$reasons[] = 'honeypot';
		}
		if ( time() - $started < ( $settings['minSeconds'] ?? 3 ) ) {
			$reasons[] = 'time_trap';
		}
		return $reasons;
	}
}
