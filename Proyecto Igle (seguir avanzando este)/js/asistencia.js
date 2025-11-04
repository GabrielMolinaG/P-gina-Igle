document.addEventListener("DOMContentLoaded", () => {
    cargarListaPersonas();
    document.getElementById('filtro-personas').addEventListener('input', filtrarPersonas);
    document.getElementById('form-asistencia').addEventListener('submit', guardarAsistencia);
});

function cargarListaPersonas() {
    const personas = JSON.parse(localStorage.getItem('personas')) || [];
    const listaPersonas = document.getElementById('lista-personas');
    listaPersonas.innerHTML = ''; // Limpiar la lista antes de agregar nuevos elementos

    personas.forEach(persona => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';

        // Crear casilla de verificación
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'mr-2';
        checkbox.id = `persona-${persona.nombre}-${persona.apellido}`;
        
        // Etiqueta con nombre
        const label = document.createElement('span');
        label.textContent = `${persona.nombre} ${persona.apellido}`;

        // Agregar elementos a la lista
        li.appendChild(checkbox);
        li.appendChild(label);
        listaPersonas.appendChild(li);
    });
}

function filtrarPersonas() {
    const filtro = document.getElementById('filtro-personas').value.toLowerCase();
    const listaPersonas = document.getElementById('lista-personas');
    const items = listaPersonas.getElementsByTagName('li');

    Array.from(items).forEach(item => {
        const texto = item.textContent.toLowerCase();
        item.style.display = texto.includes(filtro) ? '' : 'none';
    });
}

function guardarAsistencia(event) {
    event.preventDefault();
    const fecha = document.getElementById('fecha').value;
    const checkboxes = document.querySelectorAll('#lista-personas input[type="checkbox"]:checked');
    const asistencias = [];

    checkboxes.forEach(checkbox => {
        const id = checkbox.id.split('-');
        const nombre = id[1];
        const apellido = id[2];
        asistencias.push({ nombre, apellido });
    });

    if (fecha && asistencias.length) {
        const asistencia = {
            fecha,
            asistencias
        };
        
        // Guardar la asistencia en localStorage
        const asistenciasGuardadas = JSON.parse(localStorage.getItem('asistencias')) || [];
        asistenciasGuardadas.push(asistencia);
        localStorage.setItem('asistencias', JSON.stringify(asistenciasGuardadas));

        alert('Asistencia guardada correctamente.');
        document.getElementById('form-asistencia').reset();
    } else {
        alert('Por favor, completa todos los campos y selecciona al menos una persona.');
    }
}
