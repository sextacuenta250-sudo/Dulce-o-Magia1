// ======================================================
// DULCE O MAGIA - Interacciones de la página
// IMPORTANTE: reemplaza el número de WhatsApp de abajo
// por el número real del emprendimiento, con indicativo.
// Ejemplo Colombia: 573001234567 (sin +, espacios ni guiones).
// ======================================================

const WHATSAPP_NUMBER = "573000000000"; // CAMBIAR por el número real

// Menú adaptable para celulares
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    });
  });
}

// Año automático en el pie de página
const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Formulario: prepara un mensaje y abre WhatsApp.
// La reserva solo queda confirmada cuando el negocio responde.
const reservationForm = document.querySelector("#reservation-form");
const feedback = document.querySelector("#form-feedback");

if (reservationForm) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (WHATSAPP_NUMBER === "573000000000") {
      feedback.textContent = "Antes de recibir pedidos, configura el número real de WhatsApp en script.js.";
      return;
    }

    const formData = new FormData(reservationForm);
    const name = formData.get("name").trim();
    const phone = formData.get("phone").trim();
    const flavor = formData.get("flavor");
    const quantity = formData.get("quantity");
    const address = formData.get("address").trim();
    const notes = formData.get("notes").trim();

    const message = [
      "¡Hola, Dulce o Magia! Quiero consultar/reservar un pedido.",
      "",
      `Nombre: ${name}`,
      `Mi número de contacto: ${phone}`,
      `Sabor: ${flavor}`,
      `Cantidad: ${quantity}`,
      `Dirección de entrega: ${address}`,
      `Información adicional: ${notes || "Ninguna"}`,
      "",
      "Por favor, confírmenme disponibilidad y detalles. ¡Gracias!"
    ].join("\n");

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank", "noopener,noreferrer");
    feedback.textContent = "Se preparó tu mensaje. En WhatsApp podrás revisarlo y enviarlo.";
  });
}

// Enlace de Instagram: reemplaza # por la dirección real del perfil.
const instagramLink = document.querySelector(".instagram-link");
if (instagramLink) {
  instagramLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Configura el enlace de Instagram en index.html antes de publicar la página.");
  });
}
