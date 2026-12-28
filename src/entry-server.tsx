// Build-time only: turns each app page into plain HTML for scripts/prerender.mjs.
import {StrictMode} from 'react';
import {prerenderToNodeStream} from 'react-dom/static';
import {StaticRouter} from 'react-router-dom';
import {AppRoutes} from './App';
import {seoCapture} from './lib/pageData';

export {APP_ROUTES} from './lib/routes';

export async function render(url: string): Promise<{html: string; seo: any}> {
  seoCapture.current = null;
  const {prelude} = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
    // Keep the page in reading order rather than streaming it in chunks.
    {progressiveChunkSize: Infinity},
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return {html, seo: seoCapture.current};
}