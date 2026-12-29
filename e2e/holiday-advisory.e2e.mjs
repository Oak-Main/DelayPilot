import { test, expect } from './harness.mjs'

const advisory = '/guides/holiday-weather-waivers-2026-12-22/'
const title = 'Havana travel waiver and Cuba airspace: December 29, 2026'

/** Read just one heading's text, stopping before the next heading of equal or greater rank. */
async function sectionText(main, name) {
  const heading = main.getByRole('heading', { name, exact: true })
  await expect(heading).toBeVisible()
  return heading.evaluate((element) => {
    const rank = Number(element.tagName.slice(1))
    const paragraphs = []
    for (let sibling = element.nextElementSibling; sibling; sibling = sibling.nextElementSibling) {
      if (/^H[1-6]$/.test(sibling.tagName) && Number(sibling.tagName.slice(1)) <= rank) break
      paragraphs.push(sibling.textContent ?? '')
    }
    return paragraphs.join(' ').replace(/\s+/g, ' ').trim()
  })
}

test('dated holiday advisory keeps carrier terms separate and remains discoverable', async ({
  page,
}) => {
  await page.goto('/guides/')
  await page.getByRole('link', { name: title }).click()
  await expect(page).toHaveURL(new RegExp(advisory + '$'))
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)

  const main = page.locator('main')
  await expect(main.locator('.prose h2').first()).toHaveText(
    'Cuba airspace disruption · December 28–29',
  )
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
    main.getByRole('heading', { name: 'JetBlue · Northeast Coastal Storm' }),
  ).toBeVisible()
  await expect(main).toContainText(
    'Customer notice airports: ALB, BWI, BOS, BDL, ISP, JFK, LGA, EWR, PHL, PVD, DCA, HPN, ORH.',
  )
  await expect(main).toContainText('Booked: before December 26, 2026.')
  await expect(main).toContainText(
    'Book the change: before the original flight’s scheduled departure.',
  )
  await expect(main).toContainText('Replacement travel: through December 31, 2026.')
  await expect(main).toContainText('Portland (PWM) is not in the customer notice.')
  await expect(main).toContainText('WXB6VFTK26')
  await expect(
    main.getByRole('heading', { name: 'Buffalo (BUF) · December 25 only' }),
  ).toBeVisible()
  await expect(main).toContainText('December 27 is the last replacement travel date')
  await expect(main).toContainText('BWI, BUF, ISP, LGA, ROC, DCA: December 22–26')
  await expect(main).toContainText(
    'PHL, PVD, PWM, RIC and Midwest — DSM, ICT, MCI, MSP, OMA: December 22–24',
  )
  await expect(main).toContainText('departing December 22–25 in original cabin and cities')
  await expect(main).toContainText('change and new departure by December 29')
  await expect(main).toContainText('booked before December 21; replacement through December 30')
  await expect(main).toContainText('booked before December 22; replacement through December 30')
  await expect(main).toContainText('does not by itself make a ticket refundable')
  await expect(
    page.getByRole('heading', { name: 'Air Canada: nonstop switch, not a weather waiver' }),
  ).toBeVisible()
  await expect(main).toContainText('may switch free to available nonstop Air Canada seats')
  await expect(main).toContainText('The voluntary notice did not mention a refund')

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  for (const url of [
    'https://www.faa.gov/air_traffic/publications/us_restrictions/KICZ_NOTAM_A0060_26_MUFH.pdf',
    'https://www.faa.gov/air_traffic/publications/us_restrictions/KICZ_NOTAM_A0061_26_MUFH.pdf',
    'https://www.fly.faa.gov/adv/adv_otherdis?adv_date=12282026&advn=79',
    'https://www.aa.com/web/i18n/travel-info/travel-alerts.html',
    'https://www.aa.com/i18n/travel-info/travel-alerts.html',
    'https://www.delta.com/us/en/advisories/airports/cuban-airspace-closure',
    'https://www.delta.com/us/en/advisories/airports/havana-airport-restrictions',
    'https://www.delta.com/us/en/advisories/weather-alerts/nor-easter-storm',
    'https://pro.delta.com/content/agency/us/en/news/exception-policy-archive.html',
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
    const duplicated =
      isJetBlue ||
      url.includes('exception-policy-archive') ||
      url.startsWith('https://www.southwest.com/')
    await expect(links).toHaveCount(duplicated ? 2 : 1)
    for (const link of await links.all()) {
      await expect(link).toBeVisible()
    }
  }
})

test('Cuba and Northeast updates preserve the FAA scope and each carrier-specific eligibility', async ({
  page,
}) => {
  await page.goto(advisory)
  const main = page.locator('main')

  const cuba = await sectionText(main, 'Cuba airspace disruption · December 28–29')
  expect(cuba).toMatch(/A0060\/26/)
  expect(cuba).toMatch(/14:35 UTC/)
  expect(cuba).toMatch(/6:35 a\.m\. PT/)
  expect(cuba).toMatch(/14:00 UTC/)
  expect(cuba).toMatch(/6 a\.m\. PT/)
  expect(cuba).toMatch(/A0061\/26/)
  expect(cuba).toMatch(/13:22 UTC \(5:22 a\.m\. PT\)/)
  expect(cuba).toMatch(/19:00 UTC \(11 a\.m\. PT\)/)
  expect(cuba).toMatch(/carrier waiver dates do not extend/i)
  expect(cuba).toMatch(/Havana FIR|Havana Flight Information Region/i)
  expect(cuba).toMatch(/U\.S\. civil flight operations/i)
  expect(cuba).toMatch(/FAA-approved exceptions/)
  expect(cuba).toMatch(/(?:all altitudes|every altitude)/)
  expect(cuba).toMatch(/later notices/)
  expect(cuba).toMatch(
    /not (?:a |an )?(?:universal |general )?(?:passenger entry|entry|border) (?:closure|ban)/i,
  )

  const aa = await sectionText(main, 'American Airlines · Cuban airspace')
  expect(aa).toContain('CMW, CCS, HAV, HOG, MAR, OCJ, SNU, SCU, TQO, VRA')
  expect(aa).toMatch(/ticket bought by December 27(?:, 2026)?/i)
  expect(aa).toMatch(/Original travel: December 28–29(?:, 2026)?/i)
  expect(aa).toMatch(/Change by: December 29(?:, 2026)?/i)
  expect(aa).toMatch(/replacement travel through January 1(?:, 2027)?/i)
  expect(aa).toMatch(/same origin and destination cities/i)
  expect(aa).toMatch(/same cabin/i)
  expect(aa).toMatch(/(?:fare )?difference/i)

  const hav = await sectionText(main, 'Delta Air Lines · Havana airport restrictions')
  expect(hav).toContain('HAV only')
  expect(hav).not.toMatch(/GCM|KIN|MBJ/)
  expect(hav).toContain('December 29, 2026–January 8, 2027')
  expect(hav).toContain('ticket issued by December 29, 2026')
  expect(hav).toContain('Change and new departure by: January 15, 2027')
  expect(hav).toMatch(/refund or eCredit/i)
  expect(hav).toMatch(/same[- ]cabin/i)

  const delta = await sectionText(main, 'Delta Air Lines · Cuban airspace')
  expect(delta).toContain('GCM, KIN, MBJ only')
  expect(delta).toContain('HAV is not in this bulletin')
  expect(delta).toContain('December 28, 2026 (passenger notice)')
  expect(delta).toContain('Agency bulletin 2 (December 29, 11:44 a.m. ET)')
  expect(delta).toContain('December 29 ticket cutoff')
  expect(delta).toMatch(/ticket issued by December 28(?:, 2026)?/i)
  expect(delta).toMatch(/Original travel: December 29–30(?:, 2026)?/i)
  expect(delta).toMatch(/Change and new departure by: January 2(?:, 2027)?/i)
  expect(delta).toMatch(/DL006|006 ticket stock|006 tickets/)
  expect(delta).toMatch(/same[- ]cabin/i)
  expect(delta).toMatch(/inventory|booking[- ]class/i)
  expect(delta).toMatch(/Voluntary cancellation.*eCredit/i)
  expect(delta).toMatch(/separate refund rules may apply/i)

  const southwest = await sectionText(main, 'Southwest Airlines · Cuban airspace')
  expect(southwest).toContain('AUA, CUN, GCM, HAV, MBJ, SJO')
  expect(southwest).toMatch(/December 28(?:, 2026)?(?: only)?/)
  expect(southwest).toMatch(/only significantly delayed or cancell?ed reservations qualify/i)
  expect(southwest).toMatch(/(?:rebook|rebooking).*(?:standby|stand by)/i)
  expect(southwest).toMatch(/14 days/)
  expect(southwest).toMatch(/same[- ](?:city[- ]pair|origin and destination)/i)
  expect(southwest).toMatch(/without an airfare increase|without paying a change in airfare/i)
  expect(southwest).toMatch(/broader Nor’easter waiver does not apply here/i)

  const deltaNe = await sectionText(main, 'Delta Air Lines · Nor’easter')
  expect(deltaNe).toMatch(/December 28–29(?:, 2026)?/)
  expect(deltaNe).toMatch(/December 27(?:, 2026)?/)
  expect(deltaNe).toMatch(/10:34 p\.m\. ET/)
  expect(deltaNe).toMatch(/December 31(?:, 2026)?/)
  expect(deltaNe).toMatch(/consumer/i)
  expect(deltaNe).toMatch(/agency/i)
  expect(deltaNe).toMatch(/DL006|006 ticket stock|006 tickets/)
  expect(deltaNe).toMatch(/same[- ]cabin/i)
  expect(deltaNe).toMatch(/inventory|booking[- ]class/i)
  expect(deltaNe).toMatch(/voluntary cancellation.*eCredit/i)

  const jetBlue = await sectionText(main, 'JetBlue · Northeast Coastal Storm')
  expect(jetBlue).toContain(
    'Customer notice airports: ALB, BWI, BOS, BDL, ISP, JFK, LGA, EWR, PHL, PVD, DCA, HPN, ORH.',
  )
  expect(jetBlue).toContain('Portland (PWM) is not in the customer notice.')
  expect(jetBlue).toContain('WXB6VFTK26')
  expect(jetBlue).toContain('stock (279)')
  expect(jetBlue).toContain('December 28–29, 2026')
  expect(jetBlue).toContain('before December 26, 2026')
  expect(jetBlue).toContain('through December 31, 2026')
})

test('dated advisories say they expired and leave the homepage after their travel dates', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2027-01-09T12:00:00Z'))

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
  await page.clock.setFixedTime(new Date('2027-01-08T16:00:00Z'))
  await page.goto('/')
  await expect(link).toBeVisible()
  await expect(link).toHaveText(title)
  await expect(link.locator('xpath=ancestor::li[1]')).toContainText('Cuba')
  await expect(link.locator('xpath=ancestor::li[1]')).toHaveAttribute(
    'data-dp-ends',
    String(Date.parse('2027-01-09T10:00:00Z')),
  )
  await page.clock.setFixedTime(new Date('2027-01-09T09:59:59Z'))
  await page.reload()
  await expect(link).toBeVisible()
  await page.goto(advisory)
  await expect(page.getByText('Expired: these travel dates have passed')).toBeHidden()
  await page.clock.setFixedTime(new Date('2027-01-09T10:00:00Z'))
  await page.reload()
  await expect(page.getByText('Expired: these travel dates have passed')).toBeVisible()
  await page.goto('/')
  await expect(link).toBeHidden()
})
