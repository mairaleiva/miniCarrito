const contenedorItems = document.querySelector('.container-items');
const listaCarrito = document.querySelector('#lista-carrito');
const vaciarCarrito = document.querySelector('#vaciar-carrito');

let productosCargados = [];
let carrito = [];

function iniciarApp() {

    fetch('./data/productos.json')
        .then(resp => resp.json())
        .then(resul => {
            productosCargados = resul;
            mostrarProductos(productosCargados);
        });

    contenedorItems.addEventListener('click', agregarProducto);

    listaCarrito.addEventListener('click', eliminarProducto);
    
    vaciarCarrito.addEventListener('click', () => {
        carrito = [];
        renderizarCarrito();
    });
}   

function mostrarProductos(productos = []) {

    contenedorItems.innerHTML = "";

    productos.forEach(prod => {
        const { id, nombre, precio, imagen } = prod;

        const item = document.createElement('div');
        item.classList.add('item');

        const imagenProducto = document.createElement('img');
        imagenProducto.src = imagen;
        imagenProducto.alt = nombre;
        imagenProducto.classList.add('imagen-producto');

        const info = document.createElement('div');
        info.classList.add('info-productos');

        const titulo = document.createElement('h2');
        titulo.textContent = nombre;
        titulo.classList.add('titulo-producto');

        const precioProducto = document.createElement('p');
        precioProducto.textContent = `$${precio}`;
        precioProducto.classList.add('precio-producto');

        const boton = document.createElement('button');
        boton.textContent = 'Añadir al Carrito';
        boton.classList.add('btn-agregar');
        boton.dataset.id = id;

        info.appendChild(titulo);
        info.appendChild(precioProducto);
        info.appendChild(boton);

        item.appendChild(imagenProducto);
        item.appendChild(info);

        contenedorItems.appendChild(item);
    })

}

function agregarProducto(e) {
    if (e.target.classList.contains('btn-agregar')) {

        const idProducto = e.target.dataset.id;

        const productoSeleccionado = productosCargados.find(
            prod => prod.id == idProducto
        );

        if (!productoSeleccionado) return;

        const existe = carrito.find(
            prod => prod.id == idProducto
        );

        if (existe) {
            existe.cantidad++;
        } else {
            carrito.push({
                ...productoSeleccionado,
                cantidad: 1
            });
        }

        renderizarCarrito();

        Swal.fire({
            icon: 'success',
            title: 'Producto agregado',
            timer: 800,
            showConfirmButton: false
        });
    }
}

function renderizarCarrito() {

    const tbody = document.querySelector('#lista-carrito tbody');
    tbody.innerHTML = "";

    carrito.forEach(prod => {
        const fila = document.createElement('tr');

        fila.innerHTML = `
            <td><img src="${prod.imagen}" width="50"></td>
            <td>${prod.nombre}</td>
            <td>$${prod.precio}</td>
            <td>${prod.cantidad}</td>
            <td><button class="btn-eliminar" data-id="${prod.id}">X</button></td>
        `;

        tbody.appendChild(fila);
    });
}

function eliminarProducto(e) {
    if(e.target.classList.contains('btn-eliminar')){
        const idProducto = Number(e.target.dataset.id);
        const producto = carrito.find(prod => prod.id === idProducto);

        if(producto) {
            if(producto.cantidad > 1) {
                producto.cantidad--;
            } else {
                carrito = carrito.filter(prod => prod.id !== idProducto);
            }
        }

        renderizarCarrito();
    }
}



document.addEventListener('DOMContentLoaded', iniciarApp);