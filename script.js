document.addEventListener("DOMContentLoaded", () => {
  // Named motion values make the live-demo change quick and safe.
  const HERO_TEXT_OFFSET_Y = 18;
  const HERO_TEXT_DURATION = 0.7;
  const HERO_TEXT_STAGGER = 0.12;
  const HERO_IMAGE_DURATION = 1.1;
  const HERO_IMAGE_DELAY = 0.25;
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("open", !isOpen);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));

  const replies = {
    projects: "Let’s begin with the things I’ve created.",
    interests: "I’m inspired by photography, design, nature and digital culture.",
    gallery: "A collection of places, colors and little moments I’ve captured.",
    about: "A little more about me, my background and what inspires me."
  };
  const reply = document.getElementById("interaction-reply");
  document.querySelectorAll(".explore-choice").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".explore-choice").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      reply.textContent = replies[button.dataset.interest];
      const destinations = {
        projects: "projects",
        interests: "interests",
        gallery: "gallery",
        about: "about"
      };
      const destination = document.getElementById(destinations[button.dataset.interest]);
      if (destination) destination.scrollIntoView({behavior:"smooth", block:"start"});
    });
  });

  document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll(".filter-button").forEach(item => {
        item.classList.toggle("active", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });
      document.querySelectorAll(".project-card").forEach(card => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  const readMore = document.getElementById("read-more");
  const extra = document.querySelector(".about-extra");
  readMore.addEventListener("click", () => {
    const expanded = readMore.getAttribute("aria-expanded") === "true";
    readMore.setAttribute("aria-expanded", String(!expanded));
    extra.hidden = expanded;
    readMore.innerHTML = expanded ? "Read more <span>→</span>" : "Read less <span>↑</span>";
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  // GSAP is used for a subtle entrance; the site remains usable if the CDN is unavailable.
  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.from(".hero-copy > *", {y: HERO_TEXT_OFFSET_Y, opacity: 0, duration: HERO_TEXT_DURATION, stagger: HERO_TEXT_STAGGER, ease: "power2.out"});
    gsap.from(".hero-art", {opacity: 0, duration: HERO_IMAGE_DURATION, delay: HERO_IMAGE_DELAY});
  }


  // Gallery lightbox: previous/next, keyboard navigation and return-to-home.
  const galleryLinks = Array.from(document.querySelectorAll(".gallery-tile"));
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  const lightboxCount = lightbox.querySelector(".lightbox-count");
  const closeLightbox = lightbox.querySelector(".lightbox-close");
  const prevPhoto = lightbox.querySelector(".lightbox-prev");
  const nextPhoto = lightbox.querySelector(".lightbox-next");
  const homeFromLightbox = lightbox.querySelector(".lightbox-home");
  let currentPhoto = 0;
  let lastGalleryTrigger = null;

  function showPhoto(index) {
    currentPhoto = (index + galleryLinks.length) % galleryLinks.length;
    const link = galleryLinks[currentPhoto];
    const image = link.querySelector("img");
    lightboxImage.src = link.getAttribute("href");
    lightboxImage.alt = image ? image.alt : "";
    lightboxCaption.textContent = link.querySelector("span")?.textContent || "";
    lightboxCount.textContent = `${currentPhoto + 1} / ${galleryLinks.length}`;
  }

  function openLightbox(index, trigger) {
    lastGalleryTrigger = trigger;
    showPhoto(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    closeLightbox.focus();
  }

  function hideLightbox(restoreFocus = true) {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    lightboxImage.removeAttribute("src");
    if (restoreFocus && lastGalleryTrigger) lastGalleryTrigger.focus();
  }

  galleryLinks.forEach((link, index) => {
    link.addEventListener("click", event => {
      event.preventDefault();
      openLightbox(index, link);
    });
  });

  prevPhoto.addEventListener("click", () => showPhoto(currentPhoto - 1));
  nextPhoto.addEventListener("click", () => showPhoto(currentPhoto + 1));
  closeLightbox.addEventListener("click", () => hideLightbox());
  homeFromLightbox.addEventListener("click", () => {
    hideLightbox(false);
    window.location.hash = "home";
    document.getElementById("home")?.scrollIntoView({behavior:"smooth"});
  });
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) hideLightbox();
  });

  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "ArrowLeft") { event.preventDefault(); showPhoto(currentPhoto - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); showPhoto(currentPhoto + 1); }
    if (event.key === "Escape") { event.preventDefault(); hideLightbox(); }
  });

});
