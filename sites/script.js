/* =========================================================
   Douglas Web — Página de vendas: Sites para Empresas
   ========================================================= */

(function () {
  "use strict";

  var WHATSAPP = "5547999552295";

  /* ---------- Ano no rodapé ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header com sombra ao rolar ---------- */
  var header = document.getElementById("header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");

  function fecharMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var aberto = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", aberto ? "true" : "false");
      toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) fecharMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") fecharMenu();
    });
  }

  /* ---------- Animação de entrada ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Plano escolhido -> vai para o formulário ---------- */
  var selectPlano = document.getElementById("plano");
  document.querySelectorAll("[data-plano]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (selectPlano) selectPlano.value = btn.getAttribute("data-plano");
      var nome = document.getElementById("nome");
      if (nome) {
        setTimeout(function () { nome.focus({ preventScroll: true }); }, 350);
      }
    });
  });

  /* ---------- Formulário -> WhatsApp ---------- */
  var form = document.getElementById("leadForm");
  var note = document.getElementById("formNote");

  function limparMensagem() {
    if (!note) return;
    note.textContent = "";
    note.className = "form-note";
  }

  function marcar(el, invalido) {
    if (!el) return;
    el.classList.toggle("invalid", invalido);
    el.setAttribute("aria-invalid", invalido ? "true" : "false");
  }

  if (form) {
    form.addEventListener("input", function (e) {
      if (e.target.classList) e.target.classList.remove("invalid");
      limparMensagem();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      limparMensagem();

      var nome = document.getElementById("nome");
      var empresa = document.getElementById("empresa");
      var whatsapp = document.getElementById("whatsapp");
      var mensagem = document.getElementById("mensagem");

      var erros = [];
      var nomeOk = nome && nome.value.trim().length >= 2;
      var empresaOk = empresa && empresa.value.trim().length >= 2;
      var digits = whatsapp ? whatsapp.value.replace(/\D/g, "") : "";
      var zapOk = digits.length >= 10 && digits.length <= 13;

      marcar(nome, !nomeOk);
      marcar(empresa, !empresaOk);
      marcar(whatsapp, !zapOk);
      if (!nomeOk) erros.push("nome");
      if (!empresaOk) erros.push("empresa");
      if (!zapOk) erros.push("WhatsApp");

      if (erros.length) {
        if (note) {
          note.textContent = "Confira: " + erros.join(", ") + ".";
          note.className = "form-note error";
        }
        (!nomeOk ? nome : !empresaOk ? empresa : whatsapp).focus();
        return;
      }

      var linhas = [
        "Olá Douglas! Vim pela página de sites para empresas.",
        "",
        "Nome: " + nome.value.trim(),
        "Empresa: " + empresa.value.trim(),
        "WhatsApp: " + whatsapp.value.trim(),
        "Plano de interesse: " + (selectPlano ? selectPlano.value : "Ainda não sei")
      ];

      var extra = mensagem ? mensagem.value.trim() : "";
      if (extra) linhas.push("", "Detalhes: " + extra);

      var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(linhas.join("\n"));

      if (note) {
        note.textContent = "Abrindo o WhatsApp com sua mensagem…";
        note.className = "form-note ok";
      }

      var win = window.open(url, "_blank", "noopener");
      if (!win) window.location.href = url;

      form.reset();
    });
  }
})();
