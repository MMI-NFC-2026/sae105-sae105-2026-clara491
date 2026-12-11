/*
  Visionneuse photo (lightbox) — ticket #3, demande de Nadia Benmoussa
  Pages où on la voit :
    - lanterne.html  (fiche Lanterne : grande photo + galerie)
    - archipel.html  (fiche Archipel : grande photo + galerie)

  Principe : chaque photo agrandissable est entourée d'un lien
  <a class="lightbox-link" href="grande-photo.webp">. Sans JavaScript,
  le lien ouvre simplement la photo. Avec JavaScript, on l'affiche
  dans une <dialog> par-dessus la page.
*/
document.addEventListener("DOMContentLoaded", () => {
  const liens = [...document.querySelectorAll(".lightbox-link")];
  if (liens.length === 0) return; // pas de photo sur cette page

  // 1. On crée la boîte de dialogue une seule fois
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Photo agrandie");
  dialog.innerHTML = `
    <button class="lightbox-btn lightbox-close" type="button" aria-label="Fermer la photo" autofocus>✕</button>
    <figure class="lightbox-figure">
      <img class="lightbox-img" src="" alt="" />
      <figcaption class="lightbox-caption"></figcaption>
    </figure>
    <button class="lightbox-btn lightbox-prev" type="button" aria-label="Photo précédente">‹</button>
    <button class="lightbox-btn lightbox-next" type="button" aria-label="Photo suivante">›</button>
    <p class="lightbox-count" aria-live="polite"></p>
  `;
  document.body.append(dialog);

  const img = dialog.querySelector(".lightbox-img");
  const legende = dialog.querySelector(".lightbox-caption");
  const compteur = dialog.querySelector(".lightbox-count");
  let index = 0;
  let declencheur = null; // le lien cliqué, pour y revenir à la fermeture

  // 2. Afficher la photo n° i (on boucle : après la dernière, la première)
  const afficher = (i) => {
    index = (i + liens.length) % liens.length;
    const lien = liens[index];
    const vignette = lien.querySelector("img");

    img.src = lien.getAttribute("href");
    img.alt = vignette ? vignette.alt : "";

    // Légende : celle de la <figure> qui contient la photo, s'il y en a une
    const figcaption = lien.closest("figure")?.querySelector("figcaption");
    const texte = lien.dataset.caption || (figcaption ? figcaption.textContent.trim() : "");
    legende.textContent = texte;
    legende.hidden = texte === "";

    compteur.textContent = `Photo ${index + 1} sur ${liens.length}`;
  };

  // 3. Ouvrir au clic sur une photo
  liens.forEach((lien, i) => {
    lien.addEventListener("click", (e) => {
      e.preventDefault();
      declencheur = lien;
      afficher(i);
      dialog.showModal(); // par-dessus la page, focus piégé, Échap ferme
    });
  });

  // 4. Boutons précédent / suivant / fermer
  dialog.querySelector(".lightbox-prev").addEventListener("click", () => afficher(index - 1));
  dialog.querySelector(".lightbox-next").addEventListener("click", () => afficher(index + 1));
  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());

  // Flèches du clavier
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") afficher(index - 1);
    if (e.key === "ArrowRight") afficher(index + 1);
  });

  // Clic sur le fond sombre = fermer
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  // 5. À la fermeture : retour sur la photo cliquée, sans bouger la page
  dialog.addEventListener("close", () => {
    if (declencheur) declencheur.focus({ preventScroll: true });
  });
});