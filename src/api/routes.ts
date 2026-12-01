import crypto from 'node:crypto';
import express, { Router } from 'express';
import type { ErrorRequestHandler, Request, RequestHandler, Response } from 'express';
import { INITIAL_FRAMES } from '../data/frames.ts';
import type { createStore } from './store.ts';
import type { PaymentOrder, ShareItem } from './types.ts';

const builtInIds = new Set(INITIAL_FRAMES.map(frame => frame.id));


const PLAN_PRICES = {
  basic: { '7d': { IDR: 20000, USD: 1.5 }, '30d': { IDR: 50000, USD: 3.5 }, '90d': { IDR: 125000, USD: 8.5 } },
  studio: { '7d': { IDR: 49000, USD: 3.5 }, '30d': { IDR: 120000, USD: 8 }, '90d': { IDR: 299000, USD: 20 } },
  enterprise: { '7d': { IDR: 99000, USD: 7 }, '30d': { IDR: 250000, USD: 16 }, '90d': { IDR: 625000, USD: 40 } },
} as const;

export function createApi(store: ReturnType<typeof createStore>) {
  const router = Router();
  router.use(express.json({ limit: '7mb' }));
  const shareRateLimit = new Map<string, { count: number; resetAt: number }>();
  const demoCheckout = process.env.NODE_ENV !== 'production';
  const route = (handler: (req: Request, res: Response) => Promise<unknown>): RequestHandler =>
    (req, res, next) => { void handler(req, res).catch(next); };
  let cleaning = false;
  async function cleanup() {
    if (cleaning) return;
    cleaning = true;
    try {
      const now = Date.now();
      for (const [ip, limit] of shareRateLimit) if (limit.resetAt <= now) shareRateLimit.delete(ip);
      await store.purgeExpiredShares();
    } catch (error) {
      console.error('QR cleanup failed:', error);
    } finally {
      cleaning = false;
    }
  }
  void cleanup();
  setInterval(() => void cleanup(), 60_000).unref();

  router.get('/health', route(async (_req, res) => {
    try {
      await store.ready();
      res.json({ ok: true, storage: store.mode });
    } catch (error) {
      console.error('Database health check failed:', error);
      res.status(503).json({ ok: false, storage: store.mode });
    }
  }));
  router.get('/frames', route(async (_req, res) => res.json(await store.listFrames())));

  router.post('/frames', route(async (req, res) => {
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

    const created = await store.createFrame({
      title: title.trim().slice(0, 40),
      category: allowedCat,
      layout: allowedLayout,
      canvas: { width: 1080, height: 1920 },
      slots,
      bgColor: typeof bgColor === 'string' ? bgColor : '#0A0A0A',
      accentColor: typeof accentColor === 'string' ? accentColor : '#C6FF3D',
      textColor: typeof textColor === 'string' ? textColor : '#F5F5F5',
      borderStyle: ['solid', 'dashed', 'film', 'editorial'].includes(borderStyle) ? borderStyle : 'solid',
      footerLabel: typeof footerLabel === 'string' && footerLabel.trim() ? footerLabel.trim().slice(0, 32) : 'GENZCAM STUDIO',
      overlayDataUrl: typeof overlayDataUrl === 'string' ? overlayDataUrl : undefined,
      authorName: typeof authorName === 'string' && authorName.trim() ? authorName.trim().slice(0, 24) : 'Komunitas',
    });
    res.status(201).json({ frame: created });
  }));

  router.post('/frames/:id/use', route(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1 || id > 2147483647) return res.status(400).json({ error: 'ID frame tidak valid.' });
    if (id < 2001 && !builtInIds.has(id)) return res.status(404).json({ error: 'Frame tidak ditemukan.' });
    const count = await store.useFrame(id);
    if (count === null) return res.status(404).json({ error: 'Frame tidak ditemukan.' });
    return res.json(id >= 2001 ? { id, usageCount: count } : { id, delta: count });
  }));

  router.post('/shares', route(async (req, res) => {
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
    if (typeof imageDataUrl !== 'string') return res.status(400).json({ error: 'Format gambar tidak valid.' });
    const match = /^data:(image\/(?:jpeg|png));base64,([A-Za-z0-9+/]+={0,2})$/.exec(imageDataUrl);
    if (!match || match[2].length % 4) return res.status(400).json({ error: 'Format gambar tidak valid.' });
    const bytes = Buffer.from(match[2], 'base64');
    const valid = match[1] === 'image/png'
      ? bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
      : bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
    if (!valid) return res.status(400).json({ error: 'Format gambar tidak valid.' });
    if (bytes.length > 5 * 1024 * 1024) return res.status(400).json({ error: 'Ukuran gambar melebihi batas 5 MiB.' });

    const token = crypto.randomBytes(16).toString('hex');
    const createdAt = new Date().toISOString();
    const expiresAt = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();

    const item: ShareItem = {
      token,
      imageDataUrl,
      frameTitle: typeof frameTitle === 'string' ? frameTitle.slice(0, 60) : 'GENZCAM Strip',
      createdAt,
      expiresAt,
    };
    await store.createShare(item, bytes, match[1]);

    res.status(201).json({
      token,
      expiresAt,
      sharePath: `/booth/result/${token}`,
    });
  }));

  router.get('/shares/:token', route(async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const token = req.params.token;
    const item = /^[a-f0-9]{32}$/.test(token) ? await store.getShare(token) : null;
    if (!item) {
      return res.status(404).json({ error: 'Foto tidak ditemukan atau sudah dihapus.' });
    }
    if (item === 'expired') {
      return res.status(410).json({ error: 'Tautan QR sudah kedaluwarsa.' });
    }
    return res.json(item);
  }));

  router.delete('/shares/:token', route(async (req, res) => {
    const token = req.params.token;
    const existed = /^[a-f0-9]{32}$/.test(token) && await store.removeShare(token);
    if (!existed) {
      return res.status(404).json({ error: 'Foto tidak ditemukan.' });
    }
    return res.json({ deleted: true });
  }));

  router.post('/checkout', route(async (req, res) => {
    res.set('Cache-Control', 'no-store');
    if (!demoCheckout) return res.status(503).json({ error: 'Pembayaran belum tersedia.' });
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
    if (typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Format email tidak valid.' });
    }

    const pId = planId as 'basic' | 'studio' | 'enterprise';
    const dur = duration as '7d' | '30d' | '90d';
    const curr = currency as 'IDR' | 'USD';
    const amount = PLAN_PRICES[pId][dur][curr];
    const orderId = `GC-${crypto.randomBytes(16).toString('hex').toUpperCase()}`;

    const order: PaymentOrder = {
      orderId,
      planId: pId,
      duration: dur,
      currency: curr,
      amount,
      method: typeof method === 'string' ? method.slice(0, 40) : 'QRIS',
      email: email.trim(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    await store.createOrder(order);
    return res.status(201).json({ order });
  }));

  router.post('/checkout/:orderId/confirm', route(async (req, res) => {
    res.set('Cache-Control', 'no-store');
    if (!demoCheckout) return res.status(503).json({ error: 'Pembayaran belum tersedia.' });
    const { orderId } = req.params;
    if (!/^GC-[A-F0-9]{32}$/.test(orderId)) return res.status(404).json({ error: 'Order tidak ditemukan.' });
    const key = `GENZCAM-DEMO-${crypto.randomBytes(16).toString('hex').toUpperCase()}`;
    const result = await store.confirmDemoOrder(orderId, new Date().toISOString(), key);
    if (!result) return res.status(404).json({ error: 'Order tidak ditemukan.' });
    return res.json(result);
  }));

  router.use((_req, res) => res.status(404).json({ error: 'Endpoint tidak ditemukan.' }));
  const handleError: ErrorRequestHandler = (error, _req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.type === 'entity.too.large') return res.status(413).json({ error: 'Ukuran permintaan terlalu besar.' });
    if (error.status === 400) return res.status(400).json({ error: 'Permintaan tidak valid.' });
    console.error('API request failed:', error);
    return res.status(500).json({ error: 'Server gagal memproses permintaan.' });
  };
  router.use(handleError);
  return router;
}

