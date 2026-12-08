/* =========================================================
   Douglas Web — Portfólio  |  script.js
   - Troca de idioma (PT / EN) com persistência
   - Menu mobile
   - Header com efeito ao rolar
   - Animação de entrada (reveal)
   - Formulário -> e-mail (mailto)
   ========================================================= */

/* ---------- 1. TEXTOS (edite aqui os dois idiomas) ---------- */
const I18N = {
  pt: {
    "nav.about": "Sobre",
    "nav.services": "Serviços",
    "nav.projects": "Projetos",
    "nav.kit": "Kit de sites",
    "nav.blog": "Blog",
    "nav.contact": "Contato",
    "nav.clinics": "Sites para clínicas",
    "nav.sites": "Site para sua empresa",
    "nav.sitesAll": "Ver todos os segmentos →",
    "seg.clinicas": "Clínicas e saúde",
    "seg.estetica": "Estética e beleza",
    "seg.alimentacao": "Alimentação",
    "seg.lojas": "Lojas e comércio",
    "seg.servicos": "Serviços",
    "seg.profissionais": "Profissionais liberais",
    "nav.cta": "Quero um site",

    "hero.badge": "Disponível para novos projetos",
    "hero.title": 'Olá, eu sou <span class="accent">Douglas</span> —<br />crio <span class="gradient">sites profissionais</span>.',
    "hero.subtitle": "Criação de sites completa: do design ao código, entrego uma presença digital moderna, rápida e feita sob medida para o seu negócio.",
    "hero.ctaPrimary": "Quero um site",
    "hero.ctaSecondary": "Ver projetos",
    "hero.stat1": "Moderno e responsivo",
    "hero.stat2": "Limpo e otimizado",
    "hero.stat3": "Foco em conversão",
    "hero.scroll": "Role para explorar",

    "about.tag": "Sobre",
    "about.title": "Criação de sites do zero ao ar",
    "about.text1": "Meu nome é Douglas e trabalho com criação de sites completa. Cuido de tudo: layout, desenvolvimento, publicação e ajustes finais — para você ter uma presença digital profissional sem dor de cabeça.",
    "about.text2": "Cada projeto é feito sob medida, pensando no seu público e nos seus objetivos. Nada de template genérico: seu site com a sua cara, rápido e pronto para gerar resultados.",
    "about.item1": "Sites institucionais e landing pages",
    "about.item2": "Lojas virtuais e sistemas web",
    "about.item3": "Otimização de performance e SEO",
    "about.item4": "Manutenção e suporte contínuo",

    "services.tag": "Serviços",
    "services.title": "O que eu faço",
    "services.subtitle": "Criação de sites completa — da ideia ao site no ar.",
    "service1.title": "Criação de Sites",
    "service1.text": "Sites profissionais, responsivos e modernos, feitos sob medida para o seu negócio.",
    "service2.title": "Landing Pages",
    "service2.text": "Páginas focadas em conversão, ideais para campanhas, anúncios e captação de clientes.",
    "service3.title": "Lojas Virtuais",
    "service3.text": "Lojas virtuais com catálogo, carrinho e pedidos organizados, simples de administrar.",
    "service4.title": "Sistemas Web",
    "service4.text": "Aplicações sob medida para automatizar processos, organizar dados e ganhar tempo.",

    "projects.tag": "Projetos",
    "projects.title": "Trabalhos recentes",
    "projects.subtitle": "Clique em um projeto para abrir o site ao vivo.",
    "project1.tag": "Site institucional",
    "project1.title": "Clínica Vida Ativa",
    "project1.text": "Site completo para clínica odontológica, com agendamento pelo WhatsApp, serviços e mapa.",
    "project1.link": "Ver projeto →",
    "project2.tag": "Loja virtual",
    "project2.title": "Nova Store",
    "project2.text": "Loja virtual com catálogo, carrinho de compras e fluxo de pedido - protótipo navegável.",
    "project2.link": "Ver projeto →",
    "project3.tag": "Landing page",
    "project3.title": "Aurora",
    "project3.text": "Landing page de aplicativo com planos, FAQ e foco em conversão.",
    "project3.link": "Ver projeto →",
    "project4.tag": "Sistema web",
    "project4.title": "GestorPro",
    "project4.text": "Painel de gestão com dashboard, gráficos e tabelas - protótipo de sistema.",
    "project4.link": "Ver projeto →",

    "contact.tag": "Contato",
    "contact.title": "Vamos trabalhar juntos",
    "contact.text": "Tem um projeto em mente? Me chame e vamos tirá-lo do papel.",
    "contact.emailLabel": "E-mail",
    "contact.phoneLabel": "WhatsApp",
    "contact.instagramLabel": "Instagram",
    "contact.locationLabel": "Localização",
    "contact.location": "Joinville – SC, Brasil",
    "form.name": "Nome",
    "form.email": "E-mail",
    "form.message": "Mensagem",
    "form.send": "Enviar mensagem",
    "form.success": "Tudo pronto! Abrindo seu aplicativo de e-mail…",
    "form.error": "Por favor, preencha todos os campos corretamente.",

    "footer.rights": "Todos os direitos reservados.",
    "footer.made": "Feito com dedicação e café ☕"
  },

  en: {
    "nav.about": "About",
    "nav.services": "Services",
    "nav.projects": "Projects",
    "nav.kit": "Website templates kit",
    "nav.blog": "Blog",
    "nav.contact": "Contact",
    "nav.clinics": "Websites for clinics",
    "nav.sites": "Website for your business",
    "nav.sitesAll": "See all segments →",
    "seg.clinicas": "Clinics & health",
    "seg.estetica": "Beauty & aesthetics",
    "seg.alimentacao": "Food & dining",
    "seg.lojas": "Stores & retail",
    "seg.servicos": "Services",
    "seg.profissionais": "Independent professionals",
    "nav.cta": "Get a website",

    "hero.badge": "Available for new projects",
    "hero.title": 'Hi, I\'m <span class="accent">Douglas</span> —<br />I build <span class="gradient">professional websites</span>.',
    "hero.subtitle": "Full website creation: from design to code, I deliver a modern, fast and tailor-made digital presence for your business.",
    "hero.ctaPrimary": "Get a website",
    "hero.ctaSecondary": "See projects",
    "hero.stat1": "Modern & responsive",
    "hero.stat2": "Clean & optimized",
    "hero.stat3": "Conversion-focused",
    "hero.scroll": "Scroll to explore",

    "about.tag": "About",
    "about.title": "Websites built from scratch to launch",
    "about.text1": "My name is Douglas and I do complete website creation. I take care of everything: layout, development, publishing and final touches — so you get a professional digital presence with no hassle.",
    "about.text2": "Every project is tailor-made, designed around your audience and your goals. No generic templates: a website that looks like you, fast and ready to deliver results.",
    "about.item1": "Business websites & landing pages",
    "about.item2": "Online stores & web systems",
    "about.item3": "Performance & SEO optimization",
    "about.item4": "Ongoing maintenance and support",

    "services.tag": "Services",
    "services.title": "What I do",
    "services.subtitle": "Complete website creation — from idea to launch.",
    "service1.title": "Website Creation",
    "service1.text": "Professional, responsive and modern websites, tailor-made for your business.",
    "service2.title": "Landing Pages",
    "service2.text": "Conversion-focused pages, perfect for campaigns, ads and lead generation.",
    "service3.title": "Online Stores",
    "service3.text": "Online stores with catalog, cart and organized orders, simple to manage.",
    "service4.title": "Web Systems",
    "service4.text": "Custom applications to automate processes, organize data and save time.",

    "projects.tag": "Projects",
    "projects.title": "Recent work",
    "projects.subtitle": "Click a project to open the live website.",
    "project1.tag": "Business site",
    "project1.title": "Vida Ativa Clinic",
    "project1.text": "A complete website for a dental clinic, with WhatsApp booking, services and a map.",
    "project1.link": "View project →",
    "project2.tag": "Online store",
    "project2.title": "Nova Store",
    "project2.text": "Online store with product catalog, shopping cart and order flow - a navigable prototype.",
    "project2.link": "View project →",
    "project3.tag": "Landing page",
    "project3.title": "Aurora",
    "project3.text": "App landing page with pricing, FAQ and a strong conversion focus.",
    "project3.link": "View project →",
    "project4.tag": "Web system",
    "project4.title": "GestorPro",
    "project4.text": "Management dashboard with charts and tables - a web app prototype.",
    "project4.link": "View project →",

    "contact.tag": "Contact",
    "contact.title": "Let's work together",
    "contact.text": "Have a project in mind? Reach out and let's bring it to life.",
    "contact.emailLabel": "E-mail",
    "contact.phoneLabel": "WhatsApp",
    "contact.instagramLabel": "Instagram",
    "contact.locationLabel": "Location",
    "contact.location": "Joinville – SC, Brazil",
    "form.name": "Name",
    "form.email": "E-mail",
    "form.message": "Message",
    "form.send": "Send message",
    "form.success": "All set! Opening your e-mail app…",
    "form.error": "Please fill in all fields correctly.",

    "footer.rights": "All rights reserved.",
    "footer.made": "Made with dedication and coffee ☕"
  }
};

/* ---------- 2. APLICAÇÃO DO IDIOMA ---------- */
const htmlEl = document.documentElement;
const langToggle = document.getElementById("langToggle");

function applyLang(lang) {
  const dict = I18N[lang] || I18N.pt;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  htmlEl.setAttribute("lang", lang === "en" ? "en" : "pt-BR");
  document.title = lang === "en" ? "Douglas — Web Developer" : "Douglas Web — Criação de Sites";

  document.querySelectorAll(".lang-opt").forEach((el) => {
    el.classList.toggle("is-active", el.getAttribute("data-lang") === lang);
  });

  try { localStorage.setItem("lang", lang); } catch (e) { /* ignora */ }
}

function initLang() {
  let saved = "pt";
  try { saved = localStorage.getItem("lang") || "pt"; } catch (e) { /* ignora */ }
  applyLang(saved);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("lang") === "en" ? "en" : "pt";
      applyLang(current === "pt" ? "en" : "pt");
    });
  }
}

/* ---------- 3. HEADER AO ROLAR ---------- */
function initHeader() {
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- 4. MENU MOBILE ---------- */
function initMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    const item = nav.querySelector(".nav-item");
    if (item) {
      item.classList.remove("is-open");
      const link = item.querySelector(".nav-empresa");
      if (link && link.hasAttribute("aria-expanded")) link.setAttribute("aria-expanded", "false");
    }
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((a) => {
    if (a.classList.contains("nav-empresa")) return;
    a.addEventListener("click", close);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* ---------- 4b. SEGMENTOS NO MENU (MOBILE) ---------- */
function initNavSegments() {
  const item = document.querySelector(".nav-item");
  const link = item ? item.querySelector(".nav-empresa") : null;
  const sub = document.getElementById("navSub");
  if (!item || !link || !sub) return;

  const mq = window.matchMedia("(max-width: 760px)");

  const ajustar = () => {
    if (mq.matches) {
      link.setAttribute("aria-expanded", item.classList.contains("is-open") ? "true" : "false");
    } else {
      link.removeAttribute("aria-expanded");
    }
  };

  const fechar = () => {
    item.classList.remove("is-open");
    ajustar();
  };

  link.addEventListener("click", (e) => {
    if (!mq.matches) return;
    if (!item.classList.contains("is-open")) {
      e.preventDefault();
      item.classList.add("is-open");
      link.setAttribute("aria-expanded", "true");
    }
  });

  sub.querySelectorAll("a").forEach((a) => a.addEventListener("click", fechar));

  const aoMudar = () => { if (!mq.matches) fechar(); ajustar(); };
  if (mq.addEventListener) mq.addEventListener("change", aoMudar);
  else if (mq.addListener) mq.addListener(aoMudar);
  ajustar();
}

/* ---------- 5. ANIMAÇÃO DE ENTRADA ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- 6. BRILHO QUE SEGUE O MOUSE NOS CARDS ---------- */
function initCardGlow() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

/* ---------- 7. ANO NO RODAPÉ ---------- */
function initYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- 8. FORMULÁRIO -> E-MAIL (MAILTO) ---------- */
function initForm() {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const lang = htmlEl.getAttribute("lang") === "en" ? "en" : "pt";
    const name = (form.elements["name"].value || "").trim();
    const email = (form.elements["email"].value || "").trim();
    const message = (form.elements["message"].value || "").trim();

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !emailOk || !message) {
      if (note) { note.textContent = I18N[lang]["form.error"]; note.style.color = "#ff7b7b"; }
      return;
    }

    const subject = encodeURIComponent(lang === "en" ? `Contact from ${name}` : `Contato de ${name}`);
    const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
    if (note) { note.textContent = I18N[lang]["form.success"]; note.style.color = ""; }

    window.location.href = `mailto:douglaswebjlle@gmail.com?subject=${subject}&body=${body}`;
    form.reset();
  });
}

/* ---------- INICIALIZAÇÃO ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initLang();
  initHeader();
  initMenu();
  initNavSegments();
  initReveal();
  initCardGlow();
  initYear();
  initForm();
});
