const backToTopButton = document.createElement("button");
backToTopButton.className = "back-to-top";
backToTopButton.type = "button";
backToTopButton.setAttribute("aria-label", "Volver arriba");
backToTopButton.textContent = "↑";
document.body.append(backToTopButton);

const updateBackToTopVisibility = () => {
  backToTopButton.classList.toggle("is-visible", window.scrollY > 300);

  const footer = document.querySelector("footer");
  if (!footer) return;

  const buttonBounds = backToTopButton.getBoundingClientRect();
  const footerBounds = footer.getBoundingClientRect();
  const overlapsFooter =
    footerBounds.top < buttonBounds.bottom &&
    footerBounds.bottom > buttonBounds.top;

  backToTopButton.classList.toggle("over-footer", overlapsFooter);
};

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
window.addEventListener("resize", updateBackToTopVisibility);
updateBackToTopVisibility();

backToTopButton.addEventListener("click", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "instant" : "smooth",
  });
});
