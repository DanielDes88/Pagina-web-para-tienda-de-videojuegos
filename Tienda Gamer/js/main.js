const videojuegosBase = [
    {
        id: 1,
        nombre: "Baldur's Gate 3",
        precio: 49990,
        categoria: "RPG",
        plataforma: "PC"
    },
    {
        id: 2,
        nombre: "Dark Souls III",
        precio: 29990,
        categoria: "Soulslike",
        plataforma: "PC"
    },
    {
        id: 3,
        nombre: "Final Fantasy X",
        precio: 19990,
        categoria: "JRPG",
        plataforma: "PlayStation 5"
    },
    {
        id: 4,
        nombre: "Hollow Knight",
        precio: 14990,
        categoria: "Metroidvania",
        plataforma: "Nintendo Switch"
    },
    {
        id: 5,
        nombre: "Pillars of Eternity",
        precio: 14990,
        categoria: "CRPG",
        plataforma: "PC"
    }
];

let videojuegos = JSON.parse(localStorage.getItem("videojuegos")) || videojuegosBase;
let carrito = [];

const listaProductos = document.getElementById("listaProductos");
const carritoDiv = document.getElementById("carrito");
const totalSpan = document.getElementById("total");
const busqueda = document.getElementById("busqueda");

function guardarVideojuegos() {
    localStorage.setItem("videojuegos", JSON.stringify(videojuegos));
}

function mostrarVideojuegos(lista = videojuegos) {
    listaProductos.innerHTML = "";

    lista.map(juego => {
        const card = document.createElement("div");
        card.classList.add("card");

        const titulo = document.createElement("h3");
        titulo.textContent = juego.nombre;

        const categoria = document.createElement("p");
        categoria.textContent = `Categoría: ${juego.categoria}`;

        const plataforma = document.createElement("p");
        plataforma.textContent = `Plataforma: ${juego.plataforma}`;

        const precio = document.createElement("p");
        precio.textContent = `Precio: $${juego.precio}`;

        const btnAgregar = document.createElement("button");
        btnAgregar.textContent = "Agregar al carrito";
        btnAgregar.addEventListener("click", () => agregarAlCarrito(juego.id));

        card.appendChild(titulo);
        card.appendChild(categoria);
        card.appendChild(plataforma);
        card.appendChild(precio);
        card.appendChild(btnAgregar);

        listaProductos.appendChild(card);
    });
}

function agregarAlCarrito(id) {
    try {
        const juego = videojuegos.find(j => j.id === id);

        if (!juego) {
            throw new Error("Videojuego no encontrado.");
        }

        carrito.push(juego);
        mostrarCarrito();

    } catch (error) {
        alert(error.message);
    }
}

function mostrarCarrito() {
    carritoDiv.innerHTML = "";

    carrito.map((juego, index) => {
        const item = document.createElement("div");
        item.classList.add("card");

        const texto = document.createElement("p");
        texto.textContent = `${juego.nombre} - $${juego.precio}`;

        const btnQuitar = document.createElement("button");
        btnQuitar.textContent = "Quitar del carrito";
        btnQuitar.addEventListener("click", () => quitarDelCarrito(index));

        item.appendChild(texto);
        item.appendChild(btnQuitar);

        carritoDiv.appendChild(item);
    });

    calcularTotal();
}

function quitarDelCarrito(index) {
    carrito.splice(index, 1);
    mostrarCarrito();
}

function calcularTotal() {
    const total = carrito.reduce((acumulador, juego) => acumulador + juego.precio, 0);
    totalSpan.textContent = total;
}

busqueda.addEventListener("keyup", () => {
    const texto = busqueda.value.toLowerCase().trim();

    const filtrados = videojuegos.filter(juego =>
        juego.nombre.toLowerCase().includes(texto) ||
        juego.categoria.toLowerCase().includes(texto) ||
        juego.plataforma.toLowerCase().includes(texto)
    );

    mostrarVideojuegos(filtrados);
});

guardarVideojuegos();
mostrarVideojuegos();