// ==========================================
// 01. VÍDEO
// ==========================================

window.addEventListener("load", () => {
  const videoHero = document.getElementById("heroVideo");
  const secaoHero = document.querySelector(".hero");

  if (videoHero) {
    videoHero.src = "./assets/video/video (4).webm";
    videoHero.muted = true;
    videoHero.loop = true;
    videoHero.playsInline = true;
    videoHero.style.opacity = "0";
    videoHero.style.transition = "opacity 0.5s ease";

    videoHero.addEventListener("canplaythrough", () => {
      videoHero.style.opacity = "1";
    });

    videoHero.play().catch(() => {});
  } else if (secaoHero) {
    const video = document.createElement("video");
    video.src = "./assets/video/video (4).webm";
    video.controls = false;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.style.maxWidth = "100%";
    video.style.display = "block";
    video.style.opacity = "0";

    video.addEventListener("canplaythrough", () => {
      video.style.opacity = "1";
    });

    secaoHero.appendChild(video);
    video.play().catch(() => {});
  }
});

// ==========================================
// 02. MENU RESPONSIVO
// ==========================================

const botaoMenu = document.querySelector(".menu-toggle");
const menuLinks = document.querySelector(".nav-links");

if (botaoMenu && menuLinks) {
  const iconeMenu = botaoMenu.querySelector("i");

  botaoMenu.addEventListener("click", () => {
    const aberto = menuLinks.classList.toggle("ativo");
    if (iconeMenu) {
      iconeMenu.classList.toggle("bx-menu", !aberto);
      iconeMenu.classList.toggle("bx-x", aberto);
    }
  });

  menuLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuLinks.classList.remove("ativo");
      if (iconeMenu) {
        iconeMenu.classList.add("bx-menu");
        iconeMenu.classList.remove("bx-x");
      }
    });
  });
}

// ==========================================
// 03. SWIPER - SERVIÇOS
// ==========================================

const servicesSwiper = new Swiper(".services-swiper", {
  slidesPerView: 1,
  spaceBetween: 24,
  loop: true,
  autoplay: {
    delay: 8000,
    disableOnInteraction: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});

// ==========================================
// 04. SCROLLREVEAL - ANIMAÇÕES
// ==========================================

if (typeof ScrollReveal === "function") {
  ScrollReveal().reveal(".hero-titulo", {
    duration: 1500,
    distance: "20%",
    origin: "left",
    opacity: 0,
    scale: 0.95,
    easing: "ease-in-out",
    reset: true,
    interval: 100,
  });

  ScrollReveal().reveal(".hero p", {
    duration: 1500,
    distance: "20%",
    origin: "right",
    opacity: 0,
    scale: 0.95,
    easing: "ease-in-out",
    reset: true,
    interval: 100,
  });

  ScrollReveal().reveal(".cta-button", {
    duration: 2000,
    distance: "20%",
    origin: "bottom",
    opacity: 0,
    easing: "ease-in-out",
    reset: true,
    interval: 100,
  });

  ScrollReveal().reveal(".section-title", {
    duration: 2000,
    distance: "20%",
    origin: "bottom",
    opacity: 0,
    easing: "ease-in-out",
    reset: true,
    interval: 100,
  });

  ScrollReveal().reveal(".swiper", {
    duration: 2000,
    distance: "20%",
    origin: "right",
    opacity: 0,
    easing: "ease-in-out",
    reset: true,
    interval: 100,
  });

  ScrollReveal().reveal(".titulo-secao", {
    duration: 2000,
    distance: "20%",
    origin: "bottom",
    opacity: 0,
    easing: "ease-in-out",
    reset: true,
    interval: 100,
  });

  ScrollReveal().reveal(".contato-grupo", {
    duration: 1500,
    distance: "10%",
    origin: "left",
    opacity: 0,
    easing: "ease-in-out",
    reset: true,
    interval: 100,
  });

  ScrollReveal().reveal(".contato-acoes", {
    duration: 2000,
    distance: "10%",
    origin: "left",
    opacity: 0,
    easing: "ease-in-out",
    reset: true,
    interval: 100,
  });

  ScrollReveal().reveal(".mapa", {
    duration: 2000,
    distance: "20%",
    origin: "right",
    opacity: 0,
    easing: "ease-in-out",
    reset: true,
    interval: 100,
  });
}

// ==========================================
// 05. FALLBACK MODAL CAL.COM (SWIPER LOOP)
// ==========================================

document.addEventListener("click", (evento) => {
  const botaoAgendar = evento.target.closest("[data-cal-link]");
  if (!botaoAgendar) return;

  const linkCal = botaoAgendar.getAttribute("data-cal-link");
  const configBruta = botaoAgendar.getAttribute("data-cal-config");
  let configCal = { layout: "month_view" };

  if (configBruta) {
    try {
      configCal = JSON.parse(configBruta);
    } catch (erro) {
      configCal = { layout: "month_view" };
    }
  }

  if (typeof window.Cal === "function") {
    window.Cal("modal", {
      calLink: linkCal,
      config: configCal,
    });
  }
});

const CACHE_NAME = "beleza-estilo-v1";
const ARQUIVOS_PARA_CACHE = ["./", "./index.html"];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARQUIVOS_PARA_CACHE)),
  );
});

self.addEventListener("fetch", (evento) => {
  evento.respondWith(
    fetch(evento.request).catch(() => caches.match(evento.request)),
  );
});
