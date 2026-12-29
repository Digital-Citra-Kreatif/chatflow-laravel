<?php
namespace ChatFlow\Laravel\Tests\Sunrice\Fixtures;

use ChatFlow\Laravel\Sunrice\ChatFlowPlugin;
use Sunrice\Admin\Panel;
use Sunrice\Admin\PanelProvider;
use Sunrice\Notifications\NotificationsPlugin;

/** The panel with the shared editor for site-wide emails (Settings → Email notifications). */
final class NotificationsPanelProvider extends PanelProvider {
	public function panel( Panel $panel ): Panel {
		return $panel->plugin( ChatFlowPlugin::make() )->plugin( NotificationsPlugin::make() );
	}
}
