// Variables//
let turnosDisponibles = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];
let pacientesRegistrados = []; 
const medicos = [
    { nombre: "Ramiro Marcos Pellicciari", especialidad: "Cirujano Cardiovascular Infantil" },
    { nombre: "Carlos Vazquez", especialidad: "Cirujano Cardiovascular Infantil" },
    { nombre: "Sergio Segretin ", especialidad: "Recuperador"}
];

//DOM//
const form = document.getElementById('formulario-turno');
const listaUl = document.getElementById('lista-pacientes');
const selectTurno = document.getElementById('turno-select');
const selectMedico = document.getElementById('medico-select');
const cartelConfirmacion = document.getElementById('cartel-confirmacion');
const feedbackMensajeError = document.getElementById('feedback-mensaje-error'); 

//LOCAL STORAGE//
function guardarPacientesEnStorage() {
    localStorage.setItem('pacientesCCV', JSON.stringify(pacientesRegistrados));
}

function cargarPacientesDesdeStorage() {
    const pacientesGuardados = localStorage.getItem('pacientesCCV');
    if (pacientesGuardados) {
        pacientesRegistrados = JSON.parse(pacientesGuardados);
        mostrarPacientesEnDOM(); 
    }
}

//FUNCIONES//
function mostrarFeedback(mensaje, esError = true) {
    feedbackMensajeError.textContent = mensaje;
    
    if (esError) {
        feedbackMensajeError.style.color = 'red';
    } else {
        feedbackMensajeError.style.color = 'green'; // Mensaje de éxito en verde
    }
    
    setTimeout(function() {
        feedbackMensajeError.textContent = '';
        feedbackMensajeError.style.color = ''; // Limpiamos el color
    }, 4000);
}

function cargarTurnosEnSelect() {
    let opcionesHTML = '';
    turnosDisponibles.forEach(function(turno) {
        opcionesHTML += `<option value="${turno}">${turno}</option>`;
    });
    selectTurno.innerHTML = opcionesHTML;
}

function cargarMedicosEnSelect() {
    let opcionesHTML = '<option value="">Seleccione un profesional</option>';
    medicos.forEach(function(medico) {
        opcionesHTML += `<option value="${medico.nombre}">${medico.nombre} (${medico.especialidad})</option>`;
    });
    selectMedico.innerHTML = opcionesHTML;
}

function mostrarPacientesEnDOM() {
    let listaHTML = ''; 
    
    if (pacientesRegistrados.length === 0) {
        listaUl.innerHTML = '<li>No hay pacientes registrados aún.</li>';
        return;
    }
    
    pacientesRegistrados.forEach(function(paciente) {
        listaHTML += `
            <li>
                Nombre: ${paciente.nombre} | Médico: ${paciente.medico} | Turno: ${paciente.turno}
            </li>
        `;
    });
    listaUl.innerHTML = listaHTML;
}

function registrarNuevoPaciente(event) {
    event.preventDefault(); 


    const nombre = document.getElementById('nombre').value.trim();
    const edad = parseInt(document.getElementById('edad').value);
    const turnoElegido = selectTurno.value;
    const medicoElegido = selectMedico.value; 

    const indiceTurno = turnosDisponibles.indexOf(turnoElegido); 

    if (nombre !== '' && edad > 0 && indiceTurno !== -1 && medicoElegido !== '') {
        
        let nuevoPaciente = {
            nombre: nombre,
            edad: edad,
            turno: turnoElegido,
            medico: medicoElegido 
        };
        
        pacientesRegistrados.push(nuevoPaciente);
        turnosDisponibles.splice(indiceTurno, 1); 
        
        guardarPacientesEnStorage(); 
        cargarTurnosEnSelect();
        mostrarPacientesEnDOM();
        
        mostrarFeedback(`✅ Turno asignado para ${nuevoPaciente.nombre} a las ${nuevoPaciente.turno}`, false);
        
        form.reset();

    } else {
        mostrarFeedback("Error: Por favor, complete todos los campos y seleccione un turno disponible.", true);
    }
}

//CARGAR FUNCIONES//
cargarPacientesDesdeStorage(); 
cargarTurnosEnSelect();
cargarMedicosEnSelect();
form.addEventListener('submit', registrarNuevoPaciente);