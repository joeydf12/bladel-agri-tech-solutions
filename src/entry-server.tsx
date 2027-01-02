// Alleen voor het bouwen: maakt van elke pagina vaste HTML (zie scripts/prerender.mjs).
import { Suspense } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { Writable } from 'node:stream';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, HelmetServerState } from 'react-helmet-async';
import LocalBusinessSchema from './components/LocalBusinessSchema';
import { AppRoutes, preloadRoute } from './routes';
import { setSide } from './lib/side';

export { siteConfig } from './config/site';

export async function render(url: string) {
  await preloadRoute(url);
  setSide('landbouw');
  const context: { helmet?: HelmetServerState } = {};
  const html = await new Promise<string>((resolve, reject) => {
    let out = '';
    const sink = new Writable({
      write(chunk, _enc, done) { out += chunk; done(); },
      final(done) { resolve(out); done(); },
    });
    const stream = renderToPipeableStream(
      <HelmetProvider context={context}>
        <QueryClientProvider client={new QueryClient()}>
          <LocalBusinessSchema />
          <StaticRouter location={url}>
            <Suspense fallback={null}>
              <AppRoutes />
            </Suspense>
          </StaticRouter>
        </QueryClientProvider>
      </HelmetProvider>,
      { onAllReady: () => stream.pipe(sink), onError: reject },
    );
  });
  const h = context.helmet!;
  return { html, head: [h.title, h.meta, h.link, h.script].map((t) => t.toString()).join('') };
}
