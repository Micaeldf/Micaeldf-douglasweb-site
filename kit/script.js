/* Kit Web Pro — página de vendas */

/* ------------------------------------------------------------------
   CONFIGURAÇÃO
   Depois de criar o produto na Kiwify/Gumroad, cole a URL de checkout
   abaixo. Enquanto estiver vazio, os botões abrem o WhatsApp.
   ------------------------------------------------------------------ */
const CHECKOUT_URL = ""; // ex.: "https://pay.kiwify.com.br/abcdef"

const WHATSAPP = "5547999552295";
const MENSAGEM_WHATSAPP =
  "Olá! Quero comprar o Kit Web Pro (R$ 49). Pode me enviar o link de pagamento?";

(function initCheckout() {
  const url = (CHECKOUT_URL || "").trim();
  const checkoutAtivo = /^https?:\/\//i.test(url);
  const destino = checkoutAtivo
    ? url
    : `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}`;

  document.querySelectorAll("[data-checkout]").forEach((botao) => {
    botao.setAttribute("href", destino);
    if (!checkoutAtivo) {
      botao.setAttribute("aria-label", "Pedir o kit pelo WhatsApp");
    }
  });

  const aviso = document.getElementById("checkout-aviso");
  if (aviso && checkoutAtivo) aviso.hidden = true;
})();

(function initAno() {
  const ano = document.getElementById("year");
  if (ano) ano.textContent = new Date().getFullYear();
})();
