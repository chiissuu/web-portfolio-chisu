# Ideas futuras

Apuntadas para más adelante. Ninguna está empezada.

## Hero con más profundidad

Pedido el 22 de diciembre de 2026: que el Hero tenga más 3D e inmersión, porque hoy solo lo tiene el título CHISU.

✅ Hecho el 23 de diciembre de 2026: las dos tarjetas de cifras, la de rasgos y las pastillas ES | EN y de animaciones son piezas con volumen, con el canto oscuro y el filo dorado de las letras de CHISU (solo CSS, bloque «Depth» de `HeroExperience.astro`).

Ideas que quedan por decidir:

- Inclinación 3D con el ratón (`perspective` y `rotateX`/`rotateY`): poco peso, solo escritorio.
- Capas a distinta profundidad (rayos, retrato, tarjetas, título) que se mueven a distinta velocidad.
- WebGL o modelos 3D: lo más vistoso y lo que más pesa; medir antes en móvil.
- Condiciones: respetar el interruptor de animaciones y no empeorar la carga.

## Propuestas de la auditoría del 23 de diciembre de 2026

✅ Hechas el mismo día:

- Desde 1600 px de ancho, las secciones de la portada se centran en el hueco junto a la barra lateral (`Layout.astro`; el carril de proyectos alarga su alcance en `ShowcaseSection.astro`).
- Rótulos dorados reducidos a 1400 y 1600 px de ancho: unos 350 KB menos por idioma en la portada.

## Otras pendientes

- Foto de cuerpo entero para el Hero.
- Capturas reales de los proyectos.
- Prueba en un teléfono real y en Safari.
- Botón de música en la navegación, con reproductores oficiales (no se alojan los archivos). Canciones ya elegidas; falta decidir la plataforma.
- Más herramientas en `/tools/`, de dos en dos y un commit por herramienta. Hechas el 22 de diciembre de 2026: borrar metadatos y comprimir/convertir imágenes. Propuestas pendientes: contraste y paletas, generador de QR, unir y dividir PDF, JSON/Base64/hash y OCR.
- En las dos tools nuevas, procesar varias imágenes a la vez.
