# 🎄 Un regalo para ti — Navidad 2026

Una página de Navidad hecha con HTML semántico, CSS puro (mobile first) y JavaScript.

## Cómo verla

1. Descomprime la carpeta.
2. Abre `index.html` con tu navegador o usando la extensión **Live Server** de VS Code.
3. Desplázate hasta el regalo y toca el moño. ¡Sorpresa!

No requiere instalaciones, cuenta, ni librerías externas. Funciona sin conexión a internet.

## ¿Qué puedo modificar?

- **Carta inicial:** en `index.html`, busca `class="intro__letter"`.
- **Título de portada:** en `index.html`, busca `<h1`.
- **Mensaje después de abrir:** en `index.html`, busca `id="reveal"`.
- **Colores:** en `styles.css`, edita las variables de `:root`.
- **Velocidad de apertura:** en `script.js`, cambia el valor `700` de `animationTime` (milisegundos).
- **Imagen de la sorpresa:** reemplaza `assets/tarjeta-regalo.webp` manteniendo el mismo nombre, o cambia el atributo `src` de la etiqueta `<img>`.

## Cómo se adapta a cada dispositivo

- **Celular**: estilos iniciales (sin `@media`).
- **Tableta**: `@media (min-width: 600px)`.
- **PC**: `@media (min-width: 1024px)`.

La tarjeta usa `width: 100%; height: auto` para conservar proporciones.

## Cómo compartirla desde GitHub Pages

1. Crea un repositorio público en GitHub.
2. Sube `index.html`, `styles.css`, `script.js` y la carpeta `assets` al repositorio (todos al mismo nivel).
3. En GitHub abre **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**; selecciona `main` y `/ (root)`; guarda.
5. Comparte el enlace publicado. 

⚠️ **Privacidad:** la imagen incluye información de entradas, asientos y una fotografía. Si publicas el repositorio o la página, esa imagen podrá ser visible a otras personas con acceso a la página. Si quieres mantener el regalo totalmente privado, muéstralo en tu dispositivo o compártelo directamente como archivos.

## Conceptos de Riwi usados

- HTML: etiquetas semánticas `header`, `main`, `section`, `footer`, `figure`, `button`.
- CSS: variables, `flex`, `grid`, `@media`, gradientes, `transition`, `@keyframes`.
- JS: `querySelector`, `addEventListener`, `classList`, `setTimeout`, creación de elementos y accesibilidad.
