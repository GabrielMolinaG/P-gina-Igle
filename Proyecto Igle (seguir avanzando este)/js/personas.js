let personas = JSON.parse(localStorage.getItem('personas')) || [];
let editIndex = -1; // Índice de la persona a editar, -1 si no se está editando

// Función para agregar o modificar una persona
document.getElementById('form-personas').addEventListener('submit', function(e) {
    e.preventDefault();

    // Obtener los valores del formulario
    let nombre = document.getElementById('nombre').value;
    let apellido = document.getElementById('apellido').value;
    let telefono = document.getElementById('telefono').value;
    let fechaNacimiento = document.getElementById('fecha_nacimiento').value;

    // Validar que no estén vacíos los campos
    if (nombre && apellido && telefono && fechaNacimiento) {
        if (editIndex === -1) {
            // Agregar nueva persona
            personas.push({ nombre, apellido, telefono, fechaNacimiento });
        } else {
            // Modificar persona existente
            personas[editIndex] = { nombre, apellido, telefono, fechaNacimiento };
            editIndex = -1; // Reiniciar índice de edición
        }

        // Guardar en localStorage
        localStorage.setItem('personas', JSON.stringify(personas));

        // Actualizar tabla
        actualizarTabla();

        // Limpiar el formulario
        this.reset();
    } else {
        alert('Por favor completa todos los campos.');
    }
});

// Función para actualizar la tabla
function actualizarTabla() {
    let tbody = document.getElementById('tabla-personas');
    tbody.innerHTML = ''; // Limpiar tabla

    personas.forEach((persona, index) => {
        let fila = `<tr>
            <td>${persona.nombre}</td>
            <td>${persona.apellido}</td>
            <td>${persona.telefono}</td>
            <td>${persona.fechaNacimiento}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editarPersona(${index})">Modificar</button>
                <button class="btn btn-danger btn-sm" onclick="eliminarPersona(${index})">Eliminar</button>
            </td>
        </tr>`;
        tbody.innerHTML += fila;
    });
}

// Función para eliminar una persona
function eliminarPersona(index) {
    personas.splice(index, 1);

    // Guardar en localStorage
    localStorage.setItem('personas', JSON.stringify(personas));

    actualizarTabla();
}

// Función para editar una persona
function editarPersona(index) {
    let persona = personas[index];
    document.getElementById('nombre').value = persona.nombre;
    document.getElementById('apellido').value = persona.apellido;
    document.getElementById('telefono').value = persona.telefono;
    document.getElementById('fecha_nacimiento').value = persona.fechaNacimiento;
    editIndex = index; // Guardar índice para modificar
}

// Función para buscar personas
document.getElementById('buscar').addEventListener('input', function() {
    let query = this.value.toLowerCase();
    let tbody = document.getElementById('tabla-personas');
    tbody.innerHTML = ''; // Limpiar tabla

    personas.filter(persona => {
        return (
            persona.nombre.toLowerCase().includes(query) ||
            persona.apellido.toLowerCase().includes(query) ||
            persona.telefono.toLowerCase().includes(query)
        );
    }).forEach((persona, index) => {
        let fila = `<tr>
            <td>${persona.nombre}</td>
            <td>${persona.apellido}</td>
            <td>${persona.telefono}</td>
            <td>${persona.fechaNacimiento}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editarPersona(${index})">Modificar</button>
                <button class="btn btn-danger btn-sm" onclick="eliminarPersona(${index})">Eliminar</button>
            </td>
        </tr>`;
        tbody.innerHTML += fila;
    });
});

// Función para exportar los datos a un archivo de texto
document.getElementById('exportar').addEventListener('click', function() {
    let data = 'Nombre, Apellido, Teléfono, Fecha de Nacimiento\n';
    personas.forEach(persona => {
        data += `${persona.nombre}, ${persona.apellido}, ${persona.telefono}, ${persona.fechaNacimiento}\n`;
    });

    // Crear un archivo de texto
    let blob = new Blob([data], { type: 'text/plain' });
    let url = window.URL.createObjectURL(blob);
    let a = document.createElement('a');
    a.href = url;
    a.download = 'personas.txt';
    a.click();
    window.URL.revokeObjectURL(url); // Liberar URL
});

// Cargar la tabla al iniciar la página
actualizarTabla();
