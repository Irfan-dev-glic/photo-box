import { useState } from "react";
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Download,
  Monitor,
  QrCode,
  Sparkles,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { COPY } from "../lib/i18n";
import { ASSETS, TESTIMONIALS } from "../data/content";
import { PLANS } from "../data/plans";
import { Currency, Duration, Plan } from "../types/funcam";
import { AnimatedCounter } from "../components/shared/AnimatedCounter";
import { FramePreviewThumb } from "../components/shared/FramePreviewThumb";
import { CheckoutModal } from "../components/landing/CheckoutModal";

export function LandingPage() {
  const { locale, navigate, frames } = useApp();
  const t = COPY[locale];

  const [currency, setCurrency] = useState<Currency>("IDR");
  const [duration, setDuration] = useState<Duration>("30d");
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const slides = [
    {
      title:
        locale === "id"
          ? "01. Live Webcam & Mirror Mode"
          : "01. Live Webcam & Mirror Mode",
      desc:
        locale === "id"
          ? "Preview cermin natural di layar, sementara teks pada frame tetap terbaca normal pada hasil akhir 1080×1920."
          : "Natural mirror preview on screen while frame typography stays un-mirrored in the final 1080×1920 render.",
      badge: "1920×1080 Input",
      image: ASSETS.heroSession,
    },
    {
      title:
        locale === "id"
          ? "02. Katalog Frame 3-Cut & 4-Cut"
          : "02. 3-Cut & 4-Cut Frame Library",
      desc:
        locale === "id"
          ? "Pilih gaya Neon Night, Y2K Candy, Koran Jakarta Daily, atau 35mm Kodak roll sesuai suasana acara."
          : "Switch between Neon Night, Y2K Candy, Jakarta Daily Press, or 35mm Kodak film roll layouts.",
      badge: "4 Categories",
      image: ASSETS.audienceCreator,
    },
    {
      title:
        locale === "id"
          ? "03. Filter Warna & Stiker Y2K"
          : "03. Color Grading & Y2K Stickers",
      desc:
        locale === "id"
          ? "Sentuhan Warm Kodak, B&W Film, atau Soft Y2K lengkap dengan stiker yang bisa digeser via sentuhan maupun keyboard."
          : "Apply Warm Kodak, B&W Film, or Soft Y2K filters with stickers draggable by touch or arrow keys.",
      badge: "6 Studio Presets",
      image: ASSETS.audienceEo,
    },
    {
      title:
        locale === "id"
          ? "04. Tethering DSLR & Auto-Print"
          : "04. DSLR Tethering & Auto-Print",
      desc:
        locale === "id"
          ? "Mode event offline dengan GENZCAM Desktop: sambungkan kamera Canon/Sony dan cetak thermal dalam hitungan detik."
          : "Offline event kiosk mode via GENZCAM Desktop: tether Canon/Sony DSLRs and print thermal strips instantly.",
      badge: "Desktop Sync",
      image: ASSETS.desktopApp,
    },
  ];

  const featuredFrames = frames.slice(0, 8);
  const marqueeFrames = frames.slice(0, 6);

  const formatMoney = (val: number, curr: Currency) =>
    curr === "IDR"
      ? `Rp ${val.toLocaleString("id-ID")}`
      : `$${val.toFixed(val % 1 === 0 ? 0 : 2)}`;

  return (
    <div className="film-grain">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b-2 border-[var(--stroke-color)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
          style={{
            background: "linear-gradient(135deg, #7C4DFF 0%, #FF4FA3 100%)",
          }}
        />

        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div>
                <p className="font-mono-label text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {t.hero.eyebrow}
                </p>
                <h1
                  className="mt-4 font-display font-extrabold tracking-tight text-[var(--text)] leading-[1.03]"
                  style={{
                    fontSize: "clamp(2.5rem, 4.8vw, 4.1rem)",
                    textWrap: "balance",
                  }}
                >
                  {t.hero.titleStart}
                  <span className="inline-block rounded-2xl border-2 border-[#0A0A0A] bg-[#C6FF3D] px-3 py-0.5 text-[#0A0A0A]">
                    {t.hero.titleHighlight}
                  </span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                  {t.hero.subtitle}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate("/booth")}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-7 py-3.5 text-base font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer"
                  >
                    <Camera className="h-5 w-5" />
                    <span>{t.hero.primaryCta}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/frames")}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--stroke-color)] bg-[var(--surface)] px-6 py-3.5 text-sm font-bold text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors cursor-pointer"
                  >
                    <span>{t.hero.secondaryCta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-xs font-mono-label text-[var(--text-muted)]">
                  {t.hero.privacyNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] pop-shadow">
                <img
                  src={ASSETS.heroSession}
                  alt="Gen Z friends posing inside GENZCAM studio photobooth holding printed strips"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 text-[#F5F5F5]">
                  <div className="font-mono-label text-xs text-[#C6FF3D]">
                    3-CUT &amp; 4-CUT · 1080×1920 PNG
                  </div>
                  <div className="mt-1 font-display text-lg font-bold">
                    {locale === "id"
                      ? "Ambil 3 pose, pilih frame favorit, langsung jadi dalam 15 detik."
                      : "Shoot 3 poses, pick your favorite strip, ready to share in 15 seconds."}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Frame Strip Marquee (single duplication) */}
          <div className="mt-12 overflow-hidden marquee-container rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] py-5">
            <div className="animate-marquee gap-5 px-4">
              {[...marqueeFrames, ...marqueeFrames].map((frame, i) => (
                <button
                  key={`${frame.id}-${i}`}
                  type="button"
                  onClick={() => navigate(`/booth?frame=${frame.id}`)}
                  className="w-32 shrink-0 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6FF3D]"
                >
                  <FramePreviewThumb
                    frame={frame}
                    className="transition-transform duration-200 group-hover:-translate-y-1"
                  />
                  <div className="mt-2 truncate text-xs font-bold text-[var(--text)]">
                    {frame.title}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] capitalize">
                    {frame.category} ·{" "}
                    {frame.usageCount >= 1000
                      ? `${(frame.usageCount / 1000).toFixed(1)}k`
                      : frame.usageCount}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEXT TICKER */}
      <div className="overflow-hidden border-b-2 border-[#0A0A0A] bg-[#FF4FA3] py-3 text-[#0A0A0A] marquee-container">
        <div className="animate-marquee font-mono-label text-sm font-bold tracking-widest whitespace-nowrap">
          <span>{t.ticker.repeat(4)}</span>
          <span>{t.ticker.repeat(4)}</span>
        </div>
      </div>

      {/* ABOUT & AUDIENCE BENTO */}
      <section
        id="about"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
      >
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {t.about.eyebrow}
          </p>
          <h2
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl"
            style={{ textWrap: "balance" }}
          >
            {t.about.title}
          </h2>
          <p className="mt-3 text-base text-[var(--text-muted)]">
            {t.about.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.about.pillars.map((pillar) => (
            <div
              key={pillar.num}
              className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6"
            >
              <div className="font-mono-label text-sm font-bold text-[#C6FF3D] bg-[#0A0A0A] inline-block px-2.5 py-1 rounded-lg">
                {pillar.num}
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[var(--text)]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Asymmetric Audience Bento Grid */}
        <h3 className="mt-14 font-display text-2xl font-extrabold text-[var(--text)]">
          {t.about.audienceTitle}
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-7 overflow-hidden rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] flex flex-col">
            <div className="aspect-[16/9] w-full overflow-hidden border-b-2 border-[var(--stroke-color)]">
              <img
                src={ASSETS.audienceEo}
                alt="Event Organizer photobooth kiosk at twilight venue"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="font-mono-label text-xs font-bold text-[#3DE1FF] bg-[#0A0A0A] inline-block px-2 py-0.5 rounded">
                  EVENT ORGANIZER
                </div>
                <h4 className="mt-3 font-display text-xl font-bold">
                  {locale === "id"
                    ? "Nikahan, konser musik, & pensi sekolah"
                    : "Weddings, music festivals & school proms"}
                </h4>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  {locale === "id"
                    ? "Jalankan kiosk mandiri di tablet atau laptop dengan frame bertema acara dan unduhan QR instan untuk setiap tamu."
                    : "Run a self-serve kiosk on tablets or laptops with custom event frames and instant QR downloads for every guest."}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 overflow-hidden rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] flex flex-col">
            <div className="aspect-[4/3] w-full overflow-hidden border-b-2 border-[var(--stroke-color)]">
              <img
                src={ASSETS.audienceCreator}
                alt="Indonesian content creator shooting webcam photostrips"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 flex-1">
              <div className="font-mono-label text-xs font-bold text-[#FF4FA3] bg-[#0A0A0A] inline-block px-2 py-0.5 rounded">
                CONTENT CREATOR
              </div>
              <h4 className="mt-3 font-display text-xl font-bold">
                {locale === "id"
                  ? "Konten 9:16 siap TikTok & Reels"
                  : "9:16 strips ready for TikTok & Reels"}
              </h4>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {locale === "id"
                  ? "Eksperimen pose bareng bestie langsung dari kamar, tambah stiker, lalu ekspor resolusi penuh."
                  : "Shoot creative poses from your desk, layer Y2K stickers, and export at crisp mobile aspect ratios."}
              </p>
            </div>
          </div>

          <div className="md:col-span-6 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6">
            <div className="font-mono-label text-xs font-bold text-[#0A0A0A] bg-[#FFE45E] inline-block px-2 py-0.5 rounded border border-[#0A0A0A]">
              BUSINESS &amp; BRAND
            </div>
            <h4 className="mt-3 font-display text-xl font-bold">
              {locale === "id"
                ? "Aktivasi pop-up store & peluncuran produk"
                : "Pop-up store & product launch activations"}
            </h4>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {locale === "id"
                ? "Pasang overlay PNG berlogo brand Anda agar setiap foto yang dibagikan pengunjung menjadi promosi organik."
                : "Upload branded transparent PNG overlays so every guest share turns into organic social reach."}
            </p>
          </div>

          <div className="md:col-span-6 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6">
            <div className="font-mono-label text-xs font-bold text-[#0A0A0A] bg-[#C6FF3D] inline-block px-2 py-0.5 rounded border border-[#0A0A0A]">
              PERSONAL USE
            </div>
            <h4 className="mt-3 font-display text-xl font-bold">
              {locale === "id"
                ? "Gratis kapan saja tanpa antre studio"
                : "Free anytime without studio queues"}
            </h4>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {locale === "id"
                ? "Simpan momen wisuda, ulang tahun, atau nongkrong jarak jauh langsung dari browser HP dan laptop."
                : "Capture graduation, birthday, or long-distance hangout moments straight from phone or laptop browsers."}
            </p>
          </div>
        </div>

        {/* STATS BAND */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {t.stats.map((st, idx) => (
            <AnimatedCounter
              key={idx}
              value={st.value}
              suffix={st.suffix}
              label={st.label}
            />
          ))}
        </div>
      </section>

      {/* WORKFLOW CAROUSEL */}
      <section
        id="gallery"
        className="border-y-2 border-[var(--stroke-color)] bg-[var(--surface)] py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-label text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {t.gallery.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--text)]">
                {t.gallery.title}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
                {t.gallery.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous Slide"
                onClick={() =>
                  setSlideIdx((i) => (i - 1 + slides.length) % slides.length)
                }
                className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[var(--stroke-color)] bg-[var(--ink)] hover:bg-[var(--surface-2)] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next Slide"
                onClick={() => setSlideIdx((i) => (i + 1) % slides.length)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[var(--stroke-color)] bg-[var(--ink)] hover:bg-[var(--surface-2)] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 overflow-hidden rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--ink)]">
              <img
                src={slides[slideIdx].image}
                alt={slides[slideIdx].title}
                referrerPolicy="no-referrer"
                className="aspect-[16/9] h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--ink)] p-6">
              <div>
                <span className="font-mono-label text-xs font-bold text-[#C6FF3D] bg-[#0A0A0A] px-2.5 py-1 rounded">
                  {slides[slideIdx].badge}
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-[var(--text)]">
                  {slides[slideIdx].title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {slides[slideIdx].desc}
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex gap-2">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Slide ${i + 1}`}
                      onClick={() => setSlideIdx(i)}
                      className={`h-2 flex-1 rounded-full transition-colors cursor-pointer ${
                        i === slideIdx
                          ? "bg-[#C6FF3D]"
                          : "bg-[var(--surface-2)]"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/booth")}
                  className="w-full rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] py-3 text-sm font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer"
                >
                  {locale === "id"
                    ? "Coba Langsung di Booth"
                    : "Try Live in Booth"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FRAME SHOWCASE */}
      <section
        id="frame"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-label text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {t.frames.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
              {t.frames.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {t.frames.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate("/frames/create")}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#FF4FA3] px-5 py-2.5 text-sm font-bold text-[#0A0A0A] pop-shadow-hover cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>{t.frames.createBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate("/frames")}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--stroke-color)] bg-[var(--surface)] px-5 py-2.5 text-sm font-bold text-[var(--text)] hover:bg-[var(--surface-2)] cursor-pointer"
            >
              <span>{t.frames.viewAllBtn}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {featuredFrames.map((frame) => (
            <div
              key={frame.id}
              className="group rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-4 flex flex-col justify-between transition-transform hover:-translate-y-1"
            >
              <a
                href={`/frames/${frame.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/frames/${frame.id}`);
                }}
                className="block"
              >
                <FramePreviewThumb frame={frame} />
                <div className="mt-3">
                  <h3 className="font-display text-base font-bold text-[var(--text)] truncate">
                    {frame.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)] capitalize tabular-nums">
                    {frame.category} ·{" "}
                    {frame.usageCount.toLocaleString("id-ID")}×
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => navigate(`/booth?frame=${frame.id}`)}
                className="mt-3 w-full rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--ink)] py-2 text-xs font-bold text-[var(--text)] hover:border-[#0A0A0A] hover:bg-[#C6FF3D] hover:text-[#0A0A0A] transition-colors cursor-pointer"
              >
                {locale === "id" ? "Pakai Frame" : "Use Frame"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* DESKTOP APP PROMO */}
      <section className="border-y-2 border-[var(--stroke-color)] bg-[var(--surface)] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border-2 border-[var(--stroke-color)] pop-shadow">
                <img
                  src={ASSETS.desktopApp}
                  alt="GENZCAM Desktop workstation with DSLR camera and thermal strip printer"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono-label text-xs font-bold uppercase tracking-wider text-[#C6FF3D] bg-[#0A0A0A] inline-block px-2.5 py-1 rounded">
                {t.desktop.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
                {t.desktop.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {t.desktop.subtitle}
              </p>
              <ul className="space-y-2.5 text-sm font-medium text-[var(--text)]">
                {t.desktop.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-[#3DE1FF]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => navigate("/apps")}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-6 py-3 text-sm font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>{t.desktop.cta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-label text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {t.pricing.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
              {t.pricing.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {t.pricing.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Currency Segmented Control */}
            <div className="inline-flex rounded-xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-1 text-xs font-bold">
              {(["IDR", "USD"] as Currency[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                    currency === c
                      ? "bg-[#C6FF3D] text-[#0A0A0A]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Duration Segmented Control */}
            <div className="inline-flex rounded-xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-1 text-xs font-bold">
              {(["7d", "30d", "90d"] as Duration[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDuration(d)}
                  className={`rounded-lg px-3 py-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                    duration === d
                      ? "bg-[#C6FF3D] text-[#0A0A0A]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {t.pricing.durations[d]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const currentPrice = plan.prices[duration][currency];
            const originalPrice = plan.originalPrices?.[duration]?.[currency];
            return (
              <div
                key={plan.id}
                className={`rounded-3xl border-2 p-7 flex flex-col justify-between ${
                  plan.popular
                    ? "border-[#C6FF3D] bg-[var(--surface)] pop-shadow"
                    : "border-[var(--stroke-color)] bg-[var(--surface)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-extrabold text-[var(--text)]">
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <span className="rounded-lg border border-[#0A0A0A] bg-[#FFE45E] px-2.5 py-0.5 font-mono-label text-[11px] font-bold text-[#0A0A0A]">
                        {t.pricing.popularBadge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    {plan.tagline[locale]}
                  </p>

                  <div className="mt-6 border-y border-[var(--surface-2)] py-5">
                    {originalPrice && (
                      <div className="text-sm line-through text-[var(--text-muted)] tabular-nums">
                        {formatMoney(originalPrice, currency)}
                      </div>
                    )}
                    <div className="font-display text-4xl font-extrabold text-[var(--text)] tabular-nums">
                      {formatMoney(currentPrice, currency)}
                      <span className="ml-1.5 text-sm font-normal text-[var(--text-muted)]">
                        / {t.pricing.durations[duration]}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-[var(--text)]">
                    <li className="font-semibold">
                      {plan.desktopDevices === 0
                        ? t.pricing.noDesktop
                        : t.pricing.desktopDevicesLabel(plan.desktopDevices)}
                    </li>
                    <li>{t.pricing.retentionLabel(plan.cloudRetentionDays)}</li>
                    {plan.features[locale].map((feat, i) => (
                      <li key={i} className="text-[var(--text-muted)]">
                        · {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPlan(plan)}
                  className={`mt-8 w-full rounded-full border-2 py-3 text-sm font-extrabold transition-colors cursor-pointer ${
                    plan.popular
                      ? "border-[#0A0A0A] bg-[#C6FF3D] text-[#0A0A0A] pop-shadow-hover"
                      : "border-[var(--stroke-color)] bg-[var(--ink)] text-[var(--text)] hover:bg-[#C6FF3D] hover:text-[#0A0A0A] hover:border-[#0A0A0A]"
                  }`}
                >
                  {t.pricing.selectPlan}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-mono-label text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <QrCode className="h-3.5 w-3.5" /> QRIS
          </span>
          <span aria-hidden="true">·</span>
          <span>GoPay</span>
          <span aria-hidden="true">·</span>
          <span>OVO</span>
          <span aria-hidden="true">·</span>
          <span>DANA</span>
          <span aria-hidden="true">·</span>
          <span>Visa &amp; Mastercard</span>
        </div>
      </section>

      {/* TESTIMONIALS MARQUEE */}
      <section className="border-t-2 border-[var(--stroke-color)] bg-[var(--surface)] py-16 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-10">
          <p className="font-mono-label text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {t.testimonials.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--text)]">
            {t.testimonials.title}
          </h2>
        </div>

        <div className="marquee-container overflow-hidden">
          <div className="animate-marquee-reverse gap-5 px-4">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => {
              const accentBg =
                item.accent === "lime"
                  ? "#C6FF3D"
                  : item.accent === "pink"
                    ? "#FF4FA3"
                    : item.accent === "cyan"
                      ? "#3DE1FF"
                      : "#FFE45E";
              return (
                <article
                  key={`${item.id}-${idx}`}
                  className="w-[340px] shrink-0 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--ink)] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="font-mono-label text-[11px] font-bold text-[#0A0A0A] inline-block px-2 py-0.5 rounded"
                      style={{ backgroundColor: accentBg }}
                    >
                      {item.outcome[locale]}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--text)]">
                      “{item.quote[locale]}”
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-3 border-t border-[var(--surface-2)] pt-4">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0A0A0A] font-display text-sm font-extrabold text-[#0A0A0A]"
                      style={{ backgroundColor: accentBg }}
                    >
                      {item.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[var(--text)]">
                        {item.name}
                      </div>
                      <div className="truncate text-xs text-[var(--text-muted)]">
                        {item.role} · {item.organization}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CheckoutModal
        plan={selectedPlan}
        duration={duration}
        currency={currency}
        onClose={() => setSelectedPlan(null)}
      />
    </div>
  );
}
