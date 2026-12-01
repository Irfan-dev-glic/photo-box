// Server-only client for Supabase PostgREST and Storage. Do not import from React.
export function createSupabase() {
  const url = process.env.SUPABASE_URL?.trim();
  const secret = process.env.SUPABASE_SECRET_KEY?.trim();
  if (!url && !secret && process.env.NODE_ENV !== 'production') return null;
  if (!url || !secret) throw new Error('Set SUPABASE_URL and SUPABASE_SECRET_KEY on the server.');
  const key: string = secret;
  const origin = new URL(url);
  if (origin.protocol !== 'https:' && !(origin.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname))) {
    throw new Error('SUPABASE_URL must use HTTPS (except for local development).');
  }

  async function request(path: string, init: RequestInit = {}, allowMissing = false) {
    const headers = new Headers(init.headers);
    headers.set('apikey', key);
    // Legacy service_role JWTs use Bearer; newer sb_secret keys use apikey only.
    if (key.startsWith('eyJ')) headers.set('Authorization', `Bearer ${key}`);
    const result = await fetch(new URL(path, origin), { ...init, headers, redirect: 'error', signal: AbortSignal.timeout(15_000) });
    if (!result.ok && !(allowMissing && result.status === 404)) {
      throw new Error(`Supabase ${init.method ?? 'GET'} ${path.split('?')[0].replace(/\/[a-f0-9]{32}$/, '/:token')} returned HTTP ${result.status}`);
    }
    return result;
  }

  return {
    async rest<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
      const result = await request(`/rest/v1/${path}`, {
        method,
        headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
      return result.json() as Promise<T>;
    },
    async upload(token: string, bytes: Uint8Array<ArrayBuffer>, contentType: string) {
      await request(`/storage/v1/object/genzcam-shares/${token}`, {
        method: 'POST', headers: { 'Content-Type': contentType }, body: bytes,
      });
    },
    async download(token: string) {
      const result = await request(`/storage/v1/object/authenticated/genzcam-shares/${token}`, {}, true);
      return result.status === 404 ? null : Buffer.from(await result.arrayBuffer());
    },
    async remove(token: string) {
      await request('/storage/v1/object/genzcam-shares', {
        method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prefixes: [token] }),
      });
    },
  };
}
