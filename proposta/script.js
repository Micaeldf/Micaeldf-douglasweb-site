/* =========================================================
   Douglas Web — Proposta comercial
   Preenche o documento a partir dos parâmetros da URL:
   ?cliente=Nome&plano=essencial|profissional&data=2026-11-14
   O valor vem sempre do plano escolhido (não é editável pela URL).
   Sem o parâmetro "cliente", abre o modo edição (barra no topo).
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Dados dos planos ---------- */
  var PLANOS = {
    essencial: {
      nome: "Essencial",
      valor: 400,
      prazo: "até 7 dias úteis",
      revisoes: "1 rodada de ajustes incluída",
      itens: [
        "Site de 1 página completa, com serviços, horários e contato",
        "Botão de WhatsApp em todos os pontos de contato",
        "Google Meu Negócio configurado (mapa e buscas da região)",
        "Domínio próprio registrado e configurado no 1º ano",
        "Site rápido e adaptado para celular",
        "Publicação, testes e orientação de uso"
      ]
    },
    profissional: {
      nome: "Profissional",
      valor: 600,
      prazo: "até 10 dias úteis",
      revisoes: "2 rodadas de ajustes incluídas",
      itens: [
        "Até 5 páginas: início, serviços, sobre, convênios e contato",
        "Textos ajustados para apresentar a clínica e vender",
        "Google otimizado para buscas locais (SEO local)",
        "Formulário que envia o pedido direto no WhatsApp",
        "Botão de WhatsApp em todos os pontos de contato",
        "Domínio próprio registrado e configurado no 1º ano",
        "Site rápido e adaptado para celular",
        "Publicação, testes e orientação de uso"
      ]
    }
  };

  var MENSALIDADE = 89;
  var DIAS_VALIDADE = 7;
  var CHAVE_SESSAO = "dw-proposta-editor";

  /* ---------- Utilidades ---------- */
  function $(id) { return document.getElementById(id); }

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function brl(n) {
    var texto;
    try {
      texto = n.toLocaleString("pt-BR", {
        minimumFractionDigits: n % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2
      });
    } catch (e) {
      texto = String(n);
    }
    return "R$ " + texto;
  }

  function dataBR(d) {
    return pad2(d.getDate()) + "/" + pad2(d.getMonth() + 1) + "/" + d.getFullYear();
  }

  function dataISO(d) {
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function lerDataISO(valor) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(valor || ""));
    if (!m) return null;
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    if (isNaN(d.getTime())) return null;
    if (d.getMonth() !== Number(m[2]) - 1) return null;
    return d;
  }

  function numeroProposta(nome, emissao) {
    var base = String(nome || "cliente").toLowerCase();
    var hash = 0;
    for (var i = 0; i < base.length; i++) {
      hash = (hash * 31 + base.charCodeAt(i)) >>> 0;
    }
    var codigo = hash.toString(36).toUpperCase();
    while (codigo.length < 4) codigo = "0" + codigo;
    return "DW-" + String(emissao.getFullYear()).slice(2) + pad2(emissao.getMonth() + 1) + "-" + codigo.slice(0, 4);
  }

  /* ---------- Estado inicial ---------- */
  var params = new URLSearchParams(window.location.search);
  var clienteParam = (params.get("cliente") || "").trim();
  var planoParam = (params.get("plano") || "").toLowerCase();
  var dataParam = lerDataISO(params.get("data"));

  var modoCliente = clienteParam.length > 0;

  /* Versão de exemplo (?exemplo=1): usada na página de vendas para mostrar
     como a proposta chega ao cliente. Nunca abre a barra de edição. */
  var modoExemplo = params.get("exemplo") === "1";

  var estado = {
    cliente: clienteParam,
    plano: PLANOS[planoParam] ? planoParam : "profissional",
    emissao: dataParam || new Date()
  };

  if (modoExemplo) {
    estado.cliente = estado.cliente || "Clínica Exemplo";
    estado.emissao = new Date();
  }

  /* Ao recarregar no modo edição, retoma o que já estava digitado */
  if (!modoCliente) {
    try {
      var salvo = JSON.parse(window.sessionStorage.getItem(CHAVE_SESSAO) || "null");
      if (salvo && typeof salvo === "object") {
        if (typeof salvo.cliente === "string") estado.cliente = salvo.cliente;
        if (PLANOS[salvo.plano]) estado.plano = salvo.plano;
      }
    } catch (e) { /* sessionStorage indisponível: segue com o padrão */ }
  }

  var el = {
    toolbar: $("toolbar"),
    inCliente: $("inCliente"),
    inPlano: $("inPlano"),
    hint: $("hint"),
    btnLink: $("btnLink"),
    btnPdf: $("btnPdf"),
    btnPdfFab: $("btnPdfFab"),
    aviso: $("avisoExemplo"),
    docNumero: $("docNumero"),
    tituloCliente: $("tituloCliente"),
    dataEmissao: $("dataEmissao"),
    dataValidade: $("dataValidade"),
    planoNome: $("planoNome"),
    prazoText: $("prazoText"),
    escopo: $("escopo"),
    investBody: $("investBody"),
    parcelasText: $("parcelasText"),
    revisoesText: $("revisoesText"),
    assCliente: $("assCliente"),
    rodapeNumero: $("rodapeNumero"),
    btnAprovar: $("btnAprovar")
  };

  var textoPadraoHint = el.hint ? el.hint.textContent : "";
  var timerHint = null;

  function avisar(mensagem, tipo) {
    if (!el.hint) return;
    el.hint.textContent = mensagem;
    el.hint.className = "toolbar-hint" + (tipo ? " " + tipo : "");
    if (timerHint) clearTimeout(timerHint);
    if (tipo === "ok") {
      timerHint = setTimeout(function () {
        el.hint.textContent = textoPadraoHint;
        el.hint.className = "toolbar-hint";
      }, 4000);
    }
  }

  /* ---------- Renderização do documento ---------- */
  function render() {
    var plano = PLANOS[estado.plano];
    var nome = estado.cliente || "Sua clínica";
    var total = plano.valor;
    var metade = brl(total / 2);
    var validade = new Date(estado.emissao.getTime() + DIAS_VALIDADE * 86400000);
    var numero = numeroProposta(estado.cliente, estado.emissao);

    if (el.tituloCliente) el.tituloCliente.textContent = nome;
    if (el.planoNome) el.planoNome.textContent = plano.nome;
    if (el.prazoText) el.prazoText.textContent = plano.prazo;
    if (el.dataEmissao) el.dataEmissao.textContent = dataBR(estado.emissao);
    if (el.dataValidade) el.dataValidade.textContent = dataBR(validade);
    if (el.docNumero) el.docNumero.textContent = "Nº " + numero;
    if (el.rodapeNumero) el.rodapeNumero.textContent = numero;
    if (el.assCliente) el.assCliente.textContent = estado.cliente || "Cliente";
    if (el.revisoesText) el.revisoesText.textContent = plano.revisoes;
    if (el.parcelasText) el.parcelasText.textContent = "(" + metade + " + " + metade + ")";

    /* Escopo */
    if (el.escopo) {
      el.escopo.textContent = "";
      plano.itens.forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        el.escopo.appendChild(li);
      });
    }

    /* Investimento */
    if (el.investBody) {
      el.investBody.innerHTML =
        '<tr class="destaque">' +
          '<th scope="row">Criação do site — Plano ' + plano.nome +
          '<small>site completo, publicado e testado</small></th>' +
          '<td>' + brl(total) + '</td>' +
        '</tr>' +
        '<tr>' +
          '<th scope="row">Domínio próprio (1º ano)' +
          '<small>registro e configuração inclusos</small></th>' +
          '<td>Incluso</td>' +
        '</tr>' +
        '<tr>' +
          '<th scope="row">Entrada — 50% para iniciar</th>' +
          '<td>' + metade + '</td>' +
        '</tr>' +
        '<tr>' +
          '<th scope="row">Entrega — 50% na publicação</th>' +
          '<td>' + metade + '</td>' +
        '</tr>' +
        '<tr class="total">' +
          '<th scope="row">Total do projeto</th>' +
          '<td>' + brl(total) + '</td>' +
        '</tr>' +
        '<tr>' +
          '<th scope="row">Mensalidade opcional' +
          '<small>hospedagem, backup, ajustes e suporte — sem fidelidade</small></th>' +
          '<td>' + brl(MENSALIDADE) + '/mês</td>' +
        '</tr>';
    }

    /* Título da aba / nome do PDF */
    document.title = estado.cliente
      ? "Proposta — " + estado.cliente + " | Douglas Web"
      : "Proposta comercial — Douglas Web";

    /* Aviso de exemplo (aparece só no modo exemplo) */
    if (el.aviso) el.aviso.hidden = !modoExemplo;

    /* Botão de aprovação: mensagem pronta no WhatsApp */
    if (el.btnAprovar) {
      var mensagem;
      if (modoExemplo) {
        el.btnAprovar.textContent = "Quero um site assim";
        mensagem = "Olá, Douglas! Vi a proposta de exemplo e quero saber mais sobre o site para clínicas.";
      } else {
        el.btnAprovar.textContent = "✓ Aprovar proposta no WhatsApp";
        mensagem = "Olá, Douglas! Aprovo a proposta " + numero + ", plano " + plano.nome +
          " (" + nome + "), no valor de " + brl(total) + ". Podemos começar?";
      }
      el.btnAprovar.href = "https://wa.me/5547999552295?text=" + encodeURIComponent(mensagem);
    }
  }

  /* ---------- Modo edição ---------- */
  function salvarSessao() {
    if (modoCliente) return;
    try {
      window.sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify({
        cliente: estado.cliente,
        plano: estado.plano
      }));
    } catch (e) { /* ignora */ }
  }

  function sincronizarInputs() {
    if (el.inCliente) el.inCliente.value = estado.cliente;
    if (el.inPlano) el.inPlano.value = estado.plano;
  }

  function montarLink() {
    var url = new URL(window.location.href);
    var q = new URLSearchParams();
    q.set("cliente", estado.cliente);
    q.set("plano", estado.plano);
    q.set("data", dataISO(estado.emissao));
    url.search = q.toString();
    url.hash = "";
    return url.toString();
  }

  function copiar(texto, aoCopiar) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(
        function () { aoCopiar(true); },
        function () { copiarAntigo(texto, aoCopiar); }
      );
    } else {
      copiarAntigo(texto, aoCopiar);
    }
  }

  function copiarAntigo(texto, aoCopiar) {
    var area = document.createElement("textarea");
    area.value = texto;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(area);
    aoCopiar(ok);
  }

  if (!modoCliente) {
    if (el.toolbar) el.toolbar.hidden = false;
    sincronizarInputs();

    if (el.inCliente) {
      el.inCliente.addEventListener("input", function () {
        estado.cliente = el.inCliente.value.trim();
        salvarSessao();
        render();
      });
    }

    if (el.inPlano) {
      el.inPlano.addEventListener("change", function () {
        if (PLANOS[el.inPlano.value]) estado.plano = el.inPlano.value;
        salvarSessao();
        render();
      });
    }

    if (el.btnLink) {
      el.btnLink.addEventListener("click", function () {
        if (!estado.cliente) {
          avisar("Digite o nome do cliente antes de copiar o link.", "error");
          if (el.inCliente) el.inCliente.focus();
          return;
        }
        var link = montarLink();
        copiar(link, function (ok) {
          if (ok) {
            avisar("Link copiado. Essa versão abre sem a barra de edição.", "ok");
          } else {
            avisar("Não consegui copiar automaticamente. Link: " + link, "error");
          }
        });
      });
    }
  }

  /* ---------- PDF / impressão ---------- */
  function imprimir() { window.print(); }
  if (el.btnPdf) el.btnPdf.addEventListener("click", imprimir);
  if (el.btnPdfFab) el.btnPdfFab.addEventListener("click", imprimir);

  render();
})();
