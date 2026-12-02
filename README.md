# Portfolio · Camila Villafañe

Portfolio personal bilingüe (español / inglés) de **Camila Villafañe**, Técnica en Desarrollo Web.

🔗 **Sitio:** https://camilavillafane.vercel.app/
🔗 **Versión en inglés:** https://camilavillafane.vercel.app/?lang=en

Está hecho con HTML, CSS y JavaScript, sin frameworks, sin dependencias y sin paso de compilación. Por eso se publica tal cual en Vercel o GitHub Pages.

---

## Estructura

```
cv/
├── index.html          ← Todo el contenido en ESPAÑOL + metadatos SEO
├── 404.html            ← Página de error
├── css/
│   └── styles.css      ← Estilos (colores y tipografías en :root, al principio)
├── js/
│   ├── i18n.js         ← Traducciones al INGLÉS
│   └── main.js         ← Interacciones: idioma, menú, animaciones, copiar email
├── assets/img/
│   ├── camila.webp     ← Foto (formato liviano, la que cargan casi todos los navegadores)
│   ├── camila.jpg      ← Foto (respaldo para navegadores viejos)
│   ├── og-image.jpg    ← Imagen que se ve al compartir el link (LinkedIn, WhatsApp…)
│   ├── favicon.svg
│   └── apple-touch-icon.png
├── robots.txt
├── sitemap.xml
└── .nojekyll           ← Solo para GitHub Pages: sirve los archivos tal cual
```

---

## Ejecutarlo localmente

No hace falta instalar nada. Elegí una opción:

**Opción A: abrir el archivo**
Hacé doble clic en `index.html`. Funciona todo excepto el botón "Copiar" del email, que algunos navegadores bloquean en archivos locales.

**Opción B: servidor local (recomendado)**

```bash
# con Python
python -m http.server 8000

# o con Node
npx serve .
```

Después abrí http://localhost:8000 en el navegador.

> En VS Code también podés usar la extensión **Live Server** (clic derecho en `index.html` → *Open with Live Server*).

---

## Modificar los contenidos

### Cómo funcionan los dos idiomas

- El **español** está escrito directamente en `index.html`.
- El **inglés** está en `js/i18n.js`.
- Cada texto traducible del HTML tiene un atributo `data-i18n="clave"`. En `i18n.js` está esa misma clave con su versión en inglés.

Ejemplo, en `index.html`:

```html
<p class="hero-role" data-i18n="hero.role">Técnica en Desarrollo Web</p>
```

y en `js/i18n.js`:

```js
"hero.role": "Web Developer",
```

**Para cambiar un texto:** editalo en `index.html` (español) y en `js/i18n.js` (inglés), buscando la misma clave en los dos archivos.

**Para agregar un texto nuevo:** ponele un `data-i18n="mi.clave"` en el HTML y agregá `"mi.clave": "English text"` en `i18n.js`. Si no tiene traducción, se muestra en español.

Para atributos (como el `alt` de una imagen o un `aria-label`) se usa `data-i18n-attr="alt:clave"`.

El idioma se elige así: primero el parámetro `?lang=en` de la URL, después lo último que eligió la persona (queda guardado en el navegador), y si no hay nada, el idioma del navegador.

### Dónde está cada cosa

| Quiero cambiar…                     | Dónde                                                                    |
|-------------------------------------|--------------------------------------------------------------------------|
| Presentación del inicio             | `index.html` → sección `id="inicio"`                                     |
| Texto "Sobre mí" y números          | `index.html` → sección `id="sobre-mi"`                                   |
| Tecnologías                         | `index.html` → sección `id="habilidades"` (cada `<li class="skill" data-cat="…">`) |
| Appointar                           | `index.html` → sección `id="proyectos"`                                  |
| Experiencia, formación y cursos     | `index.html` → sección `id="trayectoria"`                                |
| Email y redes                       | Buscá `camivillaf07@gmail.com`, `linkedin.com/in/camivillaf` y `github.com/camilavillafane` y reemplazalos en todo el archivo |
| Colores                             | `css/styles.css` → variables en `:root` (`--accent`, `--ink`, `--paper`) |
| Título y descripción para Google    | `<title>` y `<meta name="description">` en `index.html` (y `meta.title` / `meta.description` en `i18n.js`) |

> **Tecnologías:** cada una es un `<li class="skill" data-cat="front">`. El `data-cat` define en qué filtro aparece (`front`, `back`, `data`, `tools` o `design`). Agregá `is-core` (`class="skill is-core"`) para resaltarla con fondo oscuro. Si agregás o quitás tecnologías, el contador se actualiza solo; solo cambiá el número inicial en `<span class="skills-count">`.
>
> **Funcionalidades de Appointar:** cada pestaña (`<button class="feat-tab">`) tiene un título y una descripción oculta (`feat-tab-desc`). La descripción se muestra en el panel de abajo y las pestañas avanzan solas cada 5 segundos (se pausan si pasás el mouse). La primera descripción también está escrita dentro de `feat-panel-text`.
>
> **Experiencia / Formación / Cursos:** son pestañas. El contenido de cada una está en los bloques `id="pp-exp"`, `id="pp-edu"` e `id="pp-courses"`. El número junto a cada pestaña (`ptab-count`) es manual.

### Mostrar las tecnologías de Appointar

En la sección de Appointar hay un bloque comentado (`STACK DE APPOINTAR`). Para mostrarlo, borrá `<!--` y `-->` alrededor de la lista y dejá solo las tecnologías que realmente usaste.

### Cambiar la captura de Appointar

La captura está en `assets/img/` en cuatro versiones: `appointar.webp` y `appointar.jpg` (1400 px de ancho) y `appointar-800.webp` y `appointar-800.jpg` (800 px, para celulares). Para cambiarla, reemplazá esos archivos con el mismo nombre. Podés generar los `.webp` en https://squoosh.app. Si la nueva captura tiene otra proporción, actualizá `width` y `height` del `<img>` dentro de `mock-shot` en `index.html`.

### Agregar otro proyecto

Debajo del bloque de Appointar está la caja "Más proyectos y código en mi GitHub" (`more-projects`). Podés reemplazarla por tarjetas de proyectos nuevos o agregarlas antes de ella.

---

## Reemplazar la fotografía

1. Elegí una foto cuadrada o vertical, con tu cara más o menos centrada (ideal: 800 × 1000 px o más).
2. Guardala como **`camila.jpg`** y también como **`camila.webp`** dentro de `assets/img/`, reemplazando las actuales.
   - Para el `.webp` podés usar https://squoosh.app (gratis, en el navegador): subís la foto, elegís *WebP*, calidad ~80, y descargás.
   - Si no querés generar el `.webp`, borrá esta línea de `index.html` y se va a usar solo el `.jpg`:
     ```html
     <source srcset="assets/img/camila.webp" type="image/webp">
     ```
3. Si la foto nueva no es de 400 × 400, actualizá `width` y `height` del `<img>` con las medidas reales (evita que la página "salte" mientras carga).
4. Si querés ajustar el encuadre, cambiá `object-position: 50% 30%` en `.portrait-frame img` (`css/styles.css`). El segundo número mueve la foto hacia arriba o hacia abajo.

**Imagen para compartir en redes:** `assets/img/og-image.jpg` (1200 × 630 px) incluye tu foto y tu nombre. Si cambiás la foto, podés rehacerla en Canva o Figma con esas medidas y el mismo nombre de archivo.

---

## Publicar

El sitio está publicado en **Vercel**, conectado al repositorio `camilavillafane/cv`:
**https://camilavillafane.vercel.app/**

Cada vez que hagas `git push` a `main`, Vercel vuelve a publicarlo solo en uno o dos minutos:

```bash
git add .
git commit -m "Actualizo el portfolio"
git push origin main
```

Configuración del proyecto en Vercel (por si hay que crearlo de nuevo): *Application Preset* **Other**, *Root Directory* `./`, y *Build*, *Output* e *Install Command* vacíos. No usa variables de entorno.

### Alternativa: GitHub Pages

También funciona en GitHub Pages sin cambios en el código: en el repo, **Settings → Pages → Deploy from a branch → `main` / `(root)`**. Queda en `https://camilavillafane.github.io/cv/`. En ese caso, actualizá las direcciones como se explica abajo, y en `404.html` agregá `/cv` al principio de los enlaces.

### Si cambia la dirección del sitio

Las direcciones completas (para Google y para la vista previa en redes) apuntan a `https://camilavillafane.vercel.app/`. Si usás un dominio propio, reemplazá esa dirección en:

- `index.html` (canonical, `hreflang`, `og:url`, `og:image`, `twitter:image` y el bloque JSON-LD)
- `sitemap.xml` y `robots.txt`

### Verificar la vista previa en redes

Después de publicar, pegá la URL en el [Post Inspector de LinkedIn](https://www.linkedin.com/post-inspector/) para comprobar que se ven la imagen y el título. Si LinkedIn muestra una versión vieja, el inspector la actualiza.

---

## Detalles técnicos

- **Responsive:** diseño adaptado a escritorio, tablet y celular.
- **Accesibilidad:** HTML semántico, enlace para saltar al contenido, foco visible, textos alternativos, `aria-*` en el menú y el selector de idioma, y animaciones desactivadas si el sistema pide reducir movimiento.
- **SEO:** título y descripción, URL canónica, `hreflang` para ambos idiomas, datos estructurados (`schema.org/Person`), `sitemap.xml` y `robots.txt`.
- **Redes sociales:** etiquetas Open Graph y Twitter Card con imagen de 1200 × 630.
- **Rendimiento:** sin librerías externas; foto en WebP (~6 KB) con respaldo JPG; íconos SVG en línea; tipografías de Google Fonts con `display=swap`.
- **Sin backend:** el contacto usa `mailto:`, así que no necesita servidor.
