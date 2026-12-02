# libretta.app

Web de Libretta, hecha con [Astro](https://astro.build) y servida con GitHub Pages en https://libretta.app, en 41 idiomas: los 25 a los que está traducida la app, los que transcribe con el modelo de voz de Apple (árabe, hebreo, japonés, coreano, los dos chinos, cantonés como chino de Hong Kong, turco, noruego, malayo, tailandés, vietnamita, catalán, indonesio e hindi) y el segundo portugués. Cada push a `main` la compila y la publica con `.github/workflows/deploy.yml`.

## Trabajar en local

```sh
npm install
npm run dev       # http://localhost:4321, con los borradores del blog
npm run build     # la web publicada, en dist/
```

## Dónde vive cada cosa

- `src/i18n/<idioma>.json`: los textos de cada idioma. `en.json` es la referencia y la compilación falla si a otro idioma le falta una clave.
- `src/pages/[...lang]/`: las páginas. El inglés vive en `/` y el resto en `/<idioma>/`: `/`, `/privacy/`, `/blog/` y `/blog/<slug>/`.
- `src/content/blog/<idioma>/<slug>.md`: los artículos. El nombre del fichero es el slug, en el idioma del artículo, y `key` une las traducciones de un mismo artículo.
- `public/`: lo que se sirve tal cual (`assets/`, `CNAME`, y `/es/privacidad/`, que redirige a `/es/privacy/`).
- `tools/compare.py`: compara dos compilaciones (direcciones, etiquetas SEO y texto de cada página).
- `tools/og.mjs`: las imágenes para redes de cada idioma, `public/assets/og/<idioma>.png`, con la entradilla de su JSON (`node tools/og.mjs`, necesita Playwright).
- `src/lib/analytics.ts`: el contenedor de Google Tag Manager. Solo se carga si el visitante acepta el aviso de cookies; el enlace Cookies del pie vuelve a abrirlo.
- `src/lib/store.ts`: el número de la ficha del App Store. Al rellenarlo salen el banner de Safari y el enlace en los datos estructurados.

## Escribir un artículo

```markdown
---
key: grabar-reuniones          # igual en todas sus traducciones
title: Cómo grabar una reunión sin perderte la conversación
description: Una o dos frases para Google y las redes. También es la entradilla del artículo.
date: 2026-11-23
updated: 2026-12-01            # opcional; se muestra y va a los datos estructurados
image: ./portada.png           # opcional, portada, imagen para redes y datos estructurados
imageAlt: Qué se ve en la imagen   # obligatorio si hay `image`
imageCaption: Pie de la portada    # opcional
category: Reuniones            # opcional, una sola
tags: [grabar reuniones, transcripción]
author: nombre                 # opcional, un id de src/lib/authors.ts; sin él firma el equipo
translatedFrom: en             # opcional, el idioma del original si es traducción automática
takeaways:                     # «En resumen»: la respuesta, citable sin leer el resto
  - Una frase completa que se entienda sola.
faq:                           # «Preguntas frecuentes», con datos FAQPage
  - q: ¿Pregunta tal como la escribiría alguien?
    a: Respuesta en una o dos frases.
sources:                       # «Fuentes», con `citation` en los datos estructurados
  - title: Nombre de la fuente
    url: https://example.com/
draft: true                    # se ve en `npm run dev`, nunca se publica
---
```

El cuerpo es Markdown normal. Los bloques salen de cómo se escribe:

- `## Título` abre una sección; con tres o más aparece el índice «En este artículo».
- `> Una frase` es una cita destacada. `> **Nota:** texto` (una cita que empieza en negrita) es un aviso en caja.
- `![Texto alternativo](./imagen.png)` y, en la línea siguiente, `*Pie de la imagen*`.
- Las tablas, listas y bloques de código de Markdown tienen su estilo.

Cada categoría, etiqueta y autor tiene su página en el idioma del artículo: `/blog/category/<slug>/`, `/blog/tag/<slug>/` y `/blog/author/<id>/`. Una etiqueta con menos de cuatro artículos tiene página pero no se indexa ni entra en el sitemap. Los autores, con cargo, bio, foto y perfiles públicos por idioma, viven en `src/lib/authors.ts`.

Los artículos con cuatro o más secciones llevan la llamada a la app también a mitad de texto. Mientras `LOOPS_FORM_ID` de `src/lib/newsletter.ts` esté vacío, la llamada enlaza a la portada; al rellenarlo se convierte en un formulario de lista de espera que guarda en Loops el idioma (`language`) y el artículo (`source`) de cada alta. Cuando haya ficha del App Store, enlaza a ella.

El blog de un idioma, su RSS (`/<idioma>/blog/rss.xml`) y su enlace en el pie aparecen solo cuando ese idioma tiene algún artículo publicado. `DRAFTS=1 npm run build` compila también los borradores.

## SEO

Cada página lleva canonical, el título de la portada alineado con el nombre de la ficha (`home_title`), imagen para redes en su idioma, hreflang recíproco con x-default (en un artículo, solo hacia las traducciones que existen), título, descripción y Open Graph propios, y datos estructurados (Organization, WebSite y SoftwareApplication en la portada; Blog, BlogPosting con autor, sección, palabras y fuentes, FAQPage y BreadcrumbList en el blog). `/llms.txt` resume la web y lista los artículos para los asistentes. `sitemap.xml` incluye las alternativas de idioma y `robots.txt` lo anuncia. No hay redirección automática por idioma: si el navegador pide otro idioma en el que existe la página, se ofrece con un aviso abajo, y la elección se guarda.
