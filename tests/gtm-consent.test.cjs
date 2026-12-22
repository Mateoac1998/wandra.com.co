const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

/** Carga lib/analytics.ts con un navegador simulado y un consentimiento controlado. */
function load(consent, env = {}) {
  const source = fs.readFileSync(path.join(__dirname, '../lib/analytics.ts'), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const scripts = [];
  const cookies = [];
  const window = { location: { hostname: 'wandra.com.co', href: 'https://wandra.com.co/' }, localStorage: { setItem() {}, getItem() { return null; } } };
  const document = {
    head: { appendChild: (el) => scripts.push(el.src) },
    createElement: () => ({}),
    title: 't',
    get cookie() { return '_ga=1; _fbp=2; otra=3'; },
    set cookie(value) { cookies.push(value); },
  };
  const state = { consent };
  const stubs = { '@/lib/consent': { readConsent: () => state.consent } };
  const processStub = { env: { NODE_ENV: 'test', ...env } };
  const module = { exports: {} };
  new Function('module', 'exports', 'require', 'window', 'document', 'process', compiled)(module, module.exports, (name) => stubs[name], window, document, processStub);
  return { api: module.exports, window, scripts, cookies, state };
}

const gtmScripts = (scripts) => scripts.filter((src) => src.includes('/gtm.js'));

test('sin consentimiento no se carga Tag Manager', () => {
  for (const consent of [null, { analytics: false, marketing: false }, { analytics: true, marketing: false }, { analytics: false, marketing: true }]) {
    const { api, window, scripts } = load(consent);
    api.syncTrackingConsent();
    assert.equal(gtmScripts(scripts).length, 0);
    assert.equal(window.__wandraGtmId, undefined);
    assert.equal(window.dataLayer, undefined);
  }
});

test('con ambas categorías aceptadas se carga una sola vez, con el arranque estándar', () => {
  const { api, window, scripts } = load({ analytics: true, marketing: true });
  api.syncTrackingConsent();
  api.syncTrackingConsent();
  assert.deepEqual(gtmScripts(scripts), ['https://www.googletagmanager.com/gtm.js?id=GTM-WH79LCWM']);
  assert.equal(window.__wandraGtmId, 'GTM-WH79LCWM');
  const start = window.dataLayer.filter((entry) => entry && entry.event === 'gtm.js');
  assert.equal(start.length, 1);
  assert.equal(typeof start[0]['gtm.start'], 'number');
});

test('Tag Manager no define window.gtag (no rompe la carga directa de GA4)', () => {
  const { api, window } = load({ analytics: true, marketing: true });
  api.syncTrackingConsent();
  assert.equal(window.gtag, undefined);
});

test('NEXT_PUBLIC_GTM_ID vacío o inválido lo desactiva; uno válido lo reemplaza', () => {
  for (const value of ['', 'no-es-un-id']) {
    const { api, scripts } = load({ analytics: true, marketing: true }, { NEXT_PUBLIC_GTM_ID: value });
    api.syncTrackingConsent();
    assert.equal(gtmScripts(scripts).length, 0);
  }
  const { api, scripts } = load({ analytics: true, marketing: true }, { NEXT_PUBLIC_GTM_ID: 'GTM-ABC1234' });
  api.syncTrackingConsent();
  assert.deepEqual(gtmScripts(scripts), ['https://www.googletagmanager.com/gtm.js?id=GTM-ABC1234']);
});

test('al retirar el consentimiento se borran las cookies habituales', () => {
  const { api, cookies, state } = load({ analytics: true, marketing: true });
  api.syncTrackingConsent();
  state.consent = { analytics: false, marketing: false };
  api.syncTrackingConsent();
  assert.ok(cookies.some((value) => value.startsWith('_ga=;')));
  assert.ok(cookies.some((value) => value.startsWith('_fbp=;')));
});
