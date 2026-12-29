export type Findable = { slug: string; title: string; description: string };

/** Little words people type in a question. They match everything, so they're skipped. */
const SKIP = new Set("a an and are at be by can do does for from get has have how i if in is it me my need of on or our should tax the to we what when who with you your".split(" "));

const words = (s: string) => s.toLowerCase().replace(/['’]/g, "").split(/[^a-z0-9]+/).filter(Boolean);
/** "w-2" and "w2" are the same thing to the person typing. */
const tidy = (s: string) => s.replace(/\bw-2/gi, "w2").replace(/\be-mail/gi, "email").replace(/\be-file/gi, "efile");

/** Guides holding every word typed, title matches first. A word matches the start of a word in the guide. */
export function findGuides<T extends Findable>(guides: T[], query: string): T[] {
  const typed = words(tidy(query));
  const kept = typed.filter((w) => !SKIP.has(w));
  const wanted = kept.length ? kept : typed;
  if (!wanted.length) return [];
  const hits = (text: string) => {
    const have = words(tidy(text));
    return wanted.filter((w) => have.some((h) => h.startsWith(w) || (w.length > 3 && w.endsWith("s") && h.startsWith(w.slice(0, -1))))).length;
  };
  return guides
    .map((g) => ({ g, title: hits(g.title), all: hits(`${g.title} ${g.description} ${g.slug.replace(/-/g, " ")}`) }))
    .filter((x) => x.all === wanted.length)
    .sort((a, b) => b.title - a.title)
    .map((x) => x.g);
}
