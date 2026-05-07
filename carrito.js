const contenedor = document.getElementById("carrito-container");
const totalHTML = document.getElementById("total");
const btnComprarTodo = document.getElementById("comprarTodo");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// 🔹 MOSTRAR PRODUCTOS
function mostrarCarrito() {
    contenedor.innerHTML = "";
    let total = 0;

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>🛒 Tu carrito está vacío</p>";
        totalHTML.textContent = "0";
        return;
    }

    carrito.forEach(producto => {
        total += producto.precio;

        // 🔴 SOLUCIÓN CLAVE (soporta img e imagen)
        const imagen = producto.imagen || producto.img || "img/default.png";
        const titulo = producto.titulo || producto.nombre || "Sin nombre";

        const div = document.createElement("div");
        div.classList.add("producto");

        div.innerHTML = `
            <img src="${imagen}" alt="${titulo}">
            
            <div class="info">
                <h3>${titulo}</h3>
                <p>Precio: Bs. ${producto.precio}</p>

                <div class="acciones">
                    <button class="btn-eliminar" data-id="${producto.id}">❌ Eliminar</button>
                    <button class="btn-comprar" data-id="${producto.id}">🛒 Comprar</button>
                </div>
            </div>
        `;

        contenedor.appendChild(div);
    });

    totalHTML.textContent = total;

    activarEventos();
}

// 🔹 EVENTOS
function activarEventos() {

    document.querySelectorAll(".btn-eliminar").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id"); // 🔴 no forzamos Number
            eliminarProducto(id);
        });
    });

    document.querySelectorAll(".btn-comprar").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            comprarIndividual(id);
        });
    });
}

// 🔹 ELIMINAR
function eliminarProducto(id) {
    carrito = carrito.filter(p => p.id != id); // 🔴 != para evitar error tipo string/number
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

// 🔹 COMPRAR UNO
function comprarIndividual(id) {
    const producto = carrito.find(p => p.id == id);
    if (!producto) return;

    localStorage.setItem("compraDirecta", JSON.stringify([producto]));
    window.location.href = "compras.html";
}

// 🔹 COMPRAR TODO
btnComprarTodo.addEventListener("click", () => {
    if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    localStorage.setItem("compraDirecta", JSON.stringify(carrito));
    window.location.href = "compras.html";
});

// 🔹 INICIO
mostrarCarrito();