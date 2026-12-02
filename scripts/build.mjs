/**
 * Build the two halves of the bundle into `lib/`.
 *
 * - The Host half is plain ESM.
 * - The Client half must be the DSH ModuleLoader format: one JavaScript file
 *   that calls `window.__ModuleLoader__.load({ id, factory })`, where the
 *   factory receives the browser module table's `require` and returns the
 *   plugin exports. esbuild emits CommonJS for the module body and the banner
 *   below supplies the `module`/`exports` pair the factory owns.
 */
import { build } from 'esbuild'
import { mkdir, readFile, rm } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const pkg = JSON.parse(await readFile(new URL('package.json', root), 'utf8'))

await rm(new URL('lib/', root), { recursive: true, force: true })
await mkdir(new URL('lib/', root), { recursive: true })

const common = {
  bundle: true,
  target: ['es2022'],
  charset: 'utf8',
  legalComments: 'none',
  logLevel: 'info',
}

await build({
  ...common,
  entryPoints: [new URL('src/index.ts', root).pathname],
  outfile: new URL('lib/index.js', root).pathname,
  format: 'esm',
  platform: 'neutral',
})

await build({
  ...common,
  entryPoints: [new URL('src/client.ts', root).pathname],
  outfile: new URL('lib/client.js', root).pathname,
  format: 'cjs',
  platform: 'browser',
  // React comes from the page's shared module table, never from this bundle.
  external: ['react', 'react/jsx-runtime'],
  banner: {
    js: `window.__ModuleLoader__.load({ id: ${JSON.stringify(pkg.name)}, factory: (require) => { var module = { exports: {} }; var exports = module.exports;`,
  },
  footer: {
    js: '; return module.exports; } });',
  },
})
