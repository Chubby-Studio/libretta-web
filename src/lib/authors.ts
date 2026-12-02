// The people who sign posts. A post names one with `author: <id>` in its front matter; without
// it, the post is signed by the team. A named author with a public profile is what search
// engines and assistants use to judge who is behind an article, so fill `url` and `sameAs`.
// Each author gets a page, /blog/author/<id>/, in every language they have posts in.
import { SITE } from "./i18n";
import { organization } from "./schema";

export interface Author {
  name: string;
  // Role and bio by language code; English is used where a language is missing.
  role?: Record<string, string>;
  bio?: Record<string, string>;
  // A square portrait in public/, for example "/assets/authors/name.jpg".
  photo?: string;
  // Public profiles: personal site, LinkedIn, and so on.
  sameAs?: string[];
}

export const AUTHORS: Record<string, Author> = {
  asier: { name: "Asier G. Morato" },
  patricia: { name: "Patricia Bedoya" },
};

const pick = (text: Record<string, string> | undefined, code: string) => text?.[code] ?? text?.en;

export function author(id: string | undefined, team: string, code: string) {
  if (!id) return { id: undefined, name: team, role: undefined, bio: undefined, photo: undefined, sameAs: [] as string[], schema: { "@id": organization["@id"] } as object };
  const found = AUTHORS[id];
  if (!found) throw new Error(`Unknown author ${id}: add it to src/lib/authors.ts`);
  const role = pick(found.role, code);
  const bio = pick(found.bio, code);
  return {
    id,
    name: found.name,
    role,
    bio,
    photo: found.photo,
    sameAs: found.sameAs ?? [],
    schema: {
      "@type": "Person",
      "@id": `${SITE}/#author-${id}`,
      name: found.name,
      ...(role ? { jobTitle: role } : {}),
      ...(bio ? { description: bio } : {}),
      ...(found.photo ? { image: SITE + found.photo } : {}),
      ...(found.sameAs?.length ? { sameAs: found.sameAs } : {}),
      worksFor: { "@id": organization["@id"] },
    } as object,
  };
}
