(function () {
  const video = document.getElementById("miVideo");
  const loopVideo = document.getElementById("loopVideo");
  const scrollTrack = document.getElementById("scrollTrack");
  const zoomImage = document.getElementById("zoomImage");
  const jobs = document.querySelector(".jobs");

  let ticking = false;
  let trackRange = 1;
  let isLooping = false;
  let isLoopStarting = false;
  let loopPlaybackFailed = false;
  let loopRequestId = 0;
  let latestProgress = 0;
  let queuedVideoTime = null;

  const zoomStartProgress = 0.4;
  const zoomEndProgress = 0.8;
  const maxScale = 3;
  const minScale = 1;
  const seekTolerance = 0.035;

  function seekMainVideo(time) {
    if (
      !video ||
      !Number.isFinite(video.duration) ||
      video.duration <= 0
    ) {
      return;
    }

    const targetTime = Math.min(Math.max(time, 0), video.duration);
    if (video.seeking) {
      queuedVideoTime = targetTime;
      return;
    }

    if (Math.abs(video.currentTime - targetTime) <= seekTolerance) {
      queuedVideoTime = null;
      return;
    }

    queuedVideoTime = null;
    video.currentTime = targetTime;
  }

  function showMainVideo() {
    if (video) video.style.opacity = "1";
    if (loopVideo) loopVideo.style.opacity = "0";
  }

  function startLoopVideo() {
    if (isLooping || isLoopStarting || loopPlaybackFailed || !loopVideo) return;

    const requestId = ++loopRequestId;
    isLoopStarting = true;
    const playback = loopVideo.play();

    if (!playback || typeof playback.then !== "function") {
      isLoopStarting = false;
      isLooping = true;
      if (video) video.style.opacity = "0";
      loopVideo.style.opacity = "1";
      return;
    }

    playback.then(function () {
      if (requestId !== loopRequestId || latestProgress < zoomEndProgress) {
        loopVideo.pause();
        return;
      }

      isLoopStarting = false;
      isLooping = true;
      queuedVideoTime = null;
      if (video) video.style.opacity = "0";
      loopVideo.style.opacity = "1";
    }).catch(function (error) {
      if (requestId !== loopRequestId) return;

      isLoopStarting = false;
      loopPlaybackFailed = true;
      showMainVideo();
      console.error("No se pudo iniciar el video en bucle.", error);
    });
  }

  function stopLoopVideo() {
    loopRequestId += 1;
    isLoopStarting = false;
    isLooping = false;
    loopPlaybackFailed = false;
    loopVideo.pause();
    showMainVideo();
  }

  if (video) {
    video.addEventListener("seeked", function () {
      if (queuedVideoTime === null) return;
      const targetTime = queuedVideoTime;
      queuedVideoTime = null;
      seekMainVideo(targetTime);
    });

    video.addEventListener("loadedmetadata", function () {
      if (latestProgress < zoomEndProgress) {
        seekMainVideo(latestProgress * video.duration);
      }
    });

    video.addEventListener("error", function () {
      console.error("No se pudo cargar el video sincronizado con el scroll.", video.error);
    });
  }

  function updateScrollMetrics() {
    if (!scrollTrack) return;

    trackRange = Number.parseFloat(
      getComputedStyle(scrollTrack).getPropertyValue("--scroll-distance"),
    );
    if (!Number.isFinite(trackRange) || trackRange <= 0) {
      throw new Error("La distancia de scroll debe ser mayor que cero.");
    }
  }

  function onScrollFrame() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const trackStart = scrollTrack
      ? scrollTrack.getBoundingClientRect().top + scrollTop
      : 0;
    const scrollProgress = scrollTrack
      ? Math.min(Math.max((scrollTop - trackStart) / trackRange, 0), 1)
      : 0;
    latestProgress = scrollProgress;
    window.setShowcaseMediaActive?.(scrollProgress >= zoomStartProgress);

    jobs?.classList.toggle("jobs--scrollable", scrollProgress >= zoomEndProgress);

    if (scrollTrack && video && loopVideo) {
      if (scrollProgress >= zoomEndProgress) {
        startLoopVideo();
        if (!isLooping) {
          showMainVideo();
          seekMainVideo(scrollProgress * video.duration);
        }
      } else {
        if (isLooping || isLoopStarting || loopPlaybackFailed) {
          stopLoopVideo();
        } else {
          showMainVideo();
        }

        seekMainVideo(scrollProgress * video.duration);
      }
    }

    if (zoomImage) {
      const zoomProgress = Math.min(
        Math.max(
          (scrollProgress - zoomStartProgress) /
            (zoomEndProgress - zoomStartProgress),
          0,
        ),
        1,
      );
      const currentScale = maxScale - zoomProgress * (maxScale - minScale);

      zoomImage.style.opacity = scrollProgress >= zoomStartProgress ? "1" : "0";
      zoomImage.style.transform = `scale(${currentScale})`;
    }

    ticking = false;
  }

  updateScrollMetrics();
  onScrollFrame();

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(onScrollFrame);
        ticking = true;
      }
    },
    { passive: true },
  );

  window.addEventListener(
    "resize",
    function () {
      updateScrollMetrics();
      onScrollFrame();
    },
    { passive: true },
  );
})();
