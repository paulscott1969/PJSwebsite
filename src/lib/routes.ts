// Pages built by the React app. Everything else on the site is a plain HTML file in
// public/, so links to those must be normal links, not in-app ones.
export const APP_ROUTES = ['/', '/about', '/services', '/service-areas', '/contact', '/faq', '/plumbing', '/gallery', '/blog'];
export const isAppRoute = (path: string) => APP_ROUTES.includes(path) || path.startsWith('/blog/');
