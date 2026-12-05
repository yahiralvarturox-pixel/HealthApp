// Módulo de inicio de sesión de HealthApp

function login(usuario, contraseña) {
    if (usuario && contraseña) {
        return "Inicio de sesión correcto";
    }

    return "Ingresa tus datos para continuar";
}

module.exports = login;