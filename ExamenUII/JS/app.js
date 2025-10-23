const tareaInput = document.getElementById("tareaInput");
const fechaInput = document.getElementById("fechaInput");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const resultadoDiv = document.getElementById("mostrarResultado");

function guardarTareas() {
    const tareas = [];
    listaTareas.querySelectorAll('li').forEach(item => {
        const textoSpan = item.querySelector('.tarea-texto');
        const fechaSpan = item.querySelector('.tarea-fecha');
        const prioridadSpan = item.querySelector('.tarea-prioridad');

        if (textoSpan && fechaSpan && prioridadSpan) {
            tareas.push({
                texto: textoSpan.textContent,
                fecha: fechaSpan.textContent,
                prioridad: prioridadSpan.textContent,
                completada: item.classList.contains('completada')
            });
        }
    });

    localStorage.setItem('tareasGuardadas', JSON.stringify(tareas));
}

function crearElementoTarea(texto, fecha, prioridad, completada = false) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="tarea-prioridad">${prioridad}</span>
        <span class="tarea-texto">${texto}</span>
        <span class="tarea-fecha">${fecha}</span>
        <span class="icono-completar" role="button"></span>
    `;

    if (completada) li.classList.add('completada');

    li.addEventListener('click', () => {
        li.classList.toggle('completada');
        guardarTareas();
    });

    listaTareas.appendChild(li);
}

function cargarTareas() {
    const tareas = JSON.parse(localStorage.getItem('tareasGuardadas')) || [];
    listaTareas.innerHTML = '';
    tareas.forEach(t => crearElementoTarea(t.texto, t.fecha, t.prioridad, t.completada));
}

function agregarTarea() {
    const textoTarea = tareaInput.value.trim();
    const fechaTarea = fechaInput.value;
    const prioridadSeleccionada = document.querySelector('input[name="prioridad"]:checked');
    const prioridad = prioridadSeleccionada ? prioridadSeleccionada.value : 'Sin Prioridad';

    if (textoTarea === '') {
        mostrarMensaje("Error: El campo de tarea no puede estar vacío.", true);
        return;
    }

    crearElementoTarea(textoTarea, fechaTarea, prioridad);
    guardarTareas();

    tareaInput.value = '';
    fechaInput.value = '';
    if (prioridadSeleccionada) prioridadSeleccionada.checked = false;

    mostrarMensaje("¡Tarea añadida con éxito!");
}

function mostrarMensaje(mensaje, isError = false) {
    resultadoDiv.textContent = mensaje;
    resultadoDiv.className = isError ? 'mensaje-error' : 'mensaje-exito';
    setTimeout(() => {
        resultadoDiv.textContent = '';
        resultadoDiv.className = '';
    }, 2000);
}

btnAgregar.addEventListener("click", agregarTarea);
cargarTareas();
        