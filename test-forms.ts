import { chromium } from 'playwright'

const BASE = 'http://localhost:3002'

// React controlled inputs potrebujú dispatchEvent po fill
async function fillInput(page: any, selector: string, value: string) {
  await page.locator(selector).fill(value)
  await page.evaluate((sel: string) => {
    const el = document.querySelector(sel) as HTMLInputElement
    el?.dispatchEvent(new Event('input', { bubbles: true }))
    el?.dispatchEvent(new Event('change', { bubbles: true }))
  }, selector)
}

async function testBookingForm() {
  const browser = await chromium.launch({ headless: false, slowMo: 200 })
  const page = await browser.newPage()

  console.log('\n=== TEST 1: Booking formulár ===')
  await page.goto(`${BASE}/objednanie`)
  await page.waitForLoadState('networkidle')
  await page.waitForSelector('#meno', { state: 'visible', timeout: 15000 })

  // Krok 1
  await fillInput(page, '#meno',       'Ján')
  await fillInput(page, '#priezvisko', 'Testovič')
  await fillInput(page, '#email',      'test@example.com')
  await fillInput(page, '#telefon',    '0900123456')

  await page.getByRole('button', { name: /Ďalej/i }).click()
  await page.waitForSelector('#sluzba', { state: 'visible', timeout: 10000 })
  console.log('  ✓ Krok 1 OK')

  // Krok 2
  await page.locator('#sluzba').selectOption('Dentálna hygiena')

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const dateStr = tomorrow.toISOString().split('T')[0]
  await fillInput(page, '#datum', dateStr)

  // Klikni na časový slot
  await page.locator('button:has-text("08:00")').first().click()

  await page.getByRole('button', { name: /Ďalej/i }).click()
  await page.waitForSelector('textarea', { state: 'visible', timeout: 10000 })
  console.log('  ✓ Krok 2 OK')

  // Krok 3
  await page.locator('textarea').fill('Testovacia objednávka cez Playwright.')
  // Checkbox je sr-only – klikneme na jeho label alebo force
  await page.locator('input[type="checkbox"]').check({ force: true })

  console.log('  Odosielam booking formulár...')
  const [response] = await Promise.all([
    page.waitForResponse((r: any) => r.url().includes('/api/booking'), { timeout: 15000 }),
    page.click('button[type="submit"]'),
  ])

  const status = response.status()
  const body = await response.json()
  if (status === 200 && body.ok) {
    console.log('  ✓ Booking API OK – email odoslaný')
  } else {
    console.error('  ✗ Booking API zlyhalo:', status, body)
  }

  await page.waitForSelector('text=Ďakujeme', { timeout: 8000 })
  console.log('  ✓ Success screen zobrazený')

  await browser.close()
}

async function testKontaktForm() {
  const browser = await chromium.launch({ headless: false, slowMo: 200 })
  const page = await browser.newPage()

  console.log('\n=== TEST 2: Kontaktný formulár ===')
  await page.goto(`${BASE}/kontakt`)
  await page.waitForLoadState('networkidle')
  await page.waitForSelector('input[type="text"]', { state: 'visible', timeout: 15000 })

  await fillInput(page, 'input[type="text"]',  'Ján Testovič')
  await fillInput(page, 'input[type="email"]', 'test@example.com')
  await page.locator('textarea').fill('Testovacia správa cez Playwright.')

  console.log('  Odosielam kontaktný formulár...')
  const [response] = await Promise.all([
    page.waitForResponse((r: any) => r.url().includes('/api/kontakt'), { timeout: 15000 }),
    page.getByRole('button', { name: /Odoslať/i }).click(),
  ])

  const status = response.status()
  const body = await response.json()
  if (status === 200 && body.ok) {
    console.log('  ✓ Kontakt API OK – email odoslaný')
  } else {
    console.error('  ✗ Kontakt API zlyhalo:', status, body)
  }

  await page.waitForSelector('text=Ďakujeme', { timeout: 8000 })
  console.log('  ✓ Success screen zobrazený')

  await browser.close()
}

;(async () => {
  try {
    await testBookingForm()
    await testKontaktForm()
    console.log('\n✓ Všetky testy prešli – emaily odoslané cez Resend\n')
  } catch (err) {
    console.error('\n✗ Test zlyhal:', err)
    process.exit(1)
  }
})()
