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
  const nameInput = form?.elements.namedItem("name");
  const companyInput = form?.elements.namedItem("company");
  const emailInput = form?.elements.namedItem("email");
  const countryCodeInput = form?.elements.namedItem("countryCode");
  const phoneInput = form?.elements.namedItem("phone");
  const linkInput = form?.elements.namedItem("link");
  const submitButton = form?.querySelector(".contact-submit");
  const submitLabel = form?.querySelector("[data-submit-label]");
  const formStatus = document.getElementById("contact-form-status");
  let previousFocus = null;

  if (
    !popup ||
    !opener ||
    !closeButton ||
    !panel ||
    !form ||
    !topicInput ||
    !(nameInput instanceof HTMLInputElement) ||
    !(companyInput instanceof HTMLInputElement) ||
    !(emailInput instanceof HTMLInputElement) ||
    !(countryCodeInput instanceof HTMLSelectElement) ||
    !(phoneInput instanceof HTMLInputElement) ||
    !(description instanceof HTMLTextAreaElement) ||
    !(linkInput instanceof HTMLInputElement) ||
    !(submitButton instanceof HTMLButtonElement) ||
    !(submitLabel instanceof HTMLElement) ||
    !(formStatus instanceof HTMLElement) ||
    !(characterCount instanceof HTMLElement)
  ) {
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

  function setStatus(state, message) {
    formStatus.dataset.state = state;
    formStatus.textContent = message;
  }

  function clearStatus() {
    formStatus.removeAttribute("data-state");
    formStatus.textContent = "";
  }

  function setSubmitting(isSubmitting) {
    form.setAttribute("aria-busy", String(isSubmitting));
    submitButton.disabled = isSubmitting;
    submitLabel.textContent = isSubmitting ? "Enviando..." : "Enviar mensaje";
    form.querySelectorAll('input:not([type="hidden"]), select, textarea').forEach(function (field) {
      field.disabled = isSubmitting;
    });
    tabs.forEach(function (tab) {
      tab.disabled = isSubmitting;
    });
  }

  function validateForm() {
    const phoneDigits = phoneInput.value.replace(/\D/g, "").length;
    const phoneHasValidFormat = /^[0-9\s().-]{7,25}$/.test(phoneInput.value);

    nameInput.setCustomValidity(
      nameInput.value.trim().length >= 2 ? "" : "Escribe tu nombre completo (mínimo 2 caracteres).",
    );
    companyInput.setCustomValidity(
      companyInput.value.trim().length >= 2 ? "" : "Escribe el nombre de tu empresa.",
    );
    phoneInput.setCustomValidity(
      phoneHasValidFormat && phoneDigits >= 7 && phoneDigits <= 15
        ? ""
        : "Ingresa un teléfono válido con entre 7 y 15 dígitos.",
    );
    description.setCustomValidity(
      description.value.trim().length >= 10 ? "" : "Escribe un mensaje de al menos 10 caracteres.",
    );

    return form.reportValidity();
  }

  function createSubmissionData() {
    const data = new FormData(form);
    [nameInput, companyInput, emailInput, countryCodeInput, phoneInput, description, linkInput].forEach(
      function (field) {
        data.set(field.name, field.value.trim());
      },
    );
    return data;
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
        'button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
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

  form.addEventListener("input", function (event) {
    const field = event.target;
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      field.setCustomValidity("");
    }

    if (formStatus.dataset.state === "error" || formStatus.dataset.state === "success") {
      clearStatus();
    }
  });

  description.addEventListener("input", function () {
    characterCount.textContent = String(description.value.length);
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearStatus();
    if (!validateForm()) return;

    const selectedTab = tabs.find(function (tab) {
      return tab.getAttribute("aria-selected") === "true";
    });
    const formData = createSubmissionData();
    setSubmitting(true);
    setStatus("sending", "Enviando tu mensaje...");

    try {
      let response;
      try {
        response = await fetch(form.action, {
          method: form.method.toUpperCase(),
          body: formData,
        });
      } catch (error) {
        console.error("No se pudo conectar con el servicio de contacto.", error);
        setStatus("error", "No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.");
        return;
      }

      let result;
      try {
        result = await response.json();
      } catch (error) {
        console.error("El servicio de contacto devolvió una respuesta inválida.", error);
        setStatus("error", "Recibimos una respuesta inesperada. Inténtalo de nuevo más tarde.");
        return;
      }

      if (!response.ok || result?.success !== true) {
        const message = typeof result?.message === "string" ? result.message.trim() : "";
        setStatus("error", message || "No se pudo enviar el mensaje. Inténtalo de nuevo.");
        return;
      }

      form.reset();
      if (selectedTab) selectTab(selectedTab, false);
      characterCount.textContent = "0";
      setStatus("success", "¡Mensaje enviado! \n Gracias por escribirme; te responderé pronto.");
    } finally {
      setSubmitting(false);
    }
  });
});
