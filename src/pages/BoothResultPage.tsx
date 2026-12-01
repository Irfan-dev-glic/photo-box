import { useEffect, useState } from 'react';
import { ArrowLeft, Download, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ShareRecord } from '../types/funcam';

export function BoothResultPage({ token }: { token: string }) {
  const { navigate, locale } = useApp();
  const [record, setRecord] = useState<ShareRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleted, setDeleted] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/shares/${token}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Foto tidak ditemukan');
        setRecord(data);
      })
      .catch((err) => setError((err as Error).message))
      .finally(() => setLoading(false));
  }, [token]);

  const handleDeleteNow = async () => {
    const res = await fetch(`/api/shares/${token}`, { method: 'DELETE' });
    if (res.ok) {
      setDeleted(true);
      setRecord(null);
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <button
        type="button"
        onClick={() => navigate('/booth')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{locale === 'id' ? 'Kembali ke Ruang Foto' : 'Back to Photo Booth'}</span>
      </button>

      {loading ? (
        <div className="mt-8 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-12 text-center">
          <p className="text-sm text-[var(--text-muted)]">
            {locale === 'id' ? 'Memuat foto QR...' : 'Loading shared photo...'}
          </p>
        </div>
      ) : deleted ? (
        <div className="mt-8 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-10 text-center space-y-4">
          <h1 className="font-display text-2xl font-extrabold">
            {locale === 'id' ? 'Foto Telah Dihapus Permanen' : 'Photo Permanently Deleted'}
          </h1>
          <p className="text-sm text-[var(--text-muted)]">
            {locale === 'id'
              ? 'Tautan QR ini tidak lagi menyimpan salinan foto di server.'
              : 'This QR share link no longer stores any copy on the server.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/booth')}
            className="rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-6 py-2.5 text-sm font-extrabold text-[#0A0A0A] cursor-pointer"
          >
            {locale === 'id' ? 'Foto Lagi' : 'Take Another Strip'}
          </button>
        </div>
      ) : error || !record ? (
        <div className="mt-8 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-10 text-center space-y-4">
          <h1 className="font-display text-2xl font-extrabold">
            {locale === 'id' ? 'Tautan Tidak Tersedia' : 'Link Unavailable'}
          </h1>
          <p className="text-sm text-[var(--text-muted)]">{error}</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-12 items-start">
          <div className="sm:col-span-6 mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border-2 border-[var(--stroke-color)] pop-shadow">
            <img src={record.imageDataUrl} alt={record.frameTitle} className="w-full h-auto block" />
          </div>

          <div className="sm:col-span-6 rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6 space-y-5">
            <div>
              <p className="font-mono-label text-xs text-[var(--text-muted)] uppercase">QR SHARE RESULT</p>
              <h1 className="mt-1 font-display text-2xl font-extrabold">{record.frameTitle}</h1>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {locale === 'id' ? 'Kedaluwarsa pada:' : 'Expires on:'}{' '}
                {new Date(record.expiresAt).toLocaleString('id-ID')}
              </p>
            </div>

            <a
              href={record.imageDataUrl}
              download={`genzcam-share-${record.token.slice(0, 6)}.jpg`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] py-3 text-sm font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover"
            >
              <Download className="h-4 w-4" />
              <span>{locale === 'id' ? 'Unduh ke Perangkat' : 'Download to Device'}</span>
            </a>

            <button
              type="button"
              onClick={handleDeleteNow}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#FF4FA3] bg-transparent py-2.5 text-xs font-bold text-[#FF4FA3] hover:bg-[#FF4FA3] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              <span>{locale === 'id' ? 'Hapus Sekarang (Privasi)' : 'Delete Now (Privacy)'}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
