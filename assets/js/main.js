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


// Google Maps satelital: ubicaciones proporcionadas por Muebles La 6.
document.addEventListener("DOMContentLoaded", () => {
  const choice = document.getElementById("store-map-choice");
  const map = document.getElementById("store-map");
  const address = document.querySelector("#store-map-address span");
  const directions = document.getElementById("store-map-directions");
  const overview = document.getElementById("store-map-all");
  const status = document.getElementById("store-map-status");
  if (![choice,map,address,directions,overview,status].every(Boolean)) return;

  // Opcional: URL del iframe de un mapa público de Google My Maps (seis marcadores).
  const mapaGeneralPersonalizado = "";

  function showStore() {
    const option = choice.options[choice.selectedIndex];
    if (!option) return;
    const {lat,lng,address: locationAddress,directions: link} = option.dataset;
    address.textContent = locationAddress;
    directions.href = link;
    map.title = option.textContent.trim() + " en Google Maps, vista satelital";
    map.src = "https://maps.google.com/maps?q=" +
      encodeURIComponent(lat + "," + lng) + "&t=k&z=18&hl=es&output=embed";
    status.textContent = "Selecciona una sede para ver su ubicación exacta en vista satelital.";
  }

  choice.addEventListener("change", showStore);
  overview.addEventListener("click", () => {
    map.title = "Vista general de Santa Marta y Ciénaga";
    map.src = mapaGeneralPersonalizado ||
      "https://maps.google.com/maps?ll=11.128474%2C-74.228591&t=k&z=10&hl=es&output=embed";
    status.textContent = mapaGeneralPersonalizado
      ? "Mapa de las seis sedes. Selecciona un local para ver su ubicación de cerca."
      : "Vista general de Santa Marta y Ciénaga. Selecciona una sede para ver su marcador.";
  });
});
