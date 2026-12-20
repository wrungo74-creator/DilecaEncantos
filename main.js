/* Dileca Encantos — comportamento do site.
   Lê tudo de config.js (window.SITE). Sem bibliotecas externas. */
(function () {
  'use strict';
  var C = window.SITE || {};
  var proto = !!C.prototype;
  var page = document.body.getAttribute('data-page') || '';
  var q = new URLSearchParams(location.search);
  if (q.has('noanim')) document.documentElement.classList.add('no-anim');

  /* ---------- utilitários ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function get(path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, C);
  }
  function secOn(k) { return !C.sections || C.sections[k] !== false; }
  function wa(msg) {
    return 'https://wa.me/' + C.whatsapp + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var P = function (d) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var ICON = {
    wa: P('<path d="M4 20l1.3-4.1A8 8 0 1 1 8.2 18.8L4 20z"/>'),
    ig: P('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>'),
    tel: P('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    crown: P('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z"/>'),
    arrow: P('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    img: P('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 4 4 3-3 4 4"/>'),
    scis: P('<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5L20 18M8 16.5L20 6"/>'),
    lip: P('<path d="M3 12c3-4 5-4 9-2 4-2 6-2 9 2-3 5-6 6-9 6s-6-1-9-6z"/><path d="M3 12c4 1 14 1 18 0"/>'),
    pin: P('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'),
    clk: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    play: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.5-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5z"/></svg>',
    close: P('<path d="M6 6l12 12M18 6L6 18"/>'),
    prev: P('<path d="M15 5l-7 7 7 7"/>'),
    next: P('<path d="M9 5l7 7-7 7"/>'),
    menu: P('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    x: P('<path d="M6 6l12 12M18 6L6 18"/>')
  };
  function icons(root) {
    $$('[data-i]', root).forEach(function (el) { el.innerHTML = ICON[el.getAttribute('data-i')] || ''; });
  }

  /* ---------- cabeçalho e rodapé ---------- */
  var links = [
    { k: 'home', h: 'index.html', t: 'Início' },
    { k: 'servicos', h: 'servicos.html', t: 'Serviços' },
    { k: 'galeria', h: 'galeria.html', t: 'Galeria' }
  ];
  if (secOn('noivas')) links.push({ k: 'noivas', h: 'noivas.html', t: 'Noivas' });
  links.push({ k: 'marcar', h: 'marcar.html', t: 'Marcar e contactos' });

  function header() {
    var nav = links.map(function (l) {
      return '<a href="' + l.h + '"' + (l.k === page ? ' aria-current="page"' : '') + '>' + l.t + '</a>';
    }).join('');
    return '<a class="skip" href="#main">Saltar para o conteúdo</a>' +
      '<header class="hd"><div class="wrap hd-in">' +
      '<a class="brand" href="index.html" aria-label="Dileca Encantos, início"><img src="logo.png" alt="Dileca Encantos, Hair Style e Make Up" height="62"></a>' +
      '<nav class="nav" id="nav" aria-label="Principal">' + nav + '</nav>' +
      '<div class="hd-r"><a class="tel" href="tel:+' + C.phone + '"><i class="ic" data-i="tel"></i>' + esc(C.phoneDisplay) + '</a>' +
      '<a class="btn btn-red btn-sm" href="marcar.html">Marcar</a>' +
      '<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Abrir menu"><i class="ic" data-i="menu"></i></button></div>' +
      '</div></header>';
  }
  function credit() {
    var cr = C.credit;
    if (!cr || !cr.name) return '';
    var n = cr.url ? '<a href="' + esc(cr.url) + '" target="_blank" rel="noopener">' + esc(cr.name) + '</a>' : '<span>' + esc(cr.name) + '</span>';
    return '<small class="ft-cr">Desenvolvido pela ' + n + '</small>';
  }
  function footer() {
    var l = links.map(function (x) { return '<li><a href="' + x.h + '">' + x.t + '</a></li>'; }).join('');
    var contact = '<li><a href="' + wa() + '" target="_blank" rel="noopener">WhatsApp ' + esc(C.whatsappDisplay) + '</a></li>' +
      '<li><a href="tel:+' + C.phone + '">Chamadas ' + esc(C.phoneDisplay) + '</a></li>' +
      '<li><a href="' + esc(C.instagram) + '" target="_blank" rel="noopener">' + esc(C.instagramUser) + '</a></li>';
    if (C.address) contact += '<li>' + esc(C.address) + '</li>';
    else if (proto) contact += '<li class="tbc" style="color:#8C817B">[MORADA]</li>';
    return '<footer class="ft"><div class="wrap"><div class="ft-g">' +
      '<div><div class="ft-brand">' + esc(C.name) + '</div><div class="ft-sl">' + esc(C.tagline) + '</div></div>' +
      '<div><h2>Páginas</h2><ul>' + l + '</ul></div>' +
      '<div><h2>Contacto</h2><ul>' + contact + '</ul></div></div>' +
      '<div class="ft-b"></div><div class="ft-c"><small>© ' + new Date().getFullYear() + ' ' + esc(C.name) + '. Todos os direitos reservados.</small>' + credit() + '</div></div></footer>' +
      '<a class="fab" href="' + wa('Olá! Gostaria de saber mais sobre os serviços da Dileca Encantos.') + '" target="_blank" rel="noopener" aria-label="Falar pelo WhatsApp"><i class="ic" data-i="wa"></i><span>WhatsApp</span></a>';
  }
  var hm = $('#site-header'), fm = $('#site-footer');
  if (hm) hm.outerHTML = header();
  if (fm) fm.outerHTML = footer();

  var burger = $('.burger'), nav = $('#nav');
  if (burger && nav) {
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      burger.firstChild.setAttribute('data-i', open ? 'x' : 'menu');
      icons(burger);
      document.documentElement.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) setMenu(false); });
    window.matchMedia('(min-width:861px)').addEventListener('change', function () { setMenu(false); });
  }

  /* ---------- elementos simples ---------- */
  $$('[data-cfg]').forEach(function (el) {
    var v = get(el.getAttribute('data-cfg'));
    if (v) el.textContent = v;
  });
  $$('[data-html]').forEach(function (el) {
    var v = get(el.getAttribute('data-html'));
    if (v) el.innerHTML = v;
  });
  $$('[data-wa]').forEach(function (el) { el.href = wa(el.getAttribute('data-wa')); el.target = '_blank'; el.rel = 'noopener'; });
  $$('[data-insta]').forEach(function (el) { el.href = C.instagram; el.target = '_blank'; el.rel = 'noopener'; });
  $$('[data-tel]').forEach(function (el) { el.href = 'tel:+' + C.phone; });

  /* ---------- peças reutilizáveis ---------- */
  function ph(label, ratio, dark, noIcon) {
    return '<div class="ph' + (dark ? ' dk' : '') + '" style="aspect-ratio:' + ratio + '">' +
      (noIcon ? '' : '<i class="ic" data-i="img"></i>') + '<span>' + esc(label) + '</span></div>';
  }
  function skel(n, w) {
    var out = '<div class="sk-group" aria-hidden="true">';
    for (var i = 0; i < n; i++) out += '<div class="sk" style="width:' + (i === n - 1 ? (w || '62%') : '100%') + '"></div>';
    return out + '</div>';
  }
  var CAT = { penteados: 'Penteados', maquilhagem: 'Maquilhagem', noivas: 'Noivas' };

  /* ---------- serviços ---------- */
  function serviceCards(el) {
    var list = C.services || [];
    var limit = +el.getAttribute('data-limit') || list.length;
    list = list.slice(0, limit);
    if (!list.length) return false;
    el.innerHTML = list.map(function (s) {
      var pic = s.img ? '<img src="' + esc(s.img) + '" alt="' + esc(s.name) + '" loading="lazy" decoding="async" style="aspect-ratio:4/3">' : '';
      var icon = s.img ? '' : '<div class="card-ic"><i class="ic" data-i="' + esc(s.icon || 'crown') + '"></i></div>';
      var desc = s.desc ? '<p>' + esc(s.desc) + '</p>' : (proto ? skel(2, '70%') : '');
      var price = s.price ? '<p class="price">' + esc(s.price) + '</p>' : (C.priceNote ? '<p class="price-note">' + esc(C.priceNote) + '</p>' : (proto ? '<p class="price tbc">a partir de [PREÇO]</p>' : ''));
      return '<article class="card rv">' + pic + '<div class="card-b">' + icon + '<h3>' + esc(s.name) + '</h3>' + desc + price +
        '<a class="btn btn-line-red btn-sm" href="marcar.html?servico=' + encodeURIComponent(s.name) + '">Pedir marcação</a></div></article>';
    }).join('');
  }

  /* ---------- fotos da página inicial ---------- */
  function homePhotos(el) {
    var g = (C.gallery || []).slice(0, 4), out = '';
    for (var i = 0; i < 4; i++) {
      if (g[i]) out += '<a href="galeria.html"><img src="' + esc(g[i].src) + '" alt="' + esc(g[i].alt || 'Trabalho da Dileca Encantos') + '" loading="lazy" decoding="async"></a>';
      else if (proto) out += ph('Foto ' + (i + 1), '3/4', false);
    }
    if (!out) return false;
    el.innerHTML = out;
  }

  /* ---------- galeria + lightbox ---------- */
  function galleryItems() {
    var g = C.gallery || [];
    if (g.length) return g;
    if (!proto) return [];
    var cats = ['penteados', 'noivas', 'maquilhagem'], ra = ['3/4', '1/1', '4/5', '4/5', '3/4', '1/1'], out = [];
    for (var i = 0; i < 12; i++) out.push({ ph: true, cat: cats[i % 3], ratio: ra[i % 6], alt: 'Fotografia provisória' });
    return out;
  }
  var lb, lbList = [], lbIdx = 0, lbOpener = null;
  function ensureLb() {
    if (lb) return lb;
    lb = document.createElement('dialog');
    lb.className = 'lb';
    lb.setAttribute('aria-label', 'Fotografia ampliada');
    lb.innerHTML = '<div class="lb-in"><figure><div class="lb-m"></div><figcaption></figcaption></figure></div>' +
      '<button type="button" class="lb-x" aria-label="Fechar"><i class="ic" data-i="close"></i></button>' +
      '<button type="button" class="lb-p" aria-label="Anterior"><i class="ic" data-i="prev"></i></button>' +
      '<button type="button" class="lb-n" aria-label="Seguinte"><i class="ic" data-i="next"></i></button>';
    document.body.appendChild(lb);
    icons(lb);
    $('.lb-x', lb).addEventListener('click', function () { lb.close(); });
    $('.lb-p', lb).addEventListener('click', function () { lbShow(lbIdx - 1); });
    $('.lb-n', lb).addEventListener('click', function () { lbShow(lbIdx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-in')) lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
      if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
    });
    lb.addEventListener('close', function () {
      document.documentElement.style.overflow = '';
      if (lbOpener) lbOpener.focus();
    });
    return lb;
  }
  function lbShow(i) {
    var n = lbList.length;
    lbIdx = (i + n) % n;
    var it = lbList[lbIdx];
    $('.lb-m', lb).innerHTML = it.ph ? ph('Fotografia provisória', '3/4', true) : '<img src="' + esc(it.src) + '" alt="' + esc(it.alt || '') + '">';
    if (it.ph) icons($('.lb-m', lb));
    $('figcaption', lb).textContent = (it.alt && !it.ph ? it.alt + ' · ' : '') + (lbIdx + 1) + ' / ' + n;
    var multi = n > 1;
    $('.lb-p', lb).hidden = !multi; $('.lb-n', lb).hidden = !multi;
  }
  function lbOpen(list, i, opener) {
    ensureLb();
    lbList = list; lbOpener = opener;
    lbShow(i);
    document.documentElement.style.overflow = 'hidden';
    lb.showModal();
  }

  function gallery(el) {
    var all = galleryItems();
    var fixed = el.getAttribute('data-cat');
    var base = fixed ? all.filter(function (x) { return x.cat === fixed; }) : all;
    if (!base.length) return false;
    var cur = 'todos';
    var present = ['penteados', 'maquilhagem', 'noivas'].filter(function (k) { return base.some(function (x) { return x.cat === k; }); });
    var showChips = !fixed && present.length > 1;
    el.innerHTML = (showChips ? '<div class="chips" role="group" aria-label="Filtrar por categoria"></div>' : '') + '<div class="masonry"></div><p class="empty" hidden>Ainda não há fotografias nesta categoria.</p>';
    var m = $('.masonry', el), empty = $('.empty', el);
    function draw() {
      var list = cur === 'todos' ? base : base.filter(function (x) { return x.cat === cur; });
      m.innerHTML = list.map(function (it, i) {
        var inner = it.ph ? ph('Foto', it.ratio, false)
          : '<img src="' + esc(it.src) + '" alt="' + esc(it.alt || 'Trabalho da Dileca Encantos') + '" loading="lazy" decoding="async"' + (it.w && it.h ? ' width="' + it.w + '" height="' + it.h + '"' : '') + '>';
        return '<button type="button" class="gi" data-n="' + i + '" aria-label="Ampliar fotografia ' + (i + 1) + '">' + inner + '</button>';
      }).join('');
      icons(m);
      empty.hidden = list.length > 0;
      $$('.gi', m).forEach(function (b) {
        b.addEventListener('click', function () { lbOpen(list, +b.getAttribute('data-n'), b); });
      });
    }
    if (showChips) {
      var chips = $('.chips', el);
      chips.innerHTML = [['todos', 'Todos']].concat(present.map(function (k) { return [k, CAT[k]]; })).map(function (c) {
        return '<button type="button" class="chip" data-c="' + c[0] + '" aria-pressed="' + (c[0] === 'todos') + '">' + c[1] + '</button>';
      }).join('');
      chips.addEventListener('click', function (e) {
        var b = e.target.closest('.chip'); if (!b) return;
        cur = b.getAttribute('data-c');
        $$('.chip', chips).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        draw();
      });
    }
    draw();
  }

  /* ---------- vídeos ---------- */
  function videos(el) {
    var v = C.videos || [];
    if (!v.length && proto) v = [{ ph: 1 }, { ph: 1 }, { ph: 1 }];
    if (!v.length) return false;
    el.innerHTML = v.map(function (it, i) {
      var cover = it.ph ? ph('Vídeo curto vertical', '9/16', true) : (it.poster ? '<img src="' + esc(it.poster) + '" alt="" loading="lazy" decoding="async">' : ph('Vídeo', '9/16', true));
      return '<div class="vid rv"><div class="vid-box" data-n="' + i + '">' + cover +
        '<button type="button" class="vid-p" aria-label="' + (it.ph ? 'Vídeo de exemplo (provisório)' : 'Reproduzir vídeo: ' + esc(it.title || '')) + '"' + (it.ph ? ' disabled' : '') + '><i class="ic" data-i="play"></i></button></div>' +
        '<p>' + (it.ph ? '<span class="tbc">[Título do vídeo]</span>' : esc(it.title || '')) + '</p></div>';
    }).join('');
    icons(el);
    $$('.vid-box', el).forEach(function (box) {
      var it = v[+box.getAttribute('data-n')];
      if (it.ph) return;
      $('.vid-p', box).addEventListener('click', function () {
        var vd = document.createElement('video');
        vd.src = it.src; vd.controls = true; vd.playsInline = true; vd.autoplay = true; vd.preload = 'auto';
        if (it.poster) vd.poster = it.poster;
        vd.setAttribute('aria-label', it.title || 'Vídeo');
        box.innerHTML = '';
        box.appendChild(vd);
        vd.focus();
      });
    });
  }

  /* ---------- antes e depois ---------- */
  function transformations(el) {
    var t = C.transformations || [];
    var limit = +el.getAttribute('data-limit') || t.length;
    if (!t.length && proto) t = [{ ph: 1 }, { ph: 1 }];
    t = t.slice(0, limit || t.length);
    if (!t.length) return false;
    el.innerHTML = t.map(function (it) {
      var b = it.ph ? ph('Antes', '4/5', false) : '<img src="' + esc(it.before) + '" alt="Antes" loading="lazy" decoding="async">';
      var a = it.ph ? ph('Depois', '4/5', true) : '<img src="' + esc(it.after) + '" alt="Depois" loading="lazy" decoding="async">';
      return '<div class="ba-w rv"><div class="ba" style="--pos:50%"><div class="ba-i">' + a + '</div><div class="ba-i ba-b">' + b + '</div>' +
        '<span class="ba-t l">Antes</span><span class="ba-t r">Depois</span>' +
        '<input type="range" min="0" max="100" value="50" aria-label="Comparar antes e depois"><div class="ba-h"></div></div>' +
        '<p>' + (it.ph ? '<span class="tbc">[Descrição da transformação]</span>' : esc(it.title || '')) + '</p></div>';
    }).join('');
    icons(el);
    $$('.ba', el).forEach(function (ba) {
      var r = $('input', ba);
      r.addEventListener('input', function () { ba.style.setProperty('--pos', r.value + '%'); });
    });
  }

  /* ---------- testemunhos ---------- */
  function testimonials(el) {
    var t = C.testimonials || [];
    if (!t.length && proto) t = [{ ph: 1 }, { ph: 1 }, { ph: 1 }];
    if (!t.length) return false;
    el.innerHTML = t.map(function (it) {
      return '<figure class="test rv" style="margin:0">' +
        (it.ph ? skel(4, '55%') + '<figcaption class="tbc" style="font-size:15px">[Mensagem real e autorizada da cliente]</figcaption>'
          : '<q>' + esc(it.text) + '</q><cite>' + esc(it.name || '') + '</cite>') + '</figure>';
    }).join('');
  }

  /* ---------- FAQ ---------- */
  function faq(el) {
    var f = (C.faq || []).filter(function (x) { return proto || x.a; });
    if (!f.length) return false;
    el.innerHTML = f.map(function (it) {
      return '<details class="rv"><summary>' + esc(it.q) + '</summary><div class="ans">' + (it.a ? esc(it.a) : '<span class="tbc">[Resposta a confirmar pela Dileca]</span>') + '</div></details>';
    }).join('');
  }

  /* ---------- contactos e mapa ---------- */
  function contact(el) {
    var rows = '<div class="ci"><b>WhatsApp</b><a href="' + wa() + '" target="_blank" rel="noopener">' + esc(C.whatsappDisplay) + '</a></div>' +
      '<div class="ci"><b>Chamadas</b><a href="tel:+' + C.phone + '">' + esc(C.phoneDisplay) + '</a></div>' +
      '<div class="ci"><b>Instagram</b><a href="' + esc(C.instagram) + '" target="_blank" rel="noopener">' + esc(C.instagramUser) + '</a></div>';
    var more = function (label, val, ph_) {
      if (val) return '<div class="ci"><b>' + label + '</b><span>' + esc(val) + '</span></div>';
      if (proto) return '<div class="ci"><b>' + label + '</b><span class="tbc">' + ph_ + '</span></div>';
      return '';
    };
    rows += more('Morada', C.address, '[MORADA A CONFIRMAR]') + more('Horário', C.hours, '[HORÁRIO A CONFIRMAR]');
    el.innerHTML = '<h2>Contactos</h2>' + rows;
  }
  function mapa(el) {
    if (C.mapEmbed) {
      el.innerHTML = '<iframe src="' + esc(C.mapEmbed) + '" title="Mapa de localização" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
        (C.mapLink ? '<p class="map-l"><a class="btn btn-line btn-sm" href="' + esc(C.mapLink) + '" target="_blank" rel="noopener">Abrir no Google Maps</a></p>' : '');
    } else if (proto) {
      el.innerHTML = ph('Mapa de localização (aguarda a morada)', '16/6', false);
    } else return false;
  }

  /* ---------- formulário de marcação ---------- */
  function booking(el) {
    var opts = (C.services || []).map(function (s) { return '<option value="' + esc(s.name) + '">' + esc(s.name) + '</option>'; }).join('');
    el.innerHTML =
      '<div class="fld"><label for="f-nome">O teu nome</label><input id="f-nome" name="nome" type="text" autocomplete="name" required><div class="err" id="e-nome" role="alert"></div></div>' +
      '<div class="row2"><div class="fld"><label for="f-serv">Serviço pretendido</label><select id="f-serv" name="servico" required><option value="">Escolhe um serviço</option>' + opts + '</select><div class="err" id="e-serv" role="alert"></div></div>' +
      '<div class="fld"><label for="f-data">Data desejada</label><input id="f-data" name="data" type="date" required><div class="err" id="e-data" role="alert"></div></div></div>' +
      '<div class="fld"><label for="f-ev">Tipo de evento <span class="opt">(opcional)</span></label><input id="f-ev" name="evento" type="text" placeholder="Ex.: casamento, aniversário, formatura"></div>' +
      '<div class="fld"><label for="f-obs">Observações <span class="opt">(opcional)</span></label><textarea id="f-obs" name="obs" placeholder="Número de pessoas, horário preferido, outras informações"></textarea></div>' +
      '<p class="note">Este formulário não confirma a marcação. Ele prepara a mensagem e abre o WhatsApp. A marcação só fica confirmada depois de a Dileca responder.</p>' +
      '<button class="btn btn-red" type="submit"><i class="ic" data-i="wa"></i>Enviar pelo WhatsApp</button>' +
      '<div class="status" id="f-status" role="status" aria-live="polite"></div>';
    icons(el);
    var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    $('#f-data').min = today.toISOString().slice(0, 10);
    var pre = q.get('servico');
    if (pre) $('#f-serv').value = pre;

    function fmt(d) { var p = d.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
    function bad(id, eid, msg) { var e = $('#' + eid); e.textContent = msg || ''; $('#' + id).setAttribute('aria-invalid', msg ? 'true' : 'false'); return !!msg; }
    el.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nome = $('#f-nome').value.trim(), serv = $('#f-serv').value, data = $('#f-data').value;
      var b1 = bad('f-nome', 'e-nome', nome ? '' : 'Escreve o teu nome.');
      var b2 = bad('f-serv', 'e-serv', serv ? '' : 'Escolhe o serviço.');
      var b3 = bad('f-data', 'e-data', data ? '' : 'Escolhe a data desejada.');
      if (b1 || b2 || b3) { var f = $('[aria-invalid="true"]', el); if (f) f.focus(); return; }
      var msg = 'Olá! Gostaria de pedir uma marcação na Dileca Encantos.\n\n' +
        'Nome: ' + nome + '\nServiço: ' + serv + '\nData desejada: ' + fmt(data);
      var ev_ = $('#f-ev').value.trim(), obs = $('#f-obs').value.trim();
      if (ev_) msg += '\nTipo de evento: ' + ev_;
      if (obs) msg += '\nObservações: ' + obs;
      msg += '\n\nAguardo a vossa resposta para confirmar. Obrigado(a)!';
      var url = wa(msg), st = $('#f-status');
      st.classList.add('on');
      st.innerHTML = 'A abrir o WhatsApp com o teu pedido. Se não abrir, <a href="' + url + '" target="_blank" rel="noopener">toca aqui</a>. O pedido só fica confirmado depois de a Dileca responder.';
      window.open(url, '_blank', 'noopener');
    });
  }


  /* ---------- blocos da página inicial ---------- */
  var stripEl = $('#strip');
  if (stripEl) {
    var si = ['lip', 'scis', 'pin'];
    stripEl.innerHTML = (C.strip || []).map(function (t, i) {
      return '<div><i class="ic" data-i="' + (si[i] || 'crown') + '"></i>' + esc(t) + '</div>';
    }).join('');
  }
  var aboutEl = $('#about-t');
  if (aboutEl) {
    if (C.about) aboutEl.innerHTML = C.about.split(/\n\s*\n/).map(function (t) { return '<p class="lead">' + esc(t) + '</p>'; }).join('');
    else if (proto) aboutEl.innerHTML = skel(4, '60%') + '<p class="tbc" style="font-size:15px">[História da Dileca: desde quando trabalha, formação, o que a distingue]</p>';
    aboutEl.innerHTML += '<div><a class="btn btn-dark btn-sm" href="servicos.html">Ver serviços</a></div>';
  }
  var heroP = $('#hero-photo');
  if (heroP) {
    var hi = C.hero && C.hero.image;
    heroP.innerHTML = hi ? '<img src="' + esc(hi) + '" alt="Trabalho da Dileca Encantos" style="aspect-ratio:4/5">' : ph('Foto principal: noiva ou penteado', '4/5', true);
  }
  var noivaP = $('#noiva-photo');
  if (noivaP) {
    var ng = (C.gallery || []).filter(function (x) { return x.cat === 'noivas'; })[0];
    noivaP.innerHTML = ng ? '<img src="' + esc(ng.src) + '" alt="' + esc(ng.alt || 'Noiva') + '" style="aspect-ratio:4/3" loading="lazy">' : ph('Foto de noiva', '4/3', true);
  }

  /* ---------- montagem ---------- */
  var mounts = {
    services: serviceCards, homephotos: homePhotos, gallery: gallery, videos: videos,
    transformations: transformations, testimonials: testimonials, faq: faq,
    contact: contact, map: mapa, booking: booking
  };
  var secKey = { videos: 'videos', transformations: 'transformacoes', testimonials: 'testemunhos', faq: 'faq', map: 'mapa' };
  $$('[data-mount]').forEach(function (el) {
    var name = el.getAttribute('data-mount');
    var wrap = el.closest('[data-sec]') || el;
    var sk = secKey[name];
    if (sk && !secOn(sk)) { wrap.hidden = true; return; }
    var r = mounts[name] ? mounts[name](el) : false;
    if (r === false) wrap.hidden = true;
    icons(el);
  });
  $$('[data-sec]').forEach(function (s) {
    var k = s.getAttribute('data-sec');
    if (k === 'noivas' && !secOn('noivas')) s.hidden = true;
  });
  icons(document);

  /* ---------- separadores da galeria ---------- */
  var tabs = $('[data-tabs]');
  if (tabs) {
    var panels = $$('[data-panel]').filter(function (p) { return !p.hidden; });
    var tl = $('.tabs', tabs);
    if (panels.length > 1) {
      tl.innerHTML = panels.map(function (p, i) {
        var id = p.getAttribute('data-panel');
        return '<button type="button" class="chip" role="tab" id="t-' + id + '" aria-controls="p-' + id + '" aria-selected="' + (i === 0) + '" data-t="' + id + '">' + esc(p.getAttribute('data-label')) + '</button>';
      }).join('');
      tl.setAttribute('role', 'tablist');
      panels.forEach(function (p) { var id = p.getAttribute('data-panel'); p.id = 'p-' + id; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', 't-' + id); });
      var pick = function (id, push) {
        if (!panels.some(function (p) { return p.getAttribute('data-panel') === id; })) id = panels[0].getAttribute('data-panel');
        panels.forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== id; });
        $$('.chip', tl).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-t') === id ? 'true' : 'false'); });
        if (push && history.replaceState) history.replaceState(null, '', '#' + id);
      };
      tl.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) pick(b.getAttribute('data-t'), true); });
      pick(location.hash.replace('#', ''), false);
      window.addEventListener('hashchange', function () { pick(location.hash.replace('#', ''), false); });
    } else { tl.hidden = true; }
  }

  /* ---------- animação suave ao rolar ---------- */
  var rvSel = '.sec-h, .about, .photos, .feat, .cta, .contact, .form, .faq, .map, .strip';
  $$(rvSel).forEach(function (n) { n.classList.add('rv'); });
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && !document.documentElement.classList.contains('no-anim')) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    rv.forEach(function (n) { io.observe(n); });
  } else {
    rv.forEach(function (n) { n.classList.add('in'); });
  }
})();
