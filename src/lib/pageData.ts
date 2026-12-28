// Blog text is fetched in the browser, but the build puts it in the page as
// window.__PJS_DATA__ so the article is there on first load.
export interface PageData {
  posts?: any[];
  article?: { slug: string; raw: string };
}
export const pageData = (): PageData => (globalThis as any).__PJS_DATA__ ?? {};

// Filled by <SEO> while the build renders a page, read by scripts/prerender.mjs.
export const seoCapture: { current: any } = { current: null };
