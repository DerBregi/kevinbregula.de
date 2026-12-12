(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  setupMobileNav();
  setupContactForm();

  function setupMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const links = document.getElementById("site-nav");
    if (!toggle || !links) return;

    toggle.addEventListener("click", function () {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    });

    links.addEventListener("click", function (event) {
      if (event.target.tagName !== "A") return;
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Menü öffnen");
    });
  }

  // Versand per fetch, damit Besucher auf der Seite bleiben. Ohne JavaScript
  // greift das normale action-Attribut des Formulars (Formspree-Danke-Seite).
  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (!form || !status) return;

    form.addEventListener("submit", async function (event) {
      event.preventDefault();

      if (form.action.includes("DEINE_FORM_ID")) {
        showStatus("Das Formular ist noch nicht eingerichtet (Formspree-ID fehlt). Bitte schreiben Sie direkt eine E-Mail.", "error");
        return;
      }

      const button = form.querySelector("button[type=submit]");
      button.disabled = true;
      showStatus("Wird gesendet …", "");

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          const data = await response.json().catch(function () { return {}; });
          const detail = data.errors ? data.errors.map(function (e) { return e.message; }).join(", ") : "";
          throw new Error(detail || "Status " + response.status);
        }

        form.reset();
        showStatus("Vielen Dank! Ihre Nachricht ist angekommen – ich melde mich zeitnah.", "success");
      } catch (error) {
        console.error("Kontaktformular konnte nicht gesendet werden:", error);
        showStatus("Leider ist beim Senden ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder schreiben Sie direkt eine E-Mail.", "error");
      } finally {
        button.disabled = false;
      }
    });

    function showStatus(message, type) {
      status.textContent = message;
      status.className = "form-status" + (type ? " " + type : "");
    }
  }
})();
