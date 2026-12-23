(function () {
  "use strict";

  function normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
  }

  function saveMember(name, email) {
    const members = window.LibraryData.getMembers();
    const normalizedEmail = normalizeEmail(email);
    const existing = members.find(function (member) { return normalizeEmail(member.email) === normalizedEmail; });
    if (existing) {
      existing.name = String(name).trim();
      existing.updatedAt = new Date().toISOString();
    } else {
      members.push({
        id: "M-" + Date.now().toString(36).toUpperCase(),
        name: String(name).trim(),
        email: normalizedEmail,
        createdAt: new Date().toISOString()
      });
    }
    window.LibraryData.saveMembers(members);
  }

  function initialize() {
    const form = document.getElementById("borrow-form");
    if (!form) return;

    const title = new URLSearchParams(window.location.search).get("title");
    if (title) document.getElementById("book-title").value = title;

    const recent = window.LibraryData.getMembers().slice(-1)[0];
    if (recent) {
      document.getElementById("reader-name").value = recent.name || "";
      document.getElementById("reader-email").value = recent.email || "";
    }

    form.addEventListener("submit", function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        form.reportValidity();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

  window.LibraryMembers = { save: saveMember, normalizeEmail: normalizeEmail };
})();
