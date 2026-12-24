let isScrolling = false;
let scrollTimeout;
let lastMouseX = 0;
let lastMouseY = 0;
const multipliers = [0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.2, 1.5];

document.addEventListener("DOMContentLoaded", function () {
  const portada = document.getElementById("portada");
  if (!portada) return;

  // Caché de elementos del DOM
  const layers = portada.querySelectorAll(".portada-fondo");
  const numberedLayers = multipliers.map((_, i) =>
    document.querySelector(".portada-fondo__" + (8 - i))
  );
  const logo = document.getElementById("logo-img");
  const logoCont = document.getElementById("logo-lyah");

  // Variables de geometría cacheada
  let cachedTop = 0;
  let cachedHeight = 0;
  let cachedLeft = 0;
  let cachedWidth = 0;
  let scrollTicking = false;

  // Variables de estado del puntero
  let blurTimeout;
  let renderFrame = null;
  let pointerEvent = null;

  // Variables de velocidad / shake del logo
  let lastX = null, lastY = null, lastTime = null;
  const logomedia = [
    "./_media/Ria-Mota-1.webp",
    "./_media/Ria-Mota-2.webp",
    "./_media/Ria-Mota-3.webp",
    "./_media/Ria-Mota-4.webp",
  ];
  let animating = false;
  let fastMoveCount = 0;
  let idx = 0;
  let shakeTimeout = null;
  let mouseStopTimeout = null;
  const fastMoveThreshold = 120;
  const shakeDuration = 2300;

  // Configuración inicial de transiciones
  layers.forEach((layer, i) => {
    if (i >= 3) {
      layer.style.transition = "filter 0.1s linear";
    }
  });
  if (logo) {
    logo.style.transition = "filter 0.1s linear";
  }

  // 1. Mide el layout solo al cargar y en resize (con debounce)
  function measureLayout() {
    const rect = portada.getBoundingClientRect();
    cachedTop = rect.top + window.scrollY;
    cachedLeft = rect.left + window.scrollX;
    cachedHeight = rect.height || 1; // Evita división por 0
    cachedWidth = rect.width || 1;
  }

  // 2. Actualiza el parallax del scroll sincronizado con los FPS
  function updateScrollFrame() {
    const scrollY = window.scrollY;
    const progress = (scrollY - cachedTop) / cachedHeight;
    portada.style.setProperty("--parallax-scroll-offset", `${progress}px`);

    if (logoCont) {
      if (scrollY > 0) {
        isScrolling = true;
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          isScrolling = false;
        }, 120);

        logoCont.style.transform = `translateY(-${scrollY * (5 * 0.15)}px)`;

        for (let i = 0; i < multipliers.length; i++) {
          const layer = numberedLayers[i];
          if (!layer) continue;
          const multiplier = multipliers[i];
          const position = `calc(${50 + lastMouseY * multiplier}% - ${scrollY * (multiplier * 0.15)}px)`;
          layer.style.backgroundPosition = `${50 + lastMouseX * multiplier}% ${position}`;
          layer.style.transition = "background-position 0.2s ease";
        }
      } else {
        isScrolling = false;
        clearTimeout(scrollTimeout);
        logoCont.style.transform = "translateY(0px)";

        for (let i = 0; i < multipliers.length; i++) {
          const layer = numberedLayers[i];
          if (!layer) continue;
          const multiplier = multipliers[i];
          layer.style.backgroundPosition = `${50 + lastMouseX * multiplier}% ${50 + lastMouseY * multiplier}%`;
        }
      }
    }

    scrollTicking = false;
  }

  function resetBlur() {
    layers.forEach((layer, i) => {
      if (i >= 3) layer.style.filter = "blur(0px)";
    });
    if (logo) logo.style.filter = "blur(0px)";
  }

  // 3. Actualiza el parallax del puntero usando las medidas cacheadas
  function renderPointerMovement() {
    renderFrame = null;
    if (isScrolling || !pointerEvent) return;

    const e = pointerEvent;
    pointerEvent = null;

    // Calculamos posición relativa usando la geometría cacheada y el scroll actual
    const viewportTop = cachedTop - window.scrollY;
    const viewportLeft = cachedLeft - window.scrollX;

    const x = (e.clientX - viewportLeft) / cachedWidth;
    const y = (e.clientY - viewportTop) / cachedHeight;
    lastMouseX = x - 0.5;
    lastMouseY = y - 0.5;
    const dist = Math.hypot(lastMouseX, lastMouseY);

    layers.forEach((layer, i) => {
      const offsetX = lastMouseX * multipliers[i];
      const offsetY = lastMouseY * multipliers[i];
      layer.style.backgroundPosition = `${90 + offsetX}% ${50 + offsetY}%`;

      if (i >= 3) {
        let blur = Math.min(8, dist * 32);
        if (i === 6) blur /= 1; // Evita división entre 0
        if (i === 5) blur /= 3;
        if (i === 4) blur /= 15;
        if (i === 3) blur /= 3;
        layer.style.filter = `blur(${blur}px)`;
      }
    });

    if (logo) {
      logo.style.filter = "blur(1.5px)";
    }
  }

  function startShake(targetLogo) {
    animating = true;
    targetLogo.classList.remove("shake");
    portada.classList.remove("anime-dash");
    void targetLogo.offsetWidth; // Reflow intencional aislado solo para reiniciar animación CSS
    targetLogo.classList.add("shake");
    portada.classList.add("anime-dash");
    if (logoCont) logoCont.classList.add("zoom");

    shakeTimeout = setTimeout(() => {
      targetLogo.classList.remove("shake");
      portada.classList.remove("anime-dash");
      if (logoCont) logoCont.classList.remove("zoom");
      targetLogo.src = logomedia[0];
      idx = 0;
      animating = false;
    }, shakeDuration);
  }

  function handleMouseSpeed(e) {
    const now = Date.now();
    const x = e.clientX;
    const y = e.clientY;

    clearTimeout(mouseStopTimeout);
    mouseStopTimeout = setTimeout(() => {
      if (!animating && logo && idx !== 0) {
        logo.src = logomedia[0];
        idx = 0;
        fastMoveCount = 0;
      }
    }, 600);

    if (animating) {
      lastX = x;
      lastY = y;
      lastTime = now;
      return;
    }

    if (lastX !== null && lastY !== null && lastTime !== null) {
      const dx = x - lastX;
      const dy = y - lastY;
      const dt = Math.max(now - lastTime, 1);
      const speed = Math.sqrt(dx * dx + dy * dy) / dt;

      if (speed > 0.8 && !animating) {
        fastMoveCount++;
        if (fastMoveCount >= fastMoveThreshold && logo) {
          logo.src = logomedia[idx];
          logo.classList.add("bounce");
          setTimeout(() => logo.classList.remove("bounce"), 200);
          fastMoveCount = 0;
          idx++;
          if (idx === logomedia.length) {
            startShake(logo);
          }
        }
      }
    }

    lastX = x;
    lastY = y;
    lastTime = now;
  }

  // Listeners pasivos y optimizados
  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollFrame);
      scrollTicking = true;
    }
  }, { passive: true });

  document.addEventListener("mousemove", (e) => {
    handleMouseSpeed(e);

    if (isScrolling) return;
    pointerEvent = e;
    if (renderFrame === null) {
      renderFrame = requestAnimationFrame(renderPointerMovement);
    }
    clearTimeout(blurTimeout);
    blurTimeout = setTimeout(resetBlur, 80);
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    clearTimeout(blurTimeout);
    pointerEvent = null;
    resetBlur();
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      measureLayout();
      updateScrollFrame();
    }, 150);
  }, { passive: true });

  // Inicialización
  measureLayout();
  updateScrollFrame();
});
