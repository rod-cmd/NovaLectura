const lista = document.getElementById("lista-favoritos");
const vacio = document.getElementById("vacio");

let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

// 🔹 MOSTRAR FAVORITOS
function mostrarFavoritos() {

    lista.innerHTML = "";

    if (favoritos.length === 0) {
        vacio.style.display = "block";
        return;
    }

    vacio.style.display = "none";

    favoritos.forEach((libro, index) => {

        // 🔴 SOPORTE API + LOCAL
        const imagen = libro.imagen || libro.img || "imagen/default.png";
        const nombre = libro.nombre || libro.titulo || "Sin nombre";

        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <div class="img-container">
                <img src="${imagen}" alt="${nombre}">
            </div>

            <h3>${nombre}</h3>

            <div class="acciones">
                <button class="btn-eliminar" data-index="${index}">
                    ❌ Eliminar
                </button>
            </div>
        `;

        lista.appendChild(div);
    });

    activarEventos();
}

// 🔹 EVENTOS
function activarEventos() {

    document.querySelectorAll(".btn-eliminar").forEach(btn => {

        btn.addEventListener("click", () => {

            const index = btn.getAttribute("data-index");
            eliminar(index);

        });

    });
}

// 🔹 ELIMINAR
function eliminar(index) {

    favoritos.splice(index, 1);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    mostrarFavoritos();
}

// 🔹 INICIO
mostrarFavoritos();