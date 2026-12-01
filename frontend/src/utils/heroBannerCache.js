const CACHE_PREFIX = 'idea_hero_cache_v1_';

/**
 * Reads cached Sanity hero/banner data from sessionStorage so page refreshes
 * display the real CMS image immediately without flashing a fallback image.
 */
export function getCachedHeroData(key) {
  try {
    const raw = sessionStorage.getItem(`${CACHE_PREFIX}${key}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Persists fetched Sanity hero/banner data into sessionStorage.
 */
export function setCachedHeroData(key, value) {
  try {
    if (value) {
      sessionStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota or private browsing errors
  }
}
