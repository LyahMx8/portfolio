(function () {
  const showcaseVideos = new Set();
  let showcaseActive = false;

  function loadVideo(video) {
    if (video.dataset.loaded === "true") return;

    const source = video.dataset.lazySrc;
    if (!source) return;

    video.preload = "metadata";
    video.src = source;
    video.dataset.loaded = "true";
    video.load();
  }

  function syncShowcaseVideo(video) {
    const isVisible = video.dataset.inView === "true";
    if (!showcaseActive || !isVisible) {
      video.pause();
      return;
    }

    if (!video.dataset.lazySrc && video.dataset.loaded !== "true") return;

    loadVideo(video);
    if (video.dataset.errorListenerAttached !== "true") {
      video.addEventListener(
        "error",
        function () {
          console.error("No se pudo cargar la vista previa del proyecto.", video.error);
        },
        { once: true },
      );
      video.dataset.errorListenerAttached = "true";
    }

    const playback = video.play();
    if (playback && typeof playback.catch === "function") {
      playback.catch(function (error) {
        if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
          console.error("No se pudo reproducir la vista previa del proyecto.", error);
        }
      });
    }
  }

  function loadScrollVideos() {
    const scrollTrack = document.getElementById("scrollTrack");
    if (!scrollTrack) return;

    const videos = Array.from(scrollTrack.querySelectorAll("video[data-lazy-src]"));
    function loadVideos() {
      videos.forEach(loadVideo);
    }

    if (!("IntersectionObserver" in window)) {
      loadVideos();
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
        observer.disconnect();
        loadVideos();
      },
      { rootMargin: "1000px 0px" },
    );

    observer.observe(scrollTrack);
  }

  if ("IntersectionObserver" in window) {
    const showcaseObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          entry.target.dataset.inView = String(
            entry.isIntersecting && entry.intersectionRatio >= 0.25,
          );
          syncShowcaseVideo(entry.target);
        });
      },
      { threshold: [0, 0.25] },
    );

    window.observeShowcaseVideo = function (video) {
      showcaseVideos.add(video);
      showcaseObserver.observe(video);
    };
  } else {
    window.observeShowcaseVideo = function (video) {
      showcaseVideos.add(video);
      video.dataset.inView = "true";
      syncShowcaseVideo(video);
    };
  }

  window.setShowcaseMediaActive = function (active) {
    const nextState = Boolean(active);
    if (showcaseActive === nextState) return;

    showcaseActive = nextState;
    showcaseVideos.forEach(syncShowcaseVideo);
  };

  loadScrollVideos();
})();
