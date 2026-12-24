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

  const firstGroup = createLogoGroup(false);
  const duplicateGroup = createLogoGroup(true);
  logoTrack.append(firstGroup, duplicateGroup);

  // Prepara el track para composición acelerada por GPU
  logoTrack.style.willChange = "transform";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const SPEED_PX_PER_SEC = 28;

  let groupWidth = 0;
  let currentOffset = 0; // Reemplaza scrollLeft
  let isVisible = true;
  let isPointerDown = false;
  let isDragging = false;
  let startX = 0;
  let startOffset = 0;
  let resumeTimer = null;
  let lastFrameTime = 0;
  let rafId = null;

  // 1. Observador de tamaño (sin reflows)
  const groupResizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      if (entry.contentRect.width > 0) {
        groupWidth = entry.contentRect.width;
        applyTransform();
      }
    }
  });

  if (firstGroup) {
    groupResizeObserver.observe(firstGroup);
  }

  // Normaliza la posición y aplica translate3d directo en la GPU
  const applyTransform = () => {
    if (groupWidth > 0) {
      if (currentOffset >= groupWidth) {
        currentOffset %= groupWidth;
      } else if (currentOffset < 0) {
        currentOffset = (currentOffset % groupWidth) + groupWidth;
      }
    }
    logoTrack.style.transform = `translate3d(${-currentOffset}px, 0, 0)`;
  };

  // Control estricto del ciclo requestAnimationFrame
  const stopLoop = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const canRun = () =>
    isVisible &&
    !isPointerDown &&
    !isDragging &&
    !resumeTimer &&
    !prefersReducedMotion.matches;

  const startLoop = () => {
    if (rafId === null && canRun()) {
      lastFrameTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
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
      resumeTimer = null;
      isPointerDown = false;
      isDragging = false;
      logoViewport.classList.remove("is-dragging");
      logoTrack.classList.remove("is-paused");
      startLoop(); // Reactiva el RAF solo al terminar la pausa
    }, delayMs);
  };

  const tick = (now) => {
    if (!canRun()) {
      stopLoop();
      return;
    }

    const dt = Math.min((now - lastFrameTime) / 1000, 0.1);
    lastFrameTime = now;

    if (groupWidth > 0) {
      currentOffset += SPEED_PX_PER_SEC * dt;
      applyTransform();
    }

    rafId = window.requestAnimationFrame(tick);
  };

  // Interacción con puntero / arrastre (actualiza translate3d directamente)
  logoViewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    clearResumeTimer();
    stopLoop(); // Detiene el RAF inmediatamente mientras se interactúa
    isPointerDown = true;
    startX = event.clientX;
    startOffset = currentOffset;
    logoTrack.classList.add("is-paused");

    if (event.pointerType === "mouse") {
      isDragging = true;
      logoViewport.classList.add("is-dragging");
      logoViewport.setPointerCapture(event.pointerId);
    }
  });

  logoViewport.addEventListener("pointermove", (event) => {
    if (!isPointerDown || !isDragging) return;
    const dx = event.clientX - startX;
    currentOffset = startOffset - dx;
    applyTransform();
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

  // Soporte táctil o trackpad horizontal (wheel)
  logoViewport.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        event.preventDefault();
        clearResumeTimer();
        stopLoop();
        currentOffset += event.deltaX;
        applyTransform();
        logoTrack.classList.add("is-paused");
        scheduleResume(1800);
      }
    },
    { passive: false }
  );

  // 2. Observador de visibilidad: detiene/arranca el RAF completamente
  if ("IntersectionObserver" in window && logoCarousel) {
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    });
    visibilityObserver.observe(logoCarousel);
  }

  // Escucha cambios en preferencias de movimiento reducido
  prefersReducedMotion.addEventListener("change", () => {
    if (prefersReducedMotion.matches) {
      stopLoop();
    } else {
      startLoop();
    }
  });

  startLoop();

  window.addEventListener("beforeunload", () => {
    stopLoop();
    groupResizeObserver.disconnect();
    clearResumeTimer();
  });
}
