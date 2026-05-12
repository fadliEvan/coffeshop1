// NAVBAR EFFECT

window.addEventListener("scroll", () => {

  const header = document.querySelector(".header");

  header.classList.toggle("active", window.scrollY > 100);

});

// SCROLL REVEAL

ScrollReveal({

  distance: "80px",
  duration: 2000,
  delay: 200

});

ScrollReveal().reveal(".hero-content", {
  origin: "top"
});

ScrollReveal().reveal(".about-image", {
  origin: "left"
});

ScrollReveal().reveal(".about-content", {
  origin: "right"
});

ScrollReveal().reveal(".card", {
  origin: "bottom",
  interval: 200
});

ScrollReveal().reveal(".gallery-container img", {
  origin: "bottom",
  interval: 150
});

ScrollReveal().reveal(".contact-box", {
  origin: "bottom"
});

// FLOATING EFFECT

const floatingBtn = document.querySelector(".floating-btn");

floatingBtn.addEventListener("mouseenter", () => {

  floatingBtn.style.transform = "scale(1.2)";

});

floatingBtn.addEventListener("mouseleave", () => {

  floatingBtn.style.transform = "scale(1)";

});