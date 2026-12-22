// What the search of the blog looks in: every post of the language with its title, description,
// tags, category and date, fetched by the page only when the visitor starts to search.
import type { APIRoute, GetStaticPaths } from "astro";
import { codeFromParam, routeParam } from "../../../lib/i18n";
import { blogLanguages, categoryId, postsIn, readingMinutes, shortDate } from "../../../lib/blog";

export const getStaticPaths = (async () =>
  (await blogLanguages()).map((code) => ({ params: { lang: routeParam(code) } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const code = codeFromParam(params.lang);
  const list = (await postsIn(code)).map((p) => ({
    t: p.entry.data.title,
    d: p.entry.data.description,
    k: p.entry.data.tags.join(" "),
    c: p.entry.data.category ?? "",
    g: categoryId(p) ?? "",
    w: shortDate(code, p.entry.data.date),
    m: readingMinutes(p),
    p: p.path,
  }));
  return new Response(JSON.stringify(list), { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
