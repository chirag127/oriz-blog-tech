// Tech hub taxonomy (round 21, blog16/taxonomy.md, all recommended answers): 8 categories, each with its
// subcategories. Category and subcategory slugs are URL segments: /blog/tech/<category>/<subcategory>/.

export interface Subcategory {
  readonly slug: string;
  readonly title: string;
}

export interface Category {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly subcategories: readonly Subcategory[];
}

const sub = (slug: string, title: string): Subcategory => ({ slug, title });

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'devices-and-apps',
    title: 'Devices and apps',
    description: 'How-to guides for Windows, macOS, Linux, Android, iPhone, browsers, backups and fixes.',
    subcategories: [
      sub('windows', 'Windows'),
      sub('macos', 'macOS'),
      sub('linux', 'Linux'),
      sub('android', 'Android'),
      sub('iphone-ipad', 'iPhone and iPad'),
      sub('browsers', 'Browsers'),
      sub('troubleshooting', 'Troubleshooting'),
      sub('backups-and-migration', 'Backups and migration'),
    ],
  },
  {
    slug: 'developer-and-web',
    title: 'Developer and web',
    description:
      'Terminal, Git, the web platform, hosting, APIs and data formats, Docker and homelab skills.',
    subcategories: [
      sub('terminal-and-shell', 'Terminal and shell'),
      sub('git-and-github', 'Git and GitHub'),
      sub('web-platform', 'Web platform'),
      sub('hosting-and-deploy', 'Hosting and deploy'),
      sub('apis-and-data-formats', 'APIs and data formats'),
      sub('docker-and-homelab', 'Docker and homelab'),
    ],
  },
  {
    slug: 'phones-and-wearables',
    title: 'Phones and wearables',
    description: 'Research-based buying guides for phones by price band, watches, earbuds and tablets.',
    subcategories: [
      sub('phones-under-15000', 'Phones under Rs 15,000'),
      sub('phones-15000-to-30000', 'Phones from Rs 15,000 to 30,000'),
      sub('phones-30000-to-60000', 'Phones from Rs 30,000 to 60,000'),
      sub('flagship-phones', 'Flagship phones'),
      sub('smartwatches-and-bands', 'Smartwatches and bands'),
      sub('earbuds-and-headphones', 'Earbuds and headphones'),
      sub('tablets-and-e-readers', 'Tablets and e-readers'),
    ],
  },
  {
    slug: 'computers-and-home-tech',
    title: 'Computers and home tech',
    description:
      'Laptops, monitors, peripherals, home Wi-Fi and broadband, storage, smart home and power backup.',
    subcategories: [
      sub('laptops', 'Laptops'),
      sub('monitors', 'Monitors'),
      sub('keyboards-mice-peripherals', 'Keyboards, mice and peripherals'),
      sub('routers-and-broadband', 'Routers and broadband'),
      sub('storage-and-nas', 'Storage and NAS'),
      sub('smart-home', 'Smart home'),
      sub('power-and-ups', 'Power and UPS'),
    ],
  },
  {
    slug: 'smart-buying-india',
    title: 'Smart buying',
    description:
      'Prices in India and abroad, sale seasons, EMI and cashback, warranty, refurbished and e-waste.',
    subcategories: [
      sub('india-vs-abroad-prices', 'India vs abroad prices'),
      sub('sale-seasons-and-deals', 'Sale seasons and deals'),
      sub('emi-cards-and-cashback', 'EMI, cards and cashback'),
      sub('warranty-and-repair', 'Warranty and repair'),
      sub('refurbished-and-resale', 'Refurbished and resale'),
      sub('e-waste-and-recycling', 'E-waste and recycling'),
    ],
  },
  {
    slug: 'scams-and-fraud',
    title: 'Scams and fraud',
    description: 'Spot and stop UPI, phishing, SIM swap, job and deepfake scams, and report fast on 1930.',
    subcategories: [
      sub('upi-and-payment-fraud', 'UPI and payment fraud'),
      sub('impersonation-and-digital-arrest', 'Impersonation and digital arrest'),
      sub('job-and-investment-scams', 'Job and investment scams'),
      sub('phishing-and-fake-apps', 'Phishing and fake apps'),
      sub('sim-swap-and-otp', 'SIM swap and OTP'),
      sub('deepfake-and-voice-scams', 'Deepfake and voice scams'),
      sub('reporting-and-recovery', 'Reporting and recovery'),
    ],
  },
  {
    slug: 'privacy-and-security',
    title: 'Privacy and security',
    description:
      'Passwords and passkeys, two-factor login, device hardening, browser privacy and data rights.',
    subcategories: [
      sub('passwords-and-passkeys', 'Passwords and passkeys'),
      sub('two-factor-and-recovery', 'Two-factor and recovery'),
      sub('phone-and-pc-hardening', 'Phone and PC hardening'),
      sub('browser-and-dns-privacy', 'Browser and DNS privacy'),
      sub('data-rights-and-laws', 'Data rights and laws'),
      sub('photo-and-file-metadata', 'Photo and file metadata'),
      sub('kids-and-family-safety', 'Kids and family safety'),
    ],
  },
  {
    slug: 'productivity-and-accessibility',
    title: 'Productivity and accessibility',
    description: 'PDFs, photos, writing tools, government form files, notes, automation and accessibility.',
    subcategories: [
      sub('pdf-and-documents', 'PDF and documents'),
      sub('images-and-photos', 'Images and photos'),
      sub('text-and-writing-tools', 'Text and writing tools'),
      sub('govt-form-files', 'Government form files'),
      sub('notes-and-knowledge', 'Notes and knowledge'),
      sub('automation-no-code', 'Automation and no-code'),
      sub('accessibility-settings', 'Accessibility settings'),
      sub('accessible-design', 'Accessible design'),
    ],
  },
];

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function findSubcategory(categorySlug: string, subSlug: string): Subcategory | undefined {
  return findCategory(categorySlug)?.subcategories.find((s) => s.slug === subSlug);
}
