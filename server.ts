import express from 'express';
import crypto from 'crypto';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '7mb' }));

interface ServerFrame {
  id: number;
  slug: string;
  title: string;
  category: 'modern' | 'cute' | 'vintage' | 'newspaper';
  layout: 'strip3' | 'grid4' | 'single';
  canvas: { width: 1080; height: 1920 };
  slots: { x: number; y: number; w: number; h: number; rotate?: number }[];
  bgColor: string;
  accentColor: string;
  textColor: string;
  borderStyle: 'solid' | 'dashed' | 'film' | 'editorial';
  footerLabel: string;
  badgeText?: string;
  overlayDataUrl?: string;
  usageCount: number;
  authorName: string;
  createdAt: string;
}

interface ShareItem {
  token: string;
  imageDataUrl: string;
  frameTitle: string;
  createdAt: string;
  expiresAt: string;
}

interface PaymentOrder {
  orderId: string;
  planId: 'basic' | 'studio' | 'enterprise';
  duration: '7d' | '30d' | '90d';
  currency: 'IDR' | 'USD';
  amount: number;
  method: string;
  email: string;
  status: 'pending' | 'paid' | 'expired';
  licenseKey?: string;
  createdAt: string;
  paidAt?: string;
}

const customFrames: ServerFrame[] = [];
const usageOverrides = new Map<number, number>();
const sharesStore = new Map<string, ShareItem>();
const ordersStore = new Map<string, PaymentOrder>();
const shareRateLimit = new Map<string, { count: number; resetAt: number }>();

const PLAN_PRICES = {
  basic: { '7d': { IDR: 20000, USD: 1.5 }, '30d': { IDR: 50000, USD: 3.5 }, '90d': { IDR: 125000, USD: 8.5 } },
  studio: { '7d': { IDR: 49000, USD: 3.5 }, '30d': { IDR: 120000, USD: 8 }, '90d': { IDR: 299000, USD: 20 } },
  enterprise: { '7d': { IDR: 99000, USD: 7 }, '30d': { IDR: 250000, USD: 16 }, '90d': { IDR: 625000, USD: 40 } },
} as const;

// Periodic cleanup of expired QR share links
setInterval(() => {
  const now = Date.now();
  for (const [token, item] of sharesStore.entries()) {
    if (new Date(item.expiresAt).getTime() <= now) {
      sharesStore.delete(token);
    }
  }
}, 60_000);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/frames', (_req, res) => {
  res.json({
    customFrames,
    usageOverrides: Object.fromEntries(usageOverrides.entries()),
  });
});

app.post('/api/frames', (req, res) => {
  const { title, category, layout, bgColor, accentColor, textColor, borderStyle, footerLabel, overlayDataUrl, authorName } = req.body ?? {};
  if (!title || typeof title !== 'string' || title.trim().length < 2) {
    return res.status(400).json({ error: 'Judul frame minimal 2 karakter.' });
  }
  const allowedCat = ['modern', 'cute', 'vintage', 'newspaper'].includes(category) ? category : 'modern';
  const allowedLayout = ['strip3', 'grid4', 'single'].includes(layout) ? layout : 'strip3';

  if (overlayDataUrl && typeof overlayDataUrl === 'string') {
    if (!overlayDataUrl.startsWith('data:image/png;base64,')) {
      return res.status(400).json({ error: 'Overlay kustom harus berupa PNG transparan.' });
    }
    if (overlayDataUrl.length > 3_000_000) {
      return res.status(400).json({ error: 'Ukuran PNG overlay maksimal 2 MB.' });
    }
  }

  const slots =
    allowedLayout === 'strip3'
      ? [
          { x: 90, y: 120, w: 900, h: 520 },
          { x: 90, y: 675, w: 900, h: 520 },
          { x: 90, y: 1230, w: 900, h: 520 },
        ]
      : allowedLayout === 'grid4'
      ? [
          { x: 80, y: 180, w: 440, h: 700 },
          { x: 560, y: 180, w: 440, h: 700 },
          { x: 80, y: 920, w: 440, h: 700 },
          { x: 560, y: 920, w: 440, h: 700 },
        ]
      : [{ x: 90, y: 300, w: 900, h: 1280 }];

  const id = 2000 + customFrames.length + 1;
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${id}`;

  const created: ServerFrame = {
    id,
    slug,
    title: title.trim().slice(0, 40),
    category: allowedCat,
    layout: allowedLayout,
    canvas: { width: 1080, height: 1920 },
    slots,
    bgColor: typeof bgColor === 'string' ? bgColor : '#0A0A0A',
    accentColor: typeof accentColor === 'string' ? accentColor : '#C6FF3D',
    textColor: typeof textColor === 'string' ? textColor : '#F5F5F5',
    borderStyle: ['solid', 'dashed', 'film', 'editorial'].includes(borderStyle) ? borderStyle : 'solid',
    footerLabel: typeof footerLabel === 'string' && footerLabel.trim() ? footerLabel.trim().slice(0, 32) : 'FUNCAM STUDIO',
    overlayDataUrl: typeof overlayDataUrl === 'string' ? overlayDataUrl : undefined,
    usageCount: 1,
    authorName: typeof authorName === 'string' && authorName.trim() ? authorName.trim().slice(0, 24) : 'Komunitas',
    createdAt: new Date().toISOString(),
  };

  customFrames.unshift(created);
  res.status(201).json({ frame: created });
});

app.post('/api/frames/:id/use', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isFinite(id)) {
    return res.status(400).json({ error: 'Invalid frame id' });
  }
  const custom = customFrames.find((f) => f.id === id);
  if (custom) {
    custom.usageCount += 1;
    return res.json({ id, usageCount: custom.usageCount });
  }
  const current = usageOverrides.get(id) ?? 0;
  usageOverrides.set(id, current + 1);
  return res.json({ id, delta: current + 1 });
});

app.post('/api/shares', (req, res) => {
  const ip = req.ip || 'local';
  const now = Date.now();
  const limit = shareRateLimit.get(ip);
  if (!limit || limit.resetAt < now) {
    shareRateLimit.set(ip, { count: 1, resetAt: now + 60_000 });
  } else {
    if (limit.count >= 25) {
      return res.status(429).json({ error: 'Terlalu banyak permintaan share. Coba lagi sebentar.' });
    }
    limit.count += 1;
  }

  const { imageDataUrl, frameTitle } = req.body ?? {};
  if (
    typeof imageDataUrl !== 'string' ||
    (!imageDataUrl.startsWith('data:image/jpeg;base64,') && !imageDataUrl.startsWith('data:image/png;base64,'))
  ) {
    return res.status(400).json({ error: 'Format gambar tidak valid.' });
  }
  if (imageDataUrl.length > 6_800_000) {
    return res.status(400).json({ error: 'Ukuran gambar melebihi batas 5 MB.' });
  }

  const token = crypto.randomBytes(16).toString('hex');
  const createdAt = new Date().toISOString();
  const expiresAt = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();

  const item: ShareItem = {
    token,
    imageDataUrl,
    frameTitle: typeof frameTitle === 'string' ? frameTitle.slice(0, 60) : 'Funcam Strip',
    createdAt,
    expiresAt,
  };
  sharesStore.set(token, item);

  res.status(201).json({
    token,
    expiresAt,
    sharePath: `/booth/result/${token}`,
  });
});

app.get('/api/shares/:token', (req, res) => {
  const item = sharesStore.get(req.params.token);
  if (!item) {
    return res.status(404).json({ error: 'Foto tidak ditemukan atau sudah dihapus.' });
  }
  if (new Date(item.expiresAt).getTime() <= Date.now()) {
    sharesStore.delete(req.params.token);
    return res.status(410).json({ error: 'Tautan QR sudah kedaluwarsa.' });
  }
  return res.json(item);
});

app.delete('/api/shares/:token', (req, res) => {
  const existed = sharesStore.delete(req.params.token);
  if (!existed) {
    return res.status(404).json({ error: 'Foto tidak ditemukan.' });
  }
  return res.json({ deleted: true });
});

app.post('/api/checkout', (req, res) => {
  const { planId, duration, currency, method, email } = req.body ?? {};
  if (!['basic', 'studio', 'enterprise'].includes(planId)) {
    return res.status(400).json({ error: 'Paket tidak valid.' });
  }
  if (!['7d', '30d', '90d'].includes(duration)) {
    return res.status(400).json({ error: 'Durasi tidak valid.' });
  }
  if (!['IDR', 'USD'].includes(currency)) {
    return res.status(400).json({ error: 'Mata uang tidak valid.' });
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Format email tidak valid.' });
  }

  const pId = planId as 'basic' | 'studio' | 'enterprise';
  const dur = duration as '7d' | '30d' | '90d';
  const curr = currency as 'IDR' | 'USD';
  const amount = PLAN_PRICES[pId][dur][curr];
  const orderId = `FC-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

  const order: PaymentOrder = {
    orderId,
    planId: pId,
    duration: dur,
    currency: curr,
    amount,
    method: typeof method === 'string' ? method : 'QRIS',
    email: email.trim(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  ordersStore.set(orderId, order);
  return res.status(201).json({ order });
});

app.post('/api/checkout/:orderId/confirm', (req, res) => {
  const order = ordersStore.get(req.params.orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order tidak ditemukan.' });
  }
  // Idempotent state transition
  if (order.status === 'paid') {
    return res.json({ order, idempotent: true });
  }
  order.status = 'paid';
  order.paidAt = new Date().toISOString();
  order.licenseKey = `FUNCAM-${order.planId.toUpperCase()}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  return res.json({ order, idempotent: false });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Funcam.id server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
