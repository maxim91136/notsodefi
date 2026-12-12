// Lets `node --test` load the TypeScript sources directly and resolves the `@/`
// alias and extensionless relative imports. Types are stripped with the built-in
// `stripTypeScriptTypes` (Node >= 22.13), so no `npm ci` is needed. The
// `typescript` devDependency is only a fallback (e.g. for .tsx or non-erasable
// syntax) and is loaded lazily.
import * as nodeModule from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const { registerHooks, createRequire, stripTypeScriptTypes } = nodeModule;

function transpile(file, code) {
  if (typeof stripTypeScriptTypes === 'function' && file.endsWith('.ts')) {
    try {
      return stripTypeScriptTypes(code, { mode: 'strip' });
    } catch {
      // fall through to the typescript package
    }
  }
  const ts = createRequire(import.meta.url)('typescript');
  return ts.transpileModule(code, {
    fileName: file,
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
    },
  }).outputText;
}
const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');

const STUBS = {
  'next/navigation': 'next-navigation.mjs',
  'next/image': 'next-image.mjs',
  'next/dynamic': 'next-dynamic.mjs',
};
const STUB_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'stubs');

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (STUBS[specifier]) {
      return { url: pathToFileURL(path.join(STUB_DIR, STUBS[specifier])).href, shortCircuit: true };
    }
    // `next` ships CommonJS entry files without an exports map: Node's ESM loader needs the `.js`.
    if (/^next\/[a-z/]+$/.test(specifier) && !context.parentURL?.includes('/node_modules/')) {
      return nextResolve(specifier + '.js', context);
    }
    let base = null;
    if (specifier.startsWith('@/')) {
      base = path.join(SRC, specifier.slice(2));
    } else if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL?.startsWith('file:')) {
      base = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier);
    }
    if (base && specifier.startsWith('@/') && path.extname(base) && existsSync(base)) {
      return nextResolve(pathToFileURL(base).href, context);
    }
    if (base && !path.extname(base)) {
      for (const candidate of [`${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')]) {
        if (existsSync(candidate)) {
          return nextResolve(pathToFileURL(candidate).href, context);
        }
      }
    }
    // Netze-Pipeline (networks/pipeline): Node-ESM-Stil mit „./x.js“, die Datei ist aber x.ts.
    if (base && base.endsWith('.js') && !existsSync(base) && existsSync(base.slice(0, -3) + '.ts')) {
      return nextResolve(pathToFileURL(base.slice(0, -3) + '.ts').href, context);
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    // Stylesheets imported by components: nothing to evaluate in Node.
    if (url.startsWith('file:') && url.endsWith('.css')) {
      return { format: 'module', source: 'export default {};', shortCircuit: true };
    }
    // `import x from '...json'` in the sources (Next.js allows it without an import attribute).
    if (url.startsWith('file:') && url.endsWith('.json') && !context.importAttributes?.type) {
      const json = readFileSync(fileURLToPath(url), 'utf8');
      return { format: 'module', source: `export default ${json};`, shortCircuit: true };
    }
    if (url.startsWith('file:') && /\.tsx?$/.test(url)) {
      const file = fileURLToPath(url);
      return { format: 'module', source: transpile(file, readFileSync(file, 'utf8')), shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});
