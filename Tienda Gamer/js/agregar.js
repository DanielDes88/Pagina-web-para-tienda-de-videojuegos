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

const form = document.getElementById("formProducto");
const mensaje = document.getElementById("mensaje");
const listaAdmin = document.getElementById("listaAdmin");

function guardarEnLocalStorage() {
    localStorage.setItem("videojuegos", JSON.stringify(videojuegos));
}

function limpiarTexto(texto) {
    return texto.trim().replace(/[<>]/g, "");
}

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo;
}

function validarVideojuego(nombre, precio, categoria, plataforma) {
    if (!nombre || !precio || !categoria || !plataforma) {
        return "Todos los campos son obligatorios.";
    }

    if (nombre.length < 3 || nombre.length > 40) {
        return "El nombre debe tener entre 3 y 40 caracteres.";
    }

    if (precio <= 0) {
        return "El precio debe ser mayor a 0.";
    }

    if (categoria.length < 3 || categoria.length > 30) {
        return "La categoría debe tener entre 3 y 30 caracteres.";
    }

    return null;
}

function mostrarListaAdmin() {
    listaAdmin.innerHTML = "";

    videojuegos.map(juego => {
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

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar videojuego";
        btnEliminar.addEventListener("click", () => eliminarVideojuego(juego.id));

        card.appendChild(titulo);
        card.appendChild(categoria);
        card.appendChild(plataforma);
        card.appendChild(precio);
        card.appendChild(btnEliminar);

        listaAdmin.appendChild(card);
    });
}

function eliminarVideojuego(id) {
    videojuegos = videojuegos.filter(juego => juego.id !== id);
    guardarEnLocalStorage();
    mostrarListaAdmin();
    mostrarMensaje("Videojuego eliminado correctamente.", "exito");
}

form.addEventListener("submit", function(evento) {
    evento.preventDefault();

    try {
        const nombre = limpiarTexto(document.getElementById("nombre").value);
        const precio = Number(document.getElementById("precio").value);
        const categoria = limpiarTexto(document.getElementById("categoria").value);
        const plataforma = document.getElementById("plataforma").value;

        const error = validarVideojuego(nombre, precio, categoria, plataforma);

        if (error) {
            mostrarMensaje(error, "error");
            return;
        }

        const nuevoJuego = {
            id: Date.now(),
            nombre,
            precio,
            categoria,
            plataforma
        };

        videojuegos.push(nuevoJuego);
        guardarEnLocalStorage();
        mostrarListaAdmin();

        form.reset();
        mostrarMensaje("Videojuego agregado correctamente.", "exito");

    } catch (error) {
        mostrarMensaje("Ocurrió un error al guardar el videojuego.", "error");
    }
});

guardarEnLocalStorage();
mostrarListaAdmin();