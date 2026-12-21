import { test, expect } from './harness.mjs'

const advisory = '/guides/seattle-weather-waivers-2026-12-21/'

test('dated Seattle advisory separates carrier terms and remains discoverable', async ({
  page,
}) => {
  await page.goto('/guides/')
  await page
    .getByRole('link', { name: 'Seattle weather waivers: Alaska and Delta, December 21, 2026' })
    .click()
  await expect(page).toHaveURL(new RegExp(advisory + '$'))
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Seattle weather waivers: Alaska and Delta, December 21, 2026',
  )

  const alaska = page
    .getByRole('heading', { name: 'Alaska Airlines: Seattle weather waiver' })
    .locator('xpath=following-sibling::ul[1]')
  const delta = page
    .getByRole('heading', { name: 'Delta Air Lines: Seattle weather waiver' })
    .locator('xpath=following-sibling::ul[1]')
  await expect(alaska).toContainText('December 20–22, 2026')
  await expect(alaska).toContainText('complete the new trip by December 25, 2026')
  await expect(delta).toContainText('December 20–21, 2026')
  await expect(delta).toContainText('depart on the new trip by December 24, 2026')

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  await expect(
    page.locator('a[href="https://www.alaskaair.com/content/advisories/travel-advisories"]'),
  ).toBeVisible()
  await expect(
    page.locator(
      'a[href="https://www.delta.com/us/en/advisories/weather-alerts/seattle-weather-flexibility"]',
    ),
  ).toBeVisible()
})
