/*
  Menu principal rétractable + sous-menu « Les jeux » (R112)

*/
document.addEventListener("DOMContentLoaded", () => {
  // Menu principal (bouton ☰)
  const btn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".site-nav");

  if (btn && nav) {
    const setMenu = (open) => {
      nav.toggleAttribute("hidden", !open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    };

    btn.addEventListener("click", () => setMenu(nav.hasAttribute("hidden")));

    // Échap ferme le menu et rend le focus au bouton
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        btn.focus();
      }
    });
  }

  // Sous-menu « Les jeux » (flèche ▾)
  document.querySelectorAll(".submenu-toggle").forEach((t) => {
    const sub = document.getElementById(t.getAttribute("aria-controls"));
    if (!sub) return;
    t.addEventListener("click", () => {
      const open = sub.hasAttribute("hidden");
      sub.toggleAttribute("hidden", !open);
      t.setAttribute("aria-expanded", String(open));
    });
  });
});