import { chromium } from 'playwright'

// Získa React internal state z elementu
async function getReactState(page: any) {
  return page.evaluate(() => {
    function getReactFiber(el: any) {
      const key = Object.keys(el).find(k => k.startsWith('__reactFiber') || k.startsWith('__reactInternals'))
      return key ? el[key] : null
    }
    const meno = document.querySelector('#meno') as HTMLInputElement
    const fiber = getReactFiber(meno)
    if (!fiber) return { domValue: meno?.value, reactFiber: 'not found' }
    // Navigate up to find component state
    let f = fiber
    while (f) {
      if (f.memoizedState?.queue) {
        return { domValue: meno?.value, state: f.memoizedState.memoizedState }
      }
      f = f.return
    }
    return { domValue: meno?.value, state: 'not found in fiber' }
  })
}

;(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 100 })
  const page = await browser.newPage()

  await page.goto('http://localhost:3002/objednanie')
  await page.waitForLoadState('networkidle')
  await page.waitForSelector('#meno', { state: 'visible', timeout: 15000 })

  // Skúsime klasický locator.fill - Playwright ho mapuje na input events
  await page.locator('#meno').fill('Ján')
  await page.locator('#priezvisko').fill('Testovic')
  await page.locator('#email').fill('test@example.com')
  await page.locator('#telefon').fill('0900123456')

  const state = await getReactState(page)
  console.log('Po fill - React state:', JSON.stringify(state))

  // Skúsime ešte dispatchEvent po fill
  await page.evaluate(() => {
    ;['meno', 'priezvisko', 'email', 'telefon'].forEach(id => {
      const el = document.getElementById(id) as HTMLInputElement
      el.dispatchEvent(new Event('input', { bubbles: true }))
      el.dispatchEvent(new Event('change', { bubbles: true }))
    })
  })

  await page.waitForTimeout(300)
  const state2 = await getReactState(page)
  console.log('Po dispatchEvent - React state:', JSON.stringify(state2))

  await page.getByRole('button', { name: /Ďalej/i }).click()
  await page.waitForTimeout(1000)
  console.log('H2:', await page.textContent('h2'))

  await browser.close()
})()
