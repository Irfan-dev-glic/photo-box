import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FrameCategory } from '../types/funcam';
import { FramePreviewThumb } from '../components/shared/FramePreviewThumb';

export function FramesPage() {
  const { frames, navigate, locale } = useApp();
  const [category, setCategory] = useState<'all' | FrameCategory>('all');
  const [query, setQuery] = useState('');

  const categories: { id: 'all' | FrameCategory; label: string }[] = [
    { id: 'all', label: locale === 'id' ? 'Semua' : 'All' },
    { id: 'modern', label: 'Modern' },
    { id: 'cute', label: 'Cute' },
    { id: 'vintage', label: 'Vintage' },
    { id: 'newspaper', label: 'Newspaper' },
  ];

  const filtered = useMemo(() => {
    return frames.filter((f) => {
      const matchCat = category === 'all' || f.category === category;
      const matchSearch =
        !query.trim() ||
        f.title.toLowerCase().includes(query.toLowerCase()) ||
        f.authorName.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [frames, category, query]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-label text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {locale === 'id' ? 'Katalog Template 9:16' : '9:16 Template Directory'}
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold text-[var(--text)]">
            {locale === 'id' ? 'Jelajahi Semua Frame' : 'Explore All Frames'}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => navigate('/frames/create')}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-5 py-2.5 text-sm font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer w-fit"
        >
          <Plus className="h-4 w-4" />
          <span>{locale === 'id' ? 'Buat Frame Sendiri' : 'Create Custom Frame'}</span>
        </button>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5 rounded-2xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-1.5">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                category === c.id
                  ? 'bg-[#C6FF3D] text-[#0A0A0A]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={locale === 'id' ? 'Cari nama frame...' : 'Search frame...'}
            className="w-full rounded-xl border-2 border-[var(--stroke-color)]/40 bg-[var(--surface)] py-2 pl-10 pr-4 text-sm text-[var(--text)] focus:border-[#C6FF3D] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-12 text-center">
          <p className="text-base font-semibold text-[var(--text)]">
            {locale === 'id' ? 'Tidak ada frame yang cocok.' : 'No matching frames found.'}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((frame) => (
            <div
              key={frame.id}
              className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-4 flex flex-col justify-between"
            >
              <a
                href={`/frames/${frame.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/frames/${frame.id}`);
                }}
                className="block"
              >
                <div className="relative">
                  <FramePreviewThumb frame={frame} />
                  {frame.artworkUrl && (
                    <span className="absolute left-2 top-2 rounded-full bg-[#C6FF3D] px-2 py-0.5 font-mono-label text-[9px] font-bold text-[#0A0A0A]">
                      {locale === 'id' ? 'BARU' : 'NEW'}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-display text-base font-bold text-[var(--text)] truncate">
                  {frame.title}
                </h2>
                <p className="mt-0.5 text-xs text-[var(--text-muted)] capitalize tabular-nums">
                  {frame.category} · {frame.layout} · {frame.usageCount.toLocaleString('id-ID')}×
                </p>
              </a>
              <button
                type="button"
                onClick={() => navigate(`/booth?frame=${frame.id}`)}
                className="mt-3 w-full rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--ink)] py-2 text-xs font-bold hover:bg-[#C6FF3D] hover:text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
              >
                {locale === 'id' ? 'Pakai di Booth' : 'Open in Booth'}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
