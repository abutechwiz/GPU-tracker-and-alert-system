import axios from 'axios';
import { proxyOptions } from '../common/proxy';
import { AppConfig } from '../config/app-config';

const MAX_HTML_BYTES = 5 * 1024 * 1024;

export async function fetchPage(url: string, config: AppConfig) {
  const response = await axios.get<string>(url, {
    ...proxyOptions(url),
    timeout: config.http.timeoutMs,
    responseType: 'text',
    maxContentLength: MAX_HTML_BYTES,
    headers: {
      'User-Agent': config.http.userAgent,
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  });
  return { status: response.status, html: String(response.data ?? '') };
}
