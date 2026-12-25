import type { AxiosRequestConfig } from 'axios';
import { HttpsProxyAgent } from 'https-proxy-agent';
import { getProxyForUrl } from 'proxy-from-env';

/**
 * axios sends HTTPS requests to an HTTP proxy without a CONNECT tunnel, which
 * many proxies reject. Tunnel them ourselves when HTTPS_PROXY applies.
 */
export function proxyOptions(url: string): AxiosRequestConfig {
  const proxy = url.startsWith('https:') ? getProxyForUrl(url) : '';
  return proxy ? { proxy: false, httpsAgent: new HttpsProxyAgent(proxy) } : {};
}
