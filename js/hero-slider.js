const heroSlider =
  document.querySelector(".hero__slider");

const slides =
  document.querySelectorAll(".hero__slide");

let current = 0;

function showSlide(index) {

  slides.forEach(slide => {
    slide.classList.remove(
      "hero__slide--active"
    );
  });

  slides[index].classList.add(
    "hero__slide--active"
  );
}

function nextSlide() {

  current =
   (current + 1) % slides.length;

  showSlide(current);
}

setInterval(nextSlide, 5000);