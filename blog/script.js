/* Blog Douglas Web — filtros, busca e utilidades */

(function initAno() {
  const ano = document.getElementById("year");
  if (ano) ano.textContent = new Date().getFullYear();
})();

(function initFiltros() {
  const botoes = document.querySelectorAll("[data-filtro]");
  const cards = document.querySelectorAll(".card-post");
  const input = document.getElementById("buscar");
  const contador = document.getElementById("contador");
  const vazio = document.getElementById("vazio");

  if (!botoes.length || !cards.length) return;

  let categoria = "todos";

  function aplicar() {
    const termo = (input && input.value || "").trim().toLocaleLowerCase("pt-BR");
    let visiveis = 0;

    cards.forEach(function (card) {
      const pelaCategoria = categoria === "todos" || card.dataset.categoria === categoria;
      const texto = (card.textContent || "").toLocaleLowerCase("pt-BR");
      const ok = pelaCategoria && (!termo || texto.indexOf(termo) !== -1);
      card.hidden = !ok;
      if (ok) visiveis += 1;
    });

    if (contador) {
      contador.textContent = visiveis + (visiveis === 1 ? " artigo" : " artigos");
    }
    if (vazio) vazio.hidden = visiveis !== 0;
  }

  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      botoes.forEach(function (outro) { outro.classList.remove("is-active"); });
      botao.classList.add("is-active");
      categoria = botao.dataset.filtro;
      aplicar();
    });
  });

  if (input) input.addEventListener("input", aplicar);
  aplicar();
})();

(function initCopiarLink() {
  const botao = document.getElementById("copiarLink");
  if (!botao) return;

  botao.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(window.location.href);
      botao.textContent = "Link copiado!";
    } catch (erro) {
      botao.textContent = "Copie a URL da barra";
    }
    setTimeout(function () { botao.textContent = "Copiar link"; }, 2500);
  });
})();
