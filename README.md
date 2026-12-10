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
5. **Logo**: ya integrado (original en `assets/img/src/`). Versiones: `logo-isotipo.webp` (header, loader, batería), `logo-ang.webp` (footer), `logo-512.png` (Google/schema), iconos y favicon. Si llega en PNG transparente o vector (SVG/AI), conviene regenerarlas con mejor calidad.
6. **Mapa**: la búsqueda por dirección puede caer un poco desplazada. Lo ideal es pegar el enlace de su ficha de Google Maps en `mapsQuery`.
7. **Fotos/videos**: la página funciona sin fotos (las baterías son SVG). Si mandan fotos del local o del equipo (los reels de Instagram son buenos), se pueden sumar al hero o a "Cómo trabajamos".

## SEO

- **Metadatos:** título (56 caracteres), descripción (146), canonical, `robots` con `max-image-preview:large`, hreflang `es-MX`, geo (MX-MEX).
- **Miniatura para compartir:** `assets/img/og-image.jpg` (1200×630) con Open Graph y Twitter/X completos (WhatsApp, Facebook, X, LinkedIn).
- **Schema JSON-LD** (`@graph` en `index.html`): `AutoPartsStore` + `AutoRepair` con dirección (CP 55770), horario, zonas que atiende, marcas, catálogo de productos y servicios, redes (`sameAs`); además `WebSite`, `WebPage` y `FAQPage` (igual a las preguntas visibles).
  No incluye `aggregateRating` ni `review`: Google no muestra estrellas de reseñas propias en negocios locales y las reseñas actuales son de ejemplo.
- **Archivos:** `robots.txt`, `sitemap.xml`, `site.webmanifest`, `favicon.ico` / `favicon.svg`, `apple-touch-icon.png`, iconos 192/512, `404.html`.
- **vercel.json:** cabeceras de seguridad, caché larga para librerías y URLs limpias.

### ⚠ Pendientes de SEO
1. **Dominio:** todo apunta a `https://acumuladoresng.vercel.app`. Si el dominio final es otro, reemplazarlo en `index.html`, `robots.txt` y `sitemap.xml`.
2. **Horario en el schema:** está copiado del horario de ejemplo de `config.js`. Al confirmar el horario real, cambiarlo en los dos lugares.
3. **Google Search Console:** verificar el dominio y enviar `sitemap.xml`.
4. **Perfil de Empresa en Google (Maps):** es lo que más pesa en el SEO local. Usar exactamente el mismo nombre, dirección y teléfono que la web y poner el enlace al sitio.
5. **Coordenadas:** si se pasa la ubicación exacta (lat/long) del local, agregar `geo` al schema y `ICBM` a los metadatos.
6. **Miniatura:** si se cambia el diseño, la nueva imagen debe medir 1200×630 y conservar el nombre `og-image.jpg`.
