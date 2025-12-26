(function trackRealColumnsButton() {
  function findBtn() {
    return Array.from(document.querySelectorAll("button"))
      .find(b =>
        (b.innerText || "").trim() === "Columns" &&
        b.className.includes("transition-colors")
      );
  }

  window.__REAL_COLUMNS_BTN__ = findBtn();

  setInterval(() => {
    const btn = findBtn();
    if (btn) window.__REAL_COLUMNS_BTN__ = btn;
  }, 700);

  console.debug("[columns-btn-watcher] active");
})();
