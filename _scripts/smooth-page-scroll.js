(function () {
  const root = document.documentElement;
  let currentY = window.scrollY;
  let targetY = currentY;
  let animationFrame = null;
  const easing = 0.16;
  const wheelMultiplier = 1.5;

  function hasScrollableAncestor(target, deltaY) {
    let element = target instanceof Element ? target : target.parentElement;

    while (element && element !== document.body && element !== root) {
      const style = window.getComputedStyle(element);
      const canScrollVertically =
        /(auto|scroll|overlay)/.test(style.overflowY) &&
        element.scrollHeight > element.clientHeight;

      if (canScrollVertically) {
        const isAtTop = element.scrollTop <= 0;
        const isAtBottom =
          element.scrollTop + element.clientHeight >= element.scrollHeight - 1;
        if ((deltaY < 0 && !isAtTop) || (deltaY > 0 && !isAtBottom)) {
          return true;
        }
      }

      element = element.parentElement;
    }

    return false;
  }

  function animateScroll() {
    const distance = targetY - currentY;
    currentY += distance * easing;

    if (Math.abs(distance) < 0.5) {
      currentY = targetY;
      animationFrame = null;
    }

    window.scrollTo({ top: currentY, behavior: "instant" });

    if (animationFrame !== null) {
      animationFrame = window.requestAnimationFrame(animateScroll);
    }
  }

  window.addEventListener(
    "wheel",
    function (event) {
      if (document.body.classList.contains("contact-popup-open")) return;
      if (event.ctrlKey || event.shiftKey || event.deltaY === 0) return;
      if (hasScrollableAncestor(event.target, event.deltaY)) return;

      event.preventDefault();
      if (animationFrame === null) {
        currentY = window.scrollY;
        targetY = currentY;
      }

      const maxScroll = root.scrollHeight - window.innerHeight;
      targetY = Math.max(
        0,
        Math.min(targetY + event.deltaY * wheelMultiplier, maxScroll),
      );

      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(animateScroll);
      }
    },
    { passive: false },
  );
})();
