const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

function loadBlog() {
  const source = fs.readFileSync(path.join(__dirname, '../lib/blog.ts'), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const module = { exports: {} };
  const stubs = {
    '@/lib/media': { media: new Proxy({ jamaicaGallery: [{ src: 'x', alt: 'x' }] }, { get: (target, key) => target[key] ?? 'x' }) },
    '@/lib/site': { CANONICAL_SITE_URL: 'https://wandra.com.co' },
  };
  new Function('module', 'exports', 'require', compiled)(module, module.exports, (name) => stubs[name]);
  return module.exports;
}

test('las guías usan el dominio canónico sin www', () => {
  const { guidesUrl, guidesCanonicalUrl } = loadBlog();
  assert.equal(guidesUrl, 'https://wandra.com.co/guias');
  assert.equal(guidesCanonicalUrl, 'https://wandra.com.co/guias');
});

test('una guía se publica el día de su fecha, hora de Colombia', () => {
  const { isPublished } = loadBlog();
  const article = { published: '2026-12-23' };
  assert.equal(isPublished(article, new Date('2026-12-23T04:59:59Z')), false); // 22-dic 23:59 en Bogotá
  assert.equal(isPublished(article, new Date('2026-12-23T05:00:00Z')), true); // 23-dic 00:00 en Bogotá
  assert.equal(isPublished(article, new Date('2027-03-01T12:00:00Z')), true);
});

test('el listado solo incluye guías publicadas y ordenadas de la más reciente a la más antigua', () => {
  const { getPublishedArticles, getPublishedArticle, articles } = loadBlog();
  const now = new Date('2026-12-01T12:00:00Z');
  const published = getPublishedArticles(now);
  assert.ok(published.length > 0);
  assert.ok(published.every((article) => article.published <= '2026-12-01'));
  const dates = published.map((article) => article.published);
  assert.deepEqual(dates, [...dates].sort().reverse());
  const future = articles.find((article) => article.published > '2026-12-01');
  if (future) {
    assert.equal(getPublishedArticle(future.slug, now), undefined);
    assert.ok(getPublishedArticle(future.slug, new Date('2099-01-01T00:00:00Z')));
  }
});

test('los slugs de las guías son únicos', () => {
  const { articles } = loadBlog();
  assert.equal(new Set(articles.map((article) => article.slug)).size, articles.length);
});

test('cada guía tiene datos completos y consistentes', () => {
  const { articles } = loadBlog();
  const slugs = new Set(articles.map((article) => article.slug));
  for (const article of articles) {
    assert.match(article.published, /^\d{4}-\d{2}-\d{2}$/, `${article.slug}: fecha de publicación`);
    if (article.updated) assert.match(article.updated, /^\d{4}-\d{2}-\d{2}$/, `${article.slug}: fecha de revisión`);
    assert.ok(article.description.length >= 60 && article.description.length <= 160, `${article.slug}: la descripción mide ${article.description.length}`);
    assert.ok(article.body.length >= 2, `${article.slug}: al menos dos secciones`);
    for (const related of article.related ?? []) assert.ok(slugs.has(related), `${article.slug}: relacionada inexistente ${related}`);
    for (const source of article.sources ?? []) assert.match(source.url, /^https:\/\//, `${article.slug}: fuente sin https`);
  }
});

test('las guías no usan afirmaciones de salud ni términos prohibidos', () => {
  const { articles } = loadBlog();
  const forbidden = [/100\s?% natural/i, /sin aditivos/i, /probi[oó]tic/i, /\bcura\b/i, /previene/i, /\bantitumoral/i, /desintoxica/i, /adelgaza/i];
  for (const article of articles) {
    const text = JSON.stringify([article.title, article.description, article.body]);
    for (const pattern of forbidden) assert.doesNotMatch(text, pattern, `${article.slug}: ${pattern}`);
  }
});
