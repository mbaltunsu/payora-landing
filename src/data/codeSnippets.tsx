import type { ReactNode } from 'react'

/* Hand-tokenized snippets — no syntax highlighter dependency. */

const c = {
  cmd: 'text-turquoise-bright',
  flag: 'text-aqua',
  str: 'text-sand',
  key: 'text-turquoise-soft',
  punct: 'text-white/40',
  kw: 'text-coral',
  fn: 'text-aqua',
  plain: 'text-white/85',
  comment: 'text-white/35',
}

function T({ k, children }: { k: keyof typeof c; children: ReactNode }) {
  return <span className={c[k]}>{children}</span>
}

export const curlLines: ReactNode[] = [
  <>
    <T k="cmd">curl</T> <T k="plain">https://api.payora.com.tr/v1/payments</T> <T k="punct">\</T>
  </>,
  <>
    {'  '}<T k="flag">-H</T> <T k="str">"Authorization: Bearer sk_live_••••"</T> <T k="punct">\</T>
  </>,
  <>
    {'  '}<T k="flag">-d</T> <T k="key">amount</T><T k="punct">=</T><T k="str">124750</T> <T k="punct">\</T>
  </>,
  <>
    {'  '}<T k="flag">-d</T> <T k="key">currency</T><T k="punct">=</T><T k="str">TRY</T> <T k="punct">\</T>
  </>,
  <>
    {'  '}<T k="flag">-d</T> <T k="key">method</T><T k="punct">=</T><T k="str">fast</T> <T k="punct">\</T>
  </>,
  <>
    {'  '}<T k="flag">-d</T> <T k="key">fiscalize</T><T k="punct">=</T><T k="str">true</T>
  </>,
]

export const curlText = `curl https://api.payora.com.tr/v1/payments \\
  -H "Authorization: Bearer sk_live_••••" \\
  -d amount=124750 \\
  -d currency=TRY \\
  -d method=fast \\
  -d fiscalize=true`

export const jsText = `import Payora from '@payora/node';

const payora = new Payora('sk_live_••••');

const payment = await payora.payments.create({
  amount: 124750, // ₺1.247,50
  currency: 'TRY',
  method: 'fast',
  fiscalize: true, // e-Arşiv otomatik
});`

export const jsLines: ReactNode[] = [
  <>
    <T k="kw">import</T> <T k="plain">Payora</T> <T k="kw">from</T> <T k="str">'@payora/node'</T>
    <T k="punct">;</T>
  </>,
  <></>,
  <>
    <T k="kw">const</T> <T k="plain">payora</T> <T k="punct">=</T> <T k="kw">new</T>{' '}
    <T k="fn">Payora</T>
    <T k="punct">(</T>
    <T k="str">'sk_live_••••'</T>
    <T k="punct">);</T>
  </>,
  <></>,
  <>
    <T k="kw">const</T> <T k="plain">payment</T> <T k="punct">=</T> <T k="kw">await</T>{' '}
    <T k="plain">payora</T>
    <T k="punct">.</T>
    <T k="plain">payments</T>
    <T k="punct">.</T>
    <T k="fn">create</T>
    <T k="punct">(&#123;</T>
  </>,
  <>
    {'  '}<T k="key">amount</T><T k="punct">:</T> <T k="str">124750</T><T k="punct">,</T>{' '}
    <T k="comment">// ₺1.247,50</T>
  </>,
  <>
    {'  '}<T k="key">currency</T><T k="punct">:</T> <T k="str">'TRY'</T><T k="punct">,</T>
  </>,
  <>
    {'  '}<T k="key">method</T><T k="punct">:</T> <T k="str">'fast'</T><T k="punct">,</T>
  </>,
  <>
    {'  '}<T k="key">fiscalize</T><T k="punct">:</T> <T k="plain">true</T><T k="punct">,</T>{' '}
    <T k="comment">// e-Arşiv otomatik</T>
  </>,
  <>
    <T k="punct">&#125;);</T>
  </>,
]
