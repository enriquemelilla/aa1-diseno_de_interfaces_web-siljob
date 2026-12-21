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

### Fase 2. Elaboración de la guía de estilo

Una vez preparada la estructura del proyecto, he comenzado con el primer entregable: la guía de estilo de SILJOQ.

Para realizarla he seguido el enunciado del profesor y los contenidos de la Unidad 1, Tema 2, sobre guías de estilo.

El documento incluye cuatro apartados: logotipo, gama de colores, tipografía e iconos. En cada uno he explicado las decisiones que he tomado.

**Logotipo**

He utilizado el logotipo original facilitado en el ejercicio, manteniendo sus colores cian y amarillo y su fondo oscuro.

He preparado ejemplos sobre fondos blancos, oscuros, cian y amarillos para comprobar cómo se visualiza en diferentes situaciones.

He establecido unas normas básicas: no deformarlo, cambiar sus colores ni modificar sus proporciones.

**Gama de colores**

Para preparar la paleta he utilizado Coolors, partiendo de los dos colores obligatorios del enunciado:

- Cian: `#41CFFA`
- Amarillo: `#FFCE38`

He añadido tres colores auxiliares para completar el diseño:

- Oscuro: `#151C25`
- Blanco: `#FFFFFF`
- Gris claro: `#F6F8FA`

He decidido reservar el amarillo para los botones y las llamadas a la acción, utilizar el cian en enlaces y detalles visuales, y emplear los colores neutros para los fondos y los textos.

**Tipografía**

He utilizado Google Fonts para comparar las fuentes y ver cómo se muestran las letras, los números y los caracteres especiales.

Finalmente he seleccionado dos familias:

- **Playfair Display:** títulos principales y títulos de sección.
- **Montserrat:** textos generales, menús, botones y formularios.

He seleccionado distintos tamaños para establecer una jerarquía entre los títulos y el contenido. Para los títulos H1 y H2 he utilizado pesos de 400, según las pruebas realizadas.

**Iconos**

He utilizado Lucide Icons para seleccionar los iconos que necesitará la tienda.

Entre ellos se encuentran búsqueda, carrito, usuario, menú, filtros, correo, favoritos y flechas de navegación.

He elegido iconos lineales para mantener un estilo uniforme y evitar recargar la interfaz.

**Documento generado**

La guía incluye explicaciones, ejemplos visuales y capturas de las herramientas utilizadas.

He guardado el documento final en la carpeta `DOCUMENTACION`, para incluirlo en los entregables del proyecto.

**Resultado de la fase:** guía de estilo terminada y preparada para utilizarla como referencia en los prototipos, el diseño y la maquetación.

---

### Fase 3. Prototipos en Figma

**Estado: pendiente.**

El siguiente paso será crear los wireframes de la homepage y del listado de productos, utilizando Figma y una biblioteca de componentes como Sketchy Wireframes.

Primero prepararé la estructura de las páginas sin aplicar todavía los estilos definitivos. Una vez terminados los wireframes, podré utilizarlos como base para el diseño visual.



## 4. Estado de las fases

- [x] Fase 1. Crear el repositorio y la estructura de carpetas.
- [x] Fase 2. Preparar la identidad visual y la guía de estilo.
- [ ] Fase 3. Crear los wireframes en Figma.
- [ ] Fase 4. Preparar los diseños definitivos.
- [ ] Fase 5. Desarrollar las páginas HTML.
- [ ] Fase 6. Organizar los estilos SASS y configurar Gulp.
- [ ] Fase 7. Comprobar la maqueta y preparar la entrega.



## 5. Estado del proyecto

**Fase actual:** 2 terminada.

**Siguiente fase:** prototipos en Figma.
