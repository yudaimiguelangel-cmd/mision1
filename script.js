// Selecciona todos los items de la galería
const items = document.querySelectorAll(".item");

// Observer para detectar cuando cada item entra en la pantalla
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
      }
    });
  },
  { threshold: 0.3 }
);

// Observa cada item
items.forEach(item => observer.observe(item));
