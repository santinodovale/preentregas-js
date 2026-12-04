class Producto {
  constructor(id, nombre, precio, categoria) {
    this.id = id;
    this.nombre = nombre;
    this.precio = parseFloat(precio);
    this.categoria = categoria;
  }

  sumarIva() {
    return Math.round(this.precio * 1.21 * 100) / 100;
  }
}

let productos = [
  new Producto(1, "Canon EOS R50", 850, "Cámaras"),
  new Producto(2, "Sony Alpha a6400", 900, "Cámaras"),
  new Producto(3, "Nikon Z50", 750, "Cámaras"),
  new Producto(4, "Fujifilm X-S20", 1299, "Cámaras"),
  new Producto(5, "Canon EOS R6 Mark II", 2299, "Cámaras"),
  new Producto(6, "Sony Alpha a7 IV", 2499, "Cámaras"),
  new Producto(7, "Lente Canon 50mm f/1.8", 200, "Lentes"),
  new Producto(8, "Lente Sigma 35mm f/1.4", 700, "Lentes"),
  new Producto(9, "Lente Sony 85mm f/1.8", 598, "Lentes"),
  new Producto(10, "Lente Nikon Z 24-70mm f/4", 996, "Lentes"),
  new Producto(11, "Lente Tamron 28-75mm f/2.8", 899, "Lentes"),
  new Producto(12, "Lente Canon RF 16mm f/2.8", 299, "Lentes")
];

let proximoId = 13;
let categoriaActual = localStorage.getItem("categoriaSeleccionada") || "Todos";
localStorage.removeItem("categoriaSeleccionada");
let carrito = JSON.parse(localStorage.getItem("carritoTienda")) || [];

const navProductos = document.getElementById("nav-productos");
const navTodos = document.getElementById("nav-todos");
const navCamaras = document.getElementById("nav-camaras");
const navLentes = document.getElementById("nav-lentes");
const tituloCatalogo = document.getElementById("titulo-catalogo");
const contadorResultados = document.getElementById("contador-resultados");

const inputNombre = document.getElementById("input-nombre");
const inputPrecio = document.getElementById("input-precio");
const inputCategoria = document.getElementById("input-categoria");
const btnCrear = document.getElementById("btn-crear");
const inputBuscador = document.getElementById("input-buscador");
const contenedorProductos = document.getElementById("contenedor-productos");
const contadorCarrito = document.getElementById("contador-carrito");
const mensajeFeedback = document.getElementById("mensaje-feedback");

function actualizarContador() {
  contadorCarrito.textContent = carrito.length;
}

function mostrarMensaje(texto, esError) {
  mensajeFeedback.textContent = texto;
  mensajeFeedback.classList.remove("oculto", "error");
  if (esError) {
    mensajeFeedback.classList.add("error");
  }
}

function mostrarProductos(lista) {
  contenedorProductos.innerHTML = "";
  contadorResultados.textContent = lista.length + (lista.length === 1 ? " producto" : " productos");

  if (lista.length === 0) {
    contenedorProductos.innerHTML = `<p class="texto-vacio">No se encontraron productos.</p>`;
    return;
  }

  for (const producto of lista) {
    const fila = document.createElement("div");
    fila.className = "item-fila";
    fila.innerHTML = `
      <div class="item-info">
        <span class="etiqueta-cat">${producto.categoria}</span>
        <h3>${producto.nombre}</h3>
        <div class="bloque-precios">
          <span class="precio-neto">$${producto.precio} USD</span>
          <span class="precio-iva">Con IVA: $${producto.sumarIva()} USD</span>
        </div>
      </div>
    `;

    const btnAgregar = document.createElement("button");
    btnAgregar.textContent = "Agregar al carrito";
    btnAgregar.className = "btn-primario";
    btnAgregar.addEventListener("click", () => {
      carrito.push({
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio
      });
      localStorage.setItem("carritoTienda", JSON.stringify(carrito));
      actualizarContador();
      mostrarMensaje("Se agregó " + producto.nombre + " al carrito.", false);
    });

    fila.appendChild(btnAgregar);
    contenedorProductos.appendChild(fila);
  }
}

function aplicarFiltros() {
  const texto = inputBuscador.value.toLowerCase();
  let resultado = productos;

  if (categoriaActual !== "Todos") {
    resultado = resultado.filter((p) => p.categoria === categoriaActual);
  }

  if (texto !== "") {
    resultado = resultado.filter((p) => p.nombre.toLowerCase().includes(texto));
  }

  mostrarProductos(resultado);
}

function seleccionarCategoria(categoria, linkActivo, titulo) {
  categoriaActual = categoria;
  tituloCatalogo.textContent = titulo;

  navTodos.classList.remove("activo");
  navCamaras.classList.remove("activo");
  navLentes.classList.remove("activo");
  linkActivo.classList.add("activo");

  aplicarFiltros();
}

navProductos.addEventListener("click", (e) => {
  e.preventDefault();
  seleccionarCategoria("Todos", navTodos, "Catálogo Completo");
});

navTodos.addEventListener("click", (e) => {
  e.preventDefault();
  seleccionarCategoria("Todos", navTodos, "Catálogo Completo");
});

navCamaras.addEventListener("click", (e) => {
  e.preventDefault();
  seleccionarCategoria("Cámaras", navCamaras, "Cámaras");
});

navLentes.addEventListener("click", (e) => {
  e.preventDefault();
  seleccionarCategoria("Lentes", navLentes, "Lentes");
});

btnCrear.addEventListener("click", () => {
  const nombre = inputNombre.value;
  const precio = parseFloat(inputPrecio.value);
  const categoria = inputCategoria.value;

  if (nombre === "" || !(precio > 0)) {
    mostrarMensaje("Completa el nombre y un precio válido.", true);
    return;
  }

  const nuevo = new Producto(proximoId, nombre, precio, categoria);
  proximoId = proximoId + 1;
  productos.push(nuevo);

  inputNombre.value = "";
  inputPrecio.value = "";

  aplicarFiltros();
  mostrarMensaje("Se creó " + nombre + " en " + categoria + ".", false);
});

inputBuscador.addEventListener("keyup", aplicarFiltros);

actualizarContador();

if (categoriaActual === "Cámaras") {
  seleccionarCategoria("Cámaras", navCamaras, "Cámaras");
} else if (categoriaActual === "Lentes") {
  seleccionarCategoria("Lentes", navLentes, "Lentes");
} else {
  seleccionarCategoria("Todos", navTodos, "Catálogo Completo");
}