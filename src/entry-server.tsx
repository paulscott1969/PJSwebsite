// Build-time only: turns the homepage into plain HTML for scripts/prerender.mjs.
import {StrictMode} from 'react';
import {prerenderToNodeStream} from 'react-dom/static';
import {StaticRouter} from 'react-router-dom';
import {AppRoutes} from './App';

export async function render(url: string): Promise<string> {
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
  return html;
}