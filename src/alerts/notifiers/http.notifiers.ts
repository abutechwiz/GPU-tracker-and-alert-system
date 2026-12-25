import axios from 'axios';
import { AppConfig } from '../../config/app-config';
import { proxyOptions } from '../../common/proxy';
import { Alert } from '../../common/types';
import { Notifier, alertText } from './notifier';

const TIMEOUT_MS = 10000;

function post(url: string, body: unknown) {
  return axios.post(url, body, { ...proxyOptions(url), timeout: TIMEOUT_MS });
}

/** POSTs the raw alert JSON to any HTTP endpoint (ALERT_WEBHOOK_URL). */
export class WebhookNotifier implements Notifier {
  readonly channel = 'webhook';
  constructor(private readonly config: AppConfig) {}

  isEnabled() {
    return !!this.config.notifications.webhookUrl;
  }

  async send(alert: Alert) {
    await post(this.config.notifications.webhookUrl!, alert);
  }
}

export class DiscordNotifier implements Notifier {
  readonly channel = 'discord';
  constructor(private readonly config: AppConfig) {}

  isEnabled() {
    return !!this.config.notifications.discordWebhookUrl;
  }

  async send(alert: Alert) {
    await post(this.config.notifications.discordWebhookUrl!, {
      content: alertText(alert),
    });
  }
}

export class SlackNotifier implements Notifier {
  readonly channel = 'slack';
  constructor(private readonly config: AppConfig) {}

  isEnabled() {
    return !!this.config.notifications.slackWebhookUrl;
  }

  async send(alert: Alert) {
    await post(this.config.notifications.slackWebhookUrl!, {
      text: alertText(alert),
    });
  }
}

export class TelegramNotifier implements Notifier {
  readonly channel = 'telegram';
  constructor(private readonly config: AppConfig) {}

  isEnabled() {
    const { telegramBotToken, telegramChatId } = this.config.notifications;
    return !!telegramBotToken && !!telegramChatId;
  }

  async send(alert: Alert) {
    const { telegramBotToken, telegramChatId } = this.config.notifications;
    await post(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
      chat_id: telegramChatId,
      text: alertText(alert),
      disable_web_page_preview: false,
    });
  }
}
