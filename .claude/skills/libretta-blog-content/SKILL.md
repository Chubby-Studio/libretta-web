---
name: libretta-blog-content
description: Cómo se escribe, traduce y publica el blog de libretta.app. Cárgala en cualquier tarea programada del blog o antes de tocar src/content/blog.
---

# Blog de libretta.app

Esta skill es lo que comparten las siete tareas programadas del blog (escucha, palabras clave, redactor, traductor, publicador, optimizador y revisión). La estrategia, con la investigación, los principios, la taxonomía, los autores y las portadas, está en `docs/marketing/blog.md` del repositorio Chubby-Studio/Libretta. Léela entera en la primera ejecución de cada tarea; donde esta skill y la estrategia no coincidan, manda la estrategia.

- `references/topic-map.md`: el calendario de 90 días, el estado de cada artículo, los candidatos y los cambios. Es la única lista de qué toca.
- Hechos del producto: `docs/marketing/README.md` del repositorio Libretta (qué es, para quién, casos de uso, mensajes decididos y descartados). No se inventa ninguna función ni ningún precio.
- Plantilla del artículo: cualquier artículo de `src/content/blog/es/` en la rama `blog/piloto` (por ejemplo `por-que-procrastinamos.md`) y el esquema de `src/content.config.ts`.

## Sin aprobación previa

Decidido por Patricia el 16 de diciembre de 2026: los artículos se publican sin que quien firma apruebe el borrador. El flujo es redactor, traductor y publicador, uno detrás de otro, sin esperar a nadie. La firma sigue alternándose entre Asier y Patricia. Lo que sigue en pie son las comprobaciones de cada paso: fuentes verificadas abriendo la URL, taxonomía cerrada, `npm run build` sin errores y nada que contradiga la estrategia.

## Sin temas legales

Decidido por Patricia el 21 de diciembre de 2026, y manda sobre la estrategia: no se escriben artículos sobre si algo es legal, consentimiento, normativa o demandas, en ningún país, porque nos pueden caer encima. Los huecos van a lo que más se busca según la investigación de palabras clave: TDAH, reuniones vistas desde la persona, emprendedores y dirección, estudio y los temas humanos. La escucha y las palabras clave no proponen candidatos legales. Tampoco dentro de otro artículo: ni preguntas frecuentes, ni párrafos, ni fuentes, ni etiquetas sobre qué dice la ley; decir que avisas antes de grabar, por confianza, sí vale. Lo legal ya publicado se retiró el 21 de diciembre.

## Cómo viaja un artículo

Un artículo es una rama `blog/<key>` y una PR suya contra `main`, con el original y, después, sus traducciones. El estado se lee de las etiquetas de la PR y de `topic-map.md`. Como el mapa de una rama solo llega a main al publicar, el estado real de un `key` es el de `origin/main` corregido por las PR abiertas `blog/*`: un `key` con PR abierta ya está cogido.

1. **Redactor.** Rama `blog/<key>` desde `origin/main`. Escribe el original en `src/content/blog/<es|en>/<slug>.md` con su portada `<slug>.png` al lado y `draft: true`. La portada se hace en tres pasos, siempre los tres: prompt según `docs/marca/imagen/README.md` y `generador-prompts.html` del repositorio Libretta; imagen con `generate_image` del MCP de Figma en «Libretta, Imagery», página Blog, revisada con `get_screenshot` (sin caras, sin texto, un solo elemento naranja #FF4D00); y acabado con `docs/marca/imagen/tratamiento.py` (copiado fuera del repositorio y ejecutado con `python3 -I`). Nunca se sube una portada sin tratar. Abre la PR con la etiqueta `blog: original`, asignada a quien firma (`asiergmorato` o `Patricia-Bedoya`), y pone `redactado` en el mapa.
2. **Traductor.** Toma la PR más antigua con `blog: original` y sin `blog: traducido`. Escribe las otras 40 versiones en la misma rama, cada una en `src/content/blog/<idioma>/<slug-local>.md`, con el mismo `key`, `translatedFrom: <idioma original>`, `draft: true` y la portada del original por ruta relativa (`../es/<slug>.png`). Si el artículo es `local`, no traduce: solo pone la etiqueta. Pone `blog: traducido` y `traducido` en el mapa.
3. **Publicador.** Toma la PR más antigua con `blog: traducido`. Pasa todo a `draft: false`, añade los enlaces internos, apunta `publicado` y la fecha en el mapa, comprueba el build y fusiona la PR (squash). Uno por ejecución: un artículo al día.

Los siete artículos del piloto ya están escritos en la PR 9 (rama `blog/piloto`), que no se fusiona: `organize-ideas-before-speaking`, `study-out-loud`, `stop-overthinking-at-night`, `stop-procrastinating`, `voice-memos-max-length`, `think-out-loud` y `record-call-mac-no-bot`. En el mapa están como `pendiente`, los primeros del calendario. Cuando al redactor le toque uno, no lo escribe de nuevo: crea su rama `blog/<key>` desde `origin/main`, copia el `.md` (en español, que es el original) y el `.png` de `origin/blog/piloto`, comprueba que cumple las reglas de hoy (nada legal, tampoco la etiqueta «Leyes de grabación»; portada tratada; fuentes que abren), y abre su PR como cualquier otra. Traductor y publicador siguen igual.

**La plantilla tiene que estar en main.** El diseño del blog (autores, categorías, etiquetas) vive todavía en la rama `blog-seo-geo`. Mientras `src/lib/authors.ts` no exista en `origin/main`, el publicador no fusiona nada y lo dice en su resumen; redactor y traductor siguen trabajando.

## Reglas de cada artículo

- Taxonomía cerrada de §4 de la estrategia: categoría y etiquetas con su nombre en el idioma del artículo, el que dicen los `src/i18n/<idioma>.json`. Nunca una nueva.
- `author` es `asier` o `patricia`, según el mapa.
- Título, slug, descripción y palabra clave de cada idioma salen de las búsquedas de ese idioma, no de traducir el título.
- El formato del artículo y del título sale de lo que muestra la búsqueda para esa palabra clave, no de una plantilla fija: guía paso a paso, lista, pregunta directa, qué dice la investigación, comparativa, plantilla con ejemplos, problema y causas, mitos, opinión firmada o caso real. La palabra clave va en el título aunque no vaya al principio. Nunca dos publicados seguidos con el mismo formato, y como mucho uno de cada tres empieza por «How to», «Cómo» o su equivalente.
- Respuesta en la primera frase, `takeaways` de dos a cuatro frases, H2 en forma de pregunta, preguntas frecuentes reales y fuentes primarias abiertas antes de citarlas. Si no se puede verificar una fuente, no se escribe el artículo y se dice.
- Longitud según §10 de la estrategia: no hay mínimo, solo horquillas de referencia.
- Libretta aparece una vez y donde encaja. Los temas de salud mental terminan diciendo cuándo conviene pedir ayuda profesional.
- Al menos dos enlaces a artículos ya publicados en el mismo idioma y al menos dos publicados que enlacen a este. Nunca se enlaza un borrador.
- Campos internos como comentarios al final del front matter: `# focusKeyword:`, `# scope: global|local`, `# coverPrompt:`, `# related: [...]`.
- Ni guiones largos ni atribución de IA en textos, commits ni PR. Los commits los firma la persona que firma el artículo, sin `Co-Authored-By` ni pie de «Generated with».

## Lo que una tarea no hace nunca

- Tocar otra cosa que `src/content/blog/` y esta skill (el publicador puede tocar artículos ya publicados solo para añadir enlaces).
- Fusionar la PR 9, la rama `blog-seo-geo` o cualquier PR que no sea de su paso.
- Escribir en Reddit, en redes o en cualquier sitio fuera del repositorio.

## Cambios en el mapa

La escucha, las palabras clave y la revisión no escriben artículos. Cuando cambian `topic-map.md`, lo hacen en una rama `blog/mapa-<tarea>-<fecha>`, abren su PR y la fusionan ellas mismas, porque solo toca esta skill. Si al fusionar hay conflicto con otro cambio del mapa, rehacen el cambio sobre `origin/main`.
