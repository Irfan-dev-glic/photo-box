import { Camera, Check, Laptop, Printer, Shield } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/content';

export function AppsPage() {
  const { navigate, locale } = useApp();
  const [os, setOs] = useState<'windows' | 'macos'>('windows');
  const [downloaded, setDownloaded] = useState(false);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="font-mono-label text-xs font-bold uppercase text-[#C6FF3D] bg-[#0A0A0A] inline-block px-2.5 py-1 rounded">
            GENZCAM Desktop
          </p>
          <h1 className="font-display text-4xl font-extrabold text-[var(--text)] sm:text-5xl">
            {locale === 'id'
              ? 'Software Photobooth Event dengan DSLR & Auto-Print'
              : 'Event Photobooth Software with DSLR & Auto-Print'}
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-muted)]">
            {locale === 'id'
              ? 'Dirancang khusus untuk pengusaha photobooth, wedding organizer, dan aktivasi brand. Tetap lancar dipakai di gedung tanpa sinyal internet stabil.'
              : 'Built specifically for photobooth vendors, wedding organizers, and brand activations. Runs reliably even inside venues with weak Wi-Fi.'}
          </p>

          <div className="inline-flex rounded-xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setOs('windows')}
              className={`rounded-lg px-4 py-2 cursor-pointer ${
                os === 'windows' ? 'bg-[#C6FF3D] text-[#0A0A0A]' : 'text-[var(--text-muted)]'
              }`}
            >
              Windows 10 / 11 (x64)
            </button>
            <button
              type="button"
              onClick={() => setOs('macos')}
              className={`rounded-lg px-4 py-2 cursor-pointer ${
                os === 'macos' ? 'bg-[#C6FF3D] text-[#0A0A0A]' : 'text-[var(--text-muted)]'
              }`}
            >
              macOS Apple Silicon / Intel
            </button>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => setDownloaded(true)}
              className="rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-6 py-3 text-sm font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer"
            >
              {downloaded
                ? locale === 'id'
                  ? `Installer ${os === 'windows' ? '.exe' : '.dmg'} Siap`
                  : `${os === 'windows' ? '.exe' : '.dmg'} Installer Ready`
                : locale === 'id'
                ? `Unduh GENZCAM Desktop (${os === 'windows' ? 'Windows' : 'macOS'})`
                : `Download GENZCAM Desktop (${os === 'windows' ? 'Windows' : 'macOS'})`}
            </button>
            <button
              type="button"
              onClick={() => navigate('/#pricing')}
              className="rounded-full border-2 border-[var(--stroke-color)] bg-[var(--surface)] px-6 py-3 text-sm font-bold text-[var(--text)] cursor-pointer"
            >
              {locale === 'id' ? 'Lihat Paket Lisensi' : 'View License Plans'}
            </button>
          </div>

          {downloaded && (
            <p className="flex items-center gap-2 text-xs font-semibold text-[#C6FF3D] bg-[#0A0A0A] w-fit px-3 py-1.5 rounded-xl">
              <Check className="h-3.5 w-3.5" />
              <span>
                {locale === 'id'
                  ? 'Aktifkan dengan kunci lisensi Fun Studio (1 perangkat) atau Fun Enterprise (3 perangkat).'
                  : 'Activate using your Fun Studio (1 device) or Fun Enterprise (3 devices) license key.'}
              </span>
            </p>
          )}
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border-2 border-[var(--stroke-color)] pop-shadow">
            <img
              src={ASSETS.desktopApp}
              alt="GENZCAM Desktop DSLR and thermal printer setup"
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6 space-y-2">
          <Camera className="h-6 w-6 text-[#C6FF3D]" />
          <h2 className="font-display text-xl font-bold">DSLR Tethering</h2>
          <p className="text-sm text-[var(--text-muted)]">
            {locale === 'id'
              ? 'Mendukung Canon EOS dan Sony Alpha via kabel USB dengan live-view halus di layar sentuh.'
              : 'Supports Canon EOS and Sony Alpha over USB with smooth touch-screen live view.'}
          </p>
        </div>
        <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6 space-y-2">
          <Printer className="h-6 w-6 text-[#FF4FA3]" />
          <h2 className="font-display text-xl font-bold">Thermal Auto-Print</h2>
          <p className="text-sm text-[var(--text-muted)]">
            {locale === 'id'
              ? 'Cetak otomatis ke DNP, HiTi, atau Epson L-series dalam format strip 2R maupun 4R penuh.'
              : 'Auto-print directly to DNP, HiTi, or Epson printers in 2R strip or full 4R templates.'}
          </p>
        </div>
        <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6 space-y-2">
          <Laptop className="h-6 w-6 text-[#3DE1FF]" />
          <h2 className="font-display text-xl font-bold">Kiosk Branding</h2>
          <p className="text-sm text-[var(--text-muted)]">
            {locale === 'id'
              ? 'Ganti layar sambutan, tombol sentuh, dan overlay frame sesuai identitas visual klien acara.'
              : 'Customize attract screen, touch controls, and overlay frames to match client event branding.'}
          </p>
        </div>
      </div>

      <div className="mt-10 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <Shield className="h-5 w-5 text-[#FFE45E] shrink-0 mt-0.5" />
          <p className="text-sm text-[var(--text-muted)]">
            {locale === 'id'
              ? 'Belum perlu perangkat desktop? Versi browser gratis tetap siap dipakai kapan saja.'
              : 'Don’t need desktop hardware yet? Our free browser booth is ready anytime.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/booth')}
          className="rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-5 py-2 text-xs font-extrabold text-[#0A0A0A] shrink-0 cursor-pointer"
        >
          Buka Web Booth
        </button>
      </div>
    </section>
  );
}
