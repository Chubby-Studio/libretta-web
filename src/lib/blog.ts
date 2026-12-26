import { getCollection, type CollectionEntry } from "astro:content";
import { LANGUAGES, language, localized, texts } from "./i18n";

export interface Post {
  code: string;
  slug: string;
  path: string;
  entry: CollectionEntry<"blog">;
}

// Drafts are left out of the published site. `DRAFTS=1 npm run build` (or `npm run dev`) shows them.
const showDrafts = import.meta.env.DEV || process.env.DRAFTS === "1";

let cache: Post[] | undefined;

export async function posts(): Promise<Post[]> {
  if (cache) return cache;
  const entries = await getCollection("blog", ({ data }) => showDrafts || !data.draft);
  const known = new Set(LANGUAGES.map((l) => l.code));
  const list = entries.map((entry) => {
    const [code, slug] = entry.id.split("/");
    if (!known.has(code) || !slug) throw new Error(`Post ${entry.id} must live in src/content/blog/<language>/<slug>.md`);
    return { code, slug, path: localized(code, `blog/${slug}/`), entry };
  });
  const seen = new Set<string>();
  for (const post of list) {
    categoryId(post);
    for (const tag of post.entry.data.tags) tagId(post.code, tag);
    const id = `${post.code}/${post.entry.data.key}`;
    if (seen.has(id)) throw new Error(`Two posts in ${post.code} share the key ${post.entry.data.key}`);
    seen.add(id);
  }
  cache = list.sort((a, b) => b.entry.data.date.getTime() - a.entry.data.date.getTime());
  return cache;
}

export async function postsIn(code: string): Promise<Post[]> {
  return (await posts()).filter((p) => p.code === code);
}

// The blog index opens with the newest post and a grid of the next ones; older posts go on to
// /blog/page/2/ and on, one grid a page.
export const PAGE_SIZE = 12;

export async function blogPages(code: string): Promise<Post[][]> {
  const list = await postsIn(code);
  const pages = [list.slice(0, PAGE_SIZE + 1)];
  for (let i = PAGE_SIZE + 1; i < list.length; i += PAGE_SIZE) pages.push(list.slice(i, i + PAGE_SIZE));
  return pages;
}

export const blogPagePath = (code: string, page: number) => localized(code, page === 1 ? "blog/" : `blog/page/${page}/`);

// Languages that have at least one post: only they get a blog index, a feed and a footer link.
export async function blogLanguages(): Promise<string[]> {
  const codes = new Set((await posts()).map((p) => p.code));
  return LANGUAGES.map((l) => l.code).filter((c) => codes.has(c));
}

export async function translations(post: Post): Promise<Post[]> {
  return (await posts()).filter((p) => p.entry.data.key === post.entry.data.key);
}

// Words of the Markdown body, without code fences, markup or link targets. Scripts written
// without spaces count by character, at the pace such text is read.
export function wordCount(post: Post): number {
  const text = (post.entry.body ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`|~-]/g, " ");
  const dense = text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/gu)?.length ?? 0;
  const words = text.replace(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/gu, " ").split(/\s+/).filter(Boolean).length;
  return words + Math.round(dense / 2);
}

export function readingMinutes(post: Post): number {
  return Math.max(1, Math.round(wordCount(post) / 220));
}

// Up to `count` other posts of the language, the ones of the same category first.
export async function related(post: Post, count = 3): Promise<Post[]> {
  const others = (await postsIn(post.code)).filter((p) => p.slug !== post.slug);
  const category = post.entry.data.category;
  return [...others.filter((p) => category && p.entry.data.category === category), ...others.filter((p) => !category || p.entry.data.category !== category)].slice(0, count);
}

// Categories and tags are written in the language of the post; their pages live at
// /blog/category/<slug>/ and /blog/tag/<slug>/ of that language. Latin accents go; the marks other
// scripts spell with stay, recomposed (NFC) so that the link matches the folder Astro writes.
export function slugify(name: string): string {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
}

export const categoryPath = (code: string, name: string) => localized(code, `blog/category/${slugify(name)}/`);
export const tagPath = (code: string, name: string) => localized(code, `blog/tag/${slugify(name)}/`);
export const authorPath = (code: string, id: string) => localized(code, `blog/author/${id}/`);

// A category or tag page with few posts is a thin page: it exists, but search engines are told to skip it.
export const GROUP_INDEX_MINIMUM = 4;

export interface Group {
  code: string;
  name: string;
  slug: string;
  path: string;
  list: Post[];
}

async function groups(names: (post: Post) => string[], path: (code: string, name: string) => string): Promise<Group[]> {
  const found = new Map<string, Group>();
  for (const post of await posts()) {
    for (const name of names(post)) {
      const slug = slugify(name);
      const id = `${post.code}/${slug}`;
      const group = found.get(id) ?? { code: post.code, name, slug, path: path(post.code, name), list: [] };
      if (group.name !== name) throw new Error(`"${group.name}" and "${name}" in ${post.code} would share a page: write them the same way`);
      group.list.push(post);
      found.set(id, group);
    }
  }
  return [...found.values()];
}

export const categories = () => groups((p) => (p.entry.data.category ? [p.entry.data.category] : []), categoryPath);
export const tags = () => groups((p) => p.entry.data.tags, tagPath);
export const categoriesIn = async (code: string) => (await categories()).filter((g) => g.code === code);

// Every post opens with one of three heads, after the layers of the brand: black to listen, for
// what is said and recorded; the grey of a form, for what one writes for oneself; white to read,
// for guides and method, and for a post without a category.
export type Head = "wave" | "form" | "scale";

const HEADS: Record<string, Head> = {
  meetings: "wave",
  communication: "wave",
  interviews: "wave",
  mind: "form",
  journaling: "form",
  ideas: "form",
};

// For now every post opens on white: one head, so the page has fewer things to look at. The map
// above stays, to bring the black and the grey back if they are wanted again.
export const HEADS_ON = false;

export function head(post: Post): Head {
  const id = categoryId(post);
  return (HEADS_ON && id && HEADS[id]) || "scale";
}

// The taxonomy is closed (docs/marketing/blog.md in the app repository): a post writes its
// category and tags by their name in its language, as src/i18n/<language>.json lists them, and
// the build stops on any other name.
function idOf(group: "categories" | "tags", code: string, name: string): string {
  const names = texts(code)[group];
  const id = Object.keys(names).find((key) => slugify(names[key]) === slugify(name));
  if (!id) throw new Error(`"${name}" is not one of the ${group} in ${code}: ${Object.values(names).join(", ")}`);
  return id;
}

export const categoryId = (post: Post) => (post.entry.data.category ? idOf("categories", post.code, post.entry.data.category) : undefined);
export const tagId = (code: string, name: string) => idOf("tags", code, name);

// Where each section of a post starts, as a share of its words, so the scale of the contents can
// place it before the page measures the real headings.
export function sectionStarts(post: Post): number[] {
  const lines = (post.entry.body ?? "").split("\n");
  const total = Math.max(1, lines.reduce((n, line) => n + words(line), 0));
  const starts: number[] = [];
  let seen = 0;
  for (const line of lines) {
    if (/^##\s/.test(line)) starts.push(seen / total);
    seen += words(line);
  }
  return starts;
}

// The wave of a post, drawn like recorded speech: the louder stretch is the longer paragraph, the
// bars rise and fall with the syllables, and a short silence falls between paragraphs. The grain
// comes from the key, so a post always draws the same wave.
export function wave(post: Post, bars = 240): number[] {
  const paragraphs = (post.entry.body ?? "").split(/\n\s*\n/).map(words).filter((n) => n > 0);
  const total = paragraphs.reduce((a, b) => a + b, 0) || 1;
  const longest = Math.max(1, ...paragraphs);
  let seed = [...post.entry.data.key].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const grain = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const phase = grain() * 6.28;
  const heights: number[] = [];
  for (let i = 0; i < bars; i++) {
    let at = ((i + 0.5) / bars) * total;
    let k = 0;
    while (k < paragraphs.length - 1 && at > paragraphs[k]) at -= paragraphs[k++];
    const within = at / paragraphs[k];
    const loudness = 0.35 + 0.65 * Math.sqrt(paragraphs[k] / longest);
    const syllables = 0.5 + 0.5 * Math.abs(Math.sin(i * 0.83 + phase) * Math.sin(i * 0.31 + phase / 2));
    const breath = within < 0.03 || within > 0.97 ? 0.12 : 1;
    const h = loudness * breath * (0.2 + 0.8 * (0.55 * grain() + 0.45 * syllables));
    heights.push(Math.max(4, Math.round(100 * h)));
  }
  return heights;
}

const words = (text: string) => text.replace(/[#>*_`|~-]/g, " ").split(/\s+/).filter(Boolean).length;

// Dates in figures, as the brand writes them (28.10.26), in the order of each language.
export function shortDate(code: string, date: Date): string {
  return new Intl.DateTimeFormat(language(code).hreflang, { day: "2-digit", month: "2-digit", year: "2-digit", timeZone: "UTC" }).format(date);
}
