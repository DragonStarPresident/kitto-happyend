// 保存まわり。localStorage が使えない環境でも落ちないよう、すべて try/catch で包む。
(function () {
  const HAE = window.HAE;
  const KEY_RUN = "hae.run.v1";
  const KEY_LIB = "hae.library.v1";
  const KEY_SET = "hae.settings.v1";

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 保存なしで続行 */ }
  }
  function remove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }

  HAE.store = {
    saveRun(run) { write(KEY_RUN, run); },
    loadRun() { return read(KEY_RUN, null); },
    clearRun() { remove(KEY_RUN); },

    library() { return read(KEY_LIB, []); },
    addBook(book) {
      const lib = read(KEY_LIB, []);
      lib.unshift(book);
      write(KEY_LIB, lib.slice(0, 100));
    },

    settings() { return Object.assign({ speed: 60, volume: 60 }, read(KEY_SET, {})); },
    saveSettings(s) { write(KEY_SET, s); },
  };
})();
