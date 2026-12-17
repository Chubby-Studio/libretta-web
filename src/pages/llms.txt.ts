// A plain-text map of the site for assistants (llmstxt.org): what Libretta is and where each
// published post lives, with its description, language by language.
import type { APIRoute } from "astro";
import { LANGUAGES, SITE, localized, texts } from "../lib/i18n";
import { blogLanguages, postsIn } from "../lib/blog";

const plain = (html: string) => html.replace(/<[^>]+>/g, "");

export const GET: APIRoute = async () => {
  const t = texts("en");
  const lines = [`# Libretta`, ``, `> ${plain(t.home_lede)}`, ``, t.home_description, ``, `## Pages`, ``, `- [Libretta](${SITE}/): ${t.home_description}`, `- [${t.privacy_title}](${SITE}/privacy/): ${t.privacy_description}`];
  for (const code of await blogLanguages()) {
    const name = LANGUAGES.find((l) => l.code === code)!.name;
    lines.push(``, `## ${texts(code).blog} (${name})`, ``);
    for (const p of await postsIn(code)) lines.push(`- [${p.entry.data.title}](${SITE}${p.path}): ${p.entry.data.description}`);
    lines.push(`- [RSS](${SITE}${localized(code, "blog/rss.xml")})`);
  }
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
