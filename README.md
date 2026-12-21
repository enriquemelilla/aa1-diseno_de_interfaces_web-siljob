# SILJOQ — Diseño de Interfaces Web

## 1. Descripción del proyecto

Este proyecto corresponde al trabajo de la primera evaluación de la asignatura Diseño de Interfaces Web de 2.º DAW.

El objetivo es diseñar y maquetar una tienda online para la marca **SILJOQ**, utilizando el logotipo y los colores facilitados en el enunciado.

El trabajo se divide en cuatro partes:

1. **Guía de estilo:** definir cómo utilizar el logotipo, los colores, las fuentes y los iconos.
2. **Prototipos:** realizar los wireframes de la página principal y del listado de productos en Figma.
3. **Diseño:** aplicar la guía de estilo a los prototipos anteriores.
4. **Maquetación:** desarrollar las dos páginas utilizando HTML5, SASS y la metodología BEM.

No es necesario programar el funcionamiento del carrito, buscador o filtros, ya que el ejercicio se centra en el diseño y la maquetación.

## 2. Herramientas utilizadas

- **Visual Studio Code:** editor para trabajar con los archivos del proyecto.
- **Git y GitHub:** control de versiones y copia del proyecto.
- **Node.js y npm:** gestión de dependencias y herramientas de desarrollo.
- **SASS/SCSS:** organización y creación de estilos.
- **Gulp:** automatización de tareas, como la compilación de SASS a CSS.
- **Figma:** creación de wireframes y diseños.
- **Navegador web:** comprobación de las páginas.

## 3. Desarrollo del proyecto

### Fase 1. Creación del repositorio y estructura de archivos

Primero he creado un repositorio en GitHub y lo he clonado en mi ordenador para trabajar desde Visual Studio Code.

He decidido utilizar Git desde el principio para guardar los cambios por fases y poder recuperar versiones anteriores si fuera necesario.

Después he preparado la estructura de carpetas siguiendo el ejemplo de la Unidad 3, Tema 3, sobre organización de proyectos SASS y automatizadores.

La estructura inicial es:

```text
siljoq/
│
├── DOCUMENTACION/
├── FIGMA_IMPORTAR/
│
├── source/
│   ├── images/
│   ├── js/
│   │   └── slider.js
│   │
│   ├── styles/
│   │   ├── base/
│   │   │   ├── _variables.scss
│   │   │   ├── _mixins.scss
│   │   │   └── _reset.scss
│   │   │
│   │   ├── components/
│   │   │   ├── _buttons.scss
│   │   │   ├── _forms.scss
│   │   │   ├── _nav.scss
│   │   │   └── _products.scss
│   │   │
│   │   ├── layout/
│   │   │   ├── _header.scss
│   │   │   ├── _footer.scss
│   │   │   ├── _grid.scss
│   │   │   └── _responsive.scss
│   │   │
│   │   ├── pages/
│   │   │   ├── _home.scss
│   │   │   └── _catalog.scss
│   │   │
│   │   └── main.scss
│   │
│   ├── index.html
│   └── productos.html
│
├── dist/
├── gulpfile.js
├── package.json
├── .gitignore
└── README.md
```

**Organización de las carpetas:**

- `DOCUMENTACION`: documentos relacionados con la entrega.
- `FIGMA_IMPORTAR`: recursos que utilizaremos para preparar los diseños en Figma.
- `source`: archivos originales del proyecto.
- `source/styles/base`: variables, mixins y estilos generales.
- `source/styles/components`: elementos que se repiten, como botones, formularios y tarjetas de productos.
- `source/styles/layout`: cabecera, pie de página y distribución de los elementos.
- `source/styles/pages`: estilos específicos de cada página.
- `dist`: archivos finales que se generarán para visualizar la web.
- `gulpfile.js`: tareas automáticas para preparar los archivos finales.

He organizado los archivos SASS en varias carpetas porque así no tengo que escribir todos los estilos en un único archivo. Esto facilita encontrar cada parte y hacer modificaciones sin afectar al resto.

También he creado el archivo `.gitignore` para evitar subir a GitHub las dependencias de Node.js y otros archivos temporales.

**Resultado de la fase:** estructura inicial preparada y subida al repositorio de GitHub.

**Commit:**

`Fase 1: estructura inicial del proyecto SILJOQ`

---

## 4. Fases pendientes

- [x] Fase 1. Crear el repositorio y la estructura de carpetas.
- [ ] Fase 2. Preparar la identidad visual y la guía de estilo.
- [ ] Fase 3. Crear los wireframes en Figma.
- [ ] Fase 4. Preparar los diseños definitivos.
- [ ] Fase 5. Desarrollar las páginas HTML.
- [ ] Fase 6. Organizar los estilos SASS y configurar Gulp.
- [ ] Fase 7. Comprobar la maqueta y preparar la entrega.

---

## 5. Estado del proyecto

**Fase actual:** estructura inicial terminada.

**Siguiente paso:** preparar los recursos de la marca SILJOQ y completar la guía de estilo antes de comenzar los diseños.

