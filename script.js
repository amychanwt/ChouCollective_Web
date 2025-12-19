document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------
       SCROLL REVEAL ANIMATION
    ------------------------------------------------ */
  const observerOptions = {
    threshold: 0.15, // Trigger animation when 15% of the item is visible
    rootMargin: "0px 0px -50px 0px", // Trigger slightly before the bottom
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  // Find all elements with data-reveal="true"
  document.querySelectorAll('[data-reveal="true"]').forEach((el) => {
    observer.observe(el);
  });

  const heroImg = document.querySelector(".hero img");
  window.addEventListener("scroll", () => {
    if (heroImg) {
      const scrollPos = window.scrollY;
      // Moves the image slightly slower than the scroll for depth
      heroImg.style.transform = `translateY(${scrollPos * 0.4}px)`;
    }
  });
});
