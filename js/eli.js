/* ==========================================================================
   Namydlená Eli - behaviour layer for Shoptet (template Classic)
   Loaded by snippets/shoptet-head.html together with css/eli.css.

   Rules (see CLAUDE.md):
   - Plain ES2017, no dependencies, no build step. One IIFE, features as
     small functions registered in FEATURES. A feature that throws must
     never break the shop: every feature runs in its own try/catch.
   - Never touch prices, cart totals or order data. Read them from the DOM
     or from Shoptet's own events, only add presentation.
   - Texts shown to customers live in T (Czech, tykání, no em dashes).
   ========================================================================== */
(function () {
  'use strict';

  var T = {
    infoBar: 'Doprava ZDARMA při nákupu od 600\u00a0Kč', /* icon truck-electric comes from CSS */
    /* Christmas season, every year: the homepage gift block (giftsBlock) from 1. 11. to 22. 12.;
       the info bar line and the gift cards only while the year's last dispatch date is known and not past.
       EACH YEAR: add the year's last dispatch day (from Kuba) to xmasLast. A year that is missing shows no date
       anywhere (never last year's), the block then runs with cards + voucher and no date sentence. */
    xmasLast: { 2026: '12-16' },        /* 2026: from Kuba, 29. 11. 2026 */
    xmasFrom: '11-01', xmasTo: '12-22',  /* block window, inclusive (23. 12. a voucher would arrive after Christmas) */
    xmasBar: 'Na Vánoce odesíláme naposledy {d}',
    giftsKicker: 'Vánoce',
    giftsTitle: 'Dárky z mé dílny',
    giftsAll: 'Všechny dárky',
    giftsLead: 'Obdaruj své blízké kouskem kosmetiky z mé dílny, čerstvě vyrobené a voňavé. Poslední balíčky odesílám {d}, ať dorazí pod stromeček včas.',
    giftsLeadNoDate: 'Obdaruj své blízké kouskem kosmetiky z mé dílny, čerstvě vyrobené a voňavé.',
    voucherTitle: 'Nevíš, co vybrat?',
    voucherText: 'Dárkový poukaz od 500\u00a0Kč ti pošlu e-mailem do jednoho pracovního dne.',
    /* after the last dispatch day: only the voucher */
    lateTitle: 'Balíček už nestihnu poslat. Poukaz ano.',
    lateText: 'Přijde ti e-mailem do jednoho pracovního dne, vytiskneš ho a dáš pod stromeček.',
    voucherCta: 'Dárkový poukaz',
    giftsUrl: '/darky/', voucherUrl: '/darkovy-poukaz/', giftsMax: 4,
    igTitle: 'Namydlená Eli na Instagramu',
    igFollow: 'Sledovat @namydlenaeli',
    account: 'Můj účet',
    indexLabel: 'Obsah stránky',
    indexRating: 'Hodnocení',
    indexDiscussion: 'Diskuze',
    /* short index labels for the fixed H2 skeleton of product descriptions (start of the H2 text, lowercase) */
    indexShort: [['dva tahy', 'Použití'], ['jak voní', 'Vůně'], ['co je uvnitř', 'Složení'], ['časté otázky', 'FAQ']],
    buyNote: 'Doprava zdarma při nákupu od 600\u00a0Kč', /* Shoptet: free shipping from 600 CZK (>= 600), checked 28. 11. 2026 */
    /* how long a product lasts, next to the unit price; matched on the product name (from Kuba, 17. 11. 2026) */
    lasts: [['deodorant', 'vydrží zhruba 2 měsíce'], ['peeling', 'vydrží 2-3 měsíce'],
      ['balzám', 'vydrží až rok'], ['šampuk', 'vydrží 2-3 měsíce podle délky vlasů'], ['maska', 'vydrží 2-3 měsíce']],
    lastsSkip: /balíček|sada|dárk|set/i,
    /* the three homepage pillars, short form for the buy column: [icon, text] */
    usp: [['leaf', 'Vlastní receptury'], ['ridge', 'Ručně v Beskydech'], ['hands', 'Nejsem firma, jsem Eli']],
    brandName: 'NAMYDLENÁ ELI',
    /* product page */
    deoSwitch: 'Vyber si atmosféru',
    insideOpen: 'Celé složení a proč tam je',
    faqTitle: 'Časté otázky',
    moreTitle: 'Doplň si',
    sign: 'Eli',
    stickyCta: 'Do košíku',
    brandTag: 'autorská kosmetika z Beskyd',
    blogMore: 'Číst dál',
    blogMin: 2, /* Zápisník on the homepage only with at least this many real articles */
    /* homepage shop ratings (homepageRatings) */
    ratingsUrl: '/hodnoceni-obchodu/',
    ratingsShow: 3,
    ratingsCount: 'hodnocení obchodu',
    /* checkout step 3: opt-out of newsletters (newsOptOut). Customers get news under the customer exception
       (§ 7/3 z. 480/2004); this is the refusal offered when the e-mail is collected. Ticked = the e-mail goes to the
       SmartEmailing web form 12 -> list 33 "Nechce novinky (pokladna)" -> automation unsubscribes it from lists 8 + 3 after 1 h. */
    noNews: 'Nechci od Eli e-maily s novinkami z dílny',
    noNewsNote: 'Posílám je jen občas a odhlásit se dá jedním klikem.',
    noNewsForm: 'https://app.smartemailing.cz/public/web-forms-v2/display-form/673365-k697iegvtlrv2j0sfrskk5inunao5ql1lhdb0a6tdnmf6l2yz92v0pkb3di11a80rtz88wzwjess5gt3h9pfyaez7qpy1bgl7mnu',
    /* checkout step 1: shipping with a pickup point (pickupGuard) */
    pickupChoose: 'Vybrat výdejní místo',
    /* links from the top bar that join the main menu (the rest stays in the footer) */
    menuExtra: [
      { href: '/muj-pribeh/', label: 'Můj příběh' },
      { href: '/prodejni-mista/', label: 'Prodejní místa' }
    ]
  };

  /* The four deodorants share one page module; colour = stripe on the label (Web Plan section 6). */
  var DEO = [
    { href: '/cervnova-louka-prirodni-deodorant/', name: 'Červnová louka', tone: 'rose' },
    { href: '/letni-podvecer-prirodni-deodorant/', name: 'Letní podvečer', tone: 'softrose' },
    { href: '/pred-bourkou-prirodni-deodorant/', name: 'Před bouřkou', tone: 'sage' },
    { href: '/bezvetri-prirodni-deodorant/', name: 'Bezvětří', tone: 'olive' }
  ];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var el = function (tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  /* ---- Instagram: Shoptet's footer widget becomes a full-width strip above the footer ---- */
  function instagramStrip() {
    var widget = $('.instagram-widget');
    var footer = $('#footer');
    if (!widget || !footer || $('.eli-ig')) return;
    var links = $$('a', widget).filter(function (a) { return a.querySelector('img'); });
    if (links.length < 3) return;

    var follow = $('.instagram-follow-btn a', widget);
    var profile = follow ? follow.href : 'https://www.instagram.com/namydlenaeli/';

    var strip = el('section', 'eli-ig');
    strip.setAttribute('aria-label', 'Instagram');
    var head = el('div', 'eli-ig__head');
    head.appendChild(el('h2', 'eli-ig__title', T.igTitle));
    var more = el('a', 'eli-link', T.igFollow);
    more.href = profile; more.target = '_blank'; more.rel = 'noopener';
    head.appendChild(more);
    var feed = el('div', 'eli-ig__feed');
    links.slice(0, 8).forEach(function (a) {
      var c = a.cloneNode(true);
      c.removeAttribute('class');
      c.target = '_blank'; c.rel = 'noopener';
      var img = c.querySelector('img');
      if (img) {
        if (img.dataset && img.dataset.src) img.src = img.dataset.src; /* lazy images from the footer */
        img.loading = 'lazy';
        if (!img.alt) img.alt = 'Příspěvek na Instagramu Namydlené Eli';
      }
      feed.appendChild(c);
    });
    strip.appendChild(head);
    strip.appendChild(feed);
    footer.parentNode.insertBefore(strip, footer);

    var col = widget.closest('.custom-footer__instagram') || widget;
    col.classList.add('eli-ig-moved');
  }

  /* ---- Homepage: Shoptet's own product block moves into the "Eliin výběr" slot ---- */
  function homepagePicks() {
    var slot = $('[data-eli-slot="picks"]');
    if (!slot) return;
    var section = slot.closest('[data-eli-section="picks"]');
    var blocks = $$('.in-index .products-block, .in-index .homepage-products-1, .in-index .products');
    var block = blocks.filter(function (b) { return slot.contains(b); })[0] ||
      blocks.filter(function (b) { return !b.closest('[data-eli-slot]'); })[0];
    if (!block || slot.contains(block)) {
      if (section && !slot.children.length) section.style.display = 'none';
      return;
    }
    /* take the heading Shoptet prints above the block with it, hidden: ours replaces it */
    var prev = block.previousElementSibling;
    if (prev && /^H[1-6]$/.test(prev.tagName)) prev.style.display = 'none';
    slot.textContent = ''; /* Shoptet's editor pads the empty slot with &nbsp; */
    slot.appendChild(block);
  }

  /* ---- Product names "Jméno - typ": the type becomes a quiet second line ---- */
  function splitNames() {
    $$('.p-detail-inner-header h1, .products-block .name').forEach(function (n) {
      if (n.dataset.eliSplit) return;
      var target = n.querySelector('span[data-micro="name"], span') || n;
      var text = target.textContent.trim();
      var i = text.indexOf(' - ');
      if (i < 1) return;
      n.dataset.eliSplit = '1';
      target.textContent = '';
      target.appendChild(el('span', 'eli-name', text.slice(0, i)));
      target.appendChild(el('span', 'eli-type', text.slice(i + 3)));
    });
  }

  /* ---- Preview switch for the hero badge on mobile: ?eli-badge=bez / ?eli-badge=s (remembered) ---- */
  function badgePreview() {
    var m = location.search.match(/[?&]eli-badge=(bez|s)\b/);
    try {
      if (m) localStorage.setItem('eli-badge', m[1]);
      var v = localStorage.getItem('eli-badge');
      document.documentElement.classList.toggle('eli-badge-mobil-bez', v === 'bez');
    } catch (e) {}
  }

  /* ---- One menu: "Můj příběh" and "Prodejní místa" join the category menu,
          the top bar is hidden on desktop in css (its legal links are in the footer) ---- */
  function oneMenu() {
    var ul = $('#navigation .menu-level-1');
    if (!ul || ul.querySelector('.eli-menu-extra')) return;
    T.menuExtra.forEach(function (m) {
      if (ul.querySelector('a[href$="' + m.href + '"]')) return;
      var li = el('li', 'eli-menu-extra');
      var a = el('a');
      a.href = m.href;
      a.appendChild(el('b', null, m.label));
      li.appendChild(a);
      ul.appendChild(li);
    });
    /* Shoptet folds items that do not fit into the "..." helper on resize */
    window.dispatchEvent(new Event('resize'));
  }

  /* ---- Account: the "Přihlášení" button from the top bar moves next to the cart as an icon ---- */
  function accountIcon() {
    var box = $('#header .navigation-buttons');
    var btn = $('.top-navigation-tools .top-nav-button-login, .top-navigation-tools a.top-nav-button[href*="klient"]');
    if (!box || !btn || box.contains(btn)) return;
    btn.classList.add('eli-account');
    btn.setAttribute('aria-label', (btn.textContent || '').trim() || T.account);
    box.insertBefore(btn, box.firstChild);
  }

  /* ---- Zápisník on the homepage: newest articles of the blog section in data-eli-blog ---- */
  function homepageBlog() {
    var slot = $('[data-eli-slot="blog"]');
    if (!slot || slot.dataset.eliDone) return;
    slot.dataset.eliDone = '1';
    var section = slot.closest('[data-eli-section="blog"]');
    var url = slot.getAttribute('data-eli-blog');
    if (!url || !window.fetch) return;
    fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var items = Array.prototype.slice.call(doc.querySelectorAll('.news-wrapper .news-item')).slice(0, 3);
      if (items.length < T.blogMin) return;
      slot.textContent = ''; /* Shoptet's editor pads the empty slot with &nbsp; */
      items.forEach(function (it) {
        var link = it.querySelector('a.title') || it.querySelector('a[href]');
        if (!link) return;
        var post = el('article', 'eli-post');
        var img = it.querySelector('img');
        if (img) {
          var media = el('a', 'eli-post__media');
          media.href = link.getAttribute('href');
          media.tabIndex = -1;
          media.setAttribute('aria-hidden', 'true');
          var pic = el('img');
          pic.src = img.getAttribute('data-src') || img.getAttribute('src');
          pic.alt = ''; pic.loading = 'lazy';
          media.appendChild(pic);
          post.appendChild(media);
        }
        var time = it.querySelector('time');
        if (time) post.appendChild(el('p', 'eli-kicker eli-kicker--muted', time.textContent.trim()));
        var h = el('h3', 'eli-h3 eli-post__title');
        var a = el('a');
        a.href = link.getAttribute('href');
        a.textContent = link.textContent.trim();
        h.appendChild(a);
        post.appendChild(h);
        var desc = it.querySelector('.description');
        if (desc && desc.textContent.trim()) post.appendChild(el('p', 'eli-post__text', '')).textContent = desc.textContent.trim();
        var more = el('a', 'eli-link', T.blogMore);
        more.href = link.getAttribute('href');
        post.appendChild(more);
        slot.appendChild(post);
      });
      if (section && slot.children.length) section.hidden = false;
    }).catch(function (e) { if (window.console) console.warn('[eli] homepageBlog: ' + e.message); });
  }

  /* ---- Homepage shop ratings: newest reviews, average and count from /hodnoceni-obchodu/.
     The static HTML block stays as the fallback when the fetch fails. Texts unchanged, names "Jméno P." ---- */
  function homepageRatings() {
    var sec = $('.eli-sec--ratings');
    if (!sec || sec.dataset.eliDone || !window.fetch) return;
    sec.dataset.eliDone = '1';
    var head = $('.eli-rating', sec), list = $('.eli-reviews', sec);
    if (!list) return;
    var starsSpan = function (n, full) {
      var s = el('span', 'eli-stars');
      s.setAttribute('role', 'img');
      s.setAttribute('aria-label', String(n).replace('.', ',') + ' z 5 hvězdiček');
      if (n < 5) s.style.width = (n / 5 * full) + 'px';
      return s;
    };
    fetch(T.ratingsUrl, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
      if (!html) return;
      var doc = new DOMParser().parseFromString(html, 'text/html');
      /* customer ratings only: Eli's replies sit inside the rating as .admin-response > .vote-wrap
         (data-testid gridRatingReaction) and must never show as a review of their own (fixed 29. 11. 2026) */
      var votes = Array.prototype.slice.call(doc.querySelectorAll('.ratingsList .vote-wrap')).filter(function (v) {
        return !v.closest('.admin-response') && v.getAttribute('data-testid') !== 'gridRatingReaction';
      }).map(function (v) {
        var text = $('[data-testid="textRating"]', v) || $(':scope > .vote-content', v), name = $('[data-testid="textRatingAuthor"]', v);
        var date = ($('.vote-header', v) || v).textContent.match(/(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/);
        if (!text || !text.textContent.trim()) return null;
        var parts = name ? name.textContent.trim().split(/\s+/) : [];
        return {
          text: text.textContent.trim(),
          name: parts.length > 1 ? parts[0] + ' ' + parts[parts.length - 1].charAt(0) + '.' : (parts[0] || ''),
          date: date ? date[1] + '. ' + date[2] + '. ' + date[3] : '',
          stars: $$('.star-on', v).length || 5
        };
      }).filter(Boolean).slice(0, T.ratingsShow);
      if (!votes.length) return;
      list.textContent = '';
      votes.forEach(function (v) {
        var f = el('figure', 'eli-review');
        f.appendChild(starsSpan(v.stars, 98));
        f.appendChild(el('blockquote')).textContent = v.text;
        f.appendChild(el('figcaption')).textContent = [v.name, v.date].filter(Boolean).join('\u00a0 · \u00a0');
        list.appendChild(f);
      });
      var avg = $('.rate-average', doc), count = $('.stars-label', doc);
      if (head && avg && count) {
        var a = avg.textContent.trim(), n = parseInt(count.textContent, 10);
        if (!n) return;
        head.textContent = '';
        head.appendChild(starsSpan(parseFloat(a.replace(',', '.')) || 5, 120));
        head.appendChild(document.createTextNode(' ' + a + ' z 5 \u00a0·\u00a0 ' + n + ' ' + T.ratingsCount));
      }
    }).catch(function (e) { if (window.console) console.warn('[eli] homepageRatings: ' + e.message); });
  }

  /* ---- Info bar "Doprava & dárek ZDARMA": always the very first thing on the page, above the header.
     Desktop: Classic's header is static, the bar simply sits on top.
     Phones: Classic's header is fixed (.top-navigation-bar at top 0, #header at top 50 px). The bar stays in the flow
     at the top and the fixed header rides below it: --eli-bar-off = bar height minus scroll, never below 0,
     so after scrolling the header ends up at the top as before. (The old footer script tried the same, but read
     Classic's body class "top-menu-trigger-visible" as an open menu and hid the bar; it was removed 28. 11. 2026.) ---- */
  var barBound = false;
  function infoBar() {
    var bar = document.getElementById('nm-topbar');
    if (!bar) {
      bar = el('div');
      bar.id = 'nm-topbar';
      bar.setAttribute('role', 'note');
      bar.setAttribute('aria-label', 'Informace');
      bar.appendChild(el('div', 'nm-topbar__inner'));
    }
    var inner = $('.nm-topbar__inner', bar);
    var x = xmas();
    var lines = [['ship', T.infoBar]];
    if (x.deadline && !x.late && x.md >= T.xmasFrom) lines.unshift(['xmas', T.xmasBar.replace('{d}', x.deadlineText)]);
    var key = lines.map(function (l) { return l[1]; }).join('|');
    if (inner && inner.dataset.eliBar !== key) {
      inner.textContent = '';
      lines.forEach(function (l) { inner.appendChild(el('span', 'nm-topbar__item nm-topbar__item--' + l[0], l[1])); });
      inner.dataset.eliBar = key;
    }
    if (document.body.firstElementChild !== bar) document.body.insertBefore(bar, document.body.firstChild);
    bar.style.removeProperty('margin-top');
    var root = document.documentElement, ticking = false;
    var update = function () {
      ticking = false;
      var h = bar.offsetHeight; /* 0 where CSS hides the bar (cart, checkout) */
      root.style.setProperty('--eli-bar-off', Math.max(0, h - window.pageYOffset) + 'px');
    };
    update();
    if (barBound) return;
    barBound = true;
    var ask = function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } };
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask, { passive: true });
    window.addEventListener('load', ask);
    /* the bar wraps to two lines once Poppins loads; follow its real height */
    if ('ResizeObserver' in window) new ResizeObserver(ask).observe(bar);
  }

  /* ---- Unit price "113 Kč / 1 ks" says nothing for sets and gift boxes: hide unit prices per 1 piece/box ---- */
  function unitPriceTidy() {
    $$('.price-measure').forEach(function (m) {
      if (m.dataset.eliUnit) return;
      m.dataset.eliUnit = '1';
      if (/\/\s*1\s*(ks|kus|bal)/i.test(m.textContent)) m.style.display = 'none';
    });
  }

  /* ---- Stock state for the coloured dot: in (skladem) / order / out (nedostupné) ---- */
  function stockState() {
    $$('.availability > span:first-child, .availability-value .availability-label').forEach(function (s) {
      if (s.dataset.eliStock) return;
      var t = s.textContent.trim();
      s.dataset.eliStock = /^skladem\b/i.test(t) ? 'in'
        : /nedostupn|vyprodán|není skladem|nelze/i.test(t) ? 'out'
        : 'order'; /* na objednávku, předobjednávka, do x dnů ... */
    });
  }

  /* ---- Footer: wordmark under the search, like in the header ---- */
  function footerBrand() {
    var col = $('#footer .custom-footer__search');
    if (!col || col.querySelector('.eli-footer-brand')) return;
    var box = el('div', 'eli-footer-brand');
    box.appendChild(el('b')).textContent = T.brandName;
    box.appendChild(el('span')).textContent = T.brandTag;
    col.insertBefore(box, col.firstChild); /* above the "Vyhledávání" heading */
  }

  /* ---- Product page: the "Podrobný popis" (fixed H2/H3 skeleton in Shoptet) becomes modules.
          The text is never changed, only grouped and styled. ---- */
  var slug = function (s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  };
  var MOD = { 'co-umi': 'cards', 'dva-tahy-vic-ne': 'callout', 'jak-voni': 'scent', 'bez-vune': 'scent',
    'proc-bez-sody': 'text', 'co-je-uvnitr-a-proc': 'inside', 'caste-otazky': 'faq', 'z-dilny': 'workshop' };
  /* Card icons: Lucide (img/icons/lucide), picked by keywords in the card heading.
     Add a rule here for new products; first match wins, fallback = sparkles. */
  var CARD_ICONS = [
    [/svěž|zápach|čerstv/i, 'wind'],
    [/nepál|citliv|šetrn|jemn/i, 'feather'],
    [/peč|hydrat|vyživ|zvláč|mazl/i, 'droplet'],
    [/vůn|voní|aroma/i, 'flower-2'],
    [/vydrž|dlouh|celý den/i, 'clock'],
    [/přírod|rostlin|bylin/i, 'leaf'],
    [/ruč|láska|s láskou/i, 'hand-heart'],
    [/slun|léto|světl/i, 'sun'],
    [/radost|rituál|potěš/i, 'heart']
  ];
  var cardIcon = function (title) {
    for (var i = 0; i < CARD_ICONS.length; i++) if (CARD_ICONS[i][0].test(title)) return CARD_ICONS[i][1];
    return 'sparkles';
  };

  function productModules() {
    var box = $('.p-detail #description .basic-description');
    if (!box || box.dataset.eliDone || !box.querySelector('h2')) return;
    box.dataset.eliDone = '1';
    document.documentElement.classList.add('eli-pd');
    /* Shoptet's own "Detailní popis produktu" heading before the first H2 */
    var first = box.firstElementChild;
    if (first && first.tagName === 'H3' && /detailn/i.test(first.textContent)) first.remove();

    var wrap = el('div', 'eli-pd__modules');
    var nodes = Array.prototype.slice.call(box.childNodes);
    var sec = null;
    nodes.forEach(function (n) {
      if (n.nodeType === 1 && n.tagName === 'H2') {
        var key = slug(n.textContent);
        sec = el('section', 'eli-pm eli-pm--' + (MOD[key] || 'text'));
        sec.dataset.key = key;
        n.classList.add('eli-pm__title');
        sec.appendChild(n);
        wrap.appendChild(sec);
      } else if (sec) sec.appendChild(n);
      else if (n.nodeType === 1) wrap.appendChild(n);
    });
    box.appendChild(wrap);

    $$('.eli-pm', wrap).forEach(function (s) {
      var type = s.className.replace(/.*eli-pm--(\w+).*/, '$1');
      var title = s.querySelector('.eli-pm__title');
      var body = el('div', 'eli-pm__body');
      while (title.nextSibling) body.appendChild(title.nextSibling);
      s.appendChild(body);

      if (type === 'cards' || type === 'faq') {
        /* H3 + following paragraphs = one card / one question */
        var list = el('div', type === 'cards' ? 'eli-pm__cards' : 'eli-pm__faq');
        var item = null;
        Array.prototype.slice.call(body.childNodes).forEach(function (n) {
          if (n.nodeType === 1 && n.tagName === 'H3') {
            if (type === 'cards') {
              item = el('div', 'eli-pm__card');
              item.appendChild(el('span', 'eli-ico eli-ico--lucide eli-ico--' + cardIcon(n.textContent)));
              item.lastChild.setAttribute('aria-hidden', 'true');
              item.appendChild(n);
            } else {
              item = el('details', 'eli-pm__q');
              var sum = el('summary');
              sum.textContent = n.textContent.trim();
              item.appendChild(sum);
              n.remove();
            }
            list.appendChild(item);
          } else if (item && (n.nodeType === 1 || n.textContent.trim())) item.appendChild(n);
        });
        body.appendChild(list);
      }
      if (type === 'callout') s.insertBefore(el('span', 'eli-pm__big', '2'), title).setAttribute('aria-hidden', 'true');
      if (type === 'scent') {
        var ul = body.querySelector('ul');
        if (ul) ul.classList.add('eli-pm__notes');
        var mood = ul && ul.nextElementSibling;
        if (mood && mood.tagName === 'P') mood.classList.add('eli-pm__mood');
      }
      if (type === 'inside') {
        s.id = 'co-je-uvnitr';
        var det = el('details', 'eli-pm__more');
        var sm = el('summary');
        sm.textContent = T.insideOpen;
        det.appendChild(sm);
        while (body.firstChild) det.appendChild(body.firstChild);
        $$('p', det).forEach(function (p) { if (/^ingredients:/i.test(p.textContent.trim())) p.classList.add('eli-pm__inci'); });
        body.appendChild(det);
        if (location.hash === '#co-je-uvnitr') det.open = true;
      }
      if (type === 'workshop') body.appendChild(el('p', 'eli-sign', T.sign));
    });
    if (location.hash === '#co-je-uvnitr') { var t = $('#co-je-uvnitr'); if (t) t.scrollIntoView(); }
  }

  /* ---- Product page frame: badges, deodorant switcher, quiet tabs, "Doplň si", stars only with ratings ---- */
  function productFrame() {
    var pd = $('.p-detail');
    if (!pd || pd.dataset.eliFrame) return;
    pd.dataset.eliFrame = '1';
    var path = location.pathname;
    var deo = DEO.filter(function (d) { return d.href === path; })[0];

    var header = $('.p-detail-inner-header');
    /* name, badges, flags and stars sit next to the photo (top of the info column), not above it.
       Stars stay always, also "Neohodnoceno": transparency for every product. */
    var infoCol = $('.p-info-wrapper');
    var flags = $('.p-detail .p-detail-info');
    if (infoCol && header && !infoCol.contains(header)) {
      infoCol.insertBefore(header, infoCol.firstChild);
      if (flags) infoCol.insertBefore(flags, header.nextSibling);
    }
    /* short description right under the name and flags (before price), for every product */
    var shortDesc = infoCol && $('.p-short-description', infoCol);
    var anchor = flags && infoCol.contains(flags) ? flags : header;
    if (shortDesc && anchor && anchor.parentNode === infoCol && anchor.nextSibling !== shortDesc) {
      infoCol.insertBefore(shortDesc, anchor.nextSibling);
    }
    /* "Detailní informace" link right under the short description */
    var more = infoCol && $$('.p-info-wrapper > p', document).filter(function (p) { return p.querySelector('a.chevron-after'); })[0];
    if (more && shortDesc && shortDesc.nextSibling !== more) infoCol.insertBefore(more, shortDesc.nextSibling);

    /* thumbnails: Shoptet pads portrait photos into 100x100 squares with white bars;
       use the full photo (link target) and crop it to 3:4 in CSS instead */
    $$('.p-thumbnails a.p-thumbnail').forEach(function (a) {
      var img = a.querySelector('img'), big = a.getAttribute('href');
      if (!img || !big || img.dataset.eliBig) return;
      img.dataset.eliBig = '1';
      img.removeAttribute('srcset');
      img.setAttribute('data-src', big);
      img.src = big;
    });
    if (deo) {
      var info = $('.p-info-wrapper');
      var cart = info && info.querySelector('.add-to-cart');
      if (cart && !$('.eli-switch')) {
        var sw = el('nav', 'eli-switch');
        sw.setAttribute('aria-label', T.deoSwitch);
        sw.appendChild(el('p', 'eli-switch__label', T.deoSwitch));
        var row = el('ul', 'eli-switch__list');
        DEO.forEach(function (d) {
          var li = el('li');
          var a = el('a', 'eli-switch__item eli-switch__item--' + d.tone);
          a.href = d.href;
          a.appendChild(el('span', 'eli-switch__dot'));
          a.appendChild(el('span', 'eli-switch__name', d.name));
          if (d === deo) { a.setAttribute('aria-current', 'page'); a.classList.add('is-current'); }
          li.appendChild(a);
          row.appendChild(li);
        });
        sw.appendChild(row);
        info.insertBefore(sw, cart); /* the other scents sit right above Add to cart */
      }
    }

    /* tabs: description always open; similar products become "Doplň si" below; ratings always shown under the description (CSS) */
    var tabs = $('.p-detail-tabs-wrapper');
    if (tabs) {
      tabs.classList.add('eli-tabs-off');
      var alt = $('#productsAlternative .products-block');
      if (alt && !$('.eli-more')) {
        var more = el('section', 'eli-more');
        var head = el('div', 'eli-head');
        head.appendChild(el('h2', 'eli-h2', T.moreTitle));
        more.appendChild(head);
        more.appendChild(alt);
        tabs.parentNode.insertBefore(more, tabs.nextSibling);
      }
    }
  }

  /* ---- Sticky "Do košíku" bar once the real button scrolls out of view (presses the real button) ---- */
  function stickyCart() {
    var btn = $('.p-detail .add-to-cart-button');
    if (!btn || $('.eli-sticky') || !('IntersectionObserver' in window)) return;
    var bar = el('div', 'eli-sticky');
    var mobile = window.matchMedia('(max-width:1099px)');
    bar.setAttribute('aria-hidden', 'true');
    var name = $('.p-detail-inner-header .eli-name') || $('.p-detail-inner-header h1');
    var price = $('.p-detail .price-final-holder');
    var txt = el('div', 'eli-sticky__text');
    txt.appendChild(el('span', 'eli-sticky__name')).textContent = name ? name.textContent.trim() : '';
    if (price) txt.appendChild(el('span', 'eli-sticky__price')).textContent = price.textContent.trim();
    bar.appendChild(txt);
    var go = el('button', 'eli-btn eli-sticky__btn', T.stickyCta);
    go.type = 'button';
    go.tabIndex = -1;
    go.addEventListener('click', function () { btn.click(); });
    bar.appendChild(go);
    document.body.appendChild(bar);
    /* first state right away (the observer can report late when the tab is in the background) */
    var r0 = btn.getBoundingClientRect();
    if (mobile.matches && (r0.top > window.innerHeight || r0.bottom < 0)) bar.classList.add('is-on');
    new IntersectionObserver(function (e) {
      /* phone + tablet: the bar shows whenever the real button is out of view (also before it, so the price
         is visible on the first screen); desktop (1100+): price and button are in the first screen, bar only after it */
      var out = !e[0].isIntersecting;
      bar.classList.toggle('is-on', out && (mobile.matches || e[0].boundingClientRect.top < 0));
    }).observe(btn);
  }



  /* Buy column order (ecommerce practice): name, flags + stars, price, short description + details link,
     other scents, availability, quantity + Add to cart, one reassurance line. Idempotent: only moves nodes. */
  function buyOrder() {
    var col = $('.p-info-wrapper');
    if (!col || !$('.p-detail-inner-header', col)) return;
    var after = function (node, ref) { if (node && ref && ref.parentNode === col && ref.nextSibling !== node) col.insertBefore(node, ref.nextSibling); };
    var before = function (node, ref) { if (node && ref && ref.parentNode === col && node.nextSibling !== ref) col.insertBefore(node, ref); };
    var head = $('.p-detail-info', col) || $('.p-detail-inner-header', col);
    var price = $('.p-final-price-wrapper', col);
    var desc = $('.p-short-description', col);
    var more = $$('.p-info-wrapper > p').filter(function (p) { return p.querySelector('a.chevron-after'); })[0];
    var stock = $('.availability-value', col);
    var cart = $('.add-to-cart', col);
    var h1 = $('.p-detail-inner-header h1');
    var pname = h1 ? h1.textContent.toLowerCase() : '';
    var lastsTxt = '';
    if (!T.lastsSkip.test(pname)) T.lasts.forEach(function (m) { if (!lastsTxt && pname.indexOf(m[0]) > -1) lastsTxt = m[1]; });
    /* why buy first, then the choice, then price right at the button */
    after(desc, head);
    after(more, desc);
    before(price, cart);
    if (price && lastsTxt && !$('.eli-lasts', price)) {
      var measure = $('.price-measure', price);
      var lasts = el('span', 'eli-lasts', lastsTxt);
      if (measure) measure.parentNode.insertBefore(lasts, measure.nextSibling); else price.appendChild(lasts);
    }
    if (!cart) return;
    var note = $('.eli-buy-note', col);
    if (!note) {
      note = el('p', 'eli-buy-note');
      note.appendChild(el('span', 'eli-ico eli-ico--truck'));
      note.appendChild(document.createTextNode(T.buyNote));
    }
    after(note, cart);
    after(stock, note);
    var usp = $('.eli-usp', col);
    if (!usp) {
      usp = el('ul', 'eli-usp');
      T.usp.forEach(function (u) {
        var li = el('li', 'eli-usp__item');
        li.appendChild(el('span', 'eli-ico eli-ico--' + u[0]));
        li.appendChild(el('span', 'eli-usp__text', u[1]));
        usp.appendChild(li);
      });
    }
    after(usp, stock || note);
  }

  /* Product page index ("rejstřík"): links to the description chapters, ratings and discussion */
  function sectionIndex() {
    var wrap = $('.p-detail-tabs-wrapper.eli-tabs-off');
    if (!wrap || $('.eli-index')) return;
    var items = [];
    $$('#description h2').forEach(function (h, i) {
      var txt = h.textContent.trim(), low = txt.toLowerCase(), label = txt;
      T.indexShort.forEach(function (m) { if (low.indexOf(m[0]) === 0) label = m[1]; });
      if (!h.id) h.id = 'eli-k' + (i + 1);
      items.push([h, label]);
    });
    if (items.length < 2) return; /* old-style descriptions without H2 chapters: no index */
    var rating = $('#ratingTab'), disc = $('#productDiscussion');
    if (rating) items.push([rating, T.indexRating]);
    if (disc) items.push([disc, T.indexDiscussion]);
    if (items.length < 2) return;
    var nav = el('nav', 'eli-index');
    nav.setAttribute('aria-label', T.indexLabel);
    var ul = el('ul', 'eli-index__list');
    var links = items.map(function (it) {
      var li = el('li'), a = el('a', 'eli-index__link', it[1]);
      a.href = '#' + it[0].id;
      a.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        it[0].scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (history.replaceState) history.replaceState(null, '', '#' + it[0].id);
      });
      li.appendChild(a); ul.appendChild(li);
      return a;
    });
    nav.appendChild(ul);
    wrap.insertBefore(nav, wrap.firstChild);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var i = items.map(function (it) { return it[0]; }).indexOf(e.target);
          links.forEach(function (a, j) { a.classList.toggle('is-active', j === i); });
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      items.forEach(function (it) { io.observe(it[0]); });
    }
  }

  /* Atlas surovin: the four panels become tabs. The URL hash picks the panel and the place in it:
     #vyrobky = tab, #deodorant = chapter (Výrobky), #jojobovy-olej = index entry (Suroviny).
     Links on the page and QR codes on labels use the same hashes, so back/forward works too. */
  function atlasTabs() {
    var atlas = $('.eli-atlas');
    if (!atlas || atlas.dataset.eliTabs) return;
    var nav = $('.eli-atlas__tabs', atlas);
    var panels = $$('.eli-atlas__panel', atlas);
    var tabs = $$('.eli-atlas__tab', atlas);
    if (!nav || !panels.length) return;
    atlas.dataset.eliTabs = '1';
    atlas.classList.add('eli-atlas--tabs');
    nav.setAttribute('role', 'tablist');
    tabs.forEach(function (a) {
      a.setAttribute('role', 'tab');
      a.setAttribute('aria-controls', a.getAttribute('href').slice(1));
    });
    panels.forEach(function (p) { p.setAttribute('role', 'tabpanel'); });
    var show = function (scroll) {
      var id = decodeURIComponent((location.hash || '').slice(1));
      var t = id ? document.getElementById(id) : null;
      if (t && !atlas.contains(t)) t = null;
      var panel = t ? (t.classList.contains('eli-atlas__panel') ? t : t.closest('.eli-atlas__panel')) : null;
      if (!panel) panel = panels[0];
      panels.forEach(function (p) { p.classList.toggle('is-active', p === panel); });
      tabs.forEach(function (a) { a.setAttribute('aria-selected', a.getAttribute('href') === '#' + panel.id ? 'true' : 'false'); });
      /* chapters fold: open every <details> around the target (and the target itself) */
      for (var d = t; d && d !== atlas; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true;
      if (scroll) ((t && t !== panel) ? t : nav).scrollIntoView({ block: 'start' });
    };
    window.addEventListener('hashchange', function () { show(true); });
    show(!!location.hash);
  }

  /* Checkout step 1 (/objednavka/krok-1/): a shipping method that needs a pickup point (GLS box,
     Zásilkovna, ...) can be preselected without a point. Shoptet then answers "Pokračovat" with a red
     error bar. Instead: the missing choice is shown as a button, and "Pokračovat" opens Shoptet's own
     picker (the same link a customer would click). Reads the form only, never changes shipping or prices.
     Checked 29. 11. 2026 on krok-1, Classic, GLS box preselected (shippingMethodBranch[id] empty). */
  function pickupGuard() {
    var form = $('#order-form');
    if (!form || !$('.new-widget-choose', form)) return;
    var missing = function () {
      var r = $('input[name="shippingId"]:checked', form);
      var wrap = r && r.closest('.radio-wrapper');
      var branch = wrap && $('input[name^="shippingMethodBranch"]', wrap);
      var link = wrap && $('.new-widget-choose a', wrap);
      return (branch && link && !branch.value) ? link : null;
    };
    var mark = function () {
      var link = missing();
      $$('.radio-wrapper', form).forEach(function (w) { w.classList.toggle('eli-pickup-missing', !!link && w.contains(link)); });
      if (link && /zvolte/i.test(link.textContent)) link.textContent = T.pickupChoose;
    };
    mark();
    if (document.documentElement.dataset.eliPickup) return;
    document.documentElement.dataset.eliPickup = '1';
    var guard = function (e) {
      var isNext = e.type === 'submit' ? e.target.id === 'order-form' : !!(e.target.closest && e.target.closest('#orderFormButton'));
      if (!isNext) return;
      var link = missing();
      if (!link) return;
      e.preventDefault(); e.stopImmediatePropagation();
      link.click();
    };
    document.addEventListener('click', guard, true);
    document.addEventListener('submit', guard, true);
    document.addEventListener('change', function (e) { if (e.target.name === 'shippingId') setTimeout(mark, 0); }, true);
    document.addEventListener('close', function () { setTimeout(mark, 300); }, true); /* picker <dialog> closed */
  }

  /* ---- Christmas season (T.xmas*): one place for the dates, local time of the visitor's browser ---- */
  function xmas() {
    var d = new Date(), md = ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var last = T.xmasLast[d.getFullYear()] || null;
    return {
      md: md,
      season: md >= T.xmasFrom && md <= T.xmasTo,
      deadline: last,
      deadlineText: last ? (+last.slice(3)) + '. ' + (+last.slice(0, 2)) + '.' : '',
      late: !!last && md > last
    };
  }

  /* Homepage gift block "Dárky z mé dílny" (Christmas season only, see xmas()). Built by the layer before
     "Kde začít", nothing to paste in the admin. Cards are Shoptet's own from the Dárky category (fetched),
     minus the voucher and anything not "Skladem", max T.giftsMax, flags hidden in CSS. After the last
     dispatch day only the voucher stays. Checked 29. 11. 2026, homepage, 390/768/1024/1440 px. */
  var giftsBusy = false;
  function giftsBlock() {
    var anchor = document.getElementById('kategorie');
    if (!anchor || document.getElementById('eli-gifts') || giftsBusy) return;
    var x = xmas();
    if (!x.season) return;
    var sec = el('section', 'eli-sec eli-gifts'); /* no rule: the pillars above already end with one (double line fixed 29. 11.) */
    sec.id = 'eli-gifts';
    var lead = '<p class="eli-gifts__lead">' + (x.deadline ? T.giftsLead.replace('{d}', x.deadlineText) : T.giftsLeadNoDate) + '</p>';
    var head = x.late ? '' :
      '<div class="eli-head"><div class="eli-head__main"><p class="eli-kicker">' + T.giftsKicker + '</p>' +
      '<h2 class="eli-h2">' + T.giftsTitle + '</h2></div><a class="eli-link" href="' + T.giftsUrl + '">' + T.giftsAll + '</a></div>' + lead;
    sec.innerHTML = '<div class="eli-wrap">' + head + (x.late ? '' : '<div data-eli-slot="gifts"></div>') +
      '<div class="eli-voucher' + (x.late ? ' eli-voucher--late' : '') + '"><div class="eli-voucher__text">' +
      (x.late ? '<p class="eli-kicker">' + T.giftsKicker + '</p>' : '') +
      '<p class="eli-voucher__title">' + (x.late ? T.lateTitle : T.voucherTitle) + '</p>' +
      '<p>' + (x.late ? T.lateText : T.voucherText) + '</p></div>' +
      '<a class="eli-btn" href="' + T.voucherUrl + '">' + T.voucherCta + '</a></div></div>';
    anchor.parentNode.insertBefore(sec, anchor);
    if (x.late || !window.fetch || !window.DOMParser) return;
    giftsBusy = true;
    fetch(T.giftsUrl, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var lists = doc.querySelectorAll('#content .products');
      var list = lists[lists.length - 1]; /* the category listing; the "Nejprodávanější" box comes first */
      if (!list) return;
      var cards = Array.prototype.slice.call(list.querySelectorAll('.product')).filter(function (c) {
        var a = c.querySelector('a[href]'), av = c.querySelector('.availability');
        var href = a ? a.getAttribute('href') : '';
        return href.indexOf(T.voucherUrl) === -1 && av && /^\s*skladem/i.test(av.textContent);
      }).slice(0, T.giftsMax);
      var slot = $('[data-eli-slot="gifts"]', sec);
      if (!cards.length) { if (slot) slot.remove(); return; }
      var grid = el('div', list.className);
      cards.forEach(function (c) {
        var card = document.importNode(c, true);
        /* the fetched page lazy-loads all but the first cards (placeholder src + data-src); load them here */
        $$('img[data-src]', card).forEach(function (i) {
          if (i.getAttribute('src') !== i.getAttribute('data-src')) i.setAttribute('src', i.getAttribute('data-src'));
          if (i.getAttribute('data-srcset')) i.setAttribute('srcset', i.getAttribute('data-srcset'));
          i.setAttribute('loading', 'lazy');
        });
        grid.appendChild(card);
      });
      slot.appendChild(grid);
      splitNames(); stockState(); unitPriceTidy();
    }).catch(function (e) { if (window.console) console.warn('[eli] giftsBlock: ' + e.message); })
      .then(function () { giftsBusy = false; });
  }

  /* Checkout step 3 (/objednavka/krok-2/): "Nechci od Eli e-maily…" next to Shoptet's own registration checkbox
     (fieldset.stay-in-touch). The checkbox has no name, so Shoptet never sees it and the order is untouched.
     Ticked + valid e-mail at "Objednat" = one beacon with the e-mail to the SmartEmailing form (see T.noNewsForm).
     Checked 1. 12. 2026 on krok-2, Classic, 390 + 1440 px. */
  var noNewsSent = false;
  function newsOptOut() {
    var form = $('#order-form'), email = $('#email');
    var place = $('#order-form fieldset.stay-in-touch');
    if (!form || !email || !place || $('#eli-no-news')) return;
    var g = el('div', 'form-group eli-nonews');
    g.innerHTML = '<input type="checkbox" id="eli-no-news"><label for="eli-no-news" class="whole-width">' + T.noNews +
      '<span class="eli-nonews__note">' + T.noNewsNote + '</span></label>';
    place.appendChild(g);
    if (document.documentElement.dataset.eliNoNews) return;
    document.documentElement.dataset.eliNoNews = '1';
    var send = function (e) {
      var isOrder = e.type === 'submit' ? e.target.id === 'order-form' : !!(e.target.closest && e.target.closest('#orderFormButton'));
      var box = $('#eli-no-news'), mail = ($('#email') || {}).value || '';
      if (!isOrder || noNewsSent || !box || !box.checked || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail.trim())) return;
      noNewsSent = true;
      var d = new FormData();
      d.append('fields[df_emailaddress]', mail.trim());
      d.append('referrer', location.href);
      d.append('_submit', 'Odeslat');
      d.append('_do', 'webFormHtmlRenderer-webFormForm-submit');
      if (navigator.sendBeacon) navigator.sendBeacon(T.noNewsForm, d);
      else fetch(T.noNewsForm, { method: 'POST', body: d, mode: 'no-cors', keepalive: true });
    };
    document.addEventListener('click', send, true);
    document.addEventListener('submit', send, true);
  }

  var FEATURES = [infoBar, badgePreview, footerBrand, oneMenu, accountIcon, instagramStrip, giftsBlock, homepagePicks, homepageBlog, homepageRatings, splitNames, stockState, unitPriceTidy, productFrame, buyOrder, productModules, sectionIndex, stickyCart, atlasTabs, pickupGuard, newsOptOut];

  function run() {
    FEATURES.forEach(function (f) {
      try { f(); } catch (e) { if (window.console) console.warn('[eli] ' + f.name + ': ' + e.message); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  /* Shoptet re-renders product lists and the cart with AJAX; run again after it. */
  ['ShoptetDOMContentLoaded', 'ShoptetDOMPageContentLoaded', 'ShoptetDOMCartContentLoaded'].forEach(function (ev) {
    document.addEventListener(ev, run);
  });
})();
