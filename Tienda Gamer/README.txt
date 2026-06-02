# GameStore - Tienda de Videojuegos

## Descripción del proyecto

GameStore es una aplicación web dinámica desarrollada con HTML, CSS y JavaScript.

El proyecto consiste en una tienda de videojuegos donde el usuario puede visualizar un catálogo, buscar videojuegos por nombre, categoría o plataforma, agregar productos al carrito y calcular el total de la compra.

Además, cuenta con una página de administración donde se pueden agregar y eliminar videojuegos. Los datos se almacenan de forma local usando localStorage.

## Funcionalidades principales

- Búsqueda en tiempo real.
- Carrito de compras.
- Cálculo automático del total.
- Página separada para administrar videojuegos.
- Agregar videojuegos.
- Eliminar videojuegos.
- Validación de formulario.
- Prevención básica de XSS.
- Uso de localStorage.
- Uso de arreglos y objetos.
- Uso de métodos modernos como map(), filter(), find() y reduce().

## Manipulación dinámica del DOM

La aplicación crea elementos HTML desde JavaScript usando:

- document.createElement()
- appendChild()
- textContent()

Esto permite que la página no sea estática, ya que los videojuegos y el carrito se actualizan según las acciones del usuario.

## Validación y seguridad

El formulario valida que:

- Todos los campos sean obligatorios.
- El nombre tenga entre 3 y 40 caracteres.
- La categoría tenga entre 3 y 30 caracteres.
- El precio sea mayor a cero.
- La plataforma sea seleccionada.

También se usa la función limpiarTexto(), que elimina caracteres como < y > para prevenir ataques básicos de XSS.

Además, se utiliza textContent para mostrar datos ingresados por el usuario de forma más segura.

## Uso de arreglos y objetos

Cada videojuego se representa como un objeto:

{
    id: 1,
    nombre: "Baldur's Gate 3",
    precio: 49990,
    categoria: "RPG",
    plataforma: "PC"
}

Estos objetos se almacenan en un arreglo llamado videojuegos.

El carrito también se gestiona mediante un arreglo llamado carrito.

## Métodos de arreglos utilizados

map():
Se utiliza para recorrer los videojuegos y mostrarlos dinámicamente en pantalla.

filter():
Se utiliza para buscar videojuegos y también para eliminar un videojuego de la lista.

find():
Se utiliza para encontrar un videojuego por su id al agregarlo al carrito.

reduce():
Se utiliza para calcular el total del carrito de compras.


También se organizaron las funcionalidades en funciones específicas, por ejemplo:

- mostrarVideojuegos()
- agregarAlCarrito()
- mostrarCarrito()
- calcularTotal()
- validarVideojuego()
- limpiarTexto()
- eliminarVideojuego()


## Prompts utilizados con IA

Prompt 1:

"Cómo puedo validar un formulario en JavaScript para evitar campos vacíos, precios inválidos y textos demasiado largos?"

Se adoptó la sugerencia de la IA porque permite asegurar que los datos ingresados sean correctos antes de guardarlos en el arreglo de videojuegos.

Prompt 2:

"Cómo puedo prevenir ataques XSS básicos en una aplicación JavaScript que recibe texto desde inputs?"

Se aplicó la recomendación de evitar insertar datos del usuario con innerHTML y usar textContent. También se creó una función para limpiar caracteres peligrosos.

Prompt 3:

"Qué métodos de arreglos de JavaScript son mejores para buscar, filtrar, eliminar y calcular datos en una tienda con carrito?"

Se adoptó el uso de map(), filter(), find() y reduce(), ya que permiten trabajar los datos de forma más ordenada, moderna y eficiente.

