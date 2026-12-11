// Build-time glossary. The first use of a term in each post gets a popover (lib/remark.ts remarkGlossary),
// and /glossary/ lists every term. Patterns are exact, case-sensitive spellings.
import type { GlossaryTerm } from './remark.ts';

const t = (id: string, term: string, patterns: readonly string[], definition: string): GlossaryTerm => ({
  id,
  term,
  patterns,
  definition,
});

export const GLOSSARY: readonly GlossaryTerm[] = [
  t(
    'upi',
    'UPI',
    ['UPI'],
    'Unified Payments Interface: the NPCI system for instant bank-to-bank payments from a phone app. Money leaves only when you approve with your UPI PIN.',
  ),
  t(
    'npci',
    'NPCI',
    ['NPCI'],
    'National Payments Corporation of India. It runs UPI, RuPay, FASTag payments and other retail payment systems.',
  ),
  t(
    'rbi',
    'RBI',
    ['RBI'],
    'Reserve Bank of India: the central bank. It sets the rules for banks, cards, wallets and customer liability in fraud.',
  ),
  t(
    'otp',
    'OTP',
    ['OTP'],
    'One-time password: a short code sent by SMS or shown in an app. Anyone who has it can approve the action, so never share it.',
  ),
  t(
    'sim-swap',
    'SIM swap',
    ['SIM swap'],
    'When a fraudster gets a new SIM for your number, so your calls and OTPs go to them. A sudden loss of signal is the warning sign.',
  ),
  t(
    'kyc',
    'KYC',
    ['KYC'],
    'Know Your Customer: identity checks by banks, telecoms and apps. Fake "KYC update" calls and links are a common scam.',
  ),
  t(
    'cfcfrms',
    'CFCFRMS',
    ['CFCFRMS'],
    'Citizen Financial Cyber Fraud Reporting and Management System: the national system behind helpline 1930 that tries to freeze stolen money fast.',
  ),
  t(
    'sanchar-saathi',
    'Sanchar Saathi',
    ['Sanchar Saathi'],
    'The Department of Telecommunications portal and app to report fraud calls, block a lost phone and see the SIMs in your name.',
  ),
  t(
    'ceir',
    'CEIR',
    ['CEIR'],
    'Central Equipment Identity Register: the DoT database used to block a lost or stolen phone by its IMEI on every network in India.',
  ),
  t(
    'imei',
    'IMEI',
    ['IMEI'],
    'International Mobile Equipment Identity: the 15-digit number of a phone. Dial *#06# to see it.',
  ),
  t(
    'mnp',
    'MNP',
    ['MNP'],
    'Mobile Number Portability: moving your number to another operator. TRAI blocks a port for 7 days after a SIM swap.',
  ),
  t(
    'two-factor',
    'Two-factor authentication',
    ['2FA'],
    'A login that needs a second proof, such as an app code or a security key, besides the password.',
  ),
  t(
    'passkey',
    'Passkey',
    ['passkey', 'Passkey'],
    'A login key stored on your device and unlocked with your fingerprint, face or PIN. It cannot be phished like a password.',
  ),
  t(
    'apk',
    'APK',
    ['APK'],
    'An Android app file. An APK sent in a chat or from a link is a common way to install malware that reads OTPs.',
  ),
  t(
    'dpdp-act',
    'DPDP Act',
    ['DPDP Act'],
    'Digital Personal Data Protection Act 2023: the Indian law on how companies collect and use your personal data, with rules notified in 2025.',
  ),
  t(
    'cert-in',
    'CERT-In',
    ['CERT-In'],
    'Indian Computer Emergency Response Team: the national agency for cyber security incidents and advisories.',
  ),
  t(
    'bis',
    'BIS',
    ['BIS'],
    'Bureau of Indian Standards. Many gadgets, chargers and power banks must carry a BIS registration number to be sold in India.',
  ),
  t('ssd', 'SSD', ['SSD'], 'Solid-state drive: fast storage with no moving parts, used in modern laptops.'),
  t(
    'nas',
    'NAS',
    ['NAS'],
    'Network-attached storage: a small always-on computer with drives that shares files and backups on your home network.',
  ),
  t(
    'ftth',
    'FTTH',
    ['FTTH'],
    'Fibre to the home: broadband that runs on an optical fibre right into your home, ending in an ONT box.',
  ),
  t(
    'ont',
    'ONT',
    ['ONT'],
    'Optical network terminal: the box where the fibre line ends. It often has the Wi-Fi router built in.',
  ),
  t(
    'cgnat',
    'CGNAT',
    ['CGNAT'],
    'Carrier-grade NAT: the ISP shares one public IP address among many homes, so you cannot easily reach your home network from outside.',
  ),
  t(
    'vpn',
    'VPN',
    ['VPN'],
    'Virtual private network: an encrypted tunnel from your device to another network. It hides traffic from the local network, not from the VPN company.',
  ),
  t(
    'dns',
    'DNS',
    ['DNS'],
    'Domain Name System: the internet directory that turns a name such as oriz.in into the IP address of a server.',
  ),
  t(
    'tls',
    'TLS',
    ['TLS'],
    'Transport Layer Security: the encryption behind HTTPS. It protects data in transit and proves the server owns the name.',
  ),
  t(
    'https',
    'HTTPS',
    ['HTTPS'],
    'HTTP over TLS. The padlock means the connection is encrypted, not that the site is honest.',
  ),
  t(
    'json',
    'JSON',
    ['JSON'],
    'JavaScript Object Notation: a plain-text format for data, made of objects, arrays, strings, numbers, true, false and null.',
  ),
  t(
    'jwt',
    'JWT',
    ['JWT'],
    'JSON Web Token: a signed token that carries login claims. Anyone can read it; the signature only proves it was not changed.',
  ),
  t(
    'ttl',
    'TTL',
    ['TTL'],
    'Time to live: how long a cached value or DNS record may be kept before it must be fetched again.',
  ),
  t(
    'exif',
    'EXIF',
    ['EXIF'],
    'Data stored inside a photo file, such as the camera, the time and often the GPS location where it was taken.',
  ),
];

export const GLOSSARY_BY_ID: ReadonlyMap<string, GlossaryTerm> = new Map(
  GLOSSARY.map((term) => [term.id, term]),
);
