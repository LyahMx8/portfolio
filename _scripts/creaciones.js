(function () {
  const works = [
    { category: "Fotografía", src: "Canon People Pro.jpg" },
    { category: "Fotografía", src: "Chorro de quevedo.jpg" },
    { category: "Fotografía", src: "Canon People Pro Villa de Leyva.jpg" },
    { category: "Fotografía", src: "barrio.jpeg " },
    { category: "Fotografía", src: "couple.jpg" },
    { category: "Fotografía", src: "Frente a Frente fotograma.jpg" },
    { category: "Fotografía", src: "iglesia.jpeg" },
    { category: "Fotografía", src: "iglesia dos.jpeg" },
    { category: "Fotografía", src: "bubblegum.jpg" },
    { category: "Fotografía", src: "lunita.jpg" },
    { category: "Fotografía", src: "novios.jpg" },
    { category: "Fotografía", src: "Johnny.jpg" },
    { category: "Fotografía", src: "Unguento merey promo navidad.jpg" },
    { category: "Fotografía", src: "Parque los novios.jpg" },
    { category: "Fotografía", src: "lobo.jpg" },
    { category: "Fotografía", src: "Pareja.png" },
    { category: "Fotografía", src: "Color.jpg" },
    { category: "Fotografía", src: "Color edicion.jpg" },
    { category: "Fotografía", src: "cabana.jpg" },
    { category: "Fotografía", src: "Villa de Leyva.jpg" },
    { category: "Fotografía", src: "pueblito.jpg" },
    { category: "Fotografía", src: "pueblito artificial.jpg" },
    { category: "Fotografía", src: "Chorro de quevedo.jpg" },
    { category: "Fotografía", src: "navilladeleyva.jpg" },
    { category: "Fotografía", src: "_MG_0628.jpg" },
    { category: "Fotografía", src: "_MG_0722.JPG" },
    { category: "Fotografía", src: "_MG_0726.JPG" },
    { category: "Fotografía", src: "_MG_0736.JPG" },
    { category: "Fotografía", src: "_MG_0737.JPG" },

    { category: "Electrónica", src: "Carro RC se maneja desde el celular con Rhaspberry Pi.jpg" },
    { category: "Electrónica", src: "Carro RC.jpg" },
    { category: "Electrónica", src: "Componentes para ozonificar y secar.jpeg" },
    { category: "Electrónica", src: "Gabinete de secado.jpg" },
    { category: "Electrónica", src: "construccion carro.jpg" },

    { category: "Ilustración", src: "Banner.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "calamars Lauren Babic.jpeg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "carro.jpeg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Edificios isometricos.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Homero.png", folder: "Ilustraciones" },
    { category: "Ilustración", src: "libro del dia ilustracion.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Navidad 2015.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Redbull recreation.png", folder: "Ilustraciones" },
    { category: "Ilustración", src: "escarabajo.jpeg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Tecnologia2.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Wallpaper lowpoly.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "honguito.jpeg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "YimmyMotta.jpg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Esc1.jpg", folder: "Ilustraciones/Movilidad Peatonal" },
    { category: "Ilustración", src: "Logo.png", folder: "Ilustraciones/Movilidad Peatonal" },
    { category: "Ilustración", src: "Paradero.jpg", folder: "Ilustraciones/Movilidad Peatonal" },
    { category: "Ilustración", src: "Personaje.png", folder: "Ilustraciones/Movilidad Peatonal" },
    { category: "Ilustración", src: "KamabokomGonpachiro.jpeg", folder: "Ilustraciones" },
    { category: "Ilustración", src: "HISTORIETA.png", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Redbull recreation.png", folder: "Ilustraciones" },
    { category: "Ilustración", src: "Navidad 2015.jpg", folder: "Ilustraciones" },

    { category: "Infografía", src: "Caso-de-menor-persona-juridica.jpg" },
    { category: "Infografía", src: "Infografia - formatos de imagen_mini.jpg" },
    { category: "Infografía", type: "document", src: "8M.pdf", poster: "./_media/creaciones/Infografia/8M.png", folder: "Infografia", title: "8M" },
    { category: "Infografía", type: "document", src: "Máquina Económica.pdf", poster: "./_media/creaciones/Infografia/maquinaeconomica.png", folder: "Infografia", title: "Máquina Económica" },
    { category: "Infografía", type: "document", src: "persona juridica.pdf", poster: "./_media/creaciones/Infografia/personajuridica.png", folder: "Infografia", title: "Persona jurídica" },
    
    { category: "Logos", src: "bildung.png", folder: "Logos/Bildung" },
    { category: "Logos", src: "isotipo-1024x501.png", folder: "Logos/Bildung" },
    { category: "Logos", src: "logo-300x84.png", folder: "Logos/Bildung" },
    { category: "Logos", src: "Captura.PNG", folder: "Logos/GiftChest" },
    { category: "Logos", src: "Bright Bogota.png", folder: "Logos/Bright" },
    { category: "Logos", src: "Sin-titulo-1.png", folder: "Logos/Kintsugi" },
    { category: "Logos", src: "Sin-titulo-2.png", folder: "Logos/Kintsugi" },
    { category: "Logos", src: "MIR.png", folder: "Logos/MakeItReal" },
    { category: "Logos", src: "Moedigt color.png", folder: "Logos/Moedigt" },
    { category: "Logos", src: "11211943_1000885356602656_735534466_o.jpg", folder: "Logos/Movimiento Gaia" },
    { category: "Logos", src: "IMG-20180409-WA0014.jpg", folder: "Logos/Yoko se escapo" },
    { category: "Logos", src: "Comp_1.mp4", folder: "Logos/MakeItReal", type: "video", poster: "MIR_Logo.png" },
    { category: "Logos", src: "iso.png", folder: "Web/COZYCARRIGE", type: "image" },
    
    { category: "Webs y aplicaciones", src: "BOLD test.mp4", folder: "Web", type: "video" },
    { category: "Webs y aplicaciones", src: "calculadora.mp4", folder: "Web", type: "video" },
    { category: "Webs y aplicaciones", src: "Captura.png", folder: "Web/COZYCARRIGE", type: "image" },
    { category: "Webs y aplicaciones", src: "Captura2.png", folder: "Web/COZYCARRIGE", type: "image" },
    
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
      media.style.backgroundImage = `url(${work.poster})`;
      media.style.backgroundSize = `cover`;
      media.style.backgroundPosition = `center`;
      const link = document.createElement("a");
      link.className = "creaciones__document-link";
      link.href = getAssetPath(work);
      link.target = "_blank";
      link.tagName = "";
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
