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
    const mobileQuery = window.innerWidth;
    const mobile = mobileQuery < 768;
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

    let mobileSide = "left";

    function updateControls() {
      const page = book.turn("page");
      const pages = book.turn("pages");

      if (!mobile) {
        previous.prop("disabled", page <= 1);
        next.prop("disabled", page >= pages);
        return;
      }

      previous.prop("disabled", page <= 1 || (page === 2 && mobileSide === "left"));
      const isLastPage =
        page >= pages || (page === pages - 1 && mobileSide === "right");
      next.prop("disabled", isLastPage);
    }

    function updateBookPan(targetPage) {
      if (!mobile) {
        book[0].style.removeProperty("margin-left");
        return;
      }

      const currentPage = targetPage || book.turn("page");
      const totalPages = book.turn("pages");
      const pageWidth = book.find(".page-wrapper").first().width() ||
        parseFloat(book.css("--book-page-width")) || 220;
      const containerWidth = book.parent()[0].clientWidth;
      const centerOffset = (containerWidth - pageWidth) / 2;

      let marginLeft = 0;
      if (currentPage === 1) {
        mobileSide = "right";
        // Portada: está en la mitad derecha del libro, la movemos a la izquierda para centrarla
        marginLeft = -pageWidth + centerOffset;
      } else if (currentPage === totalPages && totalPages % 2 === 0) {
        mobileSide = "left";
        // Contraportada: está en la mitad izquierda
        marginLeft = -pageWidth - centerOffset;
      } else if (mobileSide === "left") {
        // Página PAR (izquierda del libro abierto)
        marginLeft = centerOffset;
      } else {
        // Página IMPAR (derecha del libro abierto)
        marginLeft = -pageWidth + centerOffset;
      }

      book[0].style.setProperty("margin-left", `${Math.round(marginLeft)}px`);
      updateControls();
    }

    function resizeBook() {
      const isMobile = window.innerWidth < 768;
      const controls = document.querySelector(".diary-controls");
      const controlsWidth = controls ? controls.clientWidth : window.innerWidth;

      // En móvil: 1 página = 84% del ancho de pantalla (el libro abierto mide el doble)
      // En escritorio: el libro completo ocupa hasta 900px
      const pageWidth = isMobile
        ? Math.min(Math.round(window.innerWidth * 0.84), 360)
        : Math.min(Math.max(420, controlsWidth - 96), 900) / 2;

      const width = Math.round(pageWidth * 2);
      const height = isMobile
        ? Math.round(pageWidth * 1.38) // Proporción vertical cómoda para lectura móvil
        : Math.round(width * 0.614);

      book.css({
        "--book-page-width": `${pageWidth}px`,
        "--book-page-height": `${height}px`,
        "--book-width": `${width}px`,
        "--book-height": `${height}px`,
      });

      // Siempre "double" para conservar el efecto de libro abierto
      book.turn("display", "double");
      book.turn("size", width, height);

      if (!isMobile) {
        book.turn("center");
      }

      updateControls();
      updateBookPan();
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

        const destPage = targetPage + 1;
        mobileSide = destPage % 2 === 0 ? "left" : "right";

        book.turn("page", targetPage + 1);
        book.trigger("focus");
      },
      true,
    );

    book.turn({
      width: 700,
      height: 430,
      display: "double",
      autoCenter: false, // Lo controlamos manualmente para evitar saltos en móvil
      duration: 850,
      elevation: 180,
      cornerSize: isMobileView() ? 90 : 180,
      turnCorners: "bl,br",
      gradients: true,
      acceleration: true,
      when: {
        turning: function (event, page) {
          // Desliza el libro al mismo tiempo que empieza a pasar la hoja
          updateBookPan(page);
        },
        turned: function (event, page) {
          updateControls();
          updateBookPan(page);
        },
      },
    });

    function isMobileView() {
      return window.innerWidth < 768;
    }

    // Soporte para deslizar con el dedo (swipe) en móvil
    let touchStartX = 0;
    book[0].addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true },
    );

    book[0].addEventListener(
      "touchend",
      function (e) {
        if (!isMobileView()) return;
        const diffX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diffX) > 45) {
          if (diffX < 0)
            goNextMobile(); // Deslizar izquierda -> siguiente página
          else goPrevMobile(); // Deslizar derecha -> página anterior
        }
      },
      { passive: true },
    );

    function goNextMobile() {
      if (!isMobileView()) {
        book.turn("next");
        return;
      }

      const currentPage = book.turn("page");
      const totalPages = book.turn("pages");

      // Si estamos en portada (1), pasamos a la pareja 2-3 enfocando la izquierda (2)
      if (currentPage === 1) {
        mobileSide = "left";
        book.turn("next");
        return;
      }

      // Si estamos viendo la hoja izquierda y existe una derecha en este pliego, solo deslizamos
      if (mobileSide === "left" && currentPage + 1 <= totalPages) {
        mobileSide = "right";
        updateBookPan(currentPage);
      } else {
        // Si ya estábamos en la derecha, pasamos la hoja y enfocamos la izquierda del nuevo pliego
        mobileSide = "left";
        book.turn("next");
      }
    }

    function goPrevMobile() {
      if (!isMobileView()) {
        book.turn("previous");
        return;
      }

      const currentPage = book.turn("page");

      // Si estamos en la derecha de un pliego abierto (y no es la portada), deslizamos a la izquierda
      if (mobileSide === "right" && currentPage > 1) {
        mobileSide = "left";
        updateBookPan(currentPage);
      } else {
        // Si estábamos en la izquierda, retrocedemos hoja y enfocamos la derecha del pliego anterior
        book.turn("previous");
      }
    }

    next.off("click").on("click", goNextMobile);
    previous.off("click").on("click", goPrevMobile);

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
        if (
          !entries.some(function (entry) {
            return entry.isIntersecting;
          })
        )
          return;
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
