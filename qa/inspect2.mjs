import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5173/?nolenis', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
const target = await page.evaluate(() => {
  const rect = document.querySelector('#showcase > div').getBoundingClientRect()
  return rect.top + window.scrollY + 0.88 * (rect.height - window.innerHeight)
})
// stepwise: 30 steps with mouse wheel-ish increments
for (let i = 1; i <= 30; i++) {
  await page.evaluate((y) => window.scrollTo(0, y), (target * i) / 30
  )
  await page.waitForTimeout(40)
}
await page.waitForTimeout(900)
const info = await page.evaluate(() => {
  const screens = [...document.querySelectorAll('#showcase .sticky [class*="inset-\\[10px\\]"] > div')]
  return { scrollY: window.scrollY, ops: screens.map((s) => getComputedStyle(s).opacity) }
})
console.log(JSON.stringify(info))
await page.screenshot({ path: '/tmp/payora_qa/phase3c.png' })
await browser.close()
