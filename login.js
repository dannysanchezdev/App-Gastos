function login() {
    const usuarioInput = document.getElementById("usuario");
    const passwordInput = document.getElementById("password");
    
    const usuario = usuarioInput.value.trim(); // .trim() elimina espacios en blanco
    const password = passwordInput.value.trim();

    // 1. Validar si los campos están vacíos
    if (usuario === "" || password === "") {
        alert("Por favor, completa todos los campos");
        return;
    }

    // 2. Verificación de credenciales
    if (usuario === "admin" && password === "1234") {
        localStorage.setItem("usuario", usuario);
        // Usar location.replace es mejor en login para que no puedan volver atrás con el botón del navegador
        window.location.replace("index.html");
    } else {
        alert("Usuario o contraseña incorrectos");
        // 3. Limpiar contraseña para seguridad y enfoque
        passwordInput.value = "";
        passwordInput.focus();
    }
}

// 4. EXTRA: Permitir loguearse al presionar "Enter"
document.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        login();
    }
});