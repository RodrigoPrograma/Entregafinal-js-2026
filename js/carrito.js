
import {
  eliminarProducto,
  vaciarCarrito,
  cambiarCantidad,
  calcularTotal,
  calcularCantidad
} from "./usarCarrito.js";

import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./contador.js";

const formatoMoneda = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS"
});

const crearElemento = (etiqueta, clase, texto) => {
  const elemento = document.createElement(etiqueta);

  if (clase) elemento.className = clase;

  if (texto !== undefined) {
    elemento.textContent = texto;
  }

  return elemento;
};

const crearBoton = (texto, clase, accion, etiqueta) => {
  const boton = crearElemento(
    "button",
    `btn ${clase}`,
    texto
  );

  boton.type = "button";

  if (etiqueta) {
    boton.setAttribute("aria-label", etiqueta);
  }

  boton.addEventListener("click", accion);

  return boton;
};

const crearControlCantidad = (producto) => {
  const controles = crearElemento(
    "div",
    "control-cantidad"
  );

  const disminuir = crearBoton(
    "−",
    "btn-cantidad",
    () => {
      cambiarCantidad(producto.id, -1);
      renderizarCarrito();
    },
    `Disminuir cantidad de ${producto.nombre}`
  );

  const cantidad = crearElemento(
    "span",
    "cantidad",
    producto.cantidad
  );

  const aumentar = crearBoton(
    "+",
    "btn-cantidad",
    () => {
      cambiarCantidad(producto.id, 1);
      renderizarCarrito();
    },
    `Aumentar cantidad de ${producto.nombre}`
  );

  controles.append(disminuir, cantidad, aumentar);

  return controles;
};

const crearTarjetaProducto = (producto) => {
  const tarjeta = crearElemento(
    "article",
    "card card-carrito"
  );

  const img = crearElemento("img", "imagen-carrito");
  img.src = `../${producto.img}`;
  img.alt = producto.nombre;
  img.loading = "lazy";

  const informacion = crearElemento(
    "div",
    "info-producto"
  );

  const titulo = crearElemento(
    "h3",
    "titulo-producto",
    producto.nombre
  );

  const precio = crearElemento(
    "p",
    "precio-unitario",
    `${formatoMoneda.format(producto.precio)} por unidad`
  );

  const subtotal = crearElemento(
    "p",
    "subtotal-producto",
    formatoMoneda.format(
      producto.precio * producto.cantidad
    )
  );

  const controles = crearControlCantidad(producto);

  const eliminar = crearBoton(
    "Eliminar",
    "btn-eliminar-carrito",
    () => {
      eliminarProducto(producto.id);
      renderizarCarrito();
    },
    `Eliminar ${producto.nombre} del carrito`
  );

  informacion.append(titulo, precio);

  tarjeta.append(
    img,
    informacion,
    controles,
    subtotal,
    eliminar
  );

  return tarjeta;
};

const crearMensajeVacio = () => {
  const contenedor = crearElemento(
    "div",
    "carrito-vacio"
  );

  const titulo = crearElemento(
    "h2",
    "mensaje-carrito-vacio",
    "Tu carrito está vacío 🛒"
  );

  const descripcion = crearElemento(
    "p",
    "descripcion-carrito-vacio",
    "Descubrí nuestras especialidades artesanales."
  );

  const enlace = crearElemento(
    "a",
    "btn border-radius",
    "Ver productos"
  );

  enlace.href = "./productos.html";

  contenedor.append(titulo, descripcion, enlace);

  return contenedor;
};

const crearResumenCarrito = (carrito) => {
  const resumen = crearElemento(
    "div",
    "resumen-carrito"
  );

  const titulo = crearElemento(
    "h2",
    "titulo-resumen",
    "Resumen de compra"
  );

  const cantidad = crearElemento(
    "p",
    "cantidad-productos",
    `Unidades: ${calcularCantidad(carrito)}`
  );

  const total = crearElemento(
    "p",
    "total-carrito",
    `Total: ${formatoMoneda.format(calcularTotal(carrito))}`
  );

  resumen.append(titulo, cantidad, total);

  return resumen;
};

const confirmarVaciado = async () => {
  let confirmado;

  if (typeof window.Swal !== "undefined") {
    const resultado = await window.Swal.fire({
      title: "¿Vaciar carrito?",
      text: "Se eliminarán todos los productos.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, vaciar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#C97B62"
    });

    confirmado = resultado.isConfirmed;

  } else {
    confirmado = window.confirm(
      "¿Querés vaciar el carrito?"
    );
  }

  if (!confirmado) return;

  vaciarCarrito();
  renderizarCarrito();
};

const renderizarCarrito = () => {
  const carrito = obtenerCarrito();

  actualizarContador(carrito);

  const contenedor = document.getElementById(
    "contenedor-carrito"
  );

  const acciones = document.getElementById(
    "acciones-carrito"
  );

  const resumen = document.getElementById(
    "resumen-carrito"
  );

  if (!contenedor || !acciones || !resumen) return;

  contenedor.replaceChildren();
  acciones.replaceChildren();
  resumen.replaceChildren();

  if (!carrito.length) {
    contenedor.appendChild(crearMensajeVacio());
    return;
  }

  const fragmento = document.createDocumentFragment();

  carrito.forEach((producto) => {
    fragmento.appendChild(
      crearTarjetaProducto(producto)
    );
  });

  contenedor.appendChild(fragmento);

  resumen.appendChild(
    crearResumenCarrito(carrito)
  );

  const btnVaciar = crearBoton(
    "Vaciar carrito",
    "btn-vaciar-carrito",
    confirmarVaciado
  );

  acciones.appendChild(btnVaciar);
};

document.addEventListener(
  "DOMContentLoaded",
  renderizarCarrito
);
