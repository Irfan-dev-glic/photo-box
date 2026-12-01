import { Locale } from '../types/funcam';

export const COPY: Record<
  Locale,
  {
    nav: { about: string; frames: string; pricing: string; apps: string; faq: string; cta: string };
    hero: {
      eyebrow: string;
      titleStart: string;
      titleHighlight: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      privacyNote: string;
    };
    ticker: string;
    about: {
      eyebrow: string;
      title: string;
      subtitle: string;
      pillars: { num: string; title: string; desc: string }[];
      audienceTitle: string;
    };
    stats: { label: string; value: number; suffix: string }[];
    gallery: { eyebrow: string; title: string; subtitle: string };
    frames: {
      eyebrow: string;
      title: string;
      subtitle: string;
      createBtn: string;
      viewAllBtn: string;
    };
    desktop: {
      eyebrow: string;
      title: string;
      subtitle: string;
      bullets: string[];
      cta: string;
    };
    pricing: {
      eyebrow: string;
      title: string;
      subtitle: string;
      durations: { '7d': string; '30d': string; '90d': string };
      popularBadge: string;
      noDesktop: string;
      desktopDevicesLabel: (n: number) => string;
      retentionLabel: (days: number) => string;
      selectPlan: string;
    };
    testimonials: { eyebrow: string; title: string };
    footer: {
      tagline: string;
      madeBy: string;
      themeLabel: string;
      langLabel: string;
    };
  }
> = {
  id: {
    nav: {
      about: 'Tentang',
      frames: 'Frame',
      pricing: 'Harga',
      apps: 'Aplikasi',
      faq: 'FAQ',
      cta: 'Gas Foto!',
    },
    hero: {
      eyebrow: 'Photobooth Online · Funcore Creative Labs',
      titleStart: 'Photobooth ',
      titleHighlight: 'Online',
      subtitle:
        'Potret langsung lewat webcam laptop atau kamera HP, pilih dari koleksi frame 9:16, tambah filter dan stiker, lalu unduh atau bagikan lewat QR tanpa instal aplikasi.',
      primaryCta: 'Gas Foto!',
      secondaryCta: 'Intip Semua Frame',
      privacyNote: 'Diproses lokal di browser · Resolusi 1080×1920',
    },
    ticker: 'FOTO • EDIT • BAGIKAN • TANPA APLIKASI • UNDUH INSTAN • ',
    about: {
      eyebrow: 'Kenapa GENZCAM',
      title: 'Dari sesi santai kamar hingga booth acara ratusan tamu',
      subtitle:
        'Satu platform yang ringan di browser untuk pemakaian harian, sekaligus siap diandalkan vendor event dengan dukungan kamera DSLR dan printer thermal.',
      pillars: [
        {
          num: '01.',
          title: 'Langsung jalan di browser',
          desc: 'Tidak perlu unduh aplikasi atau daftar akun. Buka kamera depan atau belakang, atur hitung mundur 3 detik, dan jepret 3 atau 4 pose berturut-turut.',
        },
        {
          num: '02.',
          title: 'Kustom frame & stiker 9:16',
          desc: 'Pilih template modern, cute, vintage, hingga koran. Tambahkan filter warna dan stiker Y2K, atau unggah overlay PNG transparan buatanmu sendiri.',
        },
        {
          num: '03.',
          title: 'Unduh PNG atau QR Share',
          desc: 'Hasil akhir tersimpan jernih di resolusi 1080×1920 siap unggah ke Stories dan TikTok, atau bagikan tautan QR sementara yang otomatis kedaluwarsa.',
        },
      ],
      audienceTitle: 'Dirancang untuk empat kebutuhan utama',
    },
    stats: [
      { value: 140, suffix: 'rb+', label: 'Sesi foto selesai di browser' },
      { value: 1200, suffix: '+', label: 'Template frame siap pakai' },
      { value: 0, suffix: ' App', label: 'Tanpa instalasi wajib' },
    ],
    gallery: {
      eyebrow: 'Alur Kerja Booth',
      title: 'Intip pengalaman di dalam ruang foto',
      subtitle: 'Setiap langkah dirancang agar tamu acara maupun pengguna kasual selesai dalam hitungan detik.',
    },
    frames: {
      eyebrow: 'Koleksi Frame Populer',
      title: 'Pilih gaya strip atau buat milikmu',
      subtitle: 'Semua template dirender pada kanvas 1080×1920 agar teks dan bingkai selalu tajam saat diunduh.',
      createBtn: 'Buat Milikmu',
      viewAllBtn: 'Intip Semua Frame',
    },
    desktop: {
      eyebrow: 'GENZCAM Desktop',
      title: 'Bawa ke event offline dengan DSLR dan printer thermal',
      subtitle:
        'Untuk vendor photobooth dan event organizer, hubungkan kamera Canon atau Sony via USB dan cetak strip 4-cut otomatis di lokasi acara.',
      bullets: [
        'Tethering live-view kamera DSLR dengan jeda rana minimal',
        'Auto-print instan ke printer thermal ukuran 4R / 2R strip',
        'Kustom layar kiosk, logo event, dan QR galeri otomatis',
      ],
      cta: 'Lihat Detail GENZCAM Desktop',
    },
    pricing: {
      eyebrow: 'Paket Langganan',
      title: 'Mulai gratis di web, upgrade saat butuh booth komersial',
      subtitle: 'Pembayaran fleksibel lewat QRIS, GoPay, OVO, DANA, Visa, dan Mastercard.',
      durations: { '7d': '7 Hari', '30d': '1 Bulan', '90d': '3 Bulan' },
      popularBadge: 'Paling Populer',
      noDesktop: 'Aplikasi desktop: Tidak termasuk',
      desktopDevicesLabel: (n: number) => `Aplikasi desktop: Hingga ${n} perangkat`,
      retentionLabel: (days: number) => `Penyimpanan QR Cloud ${days} hari`,
      selectPlan: 'Ambil Paket Ini',
    },
    testimonials: {
      eyebrow: 'Cerita Pengguna',
      title: 'Dipakai kreator, panitia pensi, hingga studio photobooth',
    },
    footer: {
      tagline: 'Photobooth online berbasis browser untuk generasi kreatif Indonesia.',
      madeBy: 'Dibangun oleh Funcore Creative Labs',
      themeLabel: 'Tema',
      langLabel: 'Bahasa',
    },
  },
  en: {
    nav: {
      about: 'About',
      frames: 'Frames',
      pricing: 'Pricing',
      apps: 'Desktop',
      faq: 'FAQ',
      cta: 'Start Booth',
    },
    hero: {
      eyebrow: 'Online Photobooth · Funcore Creative Labs',
      titleStart: 'Online ',
      titleHighlight: 'Photobooth',
      subtitle:
        'Snap directly from your laptop webcam or phone camera, pick from a collection of 9:16 frames, layer filters and stickers, then download or share via QR with zero installs.',
      primaryCta: 'Start Booth',
      secondaryCta: 'Browse Frames',
      privacyNote: 'Processed locally in browser · 1080×1920 HD output',
    },
    ticker: 'SNAP • EDIT • SHARE • NO APP NEEDED • INSTANT DOWNLOAD • ',
    about: {
      eyebrow: 'Why GENZCAM',
      title: 'From casual bedroom strips to hundred-guest event booths',
      subtitle:
        'A lightweight browser studio for everyday snaps, paired with commercial DSLR tethering and thermal auto-print for event professionals.',
      pillars: [
        {
          num: '01.',
          title: 'Runs straight in browser',
          desc: 'No downloads or mandatory sign-up. Switch front or rear camera, set a 3-second countdown, and capture 3 or 4 poses automatically.',
        },
        {
          num: '02.',
          title: 'Custom 9:16 frames & stickers',
          desc: 'Browse modern, cute, vintage, and newspaper layouts. Add color grading and Y2K stickers, or upload your own transparent PNG overlay.',
        },
        {
          num: '03.',
          title: 'Instant PNG & QR Share',
          desc: 'Export crisp 1080×1920 strips ready for Stories and TikTok, or generate a temporary QR link that expires automatically.',
        },
      ],
      audienceTitle: 'Built for four core workflows',
    },
    stats: [
      { value: 140, suffix: 'K+', label: 'Photo sessions completed' },
      { value: 1200, suffix: '+', label: 'Ready-to-use frame templates' },
      { value: 0, suffix: ' Apps', label: 'Required to install' },
    ],
    gallery: {
      eyebrow: 'Booth Workflow',
      title: 'Inside the GENZCAM capture experience',
      subtitle: 'Designed so first-time guests and everyday creators finish a full strip in under a minute.',
    },
    frames: {
      eyebrow: 'Popular Frame Collection',
      title: 'Pick a photostrip style or craft your own',
      subtitle: 'Every template renders onto a 1080×1920 canvas so borders and typography stay razor sharp.',
      createBtn: 'Create Frame',
      viewAllBtn: 'Browse All Frames',
    },
    desktop: {
      eyebrow: 'GENZCAM Desktop',
      title: 'Run live offline events with DSLR tethering & thermal print',
      subtitle:
        'Built for photobooth vendors and organizers: connect Canon or Sony cameras over USB and auto-print 4-cut strips on site.',
      bullets: [
        'Low-latency DSLR live-view tethering',
        'Instant thermal printer output for 4R & 2R strips',
        'Custom event kiosk screens and automated QR gallery',
      ],
      cta: 'Explore GENZCAM Desktop',
    },
    pricing: {
      eyebrow: 'Subscription Plans',
      title: 'Free on the web, upgrade when running commercial events',
      subtitle: 'Flexible payments via QRIS, GoPay, OVO, DANA, Visa, and Mastercard.',
      durations: { '7d': '7 Days', '30d': '1 Month', '90d': '3 Months' },
      popularBadge: 'Most Popular',
      noDesktop: 'Desktop app: Not included',
      desktopDevicesLabel: (n: number) => `Desktop app: Up to ${n} device${n > 1 ? 's' : ''}`,
      retentionLabel: (days: number) => `${days}-day Cloud QR retention`,
      selectPlan: 'Choose Plan',
    },
    testimonials: {
      eyebrow: 'Community Stories',
      title: 'Trusted by creators, school festivals, and booth studios',
    },
    footer: {
      tagline: 'Browser-based online photobooth crafted for Indonesia’s creative generation.',
      madeBy: 'Built by Funcore Creative Labs',
      themeLabel: 'Theme',
      langLabel: 'Language',
    },
  },
};
