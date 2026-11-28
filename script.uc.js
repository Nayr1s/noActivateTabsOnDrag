(function () {
  window.addEventListener("click", (e) => {
    const closeBtn = e.target.closest(".tab-close-button");
    if (!closeBtn) return;

    const tab = closeBtn.closest(".tabbrowser-tab");
    if (!tab || tab.pinned) return;

    e.preventDefault();
    e.stopPropagation();

    if (tab.selected) {
      gBrowser.tabContainer.advanceSelectedTab(1, true);
    }
    gBrowser.discardBrowser(tab);
  }, true);
})();
