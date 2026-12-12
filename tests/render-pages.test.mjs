// Every page of the site, rendered on the server the way the static export does it
// (React server rendering, both languages, every generated parameter). Catches pages that
// throw, lose their heading or print "undefined"/"NaN" where a value should be.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { needsReact, ensureNetworksData } from './react-env.mjs';

// Without installed packages (fresh clone, no npm ci) there is no React to render with: skip, not fail.
const env = await needsReact();
const { createElement } = env.react ?? {};
const { renderToStaticMarkup } = env.server ?? {};
const { LangProvider } = env.react ? await import('@/components/layout/LangProvider') : {};
const t = env.react ? test : test.skip;
// Networks pages read the files the build step writes (public/networks/data); a fresh clone has none yet.
await ensureNetworksData();

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = path.join(ROOT, 'src', 'app');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = walk(APP);
const pages = files.filter((f) => f.endsWith('page.tsx')).sort();
const layouts = files.filter((f) => f.endsWith('layout.tsx')).sort();

/** URL path of a page file: route groups like (en) vanish, [x] becomes the value. */
function routeOf(file, params = {}) {
  const rel = path.relative(APP, path.dirname(file)).split(path.sep)
    .filter((s) => !/^\(.*\)$/.test(s))
    .map((s) => (s.startsWith('[') ? params[s.slice(1, -1)] : s));
  return '/' + rel.filter(Boolean).join('/');
}

/** Visible text only (no tags, no JSON-LD), to look for leaked placeholders. */
function text(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script\b[^>]*>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style\b[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
}

async function render(mod, params) {
  globalThis.__testPath = routeOf(mod.__file, params);
  const props = params ? { params: Promise.resolve(params) } : {};
  // Async server pages are awaited first (as Next.js does); client pages render as elements.
  const el = mod.default.constructor.name === 'AsyncFunction' ? await mod.default(props) : createElement(mod.default, props);
  // The language comes from the layout (LangProvider), as on the site.
  const lang = globalThis.__testPath.startsWith('/de') ? 'de' : 'en';
  return renderToStaticMarkup(createElement(LangProvider, { lang }, el));
}

async function load(file) {
  const mod = await import(pathToFileURL(file).href);
  return { ...mod, __file: file };
}

for (const file of pages) {
  const rel = path.relative(ROOT, file);
  t(`page renders: ${rel}`, async () => {
    const mod = await load(file);
    assert.equal(typeof mod.default, 'function', 'page has a default export');
    let paramSets = [undefined];
    if (rel.includes('[')) {
      assert.equal(typeof mod.generateStaticParams, 'function', 'dynamic page lists its parameters');
      paramSets = await mod.generateStaticParams();
      assert.ok(paramSets.length > 0, 'at least one generated parameter');
    }
    for (const params of paramSets) {
      const html = await render(mod, params);
      const where = routeOf(file, params ?? {});
      assert.ok(html.length > 200, `${where}: page has content`);
      const visible = text(html);
      assert.doesNotMatch(visible, /\bundefined\b/, `${where}: no "undefined" in the text`);
      assert.doesNotMatch(visible, /\bNaN\b/, `${where}: no "NaN" in the text`);
      if (typeof mod.generateMetadata === 'function') {
        const meta = await mod.generateMetadata(params ? { params: Promise.resolve(params) } : {});
        assert.ok(meta && (meta.title || meta.openGraph), `${where}: metadata has a title`);
      }
    }
  });
}

for (const file of layouts) {
  const rel = path.relative(ROOT, file);
  t(`layout renders its children: ${rel}`, async () => {
    const mod = await load(file);
    globalThis.__testPath = routeOf(file);
    const props = { children: createElement('main', { id: 'probe' }, 'probe') };
    const el = mod.default.constructor.name === 'AsyncFunction' ? await mod.default(props) : createElement(mod.default, props);
    const html = renderToStaticMarkup(el);
    assert.match(html, /id="probe"/, 'children are rendered');
  });
}

t('German and English pages differ in language', async () => {
  const pairs = pages
    .filter((f) => f.includes(`${path.sep}de${path.sep}`) && !f.includes('['))
    .map((de) => [de, de.replace(`${path.sep}de${path.sep}`, `${path.sep}(en)${path.sep}`)])
    .filter(([, en]) => pages.includes(en));
  assert.ok(pairs.length >= 10, 'enough language pairs found');
  for (const [de, en] of pairs) {
    const [hd, he] = await Promise.all([load(de).then((m) => render(m)), load(en).then((m) => render(m))]);
    assert.notEqual(text(hd), text(he), `${path.relative(ROOT, de)} is not the English text`);
  }
});
