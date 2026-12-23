(function () {
  "use strict";

  window.LibraryStorage = {
    get: function (key, fallback) {
      try {
        const value = window.localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
      } catch (error) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        return false;
      }
    },
    remove: function (key) {
      window.localStorage.removeItem(key);
    }
  };

  if (window.localStorage.getItem("library.books") === null) {
    window.LibraryStorage.set("library.books", window.LibraryData.defaultBooks);
  }
  if (window.localStorage.getItem("library.members") === null) {
    window.LibraryStorage.set("library.members", []);
  }
  if (window.localStorage.getItem("library.transactions") === null) {
    window.LibraryStorage.set("library.transactions", []);
  }
})();
