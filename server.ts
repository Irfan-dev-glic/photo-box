import dotenv from 'dotenv';
import express from 'express';
import { createServer } from 'node:http';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { createApi } from './src/api/routes.ts';
import { createStore } from './src/api/store.ts';

dotenv.config({ path: ['.env.local', '.env'], quiet: true });

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);
  const store = createStore();
  const server = createServer(app);
  app.use('/api', createApi(store));

  const vite = process.env.NODE_ENV !== 'production'
    ? await createViteServer({
      server: {
        port,
        middlewareMode: true,
        ws: process.env.DISABLE_HMR === 'true' ? false : { server },
        fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/src/api/**', '**/server.ts'] },
      },
      appType: 'spa',
    })
    : null;

  if (vite) {
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => res.sendFile(path.join(distDir, 'index.html')));
  }

  try {
    await new Promise<void>((resolve, reject) => {
      server.once('error', reject);
      server.listen(port, '0.0.0.0', () => {
        server.off('error', reject);
        resolve();
      });
    });
  } catch (error) {
    await vite?.close();
    if ((error as NodeJS.ErrnoException).code === 'EADDRINUSE') {
      console.error(`Port ${port} sudah digunakan. Hentikan proses lama atau jalankan PORT=${port === 3001 ? 3002 : 3001} npm run dev.`);
      process.exitCode = 1;
      return;
    }
    throw error;
  }
  console.log(`GENZCAM server running on http://localhost:${port} (${store.mode})`);
}

startServer().catch(error => {
  console.error('GENZCAM gagal dimulai:', error);
  process.exitCode = 1;
});
