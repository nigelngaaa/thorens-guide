(function () {
  const D = window.THORENS;
  const num = (n, c) => {
    const hasCents = Math.round(n * 100) % 100 !== 0;
    return (c === "NZD" ? "NZ$" : "$") + n.toLocaleString("en-AU", { minimumFractionDigits: hasCents ? 2 : 0, maximumFractionDigits: 2 });
  };
  let cur = "AUD";
  // Price span that the currency toggle can update in place
  const P = (aud, nzd) => `<span class="px" data-aud="${aud}" data-nzd="${nzd}">${num(cur === "NZD" ? nzd : aud, cur)}</span>`;
  const fmtO = (o) => P(o.rrp, o.nzd);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const index = []; // for search

  function variantsHTML(vs) {
    const shown = vs.filter((v) => v.finish);
    const fin = shown.length
      ? `<ul class="finishes" aria-label="Finishes">${shown
          .map((v) => `<li>${esc(v.finish)}${v.isNew ? ' <span class="tag-new">New</span>' : ""}<span class="sku">${esc(v.sku)}</span></li>`)
          .join("")}</ul>`
      : `<p class="sku-line">SKU <span class="sku">${vs.map((v) => esc(v.sku)).join(", ")}</span></p>`;
    return fin;
  }

  function priceHTML(o) {
    return `<div class="price"><span class="price__label">RRP <span data-cur-label>${cur}</span></span><span class="price__val">${fmtO(o)}</span></div>`;
  }

  function imgHTML(src, alt, note) {
    if (!src) return `<div class="card__img card__img--empty" aria-hidden="true"><span>${esc(alt)}</span></div>`;
    return `<div class="card__img"><img src="${src}" alt="${esc(alt)}" width="550" height="366">${note ? `<span class="img-note">${esc(note)}</span>` : ""}</div>`;
  }

  function cardHTML(m, group) {
    const id = "p-" + slug(m.name);
    index.push({ id, name: m.name, group, rrp: m.rrp, nzd: m.nzd, skus: (m.variants || []).map((v) => v.sku) });
    return `<article class="card" id="${id}">
      ${imgHTML(m.img, m.name, m.imgNote)}
      <div class="card__body">
        ${m.badge ? `<p class="badge">${esc(m.badge)}</p>` : ""}${m.isNew ? `<p class="badge badge--new">New</p>` : ""}
        <h4 class="card__title">${esc(m.name)}</h4>
        <p class="card__tag">${esc(m.tagline)}</p>
        <ul class="features">${m.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <div class="card__foot">
          ${variantsHTML(m.variants)}
          ${priceHTML(m)}
        </div>
      </div>
    </article>`;
  }

  function wideHTML(m, group) {
    const id = "p-" + slug(m.name);
    const eds = m.editions
      .map((e) => {
        const eid = "p-" + slug(e.name);
        index.push({ id: eid, name: e.name, group, rrp: e.rrp, nzd: e.nzd, skus: e.variants.map((v) => v.sku) });
        return `<div class="edition" id="${eid}">
          ${imgHTML(e.img, e.name)}
          <div class="card__body">
            <h5 class="edition__title">${esc(e.name)}</h5>
            <ul class="features">${e.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
            <div class="card__foot">${variantsHTML(e.variants)}${priceHTML(e)}</div>
          </div>
        </div>`;
      })
      .join("");
    return `<article class="card card--wide" id="${id}">
      <div class="wide__head"><h4 class="card__title">${esc(m.name)}</h4><p class="card__tag">${esc(m.tagline)}</p></div>
      <div class="editions">${eds}</div>
    </article>`;
  }

  // Range strip
  const strip = document.getElementById("rangeStrip");
  strip.innerHTML = D.turntableRanges
    .map((r, i) => {
      const items = r.models.flatMap((m) => (m.editions ? m.editions : [m]));
      const min = Math.min(...items.map((x) => x.rrp));
      const minN = Math.min(...items.map((x) => x.nzd));
      const count = r.models.length;
      return `<a class="range-pill" href="#${r.id}">
        <span class="range-pill__n">${String(i + 1).padStart(2, "0")}</span>
        <span class="range-pill__name">${esc(r.name)}</span>
        <span class="range-pill__meta">${count} model${count > 1 ? "s" : ""} · from ${P(min, minN)}</span>
      </a>`;
    })
    .join("");

  // Ranges
  document.getElementById("turntableRanges").innerHTML = D.turntableRanges
    .map(
      (r) => `<section class="range" id="${r.id}" aria-labelledby="${r.id}-h">
      <div class="range__intro">
        <p class="eyebrow">${esc(r.kicker)}</p>
        <h3 id="${r.id}-h">${esc(r.name)}</h3>
        <p>${esc(r.intro)}</p>
      </div>
      <div class="grid ${r.models.length === 1 && !r.models[0].wide ? "grid--single" : ""}">
        ${r.models.map((m) => (m.wide ? wideHTML(m, "Turntables · " + r.name) : cardHTML(m, "Turntables · " + r.name))).join("")}
      </div>
    </section>`
    )
    .join("");

  // Simple grids
  const simple = (introId, gridId, data, group) => {
    document.getElementById(introId).textContent = data.intro;
    const g = document.getElementById(gridId);
    g.innerHTML = data.models.map((m) => cardHTML(m, group)).join("");
    if (data.models.length === 1) g.classList.add("grid--single");
  };
  simple("tonearmIntro", "tonearmGrid", D.tonearms, "Tonearms");
  simple("cartIntro", "cartGrid", D.cartridges, "Cartridges");
  simple("phonoIntro", "phonoGrid", D.phono, "Phono Preamplifiers");

  // Accessories
  document.getElementById("accNav").innerHTML = D.accessories
    .map((a) => `<a class="chip" href="#${a.id}">${esc(a.name)}</a>`)
    .join("");
  document.getElementById("accGroups").innerHTML = D.accessories
    .map((a) => {
      const rows = a.items
        .map((it) => {
          const id = "a-" + slug(it.sku);
          index.push({ id, name: it.name, group: "Accessories · " + a.name, rrp: it.rrp, nzd: it.nzd, skus: [it.sku] });
          return `<li class="acc-row" id="${id}">
            <div class="acc-row__main"><span class="acc-row__name">${esc(it.name)}</span><span class="acc-row__desc">${esc(it.desc)}</span></div>
            <span class="sku">${esc(it.sku)}</span>
            <span class="acc-row__price">${fmtO(it)}</span>
          </li>`;
        })
        .join("");
      return `<section class="acc-group" id="${a.id}" aria-labelledby="${a.id}-h">
        <div class="acc-group__head"><h3 id="${a.id}-h">${esc(a.name)}</h3><p>${esc(a.intro)}</p></div>
        <div class="acc-list-head" aria-hidden="true"><span>Product</span><span>SKU</span><span>RRP</span></div>
        <ul class="acc-list">${rows}</ul>
      </section>`;
    })
    .join("");

  // Comparison
  const ranges = ["All", ...D.turntableRanges.map((r) => r.name)];
  const chips = document.getElementById("compareChips");
  let active = "All";
  chips.innerHTML = ranges
    .map((r) => `<button type="button" class="chip" data-range="${esc(r)}" aria-pressed="${r === "All"}">${esc(r)}</button>`)
    .join("");
  const CMP_IMG = { "New Reference": "img/new-reference.jpg", "TD 102 A": "img/td102a.jpg", "TD 201": "img/td201.jpg", "TD 204": "img/td204.jpg", "TD 402 DD": "img/td402.jpg", "TD 403 DD": "img/td403.jpg", "TD 404 DD": "img/td404.jpg", "TD 124 DD": "img/td124.jpg", "TD 124 DD Exclusive": "img/td124ex.jpg", "TD 1500": "img/td1500.jpg", "TD 1600": "img/td1600.jpg", "TD 1601": "img/td1601.jpg" };
  const table = document.getElementById("compareTable");
  function renderTable() {
    const cols = D.compare.filter((c) => active === "All" || c.range === active);
    const head = `<thead><tr><th scope="col" class="stub">Model</th>${cols
      .map((c) => {
        const img = CMP_IMG[c.model];
        return `<th scope="col"><a href="#p-${slug(c.model === "TD 1600" ? "TD 1600 with TP 160" : c.model === "TD 1601" ? "TD 1601 with TP 160" : c.model)}">${img ? `<span class="cmp-img"><img src="${img}" alt="" width="550" height="366" loading="eager"></span>` : ""}<span class="cmp-name">${esc(c.model)}</span></a></th>`;
      })
      .join("")}</tr></thead>`;
    const body = D.compareRows
      .filter(([, k]) => k !== "range" || active === "All")
      .map(
        ([label, k]) =>
          `<tr class="row-${k}"><th scope="row" class="stub">${esc(label)}</th>${cols
            .map((c) => {
              const v = c[k];
              if (k === "rrp") return `<td>${fmtO(c)}</td>`;
              const cls = (k === "phono" && /^Yes/.test(v)) || (k === "out" && /XLR/.test(v)) ? ' class="yes"' : "";
              return `<td${cls}>${esc(v)}</td>`;
            })
            .join("")}</tr>`
      )
      .join("");
    table.innerHTML = head + "<tbody>" + body + "</tbody>";
  }
  // Horizontal scroll helpers: top scrollbar, arrows, count and edge fades
  const wrap = document.getElementById("tableWrap");
  const shell = document.getElementById("tableShell");
  const top = document.getElementById("topScroll");
  const topInner = document.getElementById("topScrollInner");
  const tools = document.getElementById("tableTools");
  const countEl = document.getElementById("tableCount");
  const prev = document.getElementById("tPrev");
  const next = document.getElementById("tNext");
  function colW() { const th = table.querySelector("thead th:not(.stub)"); return th ? th.getBoundingClientRect().width : 160; }
  function updateScrollUI() {
    const max = wrap.scrollWidth - wrap.clientWidth;
    const scrollable = max > 2;
    topInner.style.width = wrap.scrollWidth + "px";
    top.hidden = !scrollable;
    tools.classList.toggle("is-static", !scrollable);
    shell.classList.toggle("more-left", scrollable && wrap.scrollLeft > 2);
    shell.classList.toggle("more-right", scrollable && wrap.scrollLeft < max - 2);
    prev.disabled = !scrollable || wrap.scrollLeft <= 2;
    next.disabled = !scrollable || wrap.scrollLeft >= max - 2;
    const ths = [...table.querySelectorAll("thead th:not(.stub)")];
    const stubW = (table.querySelector("thead .stub") || { offsetWidth: 0 }).offsetWidth;
    const left = wrap.scrollLeft + stubW, right = wrap.scrollLeft + wrap.clientWidth;
    const vis = ths.map((th, i) => [i, th.offsetLeft, th.offsetLeft + th.offsetWidth]).filter(([, a, b]) => a >= left - 4 && b <= right + 4);
    const total = ths.length;
    const hint = ` <span class="table-hint">· scroll or use the arrows to see more</span>`;
    if (!scrollable) countEl.textContent = `${total} model${total > 1 ? "s" : ""}`;
    else if (!vis.length) countEl.innerHTML = `${total} models` + hint;
    else {
      const a = vis[0][0] + 1, z = vis[vis.length - 1][0] + 1;
      countEl.innerHTML = (a === z ? `Model ${a} of ${total}` : `Models ${a}–${z} of ${total}`) + hint;
    }
  }
  let topSetTo = -1, wrapSetTo = -1;
  wrap.addEventListener("scroll", () => {
    if (Math.abs(wrap.scrollLeft - wrapSetTo) > 1) { topSetTo = wrap.scrollLeft; top.scrollLeft = wrap.scrollLeft; }
    updateScrollUI();
  }, { passive: true });
  top.addEventListener("scroll", () => {
    if (Math.abs(top.scrollLeft - topSetTo) > 1) { wrapSetTo = top.scrollLeft; wrap.scrollLeft = top.scrollLeft; }
  }, { passive: true });
  prev.addEventListener("click", () => wrap.scrollBy({ left: -colW() * 3, behavior: "smooth" }));
  next.addEventListener("click", () => wrap.scrollBy({ left: colW() * 3, behavior: "smooth" }));
  window.addEventListener("resize", updateScrollUI);
  chips.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-range]");
    if (!b) return;
    active = b.dataset.range;
    chips.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderTable();
    wrap.scrollLeft = 0;
    updateScrollUI();
  });
  renderTable();
  updateScrollUI();
  window.addEventListener("load", updateScrollUI);

  // Search
  const input = document.getElementById("search");
  const results = document.getElementById("searchResults");
  function doSearch() {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { results.hidden = true; results.innerHTML = ""; return; }
    const qn = q.replace(/\s+/g, "");
    const hits = index
      .filter((i) => i.name.toLowerCase().replace(/\s+/g, "").includes(qn) || i.skus.some((s) => s.toLowerCase().includes(qn)) || i.group.toLowerCase().includes(q))
      .slice(0, 8);
    results.innerHTML = hits.length
      ? `<ul>${hits
          .map((h) => `<li><a href="#${h.id}" data-target="${h.id}"><span class="sr-name">${esc(h.name)}</span><span class="sr-group">${esc(h.group)}</span><span class="sr-price">${fmtO(h)}</span></a></li>`)
          .join("")}</ul>`
      : `<p class="sr-empty">No products match “${esc(input.value.trim())}”.</p>`;
    results.hidden = false;
  }
  input.addEventListener("input", doSearch);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { input.value = ""; doSearch(); }
    if (e.key === "Enter") { const a = results.querySelector("a"); if (a) a.click(); }
  });
  results.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-target]");
    if (!a) return;
    e.preventDefault();
    const el = document.getElementById(a.dataset.target);
    results.hidden = true;
    input.blur();
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    }
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search") && !e.target.closest(".search-results")) results.hidden = true; });

  // Active nav
  const links = [...document.querySelectorAll(".nav a")];
  const secs = links.map((l) => document.querySelector(l.getAttribute("href")));
  const io = new IntersectionObserver(
    (ents) => ents.forEach((en) => { if (en.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id)); }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  secs.forEach((s) => s && io.observe(s));

  // Currency: URL ?cur= > visitor's saved choice > IP country > device timezone/locale
  const MK = {
    AUD: { label: "Australia", note: "All prices are recommended retail in Australian dollars, including GST.", fine: "Recommended retail prices in AUD including GST, 2027.", dist: "Thorens is distributed in Australia by Advance Audio Australia. Range guide prepared by Advance Audio for our dealer network and their customers.", detected: "Australian pricing detected" },
    NZD: { label: "New Zealand", note: "All prices are recommended retail in New Zealand dollars, including GST.", fine: "Recommended retail prices in NZD including GST, 2027.", dist: "Thorens is distributed in New Zealand by Advance One. Range guide prepared by Advance One for our dealer network and their customers.", detected: "New Zealand pricing detected" }
  };
  let curSource = "default";
  function setCur(c, source) {
    cur = c; curSource = source || curSource;
    document.documentElement.setAttribute("data-cur", c);
    document.querySelectorAll(".px").forEach((el) => { el.textContent = num(Number(c === "NZD" ? el.dataset.nzd : el.dataset.aud), c); });
    document.querySelectorAll("[data-cur-label]").forEach((el) => (el.textContent = c));
    document.querySelectorAll(".seg button").forEach((b) => { const on = b.dataset.cur === c; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
    const m = MK[c];
    document.querySelectorAll("[data-mk]").forEach((el) => (el.textContent = m[el.dataset.mk]));
    const note = document.getElementById("curNote");
    if (note) note.textContent = curSource === "ip" || curSource === "device" ? m.detected : "";
    document.title = "Thorens Range Guide | " + m.label;
  }
  function fromDevice() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (/^Pacific\/(Auckland|Chatham)$/i.test(tz)) return "NZD";
      if (/^(Australia|Antarctica\/Macquarie)\//i.test(tz)) return "AUD";
      for (const l of [navigator.language].concat(navigator.languages || [])) {
        const mm = /-([A-Z]{2})$/i.exec(l || "");
        if (mm) { const k = mm[1].toUpperCase(); if (k === "NZ") return "NZD"; if (k === "AU") return "AUD"; }
      }
    } catch (e) {}
    return null;
  }
  async function fromIP() {
    const tries = [
      ["https://get.geojs.io/v1/ip/country.json", (j) => j.country],
      ["https://ipapi.co/json/", (j) => j.country_code || j.country]
    ];
    for (const [url, pick] of tries) {
      try {
        const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 2500);
        const r = await fetch(url, { cache: "no-store", signal: ctl.signal }); clearTimeout(t);
        if (!r.ok) continue;
        const cc = String(pick(await r.json()) || "").toUpperCase();
        if (/^[A-Z]{2}$/.test(cc)) return cc === "NZ" ? "NZD" : "AUD";
      } catch (e) {}
    }
    return null;
  }
  const qc = (new URLSearchParams(location.search).get("cur") || "").toUpperCase();
  let saved = null; try { saved = localStorage.getItem("thorens-cur"); } catch (e) {}
  document.querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => {
    try { localStorage.setItem("thorens-cur", b.dataset.cur); } catch (e) {}
    setCur(b.dataset.cur, "manual");
  }));
  if (qc === "AUD" || qc === "NZD") setCur(qc, "url");
  else if (saved === "AUD" || saved === "NZD") setCur(saved, "manual");
  else {
    const d = fromDevice();
    setCur(d || "AUD", d ? "device" : "default");
    fromIP().then((c) => { if (c && curSource !== "manual") setCur(c, "ip"); });
  }
})();
