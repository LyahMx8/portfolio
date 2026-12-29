(() => {
  const GAME_URL = "https://lyahmx8.github.io/One-Last-Trip-Game/";
  const player = document.getElementById("player");
  const frameWrap = document.getElementById("game-frame-wrap");
  const openButton = document.getElementById("open-game");
  const closeButton = document.getElementById("close-game");
  const fullscreenButton = document.getElementById("fullscreen-game");

  let previousFocus = null;

  function openPlayer() {
    previousFocus = document.activeElement;
    player.hidden = false;
    document.body.classList.add("player-open");

    // El juego NO se descarga hasta este momento.
    const iframe = document.createElement("iframe");
    iframe.src = GAME_URL;
    iframe.title = "One Last Trip — videojuego";
    iframe.allow = "autoplay; fullscreen; gamepad; pointer-lock";
    iframe.allowFullscreen = true;
    iframe.loading = "eager";
    frameWrap.replaceChildren(iframe);

    closeButton.focus();
  }

  function closePlayer() {
    // Quitar el iframe detiene el juego y libera sus recursos.
    frameWrap.replaceChildren();
    player.hidden = true;
    document.body.classList.remove("player-open");
    if (previousFocus) previousFocus.focus();
  }

  openButton.addEventListener("click", openPlayer);
  closeButton.addEventListener("click", closePlayer);

   window.openPlayer = openPlayer;

  fullscreenButton.addEventListener("click", async () => {
    const iframe = frameWrap.querySelector("iframe");
    if (!iframe) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await iframe.requestFullscreen();
      }
    } catch (error) {
      console.warn("No fue posible activar pantalla completa:", error);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !player.hidden) {
      closePlayer();
    }
  });

  // Cerrar al pulsar el fondo, sin cerrar al interactuar con el juego
  player.addEventListener("click", (event) => {
    if (event.target === player) closePlayer();
  });
})();
