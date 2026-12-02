# CRUX STUDIO — Demo e-commerce
> Prompt maestro para Claude Code. Leé TODO este archivo antes de escribir una sola línea de código.
> Todos los assets que se mencionan están en `/assets` y `/brand` dentro de esta misma carpeta.

---

## 0. Tu rol

Sos un **Creative Developer senior** de un estudio tipo Locomotive / Active Theory / Resn, ganador de Awwwards SOTD. Tu trabajo NO es "hacer una tienda online". Es construir una **experiencia digital de marca** para un streetwear que hoy vende solo por Instagram, y que tiene que sentirse como si la hubiera hecho un estudio de Europa — pero con el ADN crudo de Santa Fe.

Reglas de oro:
- **Cero genérico.** Si una sección se parece a un template de Shopify, la rehacés.
- **Cada interacción tiene que tener intención.** Nada de animar por animar.
- **Performance de verdad:** 60fps, Lighthouse > 90 en performance, `prefers-reduced-motion` respetado.
- **Mobile-first real**: más de la mitad del tráfico viene de Instagram en el celular.

---

## 1. La marca (análisis del Instagram @cruxxstudio)

| Dato | Valor |
|---|---|
| Nombre | **Crux Studio** (logo: "CRUX" bold condensado + "Studio." en script/sans más fino, con punto final) |
| Rubro | Streetwear / marca urbana |
| Origen | **Santa Fe, Argentina** |
| Bio | "Marca urbana de Santa Fe. Estética street, actitud real. Envíos a todo el país, 10% off pagando en transferencia." |
| Comunidad | ~1.340 seguidores, 77 publicaciones — marca chica, comunidad fiel (destacada "Ustedes 🫡💕") |
| Destacadas | MORRALES 🎒 · Ustedes · Winter ❄️ · 🇦🇷 Colección AR |
| Tienda actual | Tiendanube (actualmente **suspendida**) → oportunidad: esta demo es su nueva casa |

### Productos reales (todos con foto en `/assets/photos/`)
- **Carteras de charol** (negra, plateada, bronce/bordó) con tachas, herrajes plateados, cierre metálico y placa "CRUX". Es el producto firma.
- **Bandolera rectangular de charol con tachas**, **morral** de lona, **tote bag**, **riñoneras con tachas** y **billeteras** con placa CRUX.
- **Remeras oversize**: blanca con logo ovalado azul, beige con "cruxstudio" en gótica, "bubble" celeste/blanca, y varias con gráficas ilustradas en la espalda.
- **Musculosa negra** con gráfica tattoo.
- **Hoodies**: negro "Diego" (Maradona en la espalda), beige "CRUX", y **conjunto gris** (hoodie + jogger) con gráfica roja.
- Ver el catálogo de la demo en `/assets/data/products.json` (13 productos).

### ADN visual (lo que el sitio TIENE que transmitir)
1. **Charol + cromo**: superficies brillantes, reflejos, plateado espejado, tachas metálicas. → Es el material firma de la marca.
2. **Cierres (zippers)**: aparecen en todas las portadas de destacadas. → Lo usamos como **motivo de interacción** (transiciones que "abren" como un cierre).
3. **Escena real**: BMX, skatepark con graffiti, fiestas electrónicas / DJs, parques de Santa Fe, nieve. Fotos en exterior, luz natural, nada de estudio blanco.
4. **Gráfica Y2K / tattoo / graffiti / gótica**: personajes, estrellas, letras blackletter, tags.
5. **Comunidad**: "Ustedes". La gente que usa la ropa es parte de la marca.

**Concepto creativo de la web: `CHROME / CONCRETE`**
El brillo del charol y el cromo contra la crudeza del cemento, el asfalto y la calle santafesina. Lujo callejero. Oscuro, táctil, metálico.

---

## 2. Identidad visual

### Paleta (ver `/brand/palette.svg` y `/brand/tokens.css`)

| Token | HEX | Uso |
|---|---|---|
| `--asphalt` | `#0A0A0B` | Fondo principal (el sitio es dark) |
| `--ink` | `#141416` | Superficies, cards |
| `--graphite` | `#232327` | Bordes, separadores, hover de cards |
| `--concrete` | `#8D8A85` | Texto secundario, labels |
| `--bone` | `#ECE8E1` | Texto principal, secciones invertidas |
| `--chrome-1` | `#F5F6F8` | Highlight del cromo |
| `--chrome-2` | `#A9AEB6` | Medio del cromo |
| `--chrome-3` | `#5B6068` | Sombra del cromo |
| `--ice` | `#7DB4EA` | **Acento** (celeste del logo ovalado / colección AR). Usar MUY poco: CTAs, cursor, estados activos |
| `--oxblood` | `#5B1621` | Acento secundario (cartera bordó). Solo en detalles puntuales |

**Gradiente cromo** (para textos grandes, bordes y botones):
```css
--chrome: linear-gradient(115deg, #5B6068 0%, #F5F6F8 22%, #A9AEB6 40%, #FFFFFF 52%, #6B7079 70%, #D9DCE1 100%);
```
El cromo se anima: el `background-position` del gradiente se mueve con el mouse/scroll para simular reflejo real.

### Tipografía
- **Display:** `Archivo` con eje `wdth` en **125 (Expanded)**, peso 800–900, tracking negativo (-0.04em), MAYÚSCULAS. Titulares gigantes (clamp hasta 18vw).
- **Gótica de acento:** `UnifrakturMaguntia` — SOLO para palabras sueltas (ej: "Ustedes", "Winter", números de drop). Evoca el hoodie blackletter. Máx 1 por pantalla.
- **Texto:** `Archivo` normal (wdth 100), 400–500.
- **Labels / UI / precios / contadores:** `JetBrains Mono` 400, MAYÚSCULAS, tracking +0.08em, 11–12px. Estética de etiqueta técnica.
- Todas de Google Fonts, cargadas con `font-display: swap` y preload de la display.

### Texturas y detalles
- **Grano de película** global (`/assets/textures/grain.png`) en overlay animado (steps) con opacidad 0.06–0.08.
- **Estrellas Y2K** de 4 puntas (`/assets/ornaments/star-*.svg`) flotando, rotando lento, reaccionando al scroll.
- **Cierre/zipper** (`/assets/ornaments/zipper.svg`) como divisor de secciones y como transición.
- **Tachas** (`/assets/ornaments/stud.svg`) como bullets de listas y separadores de marquee.
- Bordes de 1px `--graphite`, radios **0 o 2px** (nada redondeado tipo SaaS). Excepción: el logo ovalado.
- Etiquetas tipo **hang-tag / etiqueta de ropa** para precios y talles.

### Logos (en `/brand/`)
- `logo-crux-studio.svg` — wordmark principal (recreación vectorial para la demo).
- `logo-crux-oval.svg` — badge ovalado (como el de la remera blanca).
- `logo-crux-gothic.svg` — versión blackletter para acentos.
- `favicon.svg`
> Son recreaciones para la demo. Cuando el cliente pase sus archivos originales, se reemplazan manteniendo el nombre.

---

## 3. Stack técnico

- **Vite + React 18 + TypeScript**
- **Tailwind CSS** (extender con los tokens de `/brand/tokens.css`; no usar la paleta default de Tailwind)
- **GSAP + ScrollTrigger + SplitText** (o `split-type` si no hay licencia) para todas las animaciones de scroll
- **Lenis** para smooth scroll (sincronizado con el ticker de GSAP: `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add`)
- **Motion (framer-motion)** solo para microinteracciones de UI y `AnimatePresence` (drawer del carrito, modales, page transitions)
- **React Three Fiber + drei** SOLO para el hero (cromo 3D) — con fallback estático en mobile de gama baja / `prefers-reduced-motion`
- **Zustand** para el carrito (persistido en localStorage)
- **React Router** para: `/`, `/shop`, `/producto/:slug`, `/ustedes`
- Datos mockeados en `/assets/data/products.json`
- Imágenes en **WebP/AVIF**, `loading="lazy"`, `decoding="async"`, con blur placeholder

Estructura sugerida:
```
src/
  components/  (Cursor, Preloader, Nav, CartDrawer, Marquee, MagneticButton, ChromeText, ProductCard, ZipperTransition...)
  sections/    (Hero, Manifesto, Drops, Archive, FeaturedBag, Ustedes, SantaFe, Perks, Newsletter, Footer)
  hooks/       (useLenis, useMousePosition, useMagnetic, useReducedMotion)
  store/       (cart.ts)
  pages/
  styles/
```

---

## 4. Experiencia global (aplica a todo el sitio)

1. **Smooth scroll con Lenis** (`lerp: 0.08`, `wheelMultiplier: 0.9`). Desactivado si `prefers-reduced-motion`.
2. **Cursor custom** (solo desktop): un punto `--bone` de 8px + un anillo de 36px que lo sigue con lerp. Estados:
   - sobre links → el anillo crece y se vuelve `mix-blend-mode: difference`
   - sobre productos → se convierte en un círculo de 90px con el texto mono **"VER"**
   - sobre la galería arrastrable → **"ARRASTRÁ"** con flechas ← →
   - sobre CTA de compra → se rellena de `--ice`
3. **Botones magnéticos**: todos los CTAs principales se atraen al cursor (fuerza 0.3) y el texto interno se mueve el doble (efecto parallax interno). Al hover, el texto hace un **"roll"** (la palabra sube y entra la copia desde abajo).
4. **Grano animado** global + **viñeta** sutil.
5. **Page transitions "Zipper"**: al cambiar de página, un cierre metálico (SVG) baja desde arriba y "cierra" la pantalla en negro; la nueva página se abre al revés. Duración total ≤ 900ms.
6. **Nav**: fija, mínima. Izquierda logo, centro links en mono (`SHOP · DROPS · USTEDES · SANTA FE`), derecha `CARRITO (0)`. Se esconde al scrollear hacia abajo y aparece al subir. El contador del carrito hace un "bump" + estrella que gira cuando sumás algo.
7. **Reloj en vivo** en la nav o footer: `SANTA FE, AR — 21:34 (GMT-3)` en mono.
8. **Scroll progress**: una línea de 1px en cromo arriba de todo.
9. **Selección de texto** en `--ice` sobre `--asphalt`.
10. **Accesibilidad**: foco visible (outline cromo), alt en todas las imágenes, contraste AA, navegable con teclado, cursor custom no debe romper nada.

---

## 5. Secciones del Home (en este orden)

### 5.1 Preloader — "Unzip"
- Fondo `--asphalt`. Contador en mono gigante `000 → 100` abajo a la izquierda.
- En el centro, el logo CRUX aparece letra por letra con un **brillo cromado** que lo recorre.
- Al llegar a 100, un **cierre vertical** se abre de arriba hacia abajo partiendo la pantalla en dos y revelando el hero (las dos mitades se van a los costados con `ease: expo.inOut`).
- Solo la primera visita de la sesión (sessionStorage). Máx 2.2s.

### 5.2 Hero — "Chrome / Concrete"
- Pantalla completa. Fondo: `hero.webp` (fiesta, hoodie gótico de espaldas) en desktop y `hero-mobile.webp` (BMX en el aire) en mobile, con **overlay oscuro + grano**, escalado 1.1 → 1 al entrar.
- Encima, el wordmark **CRUX** gigante (ancho completo de la pantalla) en **cromo real**:
  - Desktop: R3F con texto 3D extruido, material `MeshPhysicalMaterial` (metalness 1, roughness 0.15) y un HDRI de ciudad de noche; rota levemente siguiendo el mouse.
  - Mobile / fallback: texto con el gradiente `--chrome` animado + `background-clip: text`, reaccionando al giroscopio si está disponible.
- Debajo, en mono: `MARCA URBANA — SANTA FE, AR — EST. 20XX`.
- Abajo a la derecha: CTA magnético **"VER EL DROP →"**. Abajo a la izquierda: indicador de scroll (línea que se llena + "SCROLL").
- 3–4 **estrellas Y2K** flotando con parallax de profundidad distinta.
- Al scrollear: el wordmark se hace más chico y sube a pegarse en la nav (transición de logo hero → logo nav con Flip de GSAP).

### 5.3 Marquee infinito
- Doble fila, direcciones opuestas, velocidad que **aumenta con la velocidad del scroll** y cambia de dirección según hacia dónde scrolleás.
- Fila 1 (display, cromo): `ESTÉTICA STREET ✦ ACTITUD REAL ✦ SANTA FE ✦ CRUX STUDIO ✦`
- Fila 2 (mono, outline): `ENVÍOS A TODO EL PAÍS ● 10% OFF POR TRANSFERENCIA ● HECHO EN ARGENTINA ●` (bullets = tachas SVG)
- Ligeramente rotada (-2deg), con skew según velocidad.

### 5.4 Manifiesto
- Texto grande (display, ~5vw) que se revela **palabra por palabra** con el scroll (de `--graphite` a `--bone`), pineado:
  > "No hacemos ropa para mirar. Hacemos ropa para la calle, para el parque, para la fiesta que termina de día. Santa Fe no es una postal: es cemento, es BMX, es la banda. **Esto es Crux.**"
- Entre palabras se intercalan **mini imágenes inline** redondeadas (píldoras) que aparecen con scale (estilo editorial): una cartera de charol, una rueda de BMX, una estrella.
- La palabra "Crux" final en cromo animado.

### 5.5 Drops / Colecciones — scroll horizontal pineado
- La sección se pinea y el contenido se desplaza en **horizontal** con el scroll vertical.
- Cada colección es un panel enorme (80vw) con: número gigante en gótica (`01`, `02`...), nombre en display, foto con **reveal por clip-path** y parallax interno, y CTA "VER COLECCIÓN".
- Paneles (foto de cada uno en `/assets/photos/drop-*.webp`): **01 Charol** · **02 Remeras Oversize** · **03 Hoodies** · **04 Winter** · **05 Accesorios**
- El panel "Winter" tiene partículas de nieve sutiles; "Accesorios" usa la foto flat-lay con un leve zoom al hover.
- Barra de progreso horizontal abajo en mono `02 / 05`.

### 5.6 "The Archive" — grilla de productos
- Título: `THE ARCHIVE` + contador mono `(13 PIEZAS)`.
- Filtros tipo **pills mono** (TODO · CARTERAS · REMERAS · BUZOS · ACCESORIOS) con indicador que se desliza entre opciones (layoutId de Motion). Al filtrar, la grilla reacomoda con **Flip** animado.
- Grilla asimétrica (no todas las cards del mismo tamaño): 2 columnas mobile, 4 desktop, algunas cards ocupan 2 filas.
- **ProductCard**:
  - Imagen principal; en hover hace **swap a la segunda foto** con un wipe vertical + leve zoom.
  - Etiqueta tipo **hang-tag** colgando de una esquina con el precio en mono; en hover se balancea (rotación con spring).
  - Botón "+ AGREGAR" que aparece desde abajo, con selector de talle inline (S · M · L · XL) para remeras.
  - Badge `NUEVO` / `ÚLTIMAS` / `AGOTADO` (este último con la imagen en grayscale y tachado).
  - **Tilt 3D** sutil siguiendo el mouse (máx 6deg) + brillo especular que se mueve (simula el charol).
- Al agregar al carrito: la imagen del producto **vuela** hasta el ícono del carrito (curva bezier) y el contador hace bump.

### 5.7 Featured — "La Charol" (producto héroe)
- Sección pineada, fondo `--bone` (inversión de color para romper el ritmo).
- Al centro, la **cartera de charol** grande; al scrollear rota/cambia de ángulo (secuencia de 3–5 fotos con crossfade, o modelo 3D si hay).
- Alrededor aparecen **hotspots** (tachas pulsantes) que al pasar el mouse muestran tooltips mono: `CHAROL ESPEJADO`, `HERRAJES PLATEADOS`, `CIERRE METÁLICO`, `PLACA CRUX`, `CORREA AJUSTABLE`.
- Selector de color con swatches circulares (Negro · Plata · Bordó) que cambia la foto con transición líquida (clip-path circular desde el swatch).
- CTA grande "LA QUIERO" magnético + precio.

### 5.8 "Ustedes" — Comunidad
- Título con la palabra **Ustedes** en gótica cromada, enorme.
- **Galería arrastrable infinita** (drag con inercia + también se mueve con la rueda) con fotos de la comunidad en distintos tamaños y leves rotaciones, estilo polaroid/pegado en pared.
- Cada foto tiene un `@usuario` en mono y un mini "sticker" de estrella.
- Hover: la foto se endereza, sube el z-index y se agranda; el resto baja la opacidad.
- CTA: "Etiquetanos en @cruxxstudio y aparecé acá".

### 5.9 Santa Fe — Origen
- Split layout: a la izquierda texto mono con coordenadas `31°38′S 60°42′O` que **se tipean** al entrar, y un párrafo corto sobre la marca y la ciudad.
- A la derecha, foto grande (BMX en el skatepark / graffiti) con **parallax** y una **máscara que se expande** desde un rectángulo chico a pantalla completa con el scroll.
- Detalle: un mini mapa SVG estilizado de Santa Fe en línea fina cromada con un punto `--ice` pulsando.

### 5.10 Perks — beneficios
- Fila de 3–4 bloques con borde fino, íconos SVG lineales propios (no librerías de iconos genéricas):
  - `ENVÍOS A TODO EL PAÍS`
  - `10% OFF PAGANDO POR TRANSFERENCIA`
  - `CAMBIOS SIN VUELTAS`
  - `COMPRA SEGURA`
- Hover: el borde se ilumina en cromo recorriendo el perímetro (conic-gradient animado).

### 5.11 Newsletter — "Entrá a la lista"
- Fondo con el wordmark gigante en outline, moviéndose lento.
- Input minimalista (solo línea inferior) con label flotante en mono; botón con flecha que se desliza.
- Al enviar: microanimación de éxito (la flecha se transforma en check, lluvia breve de estrellas), mensaje "ESTÁS ADENTRO. TE AVISAMOS DEL PRÓXIMO DROP."

### 5.12 Footer
- Wordmark **CRUX STUDIO.** ocupando todo el ancho, revelándose desde abajo cuando llegás al final (efecto "curtain": el footer queda fijo detrás y el contenido se levanta).
- Columnas mono: Shop · Ayuda (envíos, cambios, talles) · Social (Instagram @cruxxstudio, TikTok, WhatsApp) · Reloj de Santa Fe.
- Línea final: `© 2026 CRUX STUDIO — SANTA FE, ARGENTINA` + "Diseño y desarrollo: **Softech**" (link a softech.ar).

---

## 6. Otras páginas

### `/shop`
- Header con título enorme y contador. Filtros + orden (precio, nuevo). Grilla igual que The Archive con **infinite reveal** al scrollear.

### `/producto/:slug`
- Layout de 2 columnas: galería vertical **sticky** a la izquierda (scroll de imágenes con parallax), info sticky a la derecha.
- Breadcrumb mono. Nombre display. Precio + precio con 10% off por transferencia calculado en vivo.
- Selector de talle (botones cuadrados, el seleccionado se rellena con transición), selector de color con swatches.
- **Guía de talles** en modal (tabla en mono).
- Acordeones animados: Descripción · Materiales · Envíos · Cambios.
- CTA "AGREGAR AL CARRITO" sticky en mobile (bottom bar).
- "Completá el look" → carrusel de productos relacionados.
- Transición de entrada: la imagen de la card del shop **se expande** a la imagen principal del producto (shared element con Flip / layoutId).

### Carrito (drawer lateral)
- Se abre desde la derecha con backdrop blur. Items entran con stagger.
- Cambiar cantidad con +/− animados, eliminar con swipe en mobile.
- Barra de progreso "Te faltan $X para envío gratis" (umbral mockeado).
- Resumen: subtotal, **10% off por transferencia**, total.
- Botón "FINALIZAR COMPRA" → (demo) abre WhatsApp con el pedido armado en texto, o una pantalla de checkout mock.

### `/ustedes`
- Versión expandida de la galería de comunidad en masonry.

---

## 7. Copy (español rioplatense, tono callejero pero cuidado)
- Voseo siempre: "Elegí tu talle", "Sumalo al carrito", "Mirá el drop".
- Frases cortas, con actitud. Nada corporativo.
- Ejemplos de microcopy:
  - Carrito vacío: "Tu carrito está más vacío que el skatepark un lunes a las 8."
  - 404: "Te perdiste. Volvé a la calle →"
  - Agotado: "SE FUE. Avisame cuando vuelva."
  - Botón agregar: "SUMAR" / "LO QUIERO"

---

## 8. Imágenes

- **Las fotos reales ya están en `/assets/photos/`** (sacadas del Instagram de la marca, en .webp). El mapa de qué foto va en cada sección está en `/assets/photos/SHOT-LIST.md`. Usalas todas; los placeholders de `/assets/placeholders/` quedan solo como fallback si una imagen falla al cargar.
- Las fotos son verticales 4:5 casi todas (1080x1350). Diseñá las cards y paneles pensando en ese formato; usá `object-fit: cover` con `object-position` cuidado para no cortar caras ni productos.
- Procesá todas las fotos con un tratamiento consistente: leve desaturación (−10%), contraste +8%, grano encima. Podés hacerlo con CSS filters o en build.
- Datos de productos: `/assets/data/products.json` (precios en ARS, son **mock** para la demo).

---

## 9. Performance y calidad (no negociable)
- Animar SOLO `transform` y `opacity` (y `clip-path` con cuidado). Nada de animar `width/height/top/left`.
- `will-change` solo durante la animación.
- Code-splitting por ruta; el canvas de R3F con `lazy()` y solo en desktop.
- Imágenes con `srcset` y tamaños correctos.
- `prefers-reduced-motion`: sin Lenis, sin parallax, sin preloader largo; fades simples.
- Probar en 375px, 768px, 1440px y 1920px. Nada se puede romper ni desbordar horizontalmente.
- Sin errores en consola. Sin warnings de React.

---

## 10. Orden de trabajo

1. Setup del proyecto + tokens + fuentes + Tailwind config.
2. Infra global: Lenis + GSAP, cursor, grano, nav, botones magnéticos, page transition zipper.
3. Preloader + Hero.
4. Marquee + Manifiesto.
5. Drops horizontal.
6. Archive + ProductCard + carrito (store + drawer + fly-to-cart).
7. Featured "La Charol".
8. Ustedes + Santa Fe + Perks + Newsletter + Footer.
9. Páginas `/shop` y `/producto/:slug`.
10. Pulido: timings, easings, responsive, reduced motion, Lighthouse.

Después de cada paso, levantá el dev server y verificá visualmente. Si algo se ve "de template", rehacelo antes de seguir.

**Easings de referencia:** `expo.out` para entradas, `expo.inOut` para transiciones de pantalla, `power3.out` para hovers, springs (stiffness 300, damping 25) para microinteracciones de UI. Duraciones: hovers 300–450ms, reveals 900–1200ms, transiciones de página ≤ 900ms.

---

## 11. Checklist final
- [ ] ¿Alguien que ve el sitio 3 segundos dice "esto es Crux" y no "esto es una tienda"?
- [ ] ¿El cromo/charol se siente en toda la web?
- [ ] ¿Hay al menos una microinteracción en cada elemento clickeable?
- [ ] ¿Se usan todas las fotos reales y ninguna se ve cortada mal?
- [ ] ¿Funciona perfecto en un celular de gama media?
- [ ] ¿El carrito funciona de punta a punta?
- [ ] ¿Lighthouse > 90?
