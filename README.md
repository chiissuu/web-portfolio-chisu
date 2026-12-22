<div align="center">

<img src="public/assets/images/og-chiissuu.png" alt="chiissuu: portfolio de Jesús León, Software Engineer, Data Science y GFX" width="720">

# chiissuu

**Portfolio personal de Jesús León**: ingeniería del software, ciencia de datos y diseño visual.

[**chiissuu.com**](https://chiissuu.com) · [Versión en inglés](https://chiissuu.com/en/)

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-desplegado-00C7B7?logo=netlify&logoColor=white)
[![CI](https://github.com/chiissuu/web-portfolio-chisu/actions/workflows/ci.yml/badge.svg)](https://github.com/chiissuu/web-portfolio-chisu/actions/workflows/ci.yml)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-green)](LICENSE)

</div>

## Sobre el proyecto

Es el código de mi web personal: un sitio estático en español y en inglés donde presento quién soy, mis proyectos, los servicios que ofrezco y una pequeña herramienta propia. El diseño es oscuro y dorado, con animaciones al hacer scroll y una composición distinta para móvil, tableta y escritorio.

No tiene servidor ni base de datos: todo se genera en la compilación y se sirve como archivos estáticos.

## Funcionalidades

- **Bilingüe**: español en la raíz (`/`) e inglés en `/en/`, con selector ES | EN, etiquetas `hreflang` y sitemap con ambas versiones.
- **Portada animada**: el título pasa a convertirse en el menú lateral al hacer scroll. En ordenadores con ratón, el fondo se deforma como un líquido que sigue al cursor.
- **Secciones**: Sobre mí, Proyectos (carrusel horizontal que avanza con el scroll), Servicios, Tools, Contacto y Preguntas frecuentes.
- **Tools** en [`/tools/`](https://chiissuu.com/tools/): cada herramienta vive en su propia página y solo carga su código al abrirla, así que la portada sigue siendo ligera. Ninguna sube archivos a un servidor.
  - **Conversor de vídeo** en [`/tools/video-converter/`](https://chiissuu.com/tools/video-converter/): convierte un vídeo a **MP3** (128, 192 o 256 kbps) o **MP4** directamente en el navegador, con barra de progreso y posibilidad de cancelar. El archivo no se sube a ningún servidor. Admite MP4, WebM, MOV, MKV, AVI, M4V y OGV, hasta 200 MB y 15 minutos.
  - **Quitafondos** en [`/tools/background-remover/`](https://chiissuu.com/tools/background-remover/): quita el fondo de una foto y descarga un PNG transparente. Usa el modelo MODNet (Apache-2.0, 6,6 MB) con ONNX Runtime Web, todo en el navegador; el modelo se descarga solo al pulsar el botón. Admite JPG, PNG y WebP hasta 20 MB.
  - **Borrar metadatos** en [`/tools/metadata-remover/`](https://chiissuu.com/tools/metadata-remover/): muestra los datos ocultos de una foto (ubicación GPS, cámara, fecha…) y descarga una copia sin ellos, sin volver a comprimir la imagen. Admite JPG, PNG y WebP hasta 50 MB.
  - **Compresor y conversor de imágenes** en [`/tools/image-compressor/`](https://chiissuu.com/tools/image-compressor/): reduce el peso de una imagen o la convierte entre JPG, PNG y WebP, eligiendo calidad y tamaño, con el canvas del navegador.
- **Diseño adaptable**: composiciones propias para móvil, tableta (vertical y horizontal) y escritorio.
- **Movimiento opcional**: un interruptor para desactivar las animaciones, y se respeta la preferencia de «reducir movimiento» del sistema.
- **Formulario de contacto sin backend**: valida los campos y abre el correo del visitante con el mensaje ya redactado (`mailto:`).
- **SEO y seguridad básica**: metadatos Open Graph, `robots.txt`, `sitemap.xml`, política de seguridad de contenido (CSP) y cabeceras HTTP definidas en `netlify.toml`.

## Tecnologías

| Tecnología | Para qué se usa |
|---|---|
| [Astro](https://astro.build) 7 | Generador de sitios estáticos: páginas, componentes, rutas en dos idiomas y CSP |
| [TypeScript](https://www.typescriptlang.org) | Tipos del contenido y de la lógica; `astro check` valida el proyecto |
| [GSAP](https://gsap.com) + ScrollTrigger | Animaciones ligadas al scroll: transición del Hero al menú lateral y carrusel de proyectos |
| [React](https://react.dev) 18 | Solo en el conversor de vídeo; el resto del sitio son componentes de Astro sin framework |
| [FFmpeg.wasm](https://ffmpegwasm.netlify.app) | Motor de conversión que se ejecuta en el navegador (WebAssembly, versión de un solo hilo) |
| WebGL | Efecto de líquido del fondo del Hero, sin librerías |
| [Lucide](https://lucide.dev) | Iconos del menú lateral |
| CSS con ámbito por componente | Estilos, temas de color y adaptación a cada tamaño de pantalla |
| [Netlify](https://www.netlify.com) | Alojamiento, cabeceras y redirecciones (el dominio apunta con Cloudflare solo como DNS) |

El contenido de las dos lenguas está centralizado en [`src/content/site.js`](src/content/site.js).

## Ejecutarlo en local

### Requisitos

- [Node.js](https://nodejs.org) **22.12 o superior**
- npm (incluido con Node.js)

### Pasos

Clona el repositorio, entra en su carpeta e instala las dependencias:

```bash
npm install
```

La instalación copia el motor de FFmpeg a `public/ffmpeg/` (no se guarda en Git porque pesa decenas de MB). Si esa carpeta no existe, el conversor no podrá cargar su motor.

Arranca el servidor de desarrollo, que queda en <http://localhost:4321>:

```bash
npm run dev
```

### Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run check` | Comprueba tipos y errores de Astro y TypeScript |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve `dist/` en local para probar la versión compilada |

### Versión de producción

```bash
npm run build
npm run preview
```

`npm run build` deja el sitio estático en `dist/`, listo para subir a cualquier alojamiento de archivos estáticos. Conviene revisarlo con `npm run preview`, porque la política de seguridad de contenido (CSP) solo se aplica a la versión compilada, no al servidor de desarrollo.

El dominio de producción se define en `site`, dentro de [`astro.config.mjs`](astro.config.mjs). Si cambias de dominio, también cambian la URL canónica, el sitemap y la tarjeta al compartir el enlace. En Netlify basta con el [`netlify.toml`](netlify.toml) incluido: ejecuta `npm run build` y publica `dist/`.

## Licencia

El código está bajo la licencia MIT ([LICENSE](LICENSE)). Las imágenes, el logotipo, los textos y la marca chiissuu no están incluidos en esa licencia y no se pueden reutilizar sin permiso.

## Autor

**Jesús León Romero Atienza** · [chiissuu.com](https://chiissuu.com)
