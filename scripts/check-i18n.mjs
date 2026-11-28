/**
 * Reports every English interface key that has no Urdu counterpart, and every Urdu key that
 * no longer exists in English. Run by `npm run check:i18n` and by `npm test`.
 */
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const load = async (name) => (await import(pathToFileURL(path.join(root, 'src', 'i18n', `${name}.ts`)).href))

const leaves = (node, trail = []) => {
  if (typeof node === 'string') return [{ path: [...trail, ''].join('.').replace(/\.$/, ''), text: node, trail }]
  if (node === null || typeof node !== 'object') return []
  return Object.entries(node).flatMap(([key, value]) => leaves(value, [...trail, key]))
}

const english = (await load('en')).en
const urdu = (await load('ur')).ur

const englishLeaves = leaves(english)
const urduPaths = new Set(leaves(urdu).map((leaf) => leaf.path))
const englishPaths = new Set(englishLeaves.map((leaf) => leaf.path))

const missing = englishLeaves.filter((leaf) => !urduPaths.has(leaf.path))
const orphaned = leaves(urdu).filter((leaf) => !englishPaths.has(leaf.path))
const untranslated = englishLeaves.filter((leaf) => urduPaths.has(leaf.path) && (urduValue(leaf.path) ?? '').trim() === leaf.text.trim())

function urduValue(target) {
  return target.split('.').reduce((node, key) => (node == null ? undefined : node[key]), urdu)
}

// A translated string may legitimately equal the English one when it is a gene symbol,
// a Latin name, an abbreviation or a URL that the project deliberately keeps untranslated.
const passesThrough = /^[A-Za-z0-9 ._()/&+-]+$/

// Language names are always shown in their own script, and the two placeholders are format
// examples (an email address and a workspace ID prefix) that must stay in Latin characters.
const intentional = new Set(['language.english', 'language.urdu', 'login.emailPlaceholder', 'login.workspaceIdPlaceholder'])

const gaps = untranslated.filter((leaf) => !passesThrough.test(leaf.text) && !intentional.has(leaf.path))
const covered = englishLeaves.length - missing.length

console.log(`i18n: ${englishLeaves.length} English interface strings, ${covered} with Urdu (${Math.round((covered / englishLeaves.length) * 100)}%)`)

let failed = false
if (missing.length) {
  failed = true
  console.error(`\ni18n: ${missing.length} key(s) have no Urdu translation:`)
  for (const leaf of missing) console.error(`  - ${leaf.path}: ${leaf.text.slice(0, 70)}`)
}
if (orphaned.length) {
  failed = true
  console.error(`\ni18n: ${orphaned.length} Urdu key(s) do not exist in English:`)
  for (const leaf of orphaned) console.error(`  - ${leaf.path}`)
}
if (gaps.length) {
  failed = true
  console.error(`\ni18n: ${gaps.length} Urdu value(s) repeat the English text instead of translating it:`)
  for (const leaf of gaps) console.error(`  - ${leaf.path}`)
}

if (failed) process.exit(1)
console.log('i18n: Urdu coverage is complete.')
