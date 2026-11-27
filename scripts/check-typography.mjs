#!/usr/bin/env node
// Release text safeguard: no em dashes (or em-dash substitutes) in project text sources.
// Legitimate hyphens in scientific compounds and unspaced en dashes in numeric ranges are kept.
// Usage: npm run check:text   (also runs as part of `npm test`)
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const SKIP_DIRECTORIES = new Set(['node_modules', 'dist', 'coverage', '.git', '.vite', 'build'])
// Generated dependency manifest: its prose belongs to third-party packages, not to this project.
const SKIP_FILES = new Set(['package-lock.json', 'check-typography.mjs'])
const TEXT_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.css', '.scss', '.html', '.json', '.md', '.mdx', '.txt', '.yml', '.yaml', '.svg'])

const BANNED = [
  { character: '\u2014', name: 'em dash' },
  { character: '\u2015', name: 'horizontal bar' },
  { character: '\u2012', name: 'figure dash' },
]
// A spaced en dash reads as a sentence break, so it counts as an em dash in disguise.
const SPACED_EN_DASH = /\s\u2013\s/

function walk(directory, found = []) {
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry)
    if (SKIP_FILES.has(entry)) continue
    const stats = statSync(path)
    if (stats.isDirectory()) {
      if (!SKIP_DIRECTORIES.has(entry)) walk(path, found)
      continue
    }
    if (TEXT_EXTENSIONS.has(`.${entry.split('.').pop()}`)) found.push(path)
  }
  return found
}

const files = walk(ROOT)
const offences = []
let scanned = 0

for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n')
  scanned += 1
  lines.forEach((text, index) => {
    for (const banned of BANNED) {
      if (text.includes(banned.character)) {
        offences.push({ file: relative(ROOT, file).replace(/\\/g, '/'), line: index + 1, problem: banned.name, excerpt: text.trim().slice(0, 140) })
      }
    }
    if (SPACED_EN_DASH.test(text)) {
      offences.push({ file: relative(ROOT, file).replace(/\\/g, '/'), line: index + 1, problem: 'spaced en dash used as a sentence break', excerpt: text.trim().slice(0, 140) })
    }
  })
}

console.log(`typography check: scanned ${scanned} text files across ${new Set(files.map((f) => relative(ROOT, f).split(/[\\/]/)[0])).size} top-level paths`)

if (offences.length > 0) {
  console.error(`FAIL: ${offences.length} banned dash(es) found`)
  for (const item of offences) console.error(`  ${item.file}:${item.line}  ${item.problem}\n    ${item.excerpt}`)
  process.exit(1)
}

console.log('PASS: no em dashes, horizontal bars, figure dashes, or spaced en dashes found')
console.log('scope: UTF-8 text sources listed above. Binary assets, images, and external services were not checked.')

// Stage two: an em dash can also reach the bundle as an escape sequence in source text,
// which a character scan cannot see, so both escapes and the built output are checked.
const ESCAPED_FORMS = BANNED.map((item) => "\\" + "u" + item.character.charCodeAt(0).toString(16))
const escapedOffences = []
for (const file of files) {
  const text = readFileSync(file, "utf8")
  ESCAPED_FORMS.forEach((form, index) => {
    if (text.includes(form)) escapedOffences.push(relative(ROOT, file).split(`\\`).join("/") + ": escaped " + BANNED[index].name + " written as " + form)
  })
}
if (escapedOffences.length > 0) {
  console.error("FAIL: " + escapedOffences.length + " escaped dash sequence(s) in source text")
  for (const item of escapedOffences) console.error("  " + item)
  process.exit(1)
}
console.log("escape check: no em-dash escape sequences in source text")

const BUNDLE_EXTENSIONS = ['.js', '.css', '.html', '.json', '.svg']
const distDir = join(ROOT, "dist")
if (statSync(distDir, { throwIfNoEntry: false })?.isDirectory()) {
  const bundleOffences = []
  const walkDist = (directory) => {
    for (const entry of readdirSync(directory)) {
      const target = join(directory, entry)
      if (statSync(target).isDirectory()) { walkDist(target); continue }
      if (!BUNDLE_EXTENSIONS.some((extension) => entry.endsWith(extension))) continue
      const text = readFileSync(target, "utf8")
      for (const banned of BANNED) {
        if (text.includes(banned.character)) bundleOffences.push(relative(ROOT, target).split(`\\`).join("/") + ": " + banned.name)
      }
    }
  }
  walkDist(distDir)
  if (bundleOffences.length > 0) {
    console.error("FAIL: " + bundleOffences.length + " banned dash(es) in the built bundle")
    for (const item of bundleOffences) console.error("  " + item)
    process.exit(1)
  }
  console.log("bundle check: dist scanned, no banned dashes")
} else {
  console.log("bundle check: dist absent, skipped (run npm run build first)")
}
