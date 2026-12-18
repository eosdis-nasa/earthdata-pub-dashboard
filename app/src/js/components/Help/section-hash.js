// Resolves a URL hash to a help-page section id.
// Section ids are slugs (e.g. "data-publication-request"), but older links still in use
// (notification emails, bookmarks) point at the previous ids, which were the section titles
// ("#Data Publication Request", sent as "#Data%20Publication%20Request"), or at short names.
const slugify = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const resolveSectionId = (hash, sections, aliases = {}) => {
  if (!hash) return null;
  let raw = hash.replace(/^#/, '');
  try {
    raw = decodeURIComponent(raw);
  } catch (e) {
    // Malformed escape sequence: fall back to the raw text.
  }
  if (!raw) return null;
  if (aliases[raw]) return aliases[raw];
  const wanted = slugify(raw);
  const match = sections.find((section) =>
    section.id === raw ||
    section.label === raw ||
    slugify(section.id) === wanted ||
    (section.label && slugify(section.label) === wanted)
  );
  return match ? match.id : (aliases[wanted] || null);
};
