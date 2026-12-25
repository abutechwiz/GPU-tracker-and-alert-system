import { proxyOptions } from './proxy';

describe('proxyOptions', () => {
  const env = process.env;
  afterEach(() => (process.env = env));

  it('tunnels HTTPS through HTTPS_PROXY and honours NO_PROXY', () => {
    process.env = {
      HTTPS_PROXY: 'http://proxy.local:3128',
      NO_PROXY: 'internal.example',
    };
    expect(proxyOptions('https://shop.example').proxy).toBe(false);
    expect(proxyOptions('https://shop.example').httpsAgent).toBeDefined();
    expect(proxyOptions('https://internal.example')).toEqual({});
  });

  it('does nothing without a proxy', () => {
    process.env = {};
    expect(proxyOptions('https://shop.example')).toEqual({});
  });
});
