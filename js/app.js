(function () {
  "use strict";

  window.LibraryApp = {
    escapeHtml: function (value) {
      return String(value == null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    },
    notify: function (message, isError) {
      const status = document.getElementById("app-status") || document.getElementById("borrow-status");
      if (!status) return;
      status.textContent = message;
      status.className = isError ? "app-status is-error" : "app-status";
      status.hidden = false;
      window.clearTimeout(status.hideTimer);
      status.hideTimer = window.setTimeout(function () { status.hidden = true; }, 5000);
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    const page = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".site-nav a").forEach(function (link) {
      const target = link.getAttribute("href");
      if (target === page) link.setAttribute("aria-current", "page");
    });
  });
})();
