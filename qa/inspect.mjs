import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5173/?nolenis', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
const y = await page.evaluate(() => {
  const runway = document.querySelector('#showcase > div')
  const rect = runway.getBoundingClientRect()
  return rect.top + window.scrollY + 0.88 * (rect.height - window.innerHeight)
})
await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y)
await page.waitForTimeout(1200)
const info = await page.evaluate(() => {
  const phone = document.querySelector('#showcase .sticky .mx-auto > div') // PhoneFrame root
  const screens = [...document.querySelectorAll('#showcase .sticky [class*="inset-\\[10px\\]"] > div')]
  return {
    scrollY: window.scrollY,
    screenCount: screens.length,
    ops: screens.map((s) => ({ cls: s.className.slice(0, 40), op: getComputedStyle(s).opacity, transform: getComputedStyle(s).transform })),
    phoneFound: !!phone,
  }
})
console.log(JSON.stringify(info, null, 1))
await browser.close()
