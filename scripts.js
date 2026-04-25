const whatsappNumber = "919790937291";

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  menuBtn.textContent = navMenu.classList.contains("open") ? "×" : "☰";
});

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    products.forEach((product) => {
      if (filter === "all" || product.dataset.category === filter) {
        product.classList.remove("hide");
      } else {
        product.classList.add("hide");
      }
    });
  });
});

document.querySelectorAll(".buy-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const title = button.dataset.title;
    const price = button.dataset.price;

    const message =
      `Hello Dr. Arun Vijayaragavan, I want to buy this photograph:%0A%0A` +
      `Image: ${title}%0A` +
      `Price: ₹${price}%0A%0A` +
      `Please share payment and delivery details.`;

    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  });
});

const whatsappBtn = document.getElementById("whatsappBtn");

whatsappBtn.href =
  `https://wa.me/${whatsappNumber}?text=Hello Dr. Arun Vijayaragavan, I want to inquire about buying photographs or booking a shoot.`;

const revealElements = document.querySelectorAll(
  ".collection-card, .product-card, .license-card, .section-label, .section h2, .contact-box, .photographer-card"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.15 });

revealElements.forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});