import { useState } from 'react';
import { Camera, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FAQ_ITEMS } from '../data/content';

export function FaqPage() {
  const { locale, navigate } = useApp();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="font-mono-label text-xs font-bold uppercase text-[var(--text-muted)]">
        HELP CENTER
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold text-[var(--text)]">
        {locale === 'id' ? 'Pertanyaan yang Sering Diajukan' : 'Frequently Asked Questions'}
      </h1>

      <div className="mt-8 space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenIdx(open ? null : idx)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-base font-bold text-[var(--text)] cursor-pointer"
              >
                <span>{item.q[locale]}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
                />
              </button>
              {open && (
                <div className="border-t border-[var(--surface-2)] px-5 py-4 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.a[locale]}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm font-semibold">
          {locale === 'id' ? 'Masih ragu? Coba langsung ruang fotonya.' : 'Want to test it right away?'}
        </p>
        <button
          type="button"
          onClick={() => navigate('/booth')}
          className="rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-5 py-2.5 text-sm font-extrabold text-[#0A0A0A] cursor-pointer"
        >
          {locale === 'id' ? 'Gas Foto!' : 'Open Booth'}
        </button>
      </div>
    </section>
  );
}

export function AboutPage() {
  const { locale, navigate } = useApp();
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8">
      <div>
        <p className="font-mono-label text-xs font-bold uppercase text-[var(--text-muted)]">
          FUNCORE CREATIVE LABS
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-[var(--text)]">
          {locale === 'id'
            ? 'Membuat pengalaman photobooth terasa ringan untuk semua orang'
            : 'Making studio-grade photobooths effortless in any browser'}
        </h1>
      </div>

      <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-7 space-y-4 text-sm leading-relaxed text-[var(--text-muted)]">
        <p>
          {locale === 'id'
            ? 'Funcam.id dibangun oleh Funcore Creative Labs agar siapa pun dapat mengabadikan strip foto 3-cut atau 4-cut langsung dari laptop, tablet, maupun HP tanpa perlu antre di mal atau memasang aplikasi tambahan.'
            : 'Funcam.id was built by Funcore Creative Labs so anyone can capture 3-cut or 4-cut photostrips straight from laptops, tablets, or phones without mall queues or extra app installs.'}
        </p>
        <p>
          {locale === 'id'
            ? 'Di sisi komersial, kami menggabungkan fleksibilitas web dengan aplikasi desktop Funcambooth agar vendor acara di Indonesia dapat menjalankan booth DSLR dan printer thermal dengan biaya langganan terjangkau.'
            : 'On the commercial side, our Funcambooth desktop app connects Canon/Sony DSLRs and thermal printers for event vendors across Indonesia at an accessible subscription price.'}
        </p>
      </div>

      <button
        type="button"
        onClick={() => navigate('/booth')}
        className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-6 py-3 text-sm font-extrabold text-[#0A0A0A] pop-shadow cursor-pointer"
      >
        <Camera className="h-4 w-4" />
        <span>{locale === 'id' ? 'Coba Web Booth Sekarang' : 'Try Web Booth Now'}</span>
      </button>
    </section>
  );
}

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const { locale } = useApp();
  const isPrivacy = kind === 'privacy';

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <p className="font-mono-label text-xs font-bold uppercase text-[var(--text-muted)]">
        LEGAL &amp; DATA PROTECTION
      </p>
      <h1 className="font-display text-3xl font-extrabold text-[var(--text)]">
        {isPrivacy
          ? locale === 'id' ? 'Kebijakan Privasi & Pelindungan Data Foto' : 'Privacy & Photo Data Protection Policy'
          : locale === 'id' ? 'Syarat & Ketentuan Layanan' : 'Terms of Service'}
      </h1>

      <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-7 space-y-4 text-sm leading-relaxed text-[var(--text-muted)]">
        {isPrivacy ? (
          <>
            <p>
              <strong>1. Pemrosesan Lokal di Browser:</strong> Seluruh pengambilan gambar dari kamera, penerapan filter, stiker, dan penggabungan frame 1080×1920 dijalankan secara lokal di perangkat Anda. Foto tidak dikirim ke server selama sesi biasa.
            </p>
            <p>
              <strong>2. Tautan QR Share Sementara:</strong> Foto hanya diunggah sementara ke server apabila Anda menekan tombol Bagikan via QR. Setiap tautan menggunakan token acak 128-bit yang tidak dapat ditebak, metadata EXIF/GPS dihapus saat render kanvas, dan file otomatis kedaluwarsa setelah masa simpan berakhir (3 hari untuk paket dasar).
            </p>
            <p>
              <strong>3. Penghapusan Seketika &amp; UU PDP:</strong> Selaras dengan prinsip pelindungan data pribadi (UU No. 27 Tahun 2022), pengguna maupun orang tua/wali dapat menghapus foto QR secara langsung lewat tombol &ldquo;Hapus Sekarang&rdquo; pada halaman hasil.
            </p>
          </>
        ) : (
          <>
            <p>
              <strong>1. Penggunaan Layanan Web &amp; Desktop:</strong> Layanan web Funcam bebas digunakan untuk kebutuhan pribadi. Penggunaan komersial dengan tethering DSLR dan auto-print mengikuti kuota perangkat aktif pada paket Fun Studio (1 perangkat) atau Fun Enterprise (3 perangkat).
            </p>
            <p>
              <strong>2. Frame Buatan Pengguna (UGC):</strong> Pengguna yang mengunggah frame PNG kustom bertanggung jawab penuh atas hak cipta grafis dan memastikan tidak melanggar merek dagang pihak ketiga maupun memuat konten terlarang.
            </p>
          </>
        )}
      </div>
    </section>
  );
}

export function LoginPage() {
  const { locale, navigate } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 6) {
      setMessage(
        locale === 'id'
          ? 'Masukkan email valid dan kata sandi minimal 6 karakter.'
          : 'Enter a valid email and password of at least 6 characters.'
      );
      return;
    }
    setMessage(
      locale === 'id'
        ? `Berhasil masuk sebagai ${email}. Mengalihkan ke ruang foto...`
        : `Signed in as ${email}. Redirecting to booth...`
    );
    setTimeout(() => navigate('/booth'), 900);
  };

  return (
    <section className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-7 pop-shadow space-y-6">
        <div className="inline-flex w-full rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--ink)] p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 rounded-lg py-2 cursor-pointer ${
              mode === 'login' ? 'bg-[#C6FF3D] text-[#0A0A0A]' : 'text-[var(--text-muted)]'
            }`}
          >
            {locale === 'id' ? 'Masuk' : 'Sign In'}
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 rounded-lg py-2 cursor-pointer ${
              mode === 'register' ? 'bg-[#C6FF3D] text-[#0A0A0A]' : 'text-[var(--text-muted)]'
            }`}
          >
            {locale === 'id' ? 'Daftar' : 'Register'}
          </button>
        </div>

        <h1 className="font-display text-2xl font-extrabold">
          {mode === 'login'
            ? locale === 'id' ? 'Masuk ke Akun Funcam' : 'Sign In to Funcam'
            : locale === 'id' ? 'Buat Akun Baru' : 'Create Funcam Account'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="kamu@email.com"
              className="w-full rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3.5 py-2.5 text-sm focus:border-[#C6FF3D] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3.5 py-2.5 text-sm focus:border-[#C6FF3D] focus:outline-none"
            />
          </div>
          {message && <p className="text-xs font-bold text-[#C6FF3D] bg-[#0A0A0A] p-2.5 rounded-xl">{message}</p>}
          <button
            type="submit"
            className="w-full rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] py-3 text-sm font-extrabold text-[#0A0A0A] pop-shadow-hover cursor-pointer"
          >
            {mode === 'login'
              ? locale === 'id' ? 'Masuk Sekarang' : 'Sign In'
              : locale === 'id' ? 'Daftar Gratis' : 'Create Account'}
          </button>
        </form>
      </div>
    </section>
  );
}

const SEO_GUIDES: Record<
  string,
  { title: string; subtitle: string; tips: { heading: string; body: string }[] }
> = {
  '/photobooth-online': {
    title: 'Photobooth Online Gratis Langsung dari Browser',
    subtitle: 'Ambil strip foto 3-cut dan 4-cut tanpa unduh aplikasi tambahan, lengkap dengan stiker Y2K dan QR share.',
    tips: [
      { heading: '1. Siapkan pencahayaan depan', body: 'Hadapkan wajah ke jendela atau layar laptop yang terang agar warna kulit terlihat bersih sebelum difoto.' },
      { heading: '2. Pilih layout 9:16', body: 'Format 1080×1920 otomatis pas diunggah ke Instagram Stories, WhatsApp Status, maupun TikTok.' },
      { heading: '3. Simpan tanpa watermark', body: 'Hasil strip langsung terunduh dalam PNG resolusi penuh secara lokal dari browser.' },
    ],
  },
  '/photobooth-laptop': {
    title: 'Panduan Photobooth Webcam Laptop (Windows & MacBook)',
    subtitle: 'Optimalkan webcam bawaan 720p/1080p dan shortcut keyboard untuk sesi foto bareng teman.',
    tips: [
      { heading: '1. Naikkan kecerahan layar', body: 'Pada ruangan redup, layar laptop putih berfungsi sebagai softbox alami yang memperhalus bayangan wajah.' },
      { heading: '2. Sejajarkan kamera setinggi mata', body: 'Ganjal laptop dengan beberapa buku agar sudut webcam tidak mendongak dari bawah.' },
      { heading: '3. Kontrol via keyboard', body: 'Gunakan mode timer 3 detik agar kamu sempat bergaya jauh dari keyboard sebelum rana berbunyi.' },
    ],
  },
  '/photobooth-hp': {
    title: 'Photobooth Online di HP Android & iPhone',
    subtitle: 'Gunakan kamera depan untuk selfie atau kamera belakang wide-angle untuk foto ramai-ramai di acara.',
    tips: [
      { heading: '1. Buka di Chrome atau Safari', body: 'Hindari membuka lewat tautan in-app browser Instagram atau TikTok karena izin kamera sering dibatasi.' },
      { heading: '2. Tombol Putar Kamera', body: 'Gunakan kamera belakang saat memakai tripod agar ketajaman dan sudut tangkapan lebih lebar.' },
      { heading: '3. Bagikan QR ke teman', body: 'Setelah jadi, tekan Bagikan via QR agar seluruh teman di foto bisa langsung mengunduh ke galeri masing-masing.' },
    ],
  },
  '/photobooth-ipad': {
    title: 'Setup Photobooth iPad & Tablet Mode Kiosk Event',
    subtitle: 'Jadikan iPad sebagai mesin photobooth portabel untuk acara ulang tahun, gathering kantor, atau pop-up booth.',
    tips: [
      { heading: '1. Aktifkan Guided Access di iPadOS', body: 'Kunci layar Safari pada halaman /booth agar tamu acara tidak keluar dari tampilan photobooth.' },
      { heading: '2. Pasang ring light di atas stand iPad', body: 'Kamera iPad akan menghasilkan foto jauh lebih tajam jika didukung cahaya LED 5600K yang stabil.' },
      { heading: '3. Gunakan stiker & QR otomatis', body: 'Tamu cukup scan QR di layar setelah selesai tanpa perlu memasukkan nomor WhatsApp atau email.' },
    ],
  },
  '/webcam-filter-lucu': {
    title: 'Webcam Filter Estetik & Stiker Y2K Online',
    subtitle: 'Eksplorasi 6 preset warna mulai dari Warm Kodak, B&W Film, hingga Cool Neon langsung di preview webcam.',
    tips: [
      { heading: '1. Warm Kodak untuk nuansa retro', body: 'Memberi rona hangat yang cocok dipadukan dengan frame 35mm Film Roll atau Butter Retro 90s.' },
      { heading: '2. B&W Film untuk frame koran', body: 'Kontras hitam putih membuat template Jakarta Daily Press terlihat seperti cetakan surat kabar klasik.' },
      { heading: '3. Tambah stiker setelah jepret', body: 'Pilih bintang, hati, kacamata, atau stempel ISO 400 lalu posisikan dengan sentuhan maupun tombol panah.' },
    ],
  },
};

export function SeoGuidePage({ route }: { route: string }) {
  const { navigate } = useApp();
  const guide = SEO_GUIDES[route] || SEO_GUIDES['/photobooth-online'];

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8">
      <div>
        <p className="font-mono-label text-xs font-bold uppercase text-[#C6FF3D] bg-[#0A0A0A] inline-block px-2.5 py-1 rounded">
          PANDUAN PERANGKAT
        </p>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-base text-[var(--text-muted)]">{guide.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {guide.tips.map((tip) => (
          <div key={tip.heading} className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text)]">{tip.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{tip.body}</p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => navigate('/booth')}
        className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-7 py-3.5 text-sm font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer"
      >
        <Camera className="h-4 w-4" />
        <span>Buka Photobooth Sekarang</span>
      </button>
    </section>
  );
}
