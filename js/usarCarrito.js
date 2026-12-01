
import {
  obtenerCarrito,
  guardarCarrito,
  vaciarCarritoStorage
} from "./storage.js";

export const agregarAlCarrito = (producto) => {
  const carrito = obtenerCarrito();

  const existente = carrito.find(
    (item) => item.id === producto.id
  );

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      cantidad: 1
    });
  }

  guardarCarrito(carrito);

  return carrito;
};

export const eliminarProducto = (id) => {
  const carrito = obtenerCarrito().filter(
    (producto) => producto.id !== id
  );

  guardarCarrito(carrito);

  return carrito;
};

export const cambiarCantidad = (id, variacion) => {
  const carrito = obtenerCarrito();

  const producto = carrito.find(
    (item) => item.id === id
  );

  if (!producto) return carrito;

  producto.cantidad += variacion;

  const carritoActualizado = carrito.filter(
    (item) => item.cantidad > 0
  );

  guardarCarrito(carritoActualizado);

  return carritoActualizado;
};

export const vaciarCarrito = () => {
  vaciarCarritoStorage();

  return [];
};

export const calcularTotal = (carrito) => {
  return carrito.reduce(
    (total, producto) =>
      total + producto.precio * producto.cantidad,
    0
  );
};

export const calcularCantidad = (carrito) => {
  return carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );
};
