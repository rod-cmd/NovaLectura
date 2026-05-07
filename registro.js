// ==========================
// 🔹 FORM
// ==========================
const form = document.getElementById("formRegistro");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;

    // ==========================
    // 🔹 VALIDACIONES
    // ==========================

    if (password !== confirmar) {
        alert("Las contraseñas no coinciden");
        return;
    }

    if (password.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres");
        return;
    }

    // ==========================
    // 🔹 OBTENER USUARIOS
    // ==========================
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // VERIFICAR EXISTENCIA
    const existe = usuarios.find(user => user.email === email);

    if (existe) {
        alert("Este correo ya está registrado");
        return;
    }

    // ==========================
    // 🔹 CREAR USUARIO
    // ==========================
    const nuevoUsuario = {
        nombre: nombre,
        email: email,
        password: password
    };

    usuarios.push(nuevoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Registro exitoso");

    // REDIRECCIÓN
    window.location.href = "index.html";
});