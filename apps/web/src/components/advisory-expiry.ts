/**
 * Marks dated advisories as past in the browser, so a page expires on time without a new build.
 *
 * `advisoryState` in `advisory.ts` puts `data-dp-ends` on an element only while its advisory is
 * current. When that moment passes, the expiry notice appears and the homepage entry disappears.
 * Kept this small because it ships on every page.
 */
for (const element of document.querySelectorAll<HTMLElement>('[data-dp-ends]')) {
  if (Date.now() >= Number(element.dataset['dpEnds'])) element.toggleAttribute('hidden')
}
