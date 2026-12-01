
import { obtenerCarrito } from "./storage.js";
import { agregarAlCarrito } from "./usarCarrito.js";
import {
  actualizarContador,
  mostrarMensaje
} from "./contador.js";

const formatoMoneda = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS"
});

const crearTarjetaProducto = (producto) => {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("card", "card-producto");

  const img = document.createElement("img");
  img.src = `../${producto.img}`;
  img.alt = producto.nombre;
  img.loading = "lazy";

  const titulo = document.createElement("h3");
  titulo.textContent = producto.nombre;

  const descripcion = document.createElement("p");
  descripcion.textContent = producto.descripcion;

  const precio = document.createElement("p");
  precio.classList.add("precio-producto");
  precio.textContent = formatoMoneda.format(producto.precio);

  const boton = document.createElement("button");
  boton.type = "button";
  boton.classList.add("btn", "border-radius");
  boton.textContent = "Agregar al carrito";

  boton.addEventListener("click", () => {
    const carrito = agregarAlCarrito(producto);

    actualizarContador(carrito);

    mostrarMensaje(
      `${producto.nombre} agregado al carrito`
    );
  });

  tarjeta.append(
    img,
    titulo,
    descripcion,
    precio,
    boton
  );

  return tarjeta;
};

const renderizarProductos = async () => {
  const contenedor = document.getElementById(
    "contenedor-tarjetas"
  );

  if (!contenedor) return;

  contenedor.textContent = "Cargando productos...";

  try {
    const response = await fetch(
      "../data/productos.json"
    );

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const productos = await response.json();

    if (!Array.isArray(productos)) {
      throw new Error("Formato de catálogo inválido");
    }

    if (!productos.length) {
      contenedor.textContent = "No hay productos disponibles.";
      return;
    }

    const fragmento = document.createDocumentFragment();

    productos.forEach((producto) => {
      fragmento.appendChild(
        crearTarjetaProducto(producto)
      );
    });

    contenedor.replaceChildren(fragmento);

  } catch (error) {
    console.error("Error al cargar productos:", error);

    contenedor.textContent =
      "No pudimos cargar los productos. Intentá nuevamente.";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  actualizarContador(obtenerCarrito());
  renderizarProductos();
});
