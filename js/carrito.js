let carrito = JSON.parse(localStorage.getItem("carritoTienda")) || [];

const contenedorCarrito = document.getElementById("contenedor-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");
const btnVaciar = document.getElementById("btn-vaciar");
const mensajeFeedback = document.getElementById("mensaje-feedback");

const navProductosCarrito = document.getElementById("nav-productos-carrito");
const navTodosCarrito = document.getElementById("nav-todos-carrito");
const navCamarasCarrito = document.getElementById("nav-camaras-carrito");
const navLentesCarrito = document.getElementById("nav-lentes-carrito");

function irACategoria(categoria) {
  localStorage.setItem("categoriaSeleccionada", categoria);
}

navProductosCarrito.addEventListener("click", () => irACategoria("Todos"));
navTodosCarrito.addEventListener("click", () => irACategoria("Todos"));
navCamarasCarrito.addEventListener("click", () => irACategoria("Cámaras"));
navLentesCarrito.addEventListener("click", () => irACategoria("Lentes"));

function actualizarContador() {
  contadorCarrito.textContent = carrito.length;
}

function mostrarMensaje(texto) {
  mensajeFeedback.textContent = texto;
  mensajeFeedback.classList.remove("oculto");
}

function mostrarCarrito() {
  contenedorCarrito.innerHTML = "";
  actualizarContador();

  if (carrito.length === 0) {
    contenedorCarrito.innerHTML = `<p class="texto-vacio">El carrito está vacío.</p>`;
    totalCarrito.textContent = "$0 USD";
    return;
  }

  let total = 0;

  for (let i = 0; i < carrito.length; i++) {
    const item = carrito[i];
    const precioConIva = Math.round(item.precio * 1.21 * 100) / 100;
    total = total + precioConIva;

    const fila = document.createElement("div");
    fila.className = "item-fila";
    fila.innerHTML = `
      <div class="item-info">
        <h3>${item.nombre}</h3>
        <span class="precio-iva">Precio neto: $${item.precio} USD — Con IVA: $${precioConIva} USD</span>
      </div>
    `;

    const btnQuitar = document.createElement("button");
    btnQuitar.textContent = "Quitar";
    btnQuitar.className = "btn-eliminar";
    btnQuitar.addEventListener("click", () => {
      carrito.splice(i, 1);
      localStorage.setItem("carritoTienda", JSON.stringify(carrito));
      mostrarCarrito();
      mostrarMensaje("Producto eliminado del carrito.");
    });

    fila.appendChild(btnQuitar);
    contenedorCarrito.appendChild(fila);
  }

  const totalRedondeado = Math.round(total * 100) / 100;
  totalCarrito.textContent = "$" + totalRedondeado + " USD";
}

btnVaciar.addEventListener("click", () => {
  carrito = [];
  localStorage.setItem("carritoTienda", JSON.stringify(carrito));
  mostrarCarrito();
  mostrarMensaje("Se vació el carrito.");
});

mostrarCarrito();