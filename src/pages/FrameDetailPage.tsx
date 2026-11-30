import { ArrowLeft, Camera } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FramePreviewThumb } from '../components/shared/FramePreviewThumb';

export function FrameDetailPage({ frameId }: { frameId: number }) {
  const { frames, navigate, locale } = useApp();
  const frame = frames.find((f) => f.id === frameId) || frames[0];

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <button
        type="button"
        onClick={() => navigate('/frames')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{locale === 'id' ? 'Kembali ke semua frame' : 'Back to all frames'}</span>
      </button>

      <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12 items-start">
        <div className="md:col-span-5 mx-auto w-full max-w-[280px]">
          <FramePreviewThumb frame={frame} className="pop-shadow" />
        </div>

        <div className="md:col-span-7 space-y-6 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-7">
          <div>
            <p className="font-mono-label text-xs font-bold uppercase text-[var(--text-muted)]">
              FRAME #{frame.id} · {frame.category.toUpperCase()}
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-[var(--text)]">
              {frame.title}
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {locale === 'id' ? 'Kreator:' : 'Author:'} {frame.authorName} ·{' '}
              <span className="tabular-nums">{frame.usageCount.toLocaleString('id-ID')}</span>{' '}
              {locale === 'id' ? 'kali dipakai' : 'uses'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-y border-[var(--surface-2)] py-5 text-sm">
            <div>
              <div className="text-xs text-[var(--text-muted)]">Layout</div>
              <div className="mt-0.5 font-bold uppercase">{frame.layout}</div>
            </div>
            <div>
              <div className="text-xs text-[var(--text-muted)]">Kanvas</div>
              <div className="mt-0.5 font-mono-label font-bold tabular-nums">
                {frame.canvas.width}×{frame.canvas.height}
              </div>
            </div>
            <div>
              <div className="text-xs text-[var(--text-muted)]">
                {locale === 'id' ? 'Jumlah Foto' : 'Photo Slots'}
              </div>
              <div className="mt-0.5 font-bold tabular-nums">{frame.slots.length} pose</div>
            </div>
            <div>
              <div className="text-xs text-[var(--text-muted)]">Footer Label</div>
              <div className="mt-0.5 font-mono-label text-xs font-bold truncate">
                {frame.footerLabel}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate(`/booth?frame=${frame.id}`)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] py-3.5 text-base font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer"
          >
            <Camera className="h-5 w-5" />
            <span>{locale === 'id' ? 'Pakai Frame Ini di Booth' : 'Use This Frame in Booth'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
