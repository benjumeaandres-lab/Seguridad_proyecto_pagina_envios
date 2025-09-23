// =================== Carrusel de imágenes ===================
const carouselImages = document.querySelectorAll('.carousel img');
let currentImage = 0;

function showImage(index) {
  carouselImages.forEach((img, i) => {
    img.classList.toggle('active', i === index);
  });
}
function nextImage() {
  currentImage = (currentImage + 1) % carouselImages.length;
  showImage(currentImage);
}
setInterval(nextImage, 3500);
showImage(currentImage);

// =================== Barra de tracking ===================
document.getElementById('trackingForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const trackingNumber = document.getElementById('trackingInput').value.trim();
  const resultDiv = document.getElementById('trackingResult');
  if (trackingNumber === "123456") {
    resultDiv.textContent = "✅ Estado: Entregado en destino final.";
  } else if (trackingNumber.length > 5) {
    resultDiv.textContent = "🚚 Estado: En tránsito - última actualización hoy.";
  } else {
    resultDiv.textContent = "⚠️ Número de guía inválido o no encontrado.";
  }
});

// =================== Carrusel de testimonios ===================
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
let currentTestimonial = 0;

function showTestimonial(index) {
  testimonialSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}
function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonialSlides.length;
  showTestimonial(currentTestimonial);
}
setInterval(nextTestimonial, 5000);
showTestimonial(currentTestimonial);

// =================== Flecha para volver arriba ===================
const scrollBtn = document.getElementById('scrollToTop');
window.addEventListener("scroll", () => {
  scrollBtn.style.display = (document.documentElement.scrollTop > 300) ? "block" : "none";
});
scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
