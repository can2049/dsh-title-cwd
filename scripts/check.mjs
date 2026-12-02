/**
 * Static checks after a build: manifests, plugin icon, and both bundle halves.
 *
 * The client smoke test exercises the real ModuleLoader contract without a
 * browser: a stub loader captures the factory, then the factory receives
 * `require` and must return the plugin exports. It does not render React and
 * is not a substitute for looking at the page.
 */
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const root = new URL('../', import.meta.url)
const readJson = async name => JSON.parse(await readFile(new URL(name, root), 'utf8'))

const pkg = await readJson('package.json')
for (const name of ['locale/en.json', 'locale/zh.json']) await readJson(name)

const icon = await readFile(new URL('icon.svg', root), 'utf8')
if (!/<svg[^>]*width="36"[^>]*height="36"/.test(icon)) throw new Error('icon.svg must be 36x36')
if (/<script|<style|foreignObject|<text/.test(icon)) throw new Error('icon.svg contains forbidden content')

const clientSource = await readFile(new URL('lib/client.js', root), 'utf8')
let factory
const stubWindow = {
  __ModuleLoader__: {
    load(spec) {
      if (spec.id !== pkg.name) throw new Error(`unexpected module id: ${spec.id}`)
      factory = spec.factory
    },
  },
}
new Function('window', clientSource)(stubWindow)
if (typeof factory !== 'function') throw new Error('loader did not register a factory')
const client = factory(require)
if (!Array.isArray(client.inject) || !client.inject.includes('slots')) throw new Error('client inject is missing slots')
if (typeof client.apply !== 'function') throw new Error('client apply is missing')

const host = await import(new URL('lib/index.js', root))
if (host.name !== pkg.name) throw new Error('host name does not match package name')
if (typeof host.apply !== 'function') throw new Error('host apply is missing')

console.log('check: manifests, icon, and both bundle halves are valid')
