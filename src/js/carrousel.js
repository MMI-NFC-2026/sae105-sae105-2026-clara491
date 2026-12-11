/*
  Carrousel de la galerie « En images »
  Pages où on le voit :
    - lanterne.html  (section « En images »)
    - archipel.html  (section « En images »)
*/
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".carousel").forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const slides = [...track.children];
    const prev = carousel.querySelector(".carousel-prev");
    const next = carousel.querySelector(".carousel-next");
    const dots = [...carousel.querySelectorAll(".carousel-dots a")];

    // Numéro de la diapo visible = position du défilement / largeur d'une diapo
    const current = () => Math.round(track.scrollLeft / track.clientWidth);
    const goTo = (i) => track.scrollTo({ left: i * track.clientWidth });

    const update = () => {
      const i = current();
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
      dots.forEach((d, n) => d.toggleAttribute("aria-current", n === i));
    };

    prev.addEventListener("click", () => goTo(current() - 1));
    next.addEventListener("click", () => goTo(current() + 1));
    dots.forEach((d, n) =>
      d.addEventListener("click", (e) => {
        e.preventDefault();
        goTo(n);
      })
    );
    track.addEventListener("scroll", () => requestAnimationFrame(update));
    update();
  });
});