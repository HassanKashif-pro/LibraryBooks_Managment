(function () {
  "use strict";

  const books = [
    { id: "F-101", title: "The Quiet Atlas", author: "Maya Reed", genre: "Travel", available: true },
    { id: "F-102", title: "A House of Salt", author: "Nora Ellis", genre: "Fiction", available: false },
    { id: "F-103", title: "Small Worlds, Big Ideas", author: "Amir Shah", genre: "Science", available: true },
    { id: "F-104", title: "The Art of Learning", author: "Leah Morgan", genre: "Education", available: true },
    { id: "F-105", title: "Gardens After Rain", author: "Samir Khan", genre: "Nature", available: false }
  ];

  window.LibraryData = {
    defaultBooks: books.map(function (book) { return Object.assign({}, book); }),
    getBooks: function () {
      return window.LibraryStorage.get("library.books", this.defaultBooks);
    },
    saveBooks: function (value) {
      return window.LibraryStorage.set("library.books", value);
    },
    getMembers: function () {
      return window.LibraryStorage.get("library.members", []);
    },
    saveMembers: function (value) {
      return window.LibraryStorage.set("library.members", value);
    },
    getTransactions: function () {
      return window.LibraryStorage.get("library.transactions", []);
    },
    saveTransactions: function (value) {
      return window.LibraryStorage.set("library.transactions", value);
    }
  };
})();
