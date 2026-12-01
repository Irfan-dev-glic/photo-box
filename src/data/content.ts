import { FilterPreset, Testimonial } from '../types/funcam';

import heroSession from '../assets/images/hero_photobooth_session_1796061624799.jpg';
import audienceEo from '../assets/images/audience_event_organizer_1796061625157.jpg';
import audienceCreator from '../assets/images/audience_content_creator_1796061625570.jpg';
import desktopApp from '../assets/images/desktop_funcambooth_app_1796061625723.jpg';
import portrait1 from '../assets/images/frame_sample_portrait_1_1796061626132.jpg';
import portrait2 from '../assets/images/frame_sample_portrait_2_1796061625978.jpg';

export const ASSETS = { heroSession, audienceEo, audienceCreator, desktopApp, portrait1, portrait2 } as const;

export const FILTER_PRESETS: FilterPreset[] = [
  { id: 'normal', name: 'Normal', cssFilter: 'none' },
  { id: 'bw', name: 'B&W Film', cssFilter: 'grayscale(100%) contrast(1.18)' },
  { id: 'kodak', name: 'Warm Kodak', cssFilter: 'sepia(24%) saturate(1.25) contrast(1.06) brightness(1.03)' },
  { id: 'cyber', name: 'Cool Neon', cssFilter: 'hue-rotate(-14deg) saturate(1.3) contrast(1.12)' },
  { id: 'y2k', name: 'Soft Y2K', cssFilter: 'saturate(1.2) brightness(1.08) contrast(0.96)' },
  { id: 'contrast', name: 'Flash Pop', cssFilter: 'contrast(1.28) brightness(1.05) saturate(1.08)' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Raka Pratama',
    role: 'Founder',
    organization: 'KlikMoment Event Booth',
    accent: 'cyan',
    outcome: {
      id: 'Setup 2 booth nikahan dalam 15 menit',
      en: 'Deployed 2 wedding booths in 15 minutes',
    },
    quote: {
      id: 'Sebelumnya kami harus bawa PC berat dan setting software ribet. Pakai GENZCAM Desktop dengan kamera Canon langsung jalan dan tamu tinggal scan QR buat ambil foto.',
      en: 'We used to haul heavy PCs with clunky software. With GENZCAM Desktop and Canon tethering, guests scan the QR code and get their strip immediately.',
    },
  },
  {
    id: 't2',
    name: 'Salsa Maharani',
    role: 'Lifestyle Creator',
    organization: '@salsasnaps (180K followers)',
    accent: 'pink',
    outcome: {
      id: 'Konten photo strip naik 3x engagement',
      en: '3x engagement lift on photo strip reels',
    },
    quote: {
      id: 'Nggak perlu ke mall buat foto 4-cut. Tinggal buka browser di laptop, pilih frame koran Jakarta Daily, kasih stiker, terus langsung upload ke IG Stories.',
      en: 'No need to queue at the mall for 4-cut strips. Open it in a laptop browser, pick the newspaper frame, drop stickers, and post straight to Stories.',
    },
  },
  {
    id: 't3',
    name: 'Dimas Wijaya',
    role: 'Brand Activation Lead',
    organization: 'Kopi Skena Collective',
    accent: 'butter',
    outcome: {
      id: '640+ foto bermerek dibagikan dalam 2 hari',
      en: '640+ branded photos shared over 2 days',
    },
    quote: {
      id: 'Kami unggah frame PNG transparan dengan logo launching produk. Pengunjung pop-up store antre foto pakai iPad dan otomatis share ke TikTok mereka.',
      en: 'We uploaded a custom transparent PNG frame for our pop-up launch. Visitors snapped on an iPad kiosk and shared straight to TikTok.',
    },
  },
  {
    id: 't4',
    name: 'Nadia Kusuma',
    role: 'Ketua Panitia Pensi',
    organization: 'SMA Negeri 8 Jakarta',
    accent: 'lime',
    outcome: {
      id: 'Hemat biaya sewa booth hingga Rp 4 juta',
      en: 'Saved IDR 4M on event booth rental',
    },
    quote: {
      id: 'Modal webcam sama ring light doang di aula sekolah, hasilnya tetep jernih dan estetik banget. Anak-anak betah bolak-balik foto bareng gengnya.',
      en: 'Just a laptop webcam and ring light in our school hall produced crisp strips. Students kept coming back with their friend groups.',
    },
  },
  {
    id: 't5',
    name: 'Kevin Tanoto',
    role: 'Creative Director',
    organization: 'Studio RuangDua Surabaya',
    accent: 'cyan',
    outcome: {
      id: 'Auto-print thermal di bawah 12 detik',
      en: 'Thermal auto-print under 12 seconds',
    },
    quote: {
      id: 'Integrasi printer thermal di Fun Studio stabil banget buat acara korporat ratusan orang. Kalau internet gedung lemot, mode lokal tetap jalan lancar.',
      en: 'Thermal printer integration in Fun Studio held steady for a 400-guest corporate gala with fast turnaround per print.',
    },
  },
  {
    id: 't6',
    name: 'Alya Putri',
    role: 'Mahasiswa Desain',
    organization: 'ITB Bandung',
    accent: 'pink',
    outcome: {
      id: 'Wisuda bareng teman jarak jauh',
      en: 'Graduation keepsakes made in 2 minutes',
    },
    quote: {
      id: 'Suka banget karena foto diproses lokal di browser jadi nggak khawatir privasi, plus tombol hapusnya jelas kalau sudah selesai share QR.',
      en: 'Love that photos process locally in the browser for privacy, and the instant delete button after QR sharing feels super safe.',
    },
  },
];

export const FAQ_ITEMS = [
  {
    q: {
      id: 'Apakah harus instal aplikasi untuk pakai GENZCAM di HP atau laptop?',
      en: 'Do I need to install an app to use GENZCAM on my phone or laptop?',
    },
    a: {
      id: 'Tidak perlu. GENZCAM berjalan langsung di browser modern seperti Chrome, Safari, dan Edge pada laptop, iPad, maupun smartphone Android/iOS.',
      en: 'No installation needed. GENZCAM runs directly inside modern browsers like Chrome, Safari, and Edge on laptops, iPads, and smartphones.',
    },
  },
  {
    q: {
      id: 'Apakah foto saya disimpan atau dilihat oleh server GENZCAM?',
      en: 'Are my photos stored or viewed on GENZCAM servers?',
    },
    a: {
      id: 'Secara default semua proses pemotretan, filter, stiker, dan penggabungan frame 1080×1920 terjadi 100% di browser Anda. Foto hanya diunggah sementara ke server jika Anda memilih membuat tautan QR Share, dan otomatis dihapus sesuai masa simpan paket (atau kapan saja lewat tombol Hapus Sekarang).',
      en: 'By default, capture, filters, stickers, and 1080×1920 frame compositing happen 100% locally in your browser. Photos are only uploaded temporarily if you choose to generate a QR Share link, and auto-expire or can be deleted immediately.',
    },
  },
  {
    q: {
      id: 'Bagaimana jika izin kamera ditolak atau sedang dibuka di browser Instagram/TikTok?',
      en: 'What if camera permission is denied or opened inside Instagram/TikTok in-app browser?',
    },
    a: {
      id: 'Browser bawaan aplikasi sosial media sering membatasi akses webcam. Kami sarankan membuka GENZCAM langsung di Chrome atau Safari, atau gunakan tombol Unggah Foto / Foto Sampel untuk tetap mengedit dan mencetak strip foto.',
      en: 'In-app browsers often restrict webcam access. Open GENZCAM in Chrome or Safari, or use the Upload Photo / Sample Studio options inside the booth to compose strips anytime.',
    },
  },
  {
    q: {
      id: 'Apa perbedaan GENZCAM web gratis dengan paket Fun Studio / GENZCAM Desktop?',
      en: 'What is the difference between free web GENZCAM and Fun Studio / GENZCAM Desktop?',
    },
    a: {
      id: 'Versi web gratis bisa langsung dipakai untuk foto, filter, stiker, dan unduh PNG. Paket Fun Studio dan Enterprise ditujukan bagi pebisnis photobooth & event organizer yang membutuhkan aplikasi GENZCAM Desktop, tethering kamera DSLR Canon/Sony, serta auto-print printer thermal.',
      en: 'The free web booth lets anyone shoot, filter, add stickers, and download PNG strips. Fun Studio & Enterprise unlock the GENZCAM Desktop app, Canon/Sony DSLR tethering, and thermal auto-printing for live events.',
    },
  },
  {
    q: {
      id: 'Bagaimana format file jika saya ingin membuat frame sendiri?',
      en: 'What file specification is required for custom user frames?',
    },
    a: {
      id: 'Gunakan gambar PNG transparan berukuran tepat 1080×1920 piksel (rasio 9:16) dengan ukuran file maksimal 2 MB, atau gunakan editor frame bawaan di menu Buat Milikmu untuk langsung mengatur warna dan slot foto.',
      en: 'Use a transparent PNG image sized exactly 1080×1920 pixels (9:16 aspect ratio, max 2 MB), or customize colors and slot layouts directly inside our Create Frame editor.',
    },
  },
];
