(function () {
  "use strict";

  function initialize() {
    const form = document.getElementById("borrow-form");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = document.getElementById("reader-name").value.trim();
      const email = document.getElementById("reader-email").value.trim();
      const title = document.getElementById("book-title").value.trim();
      const genre = document.getElementById("book-genre").value;
      const note = document.getElementById("reader-note").value.trim();
      const books = window.LibraryData.getBooks();
      const book = books.find(function (item) {
        return item.title.toLowerCase() === title.toLowerCase();
      });

      if (!book) {
        window.LibraryApp.notify("Please choose a title from the catalog.", true);
        return;
      }
      if (!book.available) {
        window.LibraryApp.notify("\"" + book.title + "\" is currently on loan.", true);
        return;
      }

      book.available = false;
      window.LibraryData.saveBooks(books);
      window.LibraryMembers.save(name, email);

      const transactions = window.LibraryData.getTransactions();
      transactions.push({
        id: "T-" + Date.now().toString(36).toUpperCase(),
        bookId: book.id,
        bookTitle: book.title,
        memberName: name,
        memberEmail: window.LibraryMembers.normalizeEmail(email),
        genre: genre || book.genre,
        note: note,
        type: "borrow",
        borrowedAt: new Date().toISOString(),
        returnedAt: null
      });
      window.LibraryData.saveTransactions(transactions);

      const status = document.getElementById("borrow-status");
      status.textContent = "Borrow request recorded for \"" + book.title + "\".";
      status.className = "form-status is-success";
      window.LibraryApp.notify("Borrow request recorded.", false);
      form.reset();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
