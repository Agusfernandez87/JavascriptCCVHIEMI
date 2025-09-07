// Este script manejara el sistema de turnos del Servicio Cardiovascular Pediatrico HIEMI .

//Constantes
const maxPacientes = 5;
const turnosDisponibles = ["09:00", "09:30", "10:00", "10:30", "11:00"];

//variables
let pacientesRegistrados = [];
let seguirAgregando = true;

//Funciones
function registrarPacientes() {
    console.log("Sistema de turnos iniciado.");
    alert("¡Bienvenido! Ingrese los datos de los pacientes.");}

    while (seguirAgregando && pacientesRegistrados.length < maxPacientes) {
        let nombre = prompt("Ingrese el nombre del paciente o escriba 'salir' para terminar:");

        if (nombre === null || nombre.toLowerCase() === "salir") {
            seguirAgregando = false;
            alert("Registro de pacientes finalizado.");}
            else if (nombre.length > 0) {
            let idTurno = pacientesRegistrados.length;
            let turnoAsignado = turnosDisponibles[idTurno];
            
            let nuevoPaciente = {
                nombre: nombre,
                turno: turnoAsignado
            };
            pacientesRegistrados.push(nuevoPaciente);

            alert(`${nombre}, su turno es a las ${turnoAsignado}.`);
            console.log(`Paciente ${nombre} registrado. Turno asignado: ${turnoAsignado}`);
        }
    }

function mostrarPacientes() {
    console.log("--- Lista de Pacientes Registrados ---");
    if (pacientesRegistrados.length > 0) {
        for (let i = 0; i < pacientesRegistrados.length; i++) {
            let paciente = pacientesRegistrados[i];
            console.log(`Nombre: ${paciente.nombre} | Turno: ${paciente.turno}`);
        }
    } else {
        console.log("No se registraron pacientes.");
    }
    console.log("--------------------------------------");
}
registrarPacientes();
mostrarPacientes();