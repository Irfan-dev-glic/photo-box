import { Plan } from '../types/funcam';

export const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Fun Basic',
    tagline: {
      id: 'Untuk acara komunitas & sesi webcam tanpa batas',
      en: 'For community gatherings & unlimited webcam sessions',
    },
    prices: {
      '7d': { IDR: 20000, USD: 1.5 },
      '30d': { IDR: 50000, USD: 3.5 },
      '90d': { IDR: 125000, USD: 8.5 },
    },
    originalPrices: {
      '30d': { IDR: 100000, USD: 7 },
    },
    desktopDevices: 0,
    cloudRetentionDays: 3,
    features: {
      id: [
        'Sesi foto browser tanpa batas',
        'Kustom alur & unggah frame PNG sendiri',
        'Simpan QR share cloud hingga 3 hari',
        'Unduh resolusi penuh 1080×1920 tanpa watermark',
      ],
      en: [
        'Unlimited browser photo sessions',
        'Custom workflow & upload your own PNG frames',
        'QR cloud share storage for 3 days',
        'Full 1080×1920 export with zero watermark',
      ],
    },
  },
  {
    id: 'studio',
    name: 'Fun Studio',
    tagline: {
      id: 'Paling pas untuk vendor photobooth & event organizer',
      en: 'Built for photobooth vendors & event organizers',
    },
    prices: {
      '7d': { IDR: 49000, USD: 3.5 },
      '30d': { IDR: 120000, USD: 8 },
      '90d': { IDR: 299000, USD: 20 },
    },
    originalPrices: {
      '30d': { IDR: 240000, USD: 16 },
    },
    desktopDevices: 1,
    cloudRetentionDays: 14,
    popular: true,
    features: {
      id: [
        'Semua fitur Fun Basic termasuk',
        'Aplikasi desktop Funcambooth (1 perangkat)',
        'Tethering kamera DSLR Canon & Sony',
        'Auto-print ke printer thermal & branding kustom',
      ],
      en: [
        'Everything in Fun Basic included',
        'Funcambooth desktop app (1 device)',
        'Canon & Sony DSLR camera tethering',
        'Thermal auto-print & custom kiosk branding',
      ],
    },
  },
  {
    id: 'enterprise',
    name: 'Fun Enterprise',
    tagline: {
      id: 'Skala agensi, brand activation & banyak booth serentak',
      en: 'For agencies, brand activations & multi-booth fleets',
    },
    prices: {
      '7d': { IDR: 99000, USD: 7 },
      '30d': { IDR: 250000, USD: 16 },
      '90d': { IDR: 625000, USD: 40 },
    },
    originalPrices: {
      '30d': { IDR: 500000, USD: 32 },
    },
    desktopDevices: 3,
    cloudRetentionDays: 30,
    features: {
      id: [
        'Semua fitur Fun Studio termasuk',
        'Lisensi desktop hingga 3 perangkat serentak',
        'Cloud QR retention 30 hari + galeri event',
        'Dukungan teknis prioritas via WhatsApp',
      ],
      en: [
        'Everything in Fun Studio included',
        'Desktop license for up to 3 concurrent devices',
        '30-day QR cloud retention + live event gallery',
        'Priority personal technical support',
      ],
    },
  },
];
