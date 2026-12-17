document.addEventListener("DOMContentLoaded", function () {
  const diary = document.querySelector(".diary-layout");
  if (!diary) return;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const script = document.createElement("script");
      script.src = src;
      script.addEventListener("load", resolve, { once: true });
      script.addEventListener(
        "error",
        function () {
          reject(new Error("No se pudo cargar " + src));
        },
        { once: true },
      );
      document.head.appendChild(script);
    });
  }

  async function initializeDiary() {
    try {
      if (!window.jQuery) {
        await loadScript("./_scripts/external/jquery.min.js");
      }
      if (!window.jQuery.fn.turn) {
        await loadScript("./_scripts/external/turn.min.js");
      }
    } catch (error) {
      console.error("No se pudieron cargar las dependencias del libro.", error);
      return;
    }

    const $ = window.jQuery;
    const book = $("#my-diary");
    const diaryPages = book.children(".book-page").toArray();
    const indexPage = diaryPages.findIndex((page) =>
      page.classList.contains("index-page"),
    );
    const previous = $(".diary-control--previous");
    const next = $(".diary-control--next");
    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const diaryTrigger = document.querySelector(
      "[data-scroll-target='my-diary']",
    );

    if (!book.length || !$.fn.turn) {
      console.error("No se pudo inicializar el libro con turn.js.");
      return;
    }

    diaryPages.forEach(function (page, index) {
      if (index <= indexPage || index % 2 !== 0) return;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "diary-return-index";
      button.dataset.pageTarget = "index-page";
      button.setAttribute("aria-label", "Volver al índice");
      page.appendChild(button);
    });

    function updateControls() {
      const page = book.turn("page");
      const pages = book.turn("pages");
      previous.prop("disabled", page <= 1);
      next.prop("disabled", page >= pages);
    }

    function resizeBook() {
      const mobile = mobileQuery.matches;
      const controls = document.querySelector(".diary-controls");
      const controlsWidth = controls ? controls.clientWidth : window.innerWidth;
      const width = mobile
        ? Math.min(Math.round(window.innerWidth * 0.95), controlsWidth)
        : Math.min(Math.max(420, controlsWidth - 96), 900);
      const height = mobile
        ? Math.round((width / 2) * 1.3)
        : Math.round(width * 0.614);
      const pageWidth = width / 2;

      book.css({
        "--book-page-width": `${pageWidth}px`,
        "--book-page-height": `${height}px`,
        "--book-width": `${width}px`,
        "--book-height": `${height}px`,
      });
      book.turn("display", "double");
      book.turn("size", width, height);
      book.turn("center");
      updateControls();
    }

    diaryTrigger?.addEventListener("click", function () {
      document.getElementById("my-diary")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      book.trigger("focus");
    });

    book[0].addEventListener(
      "click",
      function (event) {
        const link = event.target.closest(
          ".diary-index-link, .diary-return-index",
        );
        if (!link || !book[0].contains(link)) return;

        event.preventDefault();
        event.stopPropagation();

        const targetClass = link.dataset.pageTarget;
        const targetPage = diaryPages.findIndex((page) =>
          page.classList.contains(targetClass),
        );

        if (targetPage === -1) {
          console.error(`No se encontró la página del índice: ${targetClass}`);
          return;
        }

        book.turn("page", targetPage + 1);
        book.trigger("focus");
      },
      true,
    );

    book.turn({
      width: 700,
      height: 430,
      display: "double",
      autoCenter: true,
      duration: 900,
      elevation: 180,
      cornerSize: 180,
      turnCorners: "bl,br",
      gradients: true,
      acceleration: true,
      when: {
        turned: function () {
          updateControls();
        },
      },
    });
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
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
        observer.disconnect();
        initializeDiary();
      },
      { rootMargin: "900px 0px" },
    );
    observer.observe(diary);
  } else {
    initializeDiary();
  }
});
