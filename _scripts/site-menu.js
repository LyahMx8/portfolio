document.addEventListener("DOMContentLoaded", function () {
  const menu = document.getElementById("site-menu");
  const cover = document.getElementById("portada");
  if (!menu || !cover) return;

  const links = Array.from(menu.querySelectorAll('a.site-menu__link[href^="#"]'));
  const menuToggle = menu.querySelector(".site-menu__brand");
  const homeLink = links.find(function (link) {
    return link.hash === "#inicio";
  });
  const jobs = document.querySelector(".jobs");

  function setMenuExpanded(expanded) {
    menu.classList.toggle("site-menu--expanded", expanded);
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", String(expanded));
    }
  }

  function updateMenu() {
    const coverHeight = cover.getBoundingClientRect().height;
    const pastCover = window.scrollY >= coverHeight;
    menu.classList.toggle("site-menu--visible", pastCover);
    if (!pastCover) setMenuExpanded(false);

    let activeLink = homeLink;
    let activePosition = Number.NEGATIVE_INFINITY;
    const readingLine = window.innerHeight * 0.42;

    links.forEach(function (link) {
      if (link === homeLink) return;

      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;

      const top = target.getBoundingClientRect().top;
      if (top <= readingLine && top > activePosition) {
        activeLink = link;
        activePosition = top;
      }
    });

    links.forEach(function (link) {
      if (link === activeLink) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenuExpanded(!menu.classList.contains("site-menu--expanded"));
    });
  }

  menu.addEventListener("click", function (event) {
    if (event.target.closest(".site-menu__link")) {
      setMenuExpanded(false);
    }
  });

  window.addEventListener("scroll", updateMenu, { passive: true });
  window.addEventListener("resize", updateMenu, { passive: true });
  jobs?.addEventListener("scroll", updateMenu, { passive: true });
  updateMenu();
});
