/* ==========================================================================
   MORDELÓN — CAPA DE UI "FUEGO ARTESANAL"
   Arte SVG propio, animaciones y secciones nuevas.
   No modifica la lógica de pedidos: solo lee el DOM que renderiza la app.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__fuegoUI) return;
  window.__fuegoUI = true;

  /* ---------------------------------------------------------------- 1. ARTE */
  var ART = {
    sandwich:
      '<path d="M12 46h40v3a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4Z" fill="#C98A32"/>' +
      '<path d="M13 36h38v9H13Z" fill="#9E4A28"/>' +
      '<path d="M12 31h40l-4 6H16Z" fill="#FFC964"/>' +
      '<path d="M10 30c3 2.4 5-1.2 8 1s5-2.4 8 0 5-2.4 8 0 5-2.4 8 0 5-1.2 8-1v4H10Z" fill="#6E9E5A"/>' +
      '<path d="M9 26c0-8.2 9.8-13.5 23-13.5S55 17.8 55 26c0 2.3-1.7 4-4 4H13c-2.3 0-4-1.7-4-4Z" fill="#EFB35F"/>' +
      '<path d="M9 26c0 2.3 1.7 4 4 4h38c2.3 0 4-1.7 4-4Z" fill="#D89A3E"/>' +
      '<ellipse cx="23" cy="21" rx="1.7" ry="1.1" fill="#FFF1D6" opacity=".85"/>' +
      '<ellipse cx="33" cy="18.5" rx="1.7" ry="1.1" fill="#FFF1D6" opacity=".85"/>' +
      '<ellipse cx="43" cy="21" rx="1.7" ry="1.1" fill="#FFF1D6" opacity=".85"/>',

    combo:
      '<path d="M36 44h18l2 13a3 3 0 0 1-3 3h-16a3 3 0 0 1-3-3Z" fill="#E04E17"/>' +
      '<rect x="39" y="27" width="4" height="18" rx="2" fill="#F2B65C"/>' +
      '<rect x="45" y="23" width="4" height="22" rx="2" fill="#FFC964"/>' +
      '<rect x="51" y="28" width="4" height="17" rx="2" fill="#E9A23B"/>' +
      '<path d="M38 44h14v3H38Z" fill="#B93B12" opacity=".6"/>' +
      '<path d="M4 44h26v2a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z" fill="#C98A32"/>' +
      '<path d="M5 37h24v7H5Z" fill="#9E4A28"/>' +
      '<path d="M4 33h26l-3 5H7Z" fill="#FFC964"/>' +
      '<path d="M3 32c2.2 1.7 3.6-1 5.6.7S12 31.2 14 32.7s3.6-1 5.6.7 3.6-1 5.6-.7v2.6H3Z" fill="#6E9E5A"/>' +
      '<path d="M3 29c0-6 5.6-10 13-10s13 4 13 10c0 1.7-1.3 3-3 3H6c-1.7 0-3-1.3-3-3Z" fill="#EFB35F"/>',

    burger:
      '<path d="M12 47h40v2a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4Z" fill="#C98A32"/>' +
      '<path d="M11 37h42v7a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3Z" fill="#8A3E20"/>' +
      '<path d="M11 33h42l-5 6-5-3-5 4-6-4-5 3-6-4-6 2Z" fill="#FFC964"/>' +
      '<path d="M11 31h42v3H11Z" fill="#E9A23B"/>' +
      '<path d="M10 30c0-7.5 9.8-12.5 22-12.5S54 22.5 54 30c0 2.2-1.8 4-4 4H14c-2.2 0-4-1.8-4-4Z" fill="#EFB35F"/>' +
      '<ellipse cx="24" cy="24.5" rx="1.7" ry="1.1" fill="#FFF1D6" opacity=".85"/>' +
      '<ellipse cx="33" cy="22" rx="1.7" ry="1.1" fill="#FFF1D6" opacity=".85"/>' +
      '<ellipse cx="42" cy="24.5" rx="1.7" ry="1.1" fill="#FFF1D6" opacity=".85"/>',

    papas:
      '<path d="M20 31h24l3 23a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3Z" fill="#E04E17"/>' +
      '<path d="M20 31h24v6H20Z" fill="#B93B12" opacity=".55"/>' +
      '<path d="M27 33h3v20h-3Zm8 0h3v20h-3Z" fill="#F6EADC" opacity=".22"/>' +
      '<rect x="22" y="12" width="4.5" height="21" rx="2.2" transform="rotate(-12 24 22)" fill="#F2B65C"/>' +
      '<rect x="29" y="9" width="4.5" height="24" rx="2.2" transform="rotate(6 31 21)" fill="#FFC964"/>' +
      '<rect x="36" y="11" width="4.5" height="22" rx="2.2" transform="rotate(-6 38 22)" fill="#E9A23B"/>' +
      '<rect x="43" y="14" width="4.5" height="19" rx="2.2" transform="rotate(14 45 23)" fill="#F2B65C"/>',

    bebida:
      '<path d="M16 18h32l-3.4 33a4 4 0 0 1-4 3.6H23.4a4 4 0 0 1-4-3.6Z" fill="#D9481A"/>' +
      '<path d="M15 15h34v6a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2Z" fill="#F2B65C"/>' +
      '<path d="M33 8h5l-3 9h-5Z" fill="#F6EADC"/>' +
      '<path d="M18 30h28l-1 9H19Z" fill="#F6EADC" opacity=".18"/>' +
      '<circle cx="27" cy="24" r="2.4" fill="#F6EADC" opacity=".35"/>' +
      '<circle cx="37" cy="24" r="2.4" fill="#F6EADC" opacity=".35"/>',

    aros:
      '<circle cx="22" cy="30" r="11" stroke="#E9A23B" stroke-width="7.5" fill="none"/>' +
      '<circle cx="22" cy="30" r="11" stroke="#C98A32" stroke-width="2" fill="none" opacity=".5"/>' +
      '<circle cx="42" cy="24" r="9" stroke="#F2B65C" stroke-width="6.5" fill="none"/>' +
      '<circle cx="42" cy="24" r="9" stroke="#C98A32" stroke-width="1.8" fill="none" opacity=".5"/>' +
      '<circle cx="36" cy="45" r="9" stroke="#EFB35F" stroke-width="6.5" fill="none"/>' +
      '<circle cx="36" cy="45" r="9" stroke="#C98A32" stroke-width="1.8" fill="none" opacity=".5"/>',

    tequenos:
      '<rect x="12" y="20" width="7" height="30" rx="3.5" transform="rotate(-18 15 35)" fill="#F2B65C"/>' +
      '<rect x="12" y="20" width="7" height="30" rx="3.5" transform="rotate(-18 15 35)" fill="none" stroke="#D89A3E" stroke-width="1"/>' +
      '<rect x="28" y="16" width="7" height="32" rx="3.5" transform="rotate(4 31 32)" fill="#FFC964"/>' +
      '<rect x="28" y="16" width="7" height="32" rx="3.5" transform="rotate(4 31 32)" fill="none" stroke="#D89A3E" stroke-width="1"/>' +
      '<rect x="43" y="21" width="7" height="29" rx="3.5" transform="rotate(20 46 35)" fill="#F2B65C"/>' +
      '<path d="M44 52h12a3 3 0 0 1-3 3H47a3 3 0 0 1-3-3Z" fill="#C2410C" opacity=".8"/>',

    salsa:
      '<rect x="18" y="24" width="28" height="31" rx="6" fill="#C2410C"/>' +
      '<rect x="18" y="24" width="28" height="9" rx="4" fill="#8A3E20"/>' +
      '<rect x="15" y="14" width="34" height="9" rx="4" fill="#F2B65C"/>' +
      '<rect x="15" y="14" width="34" height="9" rx="4" fill="none" stroke="#D89A3E"/>' +
      '<rect x="23" y="36" width="18" height="11" rx="2.5" fill="#F6EADC" opacity=".92"/>' +
      '<path d="M27 41.5h10" stroke="#C2410C" stroke-width="2.4" stroke-linecap="round"/>',

    medallon:
      '<ellipse cx="32" cy="34" rx="22" ry="15" fill="#8A3E20"/>' +
      '<ellipse cx="32" cy="31" rx="22" ry="14" fill="#9E4A28"/>' +
      '<ellipse cx="32" cy="31" rx="17" ry="10" fill="#8A3E20" opacity=".55"/>' +
      '<path d="M18 26l27 12M24 21l26 12M32 18l22 10" stroke="#3F1B0E" stroke-width="2.4" opacity=".35" stroke-linecap="round"/>'
  };

  var ICON = {
    share:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/>' +
      '<path d="M8.4 10.7 15.6 6.4M8.4 13.3l7.2 4.3"/></svg>',
    cart:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M3 4h2.2l2.3 11.2a2 2 0 0 0 2 1.6h8.3a2 2 0 0 0 2-1.6L21.4 7H6"/>' +
      '<circle cx="10" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>',
    fire:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M12 3s4.5 4 4.5 8a4.5 4.5 0 0 1-9 0c0-1.6.8-3 .8-3S6 11 6 14.5A6 6 0 0 0 18 15c0-5.5-6-12-6-12Z"/></svg>',
    clock:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/></svg>',
    ticket:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h13A2.5 2.5 0 0 1 21 8.5v2a2.5 2.5 0 0 0 0 5v2a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-2a2.5 2.5 0 0 0 0-5Z"/>' +
      '<path d="M14 6v2.5M14 11v2M14 15.5V18"/></svg>',
    gamepad:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M7.5 8h9a4.5 4.5 0 0 1 4.4 5.4l-.7 3.6A3 3 0 0 1 17.2 19c-1 0-1.8-.5-2.4-1.3L14 17h-4l-.8.7C8.6 18.5 7.8 19 6.8 19a3 3 0 0 1-3-2l-.7-3.6A4.5 4.5 0 0 1 7.5 8Z"/>' +
      '<path d="M8 12.5v2M7 13.5h2M16 13h.01M18 14.5h.01"/></svg>',
    trophy:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M8 4h8v5a4 4 0 0 1-8 0Z"/><path d="M8 5H5.5a2.5 2.5 0 0 0 2.5 5M16 5h2.5a2.5 2.5 0 0 1-2.5 5"/>' +
      '<path d="M12 13v4M9 20h6"/></svg>',
    link:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M10 13a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 0 0-5.7-5.7L11 6.3"/>' +
      '<path d="M14 11a4 4 0 0 0-5.7 0l-2.6 2.6a4 4 0 0 0 5.7 5.7l1.6-1.6"/></svg>',
    instagram:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/>' +
      '<path d="M17.2 6.8h.01"/></svg>',
    arrow:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  function svgArt(kind) {
    return '<svg class="art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">' + (ART[kind] || ART.sandwich) + '</svg>';
  }

  function norm(s) { return (s || '').toString().toLowerCase(); }

  function pickArt(name, cat) {
    var n = norm(name) + ' ' + norm(cat);
    if (/salsa|mayonesa|mayo|picante|besito/.test(n)) return 'salsa';
    if (/teque/.test(n)) return 'tequenos';
    if (/aros de cebolla|aro de cebolla/.test(n)) return 'aros';
    if (/bebida|coca|sprite|agua|cerveza|gaseosa|jugo/.test(n)) return 'bebida';
    if (/medall|extra/.test(n)) return 'medallon';
    if (/combo/.test(n)) return 'combo';
    if (/smash|burger|cheese/.test(n)) return 'burger';
    if (/papa|frita/.test(n)) return 'papas';
    return 'sandwich';
  }

  /* ------------------------------------------------------------ 2. UTILES */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }

  /* ------------------------------------------- 2b. ARRASTRE HORIZONTAL */
  /* Permite deslizar con el mouse (PC) las filas con scroll horizontal */
  function dragScroll(el) {
    if (!el || el.dataset.dragScroll) return;
    el.dataset.dragScroll = '1';
    var down = false, moved = false, startX = 0, startLeft = 0, lastEnd = 0;

    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return;   // en touch ya se desliza nativo
      if (e.button !== 0) return;
      if (el.scrollWidth <= el.clientWidth + 1) return; // no hay nada que arrastrar
      down = true; moved = false;
      startX = e.clientX; startLeft = el.scrollLeft;
    });

    el.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        el.classList.add('is-dragging');
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      }
      if (moved) {
        el.scrollLeft = startLeft - dx;
        e.preventDefault();
      }
    });

    function end() {
      if (!down) return;
      down = false;
      if (moved) { lastEnd = Date.now(); el.classList.remove('is-dragging'); }
      moved = false;
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);

    // Evita que el click dispare la acción después de arrastrar
    el.addEventListener('click', function (e) {
      if (Date.now() - lastEnd < 260) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    // Rueda vertical sobre la fila -> desplaza horizontal
    el.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      var max = el.scrollWidth - el.clientWidth;
      if (max <= 1) return;
      var next = el.scrollLeft + e.deltaY;
      if ((next <= 0 && el.scrollLeft <= 0) || (next >= max && el.scrollLeft >= max - 1)) return;
      el.scrollLeft = next;
      e.preventDefault();
    }, { passive: false });
  }

  /* --------------------------------------------------- 3. REVEAL ANIMACION */
  var revealIO = null;
  function observeReveal(nodes) {
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            revealIO.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }
    nodes.forEach(function (n) {
      if (!n.classList.contains('in')) revealIO.observe(n);
    });
  }

  /* -------------------------------------------------- 4. DECORAR EL MENU */
  var catsReady = false;

  function decorateMenu() {
    var cont = document.getElementById('menuContainer');
    if (!cont) return;

    // 4.1 Categorías: sacar emoji y dejar tipografía limpia
    var labels = cont.querySelectorAll('.cat-label');
    for (var i = 0; i < labels.length; i++) {
      var label = labels[i];
      if (!label.dataset.clean) {
        var clean = label.textContent.replace(/^[^A-Za-zÁÉÍÓÚÑ0-9]+/u, '').trim();
        label.dataset.clean = clean;
        label.id = label.id || ('cat-' + i);
        label.textContent = clean;
        label.classList.add('reveal');
      }
    }

    // 4.2 Tarjetas: arte propio en lugar de emoji
    var cards = cont.querySelectorAll('.item-card');
    for (var k = 0; k < cards.length; k++) {
      var card = cards[k];
      var em = card.querySelector('.item-emoji');
      if (!em || em.dataset.art) continue;
      var nombre = (card.querySelector('.item-nombre') || {}).textContent || '';
      var grid = card.closest('.items-grid');
      var catTxt = grid && grid.previousElementSibling ? grid.previousElementSibling.textContent : '';
      em.dataset.art = pickArt(nombre, catTxt);
      em.innerHTML = svgArt(em.dataset.art);
      card.style.setProperty('--i', k % 8);
      card.classList.add('reveal');
    }

    observeReveal([].slice.call(cont.querySelectorAll('.reveal')));

    if (labels.length && !document.getElementById('chipsCats')) {
      buildChips(labels);
    }
    if (labels.length && !document.getElementById('destacadosSec')) {
      buildDestacados(cont);
    }
  }

  /* --------------------------------------------------------- 5. CHIPS CAT */
  var CHIP_LABELS = {
    'sánguches': 'Sánguches', 'sanguches': 'Sánguches',
    'combos': 'Combos', 'smash burgers': 'Smash', 'extras': 'Extras',
    'bebidas': 'Bebidas', 'aros de cebolla': 'Aros', 'tequeños': 'Tequeños',
    'salsas': 'Salsas'
  };

  function buildChips(labels) {
    var hero = document.querySelector('.hero-mordelon');
    if (!hero || document.getElementById('chipsCats')) return;

    var nav = el('nav', 'chips-cats reveal', '<div class="chips-track"></div>');
    nav.id = 'chipsCats';
    nav.setAttribute('aria-label', 'Categorías del menú');
    var track = nav.firstChild;

    [].forEach.call(labels, function (label, idx) {
      var key = norm(label.dataset.clean);
      var b = el('button', 'chip' + (idx === 0 ? ' is-active' : ''), CHIP_LABELS[key] || label.dataset.clean);
      b.type = 'button';
      b.dataset.target = label.id;
      b.addEventListener('click', function () {
        var target = document.getElementById(label.id);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      track.appendChild(b);
    });

    hero.insertAdjacentElement('afterend', nav);
    dragScroll(track);
    observeReveal([nav]);

    // Scroll-spy
    if ('IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var id = e.target.id;
          track.querySelectorAll('.chip').forEach(function (c) {
            c.classList.toggle('is-active', c.dataset.target === id);
          });
        });
      }, { rootMargin: '-120px 0px -62% 0px', threshold: 0 });
      [].forEach.call(labels, function (l) { spy.observe(l); });
    }
  }

  /* ------------------------------------------------------ 6. DESTACADOS */
  function buildDestacados(cont) {
    if (document.getElementById('destacadosSec')) return;
    var cards = [].slice.call(cont.querySelectorAll('.item-card')).filter(function (c) {
      return !c.classList.contains('agotado') && /Sánguches|Sanguches|Combos/i.test(
        (c.closest('.items-grid') && c.closest('.items-grid').previousElementSibling || {}).textContent || '');
    }).slice(0, 6);

    if (!cards.length) return;

    var sec = el('section', 'destacados-sec reveal');
    sec.id = 'destacadosSec';
    sec.innerHTML =
      '<div class="sec-head">' +
        '<span class="sec-kicker">Recién salidos de la plancha</span>' +
        '<h2 class="sec-title">Los más pedidos</h2>' +
      '</div>' +
      '<div class="dest-track"></div><div class="dest-hint">Deslizá y tocá para sumar →</div>';

    var track = sec.querySelector('.dest-track');

    cards.forEach(function (card, i) {
      var nombre = (card.querySelector('.item-nombre') || {}).textContent || '';
      var precio = (card.querySelector('.item-precio') || {}).textContent || '';
      var em = card.querySelector('.item-emoji');
      var kind = em && em.dataset.art ? em.dataset.art : pickArt(nombre, '');
      var id = (card.getAttribute('onclick') || '').match(/agregarItem\((\d+)\)/);

      var b = el('button', 'destacado',
        '<span class="dest-art">' + svgArt(kind) + '</span>' +
        '<span class="dest-info"><span class="dest-name">' + nombre + '</span>' +
        '<span class="dest-precio">' + precio + '</span></span>' +
        '<span class="dest-add">+</span>');
      b.type = 'button';
      b.style.setProperty('--i', i);
      if (id) b.addEventListener('click', function () { window.agregarItem(Number(id[1])); });
      track.appendChild(b);
    });

    cont.parentNode.insertBefore(sec, cont);
    dragScroll(track);
    observeReveal([sec]);
  }

  /* ------------------------------------------------- 7. SECCIONES NUEVAS */
  function buildSections() {
    var menuScreen = document.getElementById('screen-menu');
    if (!menuScreen || document.getElementById('fuegoExtras')) return;

    var wrap = el('div', 'fuego-extras');
    wrap.id = 'fuegoExtras';

    // 7.1 Ticker
    var ticker = el('div', 'ticker', '<div class="ticker-track"></div>');
    ticker.setAttribute('aria-hidden', 'true');
    var trackT = ticker.firstChild;
    var words = ['A la plancha', 'Ciabatta de verdad', 'Carne desmechada', 'Papas doradas', 'Hecho en el barrio', 'Del fuego al pan'];
    for (var r = 0; r < 2; r++) {
      words.forEach(function (w) {
        trackT.insertAdjacentHTML('beforeend', '<span>' + w + '</span><i>✦</i>');
      });
    }
    var hero = document.querySelector('.hero-mordelon');
    if (hero) hero.insertAdjacentElement('afterend', ticker);
    else wrap.appendChild(ticker);

    // 7.2 Cómo pedir
    var pasos = el('section', 'pasos-sec reveal',
      '<div class="sec-head"><span class="sec-kicker">Así de simple</span><h2 class="sec-title">Cómo pedir</h2></div>' +
      '<ol class="pasos">' +
        '<li><span class="paso-n">01</span><strong>Elegí</strong><p>Tocá los productos y armá tu pedido en el carrito.</p></li>' +
        '<li><span class="paso-n">02</span><strong>Enviá</strong><p>Mandanos el resumen por WhatsApp con tu nombre.</p></li>' +
        '<li><span class="paso-n">03</span><strong>Retirá</strong><p>Pasá por el local cuando esté listo. Recién hecho.</p></li>' +
      '</ol>');
    wrap.appendChild(pasos);

    // 7.3 Instagram
    var ig = el('a', 'ig-band reveal',
      '<span class="ig-icon">' + ICON.instagram + '</span>' +
      '<span class="ig-info"><small>Seguinos en Instagram</small><strong>@mordelon_sangucheria</strong></span>' +
      '<span class="ig-arrow">' + ICON.arrow + '</span>');
    ig.href = 'https://www.instagram.com/mordelon_sangucheria/';
    ig.target = '_blank';
    ig.rel = 'noopener';
    wrap.appendChild(ig);

    // 7.4 Footer
    var pie = el('footer', 'pie-mordelon reveal',
      '<div class="pie-marca">MORDELÓN</div>' +
      '<div class="pie-tag">Del fuego al pan · Smash &amp; sanguches</div>' +
      '<div class="pie-linea"></div>' +
      '<div class="pie-fine">Pedidos por la web · Retiro en el local</div>');
    wrap.appendChild(pie);

    menuScreen.appendChild(wrap);
    observeReveal([].slice.call(wrap.querySelectorAll('.reveal')));
  }

  /* ------------------------------------------------------- 8. ICONOS FIJOS */
  function decorateChrome() {
    var shareBtn = document.querySelector('.mordelon-header .mh-btn:not(#themeToggle)');
    if (shareBtn && !shareBtn.dataset.ico) {
      shareBtn.dataset.ico = '1';
      shareBtn.innerHTML = ICON.share;
    }
    var fab = document.getElementById('carritoFab');
    if (fab && !fab.dataset.ico) {
      fab.dataset.ico = '1';
      var cntEl = document.getElementById('fabCount');
      var totEl = document.getElementById('fabTotal');
      var cnt = cntEl ? cntEl.textContent : '0';
      var tot = totEl ? totEl.textContent : '$0';
      fab.innerHTML = ICON.cart +
        ' <span>Ver pedido</span> <span class="fab-badge" id="fabCount">' + cnt + '</span>' +
        ' <span id="fabTotal" style="font-size:0.9rem;opacity:.8;">' + tot + '</span>';
    }
    var sorteoTxt = document.querySelector('#btnSorteoToggle');
    if (sorteoTxt && !sorteoTxt.dataset.ico) {
      sorteoTxt.dataset.ico = '1';
      sorteoTxt.innerHTML = ICON.ticket + ' Ver sorteo activo';
    }
    var horaTit = document.querySelector('.horarios-titulo');
    if (horaTit && !horaTit.dataset.ico) {
      horaTit.dataset.ico = '1';
      horaTit.innerHTML = ICON.clock + ' Horarios';
    }
  }

  /* ------------------------------------------------------ 9. MICRO ANIMACION */
  function watchFab() {
    var count = document.getElementById('fabCount');
    var fab = document.getElementById('carritoFab');
    if (!count || !fab || count.dataset.watched) return;
    count.dataset.watched = '1';
    new MutationObserver(function () {
      fab.classList.remove('bump');
      void fab.offsetWidth;
      fab.classList.add('bump');
    }).observe(count, { childList: true, characterData: true, subtree: true });
  }

  /* --------------------------------------------------------------- 10. INIT */
  ready(function () {
    decorateChrome();
    buildSections();

    var menuScreen = document.getElementById('screen-menu');
    if (menuScreen) {
      var pending = false;
      new MutationObserver(function () {
        if (pending) return;
        pending = true;
        requestAnimationFrame(function () {
          pending = false;
          decorateMenu();
          watchFab();
        });
      }).observe(menuScreen, { childList: true, subtree: true });
    }

    decorateMenu();
    watchFab();

    // Red de seguridad: si algo no se reveló, mostrarlo igual
    setTimeout(function () {
      document.querySelectorAll('.reveal:not(.in)').forEach(function (n) {
        var r = n.getBoundingClientRect();
        if (r.top < window.innerHeight) n.classList.add('in');
      });
    }, 1200);

    // Red de seguridad: reconstruir chips/destacados si el menú se re-renderizó
    setTimeout(decorateMenu, 700);
    setTimeout(decorateMenu, 1800);
  });
})();
