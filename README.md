# Academia — Alta y Gestión de Cursos (MVC)

Aplicación web estática desarrollada con **HTML5**, **CSS3** y **JavaScript (POO y patrón MVC)** para el alta, validación, ocultación y gestión dinámica de cursos en memoria.

🔗 **Demo en vivo:** [https://academia-cursos-mvc.vercel.app/](https://academia-cursos-mvc.vercel.app/)

![Vista previa de Academia — Alta y Gestión de Cursos](media/preview.jpg)

## Características
- Validación de **código de curso** (`AAA000/AA`, 3 letras mayúsculas, 3 dígitos, `/` y 2 dígitos de año), conversión automática a mayúsculas y prevención de duplicados.
- Validación de **nombre de curso** (5 a 100 caracteres con letras, tildes, `ñ`, `ç` y espacios) con capitalización automática de la primera letra.
- Gestión de visibilidad en el listado sin borrar del array principal: ocultar o eliminar cursos individualmente, mostrar/quitar todos o recuperar un curso oculto por código enviándolo al final del listado visible.
- Contadores en tiempo real de cursos visibles y totales, resaltado visual al enfocar inputs (`focus` / `blur`) y diseño responsive con variables CSS y `clamp()`.

## Arquitectura y estructura
- `index.html`: estructura semántica del formulario de alta, controles del listado, contadores y lista dinámica.
- `css/academia.css`: variables CSS (`:root`), estilos del formulario, estados de foco/mensajes y adaptabilidad.
- `js/modelo/modelo.js`: clases `Curso` y `ModeloCursos` con reglas de validación, array en memoria, contadores y operaciones de visibilidad/borrado.
- `js/vista/vista.js`: clase `VistaCursos` encargada de referencias del DOM, foco, renderizado de la lista y mensajes de estado.
- `js/controlador/controlador.js`: clase `ControladorCursos` que coordina eventos de formulario, delegación en la lista y sincronización del estado.
- `media/`: recursos gráficos (imagen de fondo y captura de vista previa).

## Tecnologías
- HTML5
- CSS3
- JavaScript (ES6+, Programación Orientada a Objetos, MVC, DOM, Expresiones Regulares)

## Autor
Alberto Mateu Souto — [GitHub](https://github.com/amateusouto)