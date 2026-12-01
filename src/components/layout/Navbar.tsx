import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COPY } from '../../lib/i18n';

export function Navbar() {
  const { locale, navigate, path } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = COPY[locale].nav;

  const links = [
    { label: t.about, href: '#about' },
    { label: t.frames, href: '/frames' },
    { label: t.pricing, href: '#pricing' },
    { label: t.apps, href: '/apps' },
    { label: t.faq, href: '/faq' },
  ];

  const handleLink = (href: string) => {
    setMobileOpen(false);
    navigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[var(--stroke-color)] bg-[var(--ink)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          className="font-display text-2xl font-extrabold tracking-tight text-[var(--text)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--lime)]"
        >
          GENZCAM
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[var(--text-muted)]">
          {links.map((item) => {
            const active = path === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.href);
                }}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text)] hover:underline underline-offset-4 ${
                  active ? 'text-[var(--text)] underline' : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('/booth')}
            className="hidden sm:inline-flex items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-5 py-2 text-sm font-bold text-[#0A0A0A] whitespace-nowrap shrink-0 pop-shadow pop-shadow-hover cursor-pointer"
          >
            {t.cta}
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] text-[var(--text)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t-2 border-[var(--stroke-color)] bg-[var(--surface)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.href);
                }}
                className="py-2 text-base font-semibold text-[var(--text)] hover:text-[#C6FF3D]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLink('/booth')}
              className="mt-2 w-full rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-5 py-2.5 text-sm font-bold text-[#0A0A0A] cursor-pointer"
            >
              {t.cta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
