import { expect, test } from '@playwright/test'
import { argosScreenshot } from '@argos-ci/playwright'

// Keep the pilot at six scenes / twelve images. The H1 identifies each real page.
const PAGES = [
  ['home', '/', 'Stay ahead of flight disruptions.'],
  ['about', '/about/', 'About DelayPilot'],
  ['advertising-policy', '/advertising-policy/', 'Advertising policy'],
  ['affiliate-disclosure', '/affiliate-disclosure/', 'Affiliate disclosure'],
  ['connection-risk', '/connection-risk/', 'Connection risk'],
  ['data-sources', '/data-sources/', 'Data sources'],
]

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]

// Hide third-party placements and explicitly marked volatile regions only.
// Reviewed dates and source/provenance labels stay visible for baseline review.
// `.dp-ad-slot`, `.dpp-ad` and `[data-ad-placement]` are this site's own ad containers
// (packages/ui AdSlot and AdSlotShell).
const HIDE_CSS = `
  ins.adsbygoogle, [id^="google_ads"], [id^="div-gpt-ad"], [data-ad-slot],
  .dp-ad-slot, .dpp-ad, [data-ad-placement],
  iframe, [data-visual-test="transparent"] { visibility: hidden !important; }
`

// A fixed "today", so anything that reads the clock renders the same on every run.
const FIXED_NOW = new Date('2026-12-01T12:00:00Z')

for (const [name, path, heading] of PAGES) {
  test(`${name} (${path})`, async ({ page, baseURL }) => {
    await page.clock.setFixedTime(FIXED_NOW)
    // Only the local build is loaded: analytics, ads and other third-party requests are blocked.
    const origin = new URL(baseURL).origin
    await page.route('**/*', (route) =>
      new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
    )
    const response = await page.goto(path, { waitUntil: 'networkidle' })
    expect(response?.status(), `${path} must serve the real page`).toBe(200)
    await expect(page).toHaveURL(new URL(path, baseURL).href)
    await argosScreenshot(page, name, {
      viewports: VIEWPORTS,
      argosCSS: HIDE_CSS,
      // Argos calls this for each viewport, preserving the existing image names.
      beforeScreenshot: async () => {
        const h1 = page.getByRole('heading', { level: 1 })
        await expect(h1).toBeVisible()
        await expect(h1).toHaveText(heading)
        const { width, contentWidth } = await page.locator('html').evaluate((html) => ({
          width: html.clientWidth,
          contentWidth: Math.max(html.scrollWidth, html.ownerDocument.body.scrollWidth),
        }))
        expect(contentWidth, `${path} overflows at ${width}px`).toBeLessThanOrEqual(width + 1)
      },
    })
  })
}
