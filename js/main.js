/* =========================================================================
   BARBEARIA EXEMPLO — comportamento da página
   Os dados vêm de js/config.js. Normalmente não é preciso editar este arquivo.
   ========================================================================= */
(() => {
  "use strict";

  const S = window.SITE;
  const SERVICOS = window.SERVICOS;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = !!window.gsap && !reduceMotion;
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const isPh = (txt) => typeof txt === "string" && txt.trim().startsWith("EDITAR:");
  const clean = (txt) => (isPh(txt) ? txt.replace(/^\s*EDITAR:\s*/, "") : txt);
  const fillText = (el, txt) => {
    el.textContent = clean(txt);
    el.classList.toggle("is-placeholder", isPh(txt));
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad2 = (n) => String(n).padStart(2, "0");

  /* ---------------------------------------------------------------- agendamento */
  function whatsappUrl(svc) {
    const msg = svc
      ? `Olá! Vim pelo site e gostaria de agendar: *${svc.nome}* (${svc.duracao} – R$ ${svc.preco}). Qual horário vocês têm disponível?`
      : `Olá! Vim pelo site e gostaria de agendar um horário na ${S.nome}.`;
    return `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
  }
  const bookingUrl = (svc) => S.agendamentoOnline || whatsappUrl(svc);

  const openOutside = (a, url) => { a.href = url; a.target = "_blank"; a.rel = "noopener"; };

  function wireBooking(root = document) {
    $$("[data-book]", root).forEach((a) => {
      openOutside(a, bookingUrl(SERVICOS.find((s) => s.id === a.dataset.book)));
    });
    // sempre WhatsApp
    $$("[data-book-wa]", root).forEach((a) => openOutside(a, whatsappUrl()));
    // sistema online; sem link configurado, leva à lista de serviços da página
    $$("[data-book-site]", root).forEach((a) => {
      if (S.agendamentoOnline) openOutside(a, S.agendamentoOnline);
      else a.href = "#servicos";
    });
  }

  if (/^550+$/.test(S.whatsapp)) {
    console.warn("[Barbearia Exemplo] Coloque o número do WhatsApp em js/config.js (campo whatsapp).");
  }

  /* ---------------------------------------------------------------- ícones */
  const ico = (inner) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICONES = {
    corte: ico('<circle cx="13" cy="35" r="6"/><circle cx="35" cy="35" r="6"/><path d="M17.5 31 38 8M30.5 31 10 8"/>'),
    barba: ico('<path d="M8 30 32 6c3 3 3 8 0 11L16 33"/><path d="M8 30l8 3"/><path d="M16 33l4 4-4 6-6-4 2-5"/>'),
    terapia: ico('<rect x="9" y="26" width="30" height="14" rx="7"/><path d="M14 33h20"/><path d="M17 20c-2-3 2-5 0-8M24 20c-2-3 2-5 0-8M31 20c-2-3 2-5 0-8"/>'),
    sobrancelha: ico('<path d="M8 18c6-6 26-8 33-2"/><path d="M6 31s7-8 18-8 18 8 18 8-7 8-18 8S6 31 6 31z"/><circle cx="24" cy="31" r="4.5"/>'),
    cera: ico('<path d="M11 20h26l-3 20H14z"/><path d="M9 20h30"/><path d="M17 20c0 4 3 4 3 8M27 20v6"/>'),
    acabamento: ico('<path d="M17 16h14l-1.5 26h-11z"/><path d="M15 6h18v10H15z"/><path d="M18 6V3M22 6V3M26 6V3M30 6V3"/>'),
  };

  /* ---------------------------------------------------------------- faixas */
  const palavras = [
    ["corte", "Corte"], ["barba", "Barba"], ["terapia", "Terapia"],
    ["acabamento", "Degradê"], ["sobrancelha", "Sobrancelha"], ["cera", "Acabamento"],
  ];
  const palavrasHtml = palavras.map(([i, t]) => `<span class="word">${ICONES[i]}${t}</span>`).join("");
  $("[data-palavras]").innerHTML = palavrasHtml + palavrasHtml; // duas vezes = volta sem emenda

  const F = window.FOTOS || {};
  const faixa = (F.faixa || []).filter(Boolean);
  const faixaEl = $("[data-faixa]");
  if (faixa.length) {
    const fotosHtml = faixa.map((src) => `<figure class="photo" style="margin-block:0"><img src="${esc(src)}" alt="" loading="lazy" decoding="async"></figure>`).join("");
    faixaEl.innerHTML = fotosHtml + fotosHtml;
    $$("figure", faixaEl).slice(faixa.length).forEach((f) => f.setAttribute("aria-hidden", "true"));
    if (F.ilustrativas) $("[data-fotos-nota]").hidden = false;
  } else {
    faixaEl.parentElement.remove();
  }

  /* ---------------------------------------------------------------- serviços (lista numerada) */
  const arrow = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const nomeGrupo = Object.fromEntries(window.GRUPOS.map((g) => [g.id, g.nome]));
  const ordemGrupos = window.GRUPOS.map((g) => g.id);
  const servicosOrdenados = [...SERVICOS].sort((a, b) => ordemGrupos.indexOf(a.grupo) - ordemGrupos.indexOf(b.grupo));

  $("[data-servicos]").innerHTML = servicosOrdenados.map((s, i) => `
    <li>
      <a class="row" data-book="${s.id}" href="#" aria-label="Agendar ${esc(s.nome)}, ${esc(s.duracao)}, ${s.preco} reais">
        <span class="row__num" aria-hidden="true">${pad2(i + 1)}</span>
        <span class="row__body">
          <span class="row__name">${esc(s.nome)}${s.grupo === "combos" ? '<span class="row__tag">Combo</span>' : ""}</span>
          <span class="row__meta">${esc(nomeGrupo[s.grupo] || "")} · ${esc(s.duracao)}</span>
        </span>
        <span class="row__price"><small>R$</small>${s.preco}</span>
        <span class="row__cta">Agendar ${arrow}</span>
      </a>
    </li>`).join("");

  /* ---------------------------------------------------------------- formas de pagamento */
  const PAY_ICONS = {
    pix: '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor"><path d="M16 3.2 22.4 9.6h-1.3c-1 0-2 .4-2.7 1.1L16 13.1l-2.4-2.4c-.7-.7-1.7-1.1-2.7-1.1H9.6z"/><path d="M16 28.8 9.6 22.4h1.3c1 0 2-.4 2.7-1.1l2.4-2.4 2.4 2.4c.7.7 1.7 1.1 2.7 1.1h1.3z"/><path d="M3.2 16 7.4 11.8h3.5c.5 0 1 .2 1.4.6L15.9 16l-3.6 3.6c-.4.4-.9.6-1.4.6H7.4z"/><path d="M28.8 16 24.6 20.2h-3.5c-.5 0-1-.2-1.4-.6L16.1 16l3.6-3.6c.4-.4.9-.6 1.4-.6h3.5z"/></g></svg>',
    cartao: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3.5" y="7" width="25" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="3.5" y="11.5" width="25" height="3.5" fill="currentColor"/><rect x="7" y="19" width="8" height="2.4" rx="1.2" fill="currentColor"/></svg>',
    dinheiro: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2.5" y="8" width="27" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="16" cy="16" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="7.5" cy="16" r="1.4" fill="currentColor"/><circle cx="24.5" cy="16" r="1.4" fill="currentColor"/></svg>',
  };
  $("[data-pagamentos]").innerHTML = (S.pagamentos || []).map((p) => `
    <li class="pay__chip">
      <span class="pay__icon">${PAY_ICONS[p.icone] || ""}</span>
      <span class="pay__name">${esc(p.nome)}</span>
    </li>`).join("");
  if (!(S.pagamentos || []).length) $(".pay").remove();

  /* ---------------------------------------------------------------- frase de efeito */
  const frase = $("[data-frase]");
  if (S.fraseDeEfeito) {
    // uma frase por linha (quebra depois de . ! ?), cada palavra num <span> para a animação
    frase.innerHTML = S.fraseDeEfeito.trim().split(/(?<=[.!?])\s+/).map((ln) =>
      `<span class="ln">${ln.split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(" ")}</span>`
    ).join("");
  } else {
    frase.remove();
  }

  /* ---------------------------------------------------------------- contato, endereço, horários */
  const end = S.endereco;
  const enderecoLinha = [end.rua, end.bairro, end.cidade].map(clean).join(", ");
  const enderecoIncompleto = [end.rua, end.bairro, end.cidade].some(isPh);

  const addr = $("[data-endereco]");
  [end.rua, end.bairro, end.cidade].forEach((linha) => {
    const span = document.createElement("span");
    fillText(span, linha);
    addr.append(span, document.createElement("br"));
  });

  fillText($("[data-endereco-curto]"), enderecoIncompleto ? "EDITAR: " + enderecoLinha : enderecoLinha);

  if (!isPh(end.bairro)) $("[data-bairro]").textContent = ` em ${end.bairro}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${S.nome}, ${enderecoLinha}`)}`;
  $("[data-maps]").href = mapsUrl;

  const mapa = $("[data-mapa]");
  if (enderecoIncompleto) {
    mapa.innerHTML = '<div class="map-ph"><p>O mapa aparece aqui quando o endereço<br>for preenchido em <code>js/config.js</code>.</p></div>';
  } else {
    const q = encodeURIComponent(`${S.nome}, ${enderecoLinha}`);
    mapa.innerHTML = `<iframe title="Mapa: ${esc(S.nome)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${q}&z=16&output=embed"></iframe>`;
  }

  // horários + destaque do dia de hoje
  const diasSemana = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const hojeIdx = new Date().getDay();
  const ordem = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];
  function cobreHoje(rotulo) {
    const r = rotulo.toLowerCase();
    const hoje = diasSemana[hojeIdx];
    const faixaDias = r.match(/(segunda|terça|quarta|quinta|sexta|sábado|domingo)\s+a\s+(segunda|terça|quarta|quinta|sexta|sábado|domingo)/);
    if (faixaDias) {
      const a = ordem.indexOf(faixaDias[1]), b = ordem.indexOf(faixaDias[2]), h = ordem.indexOf(hoje);
      return h >= a && h <= b;
    }
    return r.includes(hoje);
  }

  const tbody = $("[data-horarios]");
  let horarioHoje = null;
  S.horarios.forEach((h) => {
    const tr = document.createElement("tr");
    const th = document.createElement("th"); th.scope = "row"; th.textContent = h.dias;
    const td = document.createElement("td"); fillText(td, h.horas);
    tr.append(th, td);
    if (cobreHoje(h.dias)) { tr.classList.add("is-today"); horarioHoje = h; }
    tbody.append(tr);
  });
  if (horarioHoje && !isPh(horarioHoje.horas)) {
    $("[data-hoje]").textContent = /fechad/i.test(horarioHoje.horas)
      ? "Hoje a casa está fechada — agende para outro dia."
      : `Hoje: ${horarioHoje.horas}`;
  }

  const sobre = $("[data-sobre]");
  S.sobre.forEach((t) => { const p = document.createElement("p"); fillText(p, t); sobre.append(p); });

  $$("[data-instagram]").forEach((a) => {
    a.href = `https://instagram.com/${S.instagram}`;
    if (!a.textContent.trim()) a.textContent = `@${S.instagram}`;
  });
  $("[data-ano]").textContent = new Date().getFullYear();

  /* ---------------------------------------------------------------- SEO local (Schema.org) */
  const ld = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: S.nome,
    url: location.origin + location.pathname,
    telephone: "+" + S.whatsapp,
    priceRange: `R$ ${Math.min(...SERVICOS.map((s) => s.preco))}–${Math.max(...SERVICOS.map((s) => s.preco))}`,
    sameAs: [`https://instagram.com/${S.instagram}`],
  };
  if (!enderecoIncompleto) {
    ld.address = { "@type": "PostalAddress", streetAddress: `${end.rua}, ${end.bairro}`, addressLocality: end.cidade, addressCountry: "BR" };
  }
  const ldTag = document.createElement("script");
  ldTag.type = "application/ld+json";
  ldTag.textContent = JSON.stringify(ld);
  document.head.append(ldTag);

  /* ---------------------------------------------------------------- galeria: um cartão por categoria */
  const GALERIA = window.GALERIA;
  const stack = $("[data-galeria]");
  const camera = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 10h5l2-3h10l2 3h5v15H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="16" cy="17" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const phHtml = (item) => `<span class="ph">${camera}<b>Foto do corte</b><small>${esc(item.categoria)}</small></span>`;
  const mediaHtml = (item, eager) => item.src
    ? `<img src="${esc(item.src)}" alt="${esc(item.titulo)}" ${eager ? "" : 'loading="lazy"'} decoding="async">`
    : phHtml(item);

  const categorias = window.CATEGORIAS.filter((c) => GALERIA.some((g) => g.categoria === c));
  stack.innerHTML = categorias.map((cat, ci) => {
    const indices = GALERIA.map((g, i) => (g.categoria === cat ? i : -1)).filter((i) => i >= 0);
    const qtd = indices.length;
    return `
      <article class="card" style="--i:${ci}" data-list="${indices.join(",")}" aria-label="${esc(cat)}">
        <header class="card__head">
          <span class="card__num" aria-hidden="true">${pad2(ci + 1)}</span>
          <span class="card__label"><small>Estilo</small><b>${esc(cat)} · ${qtd} ${qtd === 1 ? "corte" : "cortes"}</b></span>
          <a class="btn btn--ghost" data-book href="#">Quero esse</a>
        </header>
        <ul class="card__grid">
          ${indices.slice(0, 3).map((i) => `
            <li class="tile">
              <button class="tile__btn" data-index="${i}" aria-label="Ampliar: ${esc(GALERIA[i].titulo)}">
                ${mediaHtml(GALERIA[i])}
                <span class="tile__label">${esc(GALERIA[i].titulo)}</span>
              </button>
            </li>`).join("")}
        </ul>
      </article>`;
  }).join("");

  wireBooking();

  /* ---------------------------------------------------------------- header + menu */
  const topbar = $(".topbar");
  const onScroll = () => topbar.classList.toggle("is-solid", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $(".burger");
  const nav = $("#menu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
    topbar.classList.toggle("is-solid", open || window.scrollY > 24);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); burger.focus(); } });

  /* ---------------------------------------------------------------- lightbox */
  const lb = $(".lightbox");
  const lbMedia = $(".lightbox__media", lb);
  const lbTitle = $(".lightbox__title", lb);
  const lbCount = $(".lightbox__count", lb);
  let lbList = [];      // índices da categoria aberta
  let lbPos = 0;
  let lbCard = null;
  let lastFocus = null;

  function renderLb() {
    const item = GALERIA[lbList[lbPos]];
    lbMedia.innerHTML = mediaHtml(item, true);
    lbTitle.textContent = item.titulo;
    lbCount.textContent = `${lbPos + 1} / ${lbList.length}`;
  }

  function openLb(index, fromEl) {
    lbCard = fromEl.closest(".card");
    lbList = lbCard.dataset.list.split(",").map(Number);
    lbPos = Math.max(0, lbList.indexOf(index));
    lastFocus = fromEl;
    renderLb();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $(".lightbox__close", lb).focus();

    if (hasGsap) {
      // zoom a partir da miniatura clicada (técnica FLIP)
      const from = fromEl.getBoundingClientRect();
      const to = lbMedia.getBoundingClientRect();
      gsap.fromTo(lb, { backgroundColor: "rgba(7,7,7,0)" }, { backgroundColor: "rgba(7,7,7,.94)", duration: 0.35 });
      gsap.fromTo(lbMedia,
        { x: from.left - to.left, y: from.top - to.top, scaleX: from.width / to.width, scaleY: from.height / to.height },
        { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.5, ease: "power3.out", clearProps: "transform" });
      gsap.fromTo([".lightbox__caption", ".lightbox__nav", ".lightbox__close"], { opacity: 0 }, { opacity: 1, duration: 0.3, delay: 0.25 });
    }
  }

  function closeLb() {
    const thumb = () => $(`.tile__btn[data-index="${lbList[lbPos]}"]`, lbCard);
    const done = () => {
      lb.hidden = true;
      document.body.style.overflow = "";
      if (window.gsap) gsap.set(lb, { clearProps: "backgroundColor" });
      (thumb() || lastFocus)?.focus({ preventScroll: true });
    };
    if (hasGsap) {
      const r = thumb()?.getBoundingClientRect();
      const to = lbMedia.getBoundingClientRect();
      const tl = gsap.timeline({ onComplete: done });
      tl.to([".lightbox__caption", ".lightbox__nav", ".lightbox__close"], { opacity: 0, duration: 0.15 });
      if (r && r.bottom > 0 && r.top < innerHeight) {
        tl.to(lbMedia, { x: r.left - to.left, y: r.top - to.top, scaleX: r.width / to.width, scaleY: r.height / to.height, duration: 0.4, ease: "power3.inOut" }, 0);
      } else {
        tl.to(lbMedia, { opacity: 0, duration: 0.25 }, 0);
      }
      tl.to(lb, { backgroundColor: "rgba(7,7,7,0)", duration: 0.35 }, 0.05);
      tl.set(lbMedia, { clearProps: "all" });
    } else {
      done();
    }
  }

  function step(dir) {
    if (lbList.length < 2) return;
    lbPos = (lbPos + dir + lbList.length) % lbList.length;
    if (hasGsap) {
      gsap.timeline()
        .to(lbMedia, { x: -40 * dir, opacity: 0, duration: 0.15, ease: "power2.in" })
        .add(renderLb)
        .fromTo(lbMedia, { x: 40 * dir }, { x: 0, opacity: 1, duration: 0.3, ease: "power3.out", clearProps: "transform,opacity" });
    } else {
      renderLb();
    }
  }

  stack.addEventListener("click", (e) => {
    const b = e.target.closest(".tile__btn");
    if (b) openLb(Number(b.dataset.index), b);
  });
  $(".lightbox__close", lb).addEventListener("click", closeLb);
  $(".lightbox__nav--prev", lb).addEventListener("click", () => step(-1));
  $(".lightbox__nav--next", lb).addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "Tab") {
      // mantém o foco dentro do lightbox
      const focusables = $$("button", lb).filter((b) => b.offsetParent !== null);
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // swipe no celular
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* ================================================================ MOTION */
  if (!hasGsap) return;

  const splitChars = (el) => {
    el.innerHTML = [...el.textContent].map((c) => (c === " " ? " " : `<span class="ch">${c}</span>`)).join("");
  };

  /* ---- abertura do topo */
  $$(".hero__line").forEach(splitChars);

  const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
  intro
    .from(".hero__line:first-child .ch", { yPercent: 115, duration: 1, stagger: 0.05 })
    .from(".hero__line:last-child .ch", { yPercent: 115, duration: 1, stagger: 0.05 }, "-=0.8")
    .from(".obj--pole", { yPercent: 60, scale: 0.4, rotation: -35, opacity: 0, duration: 1.4, ease: "elastic.out(1, 0.7)" }, 0.35)
    .from(".obj--scissors", { xPercent: -140, rotation: -90, opacity: 0, duration: 1.3, ease: "power3.out" }, 0.55)
    .from(".obj--razor", { xPercent: 140, rotation: 60, opacity: 0, duration: 1.3, ease: "power3.out" }, 0.65)
    .from(".hero__glow", { scale: 0.3, opacity: 0, duration: 1.6, ease: "power2.out" }, 0.3)
    .from(".hero__tag .w", { y: 20, opacity: 0, duration: 0.6, stagger: 0.05 }, 0.9)
    .from(".hero__lead, .hero__hours, .hero__actions > *", { y: 18, opacity: 0, duration: 0.7, stagger: 0.08 }, 1)
    .from(".topbar", { y: -24, opacity: 0, duration: 0.7 }, 0.8);

  /* ---- ao rolar, o título recua e os objetos sobem em velocidades diferentes */
  const heroST = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
  gsap.to(".hero__title", { yPercent: 18, scale: 0.92, opacity: 0.25, ease: "none", scrollTrigger: heroST });
  gsap.to(".obj--pole", { y: () => -innerHeight * 0.45, rotation: 18, ease: "none", scrollTrigger: heroST });
  gsap.to(".obj--scissors", { y: () => -innerHeight * 0.7, rotation: -40, ease: "none", scrollTrigger: heroST });
  gsap.to(".obj--razor", { y: () => -innerHeight * 0.3, rotation: 30, ease: "none", scrollTrigger: heroST });

  /* ---- objetos seguem o mouse (só em computador) */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const movers = $$(".obj").map((el) => ({
      d: Number(el.dataset.depth || 1),
      x: gsap.quickTo(el, "xPercent", { duration: 1.2, ease: "power3.out" }),
      y: gsap.quickTo(el, "yPercent", { duration: 1.2, ease: "power3.out" }),
    }));
    window.addEventListener("pointermove", (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      movers.forEach((m) => { m.x(nx * 14 * m.d); m.y(ny * 14 * m.d); });
    }, { passive: true });
  }

  /* ---- objetos das outras seções: entram girando e flutuam com a rolagem */
  $$(".about .obj, .final .obj").forEach((el) => {
    const d = Number(el.dataset.depth || 1);
    const section = el.closest("section");
    gsap.from(el, {
      scale: 0.2, rotation: -60 * d, opacity: 0, duration: 1.2, ease: "back.out(1.6)",
      scrollTrigger: { trigger: section, start: "top 75%", once: true },
    });
    gsap.fromTo(el, { y: 90 * d }, {
      y: -90 * d, ease: "none",
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
    });
  });

  /* ---- títulos em contorno que se preenchem conforme a rolagem */
  $$(".mega--fill").forEach((h) => {
    gsap.fromTo(h, { "--fill": 0 }, {
      "--fill": 100, ease: "none",
      scrollTrigger: { trigger: h, start: "top 88%", end: "top 30%", scrub: true },
    });
    gsap.from(h, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 92%", once: true } });
  });

  /* ---- "A casa": texto sobe linha a linha */
  gsap.from(".about__text p, .about > .btn", {
    y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
    scrollTrigger: { trigger: ".about__text", start: "top 85%", once: true },
  });

  /* ---- serviços: o painel claro cresce e as linhas entram em cascata */
  gsap.fromTo(".services", { scale: 0.92, borderRadius: 80 }, {
    scale: 1, borderRadius: () => (innerWidth < 640 ? 24 : 48), ease: "none",
    scrollTrigger: { trigger: ".services", start: "top bottom", end: "top 25%", scrub: true },
  });
  const servTitle = $(".services .mega");
  splitChars(servTitle);
  servTitle.style.overflow = "hidden";
  gsap.from($$(".ch", servTitle), {
    yPercent: 110, duration: 0.9, stagger: 0.04, ease: "power4.out",
    scrollTrigger: { trigger: servTitle, start: "top 85%", once: true },
  });
  $$(".rows li").forEach((li) => {
    gsap.from(li, {
      y: 40, opacity: 0, duration: 0.7, ease: "power3.out",
      scrollTrigger: { trigger: li, start: "top 92%", once: true },
    });
  });
  gsap.from(".pay__chip", {
    y: 30, opacity: 0, rotateX: 60, duration: 0.7, stagger: 0.1, ease: "back.out(1.6)",
    scrollTrigger: { trigger: ".pay", start: "top 88%", once: true },
  });

  /* ---- cortes: cartões empilham e o de trás encolhe e escurece */
  const cards = $$(".card");
  cards.forEach((card, i) => {
    gsap.from($$(".tile", card), {
      scale: 0.85, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
      scrollTrigger: { trigger: card, start: "top 80%", once: true },
    });
    const next = cards[i + 1];
    if (!next) return;
    gsap.to(card, {
      scale: 0.9, filter: "brightness(.45)", ease: "none",
      scrollTrigger: { trigger: next, start: "top bottom", end: "top 25%", scrub: true },
    });
  });

  /* ---- "Bora marcar": palavras sobem */
  const finalTitle = $(".final__title");
  gsap.from(finalTitle, {
    yPercent: 30, opacity: 0, scale: 0.9, duration: 1.1, ease: "power4.out",
    scrollTrigger: { trigger: finalTitle, start: "top 85%", once: true },
  });

  /* ---- rodapé: formas aparecem girando */
  gsap.from(".shape", {
    scale: 0, rotation: -120, duration: 0.8, stagger: 0.07, ease: "back.out(1.8)",
    scrollTrigger: { trigger: ".shapes", start: "top 95%", once: true },
  });

  // fontes e imagens mudam as alturas: recalcula os gatilhos quando tudo carrega
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
