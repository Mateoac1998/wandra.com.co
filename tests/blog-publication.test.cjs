const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

function compile(file) {
  const source = fs.readFileSync(file, 'utf8');
  return ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
}

// Carga lib/blog.ts junto con las guías de content/guias (un archivo por guía), sin Next ni alias de rutas.
function loadBlog() {
  const root = path.join(__dirname, '..');
  const stubs = {
    '@/lib/media': { media: new Proxy({ jamaicaGallery: [{ src: 'x', alt: 'x' }] }, { get: (target, key) => target[key] ?? 'x' }) },
    '@/lib/site': { CANONICAL_SITE_URL: 'https://www.wandra.com.co' },
  };
  const load = (file) => {
    const module = { exports: {} };
    const resolve = (name) => {
      if (stubs[name]) return stubs[name];
      let base = null;
      if (name.startsWith('@/content/')) base = path.join(root, name.slice(2));
      else if (name.startsWith('./')) base = path.join(path.dirname(file), name);
      if (base) {
        for (const candidate of [`${base}.ts`, path.join(base, 'index.ts')]) {
          if (fs.existsSync(candidate)) return load(candidate);
        }
      }
      throw new Error(`No se pudo resolver ${name}`);
    };
    new Function('module', 'exports', 'require', compile(file))(module, module.exports, resolve);
    return module.exports;
  };
  return load(path.join(root, 'lib/blog.ts'));
}

test('las guías usan el dominio canónico con www', () => {
  const { guidesUrl, guidesCanonicalUrl } = loadBlog();
  assert.equal(guidesUrl, 'https://www.wandra.com.co/guias');
  assert.equal(guidesCanonicalUrl, 'https://www.wandra.com.co/guias');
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
    const text = JSON.stringify([article.title, article.description, article.body, article.keyPoints]);
    for (const pattern of forbidden) assert.doesNotMatch(text, pattern, `${article.slug}: ${pattern}`);
  }
});

test('las ideas clave, los enlaces internos y las imágenes de cada guía son válidos', () => {
  const { articles } = loadBlog();
  const slugs = new Set(articles.map((article) => article.slug));
  const inline = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  for (const article of articles) {
    if (article.keyPoints) {
      assert.ok(article.keyPoints.length >= 2 && article.keyPoints.length <= 4, `${article.slug}: entre 2 y 4 ideas clave`);
      for (const point of article.keyPoints) assert.ok(point.length > 20 && point.length < 140, `${article.slug}: idea clave de ${point.length} caracteres`);
    }
    if (article.heroImage) assert.ok(article.heroImage.src && article.heroImage.alt.length > 10, `${article.slug}: imagen inicial con texto alternativo`);
    const texts = article.body.flatMap((section) => [section.text, ...(section.subsections ?? []).map((sub) => sub.text)]);
    for (const text of texts) {
      assert.equal((text.match(/\]\(/g) ?? []).length, [...text.matchAll(inline)].length, `${article.slug}: enlace con formato roto`);
      for (const [, , href] of text.matchAll(inline)) {
        if (href.startsWith('/guias/')) assert.ok(slugs.has(href.slice('/guias/'.length)), `${article.slug}: enlace a guía inexistente ${href}`);
        else assert.match(href, /^(\/(productos(\/[a-z0-9-]+)?|mayoristas|nosotros)|https:\/\/\S+)$/, `${article.slug}: enlace no permitido ${href}`);
      }
    }
  }
});

test('ninguna guía enlaza en el texto a otra que se publica después que ella', () => {
  const { articles } = loadBlog();
  const bySlug = new Map(articles.map((article) => [article.slug, article]));
  const inline = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  for (const article of articles) {
    const texts = article.body.flatMap((section) => [section.text, ...(section.subsections ?? []).map((sub) => sub.text)]);
    for (const text of texts) {
      for (const [, , href] of text.matchAll(inline)) {
        if (!href.startsWith('/guias/')) continue;
        const target = bySlug.get(href.slice('/guias/'.length));
        // Las guías que ya estaban en línea el 22-dic-2026 no cuentan como «futuras» para nadie.
        assert.ok(target && (target.published <= article.published || target.published <= '2026-12-22'), `${article.slug}: enlaza a ${href}, que sale después (${target && target.published})`);
      }
    }
  }
});

test('el calendario de guías programadas sale en martes o viernes y sin fechas repetidas', () => {
  const { articles } = loadBlog();
  const future = articles.filter((article) => article.published >= '2027-01-01');
  assert.ok(future.length >= 19, 'faltan guías programadas');
  const dates = future.map((article) => article.published);
  assert.equal(new Set(dates).size, dates.length, 'fechas repetidas');
  for (const date of dates) assert.ok([2, 5].includes(new Date(`${date}T12:00:00Z`).getUTCDay()), `${date} no es martes ni viernes`);
  const slugs = articles.map((article) => article.slug);
  assert.equal(new Set(slugs).size, slugs.length, 'slugs repetidos');
});

test('cada guía vive en su propio archivo, con el nombre de su slug, y está registrada en el índice', () => {
  const dir = path.join(__dirname, '../content/guias');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts').map((f) => f.slice(0, -3)).sort();
  const { articles } = loadBlog();
  assert.deepEqual(articles.map((a) => a.slug).sort(), files);
  articles.forEach((a) => assert.ok(['kombucha', 'ghee'].includes(a.cluster), `${a.slug}: falta cluster`));
});
