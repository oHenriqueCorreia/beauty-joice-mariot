(() => {
  const config = window.SITE_CONFIG || {};
  const course = config.course || {};
  const escape = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Idiomas: o texto em português da página é a chave de busca em translations.js
  const LANGS = { pt: "pt-BR", en: "en", es: "es" };
  const dictionary = window.TRANSLATIONS || {};
  // Descrição de foto sem tradução própria usa a tradução da legenda
  (config.photos || []).forEach(photo => { if (photo.alt && !dictionary[photo.alt]) dictionary[photo.alt] = dictionary[photo.caption]; });
  let lang = "pt";
  const t = text => {
    const key = text.trim().replace(/\s+/g, " ");
    const entry = lang !== "pt" && Object.hasOwn(dictionary, key) && dictionary[key];
    return entry ? text.replace(text.trim(), () => entry[lang]) : text;
  };
  const originals = new WeakMap();
  function translate(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.data.trim() || node.parentElement.closest("script, style, .lang")) continue;
      if (!originals.has(node)) originals.set(node, node.data);
      const text = t(originals.get(node));
      if (text !== node.data) node.data = text;
    }
    root.querySelectorAll("[alt], [aria-label], iframe[title], meta[name=description]").forEach(el => {
      const attr = ["alt", "aria-label", "title", "content"].find(name => el.hasAttribute(name));
      if (!originals.has(el)) originals.set(el, el.getAttribute(attr));
      el.setAttribute(attr, t(originals.get(el)));
    });
  }

  // Carrossel infinito: três cópias em sequência; o scroll salta uma cópia inteira ao se aproximar das bordas
  function makeCarousel(track, root) {
    const setWidth = () => {
      const size = track.children.length / 3;
      return size >= 1 && Number.isInteger(size) ? track.children[size].offsetLeft - track.children[0].offsetLeft : 0;
    };
    const isLoop = () => track.classList.contains("is-loop");
    track.addEventListener("scroll", () => {
      const width = isLoop() ? setWidth() : 0;
      if (!width) return;
      if (track.scrollLeft < width * .5) track.scrollLeft += width;
      else if (track.scrollLeft > width * 1.5) track.scrollLeft -= width;
    }, { passive: true });
    // No celular a barra do navegador dispara resize ao rolar a página: só reposiciona se a largura mudou
    let lastWidth = setWidth();
    window.addEventListener("resize", () => {
      const width = isLoop() ? setWidth() : 0;
      if (!width || width === lastWidth) return;
      track.scrollLeft = width + (lastWidth ? (track.scrollLeft % lastWidth) * (width / lastWidth) : 0);
      lastWidth = width;
    });
    const step = direction => {
      const item = track.firstElementChild;
      track.scrollBy({ left: direction * (item ? item.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0) : 300), behavior: reduceMotion ? "auto" : "smooth" });
    };
    root.querySelectorAll(".arrow").forEach(arrow => arrow.addEventListener("click", () => step(Number(arrow.dataset.dir))));
    track.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
    });
    // Arrastar com o mouse
    let drag = null;
    track.addEventListener("dragstart", event => event.preventDefault());
    track.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse") return;
      drag = { x: event.clientX, left: track.scrollLeft };
    });
    window.addEventListener("pointermove", event => {
      if (!drag) return;
      const dx = event.clientX - drag.x;
      if (Math.abs(dx) > 4) track.classList.add("is-dragging");
      track.scrollLeft = drag.left - dx;
    });
    window.addEventListener("pointerup", () => { drag = null; track.classList.remove("is-dragging"); });
    return (list, item) => {
      const loop = list.length > 1;
      const sets = loop ? [true, false, true] : [false];
      track.innerHTML = sets.map(clone => list.map((entry, index) => item(entry, index, clone)).join("")).join("");
      track.classList.toggle("is-loop", loop);
      lastWidth = setWidth();
      track.scrollLeft = loop ? lastWidth : 0;
    };
  }

  // Galeria de resultados
  const gallery = document.querySelector("#gallery");
  const fillGallery = makeCarousel(gallery, document.querySelector(".results"));
  function renderGallery(category) {
    const photos = (config.photos || []).filter(photo => photo.category === category && photo.src);
    if (!photos.length) { gallery.classList.remove("is-loop"); gallery.innerHTML = '<p class="gallery-empty">Novos resultados em breve.</p>'; translate(gallery); return; }
    fillGallery(photos, (photo, index, clone) => `<figure class="gallery-item" style="--i:${index}"${clone ? ' aria-hidden="true"' : ""}><img src="${escape(photo.src)}" alt="${clone ? "" : escape(photo.alt || "")}" width="720" height="960" loading="lazy"><figcaption>${escape(photo.caption || "")}</figcaption></figure>`);
    translate(gallery);
  }
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(other => { other.classList.toggle("is-active", other === tab); other.setAttribute("aria-pressed", String(other === tab)); });
    renderGallery(tab.dataset.category);
  }));
  renderGallery("loiros");

  // Blog de técnicas de mechas
  const posts = Array.isArray(config.posts) ? config.posts : [];
  if (posts.length) {
    document.querySelector("#blog-grid").innerHTML = posts.map(post => `<article class="post"><h3>${escape(post.title)}</h3><p class="post-summary">${escape(post.summary)}</p><details><summary>Ler guia</summary><p>${escape(post.body)}</p>${(post.tips || []).length ? `<ul>${post.tips.map(tip => `<li>${escape(tip)}</li>`).join("")}</ul>` : ""}</details></article>`).join("");
  } else {
    document.querySelector("#blog").hidden = true;
  }

  // Depoimentos: a seção só aparece quando houver depoimentos cadastrados
  const testimonials = Array.isArray(config.testimonials) ? config.testimonials.filter(item => item.src) : [];
  if (testimonials.length) {
    const section = document.querySelector("#depoimentos");
    section.hidden = false;
    makeCarousel(document.querySelector("#testimonial-grid"), section)(testimonials, (item, index, clone) => `<figure class="testimonial-card"${clone ? ' aria-hidden="true"' : ""}><img src="${escape(item.src)}" alt="${clone ? "" : escape(item.alt || "")}" width="${escape(item.width)}" height="${escape(item.height)}" loading="lazy"></figure>`);
  }

  // Links de WhatsApp e checkout
  const waDigits = String(config.whatsapp || "").replace(/\D/g, "");
  const waLink = message => waDigits ? `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}` : "";
  function setLinks(selector, target) {
    document.querySelectorAll(selector).forEach(link => { link.href = target; if (target.startsWith("https://")) { link.target = "_blank"; link.rel = "noreferrer"; } });
  }
  function updateLinks() {
    setLinks(".contact-link", waLink(t("Olá, Joice!")) || "#contato");
    setLinks(".booking-link", waLink(t("Olá, Joice! Gostaria de agendar um horário no salão.")) || config.bookingUrl || "#contato");
    setLinks(".course-online-link", (course.online && course.online.checkoutUrl) || waLink(t("Olá, Joice! Quero comprar o curso online.")) || "#inscricao");
    setLinks(".course-direct-link", (course.direct && course.direct.checkoutUrl) || "https://pay.kiwify.com.br/xqXBvH7");
    setLinks(".course-presencial-link", waLink(t("Olá, Joice! Quero garantir minha vaga no curso presencial.")) || "#inscricao");
    setLinks(".course-question-link", waLink(t("Olá, Joice! Tenho uma dúvida sobre o curso.")) || "#contato");
  }

  // Textos vindos do site-config.js; linhas opcionais sem valor ficam escondidas
  document.querySelectorAll("[data-config]").forEach(el => {
    const value = config[el.dataset.config];
    const row = el.closest("[data-optional]");
    if (value) el.textContent = value;
    else if (row) row.hidden = true;
  });
  document.querySelectorAll("[data-course]").forEach(el => {
    const value = el.dataset.course.split(".").reduce((obj, key) => obj && obj[key], course);
    if (value) el.textContent = value;
  });

  // Mapa: só aparece quando houver endereço
  if (config.address) {
    const query = encodeURIComponent(config.address);
    const map = document.querySelector("#map");
    map.querySelector("iframe").src = `https://www.google.com/maps?q=${query}&output=embed`;
    map.hidden = false;
    document.querySelector(".location-grid").classList.add("has-map");
    const mapLink = document.querySelector(".map-link");
    mapLink.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
    mapLink.hidden = false;
  }

  document.querySelector("#year").textContent = new Date().getFullYear();

  // Menu
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#nav");
  const setMenuOpen = open => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", t(open ? "Fechar menu" : "Abrir menu"));
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenuOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenuOpen(false)));
  document.addEventListener("click", event => { if (!event.target.closest(".header")) setMenuOpen(false); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setMenuOpen(false); toggle.focus(); }
  });

  // Seletor de idioma: ?lang=en ou ?lang=es no endereço, depois a última escolha, depois português
  const langSelect = document.querySelector("#lang");
  function setLanguage(next) {
    lang = Object.hasOwn(LANGS, next) ? next : "pt";
    document.documentElement.lang = LANGS[lang];
    langSelect.value = lang;
    document.querySelector(".lang-code").textContent = lang.toUpperCase();
    translate(document.documentElement);
    setMenuOpen(toggle.getAttribute("aria-expanded") === "true");
    updateLinks();
  }
  let savedLang = null;
  try { savedLang = localStorage.getItem("lang"); } catch { /* armazenamento bloqueado */ }
  setLanguage(new URLSearchParams(location.search).get("lang") || savedLang);
  langSelect.addEventListener("change", () => {
    setLanguage(langSelect.value);
    try { localStorage.setItem("lang", lang); } catch { /* armazenamento bloqueado */ }
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) { url.searchParams.set("lang", lang); history.replaceState(null, "", url); }
  });

  // Header, barra de progresso, WhatsApp e parallax (um único loop de rolagem)
  const header = document.querySelector(".header");
  const progress = document.querySelector(".scroll-progress");
  const whatsapp = document.querySelector(".whatsapp-float");
  const parallaxItems = finePointer && !reduceMotion ? [...document.querySelectorAll(".hero-frame, .split-media img")] : [];
  let lastY = window.scrollY;
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("is-scrolled", y > 10);
    const menuOpen = toggle.getAttribute("aria-expanded") === "true";
    header.classList.toggle("is-hidden", !menuOpen && y > lastY && y > 400);
    lastY = y;
    progress.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : 0);
    whatsapp.classList.toggle("is-visible", y > window.innerHeight * .6);
    parallaxItems.forEach(el => {
      const rect = el.getBoundingClientRect();
      const offset = Math.max(-28, Math.min(28, (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.05));
      el.style.setProperty("--parallax", `${offset.toFixed(1)}px`);
    });
    ticking = false;
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Cards: brilho que segue o cursor e leve inclinação 3D nos planos
  if (finePointer) {
    document.querySelectorAll(".pain-card, .plan, .service-card, .fit-card, .credentials li").forEach(card => {
      card.classList.add("spotlight");
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    });
    if (!reduceMotion) {
      document.querySelectorAll(".plan").forEach(plan => {
        plan.addEventListener("pointermove", event => {
          const rect = plan.getBoundingClientRect();
          const rx = ((event.clientY - rect.top) / rect.height - .5) * -6;
          const ry = ((event.clientX - rect.left) / rect.width - .5) * 6;
          plan.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
        });
        plan.addEventListener("pointerleave", () => { plan.style.transform = ""; });
      });
    }
  }

  // Animações de entrada ao rolar: [seletor, direção]
  const revealGroups = [
    [".authority-item, .section-head, .pain-card, .pains-bridge, .modules li, .pillars li, .fit-card, .plan, .faq-list details, .service-card, .post, .offer-note, .salon-cta, .contact-list div", "up"],
    [".split-media, .map", "clip"],
    [".method .split-copy, .faq-head, .curriculum-head", "right"],
    [".instructor .split-copy, .location-info", "left"],
    [".final-cta-inner, .marquee", "scale"],
  ];
  const revealTargets = [];
  revealGroups.forEach(([selector, direction]) => document.querySelectorAll(selector).forEach(el => {
    el.classList.add("reveal");
    el.dataset.reveal = direction;
    revealTargets.push(el);
  }));
  [".authority-item", ".pain-card", ".modules li", ".pillars li", ".fit-card", ".plan", ".faq-list details", ".service-card", ".contact-list div"].forEach(selector => {
    document.querySelectorAll(selector).forEach((el, index) => el.style.setProperty("--delay", `${Math.min(index, 5) * 90}ms`));
  });
  // Ao terminar a entrada, remove as classes para liberar os efeitos de hover
  const settle = el => {
    el.classList.remove("reveal", "is-visible");
    el.removeAttribute("data-reveal");
    el.style.removeProperty("--delay");
  };
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(settle);
  } else {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-visible");
        revealObserver.unobserve(el);
        const delay = parseFloat(el.style.getPropertyValue("--delay")) || 0;
        setTimeout(() => settle(el), delay + 1800);
      });
    }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(el => revealObserver.observe(el));
  }

  // Link ativo no menu
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach(link => link.classList.toggle("is-current", link.getAttribute("href") === `#${visible.target.id}`));
    }, { rootMargin: "-30% 0px -60% 0px" });
    navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean).forEach(section => navObserver.observe(section));
  }
})();
