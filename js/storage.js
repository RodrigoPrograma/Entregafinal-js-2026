
const KEY = "carrito";

export const guardarCarrito = (carrito) => {
  localStorage.setItem(KEY, JSON.stringify(carrito));
};

export const obtenerCarrito = () => {
  try {
    const datos = localStorage.getItem(KEY);
    const carrito = JSON.parse(datos);

    return Array.isArray(carrito) ? carrito : [];
  } catch (error) {
    console.error("Error al recuperar el carrito:", error);
    return [];
  }
};

export const vaciarCarritoStorage = () => {
  localStorage.removeItem(KEY);
};
