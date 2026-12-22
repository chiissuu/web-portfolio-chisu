---
tags: [rutas, navegacion]
aliases: [Rutas-y-Navegacion]
actualizado: 2026-10-29
fuente: [src/pages]
---

# Rutas y navegación

## Las rutas (actualizado el 18 de diciembre de 2026)

La portada es ligera a propósito: **ninguna herramienta carga su código en `/`**. Cada una vive en su propia página bajo `/tools/` y solo allí se descarga su motor (ffmpeg, ONNX Runtime, modelos). `/tools/` es el índice con todas; la portada solo muestra una vista previa de las destacadas con el enlace «Ver todas las tools». (Desde el 29 de octubre de 2026 y hasta el 18 de diciembre no existía `/tools/`: el conversor estaba en `/video-converters/`.) `/servicios/` sigue sin existir.

| Ruta | Archivo bajo `src/pages/` | Estructura |
|---|---|---|
| `/` | [index.astro](../../src/pages/index.astro) | Layout + Hero + main con About, Proyectos, Servicios, Tools, Contacto y FAQ |
| `/tools/` | [tools/index.astro](../../src/pages/tools/index.astro) | Layout + SimpleNav + ToolsIndexPageContent (catálogo con todas las herramientas, filtro «Todas / categorías»; solo HTML) |
| `/tools/video-converter/` | [tools/video-converter/index.astro](../../src/pages/tools/video-converter/index.astro) | Layout + SimpleNav + VideoConverterPageContent + isla React |
| `/tools/background-remover/` | [tools/background-remover/index.astro](../../src/pages/tools/background-remover/index.astro) | Layout + SimpleNav + BackgroundRemoverPageContent + isla React |

`/video-converters/` (la ruta antigua del conversor, ya publicada) redirige con 301 a `/tools/video-converter/` en [netlify.toml](../../netlify.toml), y lo mismo en `/en/`. Las páginas antiguas eliminadas el 29 de octubre están en `backups/paginas-eliminadas-2026-10-29/` (`.astro.bak`). Cada página de herramienta lleva un enlace «← Todas las tools» ([ToolBackLink.astro](../../src/components/ToolBackLink.astro)). Para añadir una herramienta nueva, ver [[Mantener-Tools]].

Todas usan `lang="es"` y `bodyClass="redesign"`. Solo la portada añade `redesign-home`, que activa la reserva de espacio del sidebar y la excepción de clic central (ver [[04-Accesibilidad-y-Movimiento|Accesibilidad-y-Movimiento]]). Los cambios de página son cargas completas — no se instala `ClientRouter`.

Existen las mismas rutas bajo `/en/` (ver [[Bilingue-ES-EN]]). No existen `/servicios`, detalle de proyecto, Instagram checker, contacto independiente, política de privacidad, página de gracias ni 404 personalizada. El sitemap lista las 4 rutas en los dos idiomas.

## Anclas de la portada

`home`, `about`, `projects`, `services`, `tools`, `contact`, `faq`. Desde el 23 de octubre `services` y `tools` son dos secciones principales consecutivas e independientes (Servicios y después Tools); el antiguo contenedor `services-tools` ya no existe. Las escenas antiguas de About y sus anclas ya no existen. Sus encabezados internos usan ab-intro-heading, ab-difference-heading, ab-foundation-heading y ab-skills-heading; la navegación principal sigue apuntando a #about (ver [[Sobre-Mi]]).

## Tres navegaciones distintas — deliberadamente no equivalentes

Las tres difieren a propósito en el orden (desde el 29 de octubre ya no en el destino de Servicios/Tools: las tres usan anclas de la portada).

| Navegación | Orden | Destino de Servicios/Tools | Excepciones |
|---|---|---|---|
| Superior del Hero y menú móvil | Inicio, Sobre mí, Contacto, Proyectos, Servicios, Tools | `#services`, `#tools` | Seis enlaces; no incluyen FAQ |
| Sidebar (tras el morph) | Inicio, Sobre mí, Proyectos, Servicios, Tools, Contacto, FAQ | `#services`, `#tools` (antes `/servicios/`, `/tools/`) | Siete enlaces con iconos Lucide |
| SimpleNav de subpáginas | Sobre mí, Contacto, Proyectos, Servicios, Tools | `/#services`, `/#tools`, con `withBase` | La marca CHIISSUU vuelve a `/`; a ≤700px desaparece la lista pero la marca permanece |

Detalle del sidebar (morph, temas, sección activa) en [[Hero-y-Sidebar]].

## `withBase`

[paths.js](../../src/lib/paths.js) espera destinos internos con barra inicial, como `/tools/`. No normaliza URLs externas ni debe usarse para prefijarlas. La mayoría de enlaces y assets HTML respetan `BASE_URL`; dos excepciones CSS conocidas usan rutas absolutas `/assets/...`: la fuente editorial y el fondo del Hero (ver [[Hallazgos-y-Pendientes]], "Rutas CSS no preparadas para base").

## Relacionado

[[Hero-y-Sidebar]] · [[Otras-Secciones-y-Compartidos]] · [[01-Arquitectura-y-Stack|Arquitectura-y-Stack]]
