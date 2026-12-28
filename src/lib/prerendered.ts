// True when the page arrived with its content already in the HTML (only "/" is built that way).
// Read once at load, before React touches #root.
export const isPrerendered =
  typeof document === 'undefined' ||
  Boolean(document.getElementById('root')?.firstElementChild);