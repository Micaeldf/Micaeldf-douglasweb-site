/* GestorPro — dashboard (demonstração) */
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");

function toggleSidebar(open) {
  sidebar.classList.toggle("open", open);
  overlay.classList.toggle("open", open);
}
document.getElementById("menuBtn").addEventListener("click", () => toggleSidebar(true));
document.getElementById("sidebarClose").addEventListener("click", () => toggleSidebar(false));
overlay.addEventListener("click", () => toggleSidebar(false));

/* Marca o link ativo na navegação lateral */
document.querySelectorAll(".side-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".side-link").forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    if (window.innerWidth <= 860) toggleSidebar(false);
  });
});

/* Anima as barras do gráfico ao carregar */
window.addEventListener("load", () => {
  document.querySelectorAll(".bar").forEach((bar) => {
    const h = bar.style.getPropertyValue("--h");
    bar.style.height = "0%";
    setTimeout(() => { bar.style.height = h; }, 120);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
