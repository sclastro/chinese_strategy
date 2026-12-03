export function assetUrl(relativePath) {
  if (
    typeof window !== 'undefined' &&
    window.__INLINE_ASSETS__ &&
    window.__INLINE_ASSETS__[relativePath]
  ) {
    return window.__INLINE_ASSETS__[relativePath];
  }
  const base = import.meta.env.BASE_URL || './';
  return `${base}${relativePath}`;
}
