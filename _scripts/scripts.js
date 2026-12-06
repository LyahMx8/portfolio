function validateEmail(sEmail) {
  var filter = /^[\w\-\.\+]+\@[a-zA-Z0-9\.\-]+\.[a-zA-z0-9]{2,4}$/;
  if (filter.test(sEmail)) {
    return true;
  } else {
    return false;
  }
}

async function submitForm(email, password) {
  const response = await fetch("filename.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ email1: email, password1: password }),
  });
  const data = await response.text();
  if (data === "success") {
    document.querySelector("form")?.reset();
  }
  alert(data);
}

document.body.addEventListener("copy", function () {
  if (typeof window.getSelection == "undefined") return;
  var miblog = document.getElementsByTagName("body")[0];
  var seleccionar = window.getSelection();
  if (("" + seleccionar).length < 10) return;
  var nuevodiv = document.createElement("div");
  nuevodiv.style.position = "absolute";
  nuevodiv.style.left = "-99999px";
  miblog.appendChild(nuevodiv);
  nuevodiv.appendChild(seleccionar.getRangeAt(0).cloneContents());
  if (seleccionar.getRangeAt(0).commonAncestorContainer.nodeName == "PRE") {
    nuevodiv.innerHTML = "<pre>" + nuevodiv.innerHTML + "</pre>";
  }
  nuevodiv.innerHTML +=
    "<br/><br/>Contenido copiado de: <a href='" +
    document.location.href +
    "'>" +
    document.location.href +
    "</a><br/>&copy; Portafolio peatonal - Lyah Motta. Todos los derechos reservados.";
  seleccionar.selectAllChildren(nuevodiv);
  window.setTimeout(function () {
    miblog.removeChild(nuevodiv);
  }, 200);
});

document.addEventListener("click", (e) => {
  const anchor = e.target.closest('a[href^="#"]');
  if (!anchor) return;
  const hash = anchor.getAttribute("href");
  if (!hash || hash.length <= 1) return;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  if (history.pushState) history.pushState(null, "", hash);
});