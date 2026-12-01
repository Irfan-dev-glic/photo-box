import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Camera,
  Check,
  Copy,
  Download,
  Image as ImageIcon,
  QrCode,
  RefreshCw,
  RotateCw,
  SwitchCamera,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ASSETS, FILTER_PRESETS } from '../data/content';
import { FilterPresetId, PhotoSticker } from '../types/funcam';
import { useCamera } from '../components/booth/useCamera';
import { playBeep, playShutterSound, renderPhotostripCanvas } from '../lib/canvasRenderer';
import { FramePreviewThumb } from '../components/shared/FramePreviewThumb';

const STICKER_PALETTE: { kind: PhotoSticker['kind']; label: string; color: string }[] = [
  { kind: 'star', label: 'Star', color: '#C6FF3D' },
  { kind: 'heart', label: 'Heart', color: '#FF4FA3' },
  { kind: 'spark', label: 'Spark', color: '#3DE1FF' },
  { kind: 'glasses', label: 'Shades', color: '#FFE45E' },
  { kind: 'film', label: 'ISO 400', color: '#FFE45E' },
  { kind: 'crown', label: 'Crown', color: '#C6FF3D' },
];

export function BoothPage() {
  const { frames, path, navigate, incrementFrameUsage, locale } = useApp();

  const initialFrameId = useMemo(() => {
    const search = path.includes('?') ? path.split('?')[1] : window.location.search.slice(1);
    const params = new URLSearchParams(search);
    const id = Number(params.get('frame'));
    return Number.isFinite(id) && frames.some((f) => f.id === id) ? id : frames[0]?.id ?? 150;
  }, [path, frames]);

  const [selectedFrameId, setSelectedFrameId] = useState<number>(initialFrameId);
  const selectedFrame = useMemo(
    () => frames.find((f) => f.id === selectedFrameId) || frames[0],
    [frames, selectedFrameId]
  );

  const [facing, setFacing] = useState<'user' | 'environment'>('user');
  const [mirrorPreview, setMirrorPreview] = useState(true);
  const [countdownSec, setCountdownSec] = useState<0 | 3 | 5>(3);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [filterId, setFilterId] = useState<FilterPresetId>('normal');
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([]);
  const [isShooting, setIsShooting] = useState(false);
  const [activeCountdown, setActiveCountdown] = useState<number | null>(null);
  const [flashActive, setFlashActive] = useState(false);

  const [stickers, setStickers] = useState<PhotoSticker[]>([]);
  const [activeStickerId, setActiveStickerId] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [composedUrl, setComposedUrl] = useState<string>('');
  const [isComposing, setIsComposing] = useState(false);

  // QR Share state
  const [qrLoading, setQrLoading] = useState(false);
  const [shareResult, setShareResult] = useState<{ token: string; shareUrl: string; qrDataUrl: string; expiresAt: string } | null>(null);
  const [shareError, setShareError] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const { videoRef, status: camStatus, error: camError, start: startCamera, stop: stopCamera } = useCamera(facing);
  const captureAbortRef = useRef(false);
  const previewWrapRef = useRef<HTMLDivElement>(null);

  const isInAppBrowser = useMemo(() => {
    const ua = navigator.userAgent || '';
    return /Instagram|FBAN|FBAV|BytedanceWebview|Musical_ly|TikTok/i.test(ua);
  }, []);

  const totalSlots = selectedFrame.slots.length;
  const sessionComplete = capturedPhotos.length >= totalSlots;

  const activeFilter = FILTER_PRESETS.find((f) => f.id === filterId) ?? FILTER_PRESETS[0];

  // Auto-start camera when entering booth
  useEffect(() => {
    if (!sessionComplete) {
      startCamera();
    } else {
      stopCamera();
    }
  }, [facing, sessionComplete, startCamera, stopCamera]);

  // Compose 1080x1920 preview whenever session completes or edits change
  useEffect(() => {
    if (!sessionComplete) {
      setComposedUrl('');
      return;
    }
    let cancelled = false;
    setIsComposing(true);
    renderPhotostripCanvas({
      frame: selectedFrame,
      photos: capturedPhotos.slice(0, totalSlots),
      filterId,
      stickers,
      caption,
      mimeType: 'image/png',
    })
      .then((url) => {
        if (!cancelled) {
          setComposedUrl(url);
          setShareResult(null);
        }
      })
      .finally(() => {
        if (!cancelled) setIsComposing(false);
      });
    return () => {
      cancelled = true;
    };
  }, [sessionComplete, selectedFrame, capturedPhotos, totalSlots, filterId, stickers, caption]);

  const snapSingleFrameFromVideo = useCallback((): string | null => {
    const video = videoRef.current;
    if (!video || video.readyState < 2) return null;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if (mirrorPreview && facing === 'user') {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.92);
  }, [videoRef, mirrorPreview, facing]);

  const triggerShutterEffect = useCallback(() => {
    if (soundEnabled) playShutterSound();
    setFlashActive(true);
    setTimeout(() => setFlashActive(false), 160);
  }, [soundEnabled]);

  const runSession = async () => {
    if (camStatus !== 'ready' || isShooting) return;
    captureAbortRef.current = false;
    setIsShooting(true);
    const photos: string[] = [...capturedPhotos];

    for (let slot = photos.length; slot < totalSlots; slot++) {
      if (captureAbortRef.current) break;

      if (countdownSec > 0) {
        for (let c: number = countdownSec; c >= 1; c--) {
          if (captureAbortRef.current) break;
          setActiveCountdown(c);
          if (soundEnabled) playBeep(c === 1 ? 1046 : 740, 85);
          await new Promise((r) => setTimeout(r, 950));
        }
      }

      if (captureAbortRef.current) break;
      setActiveCountdown(null);
      triggerShutterEffect();
      const shot = snapSingleFrameFromVideo();
      if (shot) {
        photos.push(shot);
        setCapturedPhotos([...photos]);
      }

      if (slot < totalSlots - 1) {
        await new Promise((r) => setTimeout(r, 500));
      }
    }

    setActiveCountdown(null);
    setIsShooting(false);
  };

  const snapNowManual = () => {
    if (camStatus !== 'ready') return;
    triggerShutterEffect();
    const shot = snapSingleFrameFromVideo();
    if (shot) {
      setCapturedPhotos((prev) => [...prev, shot].slice(0, totalSlots));
    }
  };

  const useStudioSamplePhotos = () => {
    const pool = [ASSETS.portrait1, ASSETS.portrait2, ASSETS.heroSession, ASSETS.audienceCreator];
    const filled = Array.from({ length: totalSlots }, (_, i) => pool[i % pool.length]);
    setCapturedPhotos(filled);
  };

  const handleUploadPhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, totalSlots);
    if (!files.length) return;
    const urls = await Promise.all(
      files.map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
            reader.readAsDataURL(file);
          })
      )
    );
    const valid = urls.filter(Boolean);
    if (valid.length) {
      setCapturedPhotos((prev) => [...prev, ...valid].slice(0, totalSlots));
    }
  };

  const handleReset = () => {
    captureAbortRef.current = true;
    setIsShooting(false);
    setActiveCountdown(null);
    setCapturedPhotos([]);
    setStickers([]);
    setShareResult(null);
    setShareError('');
  };

  const handleRetakeSlot = (idx: number) => {
    setCapturedPhotos((prev) => prev.filter((_, i) => i !== idx));
  };

  const addSticker = (item: (typeof STICKER_PALETTE)[number]) => {
    const id = `${item.kind}-${Date.now()}`;
    const next: PhotoSticker = {
      id,
      kind: item.kind,
      label: item.label,
      x: 540,
      y: 960,
      scale: 1,
      rotate: 0,
      color: item.color,
    };
    setStickers((prev) => [...prev, next]);
    setActiveStickerId(id);
  };

  const updateActiveSticker = (patch: Partial<PhotoSticker>) => {
    if (!activeStickerId) return;
    setStickers((prev) => prev.map((s) => (s.id === activeStickerId ? { ...s, ...patch } : s)));
  };

  const activeSticker = stickers.find((s) => s.id === activeStickerId) || null;

  const handlePreviewPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 || !activeStickerId || !previewWrapRef.current) return;
    const rect = previewWrapRef.current.getBoundingClientRect();
    const x = Math.max(40, Math.min(1040, ((e.clientX - rect.left) / rect.width) * 1080));
    const y = Math.max(40, Math.min(1880, ((e.clientY - rect.top) / rect.height) * 1920));
    updateActiveSticker({ x: Math.round(x), y: Math.round(y) });
  };

  const handleDownloadPng = async () => {
    if (!composedUrl) return;
    await incrementFrameUsage(selectedFrame.id);
    const link = document.createElement('a');
    link.href = composedUrl;
    link.download = `genzcam-${selectedFrame.slug}-${Date.now()}.png`;
    link.click();
  };

  const handleCreateQrShare = async () => {
    setQrLoading(true);
    setShareError('');
    try {
      const jpegUrl = await renderPhotostripCanvas({
        frame: selectedFrame,
        photos: capturedPhotos.slice(0, totalSlots),
        filterId,
        stickers,
        caption,
        mimeType: 'image/jpeg',
        quality: 0.9,
      });
      const res = await fetch('/api/shares', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageDataUrl: jpegUrl,
          frameTitle: selectedFrame.title,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal membuat QR Share');
      const fullShareUrl = `${window.location.origin}${data.sharePath}`;
      const qrDataUrl = await QRCode.toDataURL(fullShareUrl, {
        width: 240,
        margin: 2,
        color: { dark: '#0A0A0A', light: '#FFF7EC' },
      });
      await incrementFrameUsage(selectedFrame.id);
      setShareResult({
        token: data.token,
        shareUrl: fullShareUrl,
        qrDataUrl,
        expiresAt: data.expiresAt,
      });
    } catch (err) {
      setShareError((err as Error).message);
    } finally {
      setQrLoading(false);
    }
  };

  const cameraErrorMessages: Record<string, string> = {
    denied:
      locale === 'id'
        ? 'Izin kamera ditolak browser. Aktifkan akses kamera di ikon gembok address bar, atau gunakan Foto Sampel / Unggah Foto.'
        : 'Camera permission denied. Enable camera access in browser site settings, or use Sample / Upload Photo below.',
    'no-device':
      locale === 'id'
        ? 'Kamera tidak ditemukan pada perangkat ini. Kamu tetap bisa mencoba seluruh studio dengan Foto Sampel atau Unggah Foto.'
        : 'No camera detected on this device. You can still test the full studio with Sample Photos or Upload Photo.',
    'in-use':
      locale === 'id'
        ? 'Kamera sedang digunakan oleh aplikasi lain. Tutup aplikasi tersebut lalu coba lagi.'
        : 'Camera is currently in use by another app. Close the other app and retry.',
    insecure:
      locale === 'id'
        ? 'Akses kamera memerlukan HTTPS atau localhost.'
        : 'Camera access requires HTTPS or localhost.',
    unsupported:
      locale === 'id'
        ? 'Browser ini belum mendukung API kamera. Buka di Chrome atau Safari terbaru.'
        : 'Browser does not support camera capture. Open in Chrome or Safari.',
    unknown:
      locale === 'id'
        ? 'Kamera gagal dibuka. Gunakan Foto Sampel atau Unggah Foto untuk melanjutkan.'
        : 'Unable to start camera. Use Sample Photos or Upload Photo to continue.',
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono-label text-xs font-bold uppercase text-[var(--text-muted)]">
            GENZCAM WEB STUDIO · 1080×1920
          </p>
          <h1 className="font-display text-2xl font-extrabold text-[var(--text)] sm:text-3xl">
            {sessionComplete
              ? locale === 'id' ? 'Edit, Stiker & Ekspor' : 'Edit, Stickers & Export'
              : locale === 'id' ? 'Ruang Foto Browser' : 'Browser Photo Booth'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label="Toggle shutter sound"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--surface)] px-3 py-2 text-xs font-bold cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4 text-[#C6FF3D]" /> : <VolumeX className="h-4 w-4" />}
            <span>{soundEnabled ? 'Suara ON' : 'Mute'}</span>
          </button>

          {capturedPhotos.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--surface)] px-3 py-2 text-xs font-bold hover:bg-[var(--surface-2)] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{locale === 'id' ? 'Ulangi Sesi' : 'Reset Session'}</span>
            </button>
          )}
        </div>
      </div>

      {isInAppBrowser && (
        <div className="mb-6 rounded-2xl border-2 border-[#0A0A0A] bg-[#FFE45E] p-4 text-sm font-semibold text-[#0A0A0A]">
          {locale === 'id'
            ? 'Kamu membuka GENZCAM lewat browser bawaan aplikasi (Instagram/TikTok). Untuk kelancaran kamera, buka halaman ini di Chrome atau Safari.'
            : 'In-app browser detected. For reliable camera access, open this link directly in Chrome or Safari.'}
        </div>
      )}

      {!sessionComplete ? (
        /* CAPTURE PHASE */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-2 border-[var(--stroke-color)] bg-[#0A0A0A] pop-shadow">
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                style={{
                  filter: activeFilter.cssFilter,
                  transform: mirrorPreview && facing === 'user' ? 'scaleX(-1)' : 'none',
                }}
                className="h-full w-full object-cover"
              />

              {flashActive && (
                <div className="pointer-events-none absolute inset-0 bg-white/95 transition-opacity" />
              )}

              {activeCountdown !== null && (
                <div
                  aria-live="assertive"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35"
                >
                  <span className="font-display text-8xl font-extrabold text-[#C6FF3D] drop-shadow-[0_4px_0_#0A0A0A] tabular-nums">
                    {activeCountdown}
                  </span>
                </div>
              )}

              {camStatus !== 'ready' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#16161A]/95 p-6 text-center text-[#F5F5F5]">
                  <Camera className="h-10 w-10 text-[#C6FF3D] mb-3" />
                  <h2 className="font-display text-xl font-bold">
                    {camStatus === 'requesting'
                      ? locale === 'id' ? 'Menunggu izin kamera...' : 'Requesting camera permission...'
                      : locale === 'id' ? 'Kamera Belum Aktif' : 'Camera Not Active'}
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">
                    {camError ? cameraErrorMessages[camError] : locale === 'id' ? 'Klik Aktifkan Kamera atau langsung uji coba dengan Foto Sampel.' : 'Click Enable Camera or test immediately with Studio Sample Photos.'}
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={startCamera}
                      className="rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-5 py-2.5 text-sm font-extrabold text-[#0A0A0A] cursor-pointer"
                    >
                      {locale === 'id' ? 'Aktifkan Kamera' : 'Enable Camera'}
                    </button>
                    <button
                      type="button"
                      onClick={useStudioSamplePhotos}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#F5F5F5] bg-[#202026] px-5 py-2.5 text-sm font-bold text-[#F5F5F5] hover:bg-[#2a2a33] cursor-pointer"
                    >
                      <ImageIcon className="h-4 w-4 text-[#FF4FA3]" />
                      <span>{locale === 'id' ? 'Gunakan Foto Sampel' : 'Use Sample Photos'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Top-left shot progress */}
              <div className="absolute left-4 top-4 rounded-xl border border-[#F5F5F5]/30 bg-[#0A0A0A]/80 px-3 py-1.5 font-mono-label text-xs font-bold text-[#F5F5F5] tabular-nums">
                POSE {Math.min(capturedPhotos.length + 1, totalSlots)} / {totalSlots}
              </div>
            </div>

            {/* Camera Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={camStatus !== 'ready' || isShooting}
                  onClick={runSession}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] px-6 py-2.5 text-sm font-extrabold text-[#0A0A0A] pop-shadow-hover cursor-pointer disabled:opacity-50"
                >
                  <Camera className="h-4 w-4" />
                  <span>
                    {isShooting
                      ? locale === 'id' ? 'Sedang Memotret...' : 'Shooting...'
                      : locale === 'id' ? `Mulai Otomatis (${totalSlots} Pose)` : `Auto Shoot (${totalSlots} Poses)`}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={camStatus !== 'ready' || isShooting}
                  onClick={snapNowManual}
                  className="rounded-full border-2 border-[var(--stroke-color)] bg-[var(--ink)] px-4 py-2.5 text-xs font-bold hover:bg-[var(--surface-2)] cursor-pointer disabled:opacity-50"
                >
                  {locale === 'id' ? 'Ambil Sekarang' : 'Snap Now'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--ink)] p-1 text-xs font-bold">
                  {([0, 3, 5] as const).map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => setCountdownSec(sec)}
                      className={`rounded-lg px-2.5 py-1 cursor-pointer ${
                        countdownSec === sec ? 'bg-[#C6FF3D] text-[#0A0A0A]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {sec === 0 ? 'Instan' : `${sec}d`}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setFacing((f) => (f === 'user' ? 'environment' : 'user'))}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3 py-1.5 text-xs font-bold cursor-pointer"
                >
                  <SwitchCamera className="h-3.5 w-3.5" />
                  <span>{facing === 'user' ? 'Depan' : 'Belakang'}</span>
                </button>

                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3 py-1.5 text-xs font-bold hover:bg-[var(--surface-2)]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{locale === 'id' ? 'Unggah' : 'Upload'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleUploadPhotos}
                    className="sr-only"
                  />
                </label>

                <button
                  type="button"
                  onClick={useStudioSamplePhotos}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3 py-1.5 text-xs font-bold hover:bg-[var(--surface-2)] cursor-pointer"
                >
                  <ImageIcon className="h-3.5 w-3.5 text-[#FF4FA3]" />
                  <span>Sampel</span>
                </button>
              </div>
            </div>

            {/* Live Filter Strip */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {FILTER_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setFilterId(preset.id)}
                  className={`shrink-0 rounded-xl border-2 px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    filterId === preset.id
                      ? 'border-[#0A0A0A] bg-[#C6FF3D] text-[#0A0A0A]'
                      : 'border-[var(--stroke-color)]/30 bg-[var(--surface)] text-[var(--text)]'
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Frame Selector & Captured Slots */}
          <div className="lg:col-span-4 space-y-5">
            {capturedPhotos.length > 0 && (
              <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-4">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-display text-sm font-bold">
                    {locale === 'id' ? 'Hasil Jepretan' : 'Captured Shots'}
                  </h2>
                  <span className="font-mono-label text-xs text-[var(--text-muted)] tabular-nums">
                    {capturedPhotos.length}/{totalSlots}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {capturedPhotos.map((src, idx) => (
                    <div key={idx} className="relative aspect-[3/4] overflow-hidden rounded-xl border border-[var(--stroke-color)]/40">
                      <img src={src} alt={`Shot ${idx + 1}`} className="h-full w-full object-cover" />
                      <button
                        type="button"
                        aria-label={`Retake shot ${idx + 1}`}
                        onClick={() => handleRetakeSlot(idx)}
                        className="absolute right-1 top-1 rounded-md bg-black/80 p-1 text-white hover:bg-[#FF4FA3] hover:text-black cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-base font-bold">
                  {locale === 'id' ? 'Pilih Frame' : 'Select Frame'}
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('/frames/create')}
                  className="text-xs font-bold text-[#C6FF3D] bg-[#0A0A0A] px-2 py-1 rounded-lg cursor-pointer"
                >
                  + Buat
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 max-h-[430px] overflow-y-auto pr-1">
                {frames.map((frame) => {
                  const active = frame.id === selectedFrame.id;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => {
                        setSelectedFrameId(frame.id);
                        if (capturedPhotos.length > frame.slots.length) {
                          setCapturedPhotos((prev) => prev.slice(0, frame.slots.length));
                        }
                      }}
                      className={`rounded-2xl border-2 p-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#C6FF3D] bg-[var(--ink)]'
                          : 'border-[var(--stroke-color)]/20 bg-[var(--ink)] hover:border-[var(--stroke-color)]/60'
                      }`}
                    >
                      <FramePreviewThumb frame={frame} />
                      <div className="mt-2 truncate text-xs font-bold text-[var(--text)]">
                        {frame.title}
                      </div>
                      <div className="text-[10px] text-[var(--text-muted)] uppercase">
                        {frame.layout} · {frame.slots.length} foto
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* EDIT & EXPORT PHASE */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              ref={previewWrapRef}
              onPointerMove={handlePreviewPointerMove}
              className="relative w-full max-w-[340px] touch-none select-none overflow-hidden rounded-2xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] pop-shadow"
            >
              {composedUrl ? (
                <img
                  src={composedUrl}
                  alt="Final 1080x1920 photostrip result"
                  className="w-full h-auto block"
                />
              ) : (
                <div className="aspect-[9/16] flex items-center justify-center text-sm text-[var(--text-muted)]">
                  {isComposing ? 'Merender 1080×1920...' : 'Menyiapkan kanvas...'}
                </div>
              )}
            </div>
            <p className="mt-3 text-xs font-mono-label text-[var(--text-muted)]">
              {stickers.length > 0
                ? locale === 'id'
                  ? 'Seret pada gambar atau pakai tombol panah untuk menggeser stiker'
                  : 'Drag on image or use arrow buttons to position active sticker'
                : '1080×1920 PNG · Ready for Stories & TikTok'}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {/* Filter & Frame Switch */}
            <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-5 space-y-4">
              <h2 className="font-display text-lg font-bold">
                {locale === 'id' ? 'Filter & Teks Strip' : 'Filter & Strip Caption'}
              </h2>
              <div className="flex flex-wrap gap-2">
                {FILTER_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setFilterId(preset.id)}
                    className={`rounded-xl border-2 px-3 py-1.5 text-xs font-bold cursor-pointer ${
                      filterId === preset.id
                        ? 'border-[#0A0A0A] bg-[#C6FF3D] text-[#0A0A0A]'
                        : 'border-[var(--stroke-color)]/30 bg-[var(--ink)]'
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[var(--text-muted)] mb-1.5">
                  {locale === 'id' ? 'Catatan di Bawah Foto (Opsional)' : 'Bottom Caption (Optional)'}
                </label>
                <input
                  type="text"
                  maxLength={42}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Jakarta Night Out 2026"
                  className="w-full rounded-xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] px-3.5 py-2 text-sm focus:border-[#C6FF3D] focus:outline-none"
                />
              </div>
            </div>

            {/* Sticker Controls (with accessible keyboard/arrow buttons) */}
            <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold">
                  {locale === 'id' ? 'Stiker Y2K' : 'Y2K Stickers'}
                </h2>
                {stickers.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setStickers([]);
                      setActiveStickerId(null);
                    }}
                    className="text-xs font-bold text-[#FF4FA3] cursor-pointer"
                  >
                    {locale === 'id' ? 'Hapus Semua' : 'Clear All'}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {STICKER_PALETTE.map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() => addSticker(item)}
                    className="rounded-xl border-2 border-[var(--stroke-color)]/40 bg-[var(--ink)] px-3.5 py-2 text-xs font-bold hover:border-[#C6FF3D] cursor-pointer"
                  >
                    + {item.label}
                  </button>
                ))}
              </div>

              {activeSticker && (
                <div className="rounded-2xl border border-[var(--stroke-color)]/30 bg-[var(--ink)] p-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Move sticker left"
                      onClick={() => updateActiveSticker({ x: Math.max(40, activeSticker.x - 45) })}
                      className="rounded-lg border border-[var(--stroke-color)]/30 p-2 hover:bg-[var(--surface-2)] cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Move sticker up"
                      onClick={() => updateActiveSticker({ y: Math.max(40, activeSticker.y - 45) })}
                      className="rounded-lg border border-[var(--stroke-color)]/30 p-2 hover:bg-[var(--surface-2)] cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Move sticker down"
                      onClick={() => updateActiveSticker({ y: Math.min(1880, activeSticker.y + 45) })}
                      className="rounded-lg border border-[var(--stroke-color)]/30 p-2 hover:bg-[var(--surface-2)] cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Move sticker right"
                      onClick={() => updateActiveSticker({ x: Math.min(1040, activeSticker.x + 45) })}
                      className="rounded-lg border border-[var(--stroke-color)]/30 p-2 hover:bg-[var(--surface-2)] cursor-pointer"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveSticker({ scale: Math.max(0.5, Number((activeSticker.scale - 0.2).toFixed(1))) })
                      }
                      className="rounded-lg border border-[var(--stroke-color)]/30 px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-mono-label text-xs tabular-nums">
                      {activeSticker.scale.toFixed(1)}×
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveSticker({ scale: Math.min(2.4, Number((activeSticker.scale + 0.2).toFixed(1))) })
                      }
                      className="rounded-lg border border-[var(--stroke-color)]/30 px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      aria-label="Rotate sticker"
                      onClick={() => updateActiveSticker({ rotate: (activeSticker.rotate + 15) % 360 })}
                      className="rounded-lg border border-[var(--stroke-color)]/30 p-2 cursor-pointer"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Remove sticker"
                      onClick={() => {
                        setStickers((prev) => prev.filter((s) => s.id !== activeSticker.id));
                        setActiveStickerId(null);
                      }}
                      className="rounded-lg border border-[#FF4FA3]/50 p-2 text-[#FF4FA3] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Export & QR Share */}
            <div className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-5 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={!composedUrl}
                  onClick={handleDownloadPng}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] py-3.5 text-sm font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer disabled:opacity-50"
                >
                  <Download className="h-4 w-4" />
                  <span>{locale === 'id' ? 'Simpan PNG (1080×1920)' : 'Download PNG (1080×1920)'}</span>
                </button>

                <button
                  type="button"
                  disabled={!composedUrl || qrLoading}
                  onClick={handleCreateQrShare}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#FF4FA3] py-3.5 text-sm font-extrabold text-[#0A0A0A] pop-shadow-hover cursor-pointer disabled:opacity-50"
                >
                  <QrCode className="h-4 w-4" />
                  <span>
                    {qrLoading
                      ? locale === 'id' ? 'Membuat QR...' : 'Generating QR...'
                      : locale === 'id' ? 'Bagikan via QR' : 'Share via QR'}
                  </span>
                </button>
              </div>

              {shareError && <p className="text-xs font-bold text-[#FF4FA3]">{shareError}</p>}

              {shareResult && (
                <div className="rounded-2xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] p-4 flex flex-col sm:flex-row items-center gap-5">
                  <div className="rounded-xl border-2 border-[#0A0A0A] bg-[#FFF7EC] p-2 shrink-0">
                    <img src={shareResult.qrDataUrl} alt="QR Share Code" className="h-32 w-32" />
                  </div>
                  <div className="space-y-2 text-center sm:text-left min-w-0 flex-1">
                    <div className="font-display text-base font-bold">
                      {locale === 'id' ? 'Siap dipindai ke HP!' : 'Ready to scan!'}
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">
                      {locale === 'id'
                        ? 'Tautan otomatis kedaluwarsa dalam 3 hari dan bisa dihapus kapan saja.'
                        : 'Link auto-expires in 3 days and can be deleted anytime.'}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1 justify-center sm:justify-start">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(shareResult.shareUrl);
                          setCopiedLink(true);
                          setTimeout(() => setCopiedLink(false), 1800);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--stroke-color)]/30 bg-[var(--surface)] px-3 py-1.5 text-xs font-bold cursor-pointer"
                      >
                        {copiedLink ? <Check className="h-3.5 w-3.5 text-[#C6FF3D]" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copiedLink ? 'Tersalin' : 'Salin Tautan'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/booth/result/${shareResult.token}`)}
                        className="rounded-xl border border-[#0A0A0A] bg-[#C6FF3D] px-3 py-1.5 text-xs font-bold text-[#0A0A0A] cursor-pointer"
                      >
                        {locale === 'id' ? 'Buka Halaman Hasil' : 'Open Result Page'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
