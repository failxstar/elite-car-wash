/* Theme bootstrap (loaded early to prevent flash of wrong theme) */
(() => {
  const KEY = "elite-theme";
  let theme = "dark";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") {
      theme = saved;
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      theme = "light";
    }
  } catch {
    theme = "dark";
  }
  document.documentElement.setAttribute("data-theme", theme);

  function syncButtons(active) {
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const next = active === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", `Switch to ${next} mode`);
      btn.setAttribute("title", `Switch to ${next} mode`);
      btn.setAttribute("aria-pressed", String(active === "light"));
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", active === "light" ? "#f4f7fa" : "#080d14");
  }

  window.addEventListener("DOMContentLoaded", () => {
    syncButtons(document.documentElement.getAttribute("data-theme") || "dark");
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem(KEY, next);
        } catch {
          // ignore storage restrictions
        }
        syncButtons(next);
      });
    });
  });
})();
