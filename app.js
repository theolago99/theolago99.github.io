(function () {
  "use strict";
  var P = window.PORTFOLIO || { categorias: [] };
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';

  // ---------- Índice de vídeos ----------
  var index = {};
  P.categorias.forEach(function (cat) {
    cat.videos.forEach(function (v) { index[v.id] = { v: v, cat: cat }; });
  });

  // ---------- Detecta a origem do vídeo ----------
  function source(url) {
    url = (url || "").trim();
    if (!url) return { type: "none" };
    var m;
    if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/)))
      return {
        type: "iframe", id: m[1],
        embed: "https://www.youtube-nocookie.com/embed/" + m[1] + "?autoplay=1&rel=0&modestbranding=1",
        thumbs: ["https://i.ytimg.com/vi/" + m[1] + "/maxresdefault.jpg", "https://i.ytimg.com/vi/" + m[1] + "/hqdefault.jpg"]
      };
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/)))
      return {
        type: "iframe",
        embed: "https://player.vimeo.com/video/" + m[1] + "?autoplay=1" + (m[2] ? "&h=" + m[2] : ""),
        thumbs: ["https://vumbnail.com/" + m[1] + ".jpg"]
      };
    if ((m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]+)/)))
      return {
        type: "iframe",
        embed: "https://drive.google.com/file/d/" + m[1] + "/preview",
        thumbs: ["https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w1280"]
      };
    return { type: "file", src: url, thumbs: [] };
  }

  // ---------- Capa (imagem ou degradê gerado) ----------
  function hue(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return (h * 137) % 360;
  }
  function gradient(v) {
    var h = hue(v.id);
    return "linear-gradient(135deg, hsl(" + h + " 55% 26%), hsl(" + ((h + 50) % 360) + " 60% 12%))";
  }
  function placeholder(v) {
    var ph = el("div", "ph", v.titulo);
    ph.style.background = gradient(v);
    return ph;
  }
  function thumbList(v) {
    var list = v.thumb ? [v.thumb] : [];
    return list.concat(source(v.url).thumbs || []);
  }
  function cover(v) {
    var list = thumbList(v);
    if (!list.length) return placeholder(v);
    var img = new Image();
    img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    var i = 0;
    img.onerror = function () {
      i++;
      if (i < list.length) img.src = list[i];
      else img.replaceWith(placeholder(v));
    };
    // o YouTube devolve uma miniatura cinza 120x90 quando não há capa em alta
    img.onload = function () { if (img.naturalWidth <= 120 && i < list.length - 1) img.onerror(); };
    img.src = list[0];
    return img;
  }

  function card(v) {
    var b = el("button", "card");
    b.type = "button";
    b.setAttribute("aria-label", "Assistir: " + v.titulo);
    b.appendChild(cover(v));
    var play = el("span", "card-play"); play.innerHTML = PLAY; b.appendChild(play);
    var info = el("span", "card-info");
    info.appendChild(el("strong", null, v.titulo));
    var sub = [v.ano, v.funcao].filter(Boolean).join(" · ");
    if (sub) info.appendChild(el("span", null, sub));
    b.appendChild(info);
    b.addEventListener("click", function () { open(v.id); });
    return b;
  }

  // ---------- Fileiras ----------
  function arrow(dir, track) {
    var a = el("button", "arrow " + dir);
    a.type = "button";
    a.setAttribute("aria-label", dir === "left" ? "Anteriores" : "Próximos");
    a.innerHTML = '<svg viewBox="0 0 24 24"><path d="' + (dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7") + '"/></svg>';
    a.addEventListener("click", function () {
      track.scrollBy({ left: (dir === "left" ? -1 : 1) * track.clientWidth * 0.85, behavior: "smooth" });
    });
    return a;
  }
  var rows = $("trabalhos");
  P.categorias.forEach(function (cat) {
    if (!cat.videos.length) return;
    var row = el("section", "row" + (cat.vertical ? " vertical" : ""));
    row.appendChild(el("h2", null, cat.titulo));
    var wrap = el("div", "row-wrap");
    var track = el("div", "track");
    cat.videos.forEach(function (v) { track.appendChild(card(v)); });
    var l = arrow("left", track), r = arrow("right", track);
    function sync() {
      l.hidden = track.scrollLeft < 8;
      r.hidden = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
    }
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    wrap.appendChild(track); wrap.appendChild(l); wrap.appendChild(r);
    row.appendChild(wrap);
    rows.appendChild(row);
    requestAnimationFrame(sync);
  });

  // ---------- Topo, sobre, contato ----------
  var nome = P.nome || "PORTFÓLIO";
  document.title = nome + " — Portfólio de vídeo";
  $("logo").textContent = nome;
  $("sobre-texto").textContent = P.sobre || "";
  $("copy").textContent = "© " + new Date().getFullYear() + " " + nome;

  var first = P.categorias[0] && P.categorias[0].videos[0];
  var feat = (index[P.destaque] || (first && index[first.id]) || {}).v;
  if (feat) {
    $("hero-kicker").textContent = [nome, P.cargo].filter(Boolean).join(" · ");
    $("hero-title").textContent = feat.titulo;
    $("hero-meta").textContent = [feat.ano, feat.funcao].filter(Boolean).join(" · ");
    $("hero-desc").textContent = feat.descricao || "";
    $("hero-play").addEventListener("click", function () { open(feat.id); });
    var bg = $("hero-bg");
    bg.style.backgroundImage = gradient(feat);
    var list = thumbList(feat);
    (function tryNext(i) {
      if (i >= list.length) return;
      var im = new Image();
      im.referrerPolicy = "no-referrer";
      im.onload = function () {
        if (im.naturalWidth <= 120) return tryNext(i + 1);
        bg.style.backgroundImage = 'url("' + list[i].replace(/"/g, "%22") + '")';
      };
      im.onerror = function () { tryNext(i + 1); };
      im.src = list[i];
    })(0);
  }

  var c = P.contato || {};
  var links = [
    c.email && ["E-mail", "mailto:" + c.email],
    c.whatsapp && ["WhatsApp", "https://wa.me/" + String(c.whatsapp).replace(/\D/g, "")],
    c.instagram && ["Instagram", c.instagram],
    c.linkedin && ["LinkedIn", c.linkedin],
    c.youtube && ["YouTube", c.youtube]
  ].filter(Boolean);
  if (!links.length) $("contato").querySelector("h2").hidden = true;
  links.forEach(function (l) {
    var a = el("a", null, l[0]);
    a.href = l[1]; a.target = "_blank"; a.rel = "noopener";
    $("contato-links").appendChild(a);
  });

  window.addEventListener("scroll", function () {
    $("nav").classList.toggle("solid", window.scrollY > 40);
  }, { passive: true });

  // ---------- Player ----------
  var modal = $("modal"), player = $("player"), lastFocus = null;

  function open(id, fromHash) {
    var item = index[id];
    if (!item) return;
    var v = item.v, cat = item.cat, s = source(v.url);
    if (!modal.classList.contains("open")) lastFocus = document.activeElement;

    player.className = "player" + (cat.vertical ? " vertical" : "");
    stopMedia();
    if (s.type === "iframe") {
      var f = el("iframe");
      f.src = s.embed;
      f.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.title = v.titulo;
      player.appendChild(f);
    } else if (s.type === "file") {
      var vid = el("video");
      vid.src = s.src; vid.controls = true; vid.playsInline = true; vid.preload = "metadata";
      if (v.thumb) vid.poster = v.thumb;
      player.appendChild(vid);
      vid.muted = false; vid.volume = 1;
      // só toca sozinho quando a pessoa clicou; link direto (#v=) abre parado
      if (!fromHash) { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); }
    } else {
      var ph = placeholder(v);
      ph.appendChild(el("small", null, "Vídeo de exemplo — adicione o link em dados.js"));
      player.appendChild(ph);
    }

    $("m-title").textContent = v.titulo;
    var chips = $("m-chips"); chips.textContent = "";
    [v.ano, v.funcao, v.ferramentas].filter(Boolean).forEach(function (t) { chips.appendChild(el("span", null, t)); });
    $("m-desc").textContent = v.descricao || "";

    var more = $("m-more"); more.textContent = "";
    more.className = "more" + (cat.vertical ? " vertical" : "");
    var others = cat.videos.filter(function (o) { return o.id !== v.id; });
    $("m-more-title").hidden = !others.length;
    others.forEach(function (o) { more.appendChild(card(o)); });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    modal.scrollTop = 0;
    document.body.classList.add("locked");
    modal.querySelector(".modal-close").focus();
    if (!fromHash) history.replaceState(null, "", "#v=" + encodeURIComponent(id));
  }

  function close() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    stopMedia();
    document.body.classList.remove("locked");
    history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function stopMedia() {
    player.querySelectorAll("video").forEach(function (v) { v.pause(); v.removeAttribute("src"); v.load(); });
    player.textContent = ""; // remove iframes (YouTube/Vimeo/Drive) e para o som
  }
  // nada toca em segundo plano: ao trocar de aba ou minimizar, pausa
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) player.querySelectorAll("video").forEach(function (v) { v.pause(); });
  });

  modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  // link direto para um vídeo:  seusite/#v=id-do-video
  function fromHash() {
    var m = location.hash.match(/^#v=(.+)$/);
    if (m) open(decodeURIComponent(m[1]), true);
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
