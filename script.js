const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const revealItems = document.querySelectorAll("[data-reveal]");
const form = document.querySelector("#contactForm");

menuToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => observer.observe(item));

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const nome = String(data.get("nome") || "").trim();
  const idade = String(data.get("idade") || "").trim();
  const endereco = String(data.get("endereco") || "").trim();

  const message = [
    "Olá, João Ricardo Micelli. Vim pelo site e gostaria de iniciar uma conversa sobre terapia.",
    "",
    `Nome: ${nome}`,
    `Idade: ${idade}`,
    `Endereço: ${endereco}`,
  ].join("\n");

  const url = `https://wa.me/5521989539612?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
