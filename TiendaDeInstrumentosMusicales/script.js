// ==========================================
// DRUMTECH STORE
// Proyecto Final - Talento Tech
// ==========================================

// Archivo JSON con los productos
const URL_PRODUCTOS = "productos.json";

// Carrito
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Elementos del DOM
const contenedorProductos = document.getElementById("contenedorProductos");
const carritoHTML = document.getElementById("carrito");
const contadorCarrito = document.getElementById("contadorCarrito");
const totalCompra = document.getElementById("totalCompra");

// ===============================
// CARGAR PRODUCTOS
// ===============================

async function cargarProductos() {

    try {

        const respuesta = await fetch(URL_PRODUCTOS);

        const productos = await respuesta.json();

        mostrarProductos(productos);

    } catch (error) {

        console.error("Error al cargar productos:", error);

    }

}
// ===============================
// MOSTRAR PRODUCTOS
// ===============================

function mostrarProductos(productos) {

    contenedorProductos.innerHTML = "";

    productos.forEach(producto => {

        contenedorProductos.innerHTML += `

        <div class="col-lg-3 col-md-6">

            <div class="card h-100">

                <img src="${producto.imagen}"
                     class="card-img-top"
                     alt="${producto.nombre}">

                <div class="card-body d-flex flex-column">

                    <h5>${producto.nombre}</h5>

                    <p>${producto.categoria}</p>

                    <h4 class="text-success">

                        $${producto.precio}

                    </h4>

                    <button
                        class="btn btn-warning mt-auto"
                        onclick="agregarCarrito(${producto.id})">

                        Agregar al carrito

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}
// ===============================
// AGREGAR AL CARRITO
// ===============================

async function agregarCarrito(id){

    const respuesta = await fetch(URL_PRODUCTOS);

    const productos = await respuesta.json();

    const producto = productos.find(p => p.id === id);

    const existe = carrito.find(p => p.id === id);

    if(existe){

        existe.cantidad++;

    }else{

        producto.cantidad = 1;

        carrito.push(producto);

    }

    guardarCarrito();

    mostrarCarrito();

}
// ===============================
// GUARDAR CARRITO
// ===============================

function guardarCarrito(){

    localStorage.setItem(

        "carrito",

        JSON.stringify(carrito)

    );

}
// ===============================
// MOSTRAR CARRITO
// ===============================

function mostrarCarrito(){

    carritoHTML.innerHTML="";

    if(carrito.length===0){

        carritoHTML.innerHTML=`
        <p class="text-center">
            Tu carrito está vacío.
        </p>
        `;

        contadorCarrito.textContent=0;
        totalCompra.textContent=0;

        return;

    }

    let total=0;

    carrito.forEach(producto=>{

        total += producto.precio * producto.cantidad;

        carritoHTML.innerHTML += `

        <div class="d-flex justify-content-between align-items-center border-bottom py-3">

            <div>

                <h5>${producto.nombre}</h5>

                <p>

                    $${producto.precio}

                </p>

            </div>

            <div>

                <button
                class="btn btn-sm btn-secondary"
                onclick="restarCantidad(${producto.id})">

                -

                </button>

                <span class="mx-2">

                ${producto.cantidad}

                </span>

                <button
                class="btn btn-sm btn-success"
                onclick="sumarCantidad(${producto.id})">

                +

                </button>

            </div>

            <button

            class="btn btn-danger"

            onclick="eliminarProducto(${producto.id})">

            Eliminar

            </button>

        </div>

        `;

    });

    contadorCarrito.textContent = carrito.reduce(

        (total,item)=>total+item.cantidad,

        0

    );

    totalCompra.textContent = total.toFixed(2);

}
// ===============================
// ELIMINAR PRODUCTO
// ===============================

function eliminarProducto(id){

    carrito = carrito.filter(

        producto => producto.id !== id

    );

    guardarCarrito();

    mostrarCarrito();

}
// ===============================
// SUMAR
// ===============================

function sumarCantidad(id){

    const producto = carrito.find(

        p => p.id===id

    );

    producto.cantidad++;

    guardarCarrito();

    mostrarCarrito();

}
// ===============================
// RESTAR
// ===============================

function restarCantidad(id){

    const producto = carrito.find(

        p => p.id===id

    );

    if(producto.cantidad>1){

        producto.cantidad--;

    }else{

        eliminarProducto(id);

        return;

    }

    guardarCarrito();

    mostrarCarrito();

}
// ===============================
// INICIAR APP
// ===============================

mostrarCarrito();

cargarProductos();