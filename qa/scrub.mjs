// Scrub the pinned showcase: node qa/scrub.mjs <fraction> <out.png>
import { chromium } from 'playwright'

const [frac = '0.15', out = '/tmp/payora_qa/scrub.png'] = process.argv.slice(2)

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5173/?nolenis', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)

const y = await page.evaluate((f) => {
  const runway = document.querySelector('#showcase > div')
  const rect = runway.getBoundingClientRect()
  const top = rect.top + window.scrollY
  return top + f * (rect.height - window.innerHeight)
}, +frac)

await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y)
await page.waitForTimeout(1400)
const actual = await page.evaluate(() => window.scrollY)
await page.screenshot({ path: out })
await browser.close()
console.log('saved', out, 'target', Math.round(y), 'actual', Math.round(actual))
