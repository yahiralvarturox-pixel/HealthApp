// Módulo de registro de pacientes de HealthApp

function registrarPaciente(nombre, edad) {
    if (nombre && edad) {
        return "Paciente registrado correctamente";
    }

    return "Ingresa los datos del paciente";
}

module.exports = registrarPaciente;