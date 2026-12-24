#!/usr/bin/env node
/**
 * Adds the two configuration-dependent pages to the built sitemap.
 *
 * `/accessibility/` and `/contact/` are emitted only when `PUBLIC_CONTACT_EMAIL` is set, so the
 * committed sitemap cannot list them: a build without the address would then submit two dead URLs.
 * The web build runs this file after `astro build` and lists whichever of the two were emitted and
 * are indexable. `verify-sitemap.mjs` and `test-seo.mjs` import `expectedSitemap` for the same rule.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import process from 'node:process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const CONDITIONAL_ROUTES = ['/accessibility/', '/contact/']

/** The committed sitemap plus the conditional pages that `dist` really contains. */
export function expectedSitemap(source, dist) {
  const origin = /<loc>(https:\/\/[^/<]+)\//.exec(source)?.[1]
  if (origin === undefined) return source

  const lines = CONDITIONAL_ROUTES.filter((route) => {
    const page = join(dist, route, 'index.html')
    if (!existsSync(page) || source.includes(`<loc>${origin}${route}</loc>`)) return false
    return !/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(readFileSync(page, 'utf8'))
  }).map((route) => `  <url><loc>${origin}${route}</loc></url>\n`)

  return source.replace('</urlset>', `${lines.join('')}</urlset>`)
}

if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const web = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'apps/web')
  const source = readFileSync(join(web, 'public/sitemap.xml'), 'utf8')
  writeFileSync(join(web, 'dist/sitemap.xml'), expectedSitemap(source, join(web, 'dist')))
}
