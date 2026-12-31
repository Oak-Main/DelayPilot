import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import { runAeoGeoLint } from '../scripts/aeo-geo-lint.mjs'
import { enrichStaticBuildWithSymbioticGeo } from '../scripts/build-symbiotic-geo.mjs'
// Portable rollout regressions. Exercise the public builder and linter, including vendored pairs.
function rolloutFixture(t, body = '', extra = {}) {
  const workspaceDir = fs.mkdtempSync(path.join(os.tmpdir(), 'symbiotic-rollout-'))
  t.after(() => fs.rmSync(workspaceDir, { recursive: true, force: true }))
  const distDir = path.join(workspaceDir, 'dist')
  fs.mkdirSync(distDir)
  const file = path.join(distDir, 'index.html')
  const html =
    '<html><head><title>Audit</title></head><body><main>' + body + '</main></body></html>'
  fs.writeFileSync(file, html)
  const opts = {
    domainId: 'dom_audit',
    canonicalOrigin: 'https://www.audit.test',
    vertical: 'EDITORIAL_GUIDE',
    dateModifiedUtc: '2026-12-01T00:00:00Z',
  }
  const built = enrichStaticBuildWithSymbioticGeo({ ...opts, distDir, ...extra })
  const lint = (overrides = {}) =>
    runAeoGeoLint({
      ...opts,
      workspaceDir,
      reportOut: null,
      nowMs: Date.parse('2026-12-31T00:00:00Z'),
      ...overrides,
    }).findings
  const keyError = (overrides) =>
    lint(overrides).some((f) => f.rule_code === 'AGL-002' && f.observed_fact.includes('IndexNow'))
  const provenanceError = () =>
    lint().some((f) => f.rule_code === 'AGL-005' && /provenance/i.test(f.observed_fact))
  const facts = JSON.parse(fs.readFileSync(path.join(distDir, 'data/page-facts.json'), 'utf8'))
    .pages[0]
  return { distDir, file, html, key: built.indexnow_key, keyError, provenanceError, facts }
}

test('AGL-002 requires exact, case-sensitive trimmed contents in discovery and explicit modes', (t) => {
  const { key, distDir, keyError } = rolloutFixture(t, '', { indexNowKey: 'AbCd0123456789ef' })
  const file = path.join(distDir, key + '.txt')
  for (const value of [
    'unrelated-long-content',
    key.toLowerCase(),
    key + '\nextra',
    ' ',
    key + '0',
  ]) {
    fs.writeFileSync(file, value)
    assert.equal(keyError(), true)
    assert.equal(keyError({ indexNowKeyFilename: key + '.txt' }), true)
  }
  fs.writeFileSync(file, ' \t' + key + '\r\n')
  assert.equal(keyError(), false)
  assert.equal(keyError({ indexNowKeyFilename: key + '.txt' }), false)
})

test('builder rejects invalid overrides before writing any verification file', (t) => {
  assert.throws(
    () => rolloutFixture(t, '', { indexNowKey: 'invalid-override' }),
    /Invalid IndexNow/,
  )
})

test('AGL-002 skips wrong candidates but a different valid file cannot satisfy a pin', (t) => {
  const { key, distDir, keyError } = rolloutFixture(t)
  const wrong = '0000000000000000.txt'
  fs.writeFileSync(path.join(distDir, wrong), key)
  assert.equal(keyError(), false)
  assert.equal(keyError({ indexNowKeyFilename: wrong }), true)
  fs.unlinkSync(path.join(distDir, key + '.txt'))
  fs.writeFileSync(path.join(distDir, 'not-a-key.txt'), 'not-a-key')
  assert.equal(keyError(), true)
  assert.equal(keyError({ indexNowKeyFilename: 'not-a-key.txt' }), true)
})

test('AGL-002 retains manifest-only edge delivery and rejects conflicting local content', (t) => {
  const { key, distDir, keyError } = rolloutFixture(t)
  const name = key + '.txt'
  const edge = { deliveryMode: 'EDGE_INJECTED', edgeManifest: { indexnow_key_filename: name } }
  fs.writeFileSync(path.join(distDir, name), 'wrong-key-contents')
  assert.equal(keyError(edge), true)
  fs.unlinkSync(path.join(distDir, name))
  assert.equal(keyError(edge), false)
  assert.equal(keyError({ ...edge, edgeManifest: { indexnow_route: '/' + name } }), false)
  assert.equal(keyError(), true)
})
