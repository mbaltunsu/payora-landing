// QA helper: node qa/shot.mjs <out.png> [scrollY] [width] [height] [waitMs] [fullpage]
import { chromium } from 'playwright'

const [out = '/tmp/payora_qa/shot.png', scrollY = '0', width = '1440', height = '900', waitMs = '2200', fullpage = ''] =
  process.argv.slice(2)

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: +width, height: +height } })
await page.goto('http://localhost:5173', { waitUntil: 'networkidle' })
if (+scrollY > 0) {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), +scrollY)
}
await page.waitForTimeout(+waitMs)
await page.screenshot({ path: out, fullPage: fullpage === 'full' })
await browser.close()
console.log('saved', out)
