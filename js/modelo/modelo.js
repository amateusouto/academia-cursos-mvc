// Definimos la clase Curso para representar cada elemento del array con su estado de visibilidad
class Curso {
    // Constructor que inicializa código, nombre y si está oculto en la vista
    constructor(codigo, nombre, oculto = false) {
        // Asignamos el código del curso (ej. DAW001/25)
        this.codigo = codigo;
        // Asignamos el nombre del curso
        this.nombre = nombre;
        // Indicamos si el curso está oculto (true) o visible (false) en el listado
        this.oculto = oculto;
    }
}

// Definimos la clase ModeloCursos que gestiona el array y las reglas de validación que nos ponen en el enunciado
class ModeloCursos {
    // Constructor que inicializa el array principal de cursos
    constructor() {
        // Array único donde se almacenan todos los objetos Curso
        this.cursos = [];
        // Expresión para el código del curso: 3 letras mayúsculas, 3 dígitos, barra '/' y 2 dígitos de año
        this.regexCodigo = /^[A-Z]{3}\d{3}\/\d{2}$/;
        // Expresión regular para el nombre del curso: letras (incluidas tildes, ñ y ç) y espacios, entre 5 y 100 caracteres
        this.regexNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñÇç ]{5,100}$/;
    }
    // Método que devuelve true si el array de cursos está vacío, false si tiene al menos un curso
    estaVacio() {
        return this.cursos.length === 0;
    }
    
    // Normaliza y valida el código del curso mediante expresión regular
    validarCodigo(codigoRaw) {
        // Eliminamos espacios en blanco extremos y convertimos a mayúsculas
        const codigoLimpio = codigoRaw.trim().toUpperCase();
        // Comprobamos si cumple el formato exacto y devolvemos el resultado
        return {
            valido: this.regexCodigo.test(codigoLimpio),
            valor: codigoLimpio
        };
    }

    // Normaliza y valida el nombre del curso poniendo en mayúscula la primera letra
    validarNombre(nombreRaw) {
        // Eliminamos espacios sobrantes al inicio y al final
        const nombreLimpio = nombreRaw.trim();
        // Comprobamos longitud y caracteres permitidos con la expresión regular
        if (!this.regexNombre.test(nombreLimpio)) {
            // Devolvemos inválido si no cumple el patrón
            return { valido: false, valor: nombreLimpio };
        }
        // Ponemos la primera letra en mayúscula manteniendo el resto del texto
        const nombreFormateado = nombreLimpio.charAt(0).toUpperCase() + nombreLimpio.slice(1);
        // Devolvemos el resultado válido y formateado
        return { valido: true, valor: nombreFormateado };
    }

    // Añade un nuevo curso al array si el código no está duplicado
    agregarCurso(codigo, nombre) {
        // Buscamos si ya existe un curso con el mismo código en el array
        const existe = this.cursos.some((curso) => curso.codigo === codigo);
        // Si ya existe, impedimos el alta duplicada
        if (existe) {
            // Devolvemos un objeto indicando el error
            return { ok: false, motivo: "Ya existe un curso registrado con ese código." };
        }
        // Creamos la nueva instancia de Curso visible por defecto (oculto = false)
        const nuevoCurso = new Curso(codigo, nombre, false);
        // Insertamos el curso al final del array
        this.cursos.push(nuevoCurso);
        // Devolvemos éxito
        return { ok: true, curso: nuevoCurso };
    }

    // Marca todos los cursos del array como visibles (oculto = false)
    mostrarTodos() {
        // Recorremos cada curso del array y actualizamos su propiedad oculto
        for (const curso of this.cursos) {
            // Establecemos oculto en false para que aparezca en el listado
            curso.oculto = false;
        }
    }

    // Marca todos los cursos del array como ocultos sin borrarlos del array
    ocultarTodos() {
        // Recorremos cada curso del array
        for (const curso of this.cursos) {
            // Marcamos el curso como oculto
            curso.oculto = true;
        }
    }

    // Oculta un curso concreto por su código sin eliminarlo del array
    ocultarCursoPorCodigo(codigo) {
        // Buscamos el curso coincidente en el array
        const curso = this.cursos.find((item) => item.codigo === codigo);
        // Si se encuentra el curso, cambiamos su estado a oculto
        if (curso) {
            // Marcamos como oculto
            curso.oculto = true;
            // Confirmamos la operación
            return true;
        }
        // Devolvemos false si no se encontró el código
        return false;
    }

    // Muestra un curso que estaba oculto buscándolo por su código
    mostrarCursoOcultoPorCodigo(codigo) {
        //sacamos el codigo formateado para evitar problemas de mayusculas y espacios
        const codigoBuscado = codigo.trim().toUpperCase();
        const indice = this.cursos.findIndex((item) => item.codigo === codigoBuscado);

        // Aqui hacemos una comprobacion para ver si el curso existe, usamos el -1 para saber si no existe, ya que findIndex devuelve -1 si no se encuentra en el elemento
        if (indice === -1) {
            return { ok: false, motivo: "No existe ningún curso con ese código en el array." };
        }

        const curso = this.cursos[indice];
        
        // Aqui hacemos otra comprobacion para ver si el curso ya esta visible, si es asi devolvemos un mensaje de error
        if (!curso.oculto) {
            return { ok: false, motivo: "El curso indicado ya está visible en el listado." };
        }

        // POr ultimo, marcamos el "codigo" como visible y lo movemos al final del array
        curso.oculto = false;
        this.cursos.splice(indice, 1);
        this.cursos.push(curso);

        return { ok: true, curso };
    }

    // Elimina definitivamente un curso del array por su código
    eliminarCursoDelArray(codigo) {
        // Obtenemos el índice del curso dentro del array
        const indice = this.cursos.findIndex((item) => item.codigo === codigo);
        // Si el índice es válido (distinto de -1), lo eliminamos
        if (indice !== -1) {
            // Eliminamos un único elemento en la posición encontrada
            this.cursos.splice(indice, 1);
            // Devolvemos true indicando borrado correcto
            return true;
        }
        // Devolvemos false si no existía el elemento
        return false;
    }

    // Devuelve los cursos que deben mostrarse en pantalla (oculto === false)
    obtenerCursosVisibles() {
        // Filtramos el array devolviendo solo los cursos no ocultos
        return this.cursos.filter((curso) => !curso.oculto);
    }

    // Esta es la funcion que nos indica datos necesarios para actualizar el contador
    obtenerContadores() {
        // Calculamos cuántos cursos están visibles
        const visibles = this.obtenerCursosVisibles().length;
        // Calculamos el total de cursos almacenados en el array
        const total = this.cursos.length;
        // Devolvemos ambos valores
        return { visibles, total };
    }
}