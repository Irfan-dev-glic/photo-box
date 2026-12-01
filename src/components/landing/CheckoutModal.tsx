import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, X } from 'lucide-react';
import { Currency, Duration, Plan } from '../../types/funcam';
import { useApp } from '../../context/AppContext';

interface Props {
  plan: Plan | null;
  duration: Duration;
  currency: Currency;
  onClose: () => void;
}

const METHODS = ['QRIS', 'GoPay', 'OVO', 'DANA', 'Visa / Mastercard'];

export function CheckoutModal({ plan, duration, currency, onClose }: Props) {
  const { locale } = useApp();
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState('QRIS');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<{
    orderId: string;
    amount: number;
    status: string;
    licenseKey?: string;
  } | null>(null);
  const [qrUrl, setQrUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!order || order.status === 'paid') return;
    QRCode.toDataURL(`GENZCAM-PAY:${order.orderId}:${order.amount}:${currency}`, {
      width: 240,
      margin: 2,
      color: { dark: '#0A0A0A', light: '#FFF7EC' },
    })
      .then(setQrUrl)
      .catch(() => setQrUrl(''));
  }, [order, currency]);

  if (!plan) return null;

  const price = plan.prices[duration][currency];
  const formattedPrice =
    currency === 'IDR'
      ? `Rp ${price.toLocaleString('id-ID')}`
      : `$${price.toFixed(2)}`;

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(locale === 'id' ? 'Masukkan alamat email yang valid.' : 'Please enter a valid email address.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: plan.id,
          duration,
          currency,
          method,
          email,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Checkout error');
      setOrder(data.order);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmPayment = async () => {
    if (!order) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/checkout/${order.orderId}/confirm`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Verification failed');
      setOrder(data.order);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const copyLicense = () => {
    if (!order?.licenseKey) return;
    navigator.clipboard.writeText(order.licenseKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6 text-[var(--text)] pop-shadow">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-xl border border-[var(--stroke-color)]/30 p-2 hover:bg-[var(--surface-2)] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!order ? (
          <form onSubmit={handleCreateOrder} className="space-y-5">
            <div>
              <p className="font-mono-label text-xs text-[var(--text-muted)] uppercase">
                {locale === 'id' ? 'Checkout Langganan' : 'Subscription Checkout'}
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold">{plan.name}</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {duration === '7d' ? '7 Hari' : duration === '30d' ? '30 Hari' : '90 Hari'} ·{' '}
                <span className="font-bold text-[var(--text)] tabular-nums">{formattedPrice}</span>
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@studio.id"
                className="w-full rounded-xl border-2 border-[var(--stroke-color)]/40 bg-[var(--ink)] px-4 py-2.5 text-sm text-[var(--text)] focus:border-[#C6FF3D] focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {locale === 'id' ? 'Metode Pembayaran' : 'Payment Method'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {METHODS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethod(m)}
                    className={`rounded-xl border-2 px-3 py-2 text-xs font-bold text-left transition-colors cursor-pointer ${
                      method === m
                        ? 'border-[#0A0A0A] bg-[#C6FF3D] text-[#0A0A0A]'
                        : 'border-[var(--stroke-color)]/25 bg-[var(--ink)] text-[var(--text)] hover:border-[var(--stroke-color)]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-xs font-semibold text-[#FF4FA3]">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] py-3 text-sm font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer disabled:opacity-60"
            >
              {loading
                ? locale === 'id' ? 'Membuat tagihan...' : 'Creating invoice...'
                : locale === 'id' ? `Bayar ${formattedPrice}` : `Pay ${formattedPrice}`}
            </button>
          </form>
        ) : order.status !== 'paid' ? (
          <div className="space-y-5 text-center">
            <div>
              <p className="font-mono-label text-xs text-[var(--text-muted)]">
                ORDER {order.orderId}
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold">{formattedPrice}</h3>
              <p className="text-xs text-[var(--text-muted)]">
                {method} · {email}
              </p>
            </div>

            {qrUrl && (
              <div className="mx-auto w-fit rounded-2xl border-2 border-[#0A0A0A] bg-[#FFF7EC] p-3">
                <img src={qrUrl} alt={locale === 'id' ? 'Kode QR demo' : 'Demo QR code'} className="h-44 w-44" />
              </div>
            )}

            <p className="text-xs text-[var(--text-muted)]">
              {locale === 'id'
                ? 'Ini simulasi. Kode QR ini bukan QRIS dan tidak menerima pembayaran.'
                : 'This is a simulation. This QR code does not accept payments.'}
            </p>

            {error && <p className="text-xs font-semibold text-[#FF4FA3]">{error}</p>}

            <button
              type="button"
              disabled={loading}
              onClick={handleConfirmPayment}
              className="w-full rounded-full border-2 border-[#0A0A0A] bg-[#C6FF3D] py-3 text-sm font-extrabold text-[#0A0A0A] pop-shadow pop-shadow-hover cursor-pointer"
            >
              {loading
                ? locale === 'id' ? 'Memverifikasi...' : 'Verifying...'
                : locale === 'id' ? 'Simulasikan Pembayaran' : 'Simulate Payment'}
            </button>
          </div>
        ) : (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#0A0A0A] bg-[#C6FF3D] text-[#0A0A0A]">
              <Check className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-extrabold">
                {locale === 'id' ? 'Langganan Aktif' : 'Subscription Active'}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {plan.name} · {order.orderId}
              </p>
            </div>

            {order.licenseKey && (
              <div className="rounded-2xl border-2 border-[var(--stroke-color)]/30 bg-[var(--ink)] p-4 text-left">
                <div className="text-[11px] font-mono-label text-[var(--text-muted)] uppercase">
                  {locale === 'id' ? 'Kunci Lisensi GENZCAM Desktop' : 'GENZCAM Desktop License Key'}
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <code className="font-mono-label text-xs font-bold text-[#C6FF3D] bg-[#0A0A0A] px-2 py-1 rounded">
                    {order.licenseKey}
                  </code>
                  <button
                    type="button"
                    onClick={copyLicense}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--stroke-color)]/30 px-2.5 py-1 text-xs font-semibold hover:bg-[var(--surface-2)] cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'OK' : 'Salin'}</span>
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full border-2 border-[var(--stroke-color)] bg-[var(--surface-2)] py-2.5 text-sm font-bold cursor-pointer"
            >
              {locale === 'id' ? 'Selesai' : 'Done'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
