const initUnloadRegularTabs = () => {
  if (!window.gBrowser) return;

  window.addEventListener(
    "click",
    (e) => {
      if (e.button !== 0) return;

      const resetBtn = e.target.closest(".tab-reset-button");
      if (!resetBtn) return;

      const tab = resetBtn.closest(".tabbrowser-tab");
      if (!tab || tab.pinned || tab.hasAttribute("zen-essential")) return;

      e.preventDefault();
      e.stopImmediatePropagation();

      if (tab.selected) {
        const nextTab = [...gBrowser.tabs].find(
          (t) => t !== tab && !t.closing && !t.hasAttribute("pending")
        );
        if (nextTab) {
          gBrowser.selectedTab = nextTab;
        } else {
          gBrowser.tabContainer.advanceSelectedTab(1, true);
        }
      }

      gBrowser.discardBrowser(tab);
    },
    true
  );
};

if (document.readyState === "complete") {
  initUnloadRegularTabs();
} else {
  window.addEventListener("load", initUnloadRegularTabs, { once: true });
}
