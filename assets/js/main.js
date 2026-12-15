// Gigliotti Studio — landing page.
// O HTML é a versão em inglês (padrão, boa para SEO). O dicionário abaixo traz o português.
// Toda chave usada em data-i18n / data-i18n-html / data-i18n-alt / data-i18n-aria precisa existir em PT.
(function () {
  "use strict";

  const PT = {
    "skip": "Pular para o conteúdo",
    "nav.games": "Jogos",
    "nav.studio": "Estúdio",
    "nav.news": "Novidades",
    "news.eyebrow": "Devlog",
    "news.title": "Últimas atualizações",
    "news.all": "Todos os devlogs",
    "news.follow": "Siga a gente no itch.io",
    "news.note": "Os devlogs saem em inglês no itch.io. Siga o estúdio por lá para saber de cada versão nova.",
    "footer.rights": "Todos os direitos reservados.",
    "nav.contact": "Contato",
    "hero.eyebrow": "Estúdio independente de jogos · Brasil",
    "hero.title": "Jogos de fantasia sombria,<br>forjados em pixels.",
    "hero.lead": "Fazemos jogos de estratégia atmosféricos e rejogáveis, com coração: mundos melancólicos, sistemas afiados e um pouco de humor felino.",
    "hero.cta": "Conheça o Warcat TD",
    "hero.cta2": "Jogue a demo grátis",
    "games.eyebrow": "Nossos jogos",
    "games.title": "Em desenvolvimento",
    "wc.tagline": "Cada gato tem nove vidas. O reino só tem uma.",
    "wc.p1": "A Peste Cinzenta varreu o reino de Avelmar. Os humanos morreram ou fugiram, e um exército de mortos se levantou das covas. Só sobraram os gatos — os mesmos que os humanos queimavam como familiares de bruxas. Eles fizeram um juramento e formaram as Ordens.",
    "wc.p2": "Warcat TD é um tower defense de fantasia sombria com alma de RTS. Escolha um herói que constrói e luta, jogue com os gatos que o destino der e segure a linha — numa campanha com escolhas que mudam o final, ou em runs sem fim, com mapa e ondas novos a cada partida.",
    "tag.td": "Tower defense",
    "tag.rogue": "Roguelite",
    "tag.pixel": "Pixel art",
    "tag.dark": "Fantasia sombria",
    "tag.cats": "Gatos",
    "wc.play": "Jogue grátis no itch.io",
    "wc.wiki": "Wiki e história",
    "wc.fine": "Demo grátis para Windows e navegador. Em português, inglês, espanhol e chinês simplificado.",
    "f1.t": "Um herói que constrói",
    "f1.d": "Seu herói anda pelo mapa, levanta as defesas e vira a luta com uma habilidade que você mesmo mira.",
    "f2.t": "A mão que o destino dá",
    "f2.d": "Os gatos vêm como uma mão de cartas. Suba de nível, escolha talentos e monte sinergias de Ordem.",
    "f3.t": "Nenhuma run é igual",
    "f3.d": "Mapas gerados, ondas sorteadas, Relíquias e Presságios que mudam as regras, e um Desafio diário.",
    "f4.t": "Uma história com peso",
    "f4.d": "Uma campanha sobre um reino destruído por uma decisão, não por um monstro. A misericórdia muda o final.",
    "shot.boss": "O chefe Rei Goblin avançando por uma trilha na floresta em direção aos gatos",
    "shot.snow": "Um mapa com neve sob um Presságio de inverno, com gatos defendendo uma vila",
    "shot.campaign": "Um capítulo da campanha com o herói e os gatos no campo de batalha",
    "shot.omens": "A escolha de um Presságio que muda as regras da run",
    "studio.eyebrow": "O estúdio",
    "studio.title": "Estúdio pequeno, tochas teimosas",
    "studio.p1": "A Gigliotti Studio — GT Studio no nosso selo — é um estúdio independente minúsculo do Brasil. Fazemos nossos jogos na Godot, jogamos com os amigos muito antes de estarem prontos e deixamos a opinião dos jogadores guiar o que vem depois.",
    "studio.p2": "Gostamos de histórias com uma ferida, de sistemas com escolhas de verdade e de mundos que dá para sentir: luz de tocha, neve se acumulando, corvos no muro.",
    "studio.ai": "Transparência: nossa pixel art é gerada com ferramentas de IA e editada à mão, e a IA nos ajuda a escrever o código. Músicas e efeitos sonoros são de criadores com licenças livres, creditados em cada jogo.",
    "contact.title": "Fale com a gente",
    "contact.p": "Imprensa, parcerias, playtests ou só a história da sua run — a gente lê tudo.",
    "links.wiki": "Wiki do Warcat TD",
    "links.press": "Kit de imprensa",
    "links.press2": "Kit de imprensa",
    "footer.made": "Feito no Brasil",
    "footer.privacy": "Política de privacidade do Warcat TD",
    "close": "Fechar",
    "seal": "O selo da GT Studio: um monograma GT talhado em pedra com um rubi vermelho, entre duas tochas",
    "intro.watch": "Assista à nossa intro",
    "intro.sound": "6 s, com som",
    "menu": "Menu",
    "brand": "Gigliotti Studio — início",
    "navlabel": "Principal",
    "tags": "Etiquetas",
    "gallery": "Capturas de tela",
    "shot": "Captura de tela",
    "_title": "Gigliotti Studio — jogos indie de fantasia sombria",
    "_toggle": "Switch to English"
  };

  // Guarda o inglês original (o que está no HTML) para poder voltar.
  const EN = {};
  const nodes = {
    text: document.querySelectorAll("[data-i18n]"),
    html: document.querySelectorAll("[data-i18n-html]"),
    alt: document.querySelectorAll("[data-i18n-alt]"),
    aria: document.querySelectorAll("[data-i18n-aria]")
  };
  nodes.text.forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  nodes.html.forEach(el => { EN[el.dataset.i18nHtml] = el.innerHTML; });
  nodes.alt.forEach(el => { EN[el.dataset.i18nAlt] = el.alt; });
  nodes.aria.forEach(el => { EN[el.dataset.i18nAria] = el.getAttribute("aria-label"); });
  EN._title = document.title;
  EN._toggle = "Mudar para português";

  const toggle = document.getElementById("lang-toggle");

  function apply(lang) {
    const d = lang === "pt" ? PT : EN;
    nodes.text.forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    nodes.html.forEach(el => { const v = d[el.dataset.i18nHtml]; if (v != null) el.innerHTML = v; });
    nodes.alt.forEach(el => { const v = d[el.dataset.i18nAlt]; if (v != null) el.alt = v; });
    nodes.aria.forEach(el => { const v = d[el.dataset.i18nAria]; if (v != null) el.setAttribute("aria-label", v); });
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = d._title;
    // Datas dos devlogs no formato do idioma.
    document.querySelectorAll("time[data-date]").forEach(t => {
      const [y, m, day] = t.dataset.date.split("-").map(Number);
      t.textContent = new Date(y, m - 1, day).toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", { day: "numeric", month: "short", year: "numeric" });
    });
    toggle.textContent = lang === "pt" ? "EN" : "PT";
    toggle.setAttribute("aria-label", d._toggle);
  }

  let lang;
  try { lang = localStorage.getItem("lang"); } catch (e) { /* modo privado */ }
  if (!lang) lang = (navigator.language || "").toLowerCase().startsWith("pt") ? "pt" : "en";
  if (lang === "pt") apply("pt");
  document.documentElement.classList.remove("pt-pending");

  toggle.addEventListener("click", () => {
    lang = lang === "pt" ? "en" : "pt";
    try { localStorage.setItem("lang", lang); } catch (e) { /* ignora */ }
    apply(lang);
  });

  // Menu compacto (só aparece abaixo de 600 px, pelo CSS).
  const menuBtn = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-links");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  }
  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener("click", e => {
    if (menu.classList.contains("is-open") && !e.target.closest(".nav")) setMenu(false);
  });
  matchMedia("(min-width: 601px)").addEventListener("change", e => { if (e.matches) setMenu(false); });

    // Galeria e intro: abrem num <dialog> (imagem ou vídeo).
  const box = document.getElementById("lightbox");
  const boxImg = box.querySelector("img");
  const boxVid = box.querySelector("video");
  document.querySelectorAll(".shot").forEach(btn => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      boxVid.hidden = true; boxImg.hidden = false;
      boxImg.src = btn.dataset.full;
      boxImg.alt = img.alt;
      box.showModal();
    });
  });
  const introBtn = document.getElementById("intro-play");
  introBtn.addEventListener("click", () => {
    boxImg.hidden = true; boxVid.hidden = false;
    boxVid.poster = introBtn.dataset.poster;
    boxVid.src = introBtn.dataset.video;
    box.showModal();
    boxVid.play().catch(() => { /* o usuário aperta play nos controles */ });
  });
  box.addEventListener("click", e => { if (e.target === box) box.close(); });
  box.addEventListener("close", () => { boxVid.pause(); boxVid.removeAttribute("src"); boxVid.load(); });

  // Intro no topo: uma vez por visita, muda; some na imagem do salão antes do fade para preto.
  const heroVid = document.querySelector(".hero__video");
  const saveData = navigator.connection && navigator.connection.saveData;
  let seen = false;
  try { seen = sessionStorage.getItem("introSeen") === "1"; } catch (e) { /* ignora */ }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || saveData || seen) {
    heroVid.remove();
  } else {
    const finish = () => {
      if (heroVid.classList.contains("is-done")) return;
      heroVid.classList.add("is-done");
      setTimeout(() => heroVid.remove(), 1400);
    };
    heroVid.addEventListener("timeupdate", () => {
      if (heroVid.duration && heroVid.currentTime >= heroVid.duration - 1.1) finish();
    });
    heroVid.addEventListener("ended", finish);
    heroVid.addEventListener("error", () => heroVid.remove());
    heroVid.src = heroVid.dataset.src;
    heroVid.play().then(() => {
      try { sessionStorage.setItem("introSeen", "1"); } catch (e) { /* ignora */ }
    }).catch(() => heroVid.remove());
    setTimeout(() => { if (heroVid.isConnected && heroVid.currentTime === 0) heroVid.remove(); }, 4000);
  }

  // Brasas no hero (decoração; respeita reduced-motion pelo CSS).
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const embers = document.querySelector(".embers");
    for (let i = 0; i < 22; i++) {
      const e = document.createElement("i");
      e.style.left = (8 + Math.random() * 84) + "%";
      e.style.setProperty("--dx", (Math.random() * 80 - 40).toFixed(0) + "px");
      e.style.animationDuration = (7 + Math.random() * 8).toFixed(1) + "s";
      e.style.animationDelay = (-Math.random() * 14).toFixed(1) + "s";
      embers.appendChild(e);
    }
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
