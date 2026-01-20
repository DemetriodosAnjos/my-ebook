// =========================
// Utilidades
// =========================

// Abre link em nova aba
const openLink = (url) => window.open(url, "_blank");

// Adiciona evento de clique se o elemento existir
const onClick = (el, fn) => el && el.addEventListener("click", fn);


// =========================
// Ano automático no rodapé
// =========================
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();


// =========================
// Links de checkout
// =========================
const CHECKOUT_URL = "https://seu-link-de-checkout-ou-pagamento.com";
const CHECKOUT_BASIC = "https://seu-link-do-pdf.com";
const CHECKOUT_PREMIUM = "https://seu-link-da-mentoria.com";


// =========================
// Botões de compra
// =========================
onClick(document.getElementById("cta-button"), () => openLink(CHECKOUT_URL));
onClick(document.getElementById("cta-button-bottom"), () => openLink(CHECKOUT_URL));
onClick(document.getElementById("buy-basic"), () => openLink(CHECKOUT_BASIC));
onClick(document.getElementById("buy-premium"), () => openLink(CHECKOUT_PREMIUM));

// =========================
// Carrossel de Cards (lado a lado + autoplay)
// =========================

const track = document.querySelector(".carousel-track");
const slides = Array.from(document.querySelectorAll(".testimonial-card"));
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

function updateCarousel() {
  const cardWidth = slides[0].getBoundingClientRect().width + 24; // card + gap
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  updateCarousel();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateCarousel();
}

nextBtn.addEventListener("click", () => {
  nextSlide();
  resetAutoplay();
});

prevBtn.addEventListener("click", () => {
  prevSlide();
  resetAutoplay();
});

// Autoplay a cada 4 segundos
let autoplay = setInterval(nextSlide, 4000);

function resetAutoplay() {
  clearInterval(autoplay);
  autoplay = setInterval(nextSlide, 4000);
}

window.addEventListener("resize", updateCarousel);


// =========================
// FAQ (abre/fecha)
// =========================
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  onClick(question, () => {
    const isOpen = item.classList.contains("open");

    // Fecha todos
    faqItems.forEach((i) => i.classList.remove("open"));

    // Abre apenas o clicado
    if (!isOpen) item.classList.add("open");
  });
});
