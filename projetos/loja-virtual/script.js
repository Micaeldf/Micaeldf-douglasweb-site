/* Nova Store — demonstração de loja virtual */
const PRODUTOS = [
  { id: 1, emoji: "🎧", cat: "Áudio",     nome: "Fone Bluetooth Pro",     de: 329.9, por: 199.9,  parcela: 12, grad: "g1", badge: "-39%" },
  { id: 2, emoji: "⌚", cat: "Wearables", nome: "Smartwatch Fit 2",       de: 449.9, por: 349.9,  parcela: 12, grad: "g2", badge: "-22%" },
  { id: 3, emoji: "🔊", cat: "Áudio",     nome: "Caixa de Som Boom",      de: 399.9, por: 259.9,  parcela: 10, grad: "g3", badge: "-35%" },
  { id: 4, emoji: "⌨️", cat: "Periféricos", nome: "Teclado Mecânico RGB", de: 419.9, por: 289.9,  parcela: 10, grad: "g4", badge: "-31%" },
  { id: 5, emoji: "🖱️", cat: "Periféricos", nome: "Mouse Gamer 12K",      de: 229.9, por: 149.9,  parcela: 6,  grad: "g2", badge: "-35%" },
  { id: 6, emoji: "📷", cat: "Câmeras",   nome: "Webcam Full HD",         de: 299.9, por: 229.9,  parcela: 8,  grad: "g1", badge: "-23%" },
  { id: 7, emoji: "🔌", cat: "Carregadores", nome: "Carregador Turbo 65W", de: 149.9, por: 89.9,  parcela: 4,  grad: "g3", badge: "-40%" },
  { id: 8, emoji: "💻", cat: "Acessórios", nome: "Suporte Notebook",      de: 189.9, por: 119.9,  parcela: 6,  grad: "g4", badge: "-37%" }
];

const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const grid = document.getElementById("productGrid");
grid.innerHTML = PRODUTOS.map((p) => `
  <article class="card">
    <div class="card-media ${p.grad}">
      <span class="badge">${p.badge}</span>
      <button class="fav" aria-label="Favoritar">♡</button>
      ${p.emoji}
    </div>
    <div class="card-body">
      <span class="card-cat">${p.cat}</span>
      <h3 class="card-title">${p.nome}</h3>
      <span class="card-price">
        <span class="price-old">${brl(p.de)}</span>
        <span class="price-now">${brl(p.por)}</span>
      </span>
      <span class="price-inst">ou ${p.parcela}x de ${brl(p.por / p.parcela)}</span>
      <button class="add-btn" data-id="${p.id}">Adicionar ao carrinho</button>
    </div>
  </article>
`).join("");

/* ---------- Carrinho ---------- */
const carrinho = [];
const drawer = document.getElementById("drawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function abrirCarrinho(open) {
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("open", open);
}

function renderCarrinho() {
  cartCount.textContent = carrinho.reduce((s, i) => s + i.qtd, 0);
  cartTotal.textContent = brl(carrinho.reduce((s, i) => s + i.por * i.qtd, 0));

  if (!carrinho.length) {
    cartItems.innerHTML = '<p class="drawer-empty">Seu carrinho está vazio.</p>';
    return;
  }
  cartItems.innerHTML = carrinho.map((i) => `
    <div class="cart-item">
      <span class="cart-thumb">${i.emoji}</span>
      <div class="cart-info">
        <strong>${i.nome}</strong>
        <span>${i.qtd}x ${brl(i.por)}</span>
      </div>
      <button class="cart-remove" data-remove="${i.id}" aria-label="Remover">✕</button>
    </div>
  `).join("");
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2200);
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  const p = PRODUTOS.find((x) => x.id === Number(btn.dataset.id));
  const item = carrinho.find((x) => x.id === p.id);
  if (item) item.qtd++;
  else carrinho.push({ ...p, qtd: 1 });
  renderCarrinho();
  toast(`"${p.nome}" adicionado ao carrinho`);
});

cartItems.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-remove]");
  if (!btn) return;
  const id = Number(btn.dataset.remove);
  const idx = carrinho.findIndex((x) => x.id === id);
  if (idx > -1) carrinho.splice(idx, 1);
  renderCarrinho();
});

document.getElementById("cartBtn").addEventListener("click", () => abrirCarrinho(true));
document.getElementById("closeCart").addEventListener("click", () => abrirCarrinho(false));
overlay.addEventListener("click", () => abrirCarrinho(false));
document.getElementById("checkout").addEventListener("click", () => {
  if (!carrinho.length) return toast("Seu carrinho está vazio.");
  toast("Demonstração — aqui iria para o checkout 🎉");
});

document.getElementById("year").textContent = new Date().getFullYear();
renderCarrinho();
