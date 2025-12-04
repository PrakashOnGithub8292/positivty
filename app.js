let slideIndex = 0;
showSlide(slideIndex);

function showSlide(n) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");

  slides.forEach((s) => (s.style.display = "none"));
  dots.forEach((d) => d.classList.remove("active"));

  slides[n].style.display = "block";
  dots[n].classList.add("active");

  slideIndex = n;
}

let index = 0;

function slide(dir) {
  const row = document.getElementById("sliderRow");
  const cards = row.children.length;

  index += dir;

  if (index < 0) index = cards - 1;
  if (index >= cards) index = 0;

  row.style.transform = `translateX(${-index * 100}%)`;
}

// Mobile accordion
const titles = document.querySelectorAll(".footer-title");

titles.forEach((title) => {
  title.addEventListener("click", () => {
    const parent = title.parentElement;
    parent.classList.toggle("open");
  });
});

// Back to top button
const topBtn = document.querySelector(".back-to-top");

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


const items = document.querySelectorAll(".acc-item");

items.forEach(item => {
    const header = item.querySelector(".acc-header");
    const body = item.querySelector(".acc-body");

    header.addEventListener("click", () => {

        const open = document.querySelector(".acc-header.active");
        if (open && open !== header) {
            open.classList.remove("active");
            open.nextElementSibling.style.maxHeight = null;
        }

        header.classList.toggle("active");

        if (header.classList.contains("active")) {
            body.style.maxHeight = body.scrollHeight + "px";
        } else {
            body.style.maxHeight = null;
        }
    });
});

  let currentSlide = 0;
  const slides = document.querySelectorAll('.upcoming-webinars-outer > div');
  const container = document.querySelector('.upcoming-webinars-outer');

  function autoSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    container.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  setInterval(autoSlide, 2000); 
