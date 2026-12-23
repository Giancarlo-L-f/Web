document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Reemplaza este número por el WhatsApp real:
  const numeroWhatsApp = "573022623978";

  const mensajeRapido = encodeURIComponent("Hola, quiero información sobre sus muebles.");

  const floatButton = document.getElementById("whatsappFloat");
  if (floatButton) {
    floatButton.href = `https://wa.me/${numeroWhatsApp}?text=${mensajeRapido}`;
  }

  const topWhatsapp = document.getElementById("topWhatsapp");
  if (topWhatsapp) {
    topWhatsapp.href = `https://wa.me/${numeroWhatsApp}?text=${mensajeRapido}`;
  }

  const collapse = document.getElementById("navMain");
  document.querySelectorAll("#navMain a").forEach(a => {
    a.addEventListener("click", (event) => {
      if (collapse && window.innerWidth < 1200 && collapse.classList.contains("show") && window.bootstrap) {
        const hash = a.getAttribute("href");
        const target = hash?.startsWith("#") && document.getElementById(hash.slice(1));
        if (target) {
          // Esperar a que se cierre el menú para calcular correctamente la posición.
          event.preventDefault();
          collapse.addEventListener("hidden.bs.collapse", () => {
            if (location.hash !== hash) history.pushState(null, "", hash);
            target.scrollIntoView({ block: "start" });
          }, { once: true });
        }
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


  document.querySelectorAll('[data-whatsapp-link="true"]').forEach((link) => {
    link.href = `https://wa.me/${numeroWhatsApp}?text=${mensajeRapido}`;
    link.target = "_blank";
    link.rel = "noopener";
  });

});
