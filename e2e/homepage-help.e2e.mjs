/**
 * The homepage's job: help for a disrupted traveler, first, on a phone.
 *
 * It replaced `lookup-states.e2e.mjs` on 2026-12-24, when the flight lookup left the homepage
 * because no flight-data provider is connected. If `LookupForm.astro` returns to a page, restore
 * those state tests from git history in the same change.
 */
/* global document, window */

import { test, expect, DEMO_SENTENCE, INDEPENDENCE_OPENING } from './harness.mjs'

const AIRLINES = {
  Alaska: 'www.alaskaair.com',
  Allegiant: 'www.allegiantair.com',
  American: 'www.aa.com',
  Delta: 'www.delta.com',
  Frontier: 'www.flyfrontier.com',
  JetBlue: 'www.jetblue.com',
  Southwest: 'www.southwest.com',
  United: 'www.united.com',
}

test.describe('homepage help', () => {
  test('each of the eight airlines links straight to its own site', async ({ page }) => {
    await page.goto('/')
    const links = page.locator('#official-flight-status li a')
    await expect(links).toHaveCount(Object.keys(AIRLINES).length)
    for (const [name, host] of Object.entries(AIRLINES)) {
      const link = links.filter({ hasText: name })
      await expect(link).toBeVisible()
      const href = (await link.getAttribute('href')) ?? ''
      expect(new URL(href).protocol).toBe('https:')
      expect(new URL(href).host).toBe(host)
    }
  })

  test('nothing offers to track a flight, and no lookup form is served', async ({ page }) => {
    for (const route of ['/', '/flight-status/']) {
      await page.goto(route)
      await expect(page.locator('form[data-dp-lookup]')).toHaveCount(0)
      const text = await page.evaluate(() => `${document.title} ${document.body.textContent ?? ''}`)
      expect(text, `${route} promises tracking`).not.toMatch(/track a flight/i)
    }
  })

  test('on a phone, help starts on the first screen and the page stays under 9,000 px', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    for (const summary of await page.locator('#travel-desk summary').all()) {
      const box = await summary.boundingBox()
      expect((box?.y ?? Infinity) + (box?.height ?? 0)).toBeLessThan(844)
    }
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    expect(height).toBeLessThan(9000)
  })

  test('on a desktop, the choices and the airlines share the first screen', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    for (const selector of ['#travel-desk', '#official-flight-status']) {
      const box = await page.locator(selector).boundingBox()
      expect((box?.y ?? Infinity) + (box?.height ?? 0), selector).toBeLessThan(900)
    }
  })

  test('older links still land', async ({ page }) => {
    for (const id of ['demonstration', 'track-a-flight', 'travel-desk', 'connection-time']) {
      await page.goto(`/#${id}`)
      await expect(page.locator(`[id="${id}"]`)).toBeVisible()
      const top = await page.evaluate(
        (target) => document.getElementById(target)?.getBoundingClientRect().top ?? Infinity,
        id,
      )
      expect(top, `#${id} is off screen`).toBeLessThan(
        await page.evaluate(() => window.innerHeight),
      )
    }
    await page.locator('#demonstration a[href="/demo/"]').click()
    await expect(page).toHaveURL(/\/demo\/$/)
  })

  test('the calculator answers on the homepage and on the connection risk page', async ({
    page,
  }) => {
    for (const route of ['/', '/connection-risk/']) {
      await page.goto(route)
      if (route === '/') await page.locator('#connection-time summary').click()
      const [available, needed] = await page.locator('[data-buffer] input').all()
      await available?.fill('45')
      await needed?.fill('30')
      await expect(page.locator('[data-buffer] output')).toHaveText('15 minutes to spare.')
      await needed?.fill('60')
      await expect(page.locator('[data-buffer] output')).toContainText('15 minutes short.')
    }
  })

  test('the footer carries the §3.4 independence disclaimer as rendered text', async ({ page }) => {
    await page.goto('/')
    const disclaimer = page.locator('footer').getByText(INDEPENDENCE_OPENING, { exact: false })
    await expect(disclaimer).toBeVisible()
  })

  test('the demonstration is noindex and carries the §28 sentence with its labels', async ({
    page,
  }) => {
    await page.goto('/demo/')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
    expect(await page.locator('[data-provenance="demo"]').count()).toBeGreaterThan(0)
    await expect(page.locator('main')).toContainText(DEMO_SENTENCE)
  })
})
