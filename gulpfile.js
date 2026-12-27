
/*
 * SILJOQ - Automatización con Gulp
 * Diseño de Interfaces Web - 2.º DAW
 */

const { src, dest, watch, series, parallel } = require("gulp");

const sass = require("gulp-sass")(require("sass"));
const terser = require("gulp-terser");
const rename = require("gulp-rename");

// 1. Compilar los estilos SCSS

function estilos() {
  return src("source/styles/main.scss")
    .pipe(sass({
      style: "expanded"
    }).on("error", sass.logError))
    .pipe(rename("style.css"))
    .pipe(dest("dist/"));
}


// 2. Copiar las páginas HTML
function html() {
  return src("source/*.html")
    .pipe(dest("dist/"));
}

// 3. Copiar las imágenes y los iconos
function imagenes() {
  return src("source/images/**/*", {
    encoding: false
  })
    .pipe(dest("dist/images/"));
}

// 4. Procesar JavaScript
function javascript() {
  return src("source/js/slider.js", {
    allowEmpty: true
  })
    .pipe(terser())
    .pipe(rename("main-min.js"))
    .pipe(dest("dist/"));
}

// 5. Vigilar los cambios durante el desarrollo
function vigilar() {
  watch("source/styles/**/*.scss", estilos);
  watch("source/*.html", html);
  watch("source/images/**/*", imagenes);
  watch("source/js/*.js", javascript);
}

// 6. Preparar toda la web
const construir = parallel(
  estilos,
  html,
  imagenes,
  javascript
);

// Tareas disponibles
exports.estilos = estilos;
exports.html = html;
exports.imagenes = imagenes;
exports.javascript = javascript;
exports.build = construir;
exports.watch = series(construir, vigilar);
exports.default = construir;
