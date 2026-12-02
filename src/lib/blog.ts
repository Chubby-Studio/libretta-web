import { getCollection, type CollectionEntry } from "astro:content";
import { LANGUAGES, language, localized } from "./i18n";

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
// /blog/category/<slug>/ and /blog/tag/<slug>/ of that language.
export function slugify(name: string): string {
  return name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
}

export const categoryPath = (code: string, name: string) => localized(code, `blog/category/${slugify(name)}/`);
export const tagPath = (code: string, name: string) => localized(code, `blog/tag/${slugify(name)}/`);
export const authorPath = (code: string, id: string) => localized(code, `blog/author/${id}/`);

// A tag page with few posts is a thin page: it exists, but search engines are told to skip it.
export const TAG_INDEX_MINIMUM = 4;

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

// Every post is a numbered sheet of its language, as every minutes in Libretta: No. 001 is the oldest.
export async function sheet(post: Post): Promise<string> {
  const list = await postsIn(post.code);
  const index = list.findIndex((p) => p.slug === post.slug);
  return `No. ${String(list.length - index).padStart(3, "0")}`;
}

// Dates in figures, as the brand writes them (28.10.26), in the order of each language.
export function shortDate(code: string, date: Date): string {
  return new Intl.DateTimeFormat(language(code).hreflang, { day: "2-digit", month: "2-digit", year: "2-digit", timeZone: "UTC" }).format(date);
}
