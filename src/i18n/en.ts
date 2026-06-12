import type { Dict } from './tr'

export const en: Dict = {
  nav: {
    products: 'Products',
    fast: 'FAST',
    qr: 'QR',
    developers: 'Developers',
    pricing: 'How It Works',
    login: 'Dashboard',
    apply: 'Get Started',
    skipToContent: 'Skip to content',
  },

  hero: {
    badge: '2,400+ businesses collect payments with Payora',
    titleA: 'Türkiye’s next-generation',
    titleAccent: 'payment infrastructure',
    subtitle:
      'Accept payments online and in-store with a single integration, settle in seconds via FAST, and issue e-Invoices automatically. Connected to every Turkish bank.',
    ctaPrimary: 'Get Started',
    ctaSecondary: 'Read the Docs',
    stats: [
      { value: 99.99, suffix: '%', label: 'Uptime' },
      { value: 18, suffix: '', label: 'Bank integrations' },
      { value: 3, prefix: '<', suffix: 's', label: 'FAST transfer' },
    ],
  },

  banks: {
    eyebrow: 'Bank network',
    title: 'Every Turkish bank,',
    titleAccent: 'one agreement',
  },

  methods: {
    eyebrow: 'Payment channels',
    title: 'Let customers pay',
    titleAccent: 'however they like',
    subtitle:
      'More payment methods, fewer abandoned carts. Every channel reconciled in a single dashboard.',
    items: [
      {
        title: 'Online Payments',
        desc: 'Card payments on your site or app via virtual POS. 3D Secure 2.0 built in.',
      },
      {
        title: 'Payment Links',
        desc: 'Send a link over WhatsApp, SMS or email. No website required.',
      },
      {
        title: 'TR QR (Karekod)',
        desc: 'Customers scan with their phone and pay through their own banking app.',
      },
      {
        title: 'Instant via FAST',
        desc: 'Transfers land on your IBAN instantly, 24/7. Waiting for EFT hours is history.',
      },
      {
        title: 'Recurring Billing',
        desc: 'Subscriptions and installments charge automatically — you just watch.',
      },
      {
        title: 'In-store Payments',
        desc: 'QR or NFC tag at checkout. Collect payments with zero terminal investment.',
      },
    ],
  },

  showcase: {
    eyebrow: 'Payment experience',
    title: 'A payment journey over',
    titleAccent: 'in three seconds',
    phases: [
      {
        title: 'One-screen checkout',
        desc: 'Saved cards, installments and FAST in a single form. Customers don’t think — they pay.',
      },
      {
        title: 'Scan the QR',
        desc: 'TR Karekod works with every banking app. Lower fees than card payments.',
      },
      {
        title: 'Money lands instantly',
        desc: 'With FAST the amount hits your IBAN in seconds. Midnight, holidays, weekends — no difference.',
      },
    ],
  },

  fast: {
    eyebrow: 'FAST — Instant and Continuous Transfer of Funds',
    title: 'Waiting for EFT',
    titleAccent: 'is history',
    subtitle:
      'With the central bank’s FAST rails, your collections settle in seconds. Business hours don’t exist.',
    timerLabel: 'Average transfer time',
    compare: {
      eft: {
        title: 'The old way: EFT',
        rows: ['Business hours only', 'Can slip to next day', 'Closed on weekends'],
      },
      fast: {
        title: 'Payora + FAST',
        rows: ['24/7 — 365 days', 'Settled in seconds', 'Instant notification & reconciliation'],
      },
    },
    senderLabel: 'Customer',
    receiverLabel: 'Your account',
  },

  qr: {
    eyebrow: 'TR Karekod',
    title: 'Your QR code works',
    titleAccent: 'everywhere',
    subtitle:
      'On the counter, the table, a flyer, the courier’s bag… One QR, and customers pay with whichever bank they prefer.',
    points: [
      { title: 'Works with every bank', desc: 'Central bank TR Karekod standard — whatever app your customer uses.' },
      { title: 'Dynamic amounts', desc: 'Generate per-sale QR codes with the amount embedded. Mistyped totals: gone.' },
      { title: 'Zero hardware', desc: 'Print it or show it on screen. No POS device, no terminal, no setup.' },
    ],
    scanLabel: 'Hold closer to scan',
  },

  fiscal: {
    eyebrow: 'Fiscalization',
    title: 'Invoices that issue',
    titleAccent: 'themselves',
    subtitle:
      'Every successful payment generates your e-Archive invoice and files it with the tax authority automatically. No cash register, no paper rolls, no manual reconciliation.',
    badges: ['e-Invoice', 'e-Archive', 'Tax-authority compliant'],
    receipt: {
      title: 'PAYORA',
      merchant: 'Coffee Shop — Istanbul',
      items: [
        { name: 'Filter Coffee x2', amount: '₺180.00' },
        { name: 'Cheesecake', amount: '₺145.00' },
      ],
      subtotal: 'Subtotal',
      subtotalValue: '₺325.00',
      tax: 'VAT 20%',
      taxValue: '₺65.00',
      total: 'Total',
      totalValue: '₺390.00',
      footer: 'e-Archive Invoice — filed with GİB ✓',
    },
  },

  payouts: {
    eyebrow: 'Payouts',
    title: 'Split and settle',
    titleAccent: 'in one call',
    subtitle:
      'Running a marketplace? Collect, take your commission, and pay sellers out instantly over FAST. One API call.',
    splitLabel: 'Sample split — ₺1,000 sale',
    splits: [
      { label: 'Seller payout', pct: 85 },
      { label: 'Platform commission', pct: 10 },
      { label: 'Payora + bank', pct: 5 },
    ],
    nodes: {
      platform: 'Your platform',
      sellers: ['Seller A — TR42 ••• 318', 'Seller B — TR90 ••• 204', 'Seller C — TR15 ••• 877'],
    },
  },

  feed: {
    eyebrow: 'Live feed',
    title: 'Right now',
    titleAccent: 'on Payora',
    subtitle: 'Tens of thousands of transactions a day — each settled in seconds, each with its invoice.',
    methods: { fast: 'FAST', qr: 'TR QR', card: 'Card' },
    counters: [
      { value: 2400, suffix: '+', label: 'Merchants' },
      { value: 120, prefix: '₺', suffix: 'M+', label: 'Monthly volume' },
      { value: 99.99, suffix: '%', label: 'Uptime' },
      { value: 18, suffix: '', label: 'Bank integrations' },
    ],
  },

  dev: {
    eyebrow: 'Built for developers',
    title: 'Your first payment',
    titleAccent: 'before lunch is over',
    subtitle:
      'REST API, web and mobile SDKs, a sandbox environment and clear docs. Webhooks keep you posted on every event.',
    tabs: { curl: 'cURL', js: 'Node.js' },
    copy: 'Copy',
    copied: 'Copied ✓',
    sdks: ['React', 'iOS', 'Android', 'PHP', 'Python', '.NET'],
    docsCta: 'Open API Docs',
  },

  security: {
    eyebrow: 'Security & compliance',
    title: 'Security is',
    titleAccent: 'non-negotiable',
    items: [
      { title: 'Central Bank Licensed', desc: 'Authorized payment institution under Law No. 6493.' },
      { title: 'PCI DSS Level 1', desc: 'Card data stored under the highest certification level.' },
      { title: '3D Secure 2.0', desc: 'Smart routing balances security with approval rates.' },
      { title: 'KVKK Compliant', desc: 'Data stays in Türkiye, held to KVKK and GDPR standards.' },
    ],
  },

  steps: {
    eyebrow: 'Getting started',
    title: 'Start collecting',
    titleAccent: 'tomorrow',
    items: [
      { title: 'Apply online', desc: 'The form takes 5 minutes. No branch visits.' },
      { title: 'Upload documents', desc: 'A minimal list — tax plate and signature circular are enough.' },
      { title: 'Start collecting', desc: 'Approval typically takes 1 business day. API keys ready in your dashboard.' },
    ],
  },

  faq: {
    eyebrow: 'Questions',
    title: 'Frequently',
    titleAccent: 'asked',
    items: [
      {
        q: 'What are the commission rates?',
        a: 'Rates depend on your volume and industry. Card payments start at 1.79%; FAST and QR collections start at 0.99%. No fixed fees, no hidden costs.',
      },
      {
        q: 'When does money reach my account?',
        a: 'FAST and QR collections settle to your IBAN in seconds. Card payments settle next business day by default — instant settlement is available on request.',
      },
      {
        q: 'Do I need a cash register (ÖKC)?',
        a: 'No. Payora’s cloud fiscalization generates your e-Archive invoice on every payment and files it with the tax authority. No physical register, no paper rolls.',
      },
      {
        q: 'Which banks do you work with?',
        a: 'We integrate directly with 18 banks including Ziraat, İş Bankası, Garanti BBVA, Akbank and Yapı Kredi. One agreement covers the whole network.',
      },
      {
        q: 'How long does integration take?',
        a: 'Same day with ready-made e-commerce plugins; one to two developer days on average with the REST API. The sandbox is open before your application is even approved.',
      },
      {
        q: 'Can I accept foreign cards?',
        a: 'Yes. Beyond Visa, Mastercard and Troy, we support international cards and multiple currencies. Settlement reaches your account in TRY.',
      },
    ],
  },

  cta: {
    title: 'Set up your payment stack',
    titleAccent: 'today',
    subtitle: 'The application takes 5 minutes. Our team responds the same day.',
    form: {
      name: 'Full name',
      email: 'Work email',
      phone: 'Phone',
      company: 'Company name',
      submit: 'Submit Application',
      success: 'Application received! Our team will reach you within one business day.',
      required: 'This field is required',
    },
  },

  footer: {
    tagline: 'Türkiye’s payment infrastructure.',
    contact: 'Contact',
    phone: '+90 850 255 00 00',
    email: 'hello@payora.com.tr',
    product: 'Product',
    productLinks: ['Virtual POS', 'Payment Links', 'TR Karekod', 'Payouts'],
    company: 'Company',
    companyLinks: ['About', 'Careers', 'Press', 'Contact'],
    legal: 'Legal',
    legalLinks: ['Privacy (KVKK)', 'Cookie Policy', 'Terms of Service'],
    note: 'Payora Payment Services Inc. is a payment institution authorized by the Central Bank of the Republic of Türkiye under Law No. 6493.',
    rights: '© 2026 Payora Payment Services Inc.',
  },
}
