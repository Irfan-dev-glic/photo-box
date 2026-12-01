import type { PaymentOrder, ServerFrame, ShareItem } from './types.ts';
import { createSupabase } from './supabase.ts';

type FrameInput = Omit<ServerFrame, 'id' | 'slug' | 'usageCount' | 'createdAt'>;
type FrameRow = { id: number; frame: FrameInput; usage_count: number; created_at: string };
type ShareRow = { token: string; frame_title: string; content_type: string; created_at: string; expires_at: string };
type OrderRow = {
  order_id: string; plan_id: PaymentOrder['planId']; duration: PaymentOrder['duration'];
  currency: PaymentOrder['currency']; amount: number; method: string; email: string;
  status: PaymentOrder['status']; license_key: string | null; created_at: string; paid_at: string | null;
};
const toFrame = (row: FrameRow): ServerFrame => ({
  ...row.frame, id: row.id, usageCount: row.usage_count, createdAt: row.created_at,
  slug: `${row.frame.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'frame'}-${row.id}`,
});
const toOrder = (row: OrderRow): PaymentOrder => ({
  orderId: row.order_id, planId: row.plan_id, duration: row.duration, currency: row.currency,
  amount: Number(row.amount), method: row.method, email: row.email, status: row.status,
  licenseKey: row.license_key ?? undefined, createdAt: row.created_at, paidAt: row.paid_at ?? undefined,
});

export function createStore() {
  const db = createSupabase();
  const frames = new Map<number, ServerFrame>();
  const overrides = new Map<number, number>();
  const shares = new Map<string, ShareItem>();
  const orders = new Map<string, PaymentOrder>();
  let nextFrameId = 2001;

  const readShareRow = async (token: string) =>
    (await db!.rest<ShareRow[]>(`photo_shares?token=eq.${token}&limit=1`))[0];

  const removeShare = async (token: string) => {
    if (!db) return shares.delete(token);
    if (!await readShareRow(token)) return false;
    // Keep metadata for retries until Storage has confirmed deletion.
    await db.remove(token);
    const removed = await db.rest<ShareRow[]>(`photo_shares?token=eq.${token}`, 'DELETE');
    return removed.length > 0;
  };

  return {
    mode: db ? 'supabase' : 'memory',
    async ready() {
      if (db) await db.rest<unknown[]>('custom_frames?select=id&limit=1');
    },
    async listFrames() {
      if (!db) return { customFrames: [...frames.values()].reverse(), usageOverrides: Object.fromEntries(overrides) };
      const [rows, usage] = await Promise.all([
        db.rest<FrameRow[]>('custom_frames?order=id.desc'),
        db.rest<{ frame_id: number; usage_count: number }[]>('frame_usage?select=frame_id,usage_count'),
      ]);
      return { customFrames: rows.map(toFrame), usageOverrides: Object.fromEntries(usage.map(row => [row.frame_id, row.usage_count])) };
    },
    async createFrame(frame: FrameInput) {
      if (db) return toFrame((await db.rest<FrameRow[]>('custom_frames', 'POST', { frame }))[0]);
      const created = toFrame({ id: nextFrameId++, frame, usage_count: 1, created_at: new Date().toISOString() });
      frames.set(created.id, created);
      return created;
    },
    async useFrame(id: number): Promise<number | null> {
      if (db) return db.rest('rpc/increment_frame_usage', 'POST', { p_frame_id: id });
      if (id >= 2001) {
        const frame = frames.get(id);
        return frame ? ++frame.usageCount : null;
      }
      const count = (overrides.get(id) ?? 0) + 1;
      overrides.set(id, count);
      return count;
    },
    async createShare(item: ShareItem, bytes: Uint8Array<ArrayBuffer>, contentType: string) {
      if (!db) { shares.set(item.token, item); return; }
      await db.rest('photo_shares', 'POST', {
        token: item.token, frame_title: item.frameTitle, content_type: contentType,
        created_at: item.createdAt, expires_at: item.expiresAt,
      });
      try {
        await db.upload(item.token, bytes, contentType);
      } catch (error) {
        await removeShare(item.token).catch(() => {}); // Expiry cleanup retries if rollback fails.
        throw error;
      }
    },
    async getShare(token: string): Promise<ShareItem | 'expired' | null> {
      if (!db) {
        const item = shares.get(token);
        if (!item) return null;
        return Date.parse(item.expiresAt) <= Date.now() ? 'expired' : item;
      }
      const row = await readShareRow(token);
      if (!row) return null;
      if (Date.parse(row.expires_at) <= Date.now()) return 'expired';
      const bytes = await db.download(token);
      if (!bytes) return null;
      if (Date.parse(row.expires_at) <= Date.now()) return 'expired';
      return {
        token, frameTitle: row.frame_title, createdAt: row.created_at, expiresAt: row.expires_at,
        imageDataUrl: `data:${row.content_type};base64,${bytes.toString('base64')}`,
      };
    },
    removeShare,
    async purgeExpiredShares() {
      if (!db) {
        for (const [token, item] of shares) if (Date.parse(item.expiresAt) <= Date.now()) shares.delete(token);
        return;
      }
      const rows = await db.rest<Pick<ShareRow, 'token'>[]>(
        `photo_shares?select=token&expires_at=lte.${encodeURIComponent(new Date().toISOString())}&order=expires_at&limit=100`,
      );
      for (let i = 0; i < rows.length; i += 5) {
        const results = await Promise.allSettled(rows.slice(i, i + 5).map(row => removeShare(row.token)));
        if (results.some(result => result.status === 'rejected')) console.warn('QR cleanup failed for an expired photo; will retry.');
      }
    },
    async createOrder(order: PaymentOrder) {
      if (!db) { orders.set(order.orderId, order); return; }
      await db.rest('checkout_orders', 'POST', {
        order_id: order.orderId, plan_id: order.planId, duration: order.duration, currency: order.currency,
        amount: order.amount, method: order.method, email: order.email, created_at: order.createdAt,
      });
    },
    async confirmDemoOrder(id: string, paidAt: string, licenseKey: string) {
      if (!db) {
        const order = orders.get(id);
        if (!order) return null;
        if (order.status !== 'pending') return { order, idempotent: true };
        Object.assign(order, { paidAt, licenseKey, status: 'paid' });
        return { order, idempotent: false };
      }
      const filter = `checkout_orders?order_id=eq.${id}`;
      const [updated] = await db.rest<OrderRow[]>(`${filter}&status=eq.pending`, 'PATCH', {
        status: 'paid', paid_at: paidAt, license_key: licenseKey,
      });
      if (updated) return { order: toOrder(updated), idempotent: false };
      const [existing] = await db.rest<OrderRow[]>(filter);
      return existing ? { order: toOrder(existing), idempotent: true } : null;
    },
  };
}
