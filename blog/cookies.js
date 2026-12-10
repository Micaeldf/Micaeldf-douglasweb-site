/* Blog Douglas Web — aviso de cookies (LGPD) e carregamento condicional do AdSense */

(function () {
  "use strict";

  var CHAVE = "dw-cookie-consent";

  /* ID da conta AdSense. O script do Google ja vem no <head> de todas as
     paginas; aqui cuidamos do aviso de cookies e do push dos blocos <ins>
     do blog, que so sao ativados se o visitante aceitar publicidade. */
  var ADSENSE_CLIENT = "ca-pub-3527201393273008";

  var scriptAtual = document.currentScript;
  var urlPrivacidade = (scriptAtual && scriptAtual.getAttribute("data-privacidade")) || "privacidade.html";

  function ler() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE) || "null");
    } catch (erro) {
      return null;
    }
  }

  function gravar(valores) {
    var registro = {
      essenciais: true,
      publicidade: !!valores.publicidade,
      data: new Date().toISOString()
    };

    try {
      localStorage.setItem(CHAVE, JSON.stringify(registro));
    } catch (erro) {
      /* Navegador sem localStorage: a escolha vale só para esta visita. */
    }

    var banner = document.getElementById("dw-cookie-banner");
    if (banner) banner.hidden = true;

    var botaoReabrir = document.getElementById("dw-cookie-reabrir");
    if (botaoReabrir) botaoReabrir.hidden = false;

    carregarAds(registro);
    document.dispatchEvent(new CustomEvent("dw:consent", { detail: registro }));
  }

  var blocosAtivados = false;

  /* Depois que o script do Google carrega, cada <ins class="adsbygoogle">
     precisa de um push para virar anúncio de fato. */
  function ativarBlocos() {
    if (blocosAtivados) return;

    var blocos = document.querySelectorAll("ins.adsbygoogle");
    if (!blocos.length) return;

    blocosAtivados = true;
    for (var i = 0; i < blocos.length; i++) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (erro) {
        /* Um bloco inválido nao pode travar os outros. */
      }
    }
  }

  function carregarAds(registro) {
    if (!ADSENSE_CLIENT || !registro || !registro.publicidade) return;

    /* O script do AdSense ja vem no <head> de todas as paginas; se ja estiver
       presente, basta liberar os blocos <ins>. */
    if (document.getElementById("dw-adsense") || document.querySelector('script[src*="adsbygoogle.js"]')) {
      ativarBlocos();
      return;
    }

    var script = document.createElement("script");
    script.id = "dw-adsense";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src =
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
      encodeURIComponent(ADSENSE_CLIENT);
    script.onload = ativarBlocos;
    document.head.appendChild(script);
  }

  function criarBanner() {
    var banner = document.createElement("div");
    banner.id = "dw-cookie-banner";
    banner.className = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-labelledby", "dw-cookie-titulo");

    banner.innerHTML =
      '<h2 id="dw-cookie-titulo">Sobre os cookies</h2>' +
      '<p>Cookies essenciais guardam apenas a sua escolha. Se você autorizar, o Google AdSense poderá usar cookies para exibir anúncios personalizados. Você pode mudar essa escolha quando quiser.</p>' +
      '<div class="cookie-opcoes" id="dw-cookie-opcoes" hidden>' +
        '<label><input type="checkbox" id="dw-cookie-publicidade" />' +
          '<span>Permitir cookies de publicidade' +
          '<small>Usados somente pelo AdSense, quando ativado.</small></span></label>' +
      '</div>' +
      '<div class="cookie-acoes">' +
        '<button type="button" class="btn" data-escolha="aceitar">Aceitar tudo</button>' +
        '<button type="button" class="btn btn-ghost" data-escolha="recusar">Recusar</button>' +
        '<button type="button" class="cookie-ajustar" id="dw-cookie-ajustar">Ajustar</button>' +
      '</div>' +
      '<p class="cookie-privacidade">Saiba mais em <a href="' + urlPrivacidade + '">Privacidade e cookies</a>.</p>';

    document.body.appendChild(banner);

    var opcoes = document.getElementById("dw-cookie-opcoes");
    var check = document.getElementById("dw-cookie-publicidade");
    var ajustar = document.getElementById("dw-cookie-ajustar");

    banner.addEventListener("click", function (evento) {
      var botao = evento.target.closest("[data-escolha]");
      if (botao) {
        gravar({ publicidade: botao.getAttribute("data-escolha") === "aceitar" });
        return;
      }
      if (evento.target === ajustar) {
        if (opcoes.hidden) {
          opcoes.hidden = false;
          ajustar.textContent = "Salvar escolhas";
        } else {
          gravar({ publicidade: check.checked });
          opcoes.hidden = true;
          ajustar.textContent = "Ajustar";
        }
      }
    });

    return {
      abrir: function (registro) {
        check.checked = !!(registro && registro.publicidade);
        opcoes.hidden = false;
        ajustar.textContent = "Salvar escolhas";
        banner.hidden = false;
      },
      fechar: function (registro) {
        check.checked = !!(registro && registro.publicidade);
        opcoes.hidden = true;
        ajustar.textContent = "Ajustar";
        banner.hidden = true;
      }
    };
  }

  var salvo = ler();
  var controle = criarBanner();

  var reabrir = document.createElement("button");
  reabrir.id = "dw-cookie-reabrir";
  reabrir.type = "button";
  reabrir.className = "cookie-reabrir";
  reabrir.textContent = "Cookies";
  reabrir.hidden = !salvo;
  document.body.appendChild(reabrir);

  reabrir.addEventListener("click", function () {
    controle.abrir(ler());
  });

  document.querySelectorAll("[data-cookie-settings]").forEach(function (elemento) {
    elemento.addEventListener("click", function (evento) {
      evento.preventDefault();
      controle.abrir(ler());
    });
  });

  if (salvo) {
    controle.fechar(salvo);
    carregarAds(salvo);
  }
})();
