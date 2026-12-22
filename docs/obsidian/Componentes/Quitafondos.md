---
tags: [componente, quitafondos, onnx, modnet, react]
actualizado: 2026-12-18
fuente: [src/components/BackgroundRemover, src/lib/backgroundRemover]
---

# Quitafondos

Ruta: `/tools/background-remover/` (y `/en/tools/background-remover/`). Quita el fondo de una foto y descarga un PNG transparente. Todo ocurre en el navegador; no se sube nada.

Fuentes: [BackgroundRemover.tsx](../../../src/components/BackgroundRemover/BackgroundRemover.tsx), [engine.ts](../../../src/lib/backgroundRemover/engine.ts), [constants.ts](../../../src/lib/backgroundRemover/constants.ts), [utils.ts](../../../src/lib/backgroundRemover/utils.ts).

## Por qué no pesa en la portada

- La isla se monta con `client:only="react"` solo en su página. La portada y `/tools/` no la mencionan (comprobado en `dist/index.html`).
- `onnxruntime-web` se importa con `import()` dentro de `loadEngine()`; el modelo (6,6 MB) y el runtime WebAssembly (14,5 MB) solo se descargan al **pulsar «Quitar el fondo»**, no al abrir la página. Se piden una vez por sesión.
- `netlify.toml` deja que el navegador guarde `/models/*` y `/ort/*` un mes.

## Modelo y licencias

| Pieza | Detalle |
|---|---|
| Modelo | MODNet (Apache-2.0), exportación ONNX cuantizada de `Xenova/modnet`, 6,6 MB, en `public/models/modnet/model_quantized.onnx` (sí se versiona) |
| Alternativa descartada | `model.onnx` completo (25,9 MB): sobre una prueba difícil (ropa blanca sobre fondo dorado, recorte de referencia propio) dio IoU 95,9 % frente a 95,7 % del cuantizado |
| Runtime | `onnxruntime-web` (MIT), solo CPU/WebAssembly de un hilo; sus 2 archivos se copian a `public/ort/` con [copy-ort-runtime.mjs](../../../scripts/copy-ort-runtime.mjs) en `postinstall` (carpeta en `.gitignore`) |
| Descartados | `@imgly/background-removal` (AGPL-3.0), RMBG-1.4 (licencia no comercial), BiRefNet (109–214 MB) |

Un solo hilo a propósito: varios hilos exigen cabeceras COOP/COEP que este sitio estático no envía. La CSP no se ha tocado (`wasm-unsafe-eval` ya estaba por ffmpeg).

## Cómo funciona

1. `createImageBitmap(file, { imageOrientation: "from-image" })` (respeta la rotación EXIF de los móviles).
2. La imagen se reduce a ~512 px en el lado corto (lado largo ≤ 1280, múltiplos de 32), se normaliza a `(x/255 − 0,5)/0,5` y entra al modelo.
3. La salida es un matte 0–1; se escala al tamaño original (máximo 4096 px por lado) como canal alfa con `destination-in` y se exporta a PNG.

Máquina de estados: `idle → ready → loading-engine → processing → done`. La inferencia bloquea el hilo principal 1–3 s, por eso se deja pintar el estado «procesando» antes y **no se puede cancelar** durante ella.

## Límites conocidos

- Pensado para personas y retratos; objetos o productos pueden salir peor.
- 20 MB, JPG/PNG/WebP. El PNG de salida tiene el fondo transparente (no hay selector de color de fondo todavía).
- En la prueba en local: ~6 s la primera vez (con descarga), mucho menos con el modelo en caché.
- No probado en un móvil real ni en Safari.
