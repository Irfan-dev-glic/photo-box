import { useState } from 'react';
import { ArrowLeft, Check, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FrameCategory, FrameLayout, FrameTemplate } from '../types/funcam';
import { FramePreviewThumb } from '../components/shared/FramePreviewThumb';

export function FrameCreatePage() {
  const { navigate, refreshFrames, locale } = useApp();
  const [title, setTitle] = useState('Custom Event 2026');
  const [category, setCategory] = useState<FrameCategory>('modern');
  const [layout, setLayout] = useState<FrameLayout>('strip3');
  const [bgColor, setBgColor] = useState('#0A0A0A');
  const [accentColor, setAccentColor] = useState('#C6FF3D');
  const [textColor, setTextColor] = useState('#F5F5F5');
  const [borderStyle, setBorderStyle] = useState<'solid' | 'dashed' | 'film' | 'editorial'>('solid');
  const [footerLabel, setFooterLabel] = useState('MY STUDIO · GENZCAM');
  const [authorName, setAuthorName] = useState('');
  const [overlayDataUrl, setOverlayDataUrl] = useState<string | undefined>(undefined);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const previewFrame: FrameTemplate = {
    id: 9999,
    slug: 'preview',
    title: title || 'Custom Frame',
    category,
    layout,
    canvas: { width: 1080, height: 1920 },
    slots:
      layout === 'strip3'
        ? [
            { x: 90, y: 120, w: 900, h: 520 },
            { x: 90, y: 675, w: 900, h: 520 },
            { x: 90, y: 1230, w: 900, h: 520 },
          ]
        : layout === 'grid4'
        ? [
            { x: 80, y: 180, w: 440, h: 700 },
            { x: 560, y: 180, w: 440, h: 700 },
            { x: 80, y: 920, w: 440, h: 700 },
            { x: 560, y: 920, w: 440, h: 700 },
          ]
        : [{ x: 90, y: 300, w: 900, h: 1280 }],
    bgColor,
    accentColor,
    textColor,
    borderStyle,
    footerLabel: footerLabel || 'GENZCAM',
    overlayDataUrl,
    usageCount: 0,
    authorName: authorName || 'Anda',
  };

  const handleOverlayFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'image/png') {
      setError(locale === 'id' ? 'File overlay harus berformat PNG transparan.' : 'Overlay file must be transparent PNG.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError(locale === 'id' ? 'Ukuran file maksimal 2 MB.' : 'Maximum file size is 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setOverlayDataUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const res = await fetch('/api/frames', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          layout,
          bgColor,
          accentColor,
          textColor,
          borderStyle,
          footerLabel,
          authorName,
          overlayDataUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan frame');
      await refreshFrames();
      navigate(`/booth?frame=${data.frame.id}`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <button
        type="button"
        onClick={() => navigate('/frames')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{locale === 'id' ? 'Kembali ke koleksi frame' : 'Back to frames'}</span>
      </button>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 space-y-5 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-7"
        >
          <div>
            <p className="font-mono-label text-xs font-bold uppercase text-[var(--text-muted)]">
              1080×1920 FRAME STUDIO
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-[var(--text)]">
              {locale === 'id' ? 'Buat Frame Sendiri' : 'Create Custom Frame'}
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1.5">
                {locale === 'id' ? 'Nama Frame' : 'Frame Title'}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3.5 py-2 text-sm focus:border-[#C6FF3D] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1.5">
                {locale === 'id' ? 'Nama Kreator' : 'Creator Name'}
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Studio Kamu"
                className="w-full rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3.5 py-2 text-sm focus:border-[#C6FF3D] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1.5">
                Layout
              </label>
              <select
                value={layout}
                onChange={(e) => setLayout(e.target.value as FrameLayout)}
                className="w-full rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3 py-2 text-sm"
              >
                <option value="strip3">Strip 3 Pose</option>
                <option value="grid4">Grid 4-Cut</option>
                <option value="single">Poster Single</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1.5">
                Kategori
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as FrameCategory)}
                className="w-full rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3 py-2 text-sm"
              >
                <option value="modern">modern</option>
                <option value="cute">cute</option>
                <option value="vintage">vintage</option>
                <option value="newspaper">newspaper</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1.5">
                Background
              </label>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] p-1"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1.5">
                Aksen
              </label>
              <input
                type="color"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] p-1"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1.5">
                Teks
              </label>
              <input
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] p-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1.5">
                Gaya Garis
              </label>
              <select
                value={borderStyle}
                onChange={(e) => setBorderStyle(e.target.value as 'solid' | 'dashed' | 'film' | 'editorial')}
                className="w-full rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3 py-2 text-sm"
              >
                <option value="solid">Solid Minimal</option>
                <option value="dashed">Dashed Y2K</option>
                <option value="film">35mm Film Sprocket</option>
                <option value="editorial">Newspaper Masthead</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1.5">
                Teks Footer Frame
              </label>
              <input
                type="text"
                value={footerLabel}
                onChange={(e) => setFooterLabel(e.target.value)}
                className="w-full rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3.5 py-2 text-sm focus:border-[#C6FF3D] focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-[var(--stroke-color)]/40 bg-[var(--ink)] p-4">
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold text-[var(--text)]">
                  {locale === 'id' ? 'Unggah PNG Overlay Transparan (Opsional)' : 'Upload Transparent PNG Overlay (Optional)'}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  1080×1920 PNG · Maks 2 MB
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--stroke-color)] bg-[var(--surface)] px-3 py-2 text-xs font-bold">
                <Upload className="h-3.5 w-3.5" />
                {overlayDataUrl ? 'Ganti PNG' : 'Pilih PNG'}
              </span>
              <input type="file" accept="image/png" onChange={handleOverlayFile} className="sr-only" />
            </label>
          </div>

          {error && <p className="text-xs font-bold text-[#FF4FA3]">{error}</p>}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] py-3.5 text-sm font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer"
          >
            <Check className="h-4 w-4" />
            <span>
              {saving
                ? locale === 'id' ? 'Menyimpan...' : 'Saving...'
                : locale === 'id' ? 'Simpan & Langsung Pakai di Booth' : 'Save & Open in Booth'}
            </span>
          </button>
        </form>

        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[280px] relative">
            <FramePreviewThumb frame={previewFrame} className="pop-shadow" />
            {overlayDataUrl && (
              <img
                src={overlayDataUrl}
                alt="Custom PNG Overlay Preview"
                className="pointer-events-none absolute inset-0 h-full w-full object-contain rounded-xl"
              />
            )}
          </div>
          <p className="mt-3 font-mono-label text-xs text-[var(--text-muted)]">
            LIVE 1080×1920 PREVIEW
          </p>
        </div>
      </div>
    </section>
  );
}
