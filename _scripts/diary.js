document.addEventListener("DOMContentLoaded", function () {
  const book = $("#my-diary");
  const previous = $(".diary-control--previous");
  const next = $(".diary-control--next");
  const mobileQuery = window.matchMedia("(max-width: 760px)");
  const diaryTrigger = document.querySelector(
    "[data-scroll-target='my-diary']",
  );
  const cornerSize = 180;

  function updateControls() {
    const page = book.turn("page");
    const pages = book.turn("pages");
    previous.prop("disabled", page <= 1);
    next.prop("disabled", page >= pages);
  }

  function configurePageCorners() {
    book.find(".page").each(function () {
      if ($.fn.flip) {
        $(this).flip("options", { cornerSize });
      }
    });
  }

  function resizeBook() {
    const mobile = mobileQuery.matches;
    const controls = document.querySelector(".diary-controls");
    const controlsWidth = controls ? controls.clientWidth : window.innerWidth;
    const controlsPadding = mobile ? 64 : 96;
    const width = mobile
      ? Math.min(Math.max(260, controlsWidth - controlsPadding), 520)
      : Math.min(Math.max(420, controlsWidth - controlsPadding), 900);
    const height = mobile
      ? Math.round(width * 1.3)
      : Math.round(width * 0.614);
    const pageWidth = mobile ? width : width / 2;

    book.css({
      "--book-page-width": `${pageWidth}px`,
      "--book-page-height": `${height}px`,
      "--book-width": `${width}px`,
      "--book-height": `${height}px`,
    });
    book.turn("display", mobile ? "single" : "double");
    book.turn("size", width, height);
    book.turn("center");
    updateControls();
  }

  if (!book.length || !$.fn.turn) {
    console.error("No se pudo inicializar el libro con turn.js.");
    return;
  }

  diaryTrigger?.addEventListener("click", function () {
    document.getElementById("my-diary")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    book.trigger("focus");
  });

  book.turn({
    width: 700,
    height: 430,
    display: mobileQuery.matches ? "single" : "double",
    autoCenter: true,
    duration: 900,
    elevation: 180,
    cornerSize: 180,
    turnCorners: "bl,br",
    gradients: true,
    acceleration: true,
    when: {
      turned: function () {
        configurePageCorners();
        updateControls();
      },
    },
  });
  configurePageCorners();
  configurePageCorners();
  previous.on("click", function () {
    book.turn("previous");
  });
  next.on("click", function () {
    book.turn("next");
  });
  book.on("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      book.turn("previous");
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      book.turn("next");
    }
  });
  window.addEventListener("resize", resizeBook);
  window.addEventListener("orientationchange", resizeBook);
  resizeBook();
});
