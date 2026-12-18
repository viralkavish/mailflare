// Modified for VDesai Mail (https://github.com/viralkavish/mailflare) under GNU AGPL-3.0
"use client";

import { SettingsHeading } from "@/components/settings/settings-heading";
import { useLanguage } from "@/components/language-provider";
import { Panel } from "@/design-system";
import { BrowserNotificationSettings } from "@/components/settings/browser-notification-settings";
import { PushNotificationSettings } from "@/components/settings/push-notification-settings";

export default function SettingsNotificationsPage() {
	const { t } = useLanguage();
	return (
		<div className="pb-4">
			<h1 className="sr-only">{t("settingsPage.inbox.notifications")}</h1>
			<section className="space-y-4">
				<SettingsHeading
					title={t("settingsPage.inbox.notifications")}
					description={t("settingsPage.inbox.notificationsDescription")}
				/>
				<Panel padding="none" className="space-y-4">
					<PushNotificationSettings />
					<BrowserNotificationSettings />
				</Panel>
			</section>
		</div>
	);
}
