let contadorDeProductos = 0;                                // Contador numérico
let botonesAgregar = document.querySelectorAll('.order-btn'); // Todos los botones
let mensajeToast = document.getElementById('toast');        // Elemento del toast
let spanContador = document.getElementById('cart-count');   // Span que muestra el número

function agregarProducto() {
contadorDeProductos = contadorDeProductos + 1; // Incrementar el contador
spanContador.textContent = contadorDeProductos;// Agregar el evento a cada botón
mensajeToast.classList.add('show'); // Mostrar el toast
setTimeout(function() {
    mensajeToast.classList.remove('show');
}, 3000);
}

for (let i = 0; i < botonesAgregar.length; i++) {
    botonesAgregar[i].addEventListener('click', agregarProducto);
}