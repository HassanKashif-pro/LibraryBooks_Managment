(function () {
  "use strict";

  function renderCatalog() {
    const tableBody = document.getElementById("catalog-tbody");
    if (!tableBody) return;

    const search = (document.getElementById("catalog-search-input").value || "").toLowerCase();
    const genre = document.getElementById("catalog-genre-filter").value;
    const books = window.LibraryData.getBooks();
    const filtered = books.filter(function (book) {
      const matchesSearch = [book.id, book.title, book.author, book.genre]
        .join(" ").toLowerCase().includes(search);
      return matchesSearch && (!genre || book.genre === genre);
    });

    tableBody.innerHTML = filtered.length ? filtered.map(function (book) {
      const action = book.available
        ? '<a class="text-link" href="borrow.html?title=' + encodeURIComponent(book.title) + '">Borrow</a>'
        : '<span class="availability unavailable">On loan</span>';
      return "<tr>" +
        "<th scope=\"row\">" + window.LibraryApp.escapeHtml(book.id) + "</th>" +
        "<td>" + window.LibraryApp.escapeHtml(book.title) + "</td>" +
        "<td>" + window.LibraryApp.escapeHtml(book.author) + "</td>" +
        "<td>" + window.LibraryApp.escapeHtml(book.genre) + "</td>" +
        "<td><span class=\"availability " + (book.available ? "available" : "unavailable") + "\">" +
        (book.available ? "Available" : "On loan") + "</span></td>" +
        "<td>" + action + "</td></tr>";
    }).join("") : '<tr><td colspan="6">No books match your search.</td></tr>';
  }

  function populateControls() {
    const books = window.LibraryData.getBooks();
    const filter = document.getElementById("catalog-genre-filter");
    if (filter) {
      const selected = filter.value;
      const genres = Array.from(new Set(books.map(function (book) { return book.genre; }))).sort();
      filter.innerHTML = '<option value="">All genres</option>' +
        genres.map(function (genre) { return '<option>' + window.LibraryApp.escapeHtml(genre) + "</option>"; }).join("");
      filter.value = selected;
    }

    const datalist = document.getElementById("catalog-titles");
    if (datalist) {
      datalist.innerHTML = books.map(function (book) {
        return "<option value=\"" + window.LibraryApp.escapeHtml(book.title) + "\"></option>";
      }).join("");
    }
  }

  function initialize() {
    populateControls();
    renderCatalog();
    ["catalog-search-input", "catalog-genre-filter"].forEach(function (id) {
      const control = document.getElementById(id);
      if (control) {
        control.addEventListener(control.tagName === "SELECT" ? "change" : "input", renderCatalog);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

  window.LibraryBooks = { render: renderCatalog, populate: populateControls };
})();
