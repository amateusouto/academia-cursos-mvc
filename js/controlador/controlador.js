// Definimos la clase ControladorCursos que coordina el modelo, la vista y los eventos
class ControladorCursos {
    // Constructor que recibe las instancias del modelo y de la vista
    constructor(modelo, vista) {
        // Guardamos la referencia al modelo
        this.modelo = modelo;
        // Guardamos la referencia a la vista
        this.vista = vista;
    }

    // Inicializa los listeners de eventos y sincroniza la vista inicial
    inicializar() {
        // Registramos los eventos de foco y desenfoque en los campos del formulario
        this.registrarEventosFormulario();
        // Registramos los eventos de los botones superiores y de la lista
        this.registrarEventosListado();
        // Refrescamos el contador y el listado inicial
        this.refrescarVista();
    }

    // Registra todos los eventos asociados al formulario de alta
    registrarEventosFormulario() {
        // Aqui, llamamos a la funcion de la vista para resaltar el campo código al recibir el foco como pide el enunciado
        this.vista.inputCodigo.addEventListener("focus", () => {
            // Activamos el resaltado visual
            this.vista.actualizarFocoCampo(this.vista.inputCodigo, true);
        });

        // Aqui, lo mismo pero para quitar el resaltado al perder el foco
        this.vista.inputCodigo.addEventListener("blur", () => {
            // Eliminamos el resaltado visual
            this.vista.actualizarFocoCampo(this.vista.inputCodigo, false);
        });

        // A Este input, le añadimos el evento para convertir letras a mayúsculas al escribir como tambien pide el enunciado
        this.vista.inputCodigo.addEventListener("input", () => {
            // Convertimos el texto a mayúsculas(la función ya está definida en la vista)
            this.vista.formatearCodigoMayusculas();
        });

        // Lo mismo que antes pero en el campo nombre para destacar su fondo
        this.vista.inputNombre.addEventListener("focus", () => {
            // Activamos el resaltado visual
            this.vista.actualizarFocoCampo(this.vista.inputNombre, true);
        });

        // Y lo mismo usando blur en el campo nombre para quitar el color de fondo
        this.vista.inputNombre.addEventListener("blur", () => {
            // Eliminamos el resaltado visual
            this.vista.actualizarFocoCampo(this.vista.inputNombre, false);
        });

        // Evento submit del formulario para validar y añadir un curso al array
        this.vista.formulario.addEventListener("submit", (evento) => {
            // Evitamos que el navegador recargue la página al enviar el formulario
            evento.preventDefault();
            // Procesamos el alta del curso con los valores introducidos
            this.manejarAltaCurso();
        });
    }

    // Función auxiliar para comprobar si no hay cursos registrados y mostrarlo en un mensaje informativo
    comprobarSinCursosRegistrados() {
        // Llamamos al método del modelo que devuelve true si el array de cursos está vacío
        if (this.modelo.estaVacio()) {
            this.vista.mostrarMensajeListado(
                "Actualmente no hay ningún curso registrado.",
                "info"
            );
            return true;
        }
        return false;
    }

    // Registra los eventos de control general del listado y delegación en los ítems
    registrarEventosListado() {
        // Botón 1: añadir todos los cursos del array al listado
        this.vista.btnMostrarTodos.addEventListener("click", () => {
            // Aqui usamos la función auxiliar para comprobar si hay cursos registrados antes de mostrar todos, lo repetirmeos para los 3 botones de la zona de listado
            if (this.comprobarSinCursosRegistrados()) {
                return;
            }
            // Marcamos todos los cursos como visibles en el modelo
            this.modelo.mostrarTodos();
            // Actualizamos la interfaz
            this.refrescarVista();
            // Informamos al usuario
            this.vista.mostrarMensajeListado("Se han mostrado todos los cursos almacenados en el array.", "exito");
        });

        // Botón 2: quitar/ocultar todos los cursos del listado mostrado
        this.vista.btnQuitarTodos.addEventListener("click", () => {
            if (this.comprobarSinCursosRegistrados()) {
                return;
            }
            // Ocultamos todos los cursos sin eliminarlos del array
            this.modelo.ocultarTodos();
            // Actualizamos la interfaz
            this.refrescarVista();
            // Informamos al usuario
            this.vista.mostrarMensajeListado("Se han quitado todos los cursos del listado (permanecen en el array).", "info");
        });

        // Convertimos a mayúsculas el código introducido para recuperar un curso oculto
        this.vista.inputCodigoOculto.addEventListener("input", () => {
            // Forzamos mayúsculas en el campo de búsqueda por código
            this.vista.inputCodigoOculto.value = this.vista.inputCodigoOculto.value.toUpperCase();
        });

        // Resaltado visual al enfocar y desenfocar el campo de código de curso oculto
        this.vista.inputCodigoOculto.addEventListener("focus", () => {
            // Activamos resaltado
            this.vista.actualizarFocoCampo(this.vista.inputCodigoOculto, true);
        });
        this.vista.inputCodigoOculto.addEventListener("blur", () => {
            // Quitamos resaltado
            this.vista.actualizarFocoCampo(this.vista.inputCodigoOculto, false);
        });

        // Botón 3: añadir al final del listado un curso oculto del array a partir de su código
        this.vista.btnMostrarOculto.addEventListener("click", () => {
            if (this.comprobarSinCursosRegistrados()) {
                return;
            }
            // Obtenemos el código escrito por el usuario
            const codigoIngresado = this.vista.inputCodigoOculto.value;
            // Comprobamos que se haya introducido algún valor
            if (!codigoIngresado.trim()) {
                // Mostramos aviso si el campo está vacío
                this.vista.mostrarMensajeListado("Introduce el código de un curso oculto (ej. DAW001/25) para añadirlo al final.", "error");
                // Enfocados el input para facilitar la corrección
                this.vista.inputCodigoOculto.focus();
                // Salimos del manejador
                return;
            }
            // Intentamos mostrar el curso oculto correspondiente a ese código
            const resultado = this.modelo.mostrarCursoOcultoPorCodigo(codigoIngresado);
            // Evaluamos el resultado de la operación en el modelo
            if (!resultado.ok) {
                // Mostramos el motivo del error si no se pudo añadir
                this.vista.mostrarMensajeListado(resultado.motivo, "error");
                // Finalizamos la acción
                return;
            }
            // Limpiamos el campo de código oculto tras recuperarlo
            this.vista.inputCodigoOculto.value = "";
            // Actualizamos contadores y listado (al estar oculto = false, queda al final de los visibles)
            this.refrescarVista();
            // Confirmamos al usuario que el curso se añadió al final del listado
            this.vista.mostrarMensajeListado(`Curso ${resultado.curso.codigo} añadido al final del listado.`, "exito");
        });

        // Delegación de eventos en la lista para gestionar los botones "Ocultar" y "Eliminar" de cada curso
        this.vista.listaCursos.addEventListener("click", (evento) => {
            // Buscamos el botón más cercano al elemento clicado que tenga atributo data-accion
            const boton = evento.target.closest("button[data-accion]");
            // Si el clic no se produjo sobre un botón de acción, no hacemos nada
            if (!boton) {
                // Salimos del manejador
                return;
            }

            // Extraemos la acción ("ocultar" o "eliminar") y el código del curso
            const accion = boton.dataset.accion;
            const codigo = boton.dataset.codigo;

            // Si la acción es ocultar, ocultamos el nodo sin borrarlo del array
            if (accion === "ocultar") {
                // Actualizamos el estado del curso en el modelo
                this.modelo.ocultarCursoPorCodigo(codigo);
                // Refrescamos la vista y los contadores
                this.refrescarVista();
                // Mostramos mensaje aclaratorio
                this.vista.mostrarMensajeListado(`Curso ${codigo} ocultado del listado (sigue guardado en el array).`, "info");
            } else if (accion === "eliminar") {
                // Si la acción es eliminar, borramos el curso definitivamente del array
                this.modelo.eliminarCursoDelArray(codigo);
                // Refrescamos la vista y los contadores
                this.refrescarVista();
                // Mostramos mensaje de confirmación de borrado
                this.vista.mostrarMensajeListado(`Curso ${codigo} eliminado del array y del listado.`, "exito");
            }
        });
    }

    // Valida los campos del formulario y registra el curso en el modelo
    manejarAltaCurso() {
        // Validamos el código utilizando la función descrita en el modelo, que devuelve un objeto con la propiedad "valido" y el valor formateado
        const validacionCodigo = this.modelo.validarCodigo(this.vista.inputCodigo.value);
        // Si el código no cumple el formato, informamos al usuario
        if (!validacionCodigo.valido) {
            // Mostramos mensaje de error con el formato esperado
            this.vista.mostrarMensajeFormulario(
                "Código no válido. Debe tener 3 letras, 3 números, '/' y 2 números de año (ejemplo: MAT001/26).",
                "error"
            );
            // Enfocados el campo código para corregirlo
            this.vista.inputCodigo.focus();
            // Detenemos el alta
            return;
        }

        // Validamos el nombre con la expresión regular del modelo
        const validacionNombre = this.modelo.validarNombre(this.vista.inputNombre.value);
        // Si el nombre no cumple las reglas, informamos al usuario
        if (!validacionNombre.valido) {
            // Mostramos mensaje de error indicando longitud y caracteres permitidos
            this.vista.mostrarMensajeFormulario(
                "Nombre no válido. Solo se permiten letras y espacios, con una longitud de entre 5 y 100 caracteres.",
                "error"
            );
            // Enfocados el campo nombre para corregirlo
            this.vista.inputNombre.focus();
            // Detenemos el alta
            return;
        }

        // Intentamos agregar el curso validado y formateado al array del modelo
        const alta = this.modelo.agregarCurso(validacionCodigo.valor, validacionNombre.valor);
        // Comprobamos si hubo algún problema al añadirlo (por ejemplo, código duplicado)
        if (!alta.ok) {
            // Mostramos el error en el formulario
            this.vista.mostrarMensajeFormulario(alta.motivo, "error");
            // Detenemos el alta
            return;
        }

        // Limpiamos los inputs del formulario tras un alta correcta
        this.vista.limpiarFormulario();
        // Mostramos confirmación del alta con el nombre ya capitalizado
        this.vista.mostrarMensajeFormulario(
            `Curso "${alta.curso.nombre}" (${alta.curso.codigo}) añadido correctamente al array.`,
            "exito"
        );
        // Refrescamos listado y contadores en la vista
        this.refrescarVista();
    }

    // Sincroniza el listado visible y los contadores de la vista con el estado actual del modelo
    refrescarVista() {
        // Obtenemos los cursos visibles del modelo
        const cursosVisibles = this.modelo.obtenerCursosVisibles();
        // Obtenemos los valores de los contadores
        const { visibles, total } = this.modelo.obtenerContadores();
        // Renderizamos la lista en el DOM
        this.vista.renderizarListado(cursosVisibles);
        // Actualizamos los dos contadores numéricos
        this.vista.actualizarContador(visibles, total);
    }
}

// Esperamos a que el DOM esté completamente cargado antes de instanciar MVC
document.addEventListener("DOMContentLoaded", () => {
    // Creamos la instancia del modelo
    const modelo = new ModeloCursos();
    // Creamos la instancia de la vista
    const vista = new VistaCursos();
    // Creamos e inicializamos el controlador conectando modelo y vista
    const controlador = new ControladorCursos(modelo, vista);
    controlador.inicializar();
});