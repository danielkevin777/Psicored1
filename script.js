// Año automático
document.getElementById("year").textContent = new Date().getFullYear();

// Modal
const modal = document.getElementById("modal");
const openLogin = document.getElementById("openLogin");

openLogin.addEventListener("click", () => {
  modal.style.display = "flex";
});

function closeModal() {
  modal.style.display = "none";
}

// Cerrar modal con ESC
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Scroll suave hacia servicios
function scrollToFeatures() {
  document.getElementById("servicios").scrollIntoView({
    behavior: "smooth",
  });
}

// Login (simulación)
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  
  const email = document.getElementById("email").value;
  alert("Sesión iniciada (demo): " + email);

  closeModal();
});

// Chat demo
function openChat() {
  alert("Abrir chat de ayuda (demo)");
}
