(function () {
  var headerRoot = document.querySelector("[data-header-root]");
  var toggle = document.querySelector("[data-nav-toggle]");
  var panel = document.querySelector("[data-nav-panel]");
  var yearNode = document.querySelector("[data-current-year]");
  var triggers = Array.prototype.slice.call(
    document.querySelectorAll("[data-mega-trigger]")
  );
  var megaPanels = Array.prototype.slice.call(
    document.querySelectorAll("[data-mega-panel]")
  );

  function closeMegaPanels() {
    triggers.forEach(function (trigger) {
      trigger.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    });

    megaPanels.forEach(function (megaPanel) {
      megaPanel.classList.remove("is-open");
    });
  }

  function openMegaPanel(key) {
    closeMegaPanels();

    var trigger = document.querySelector('[data-mega-trigger="' + key + '"]');
    var megaPanel = document.querySelector('[data-mega-panel="' + key + '"]');

    if (!trigger || !megaPanel) {
      return;
    }

    trigger.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    megaPanel.classList.add("is-open");
  }

  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var isOpen = panel.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");

      if (!isOpen) {
        closeMegaPanels();
      }
    });
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var key = trigger.getAttribute("data-mega-trigger");
      var isOpen = trigger.classList.contains("is-open");

      if (isOpen) {
        closeMegaPanels();
        return;
      }

      openMegaPanel(key);
    });
  });

  document.addEventListener("click", function (event) {
    if (!headerRoot || headerRoot.contains(event.target)) {
      return;
    }

    closeMegaPanels();

    if (panel && panel.classList.contains("is-open") && window.innerWidth <= 980) {
      panel.classList.remove("is-open");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
      }
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMegaPanels();

      if (panel && panel.classList.contains("is-open") && window.innerWidth <= 980) {
        panel.classList.remove("is-open");
        if (toggle) {
          toggle.setAttribute("aria-expanded", "false");
        }
      }
    }
  });

  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }
})();
