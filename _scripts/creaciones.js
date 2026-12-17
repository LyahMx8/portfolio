(function () {
  const works = [
    { category: "Fotografía", src: "15492085_1418553328155017_6396080571522403377_n.jpg" },
    { category: "Fotografía", src: "25152406_1495938063855496_7239092702122737106_n.jpg" },
    { category: "Fotografía", src: "Canon_01.jpg" },
    { category: "Fotografía", src: "couple2.jpg" },
    { category: "Fotografía", src: "Foto Edicion.jpg" },
    { category: "Fotografía", src: "IMG-20171226-WA0105.jpg" },
    { category: "Fotografía", src: "IMG-20171227-WA0000.jpg" },
    { category: "Fotografía", src: "IMG-20180119-WA0001.jpg" },
    { category: "Fotografía", src: "IMG_20171016_141322_207.jpg" },
    { category: "Fotografía", src: "P1050359.jpg" },
    { category: "Fotografía", src: "P1050364.jpg" },
    { category: "Fotografía", src: "P1050383.jpg" },
    { category: "Fotografía", src: "P1060261.JPG" },
    { category: "Fotografía", src: "P1060384-2.jpg" },
    { category: "Fotografía", src: "P1060384.jpg" },
    { category: "Fotografía", src: "Pareja.png" },
    { category: "Fotografía", src: "P_20171207_101808.jpg" },
    { category: "Fotografía", src: "P_20171207_132017_HDR.jpg" },
    { category: "Fotografía", src: "P_20171207_210045.jpg" },
    { category: "Fotografía", src: "P_20171208_074145.jpg" },
    { category: "Fotografía", src: "P_20171208_130341.jpg" },
    { category: "Fotografía", src: "P_20171208_233448.jpg" },
    { category: "Fotografía", src: "P_20180120_132317.jpg" },
    { category: "Fotografía", src: "_MG_0628.jpg" },
    { category: "Fotografía", src: "_MG_0722.JPG" },
    { category: "Fotografía", src: "_MG_0726.JPG" },
    { category: "Fotografía", src: "_MG_0730.JPG" },
    { category: "Fotografía", src: "_MG_0734.JPG" },
    { category: "Fotografía", src: "_MG_0736.JPG" },
    { category: "Fotografía", src: "_MG_0737.JPG" },

    { category: "Electrónica", src: "Imagen de ChatGPT 4 nov 2026, 08_51_13 p.m.jpg" },
    { category: "Electrónica", src: "P_20171101_150426_HDR.jpg" },
    { category: "Electrónica", src: "P_20171101_163227.jpg" },
    { category: "Electrónica", src: "P_20171105_141212_HDR.jpg" },
    { category: "Electrónica", src: "WhatsApp Image 2026-10-07 at 7.45.43 PM.jpeg" },

    { category: "Ilustración", src: "Banner.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "clipboard-image-1770169993.png", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Edificios isometricos.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Homero.png", folder: "Ilustraciones" },
    { category: "Ilustración", src: "libro del dia ilustracion.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Navidad 2015.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Redbull recreation.png", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Tecnologia2.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Wallpaper lowpoly.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Yimmy Fabi\u0061\u0301n Sanabria Motta.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "YimmyMotta.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Esc1.jpg", folder: "Ilustraciones/Movilidad Peatonal" },
    { category: "Ilustración", src: "Logo.png", folder: "Ilustraciones/Movilidad Peatonal" },
    { category: "Ilustración", src: "Paradero.jpg", folder: "Ilustraciones/Movilidad Peatonal" },
    { category: "Ilustración", src: "Pe.png", folder: "Ilustraciones/Movilidad Peatonal" },
    { category: "Ilustración", src: "Pemitad.png", folder: "Ilustraciones/Movilidad Peatonal" },
    { category: "Ilustración", src: "Peperfil.png", folder: "Ilustraciones/Movilidad Peatonal" },
    { category: "Ilustración", src: "image.jpeg", folder: "Ilustraciones/RED BULL" },
    { category: "Ilustración", src: "Opera Instantánea_2026-11-04_205415_Red%20Bull.pdf.png", folder: "Ilustraciones/RED BULL" },

    { category: "Infografía", src: "Caso-de-menor-persona-juridica.jpg" },
    { category: "Infografía", src: "Infografia - formatos de imagen_mini.jpg" },

    { category: "Logos", src: "imagotipo-1024x737.png", folder: "Logos/Bildung" },
    { category: "Logos", src: "isotipo-1024x501.png", folder: "Logos/Bildung" },
    { category: "Logos", src: "logo-300x84.png", folder: "Logos/Bildung" },
    { category: "Logos", src: "Captura.PNG", folder: "Logos/GiftChest" },
    { category: "Logos", src: "Sin-titulo-1.png", folder: "Logos/Kintsugi" },
    { category: "Logos", src: "Sin-titulo-2.png", folder: "Logos/Kintsugi" },
    { category: "Logos", src: "MIR.png", folder: "Logos/MakeItReal" },
    { category: "Logos", src: "MIR_2.png", folder: "Logos/MakeItReal" },
    { category: "Logos", src: "MIR_Iso.png", folder: "Logos/MakeItReal" },
    { category: "Logos", src: "MIR_Logo.png", folder: "Logos/MakeItReal" },
    { category: "Logos", src: "Moedigt bn.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "Moedigt color.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "moedigt min bn caja.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "moedigt min bn caja2.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "moedigt min bn caja3.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "moedigt min bn.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "moedigt min color caja.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "moedigt min color caja2.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "moedigt min color.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "Moedigt square bn.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "Moedigt square color.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "11211943_1000885356602656_735534466_o.jpg", folder: "Logos/Movimiento Gaia" },
    { category: "Logos", src: "IMG-20180409-WA0014.jpg", folder: "Logos/Yoko se escapo" },

    { category: "Logos", src: "Comp_1.mp4", folder: "Logos/MakeItReal", type: "video", poster: "MIR_Logo.png" },

    { category: "Motion graphics y grabación de video", type: "youtube", id: "VvyqaNpiQ44", title: "Pieza audiovisual 1" },
    { category: "Motion graphics y grabación de video", type: "youtube", id: "t7cIGUmWTGo", title: "Pieza audiovisual 2" },
    { category: "Motion graphics y grabación de video", type: "youtube", id: "IjbAZRg1Hcg", title: "Pieza audiovisual 3" },
    { category: "Motion graphics y grabación de video", type: "youtube", id: "2vNZFpGo_kE", title: "Pieza audiovisual 4" },
    { category: "Motion graphics y grabación de video", type: "youtube", id: "RNd6ZQHbxqg", title: "Pieza audiovisual 5" },
    { category: "Motion graphics y grabación de video", type: "youtube", id: "txi2KugEZGg", title: "Pieza audiovisual 6" },

    { category: "Tutoriales", type: "youtube", id: "yTzGGvY-n4o", title: "Tutorial 1" },
    { category: "Tutoriales", type: "youtube", id: "i1XM0w_uu8s", title: "Tutorial 2" },
    { category: "Tutoriales", type: "youtube", id: "WG33KjwL5R0", title: "Tutorial 3" },
    { category: "Tutoriales", type: "youtube", id: "O5UT8bS_cb0", title: "Tutorial 4" },

    { category: "Documentos", type: "document", src: "casa.pptx", title: "Casa" },
    { category: "Documentos", type: "document", src: "historia de terror.pdf", title: "Historia de terror" },
    { category: "Infografía", type: "document", src: "8M.pdf", folder: "Infografia", title: "8M" },
    { category: "Infografía", type: "document", src: "Máquina Económica.pdf", folder: "Infografia", title: "Máquina Económica" },
    { category: "Infografía", type: "document", src: "persona juridica.pdf", folder: "Infografia", title: "Persona jurídica" },
    { category: "Ilustración", type: "document", src: "Red Bull.pdf", folder: "Ilustraciones/RED BULL", title: "Red Bull" },
    { category: "Logos", type: "document", src: "Gift-Chest.pdf", folder: "Logos/GiftChest", title: "Gift Chest" }
  ];

  const section = document.getElementById("mis-obras");
  if (!section) return;

  const grid = section.querySelector("[data-creaciones-grid]");
  const count = section.querySelector("[data-work-count]");
  const filters = Array.from(section.querySelectorAll("[data-category]"));
  const basePath = "./_media/creaciones/";
  const foldersByCategory = {
    "Fotografía": "Fotografia",
    "Electrónica": "Electronica",
    "Ilustración": "Ilustraciones",
    "Infografía": "Infografia",
    "Logos": "Logos",
    "Documentos": ""
  };

  function getAssetPath(work) {
    const folder = work.folder || foldersByCategory[work.category] || "";
    const encodedFolder = folder.split("/").map(encodeURIComponent).join("/");
    return basePath + (encodedFolder ? encodedFolder + "/" : "") + encodeURIComponent(work.src);
  }

  function getTitle(work) {
    if (work.title) return work.title;
    const fileName = work.src.replace(/\.[^.]+$/, "").replace(/%20/gi, " ").replace(/[_-]+/g, " ").trim();
    const folder = work.folder ? work.folder.split("/").pop() : "";
    return (folder ? folder + " — " : "") + fileName;
  }

  function createCaption(work) {
    const caption = document.createElement("div");
    caption.className = "creaciones__caption";

    const title = document.createElement("h3");
    title.className = "creaciones__title";
    title.textContent = getTitle(work);

    const category = document.createElement("p");
    category.className = "creaciones__category";
    category.textContent = work.category;

    caption.append(title, category);
    return caption;
  }

  function createItem(work) {
    const item = document.createElement("article");
    item.className = "creaciones__item";

    const media = document.createElement("div");
    media.className = "creaciones__media";

    if (work.type === "youtube") {
      const button = document.createElement("button");
      button.className = "creaciones__video-trigger";
      button.type = "button";
      button.setAttribute("aria-label", "Reproducir " + work.title);

      const thumbnail = document.createElement("img");
      thumbnail.src = "https://i.ytimg.com/vi/" + work.id + "/hqdefault.jpg";
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      thumbnail.decoding = "async";

      const play = document.createElement("span");
      play.className = "creaciones__play";
      play.setAttribute("aria-hidden", "true");
      play.textContent = "▶";

      button.append(thumbnail, play);
      button.addEventListener("click", function () {
        const frame = document.createElement("iframe");
        frame.className = "creaciones__video-frame";
        frame.src = "https://www.youtube-nocookie.com/embed/" + work.id + "?autoplay=1";
        frame.title = work.title + " — YouTube";
        frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.allowFullscreen = true;
        frame.loading = "lazy";
        button.replaceWith(frame);
      }, { once: true });

      media.appendChild(button);
    } else if (work.type === "video") {
      const video = document.createElement("video");
      video.className = "creaciones__local-video";
      video.controls = true;
      video.preload = "none";
      video.playsInline = true;
      video.src = getAssetPath(work);
      if (work.poster) {
        video.poster = getAssetPath({ category: work.category, folder: work.folder, src: work.poster });
      }
      media.appendChild(video);
    } else if (work.type === "document") {
      media.classList.add("creaciones__document");
      const link = document.createElement("a");
      link.className = "creaciones__document-link";
      link.href = getAssetPath(work);
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const type = document.createElement("span");
      type.className = "creaciones__document-type";
      type.textContent = work.src.split(".").pop().toUpperCase();

      const title = document.createElement("span");
      title.className = "creaciones__title";
      title.textContent = getTitle(work);
      link.append(type, title);
      media.appendChild(link);
    } else {
      const link = document.createElement("a");
      link.className = "creaciones__image-link";
      link.href = getAssetPath(work);
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const image = document.createElement("img");
      image.className = "creaciones__image";
      image.src = getAssetPath(work);
      image.alt = getTitle(work);
      image.loading = "lazy";
      image.decoding = "async";
      link.appendChild(image);
      media.appendChild(link);
    }

    item.append(media, createCaption(work));
    return item;
  }

  function render(category) {
    const visibleWorks = category === "all" ? works : works.filter(function (work) {
      return work.category === category;
    });

    grid.replaceChildren();
    visibleWorks.forEach(function (work) {
      grid.appendChild(createItem(work));
    });

    count.textContent = visibleWorks.length + (visibleWorks.length === 1 ? " pieza" : " piezas");
  }

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      filters.forEach(function (filter) {
        const isActive = filter === button;
        filter.classList.toggle("is-active", isActive);
        filter.setAttribute("aria-pressed", String(isActive));
      });

      render(button.dataset.category);
    });
  });

  render("all");
})();
