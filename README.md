# Acumuladores Nueva Generación — landing page

Sitio estático (HTML + CSS + JS), mobile first. No necesita build: se sube tal cual a Hostinger, Vercel o Netlify.

```
index.html
assets/css/styles.css
assets/js/config.js   ← datos del negocio, horario, reseñas, historias (lo único que hay que editar)
assets/js/main.js     ← interacción y animaciones
assets/vendor/        ← GSAP 3.15 (ScrollTrigger + SplitText) y Lenis 1.3, copiados localmente (sin CDN)
```

Probar en local: `python -m http.server 5510` y abrir http://localhost:5510

## Estructura de ventas (fórmula PASTOR)

| Letra | Sección | Qué hace |
|---|---|---|
| **P**roblema | Hero + `#sintomas` | "¿Tu auto amaneció sin batería?" + checador interactivo de síntomas con medidor de riesgo que arma el mensaje de WhatsApp |
| **A**mplificar | `#espera` | "La mañana que nadie quiere vivir": historia horizontal fijada con el scroll (escritorio) |
| **S**olución / historia | `#como` | 4 pasos (diagnóstico → alternador → instalación) + bento de servicios |
| **T**ransformación / testimonios | `#clientes` | Cifras animadas, historias antes/después, carrusel infinito de reseñas |
| **O**ferta | `#marcas` + `#oferta` | LTH y Gonher destacadas, cotizador a WhatsApp, lista de lo que incluye |
| **R**espuesta | Caja de urgencia + `#visitanos` | Cuenta regresiva real al cierre, CTA final, mapa, horario |

Urgencia **real** (no inventada): la barra superior y la caja de urgencia calculan si el local está abierto y cuánto falta para cerrar con el horario de `config.js` (hora CDMX).

## ⚠ Antes de publicar — confirmar con el cliente

1. **Horario** real (`horario` en `config.js`). Hoy hay uno de ejemplo: L–S 9–19 h, Dom 9–14 h.
2. **Reseñas e historias**: son de ejemplo. Reemplazarlas con reseñas reales (Google / Facebook / clientes con permiso) y luego poner `resenasDeEjemplo: false`. Publicar reseñas inventadas es engañoso y puede traer problemas con PROFECO.
3. **Cifra "+1,000 baterías instaladas"**: confirmar o cambiar.
4. **Garantía de fábrica**: confirmar términos.
5. **Logo**: el "ANG" del header es un placeholder tipográfico; cambiarlo por el logo real (SVG o PNG).
6. **Mapa**: la búsqueda por dirección puede caer un poco desplazada. Lo ideal es pegar el enlace de su ficha de Google Maps en `mapsQuery`.
7. **Fotos/videos**: la página funciona sin fotos (las baterías son SVG). Si mandan fotos del local o del equipo (los reels de Instagram son buenos), se pueden sumar al hero o a "Cómo trabajamos".
