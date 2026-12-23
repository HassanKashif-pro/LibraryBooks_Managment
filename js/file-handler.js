(function () {
  "use strict";

  function exportData() {
    const payload = {
      books: window.LibraryData.getBooks(),
      members: window.LibraryData.getMembers(),
      transactions: window.LibraryData.getTransactions()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "folio-library-data.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const data = JSON.parse(reader.result);
        if (!Array.isArray(data.books) || !Array.isArray(data.members) || !Array.isArray(data.transactions)) {
          throw new Error("Invalid library data file.");
        }
        window.LibraryData.saveBooks(data.books);
        window.LibraryData.saveMembers(data.members);
        window.LibraryData.saveTransactions(data.transactions);
        window.LibraryBooks.populate();
        window.LibraryBooks.render();
        window.LibraryApp.notify("Library data imported.");
      } catch (error) {
        window.LibraryApp.notify(error.message || "The selected file could not be imported.", true);
      }
    };
    reader.readAsText(file);
  }

  function initialize() {
    const exportButton = document.getElementById("export-data");
    const importButton = document.getElementById("import-data");
    const fileInput = document.getElementById("import-file");
    if (exportButton) exportButton.addEventListener("click", exportData);
    if (importButton && fileInput) {
      importButton.addEventListener("click", function () { fileInput.click(); });
      fileInput.addEventListener("change", function () {
        importData(fileInput.files[0]);
        fileInput.value = "";
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
