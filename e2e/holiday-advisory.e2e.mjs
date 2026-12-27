import { test, expect } from './harness.mjs'

const advisory = '/guides/holiday-weather-waivers-2026-12-22/'
const title = 'Holiday weather waivers: five airlines, December 26, 2026'

test('dated holiday advisory keeps carrier terms separate and remains discoverable', async ({
  page,
}) => {
  await page.goto('/guides/')
  await page.getByRole('link', { name: title }).click()
  await expect(page).toHaveURL(new RegExp(advisory + '$'))
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)

  const main = page.locator('main')
  await expect(
    main.getByRole('heading', { name: 'San Diego (SAN) airport access · December 28 only' }),
  ).toBeVisible()
  await expect(main).toContainText('4 a.m.–2 p.m. PT')
  await expect(main).toContainText('routes 992 and 923')
  await expect(main).toContainText('from Broadway through Hawthorn')
  await expect(main).toContainText('Pacific Highway & Grape Street or Broadway & Kettner Boulevard')
  await expect(main).toContainText('Old Town Transit Center with Terminals 1 and 2')
  await expect(main).toContainText('not a downtown shuttle')
  await expect(main).toContainText(
    'Ground access only, not a flight delay, cancellation or airline waiver',
  )
  await expect(main).toContainText('Allow extra time')
  await expect(main).toContainText('during and after this window')
  await expect(main).toContainText('stock (279)')
  await expect(
    main.getByRole('heading', { name: 'Northeast Coastal Storm · December 28–29' }),
  ).toBeVisible()
  await expect(main).toContainText(
    'Customer notice airports: ALB, BOS, BDL, ISP, JFK, LGA, EWR, PHL, PVD, HPN, ORH.',
  )
  await expect(main).toContainText('Booked: before December 26, 2026.')
  await expect(main).toContainText(
    'Book the change: before the original flight’s scheduled departure.',
  )
  await expect(main).toContainText('Replacement travel: through December 31, 2026.')
  await expect(main).toContainText(
    'Portland (PWM) is listed in the agency terms but not in the customer notice.',
  )
  await expect(main).toContainText('WXB6VFTK26')
  await expect(
    main.getByRole('heading', { name: 'Buffalo (BUF) · December 25 only' }),
  ).toBeVisible()
  await expect(main).toContainText('December 27 is the last replacement travel date')
  await expect(main).toContainText('BWI, BUF, ISP, LGA, ROC, DCA: December 22–26')
  await expect(main).toContainText('PHL, PVD, PWM, RIC: December 22–24')
  await expect(main).toContainText('departing December 22–25, 2026')
  await expect(main).toContainText('begin the new trip by: December 29, 2026')
  await expect(main).toContainText('before Monday, December 21, 2026')
  await expect(main).toContainText('before Tuesday, December 22, 2026')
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
    'https://www.jetblue.com/travel-agents/travel-agent-waiver-codes',
    'https://www.southwest.com/travel-advisory/',
    'https://www.united.com/en/us/fly/travel/trip-planning/travel-alerts.html',
    'https://www.aircanada.com/ca/en/aco/home/fly/flight-information/flight-disruption-guide.html?advisory=holiday-rebooking',
    'https://www.sdmts.com/getting-around/alerts-detours',
    'https://www.san.org/before-you-go-travel-tips/public-transportation/',
  ]) {
    const links = page.locator(`#article-sources-list a[href="${url}"]`)
    const isJetBlue = url.startsWith('https://www.jetblue.com/')
    await expect(links).toHaveCount(isJetBlue ? 2 : 1)
    for (const link of await links.all()) {
      await expect(link).toBeVisible()
    }
  }
})

test('dated advisories say they expired and leave the homepage after their travel dates', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2026-12-31T12:00:00Z'))

  for (const path of [advisory, '/guides/seattle-weather-waivers-2026-12-21/']) {
    await page.goto(path)
    await expect(page.getByText('Expired: these travel dates have passed')).toBeVisible()
  }

  await page.goto('/')
  await expect(
    page.locator('#guides a[href="/guides/saving-receipts-and-evidence/"]'),
  ).toBeVisible()
  await expect(page.locator(`#guides a[href="${advisory}"]`)).toBeHidden()
  await expect(page.locator('#guides a[href*="seattle-weather"]')).toBeHidden()

  await page.goto('/guides/')
  await expect(page.getByText('Expired: these travel dates have passed')).toHaveCount(2)
})

test('homepage follows original travel dates, not replacement deadlines', async ({ page }) => {
  const link = page.locator(`#guides a[href="${advisory}"]`)
  await page.clock.setFixedTime(new Date('2026-12-29T16:00:00Z'))
  await page.goto('/')
  await expect(link).toBeVisible()
  await expect(page.locator('#guides')).toContainText('December 28–29, 2026')
  await expect(link.locator('xpath=ancestor::li[1]')).toHaveAttribute(
    'data-dp-ends',
    String(Date.parse('2026-12-30T10:00:00Z')),
  )
  await page.clock.setFixedTime(new Date('2026-12-30T09:59:59Z'))
  await page.reload()
  await expect(link).toBeVisible()
  await page.clock.setFixedTime(new Date('2026-12-30T10:00:00Z'))
  await page.reload()
  await expect(link).toBeHidden()
})
