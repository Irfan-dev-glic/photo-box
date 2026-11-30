import { Moon, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COPY } from '../../lib/i18n';

export function Footer() {
  const { locale, setLocale, theme, toggleTheme, navigate } = useApp();
  const t = COPY[locale].footer;
  const year = new Date().getFullYear();

  const go = (to: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="border-t-2 border-[var(--stroke-color)] bg-[var(--ink)] text-[var(--text)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <a
              href="/"
              onClick={go('/')}
              className="font-display text-2xl font-extrabold tracking-tight inline-block"
            >
              FUNCAM.ID
            </a>
            <p className="text-sm leading-relaxed text-[var(--text-muted)] max-w-xs">
              {t.tagline}
            </p>
            <p className="text-xs font-mono-label text-[var(--text-muted)]">
              {t.madeBy}
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-bold text-[var(--text)]">
              {locale === 'id' ? 'Produk' : 'Product'}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li><a href="/booth" onClick={go('/booth')} className="hover:text-[var(--text)]">Web Photobooth</a></li>
              <li><a href="/frames" onClick={go('/frames')} className="hover:text-[var(--text)]">{locale === 'id' ? 'Koleksi Frame' : 'Frame Library'}</a></li>
              <li><a href="/frames/create" onClick={go('/frames/create')} className="hover:text-[var(--text)]">{locale === 'id' ? 'Buat Frame' : 'Create Frame'}</a></li>
              <li><a href="/apps" onClick={go('/apps')} className="hover:text-[var(--text)]">Funcambooth Desktop</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold text-[var(--text)]">
              {locale === 'id' ? 'Panduan Perangkat' : 'Device Guides'}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li><a href="/photobooth-online" onClick={go('/photobooth-online')} className="hover:text-[var(--text)]">Photobooth Online</a></li>
              <li><a href="/photobooth-laptop" onClick={go('/photobooth-laptop')} className="hover:text-[var(--text)]">Photobooth Laptop</a></li>
              <li><a href="/photobooth-hp" onClick={go('/photobooth-hp')} className="hover:text-[var(--text)]">Photobooth HP</a></li>
              <li><a href="/photobooth-ipad" onClick={go('/photobooth-ipad')} className="hover:text-[var(--text)]">Photobooth iPad Kiosk</a></li>
              <li><a href="/webcam-filter-lucu" onClick={go('/webcam-filter-lucu')} className="hover:text-[var(--text)]">Webcam Filter Studio</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold text-[var(--text)]">
              {locale === 'id' ? 'Bantuan & Legal' : 'Support & Legal'}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li><a href="/about" onClick={go('/about')} className="hover:text-[var(--text)]">{locale === 'id' ? 'Tentang Kami' : 'About Us'}</a></li>
              <li><a href="/faq" onClick={go('/faq')} className="hover:text-[var(--text)]">FAQ</a></li>
              <li><a href="/privacy" onClick={go('/privacy')} className="hover:text-[var(--text)]">{locale === 'id' ? 'Kebijakan Privasi' : 'Privacy Policy'}</a></li>
              <li><a href="/terms" onClick={go('/terms')} className="hover:text-[var(--text)]">{locale === 'id' ? 'Syarat & Ketentuan' : 'Terms of Service'}</a></li>
              <li><a href="/login" onClick={go('/login')} className="hover:text-[var(--text)]">{locale === 'id' ? 'Masuk Akun' : 'Account Login'}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--surface-2)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
            <span>© {year} Funcore Creative Labs</span>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.instagram.com/funcam.id"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text)]"
            >
              Instagram @funcam.id
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.tiktok.com/@funcam.id"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text)]"
            >
              TikTok @funcam.id
            </a>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--surface)] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLocale('id')}
                className={`rounded-lg px-2.5 py-1 transition-colors cursor-pointer ${
                  locale === 'id'
                    ? 'bg-[#C6FF3D] text-[#0A0A0A] font-bold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`rounded-lg px-2.5 py-1 transition-colors cursor-pointer ${
                  locale === 'en'
                    ? 'bg-[#C6FF3D] text-[#0A0A0A] font-bold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.themeLabel}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
