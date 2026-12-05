document.addEventListener("DOMContentLoaded", function () {
  const popup = document.getElementById("contact-popup");
  const opener = document.querySelector("[data-contact-open]");
  const closeButton = document.querySelector("[data-contact-close]");
  const panel = popup?.querySelector(".contact-panel");
  const form = document.getElementById("contact-form");
  const topicInput = document.getElementById("contact-topic");
  const tabPanel = document.getElementById("contact-tab-panel");
  const tabs = Array.from(document.querySelectorAll(".contact-tab"));
  const description = form?.elements.namedItem("description");
  const characterCount = document.querySelector("[data-character-count]");
  let previousFocus = null;

  if (!popup || !opener || !closeButton || !panel || !form || !topicInput) {
    return;
  }

  function openPopup() {
    previousFocus = document.activeElement;
    popup.classList.add("is-open");
    popup.setAttribute("aria-hidden", "false");
    document.body.classList.add("contact-popup-open");
    requestAnimationFrame(function () {
      closeButton.focus();
    });
  }

  function closePopup() {
    if (!popup.classList.contains("is-open")) return;
    popup.classList.remove("is-open");
    popup.setAttribute("aria-hidden", "true");
    document.body.classList.remove("contact-popup-open");
    previousFocus?.focus();
  }

  function selectTab(tab, moveFocus) {
    tabs.forEach(function (item) {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    topicInput.value = tab.dataset.topic;
    tabPanel?.setAttribute("aria-labelledby", tab.id);
    if (moveFocus) tab.focus();
  }

  opener.addEventListener("click", openPopup);
  closeButton.addEventListener("click", closePopup);

  popup.addEventListener("click", function (event) {
    if (event.target === popup) closePopup();
  });

  document.addEventListener("keydown", function (event) {
    if (!popup.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      closePopup();
      return;
    }

    if (event.key !== "Tab") return;
    const focusable = Array.from(
      panel.querySelectorAll(
        'button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), textarea:not([disabled])',
      ),
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectTab(tab, false);
    });

    tab.addEventListener("keydown", function (event) {
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      }
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex === index) return;

      event.preventDefault();
      selectTab(tabs[nextIndex], true);
    });
  });

  description?.addEventListener("input", function () {
    if (characterCount) characterCount.textContent = description.value.length;
  });

});
