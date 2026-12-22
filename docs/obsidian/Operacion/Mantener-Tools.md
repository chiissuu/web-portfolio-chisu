---
tags: [operacion, mantenimiento, tools]
actualizado: 2026-12-22
fuente: [src/content/site.js, src/lib/content-types.ts, src/components/ToolsSection.astro, src/components/ToolsCatalog.astro, src/components/ToolsBridge.astro, src/components/ToolArt.astro]
---

# Mantener la sección Tools

Tools es el «banco de herramientas» de la home: un catálogo pensado para **crecer mucho** (se van añadiendo herramientas continuamente). Nada se cuenta ni se lista a mano: el contador, los filtros y «Ver todas» salen de los datos. Todo el contenido está en [site.js](../../../src/content/site.js) (ES y EN).

> Git lo ejecuta siempre el usuario: esta nota no incluye ni ejecuta comandos de Git.

## Añadir una herramienta

1. En `tools.page.items` de [site.js](../../../src/content/site.js) añadir un objeto (y **el mismo en `en.tools.page.items`**):

```js
{
  title: "Nombre de la herramienta",
  status: "Disponible",            // etiqueta visible (en cada idioma)
  state: "available",              // clave fija: available | building | soon
  category: "Vídeo",               // etiqueta de grupo (en cada idioma)
  text: "Qué hace, en una o dos frases.",
  tags: ["Vídeo", "Audio", "Local"],
  cta: "Abrir herramienta",        // texto de la acción (sin href: se muestra apagado)
  href: "/ruta/",                  // opcional; sin él la tarjeta no es un enlace
  featured: false,                 // opcional: sale en «Destacadas» (máx. 3 a la vez)
  art: "video",                    // opcional: video | social (icono; otro valor = engranaje)
},
```

2. Nada más: el contador (`N herramientas`), los chips de categoría y el límite de «Ver todas» se recalculan solos. Para que aparezca en la vista inicial, `featured: true` (solo caben las 3 primeras).

## Reglas del catálogo

| Cosa | Cómo se comporta |
|---|---|
| Vista inicial | **Destacadas**: solo las herramientas con `featured: true`, como máximo 3 (`featuredLimit` en [ToolsCatalog.astro](../../../src/components/ToolsCatalog.astro), por defecto 3; si hay más, salen las 3 primeras en el orden escrito). Así una lista larga nunca se abre en cascada. Sin ninguna destacada, el catálogo abre en la primera categoría |
| Categorías | Un chip por cada valor distinto de `category`, después de «Destacadas». Una categoría nueva crea su chip sin tocar código. Se escribe igual en todas las herramientas del grupo (es una cadena, no una clave). **No hay chip «Todas» ni filtros de estado** |
| «Ver todas (N)» | En una categoría se ven las primeras 6 (`limit`, por defecto 6) y el botón despliega el resto in situ; no depende de ninguna ruta. La vista «Destacadas» no lleva botón |
| Estado (`state`) | Clave fija (`available`, `building`, `soon`). Hoy no se muestra en ningún sitio: todo lo publicado está disponible |
| Una sola herramienta en vista | Se muestra ancha, con el icono grande (clase `is-wide`, puesta por el script); varias se muestran como tarjetas compactas que se centran |
| Sin JavaScript | Se ven todas las tarjetas y se oculta la barra de chips |
| Iconos | [ToolArt.astro](../../../src/components/ToolArt.astro): añadir un bloque `{kind === "nombre" && (...)}` (viewBox 120×120, trazos `currentColor`) y usar `art: "nombre"` |

Los textos del catálogo (`Destacadas`, `Todas`, `Ver todas ({n})`, `Ver menos`, vacío, palabras del contador) están en `servicesTools.tools.catalog` (ES y EN). **Dos vistas** de [ToolsCatalog.astro](../../../src/components/ToolsCatalog.astro): en la portada (`allHref`) es una vista previa con solo las herramientas `featured` (hasta 3), sin chips ni «Ver todas (N)» y con un botón-enlace a `/tools/` (`servicesTools.tools.ctaLabel` y `.href`); en `/tools/` (`view="all"`) abre en «Todas» con un chip por categoría. El contador habla siempre de toda la colección.

### Añadir una herramienta con su propia página

Desde el 22 de diciembre de 2026 cada herramienta nueva se registra desde **su propio archivo** y no toca ningún archivo compartido (así cabe en un commit propio).

1. Lógica en `src/lib/<nombre>/` e isla en `src/components/<Nombre>/`; **importar las librerías pesadas solo con `import()` dentro de la función que las usa**.
2. `src/content/tools/<ruta>.js`: `slug`, `order`, `icon`, `card` (ES y EN) y `page` (ES y EN). La tarjeta, el icono y las dos URL del sitemap salen solos (ver `src/content/tools/index.js`).
3. `<Nombre>Page.astro` junto a la isla, con [ToolPage.astro](../../../src/components/ToolPage.astro) y la isla en `client:only="react"`; la montan `src/pages/tools/<ruta>/index.astro` y su gemela en `/en/`. Copiar la de `MetadataRemover`.
4. Si necesita archivos grandes (modelos, wasm), guardarlos en `public/` y, si se copian de `node_modules`, hacerlo con un script en `postinstall` y añadir la carpeta a `.gitignore`. La CSP solo permite el propio dominio.
5. Comprobar que `dist/index.html` no carga la herramienta ni su motor.

El conversor de vídeo y el quitafondos son anteriores: sus textos siguen en `site.js`.

### Vídeos «Cómo se usa»

Cada página muestra, debajo de la descripción y sus puntos (columna izquierda; en móvil, al final), un vídeo en su idioma: `public/assets/videos/tools/<ruta>-<es|en>.mp4` y su portada `.jpg`. Lo pinta [ToolPageShell.astro](../../../src/components/ToolPageShell.astro) con la propiedad `demo`: se ve la portada y, al pulsarla, el vídeo se abre en una ventana grande; solo se descarga entonces.

Se regraban cuando cambia el diseño o el texto de los botones. El guion (Python con Playwright) y los archivos de ejemplo están en `backups/pruebas-tools/demos/`, fuera de Git. Con `npm run preview -- --port 4330` en marcha:

1. `python -I -X utf8 grabar_todo.py <salida> <ruta>-es <ruta>-en` (empieza pulsando «Probar con un ejemplo»)
2. `python -I -X utf8 convertir.py <salida>` (pasa a MP4 con el conversor de la propia web).
3. Copiar los `.mp4` y `.jpg` a `public/assets/videos/tools/`.

Las fotos y el clip de ejemplo son CC0 (Wikimedia Commons y StockSnap). Los datos ocultos de la foto de la calle son inventados.

### Ejemplo, imagen al compartir y errores

- **Probar con un ejemplo:** la isla pasa `example={{ src, name }}` a `DropZone`, con un archivo de `public/assets/examples/` que solo se descarga al pulsar. Textos: `dropzone.example` y `dropzone.exampleError`.
- **Imagen al compartir:** `public/assets/images/og/tools/<ruta>-<es|en>.jpg` (1200×630). `ToolPage` la pide por el nombre de la ruta, así que **cada tool nueva necesita sus dos imágenes**.
- **Fotos HEIC:** las tools de imagen las detectan con [isHeic.ts](../../../src/lib/isHeic.ts) y muestran `errors.heic`.
- **Pegar con Ctrl+V:** se activa en las tools que tienen `dropzone.paste`. No ponerlo en «Borrar metadatos»: una imagen copiada llega sin sus datos y diría que la foto está limpia.
- **Título para buscadores:** `page.<idioma>.seo.title`, corto; se le añade « | chiissuu».
- **Tarjeta:** el nombre es el mismo que el de la página, la descripción cabe en tres líneas y las etiquetas no repiten la categoría.
- **Pie de página:** las otras tools salen solas del catálogo. Soltar un archivo fuera del recuadro está bloqueado en `ToolPageShell`.

## La transición desde Servicios

[ToolsBridge.astro](../../../src/components/ToolsBridge.astro) (slot `bridge`; Tools usa `edge="flat"` y `grid={false}`):

- **Frontera estática («Labio de metal», siempre):** degradado negro → oro → champán con **estrías de cepillado** sobre el final de Servicios (`.tb-fade`) y, en vez de una regla, un **labio biselado de metal cepillado** con una fila de remaches (`.tb-lip`; borde claro arriba, cara oscura abajo, sombra sobre la placa) por el que pasa un destello. El hilo central lo cruza en un **tornillo hexagonal** (`.tb-bolt`) que se enciende. La regla con escala es de Servicios y el horizonte es de Contacto: no repetirlas aquí. Con `data-theme-trim` en `#services` la barra lateral pasa a tema claro a mitad del degradado.
- **Hilo de luz (≥1200px y con movimiento):** de los dos rombos de cierre de Servicios salen dos hilos a ambos lados del botón dorado, giran hacia dentro, se juntan en un rombo, siguen como un solo hilo (marca de registro al cruzar la regla) hasta un rombo sobre el título, que se descubre de arriba abajo; después un destello metálico cruza la placa y suben la introducción y el catálogo. Todo por tiempo, disparado cuando el botón de Servicios entra en pantalla (`bottom 78%`, `refreshPriority: -6`); al subir se revierte.
- Posiciones medidas (rombos de cierre, botón, título); el hueco bajo el botón de Servicios (`margin-bottom` en `ServicesSection`) debe seguir siendo mayor que el degradado.

## Comprobación

1. `npm run check` y `npm run build`.
2. Escritorio ≥1200px: hilos rodeando el botón, rombo de unión, hilo central, título descubierto, destello, catálogo; los filtros (categoría, estado, «Todas») cambian las tarjetas; con herramientas de más, «Ver todas».
3. <1200px o «reducir movimiento»: solo degradado y regla. Móvil: sin desbordamiento horizontal.

## Relacionado

[[Mantener-Servicios]] · [[Comandos-y-Pruebas]] · [[Contenido-por-Seccion]] · [[Otras-Secciones-y-Compartidos]]
