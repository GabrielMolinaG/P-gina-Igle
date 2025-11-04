document.addEventListener('DOMContentLoaded', function() {
    const formReportes = document.getElementById('form-reportes');
    const tipoReporte = document.getElementById('tipo-reporte');
    const rangoFechas = document.getElementById('rango-fechas');
    const fechaEspecifica = document.getElementById('fecha-especifica');
    const tablaReportes = document.getElementById('tabla-reportes');
    const tbodyReportes = document.getElementById('tbody-reportes');
    const exportarReportes = document.getElementById('exportar-reportes');
    const filtroReportes = document.getElementById('filtro-reportes');

    tipoReporte.addEventListener('change', function() {
        if (this.value === 'rango') {
            rangoFechas.classList.remove('d-none');
            fechaEspecifica.classList.add('d-none');
        } else {
            rangoFechas.classList.add('d-none');
            fechaEspecifica.classList.remove('d-none');
        }
    });

    formReportes.addEventListener('submit', function(event) {
        event.preventDefault();
        generarReporte();
    });

    exportarReportes.addEventListener('click', function() {
        exportarAArchivo();
    });

    filtroReportes.addEventListener('input', function() {
        filtrarReportes();
    });

    //Generar un reporte
    function generarReporte() {
        const tipo = tipoReporte.value;
        const fechaInicio = document.getElementById('fecha-inicio').value;
        const fechaFin = document.getElementById('fecha-fin').value;
        const fechaReport = document.getElementById('fecha-report').value;

        const personas = JSON.parse(localStorage.getItem('personas')) || [];
        const asistencias = JSON.parse(localStorage.getItem('asistencias')) || [];

        let datosReporte = [];

        if (tipo === 'rango') {
            if (!fechaInicio || !fechaFin) {
                alert('Por favor, ingresa ambas fechas para el rango.');
                return;
            }

            const startDate = new Date(fechaInicio);
            const endDate = new Date(fechaFin);

            asistencias.forEach(asistencia => {
                const fechaAsistencia = new Date(asistencia.fecha);
                if (fechaAsistencia >= startDate && fechaAsistencia <= endDate) {
                    personas.forEach(persona => {
                        const asistenciaPersona = asistencia.registros ? asistencia.registros.find(r => r.id === persona.id) : null;
                        datosReporte.push({
                            nombre: persona.nombre,
                            apellido: persona.apellido,
                            fecha: asistencia.fecha,
                            asistio: asistenciaPersona ? asistenciaPersona.asistio : 'n'
                        });
                    });
                }
            });
        } else {
            if (!fechaReport) {
                alert('Por favor, ingresa una fecha.');
                return;
            }

            asistencias.forEach(asistencia => {
                if (asistencia.fecha === fechaReport) {
                    personas.forEach(persona => {
                        const asistenciaPersona = asistencia.registros ? asistencia.registros.find(r => r.id === persona.id) : null;
                        datosReporte.push({
                            nombre: persona.nombre,
                            apellido: persona.apellido,
                            fecha: asistencia.fecha,
                            asistio: asistenciaPersona ? asistenciaPersona.asistio : 'n'
                        });
                    });
                }
            });
        }

        mostrarReporte(datosReporte);
    }

    function mostrarReporte(datosReporte) {
        tbodyReportes.innerHTML = '';

        if (datosReporte.length === 0) {
            tablaReportes.classList.add('d-none');
            exportarReportes.classList.add('d-none');
            return;
        }

        tablaReportes.classList.remove('d-none');
        exportarReportes.classList.remove('d-none');

        datosReporte.forEach(dato => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${dato.nombre}</td>
                <td>${dato.apellido}</td>
                <td>${dato.fecha}</td>
                <td>${dato.asistio === 's' ? 'Sí' : 'No'}</td>
            `;
            tbodyReportes.appendChild(row);
        });
    }

    function filtrarReportes() {
        const filtro = filtroReportes.value.toLowerCase();
        const filas = tbodyReportes.getElementsByTagName('tr');

        Array.from(filas).forEach(fila => {
            const celdas = fila.getElementsByTagName('td');
            const nombre = celdas[0].textContent.toLowerCase();
            const apellido = celdas[1].textContent.toLowerCase();

            if (nombre.includes(filtro) || apellido.includes(filtro)) {
                fila.style.display = '';
            } else {
                fila.style.display = 'none';
            }
        });
    }

    function exportarAArchivo() {
        let texto = 'Nombre\tApellido\tFecha\tAsistencia\n';

        const filas = tbodyReportes.getElementsByTagName('tr');

        Array.from(filas).forEach(fila => {
            const celdas = fila.getElementsByTagName('td');
            texto += `${celdas[0].textContent}\t${celdas[1].textContent}\t${celdas[2].textContent}\t${celdas[3].textContent}\n`;
        });

        const blob = new Blob([texto], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'reporte_asistencia.txt';
        a.click();
        URL.revokeObjectURL(url);
    }
});
