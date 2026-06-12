export const tr = {
  nav: {
    products: 'Ürünler',
    fast: 'FAST',
    qr: 'Karekod',
    developers: 'Geliştiriciler',
    pricing: 'Nasıl Çalışır',
    login: 'Panele Giriş',
    apply: 'Hemen Başvur',
    skipToContent: 'İçeriğe geç',
  },

  hero: {
    badge: '2.400+ işletme Payora ile tahsilat yapıyor',
    titleA: 'Türkiye’nin yeni nesil',
    titleAccent: 'ödeme altyapısı',
    subtitle:
      'Tek entegrasyonla online ve fiziksel ödeme alın, FAST ile saniyeler içinde transfer edin, e-Faturanızı otomatik kesin. Tüm Türk bankalarıyla.',
    ctaPrimary: 'Hemen Başvur',
    ctaSecondary: 'Dokümanları İncele',
    stats: [
      { value: 99.99, suffix: '%', label: 'Çalışma süresi' },
      { value: 18, suffix: '', label: 'Banka entegrasyonu' },
      { value: 3, prefix: '<', suffix: ' sn', label: 'FAST transfer' },
    ],
  },

  banks: {
    eyebrow: 'Banka ağı',
    title: 'Türkiye’nin tüm bankaları,',
    titleAccent: 'tek sözleşme',
  },

  methods: {
    eyebrow: 'Ödeme kanalları',
    title: 'Müşteriniz nasıl isterse',
    titleAccent: 'öyle ödesin',
    subtitle:
      'Daha fazla ödeme yöntemi, daha az terkedilmiş sepet. Tüm kanallar tek panelde toplanır.',
    items: [
      {
        title: 'Online Ödeme',
        desc: 'Sanal POS ile sitenizde veya uygulamanızda kartlı ödeme. 3D Secure 2.0 dahili.',
      },
      {
        title: 'Link ile Tahsilat',
        desc: 'WhatsApp, SMS veya e-posta ile ödeme linki gönderin. Web sitesi gerekmez.',
      },
      {
        title: 'TR Karekod',
        desc: 'Müşteri telefonuyla okutur, kendi bankasının uygulamasıyla öder.',
      },
      {
        title: 'FAST ile Havale',
        desc: 'IBAN’a anında, 7/24 transfer. EFT saatlerini beklemek tarihe karıştı.',
      },
      {
        title: 'Tekrarlayan Ödeme',
        desc: 'Abonelik ve taksitli tahsilatlar otomatik çekilir, siz sadece izlersiniz.',
      },
      {
        title: 'Fiziksel Satış Noktası',
        desc: 'Kasada QR veya NFC etiketi. Terminal yatırımı yapmadan tahsilat.',
      },
    ],
  },

  showcase: {
    eyebrow: 'Ödeme deneyimi',
    title: 'Üç saniyede biten',
    titleAccent: 'ödeme yolculuğu',
    phases: [
      {
        title: 'Tek ekranda ödeme',
        desc: 'Kayıtlı kartlar, taksit seçenekleri ve FAST tek formda. Müşteri düşünmez, öder.',
      },
      {
        title: 'Karekodu okutun',
        desc: 'TR Karekod tüm banka uygulamalarıyla çalışır. Komisyon kartlardan daha düşük.',
      },
      {
        title: 'Para anında hesapta',
        desc: 'FAST ile tutar saniyeler içinde IBAN’ınızda. Gece yarısı, bayram, hafta sonu fark etmez.',
      },
    ],
  },

  fast: {
    eyebrow: 'FAST — Fonların Anlık ve Sürekli Transferi',
    title: 'EFT beklemek',
    titleAccent: 'tarihe karıştı',
    subtitle:
      'TCMB’nin FAST sistemiyle tahsilatlarınız saniyeler içinde hesabınıza geçer. Mesai saati kavramı yok.',
    timerLabel: 'Ortalama transfer süresi',
    compare: {
      eft: {
        title: 'Eski yöntem: EFT',
        rows: ['Yalnızca mesai saatleri', 'Ertesi güne sarkabilir', 'Hafta sonu kapalı'],
      },
      fast: {
        title: 'Payora + FAST',
        rows: ['7/24 — 365 gün', 'Saniyeler içinde', 'Anlık bildirim ve mutabakat'],
      },
    },
    senderLabel: 'Müşteri',
    receiverLabel: 'Hesabınız',
  },

  qr: {
    eyebrow: 'TR Karekod',
    title: 'Karekodunuz',
    titleAccent: 'her yerde çalışır',
    subtitle:
      'Kasaya, masaya, broşüre, kurye çantasına… Tek karekodla müşteriniz istediği bankanın uygulamasıyla öder.',
    points: [
      { title: 'Tüm bankalarla uyumlu', desc: 'TCMB TR Karekod standardı — müşteri hangi bankayı kullanırsa kullansın.' },
      { title: 'Dinamik tutar', desc: 'Her satış için tutarı gömülü karekod üretin, hatalı tahsilat sıfırlanır.' },
      { title: 'Donanım gerekmez', desc: 'Yazdırın ya da ekranda gösterin. POS cihazı, terminal, kurulum yok.' },
    ],
    scanLabel: 'Okutmak için yaklaştırın',
  },

  fiscal: {
    eyebrow: 'Fiskalizasyon',
    title: 'Faturanız kendi kendini',
    titleAccent: 'kesiyor',
    subtitle:
      'Her başarılı ödemede e-Arşiv faturanız otomatik oluşur ve GİB’e iletilir. Yazar kasa derdi, kağıt rulosu, manuel mutabakat yok.',
    badges: ['e-Fatura', 'e-Arşiv', 'GİB Uyumlu'],
    receipt: {
      title: 'PAYORA',
      merchant: 'Kahve Dükkanı — İstanbul',
      items: [
        { name: 'Filtre Kahve x2', amount: '₺180,00' },
        { name: 'Cheesecake', amount: '₺145,00' },
      ],
      subtotal: 'Ara Toplam',
      subtotalValue: '₺325,00',
      tax: 'KDV %20',
      taxValue: '₺65,00',
      total: 'Toplam',
      totalValue: '₺390,00',
      footer: 'e-Arşiv Fatura — GİB’e iletildi ✓',
    },
  },

  payouts: {
    eyebrow: 'Ödeme dağıtımı',
    title: 'Hakedişler tek çağrıyla',
    titleAccent: 'dağıtılır',
    subtitle:
      'Pazaryeri misiniz? Tahsil edin, komisyonunuzu ayırın, satıcılarınıza FAST ile anında dağıtın. Tek API çağrısı.',
    splitLabel: 'Örnek paylaşım — ₺1.000 satış',
    splits: [
      { label: 'Satıcı hakedişi', pct: 85 },
      { label: 'Platform komisyonu', pct: 10 },
      { label: 'Payora + banka', pct: 5 },
    ],
    nodes: {
      platform: 'Platformunuz',
      sellers: ['Satıcı A — TR42 ••• 318', 'Satıcı B — TR90 ••• 204', 'Satıcı C — TR15 ••• 877'],
    },
  },

  feed: {
    eyebrow: 'Canlı akış',
    title: 'Şu anda',
    titleAccent: 'Payora’da',
    subtitle: 'Her gün on binlerce işlem; her biri saniyeler içinde, otomatik faturasıyla.',
    methods: { fast: 'FAST', qr: 'TR Karekod', card: 'Kart' },
    counters: [
      { value: 2400, suffix: '+', label: 'Üye işyeri' },
      { value: 120, prefix: '₺', suffix: ' M+', label: 'Aylık işlem hacmi' },
      { value: 99.99, suffix: '%', label: 'Çalışma süresi' },
      { value: 18, suffix: '', label: 'Banka entegrasyonu' },
    ],
  },

  dev: {
    eyebrow: 'Geliştiriciler için',
    title: 'İlk ödemeniz',
    titleAccent: 'bir öğle arasında',
    subtitle:
      'REST API, web ve mobil SDK’lar, sandbox ortamı ve Türkçe dokümantasyon. Webhook’larla her olaydan anında haberdar olun.',
    tabs: { curl: 'cURL', js: 'Node.js' },
    copy: 'Kopyala',
    copied: 'Kopyalandı ✓',
    sdks: ['React', 'iOS', 'Android', 'PHP', 'Python', '.NET'],
    docsCta: 'API Dokümanlarına Git',
  },

  security: {
    eyebrow: 'Güvenlik ve uyum',
    title: 'Güvenlik bizde',
    titleAccent: 'pazarlık konusu değil',
    items: [
      { title: 'TCMB Lisanslı', desc: '6493 sayılı kanun kapsamında yetkili ödeme kuruluşu.' },
      { title: 'PCI DSS Level 1', desc: 'Kart verileri en üst seviye sertifikasyonla saklanır.' },
      { title: '3D Secure 2.0', desc: 'Akıllı yönlendirme ile güvenlik ve onay oranı dengesi.' },
      { title: 'KVKK Uyumlu', desc: 'Veriler Türkiye’de, KVKK ve GDPR standartlarında tutulur.' },
    ],
  },

  steps: {
    eyebrow: 'Başlangıç',
    title: 'Yarın ödeme almaya',
    titleAccent: 'başlayın',
    items: [
      { title: 'Başvurunuzu yapın', desc: 'Online form 5 dakikada tamamlanır. Şubeye gitmek yok.' },
      { title: 'Evraklarınızı yükleyin', desc: 'Asgari evrak listesi — vergi levhası ve imza sirküleri yeterli.' },
      { title: 'Tahsilata başlayın', desc: 'Onay genellikle 1 iş günü. API anahtarınız panelden hazır.' },
    ],
  },

  faq: {
    eyebrow: 'Sorular',
    title: 'Merak',
    titleAccent: 'edilenler',
    items: [
      {
        q: 'Komisyon oranları nedir?',
        a: 'Oranlar işlem hacminize ve sektörünüze göre belirlenir. Kartlı işlemlerde %1,79’dan, FAST ve Karekod tahsilatlarında %0,99’dan başlar. Sabit ücret ve gizli maliyet yoktur.',
      },
      {
        q: 'Param hesabıma ne zaman geçer?',
        a: 'FAST ve Karekod tahsilatları saniyeler içinde IBAN’ınıza geçer. Kartlı işlemlerde standart valör ertesi iş günüdür; isterseniz anında ödeme seçeneğini açabilirsiniz.',
      },
      {
        q: 'Yazar kasa (ÖKC) almam gerekiyor mu?',
        a: 'Hayır. Payora’nın bulut fiskalizasyon altyapısı her ödemede e-Arşiv faturanızı otomatik oluşturur ve GİB’e iletir. Fiziksel yazar kasa ve kağıt ruloya gerek kalmaz.',
      },
      {
        q: 'Hangi bankalarla çalışıyorsunuz?',
        a: 'Ziraat, İş Bankası, Garanti BBVA, Akbank, Yapı Kredi dahil 18 bankayla doğrudan entegrasyonumuz var. Tek sözleşmeyle tüm ağa erişirsiniz.',
      },
      {
        q: 'Entegrasyon ne kadar sürer?',
        a: 'Hazır e-ticaret eklentileriyle aynı gün; REST API ile ortalama 1-2 geliştirici günü. Sandbox ortamı başvuru onayı beklemeden açıktır.',
      },
      {
        q: 'Yabancı kartlardan ödeme alabilir miyim?',
        a: 'Evet. Visa, Mastercard ve Troy’un yanı sıra yurt dışı kartlara ve çoklu para birimine destek veriyoruz. Tutarlar TL olarak hesabınıza geçer.',
      },
    ],
  },

  cta: {
    title: 'Ödeme altyapınızı',
    titleAccent: 'bugün kurun',
    subtitle: 'Başvuru 5 dakika sürer. Ekibimiz aynı gün dönüş yapar.',
    form: {
      name: 'Ad Soyad',
      email: 'İş e-postası',
      phone: 'Telefon',
      company: 'Şirket adı',
      submit: 'Başvuruyu Gönder',
      success: 'Başvurunuz alındı! Ekibimiz en geç ertesi iş günü size ulaşacak.',
      required: 'Bu alan zorunlu',
    },
  },

  footer: {
    tagline: 'Türkiye’nin ödeme altyapısı.',
    contact: 'İletişim',
    phone: '0850 255 00 00',
    email: 'merhaba@payora.com.tr',
    product: 'Ürün',
    productLinks: ['Sanal POS', 'Ödeme Linki', 'TR Karekod', 'Ödeme Dağıtımı'],
    company: 'Şirket',
    companyLinks: ['Hakkımızda', 'Kariyer', 'Basın', 'İletişim'],
    legal: 'Yasal',
    legalLinks: ['KVKK Aydınlatma', 'Çerez Politikası', 'Kullanıcı Sözleşmesi'],
    note: 'Payora Ödeme Hizmetleri A.Ş., 6493 sayılı kanun kapsamında TCMB tarafından yetkilendirilmiş bir ödeme kuruluşudur.',
    rights: '© 2026 Payora Ödeme Hizmetleri A.Ş.',
  },
} as const

type DeepStringly<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends readonly (infer U)[]
      ? readonly DeepStringly<U>[]
      : { [K in keyof T]: DeepStringly<T[K]> }

export type Dict = DeepStringly<typeof tr>
