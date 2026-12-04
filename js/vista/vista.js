// Definimos la clase VistaCursos encargada de actualizar el DOM y mostrar información al usuario
class VistaCursos {
    // Constructor que obtiene las referencias principales del DOM
    constructor() {
        // Formulario de alta de cursos
        this.formulario = document.getElementById("form-curso");
        // Campo del código del curso
        this.inputCodigo = document.getElementById("input-codigo");
        // Campo del nombre del curso
        this.inputNombre = document.getElementById("input-nombre");
        // Mensajes de validación del formulario
        this.mensajeForm = document.getElementById("mensaje-formulario");
        // Botón para añadir todos los cursos del array al listado
        this.btnMostrarTodos = document.getElementById("btn-mostrar-todos");
        // Botón para quitar/ocultar todos los cursos del listado
        this.btnQuitarTodos = document.getElementById("btn-quitar-todos");
        // Campo para indicar el código del curso oculto a mostrar al final
        this.inputCodigoOculto = document.getElementById("input-codigo-oculto");
        // Botón para añadir al final del listado un curso oculto por su código
        this.btnMostrarOculto = document.getElementById("btn-mostrar-oculto");
        // Elemento que muestra el contador de cursos visibles
        this.contadorVisibles = document.getElementById("contador-visibles");
        // Elemento que muestra el contador total de cursos en el array
        this.contadorTotal = document.getElementById("contador-total");
        // Contenedor donde se renderizan los elementos del listado de cursos
        this.listaCursos = document.getElementById("lista-cursos");
        // Contenedor de mensajes operativos de la zona de listados
        this.mensajeListado = document.getElementById("mensaje-listado");
    }

    // Utilizando eventos, cuando el cursor se sitúe en uno de los campos, este debecambiar el color de fondo para destacarse
    actualizarFocoCampo(campo, enfocado) {
        // Si el campo recibe el foco, cambiamos su color de fondo para destacarlo visualmente
        if (enfocado) {
            // Añadimos la clase CSS para cambiar el color de fondo
            campo.classList.add("campo-enfocado");
        } else {
            // Al perder el foco, quitamos la clase para que desaparezca el color
            campo.classList.remove("campo-enfocado");
        }
    }

    // Convierte a mayúsculas en tiempo real el valor escrito en el campo código
    formatearCodigoMayusculas() {
        // Transformamos el texto del input a mayúsculas
        this.inputCodigo.value = this.inputCodigo.value.toUpperCase();
    }

    // Muestra un mensaje de ayuda o error en la zona del formulario para ayudar al usuario a introducir los datos correctamente
    mostrarMensajeFormulario(texto, tipo = "info") {
        // Actualizamos el texto visible del mensaje
        this.mensajeForm.textContent = texto;
        // Asignamos la clase correspondiente según si el mensaje es de éxito o de error (el informativo es el valor por defecto)
        this.mensajeForm.className = `mensaje mensaje--${tipo}`;
    }

    // Muestra un mensaje informativo o de aviso en la zona del listado
    mostrarMensajeListado(texto, tipo = "info") {
        // Actualizamos el texto del mensaje de listado
        this.mensajeListado.textContent = texto;
        // Asignamos la clase visual correspondiente
        this.mensajeListado.className = `mensaje mensaje--${tipo}`;
    }

    // Limpia los campos del formulario tras registrar un curso correctamente
    limpiarFormulario() {
        // Vaciamos el campo código
        this.inputCodigo.value = "";
        // Vaciamos el campo nombre
        this.inputNombre.value = "";
        // Devolvemos el foco al campo código para facilitar nuevas altas
        this.inputCodigo.focus();
    }

    // Actualiza en el DOM los dos números del contador (visibles / total)
    actualizarContador(visibles, total) {
        // Mostramos el número de cursos visibles actualmente
        this.contadorVisibles.textContent = visibles;
        // Mostramos el número total de cursos almacenados en el array
        this.contadorTotal.textContent = total;
    }

    // Renderiza el listado completo de cursos visibles
    renderizarListado(cursosVisibles) {
        // Vaciamos el contenido previo del contenedor para evitar duplicados
        this.listaCursos.innerHTML = "";

        // Si no hay cursos visibles, mostramos un elemento informativo
        if (cursosVisibles.length === 0) {
            // Creamos un párrafo o elemento de estado vacío
            const vacio = document.createElement("li");
            // Añadimos clase de estilo para el estado vacío
            vacio.className = "curso-vacio";
            // Asignamos texto explicativo
            vacio.textContent = "No hay cursos visibles en el listado en este momento.";
            // Insertamos el elemento en la lista
            this.listaCursos.appendChild(vacio);
            // Finalizamos la ejecución del método
            return;
        }else{
            // Recorremos cada curso visible
            for (const curso of cursosVisibles) {
                // Creamos el elemento de lista (<li>) para el curso
                const item = document.createElement("li");
                // Asignamos clase y le asignamos el codigo "data-codigo" para identificarlo
                item.className = "curso-item";
                item.dataset.codigo = curso.codigo;

                // Creamos un contenedor para los datos textuales del curso
                const info = document.createElement("div");
                // Añadimos clase de estilo a la información del curso
                info.className = "curso-info";

                // Creamos la etiqueta <span> para el código del curso
                const spanCodigo = document.createElement("span");
                // Asignamos clase y contenido del código
                spanCodigo.className = "curso-codigo";
                spanCodigo.textContent = curso.codigo;

                // Creamos la etiqueta <span> para el nombre del curso
                const spanNombre = document.createElement("span");
                // Asignamos clase y contenido del nombre
                spanNombre.className = "curso-nombre";
                spanNombre.textContent = curso.nombre;

                // Añadimos código y nombre al contenedor de información sin que se tenga que recargar la página, para que el usuario pueda ver los cursos añadidos al listado
                info.appendChild(spanCodigo);
                info.appendChild(spanNombre);

                // Creamos contenedor para los botones de acción del curso
                const acciones = document.createElement("div");
                // Añadimos clase de estilo para las acciones
                acciones.className = "curso-acciones";

                // Creamos el botón para ocultar el curso sin eliminarlo del array
                const btnOcultar = document.createElement("button");
                // Definimos el tipo de botón y clase para identificarlo
                btnOcultar.type = "button";
                btnOcultar.className = "btn btn-ocultar";
                btnOcultar.dataset.accion = "ocultar";
                btnOcultar.dataset.codigo = curso.codigo;
                btnOcultar.textContent = "Ocultar";

                // Creamos el botón para eliminar el curso definitivamente del array
                const btnEliminar = document.createElement("button");
                // Definimos el tipo de botón y clase para identificarlo
                btnEliminar.type = "button";
                btnEliminar.className = "btn btn-eliminar";
                btnEliminar.dataset.accion = "eliminar";
                btnEliminar.dataset.codigo = curso.codigo;
                btnEliminar.textContent = "Eliminar";

                // Añadimos ambos botones al contenedor de acciones con el uso de appendChild para que se muestren en el listado sin recargar la página como anteriormente
                acciones.appendChild(btnOcultar);
                acciones.appendChild(btnEliminar);

                // Y añadimos información y acciones al elemento de lista
                item.appendChild(info);
                item.appendChild(acciones);

                // Insertamos el elemento completo al final del listado en el DOM
                this.listaCursos.appendChild(item);
            }
        }
    }
}