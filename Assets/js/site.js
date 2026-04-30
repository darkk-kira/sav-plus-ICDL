// Shared UI behavior for SAV+ School pages
(() => {
  const navbar = document.getElementById("navbar");
  const mobileMenu = document.getElementById("mobile-menu");

  // Sticky navbar shadow on scroll
  if (navbar) {
    const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu toggle (requires a button with [data-mobile-menu-toggle]).
  // Some pages already use an inline onclick, so avoid binding twice.
  const toggles = document.querySelectorAll("[data-mobile-menu-toggle]");
  if (mobileMenu && toggles.length) {
    toggles.forEach((btn) => {
      if (btn.hasAttribute("onclick")) return;
      btn.addEventListener("click", () => mobileMenu.classList.toggle("open"));
    });
  }

  // Close the mobile menu after choosing a link.
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.remove("open"));
    });
  }

  // Reveal on scroll
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (revealEls.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => obs.observe(el));
  }
})();

