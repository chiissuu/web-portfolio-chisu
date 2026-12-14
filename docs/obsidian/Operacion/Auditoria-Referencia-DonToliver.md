---
tags: [auditoria, referencia, movil, interaccion]
actualizado: 2026-12-14
fuente: [https://dontoliver.com/ visitada a 375×812 y 1440×900 en el navegador integrado]
---

# Referencia: dontoliver.com (14 de diciembre de 2026)

**Solo informe: no se ha cambiado nada de la web.** Se buscan ideas de interacción, no copiar recursos ni diseño.

## Qué hace la web

| Elemento | Cómo funciona | Móvil | Escritorio |
|---|---|---|---|
| Intro | Humo con personajes, fundido a blanco y aparece el catálogo | Sí | Sí |
| Barra flotante inferior | Menú, efectos on/off y sonido on/off, al alcance del pulgar | Centrada abajo | Abajo a la izquierda |
| Menú | Panel que sube desde la barra, con iconos y grupos plegables | Sí | Sí |
| Mantener para rociar | Pulsación larga y el humo cubre la pantalla; una etiqueta lo explica | «Tap and hold» | «Click and hold» |
| Ficha de producto | Hoja inferior sobre la misma página, con galería, detalles plegables y URL propia (View Transitions) | Hoja casi a pantalla completa | No probada |
| Garaje | Sala 3D; la cámara se mueve entre Studio, Garage y Collection, con etiquetas sobre los objetos | Sí | Sí |
| Juegos | Carrera (pide nombre de usuario) y Snake escondido (visto en el código, con vibración) | Sí | — |
| Vídeos | Carrusel con puntos al final | Sí | Sí |

## Técnica (portada)

- Shopify con JavaScript y WebGL propios; no aparecen GSAP, Three.js ni Lenis en los recursos del tema.
- Tres lienzos; el humo es un componente con alternativa sin WebGL (`is-fallback`).
- Respeta `prefers-reduced-motion`; guarda la preferencia de efectos en `localStorage`.
- Peso aproximado: unos 6 MB y cerca de 500 peticiones (incluye analítica y tienda).

## Ideas para chiissuu.com, por prioridad

| # | Idea | Valor | Esfuerzo |
|---|---|---|---|
| 1 | Ficha de proyecto en hoja inferior (experimentos, cifras, enlaces a GitHub y Kaggle), con URL propia | Alto | Medio |
| 2 | Barra inferior en móvil: menú, animaciones e idioma, en lugar de la fila superior | Alto | Medio-bajo |
| 3 | Mantener pulsado en el Hero móvil para mover el fondo dorado (hoy el efecto líquido solo funciona con ratón) | Alto | Medio |
| 4 | Huevo de pascua: el Aim Trainer (proyecto propio) jugable desde el menú | Medio | Bajo-medio |
| 5 | Galería deslizable de diseño en vez de solo el enlace a Drive | Medio | Depende del material |
| 6 | Vibración o sonido muy discretos, apagados por defecto | Bajo | Bajo |

## Decisión del usuario (14 de diciembre de 2026)

- **Aplicadas:** ideas 2 (barra inferior), 3 (mantener pulsado) y 4 (Aim Trainer, de prueba). Detalle en [[Comandos-y-Pruebas]].
- **Aplicada después:** idea 1 (ficha de proyecto), en los seis proyectos.
- **Pospuesta:** idea 5 (galería de diseño).
- **Nueva tarea, sin empezar:** botón de música con canciones elegidas por el usuario, al estilo del «sound on».

## Qué no copiar

- Sala 3D y juego de carreras: mucho coste para un portfolio.
- Intro que retrasa el contenido y sonido activado de entrada.
- Texto gris claro sobre gris (poco contraste en la primera pantalla).
- Formulario de correo y teléfono en medio del recorrido.
- El peso de la portada.

## Sin comprobar

Dispositivo real (tacto, vibración), sonido, la carrera (no se introdujo ningún nombre), el Snake y el modo con efectos apagados.

## Relacionado

[[Comandos-y-Pruebas]] · [[Hero-y-Sidebar]] · [[Hallazgos-y-Pendientes]]
