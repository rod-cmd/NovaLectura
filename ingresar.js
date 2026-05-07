// ==========================
// 🔹 CAPTURAR FORMULARIO
// ==========================
const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.querySelector("input[type='email']").value;
    const password = document.querySelector("input[type='password']").value;

    // ==========================
    // 🔹 OBTENER USUARIOS
    // ==========================
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // ==========================
    // 🔹 VALIDAR
    // ==========================
    const usuarioValido = usuarios.find(user => 
        user.email === email && user.password === password
    );

    if (usuarioValido) {
        // GUARDAR SESIÓN
        localStorage.setItem("usuarioActivo", JSON.stringify(usuarioValido));

        alert("Bienvenido " + usuarioValido.email);

        // REDIRIGIR
        window.location.href = "index.html";

    } else {
        alert("Correo o contraseña incorrectos");
    }
});