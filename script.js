const revealItems = document.querySelectorAll(".section-reveal");
const glowCards = document.querySelectorAll(".glow-card");
const animatedCards = document.querySelectorAll(".work-card, .skill-card");
const topbar = document.querySelector(".topbar");
const aboutLayout = document.querySelector(".about-layout");
const aboutTriggerLine = document.querySelector(".about-trigger-line");
const galleries = document.querySelectorAll("[data-gallery]");

const updateAboutLayout = () => {
  aboutLayout.classList.remove("is-stacked");
  const shouldStack = window.innerWidth < 650 || aboutTriggerLine.getClientRects().length > 1;
  aboutLayout.classList.toggle("is-stacked", shouldStack);
};

updateAboutLayout();
window.addEventListener("resize", updateAboutLayout);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

animatedCards.forEach((card, index) => {
  card.style.setProperty("--delay", `${(index % 3) * 90}ms`);
  card.classList.add("section-reveal");
  revealObserver.observe(card);
});

glowCards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--y", `${event.clientY - rect.top}px`);
  });
});

galleries.forEach((gallery) => {
  const mainImage = gallery.querySelector("[data-gallery-main]");
  const heading = gallery.querySelector("[data-gallery-heading]");
  const description = gallery.querySelector("[data-gallery-description]");
  const thumbs = gallery.querySelectorAll("[data-gallery-thumb]");

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      mainImage.src = thumb.dataset.src;
      mainImage.alt = thumb.dataset.alt;
      heading.textContent = thumb.dataset.title;
      description.textContent = thumb.dataset.description;

      thumbs.forEach((item) => {
        const isActive = item === thumb;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
    });
  });
});

window.addEventListener("scroll", () => {
  topbar.classList.toggle("is-scrolled", window.scrollY > 24);
});
