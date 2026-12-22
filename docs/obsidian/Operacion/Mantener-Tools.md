---
tags: [operacion, mantenimiento, tools]
actualizado: 2026-12-22
fuente: [src/content/site.js, src/lib/content-types.ts, src/components/ToolsSection.astro, src/components/ToolsDoor.astro, src/components/ToolsShowcase.astro, src/components/ToolPreview.astro, src/components/ToolsBridge.astro]
---

# Mantener la sección Tools

Tools es el «banco de herramientas» de la web. Nada se cuenta ni se lista a mano: el panel de la portada, las filas de `/tools/` y el número de herramientas salen de los datos.

> Git lo ejecuta siempre el usuario: esta nota no incluye ni ejecuta comandos de Git.

## Cómo se ven (desde el 22 de diciembre de 2026)

Cada herramienta se presenta con **su resultado**, no con un icono.

| Pieza | Qué hace |
|---|---|
| [ToolPreview.astro](../../../src/components/ToolPreview.astro) | El dibujo de cada tool (HTML y CSS, sin JavaScript), elegido por `art`. Al pasar el ratón o con el foco del teclado hace su transformación. Se apaga con el interruptor de animaciones de la web, no con «reducir movimiento» del sistema (ver `public/motion-init.js`). Sin dibujo propio muestra el icono de la tool |
| [ToolTile.astro](../../../src/components/ToolTile.astro) | El enlace: dibujo, nombre y, en `/tools/`, la frase corta. En móvil la tarjeta de `/tools/` es una fila |
| [ToolsShowcase.astro](../../../src/components/ToolsShowcase.astro) | `/tools/`: una fila por grupo (`photos`, `files`, `web`), de tres en tres |
| [ToolsDoor.astro](../../../src/components/ToolsDoor.astro) | Portada: panel oscuro con el botón a `/tools/` y las miniaturas. Con más de nueve enseña ocho y «+N» |

- Las imágenes de los dibujos están en `public/assets/images/tools-preview/` (versiones pequeñas de las fotos CC0 de ejemplo).
- **No usar atributos `style`** en los dibujos: la CSP de la compilación los bloquea.
- Textos (nombres de grupo, título y frase del panel, palabras dentro de los dibujos): `servicesTools.tools.catalog` en [site.js](../../../src/content/site.js), ES y EN. El botón es `ctaLabel`.
- El contenedor del panel conserva la clase `.tc`: de ahí salen el fundido de `ToolsBridge` y el hilo de `ContactBridge`.

## Datos de una herramienta

```js
{
  title: "Nombre de la herramienta",
  label: "Nombre corto",           // opcional: el de la tarjeta, si el título es largo
  short: "Una frase corta",        // cabe en dos líneas
  group: "photos",                 // photos | files | web
  category: "Imagen",              // en cada idioma; sale en «Otras tools»
}
```

`art` y `href` los pone el registro en las tools con archivo propio (`art` es la ruta).

## Añadir una herramienta

Desde el 22 de diciembre de 2026 cada herramienta nueva se registra desde **su propio archivo** y no toca ningún archivo compartido (así cabe en un commit propio).

1. Lógica en `src/lib/<nombre>/` e isla en `src/components/<Nombre>/`; **importar las librerías pesadas solo con `import()` dentro de la función que las usa**.
2. `src/content/tools/<ruta>.js`: `slug`, `order`, `icon`, `card` (ES y EN) y `page` (ES y EN). La tarjeta y las dos URL del sitemap salen solas (ver `src/content/tools/index.js`). Para que no salga con el icono, añadir su dibujo en `ToolPreview.astro`.
3. `<Nombre>Page.astro` junto a la isla, con [ToolPage.astro](../../../src/components/ToolPage.astro) y la isla en `client:only="react"`; la montan `src/pages/tools/<ruta>/index.astro` y su gemela en `/en/`. Copiar la de `MetadataRemover`.
4. Si necesita archivos grandes (modelos, wasm), guardarlos en `public/` y, si se copian de `node_modules`, hacerlo con un script en `postinstall` y añadir la carpeta a `.gitignore`. La CSP solo permite el propio dominio.
5. Comprobar que `dist/index.html` no carga la herramienta ni su motor.

El conversor de vídeo y el quitafondos son anteriores: sus textos siguen en `site.js`.

### Vídeos «Cómo se usa»

Cada página muestra, debajo de la descripción y sus puntos (columna izquierda; en móvil, al final), un vídeo en su idioma: `public/assets/videos/tools/<ruta>-<es|en>.mp4` y su portada `.jpg`. Lo pinta [ToolPageShell.astro](../../../src/components/ToolPageShell.astro) con la propiedad `demo`: se ve la portada y, al pulsarla, el vídeo se abre en una ventana grande; solo se descarga entonces.

Se regraban cuando cambia el diseño o el texto de los botones. El guion (Python con Playwright) y los archivos de ejemplo están en `backups/pruebas-tools/demos/`, fuera de Git. Con `npm run preview -- --port 4330` en marcha:

1. `python -I -X utf8 grabar_todo.py <salida> <ruta>-es <ruta>-en` (cada tool tiene su recorrido en `FLOWS`; una tool nueva necesita el suyo)
2. `python -I -X utf8 convertir.py <salida>` (pasa a MP4 con el conversor de la propia web).
3. Copiar los `.mp4` y `.jpg` a `public/assets/videos/tools/`.

Las fotos y el clip de ejemplo son CC0 (Wikimedia Commons y StockSnap); el logo de ejemplo (`logo.svg`) es propio. Los datos ocultos de la foto de la calle son inventados.

### Ejemplo, imagen al compartir y errores

- **Probar con un ejemplo:** la isla pasa `example={{ src, name }}` a `DropZone`, con un archivo de `public/assets/examples/` que solo se descarga al pulsar. Textos: `dropzone.example` y `dropzone.exampleError`.
- **Imagen al compartir:** `public/assets/images/og/tools/<ruta>-<es|en>.jpg` (1200×630). `ToolPage` la pide por el nombre de la ruta, así que **cada tool nueva necesita sus dos imágenes**.
- **Fotos HEIC:** las tools de imagen las detectan con [isHeic.ts](../../../src/lib/isHeic.ts) y muestran `errors.heic`.
- **Pegar con Ctrl+V:** se activa en las tools que tienen `dropzone.paste`. No ponerlo en «Borrar metadatos»: una imagen copiada llega sin sus datos y diría que la foto está limpia.
- **Título para buscadores:** `page.<idioma>.seo.title`, corto; se le añade « | chiissuu».
- **Pie de página:** las otras tools salen solas del catálogo. Soltar un archivo fuera del recuadro está bloqueado en `ToolPageShell`.

### Piezas compartidas

- [toolForm.module.css](../../../src/components/toolForm.module.css): columnas, pestañas, casillas y deslizadores de las tools con formulario.
- [zip.ts](../../../src/lib/zip.ts): descarga varios archivos en un ZIP sin librerías (marca de agua y favicons).
- `DropZone` acepta varios archivos con `multiple`; llama a `onFileSelected` una vez por archivo.

## La transición desde Servicios

[ToolsBridge.astro](../../../src/components/ToolsBridge.astro) (slot `bridge`; Tools usa `edge="flat"` y `grid={false}`):

- **Frontera estática («Labio de metal», siempre):** degradado negro → oro → champán con **estrías de cepillado** sobre el final de Servicios (`.tb-fade`) y, en vez de una regla, un **labio biselado de metal cepillado** con una fila de remaches (`.tb-lip`; borde claro arriba, cara oscura abajo, sombra sobre la placa) por el que pasa un destello. El hilo central lo cruza en un **tornillo hexagonal** (`.tb-bolt`) que se enciende. La regla con escala es de Servicios y el horizonte es de Contacto: no repetirlas aquí. Con `data-theme-trim` en `#services` la barra lateral pasa a tema claro a mitad del degradado.
- **Hilo de luz (≥1200px y con movimiento):** de los dos rombos de cierre de Servicios salen dos hilos a ambos lados del botón dorado, giran hacia dentro, se juntan en un rombo, siguen como un solo hilo (marca de registro al cruzar la regla) hasta un rombo sobre el título, que se descubre de arriba abajo; después un destello metálico cruza la placa y suben la introducción y el panel. Todo por tiempo, disparado cuando el botón de Servicios entra en pantalla (`bottom 78%`, `refreshPriority: -6`); al subir se revierte.
- Posiciones medidas (rombos de cierre, botón, título); el hueco bajo el botón de Servicios (`margin-bottom` en `ServicesSection`) debe seguir siendo mayor que el degradado.

## Comprobación

1. `npm run check` y `npm run build`.
2. Escritorio ≥1200px: hilos rodeando el botón, rombo de unión, hilo central, título descubierto, destello, panel; el botón y cada miniatura llevan a su página. En `/tools/`, las animaciones al pasar el ratón y su apagado con el interruptor.
3. <1200px o animaciones apagadas: solo degradado y regla. Móvil: sin desbordamiento horizontal.

## Relacionado

[[Mantener-Servicios]] · [[Comandos-y-Pruebas]] · [[Contenido-por-Seccion]] · [[Otras-Secciones-y-Compartidos]]
