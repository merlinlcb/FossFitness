// Sub-pages that are only a detour from their page (Nutrition → Water, Fasting, Nutrition facts).
// They close when you leave the page or the app goes to the background, so coming back shows
// the page itself instead of the detail you last logged from.
const DETOURS = { nutrition: ['water', 'fast', 'facts'] };

// pages = { [pageKey]: { sub, day, gen } }. Returns the same object when nothing needs closing,
// so React skips the re-render.
export function closeDetours(pages, keepKey = null) {
  let next = pages;
  for (const key of Object.keys(DETOURS)) {
    if (key === keepKey) continue;
    const info = pages[key];
    if (info && DETOURS[key].includes(info.sub)) {
      if (next === pages) next = { ...pages };
      next[key] = { ...info, sub: null };
    }
  }
  return next;
}
