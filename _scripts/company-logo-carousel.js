const companyLogos = [
  { file: "Cavelier.webp", name: "Cavelier Abogados" },
  { file: "Glauser.webp", name: "Glauser" },
  { file: "Haceb.webp", name: "Haceb" },
  { file: "Indyon.webp", name: "Indyon" },
  { file: "LogoMerey.webp", name: "Merey" },
  { file: "titularizadora.webp", name: "Titularizadora Colombiana" },
  { file: "Banco_Pichincha_nuevo.webp", name: "Banco Pichincha" },
  { file: "MIC.webp", name: "MIC" },
  { file: "Movies-white.webp", name: "Movies", light: true },
  { file: "adidas.webp", name: "adidas" },
  { file: "AEA-Imagotipo.webp", name: "Ayuda en Acción Colombia" },
  { file: "LOGO-HTC.webp", name: "HomeTech Colombia" },
  { file: "avvio.webp", name: "Avvio" },
  { file: "abbvie-logo-header.svg", name: "abbvie" },
  { file: "calzacosta.svg", name: "Calzacosta" },
  { file: "logo-kumbre.webp", name: "Kumbre" },
  { file: "sergio-arboleda.webp", name: "Universidad Sergio Arboleda" },
  { file: "Cavelier.webp", name: "Cavelier" },
  { file: "cemex.webp", name: "Cemex" },
  { file: "colombina.webp", name: "Colombina" },
  { file: "ecoquim-LOGOTIPO.webp", name: "Ecoquim" },
  { file: "farmacias-pasteur.webp", name: "Farmacias Pasteur" },
  { file: "fuego.webp", name: "Fuego Entretenimiento" },
  { file: "gilead.webp", name: "Gilead", light: true },
  { file: "honda-motos.webp", name: "Honda Motos" },
  { file: "logo-zalemto.webp", name: "Zalemto Studios" },
  { file: "logoBlacksip.webp", name: "BlackSip" },
  { file: "tucarro.webp", name: "MercadoLibre Tu Carro" },
  { file: "neoris-epam-white.webp", name: "EPAM Neoris", light: true },
  { file: "northstar.webp", name: "NorthStar" },
  { file: "pasteur.webp", name: "Pasteur" },
  { file: "pgd.webp", name: "Publicis Global Delivery", light: true },
  { file: "reebok.webp", name: "Reebok" },
  { file: "rinvoq.webp", name: "Rinvoq" },
  { file: "serotav.webp", name: "Sero Taller Audiovisual" },
  { file: "supernus.webp", name: "Supernus" },
  { file: "tucarro.webp", name: "TuCarro" },
  { file: "Vivanda.webp", name: "Vivanda" },
  { file: "wunderman.webp", name: "Wunderman Thompson" }
];

const logoTrack = document.querySelector(".empresas__track");
const logoViewport = document.querySelector(".empresas__viewport");
const logoCarousel = document.querySelector(".empresas");

if (logoTrack && logoViewport) {
  const createLogoGroup = (isDuplicate) => {
    const group = document.createElement("ul");
    group.className = "empresas__group";

    if (isDuplicate) {
      group.setAttribute("aria-hidden", "true");
    }

    companyLogos.forEach((logo) => {
      const item = document.createElement("li");
      item.className = logo.light
        ? "empresas__item empresas__item--light"
        : "empresas__item";

      const image = document.createElement("img");
      image.src = `./_media/empresas/${logo.file}`;
      image.alt = isDuplicate ? "" : logo.name;
      image.loading = "lazy";
      image.decoding = "async";
      image.draggable = false;

      item.appendChild(image);
      group.appendChild(item);
    });

    return group;
  };

  logoTrack.append(createLogoGroup(false), createLogoGroup(true));

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Velocidad aprox (150s sobre el bucle)
  const SPEED_PX_PER_SEC = 28;

  let isVisible = true;
  let isPointerDown = false;
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let resumeTimer = null;
  let lastFrameTime = 0;
  let rafId = null;

  const getLoopWidth = () => {
    const firstGroup = logoTrack.querySelector(".empresas__group");
    if (firstGroup && firstGroup.getBoundingClientRect().width > 0) {
      return firstGroup.getBoundingClientRect().width;
    }
    return logoTrack.scrollWidth / 2;
  };

  const normalizeScroll = () => {
    const loopWidth = getLoopWidth();
    if (loopWidth <= 0) return;

    if (logoViewport.scrollLeft >= loopWidth) {
      logoViewport.scrollLeft -= loopWidth;
    } else if (logoViewport.scrollLeft < 0) {
      logoViewport.scrollLeft += loopWidth;
    }
  };

  const clearResumeTimer = () => {
    if (resumeTimer) {
      window.clearTimeout(resumeTimer);
      resumeTimer = null;
    }
  };

  const scheduleResume = (delayMs = 300) => {
    clearResumeTimer();
    resumeTimer = window.setTimeout(() => {
      isPointerDown = false;
      isDragging = false;
      logoViewport.classList.remove("is-dragging");
      logoTrack.classList.remove("is-paused");
      lastFrameTime = performance.now();
    }, delayMs);
  };

  const tick = (now) => {
    if (!lastFrameTime) lastFrameTime = now;
    const dt = Math.min((now - lastFrameTime) / 1000, 0.1);
    lastFrameTime = now;

    const shouldAutoScroll =
      isVisible &&
      !isPointerDown &&
      !isDragging &&
      !resumeTimer &&
      !prefersReducedMotion.matches;

    if (shouldAutoScroll) {
      const loopWidth = getLoopWidth();
      if (loopWidth > 0) {
        logoViewport.scrollLeft += SPEED_PX_PER_SEC * dt;
        normalizeScroll();
      }
    }

    rafId = window.requestAnimationFrame(tick);
  };

  logoViewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    clearResumeTimer();
    isPointerDown = true;
    startX = event.clientX;
    startScrollLeft = logoViewport.scrollLeft;
    logoTrack.classList.add("is-paused");

    if (event.pointerType === "mouse") {
      isDragging = true;
      logoViewport.classList.add("is-dragging");
      logoViewport.setPointerCapture(event.pointerId);
    }
  });

  logoViewport.addEventListener("pointermove", (event) => {
    if (!isPointerDown || !isDragging || event.pointerType !== "mouse") return;
    const dx = event.clientX - startX;
    logoViewport.scrollLeft = startScrollLeft - dx;
    normalizeScroll();
  });

  const endPointerInteraction = (event) => {
    if (!isPointerDown) return;
    if (
      event &&
      event.pointerType === "mouse" &&
      logoViewport.hasPointerCapture?.(event.pointerId)
    ) {
      logoViewport.releasePointerCapture(event.pointerId);
    }
    isPointerDown = false;
    isDragging = false;
    logoViewport.classList.remove("is-dragging");
    scheduleResume(1800);
  };

  logoViewport.addEventListener("pointerup", endPointerInteraction);
  logoViewport.addEventListener("pointercancel", endPointerInteraction);

  logoViewport.addEventListener(
    "scroll",
    () => {
      normalizeScroll();
      if (!isPointerDown) {
        logoTrack.classList.add("is-paused");
        scheduleResume(1800);
      }
    },
    { passive: true }
  );

  if ("IntersectionObserver" in window && logoCarousel) {
    const carouselObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        lastFrameTime = performance.now();
      }
    });
    carouselObserver.observe(logoCarousel);
  }

  window.addEventListener("load", normalizeScroll, { once: true });
  rafId = window.requestAnimationFrame(tick);

  window.addEventListener("beforeunload", () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    clearResumeTimer();
  });
}