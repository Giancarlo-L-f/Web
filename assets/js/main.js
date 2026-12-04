document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  // Reemplaza este número por el WhatsApp real:
  const numeroWhatsApp = "573000000000";

  const mensajeRapido = encodeURIComponent("Hola, quiero información sobre sus muebles.");

  const floatButton = document.getElementById("whatsappFloat");
  if (floatButton) {
    floatButton.href = `https://wa.me/${numeroWhatsApp}?text=${mensajeRapido}`;
  }

  const topWhatsapp = document.getElementById("topWhatsapp");
  if (topWhatsapp) {
    topWhatsapp.href = `https://wa.me/${numeroWhatsApp}?text=${mensajeRapido}`;
  }

  const quoteForm = document.getElementById("quoteForm");
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const tipo = document.getElementById("tipoCliente").value;
    const ciudad = document.getElementById("ciudad").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    const texto = encodeURIComponent(
      `Hola, soy ${nombre}.\n` +
      `Teléfono: ${telefono}\n` +
      `Tipo de cliente: ${tipo}\n` +
      `Ciudad: ${ciudad}\n\n` +
      `Quiero cotizar:\n${mensaje}`
    );

    window.open(`https://wa.me/${numeroWhatsApp}?text=${texto}`, "_blank", "noopener");
  });

  const collapse = document.getElementById("navMain");
  document.querySelectorAll("#navMain a").forEach(a => {
    a.addEventListener("click", () => {
      if (window.innerWidth < 1200 && collapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    });
  });


// Video modal interactivo
const videoModal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");

if (videoModal && modalVideo) {
  videoModal.addEventListener("show.bs.modal", (event) => {
    const button = event.relatedTarget;
    const videoSrc = button?.getAttribute("data-video");

    if (videoSrc) {
      modalVideo.src = videoSrc;
      modalVideo.load();
      modalVideo.play().catch(() => {});
    }
  });

  videoModal.addEventListener("hidden.bs.modal", () => {
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
  });
}

});
