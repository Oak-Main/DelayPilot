/**
 * Google Analytics runs only where it may: `apps/web/src/pages/ga4.js.ts`.
 */

import { test, expect } from './harness.mjs'
import { GA4_LOADER_URL } from '../tests/tools/analytics-stub.mjs'

/**
 * Open a page as a visitor from `loc`, recording every request for a Google address.
 *
 * @param {import('@playwright/test').Page} page
 * @param {string | null} loc the country Cloudflare reports, or null when it cannot be read
 */
async function visit(page, loc) {
  /** @type {string[]} */
  const google = []
  page.on('request', (request) => {
    if (/google/.test(new URL(request.url()).host)) google.push(request.url())
  })
  await page.route('**/cdn-cgi/trace', (route) =>
    loc === null
      ? route.fulfill({ status: 200, body: 'nothing useful' })
      : route.fulfill({ status: 200, body: `fl=1\nip=192.0.2.1\nloc=${loc}\ntls=TLSv1.3\n` }),
  )
  await page.goto('/', { waitUntil: 'networkidle' })
  return google
}

const answer = (page) => page.evaluate(() => localStorage.getItem('dp-analytics'))

test.describe('analytics choice', () => {
  for (const loc of ['DE', 'FR', 'IE', 'GB', 'NO', 'CH', null]) {
    test(`${loc ?? 'an unknown country'}: nothing from Google before a yes`, async ({
      page,
      context,
    }) => {
      const google = await visit(page, loc)
      await expect(page.locator('.dpx-consent')).toBeVisible()
      expect(google).toEqual([])
      expect(await context.cookies()).toEqual([])
      expect(await answer(page)).toBeNull()

      await page.getByRole('button', { name: 'Allow', exact: true }).click()
      await expect(page.locator('.dpx-consent')).toHaveCount(0)
      await expect.poll(() => google).toEqual([GA4_LOADER_URL])

      await page.reload({ waitUntil: 'networkidle' })
      await expect(page.locator('.dpx-consent')).toHaveCount(0)
      expect(google).toHaveLength(2)
    })
  }

  test('a no is remembered', async ({ page }) => {
    const google = await visit(page, 'DE')
    await page.getByRole('button', { name: 'No thanks' }).click()
    await page.reload({ waitUntil: 'networkidle' })
    await expect(page.locator('.dpx-consent')).toHaveCount(0)
    expect(google).toEqual([])
  })

  test('US: loads without a question, and can be turned off later', async ({ page, context }) => {
    const google = await visit(page, 'US')
    await expect(page.locator('.dpx-consent')).toHaveCount(0)
    expect(google).toEqual([GA4_LOADER_URL])

    await context.addCookies([
      { name: '_ga', value: 'x', url: page.url() },
      { name: '_ga_PH0X9DNQ3J', value: 'x', url: page.url() },
    ])
    await page.getByRole('button', { name: 'Analytics choice' }).click()
    await expect(page.getByRole('button', { name: 'Allow', exact: true })).toBeFocused()
    await page.getByRole('button', { name: 'No thanks' }).click()
    expect(await context.cookies()).toEqual([])
    await page.reload({ waitUntil: 'networkidle' })
    expect(google).toHaveLength(1)
  })
})
