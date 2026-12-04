class Producto {
  constructor(id, nombre, precio, stock, categoria) {
    this.id = id;
    this.nombre = nombre;
    this.precio = parseFloat(precio);
    this.stock = parseInt(stock);
    this.categoria = categoria;
  }

  sumarIva() {
    return this.precio * 1.21;
  }

  mostrarPrecioConIva() {
    const precioConIva = this.sumarIva();
    console.log("Cálculo de IVA para " + this.nombre + ": $" + precioConIva + " USD");
    return precioConIva;
  }

  vender(cantidad) {
    if (this.stock >= cantidad) {
      this.stock = this.stock - cantidad;
      console.log("Venta realizada de " + cantidad + " unidad(es) de " + this.nombre + ". Stock restante: " + this.stock);
      return true;
    } else {
      console.log("Intento de venta fallido para " + this.nombre + ". Stock insuficiente (" + this.stock + " disponibles)");
      return false;
    }
  }

  aplicarDescuento(porcentaje) {
    let descuento = (this.precio * porcentaje) / 100;
    this.precio = this.precio - descuento;
    console.log("Descuento del " + porcentaje + "% aplicado a " + this.nombre + ". Nuevo precio: $" + this.precio + " USD");
  }
}

const catalogoTienda = [
  new Producto(1, "Canon EOS R50", 850, 5, "Cámaras"),
  new Producto(2, "Sony Alpha a6400", 900, 3, "Cámaras"),
  new Producto(3, "Nikon Z50", 750, 4, "Cámaras"),
  new Producto(4, "Lente Canon 50mm f/1.8", 200, 10, "Objetivos"),
  new Producto(5, "Lente Sigma 35mm f/1.4", 700, 2, "Objetivos")
];

for (const producto of catalogoTienda) {
  producto.mostrarPrecioConIva();
}

const carrito = [];

function formatearListaProductos(lista) {
  const lineas = lista.map((producto) => {
    return producto.id + ". " + producto.nombre + 
           " [" + producto.categoria + "] | Precio: $" + producto.precio + 
           " USD (c/IVA: $" + producto.sumarIva() + ") | Stock: " + producto.stock;
  });

  let textoFinal = "";
  for (const linea of lineas) {
    textoFinal = textoFinal + linea + "\n";
  }
  return textoFinal;
}

function mostrarResumenCarrito() {
  if (carrito.length === 0) {
    alert("Tu carrito de compras está vacío.");
    console.log("Consulta de carrito: vacío.");
  } else {
    const lineasCarrito = carrito.map((item) => {
      const subtotal = item.producto.sumarIva() * item.cantidad;
      return "- " + item.producto.nombre + " x" + item.cantidad + " -> Subtotal c/IVA: $" + subtotal + " USD";
    });

    let textoCarrito = "";
    for (const linea of lineasCarrito) {
      textoCarrito = textoCarrito + linea + "\n";
    }

    const total = carrito.reduce((acumulador, item) => {
      return acumulador + (item.producto.sumarIva() * item.cantidad);
    }, 0);

    console.log("Total calculado en carrito con reduce: $" + total + " USD");
    alert("--- RESUMEN DE TU CARRITO ---\n\n" + textoCarrito + "\nTOTAL COMPRA (con IVA): $" + total + " USD");
  }
}

const nombreUsuario = prompt("¡Bienvenido a la Tienda de Cámaras! ¿Cuál es tu nombre?");
let continuar = true;

while (continuar) {
  let opcion = prompt(
    "Hola " + nombreUsuario + ", elige una opción:\n\n" +
    "1. Ver catálogo completo y comprar por ID\n" +
    "2. Filtrar catálogo por categoría o presupuesto\n" +
    "3. Ver carrito y total acumulado\n" +
    "4. Finalizar compra y salir (o escribe ESC)"
  );

  if (opcion === null || opcion === "4" || opcion.toUpperCase() === "ESC") {
    continuar = false;
    alert("Gracias por visitar la tienda, " + nombreUsuario + ". ¡Hasta pronto!");
    break;
  }

  if (opcion === "1") {
    const disponibles = catalogoTienda.filter((p) => p.stock > 0);
    console.log("Productos filtrados con stock disponible:", disponibles);

    const mensaje = "--- CATÁLOGO DISPONIBLE ---\n\n" + formatearListaProductos(disponibles) + "\nIngresa el ID del producto que deseas comprar:";
    const entradaId = prompt(mensaje);

    if (entradaId !== null && entradaId !== "") {
      const idSeleccionado = parseInt(entradaId);
      const productoEncontrado = catalogoTienda.find((p) => p.id === idSeleccionado);
      console.log("Resultado de búsqueda por ID con find:", productoEncontrado);

      if (productoEncontrado !== undefined) {
        const entradaCantidad = prompt("¿Cuántas unidades de '" + productoEncontrado.nombre + "' deseas?");
        const cantidad = parseInt(entradaCantidad);

        if (cantidad > 0) {
          const ventaExitosa = productoEncontrado.vender(cantidad);

          if (ventaExitosa) {
            carrito.push({ producto: productoEncontrado, cantidad: cantidad });
            alert("Se agregaron " + cantidad + " unidad(es) de '" + productoEncontrado.nombre + "' al carrito.");
          } else {
            alert("Stock insuficiente. Solo quedan " + productoEncontrado.stock + " unidad(es) disponibles.");
          }
        } else {
          alert("Cantidad no válida.");
        }
      } else {
        alert("No existe ningún producto con el ID ingresado.");
      }
    }

  } else if (opcion === "2") {
    const tipoFiltro = prompt(
      "¿Cómo deseas filtrar el catálogo?\n\n" +
      "1. Por categoría (Cámaras / Objetivos)\n" +
      "2. Por precio máximo (sin IVA)"
    );

    if (tipoFiltro === "1") {
      const catBuscada = prompt("Ingresa la categoría (Cámaras o Objetivos):");
      if (catBuscada !== null && catBuscada !== "") {
        const filtrados = catalogoTienda.filter((p) => p.categoria.toLowerCase() === catBuscada.toLowerCase());
        console.log("Resultado de filter por categoría (" + catBuscada + "):", filtrados);

        if (filtrados.length > 0) {
          alert("--- PRODUCTOS EN CATEGORÍA: " + catBuscada.toUpperCase() + " ---\n\n" + formatearListaProductos(filtrados));
        } else {
          alert("No se encontraron productos en la categoría '" + catBuscada + "'.");
        }
      }

    } else if (tipoFiltro === "2") {
      const entradaMax = prompt("Ingresa tu presupuesto máximo en USD (sin IVA):");
      const precioMax = parseFloat(entradaMax);

      if (precioMax > 0) {
        const dentroPresupuesto = catalogoTienda.filter((p) => p.precio <= precioMax);
        console.log("Resultado de filter por precio <= $" + precioMax + ":", dentroPresupuesto);

        if (dentroPresupuesto.length > 0) {
          alert("--- PRODUCTOS HASTA $" + precioMax + " USD ---\n\n" + formatearListaProductos(dentroPresupuesto));
        } else {
          alert("No hay productos disponibles dentro de ese presupuesto.");
        }
      } else {
        alert("Ingresa un monto numérico válido.");
      }
    }

  } else if (opcion === "3") {
    mostrarResumenCarrito();

  } else {
    alert("Opción no válida. Inténtalo de nuevo.");
  }
}

mostrarResumenCarrito();