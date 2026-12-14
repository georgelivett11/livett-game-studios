import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { sendFetchResponse, toFetchRequest } from './server/node-adapter.ts';

/**
 * Serves POST /api/contact during `npm run dev` using the exact handler the
 * Netlify Function uses in production, so the form works end-to-end locally.
 */
function contactApi(env: Record<string, string>): Plugin {
  return {
    name: 'livett-contact-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        try {
          const { handleContact } = await server.ssrLoadModule('/server/contact-handler.ts');
          const request = await toFetchRequest(req, `http://${req.headers.host}${req.originalUrl ?? '/api/contact'}`);
          const response = await handleContact(request, {
            env,
            ip: req.socket.remoteAddress,
          });
          await sendFetchResponse(res, response);
        } catch (error) {
          server.config.logger.error(String(error));
          res.statusCode = 500;
          res.end();
        }
      });
    },
    transformIndexHtml() {
      return [{ tag: 'title', children: 'LIVETT GAME STUDIOS (development)', injectTo: 'head' }];
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.SITE_URL || env.URL || 'http://localhost:4173').replace(/\/+$/, '');

  return {
    plugins: [react(), contactApi(env)],
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
    },
    build: {
      target: 'es2022',
      assetsInlineLimit: 0,
      manifest: true,
    },
    ssr: {
      noExternal: ['@fontsource-variable/space-grotesk', '@fontsource-variable/manrope'],
    },
  };
});
