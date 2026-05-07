function agregarCarrito(nombre, precio, img) {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const existe = carrito.find(p => p.nombre === nombre);

    if (existe) {
        existe.cantidad = (existe.cantidad || 1) + 1;
    } else {
        carrito.push({
            id: Date.now(),
            nombre,
            precio,
            img,
            cantidad: 1,
            tipo: "carrito"
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("Producto agregado al carrito 🛒");
}
function agregarFavorito(nombre) {

    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    if (!favoritos.includes(nombre)) {
        favoritos.push(nombre);
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
        alert("Añadido a favoritos ❤️");
    } else {
        alert("Ya está en favoritos");
    }
}

function comprarDirecto(nombre, precio, imagen) {

    const producto = {
        id: Date.now(), // id simple
        nombre: nombre,
        precio: precio,
        imagen: imagen
    };

    // 🔹 Guardar como compra directa (igual que carrito)
    localStorage.setItem("compraDirecta", JSON.stringify([producto]));

    // 🔹 Ir a compras
    window.location.href = "compras.html";
}function agregarFavorito(nombre, precio, imagen) {

    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    const nuevo = {
        id: Date.now(), // id único
        nombre: nombre,
        precio: precio,
        imagen: imagen
    };

    // 🔴 EVITAR DUPLICADOS
    const existe = favoritos.some(f => f.nombre === nombre);

    if (!existe) {
        favoritos.push(nuevo);
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
        alert("Agregado a favoritos ❤️");
    } else {
        alert("Ya está en favoritos");
    }
}
