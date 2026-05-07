// ==========================
// 🔹 ESTADO GLOBAL
// ==========================
let libros = [];
let cargando = false;

let categoriaActual = "";
let textoActual = "";

const grid = document.getElementById("grid-libros");

// ==========================
// 🔹 QUERY POR CATEGORÍA
// ==========================
const queryPorCategoria = {
    programacion: "programming",
    historia: "history",
    biografia: "biography",
    negocios: "business",
    novela: "fiction"
};

// ==========================
// 🔹 CONSTRUIR QUERY
// ==========================
function construirQuery() {

    let base = "libros";

    if (categoriaActual) {
        base = queryPorCategoria[categoriaActual] || base;
    }

    if (textoActual.length > 2) {
        return textoActual;
    }

    return base;
}

// ==========================
// 🔹 CARGAR LIBROS (OPEN LIBRARY)
// ==========================
async function cargarLibros() {

    if (cargando) return;
    cargando = true;

    grid.innerHTML = "<p>Cargando...</p>";

    const query = construirQuery();

    try {

        const res = await fetch(
            `https://openlibrary.org/search.json?q=${query}&limit=40`
        );

        const data = await res.json();

        if (!data.docs || data.docs.length === 0) {
            grid.innerHTML = "<p>No se encontraron libros</p>";
            cargando = false;
            return;
        }

        libros = data.docs.map(item => {

            return {
                id: item.key,
                nombre: item.title || "Sin título",
                autor: item.author_name ? item.author_name.join(", ") : "Autor desconocido",
                precio: Math.floor(Math.random() * 100) + 50,
                cat: categoriaActual || "novela",
                tipo: Math.random() > 0.5 ? "fisico" : "ebook",
                rating: Math.floor(Math.random() * 5) + 1,
                desc: item.first_sentence ? item.first_sentence[0] : "Sin descripción",
                imagen: item.cover_i
                    ? `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`
                    : "img/default.png",
                link: `https://openlibrary.org${item.key}`
            };

        });

        mostrar(libros);

    } catch (error) {
        console.error("Error:", error);
        grid.innerHTML = "<p>Error al cargar libros</p>";
    }

    cargando = false;
}

// ==========================
// 🔹 MOSTRAR
// ==========================
function mostrar(lista) {

    grid.innerHTML = "";

    if (lista.length === 0) {
        grid.innerHTML = "<p>No se encontraron libros</p>";
        return;
    }

    lista.forEach(libro => {

        const esFav = esFavorito(libro.id) ? "❤️" : "🤍";

        grid.innerHTML += `
        <div class="card">

            <div class="img-container">
                <img src="${libro.imagen}" alt="${libro.nombre}">
            </div>

            <h3>${libro.nombre}</h3>
            <p>${libro.autor}</p>

            <p class="desc">${(libro.desc || "Sin descripción").substring(0, 100)}...</p>

            <div class="rating">${"⭐".repeat(libro.rating)}</div>

            <div class="precio">Bs. ${libro.precio}</div>

            <div class="tipo">${libro.tipo.toUpperCase()}</div>

            <div class="acciones">
                <button onclick="agregarCarritoPorId('${libro.id}')">🛒</button>
                <button onclick="toggleFavoritoPorId('${libro.id}')">${esFav}</button>
                <a href="${libro.link}" target="_blank">🔍</a>
            </div>

        </div>
        `;
    });
}

// ==========================
// 🔹 EVENTOS
// ==========================
document.getElementById("categoria")?.addEventListener("change", e => {
    categoriaActual = e.target.value;
    cargarLibros();
});

document.getElementById("precio")?.addEventListener("change", filtrarLocal);
document.getElementById("tipo")?.addEventListener("change", filtrarLocal);

// ==========================
// 🔹 BUSCADOR
// ==========================
let timeout;

document.getElementById("buscador")?.addEventListener("input", e => {

    clearTimeout(timeout);

    timeout = setTimeout(() => {
        textoActual = e.target.value.trim();
        cargarLibros();
    }, 500);
});

// ==========================
// 🔹 FILTRO LOCAL
// ==========================
function filtrarLocal() {

    let precio = document.getElementById("precio")?.value || "";
    let tipo = document.getElementById("tipo")?.value || "";

    let resultado = libros.filter(libro => {

        return (
            (precio === "" || libro.precio <= precio) &&
            (tipo === "" || libro.tipo === tipo)
        );

    });

    mostrar(resultado);
}

// ==========================
// 🔹 CARRITO
// ==========================
function agregarCarrito(libro) {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.push(libro);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("Libro agregado 🛒");
}

function agregarCarritoPorId(id) {
    const libro = libros.find(l => l.id === id);
    if (libro) agregarCarrito(libro);
}

// ==========================
// 🔹 FAVORITOS
// ==========================
function esFavorito(id) {
    let fav = JSON.parse(localStorage.getItem("favoritos")) || [];
    return fav.some(l => l.id === id);
}

function toggleFavoritoPorId(id) {

    let fav = JSON.parse(localStorage.getItem("favoritos")) || [];

    const index = fav.findIndex(l => l.id === id);
    const libro = libros.find(l => l.id === id);

    if (!libro) return;

    if (index === -1) {
        fav.push(libro);
    } else {
        fav.splice(index, 1);
    }

    localStorage.setItem("favoritos", JSON.stringify(fav));

    mostrar(libros);
}

// ==========================
// 🔹 INICIO
// ==========================
cargarLibros();