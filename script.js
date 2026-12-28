const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const config = window.UPBOT_CONFIG || {};
const contactLink = document.getElementById("contactLink");
const channelLink = document.getElementById("channelLink");

if (config.developerWhatsApp && config.developerWhatsApp !== "https://wa.me/") {
  contactLink.href = config.developerWhatsApp;
} else {
  contactLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Tautan WhatsApp developer belum diatur. Silakan isi developerWhatsApp di config.js.");
  });
}

if (config.channelWhatsApp && config.channelWhatsApp !== "#") {
  channelLink.href = config.channelWhatsApp;
} else {
  channelLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Tautan kanal WhatsApp belum diatur. Silakan isi channelWhatsApp di config.js.");
  });
}
