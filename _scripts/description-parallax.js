document.addEventListener("DOMContentLoaded", function () {
  const description = document.querySelector(".description");
  if (!description) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const verticalOnlyParallax = window.matchMedia("(min-width: 768px)");
  const scrollSpeed = 5;
  const lakeScrollSpeeds = [3.5, 4, 4.2, 6];
  const pointerDepths = [12, 24, 36, 48];
  const lakeLayers = Array.from(
    description.querySelectorAll(".lago:not(.diary-layout)"),
  );
  const diaryLayout = description.querySelector(".diary-layout");
  const diaryScrollSpeed = 1;
  const diaryPointerDepth = 52;
  let frame = null;
  let pointer = null;

  function updateParallax() {
    frame = null;

    const scrollOffset = reduceMotion.matches
      ? 0
      : window.scrollY * (1 - scrollSpeed);
    description.style.setProperty(
      "--parallax-scroll-offset",
      `${scrollOffset}px`,
    );
    description.style.setProperty(
      "--parallax-scroll-distance",
      `${reduceMotion.matches ? 0 : window.scrollY * scrollSpeed}px`,
    );

    const pointerX =
      !verticalOnlyParallax.matches && pointer
        ? (pointer.x / window.innerWidth - 0.5) * 2
        : 0;
    const pointerY = pointer ? (pointer.y / window.innerHeight - 0.5) * 2 : 0;
    lakeLayers.forEach(function (layer, index) {
      const speed = lakeScrollSpeeds[index] * 0.15 || scrollSpeed;
      const depth = pointerDepths[index] || 0;
      const x = pointerX * depth;
      const y = window.scrollY * (1 - speed) + pointerY * depth;
      layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });

    if (diaryLayout) {
      const x = pointerX * diaryPointerDepth;
      const y =
        window.scrollY * (1 - diaryScrollSpeed) +
        pointerY * diaryPointerDepth;
      diaryLayout.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  }

  function requestParallaxUpdate() {
    if (frame === null) {
      frame = window.requestAnimationFrame(updateParallax);
    }
  }

  document.addEventListener("mousemove", function (event) {
    pointer = { x: event.clientX, y: event.clientY };
    requestParallaxUpdate();
  });

  window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
  window.addEventListener("resize", requestParallaxUpdate, { passive: true });
  reduceMotion.addEventListener?.("change", requestParallaxUpdate);
  updateParallax();
});
