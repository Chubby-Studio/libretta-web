// The people who sign posts. A post names one with `author: <id>` in its front matter; without
// it, the post is signed by the team. A named author with a public profile is what search
// engines and assistants use to judge who is behind an article, so fill `url` and `sameAs`.
import { organization } from "./schema";

export interface Author {
  name: string;
  role?: string;
  url?: string;
  sameAs?: string[];
}

export const AUTHORS: Record<string, Author> = {};

export function author(id: string | undefined, team: string) {
  if (!id) return { name: team, role: undefined, schema: { "@id": organization["@id"] } };
  const found = AUTHORS[id];
  if (!found) throw new Error(`Unknown author ${id}: add it to src/lib/authors.ts`);
  return {
    name: found.name,
    role: found.role,
    schema: { "@type": "Person", name: found.name, ...(found.role ? { jobTitle: found.role } : {}), ...(found.url ? { url: found.url } : {}), ...(found.sameAs ? { sameAs: found.sameAs } : {}), worksFor: { "@id": organization["@id"] } },
  };
}
