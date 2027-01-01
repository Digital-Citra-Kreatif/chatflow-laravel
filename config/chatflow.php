<?php

return [
	'uploads' => [ 'enabled' => env( 'CHATFLOW_UPLOADS_ENABLED', false ) ],

	/*
	| Database table prefix for every ChatFlow table.
	*/
	'table_prefix' => env( 'CHATFLOW_TABLE_PREFIX', 'cff_' ),

	/*
	| Public visitor API used by the chat runtime. Stateless: no session,
	| no CSRF. The runtime only talks to the same origin.
	*/
	'api' => [
		'prefix'     => 'chatflow/api/v1',
		'middleware' => [],
	],

	/*
	| Admin screens and the admin JSON API. They need an authenticated user
	| (session + CSRF), plus the ChatFlow gates below. Apps that use the
	| Sunrice admin panel plugin can turn the standalone admin off.
	*/
	'admin' => [
		'enabled'    => env( 'CHATFLOW_ADMIN_ENABLED', true ),
		'prefix'     => 'chatflow/admin',
		// "chatflow.admin.auth" sends guests to login_url, else the app's "login" route, else
		// the Sunrice panel's sign-in (Laravel's "auth" needs a route named "login").
		'middleware' => [ 'web', 'chatflow.admin.auth' ],
		'login_url'  => env( 'CHATFLOW_LOGIN_URL' ),
	],

	/*
	| Full-page forms are served at /{fullpage_base}/{slug}.
	| Set to null to disable the route.
	*/
	'fullpage_base' => 'chat',

	/*
	| Layout used by the full-page form view. Null uses the package's minimal layout.
	*/
	'fullpage_layout' => null,

	/*
	| Secret used to sign visitor tokens and encrypt idempotency receipts.
	| Defaults to the application key.
	*/
	'secret' => env( 'CHATFLOW_SECRET' ),

	/*
	| Queue used for email deliveries. Null uses the default connection/queue.
	*/
	'queue' => [
		'connection' => env( 'CHATFLOW_QUEUE_CONNECTION' ),
		'name'       => env( 'CHATFLOW_QUEUE' ),
	],

	/*
	| Site-wide defaults. Per-form settings override these where the form
	| settings allow it (same rules as the WordPress plugin).
	*/
	'defaults' => [
		'defaultTheme' => 'light',
		'privacy'      => [
			'ip'             => 'anonymized', // full | anonymized | none
			'storeUserAgent' => false,
			// Page, referrer, landing page, UTM, ad click IDs and query string. Forms can override it.
			'storeMeta'      => true,
			'respectDnt'     => true,
			// Store visitor details only once your site reports consent (docs/privacy.md).
			'waitForConsent' => false,
		],
		// Automatic deletion by chatflow:sweep. Forms can override these in their
		// privacy settings. partialDays (int|null) deletes partial and abandoned
		// submissions sooner than completed ones.
		'retention'    => [
			'enabled'     => false,
			'days'        => 360,
			'partialDays' => null,
		],
		'spam'         => [
			'honeypotEnabled'   => true,
			'minSeconds'        => 2,
			'rateLimit'         => 10,
			'rateWindowSeconds' => 600,
			// New chats per form and IP address per 10 minutes. Many visitors can share one
			// address (mobile carriers, offices), so keep this well above one person's use.
			'startLimit'        => 300,
			// Cloudflare Turnstile: 'turnstile' asks for it on every form that does not decide for itself.
			'captcha'           => 'none',
			'siteKey'           => env( 'CHATFLOW_TURNSTILE_SITE_KEY', '' ),
			'secretKey'         => env( 'CHATFLOW_TURNSTILE_SECRET_KEY', '' ),
		],
		'proxy'        => [
			// automatic: the visitor's address behind a proxy on a private network, Cloudflare, or a
			// proxy the app trusts (Laravel's TrustProxies), also several in a row.
			// direct: REMOTE_ADDR only. cloudflare: CF-Connecting-IP from Cloudflare only.
			// custom: X-Forwarded-For from the trustedRanges only.
			'mode'          => 'automatic',
			'trustedRanges' => [],
		],
		'email'        => [
			'fromName'   => env( 'MAIL_FROM_NAME' ),
			'fromEmail'  => env( 'MAIL_FROM_ADDRESS' ),
			'replyTo'    => '',
			'logoUrl'    => '',
			'brandColor' => '#262626',
			'footerText' => '',
		],
		// How long the browser remembers the first page and campaign a visitor came from (1-90 days).
		'tracking'     => [ 'days' => 30 ],
	],

	/*
	| Field types offered in the builder and accepted on publish.
	| file_upload also requires uploads.enabled.
	*/
	'field_types' => null, // null = all supported types

	/*
	| Site name used in emails ({{site_name}}). Defaults to config('app.name').
	*/
	'site_name' => null,
];
