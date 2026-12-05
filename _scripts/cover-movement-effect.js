let isScrolling = false;
let scrollTimeout;
let lastMouseX = 0;
let lastMouseY = 0;
const multipliers = [0.2, 0.4, 0.6, 0.8, 3, 3.5, 4, 5];

document.addEventListener("DOMContentLoaded", function () {
  const portada = document.getElementById("portada");
  if (!portada) return;

  const layers = portada.querySelectorAll(".portada-fondo");
  const logo = document.getElementById("logo-img");
  let blurTimeout;
  let renderFrame = null;
  let pointerEvent = null;
  let portadaRect = portada.getBoundingClientRect();

  layers.forEach(function (layer, i) {
    if (i >= 3) {
      layer.style.transition = "filter 0.1s linear";
    }
  });
  if (logo) {
    logo.style.transition = "filter 0.1s linear";
  }

  function resetBlur() {
    layers.forEach(function (layer, i) {
      if (i >= 3) {
        layer.style.filter = "blur(0px)";
      }
    });
    if (logo) {
      logo.style.filter = "blur(0px)";
    }
  }

  function renderPointerMovement() {
    renderFrame = null;
    if (isScrolling || !pointerEvent) return;

    const e = pointerEvent;
    pointerEvent = null;
    const x = (e.clientX - portadaRect.left) / portadaRect.width;
    const y = (e.clientY - portadaRect.top) / portadaRect.height;
    lastMouseX = x - 0.5;
    lastMouseY = y - 0.5;
    const dist = Math.hypot(lastMouseX, lastMouseY);

    layers.forEach(function (layer, i) {
      const offsetX = lastMouseX * multipliers[i];
      const offsetY = lastMouseY * multipliers[i];
      layer.style.backgroundPosition = `${50 + offsetX}% ${50 + offsetY}%`;

      if (i >= 3) {
        let blur = Math.min(8, dist * 32);
        if (i === 6) blur /= 2;
        if (i === 5) blur /= 3;
        if (i === 4) blur /= 15;
        if (i === 3) blur /= 19;
        layer.style.filter = `blur(${blur}px)`;
      }
    });

    if (logo) {
      logo.style.filter = "blur(1.5px)";
    }
  }

  function queuePointerRender(e) {
    pointerEvent = e;
    if (renderFrame === null) {
      renderFrame = requestAnimationFrame(renderPointerMovement);
    }

    clearTimeout(blurTimeout);
    blurTimeout = setTimeout(resetBlur, 80);
  }

  document.addEventListener("mousemove", function (e) {
    if (isScrolling) return;
    queuePointerRender(e);
  });

  // Remove blur when the pointer leaves the browser window
  document.addEventListener("mouseleave", function () {
    clearTimeout(blurTimeout);
    pointerEvent = null;
    resetBlur();
  });

  window.addEventListener("resize", function () {
    portadaRect = portada.getBoundingClientRect();
  });

  // Logo shake and image cycling on fast mouse movement
  let lastX = null, lastY = null, lastTime = null;
  let logomedia = [
    "./_media/Ria-Mota-1.png",
    "./_media/Ria-Mota-2.png",
    "./_media/Ria-Mota-3.png",
    "./_media/Ria-Mota-4.png",
  ];
  let animating = false;
  let fastMoveCount = 0;
  let idx = 0;
  let shakeTimeout = null;
  let mouseStopTimeout = null;
  const fastMoveThreshold = 120;
  const shakeDuration = 2300;
  let logoCont = document.getElementById("logo-lyah");

  function startShake(logo) {
    animating = true;
    logo.classList.remove("shake");
    document.getElementsByClassName("portada")[0].classList.remove("anime-dash");
    void logo.offsetWidth;
    logo.classList.add("shake");
    document.getElementsByClassName("portada")[0].classList.add("anime-dash");
    if (logoCont) {
      logoCont.classList.add("zoom");
    }
    shakeTimeout = setTimeout(function () {
      logo.classList.remove("shake");
    document.getElementsByClassName("portada")[0].classList.remove("anime-dash");
      if (logoCont) {
        logoCont.classList.remove("zoom");
      }
      logo.src = logomedia[0];
      idx = 0;
      animating = false;
    }, shakeDuration);
  }

  function restartShake(logo) {
    clearTimeout(shakeTimeout);
    logo.classList.remove("shake");
    if (logoCont) {
      logoCont.classList.remove("zoom");
    }
    void logo.offsetWidth;
    logo.src = logomedia[0];
    idx = 0;
    animating = false;
  }

  document.addEventListener("mousemove", function (e) {
    const now = Date.now();
    let x = e.clientX, y = e.clientY;
    clearTimeout(mouseStopTimeout);
    mouseStopTimeout = setTimeout(function () {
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
      let dx = x - lastX, dy = y - lastY;
      let dt = Math.max(now - lastTime, 1);
      let speed = Math.sqrt(dx * dx + dy * dy) / dt;
      if (speed > 0.8 && !animating) {
        fastMoveCount++;
        if (fastMoveCount >= fastMoveThreshold) {
          if (logo) {
            logo.src = logomedia[idx];
            logo.classList.add("bounce");
            setTimeout(function () {
              logo.classList.remove("bounce");
            }, 200);
            fastMoveCount = 0;
            idx++;
            if (idx == logomedia.length) {
              startShake(logo);
            }
          }
        }
      }
    }
    lastX = x;
    lastY = y;
    lastTime = now;
  });
});

window.addEventListener('scroll', function () {
  clearTimeout(scrollTimeout);
  let scroll = window.scrollY;
  let logo = document.getElementById("logo-lyah");
  if (!logo) return;
  
  if (scroll > 0) {
    isScrolling = true;
    scrollTimeout = setTimeout(function () {
      isScrolling = false;
    }, 120);
    logo.style.transform = `translateY(-${scroll * (5 * 0.15)}px)`;

    for (var i = 0; i < multipliers.length; i++) {
      const multiplier = multipliers[i];
      let position = `calc(${50 + lastMouseY * multiplier}% - ${scroll * (multiplier * 0.15)}px)`;
      const layer = document.querySelector(".portada-fondo__" + (8 - i));

      if (!layer) continue;
      layer.style.backgroundPosition = `${50 + lastMouseX * multiplier}% ${position}`;
      layer.style.transition = "background-position 0.2s ease";
    }
  } else {
    isScrolling = false;
    clearTimeout(scrollTimeout);
    logo.style.transform = `translateY(0px)`;

    for (var i = 0; i < multipliers.length; i++) {
      const layer = document.querySelector(".portada-fondo__" + (8 - i));
      if (!layer) continue;
      layer.style.backgroundPosition = `${50 + lastMouseX * multipliers[i]}% ${50 + lastMouseY * multipliers[i]}%`;
    }
  }
});