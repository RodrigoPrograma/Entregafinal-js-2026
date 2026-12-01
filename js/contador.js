
import { calcularCantidad } from "./usarCarrito.js";

export const actualizarContador = (carrito) => {
  const contador = document.getElementById(
    "contador-carrito"
  );

  if (!contador) return;

  const cantidad = calcularCantidad(carrito);

  contador.textContent = cantidad || "";
};

export const mostrarMensaje = (texto) => {
  if (typeof window.Swal !== "undefined") {
    window.Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: texto,
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true
    });

    return;
  }

  alert(texto);
};
