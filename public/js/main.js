// ============ Mobile nav ============
(function () {
  const burger = document.getElementById("navBurger");
  const links = document.getElementById("navLinks");
  const cta = document.querySelector(".nav-cta");
  if (!burger || !links) return;

  burger.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    if (cta) cta.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

// ============ Hero carousel ============
(function () {
  const carousel = document.getElementById("heroCarousel");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
  const dotsWrap = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `Aller à la photo ${i + 1}`);
    if (i === 0) dot.classList.add("is-active");
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.children);

  function goTo(index) {
    slides[current].classList.remove("is-active");
    dots[current].classList.remove("is-active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("is-active");
    dots[current].classList.add("is-active");
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAutoplay() {
    clearInterval(timer);
    timer = setInterval(next, 4500);
  }

  nextBtn.addEventListener("click", () => { next(); startAutoplay(); });
  prevBtn.addEventListener("click", () => { prev(); startAutoplay(); });

  startAutoplay();
})();

// ============ Animated slogan (typewriter) ============
(function () {
  const el = document.getElementById("heroSlogan");
  if (!el) return;

  const slogans = [
    "Chaque ronronnement commence par une adoption.",
    "France, Luxembourg, Canada, Suisse — un foyer les attend.",
    "Adoptez responsable, aimez pour la vie.",
  ];

  let sIndex = 0, cIndex = 0, deleting = false;
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  cursor.textContent = "\u00A0";

  function tick() {
    const current = slogans[sIndex];
    el.textContent = current.slice(0, cIndex);
    el.appendChild(cursor);

    if (!deleting && cIndex < current.length) {
      cIndex++;
      setTimeout(tick, 45);
    } else if (!deleting && cIndex === current.length) {
      deleting = true;
      setTimeout(tick, 1800);
    } else if (deleting && cIndex > 0) {
      cIndex--;
      setTimeout(tick, 25);
    } else {
      deleting = false;
      sIndex = (sIndex + 1) % slogans.length;
      setTimeout(tick, 300);
    }
  }

  tick();
})();
