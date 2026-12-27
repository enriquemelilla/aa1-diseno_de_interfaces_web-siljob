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
- **Gulp (pendiente de configurar):** automatización de la compilación de SASS y la preparación de `dist/`.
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

### Fase 3. Creación de los wireframes en Figma

Una vez terminada la guía de estilo, he pasado a preparar los prototipos de las dos páginas solicitadas.

Para ello he utilizado Figma, siguiendo lo explicado en la unidad de prototipado y wireframing.

He creado un archivo llamado **SILJOQ - Prototipos**, donde he organizado los elementos de la homepage y del listado de productos. He utilizado una biblioteca de componentes tipo Sketchy Wireframes para preparar la estructura de las páginas.

En esta fase no he aplicado todavía los colores corporativos, ya que el objetivo era comprobar la distribución y posición de los elementos.

**Homepage**

He colocado la cabecera, el logotipo, el buscador, el menú, el slider de novedades y el pie de página con el formulario de newsletter.

**Listado de productos**

He mantenido la cabecera y el pie de página, añadiendo una zona de filtros y las tarjetas de productos con imagen, nombre y botón de añadir al carrito.

**Evidencias:**

- [Wireframe de la homepage](DOCUMENTACION/capturas/wireframe_homepage.png)
- [Wireframe del listado de productos](DOCUMENTACION/capturas/wireframe_productos.png)


**Resultado:** he terminado los wireframes de las dos páginas y los he utilizado como base para continuar con el diseño visual.

---

### Fase 4. Aplicación de la guía de estilo en Figma

Después de preparar los wireframes, he creado un segundo archivo de Figma llamado **SILJOQ - Diseño**.

He mantenido la distribución de los elementos y he aplicado las decisiones que había establecido anteriormente en la guía de estilo.

Para esta fase he utilizado los siguientes criterios:

- **Logotipo:** versión original facilitada en el enunciado.
- **Cian:** `#41CFFA`, para detalles y elementos destacados.
- **Amarillo:** `#FFCE38`, para botones y promociones.
- **Oscuro:** `#151C25`, para cabecera, pie y textos.
- **Blanco:** `#FFFFFF`, para fondos y tarjetas.
- **Gris claro:** `#F6F8FA`, para filtros y fondos secundarios.
- **Playfair Display:** títulos principales y de sección.
- **Montserrat:** menú, textos, botones y formularios.
- **Lucide:** iconos lineales para navegación y acciones.

He intentado mantener los mismos criterios en ambas páginas para que el resultado tenga una apariencia uniforme.

**Evidencias:**

- [Diseño de la homepage](DOCUMENTACION/capturas/diseno_homepage.png)
- [Diseño del listado de productos](DOCUMENTACION/capturas/diseno_productos.png)
- [Archivos del proyecto en Figma](DOCUMENTACION/capturas/proyecto%20figma.png)


**Resultado:** diseños de las dos páginas preparados para utilizarlos como referencia durante la maquetación.

---

### Fase 5. Implementación de la estructura HTML5

#### 5.1. Estructura HTML de la homepage

He comenzado la maquetación preparando el archivo `source/index.html`.

Primero he creado la estructura HTML5, separando las partes principales de la página mediante las etiquetas `header`, `nav`, `main`, `section` y `footer`.

He incluido la cabecera con el logotipo, el buscador y el menú de navegación. Después he preparado la zona de novedades, los productos destacados y el pie de página con el formulario de suscripción.

También he empezado a utilizar la nomenclatura BEM para las clases CSS, de manera que después pueda organizar los estilos SASS con más facilidad.

Por ahora he trabajado la estructura de la página. Los colores, las fuentes y la distribución definitiva se aplicarán al preparar los estilos en la siguiente fase.

**Archivos utilizados:** `source/index.html` y `source/images/logo-siljoq.png`.

#### 5.2. Estructura HTML del listado de productos

Después de preparar la homepage, he creado el archivo `source/productos.html` para desarrollar la segunda página solicitada en el ejercicio.

He aprovechado la misma estructura de cabecera, buscador, menú y footer, con la intención de mantener un diseño uniforme entre las dos páginas.

La parte principal del catálogo está dividida en dos zonas: una para los filtros de categorías y precios y otra para mostrar las tarjetas de productos.

He incluido seis productos de ejemplo. Cada tarjeta tiene un espacio para la imagen, un nombre, un precio y un botón para añadir al carrito.

También he seguido utilizando la nomenclatura BEM para identificar los bloques y sus elementos, por ejemplo `catalog__grid`, `filters__option` y `product-card__title`.

La estructura está preparada para aplicar posteriormente los estilos SASS y reproducir el diseño realizado en Figma.

**Archivo realizado:** `source/productos.html`.

**Estado:** estructura HTML de las dos páginas preparada. Pendiente aplicar los estilos y realizar las comprobaciones visuales finales.

### Fase 6. Maquetación con SASS y metodología BEM

Una vez terminada la estructura HTML de las dos páginas, he comenzado a aplicar los estilos utilizando SASS.

He seguido la organización de ficheros que se explica en la Unidad 3, Tema 3, separando los estilos por bloques para facilitar su mantenimiento.

**Organización de los archivos**

He dividido los archivos SCSS en las siguientes carpetas:

- `base/`: variables, mixins y estilos generales.
- `components/`: botones, formularios, navegación y tarjetas de productos.
- `layout/`: cabecera, footer, cuadrículas y adaptación a distintos tamaños de pantalla.
- `pages/`: estilos específicos de la homepage y del catálogo.

El archivo `main.scss` reúne los módulos mediante `@use`.

**Aplicación de la guía de estilo**

He utilizado los colores establecidos anteriormente: cian `#41CFFA`, amarillo `#FFCE38`, oscuro `#151C25`, blanco `#FFFFFF` y gris claro `#F6F8FA`.

También he incorporado las tipografías de Google Fonts: Playfair Display para los títulos y Montserrat para los textos y botones.

**Metodología BEM**

Para organizar las clases CSS he seguido la nomenclatura BEM, diferenciando bloques, elementos y modificadores.

Algunos ejemplos utilizados son:

- `.header` y `.header__logo`
- `.nav` y `.nav__link--active`
- `.product-card` y `.product-card__title`
- `.button` y `.button--primary`
- `.catalog` y `.catalog__grid`

De esta forma puedo reutilizar estilos en las dos páginas sin escribir el mismo código varias veces.

**Compilación de SASS**

He utilizado Sass desde la terminal de Visual Studio Code para generar el archivo CSS final:

`npx sass source/styles/main.scss dist/style.css`

He mantenido los archivos originales en `source/` y los archivos preparados para visualizar la web en `dist/`, siguiendo la estructura del tema.

**Comprobaciones realizadas**

Después de compilar los estilos he abierto la homepage en el navegador.

Al principio la página aparecía sin formato porque la ruta del CSS no coincidía con la ubicación del archivo generado. He corregido la referencia a `style.css` y comprobado que los estilos se aplican correctamente.

**Resultado:** maquetación con SASS compilada y visualización de la homepage comprobada.

**Pendiente:** configurar Gulp para automatizar la compilación, la copia de archivos y la vigilancia de cambios.

### Fase 7. Incorporación de imágenes y recursos gráficos

Después de completar la maquetación con SASS, he comenzado a incorporar las imágenes y los iconos para acercar la página al diseño realizado en Figma.

He organizado los recursos gráficos dentro de `source/images/`, con una subcarpeta `icons/` para los iconos de la cabecera. Los recursos se copian también a `dist/images/` para visualizar la página.

He sustituido los enlaces de texto de la cabecera por los iconos `cuenta.png` y `carrto.png`, ajustando su tamaño y alineación mediante el archivo `_header.scss`.

También he incorporado la imagen del primer producto en el carrusel de novedades de la homepage. Para ello, he modificado el HTML y los estilos de `_home.scss`, eliminando el texto provisional que aparecía en el espacio reservado para la imagen.

He mantenido la estructura original del proyecto: los archivos fuente permanecen en `source/` y las versiones preparadas para visualizar la web se encuentran en `dist/`.

Finalmente he vuelto a compilar SASS y he actualizado los archivos de distribución para comprobar el resultado en el navegador.

**Comprobaciones realizadas:** visualización de los iconos de cuenta y carrito, imagen del producto destacado y aplicación de los estilos.

**Pendiente de esta fase:** revisar las demás imágenes del catálogo y comprobar que coincidan con el diseño de Figma.

**Siguiente paso:** configurar Gulp para automatizar la compilación y copia de archivos.

### Fase 8. Automatización de tareas con Gulp

Después de preparar la maquetación y los recursos gráficos, he configurado Gulp para automatizar las tareas del proyecto, siguiendo la organización que aparece en la Unidad 3, Tema 3.

He utilizado el archivo `gulpfile.js`, situado en la raíz del repositorio, para definir las tareas necesarias.

**Tareas configuradas**

- `estilos`: compila los archivos SASS y genera `dist/style.css`.
- `html`: copia las dos páginas HTML a `dist/`.
- `imagenes`: copia las imágenes y los iconos, conservando sus carpetas.
- `javascript`: procesa el archivo JavaScript y genera `dist/main-min.js`.
- `build`: ejecuta todas las tareas anteriores.
- `watch`: detecta cambios en los archivos originales y ejecuta la tarea correspondiente.

Para preparar la web completa he utilizado:

`npx gulp build`

También he configurado el modo de vigilancia:

`npx gulp watch`

Con esta organización puedo seguir trabajando sobre los archivos de `source/` y generar automáticamente la versión preparada para visualizar en `dist/`, sin tener que copiar cada archivo manualmente.

**Resultado:** automatización del proyecto mediante Gulp.

**Siguiente paso:** comprobar el resultado visual de ambas páginas, revisar las rutas de imágenes y preparar la entrega.
## Estado del proyecto

- [x] Fase 1. Creación del repositorio y estructura de carpetas.
- [x] Fase 2. Guía de estilo SILJOQ.
- [x] Fase 3. Wireframes en Figma.
- [x] Fase 4. Diseño visual en Figma.
- [x] Fase 5. Implementación HTML5.
- [x] Fase 6. Estilos SASS y metodología BEM.
- [X] Fase 7. Imágenes y recursos gráficos (iconos de cabecera y primera imagen del carrusel incorporados; pendiente revisar el resto).
- [X] Fase 8. Automatización con Gulp.
- [X] Fase 9. Comprobaciones finales y entrega.

## Repositorio GitHub

El código fuente, los diseños y la documentación del proyecto están disponibles en GitHub.

**[Acceder al repositorio SILJOQ](https://github.com/enriquemelilla/aa1-diseno_de_interfaces_web-siljob)**




