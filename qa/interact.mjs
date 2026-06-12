// Interaction + reduced-motion + locale QA
import { chromium } from 'playwright'

const browser = await chromium.launch()

// 1) interactions at desktop
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 950 } })
  await page.goto('http://localhost:5173/?nolenis', { waitUntil: 'networkidle' })

  // FAQ: open second item
  await page.locator('#faq button[aria-expanded]').nth(1).click()
  await page.waitForTimeout(700)
  await page.locator('#faq').scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  await page.screenshot({ path: '/tmp/payora_qa/int_faq_open.png' })

  // form: empty submit -> errors
  await page.locator('#apply button[type="submit"]').click()
  await page.waitForTimeout(400)
  await page.locator('#apply').scrollIntoViewIfNeeded()
  await page.waitForTimeout(700)
  await page.screenshot({ path: '/tmp/payora_qa/int_form_errors.png' })

  // form: fill + submit -> success
  await page.fill('#cta-name', 'Bengi Can')
  await page.fill('#cta-email', 'bengi@firma.com')
  await page.fill('#cta-phone', '0532 000 00 00')
  await page.fill('#cta-company', 'Firma A.Ş.')
  await page.locator('#apply button[type="submit"]').click()
  await page.waitForTimeout(700)
  await page.screenshot({ path: '/tmp/payora_qa/int_form_success.png' })

  // locale -> EN, hero
  await page.locator('header button:has-text("EN")').click()
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(1600)
  await page.screenshot({ path: '/tmp/payora_qa/int_hero_en.png' })
  await page.close()
}

// 2) reduced motion: showcase static fallback
{
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 950 } })
  const page = await ctx.newPage()
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' })
  await page.locator('#showcase').scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  await page.screenshot({ path: '/tmp/payora_qa/int_reduced_showcase.png' })
  await ctx.close()
}

// 3) mobile 390 sweep
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await page.goto('http://localhost:5173/?nolenis', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1800)
  await page.screenshot({ path: '/tmp/payora_qa/m_hero.png' })
  for (const id of ['methods', 'fast', 'qr', 'fiscal', 'payouts', 'feed', 'developers', 'apply']) {
    await page.evaluate((id) => {
      const el = document.getElementById(id)
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 40, behavior: 'instant' })
    }, id)
    await page.waitForTimeout(1500)
    await page.screenshot({ path: `/tmp/payora_qa/m_${id}.png` })
  }
  // showcase mid-phase on mobile
  await page.evaluate(() => {
    const runway = document.querySelector('#showcase > div')
    const rect = runway.getBoundingClientRect()
    window.scrollTo({ top: rect.top + window.scrollY + 0.5 * (rect.height - window.innerHeight), behavior: 'instant' })
  })
  await page.waitForTimeout(1500)
  await page.screenshot({ path: '/tmp/payora_qa/m_showcase.png' })
  // mobile menu
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(600)
  await page.locator('header button[aria-label="Menü"]').click()
  await page.waitForTimeout(500)
  await page.screenshot({ path: '/tmp/payora_qa/m_menu.png' })
  await page.close()
}

await browser.close()
console.log('interaction QA done')
