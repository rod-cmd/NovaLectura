const contenedor = document.getElementById("lista-compra");
const totalHTML = document.getElementById("total");
const form = document.getElementById("form-compra");
const mensaje = document.getElementById("mensaje-exito");

let compra = JSON.parse(localStorage.getItem("compraDirecta")) || [];

// 🔹 MOSTRAR PRODUCTOS
function mostrarCompra() {

    contenedor.innerHTML = "";
    let total = 0;

    if (compra.length === 0) {
        contenedor.innerHTML = "<p>No hay productos para comprar</p>";
        totalHTML.textContent = "0";
        return;
    }

    compra.forEach(producto => {

        total += producto.precio;

        // 🔴 SOPORTE PARA API Y LOCAL
        const imagen = producto.imagen || producto.img || "img/default.png";
        const nombre = producto.titulo || producto.nombre || "Sin nombre";

        const div = document.createElement("div");
        div.classList.add("item");

        div.innerHTML = `
            <img src="${imagen}" alt="${nombre}">
            
            <div class="item-info">
                <h4>${nombre}</h4>
                <p>Bs. ${producto.precio}</p>
            </div>
        `;

        contenedor.appendChild(div);
    });

    totalHTML.textContent = total;
}

function volver() {
    if (document.referrer) {
        window.history.back();
    } else {
        window.location.href = "carrito.html";
    }
}

// 🔹 FORMULARIO
form.addEventListener("submit", (e) => {
    e.preventDefault();

    // 🔹 Validación básica
    const nombre = document.getElementById("nombre").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const metodo = document.getElementById("metodo").value;

    if (!nombre || !direccion || !telefono || !metodo) {
        alert("Completa todos los campos");
        return;
    }

    // 🔹 SIMULAR COMPRA
    localStorage.removeItem("carrito");
    localStorage.removeItem("compraDirecta");

    // 🔹 MOSTRAR MENSAJE
    form.classList.add("hidden");
    mensaje.classList.remove("hidden");
});

// 🔹 INICIO
mostrarCompra();