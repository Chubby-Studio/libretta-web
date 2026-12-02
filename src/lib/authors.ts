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
  asier: {
    name: "Asier G. Morato",
    role: {
      en: "Co-founder of Libretta, development and product",
      es: "Cofundador de Libretta, desarrollo y producto",
    },
    bio: {
      en: "Co-founder of Chubby Studio. He builds Libretta and, before it, FitWoody (over 100,000 downloads, App of the Day). He writes about on-device transcription, privacy and working with notes in Markdown.",
      es: "Cofundador de Chubby Studio. Desarrolla Libretta y, antes, FitWoody (más de 100.000 descargas, App del Día). Escribe sobre transcripción en el dispositivo, privacidad y cómo trabajar con notas en Markdown.",
    },
    photo: "/assets/authors/asier.jpg",
    sameAs: ["https://x.com/asiergmorato"],
  },
  patricia: {
    name: "Patricia Bedoya",
    role: {
      en: "Co-founder of Libretta, design",
      es: "Cofundadora de Libretta, diseño",
    },
    bio: {
      en: "Co-founder and designer at Chubby Studio. She designs Libretta and FitWoody, which Apple named among the best iOS 18 apps. She writes about habits, journaling and capturing ideas without friction.",
      es: "Cofundadora y diseñadora de Chubby Studio. Diseña Libretta y FitWoody, reconocida por Apple entre las mejores apps de iOS 18. Escribe sobre hábitos, diarios y cómo capturar ideas sin fricción.",
    },
    photo: "/assets/authors/patricia.jpg",
    sameAs: ["https://x.com/Patricia_Bedoya"],
  },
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
