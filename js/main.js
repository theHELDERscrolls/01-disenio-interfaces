const MAX_WIDTH = 908;

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar-mobile");
const navLinks = document.querySelectorAll(".navbar-mobile a");
const statExp = document.querySelector(".stats-number-exp");
const statRepairs = document.querySelector(".stats-number-repairs");
const statWins = document.querySelector(".stats-number-wins");

// Listener y forEach para manejar el navbar desplegable en mobile
menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("open");

  if (window.innerWidth < MAX_WIDTH) {
    document.body.classList.toggle("no-scroll");
  }
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.toggle("open");

    if (window.innerWidth < MAX_WIDTH) {
      document.body.classList.toggle("no-scroll");
    }
  });
});

function animateCounter(element, duration = 3000, suffix = "") {
  const target = +element.dataset.target;
  let startTime = null;

  function update(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = timestamp - startTime;

    const value = Math.min(Math.floor((progress / duration) * target), target);

    element.textContent = value.toLocaleString() + suffix;

    if (progress < duration) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString() + suffix;
    }
  }

  requestAnimationFrame(update);
}

animateCounter(statExp, 3000, "+");
animateCounter(statRepairs, 3000, "+");
animateCounter(statWins, 3000);

// Reviews Slider
const track = document.querySelector(".reviews-track");
const dots = document.querySelectorAll(".reviews-dot");
const prevBtn = document.querySelector(".reviews-btn-prev");
const nextBtn = document.querySelector(".reviews-btn-next");
let currentSlide = 0;
const totalSlides = document.querySelectorAll(".reviews-card").length;

function slide(index) {
  if (index < 0) index = totalSlides - 1;
  if (index >= totalSlides) index = 0;
  currentSlide = index;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

prevBtn.addEventListener("click", () => slide(currentSlide - 1));
nextBtn.addEventListener("click", () => slide(currentSlide + 1));

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => slide(index));
});

setInterval(() => slide(currentSlide + 1), 5000);
