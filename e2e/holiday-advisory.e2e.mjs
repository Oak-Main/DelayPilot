import { test, expect } from './harness.mjs'

const advisory = '/guides/holiday-weather-waivers-2026-12-22/'
const title = 'Holiday weather waivers: four airlines, December 22, 2026'

test('dated holiday advisory keeps carrier terms separate and remains discoverable', async ({
  page,
}) => {
  await page.goto('/guides/')
  await page.getByRole('link', { name: title }).click()
  await expect(page).toHaveURL(new RegExp(advisory + '$'))
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)

  const main = page.locator('main')
  await expect(main).toContainText('through December 25, 2026')
  await expect(main).toContainText('before Monday, December 21, 2026')
  await expect(main).toContainText('through Wednesday, December 30, 2026')
  await expect(main).toContainText('does not by itself make a ticket refundable')
  await expect(
    page.getByRole('heading', { name: 'Air Canada: nonstop switch, not a weather waiver' }),
  ).toBeVisible()
  await expect(main).toContainText('It does not depend on weather or a disrupted flight')

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  for (const url of [
    'https://www.aa.com/i18n/travel-info/travel-alerts.html',
    'https://www.delta.com/us/en/advisories/weather-alerts/northeast-mid-atlantic-severe-weather',
    'https://www.delta.com/us/en/advisories/weather-alerts/severe-weather-southeast-midwest-united-states',
    'https://www.jetblue.com/travel-alerts',
    'https://www.southwest.com/travel-advisory/',
    'https://www.aircanada.com/ca/en/aco/home/fly/flight-information/flight-disruption-guide.html?advisory=holiday-rebooking',
  ]) {
    await expect(page.locator(`a[href="${url}"]`)).toBeVisible()
  }
})
