// Capture each section: node qa/sections.mjs [width]
import { chromium } from 'playwright'

const width = +(process.argv[2] ?? 1440)
const ids = process.argv[3]?.split(',') ?? [
  'fast', 'qr', 'fiscal', 'payouts', 'feed', 'developers', 'faq', 'apply',
]

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width, height: 950 } })
await page.goto('http://localhost:5173/?nolenis', { waitUntil: 'networkidle' })
await page.waitForTimeout(500)

for (const id of ids) {
  await page.evaluate((id) => {
    const el = document.getElementById(id)
    const y = el.getBoundingClientRect().top + window.scrollY - 60
    window.scrollTo({ top: Math.max(0, y), behavior: 'instant' })
  }, id)
  await page.waitForTimeout(1900)
  await page.screenshot({ path: `/tmp/payora_qa/sec_${id}_${width}.png` })
  console.log(`sec_${id}_${width}.png`)
}
await browser.close()
