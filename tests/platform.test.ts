import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isWindowsDesktop } from '../src/lib/platform.ts';

const ua = {
  chromeWindows: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  firefoxWindows: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0',
  safariMac: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
  chromeAndroid: 'Mozilla/5.0 (Linux; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  safariIphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  windowsPhone: 'Mozilla/5.0 (Windows Phone 10.0; Android 6.0.1; Microsoft; Lumia 950) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/52.0 Mobile Safari/537.36 Edge/15.15063',
};

test('desktop Windows browsers are detected from the user agent', () => {
  assert.equal(isWindowsDesktop({ userAgent: ua.chromeWindows }), true);
  assert.equal(isWindowsDesktop({ userAgent: ua.firefoxWindows }), true);
});

test('macOS, Android, iPhone and Windows Phone are not Windows desktops', () => {
  for (const u of [ua.safariMac, ua.chromeAndroid, ua.safariIphone, ua.windowsPhone]) {
    assert.equal(isWindowsDesktop({ userAgent: u }), false, u);
  }
});

test('client hints take precedence over the user agent string', () => {
  assert.equal(isWindowsDesktop({ userAgent: ua.chromeWindows, userAgentData: { platform: 'Android' } }), false);
  assert.equal(isWindowsDesktop({ userAgent: ua.chromeAndroid, userAgentData: { platform: 'Windows' } }), true);
  assert.equal(isWindowsDesktop({ userAgent: ua.chromeWindows, userAgentData: { platform: '' } }), true);
});
