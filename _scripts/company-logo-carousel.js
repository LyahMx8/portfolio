const companyLogos = [
  { file: "Cavelier.png", name: "Cavelier Abogados" },
  { file: "Glauser.png", name: "Glauser" },
  { file: "Haceb.png", name: "Haceb" },
  { file: "Indyon.png", name: "Indyon" },
  { file: "LogoMerey.png", name: "Merey" },
  { file: "titularizadora.png", name: "Titularizadora Colombiana" },
  { file: "Banco_Pichincha_nuevo.png", name: "Banco Pichincha" },
  { file: "MIC.png", name: "MIC" },
  { file: "Movies-white.png", name: "Movies", light: true },
  { file: "adidas.webp", name: "adidas" },
  { file: "AEA-Imagotipo.png", name: "Ayuda en Acción Colombia" },
  { file: "LOGO-HTC.png.webp", name: "HomeTech Colombia" },
  { file: "avvio.png", name: "Avvio" },
  { file: "abbvie-logo-header.svg", name: "abbvie" },
  { file: "calzacosta.svg", name: "Calzacosta" },
  { file: "logo-kumbre.png", name: "Kumbre" },
  { file: "sergio-arboleda.png", name: "Universidad Sergio Arboleda" },
  { file: "Cavelier.png", name: "Cavelier" },
  { file: "cemex.png", name: "Cemex" },
  { file: "colombina.png", name: "Colombina" },
  { file: "ecoquim-LOGOTIPO.png", name: "Ecoquim" },
  { file: "farmacias-pasteur.png", name: "Farmacias Pasteur" },
  { file: "fuego.png", name: "Fuego Entretenimiento" },
  { file: "gilead.png", name: "Gilead", light: true },
  { file: "honda-motos.png", name: "Honda Motos" },
  { file: "logo-zalemto.png", name: "Zalemto Studios" },
  { file: "logoBlacksip.webp", name: "BlackSip" },
  { file: "mercadolibre-tucarro.png", name: "MercadoLibre Tu Carro" },
  { file: "neoris-epam-white.png", name: "EPAM Neoris", light: true },
  { file: "northstar.svg", name: "NorthStar" },
  { file: "pasteur.png", name: "Pasteur" },
  { file: "pgd.png", name: "Publicis Global Delivery", light: true },
  { file: "reebok.png", name: "Reebok" },
  { file: "rinvoq.png", name: "Rinvoq" },
  { file: "serotav.png", name: "Sero Taller Audiovisual" },
  { file: "supernus.png", name: "Supernus" },
  { file: "tucarro.png", name: "TuCarro" },
  { file: "Vivanda.webp", name: "Vivanda" },
  { file: "wunderman.png", name: "Wunderman Thompson" }
];

const logoTrack = document.querySelector(".empresas__track");

if (logoTrack) {
  const createLogoGroup = (isDuplicate) => {
    const group = document.createElement("ul");
    group.className = "empresas__group";

    if (isDuplicate) {
      group.setAttribute("aria-hidden", "true");
    }

    companyLogos.forEach((logo) => {
      const item = document.createElement("li");
      item.className = logo.light
        ? "empresas__item empresas__item--light"
        : "empresas__item";

      const image = document.createElement("img");
      image.src = `./_media/empresas/${logo.file}`;
      image.alt = isDuplicate ? "" : logo.name;
      image.loading = "lazy";
      image.decoding = "async";

      item.appendChild(image);
      group.appendChild(item);
    });

    return group;
  };

  logoTrack.append(createLogoGroup(false), createLogoGroup(true));

  const logoCarousel = document.querySelector(".empresas");

  if ("IntersectionObserver" in window && logoCarousel) {
    const carouselObserver = new IntersectionObserver(([entry]) => {
      logoTrack.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
    });

    carouselObserver.observe(logoCarousel);
  } else {
    logoTrack.style.animationPlayState = "running";
  }
}
