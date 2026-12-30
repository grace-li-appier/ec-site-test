/* 共用版型：header、footer、商品卡片、toast、dataLayer 面板 */
window.UI = (function () {
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) { return 'NT$' + Number(n).toLocaleString('en-US'); }
  function param(name) { return new URLSearchParams(location.search).get(name); }

  /* 目前所在的分類（分類頁或商品頁），用來標示選單 */
  function currentCategory() {
    var page = document.body.dataset.page;
    if (page === 'category') return (Catalog.getCategory(param('c')) || CATEGORIES[0]).id;
    var p = page === 'product' && Catalog.getProduct(param('id'));
    return p ? p.category : null;
  }

  /* 捲過頁首後固定在上方；手機版只留店名與購物車（樣式在 .header.stuck） */
  function stickyHeader(el) {
    var header = el.querySelector('.header'), stuck = false;
    function update() {
      var next = window.scrollY > el.offsetHeight;
      if (next === stuck) return;
      stuck = next;
      el.style.height = stuck ? el.offsetHeight + 'px' : ''; // 保留原高度，內容才不會跳動
      header.classList.toggle('stuck', stuck);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function renderHeader() {
    var el = document.getElementById('site-header');
    if (!el) return;
    var u = User.current();
    var here = currentCategory();
    var cats = CATEGORIES.map(function (c) {
      return '<a href="category.html?c=' + c.id + '"' + (c.id === here ? ' aria-current="page"' : '') + '>' + esc(c.name) + '</a>';
    }).join('');
    el.innerHTML =
      '<div class="notice-bar">此為測試網站，所有商品與訂單皆為虛構，請勿輸入真實個人資料</div>' +
      '<header class="header"><div class="header-card">' +
        '<a class="logo" href="index.html">罐罐商行</a>' +
        '<nav class="nav" aria-label="商品分類">' + cats + '</nav>' +
        '<form class="search" action="search.html" method="get">' +
          '<input type="search" name="q" placeholder="搜尋罐罐、貓砂" value="' + esc(param('q') || '') + '" aria-label="搜尋商品">' +
          '<button type="submit">搜尋</button>' +
        '</form>' +
        '<div class="header-actions">' +
          (u
            ? '<span class="hello">Hi, ' + esc(u.name) + '</span><a href="#" id="logout-link">登出</a>'
            : '<a href="login.html">登入 / 註冊</a>') +
          '<a class="cart-link" href="cart.html">購物車 <span class="badge" id="cart-count">0</span></a>' +
        '</div>' +
      '</div></header>';
    updateCartCount();
    stickyHeader(el);
    var lo = document.getElementById('logout-link');
    if (lo) lo.addEventListener('click', function (e) {
      e.preventDefault();
      User.logout();
      DL.logout();
      setTimeout(function () { location.href = 'index.html'; }, 300);
    });
  }

  function renderFooter() {
    var el = document.getElementById('site-footer');
    if (!el) return;
    var gtm = SITE_CONFIG.GTM_ID;
    var gtmText = gtm && gtm !== 'GTM-XXXXXXX' ? '已載入 ' + esc(gtm) : '尚未設定（請編輯 assets/js/config.js）';
    el.innerHTML = '<footer class="footer"><div class="container">' +
      '<p>罐罐商行：供 GTM / AQ SDK 測試使用，非真實商店。</p>' +
      '<p class="muted">GTM：' + gtmText + '</p>' +
      '</div></footer>';
  }

  function updateCartCount() {
    var b = document.getElementById('cart-count');
    if (b) b.textContent = Cart.count();
  }

  /* 商品卡片；點擊時送 select_item 再換頁 */
  function productGrid(container, products, listId, listName) {
    if (!products.length) {
      container.innerHTML = '<p class="muted">找不到，可能被貓推到沙發底下了。換個關鍵字試試。</p>';
      return;
    }
    container.innerHTML = '<div class="grid">' + products.map(function (p, i) {
      return '<div class="card-item"><a class="card" href="product.html?id=' + p.id + '" data-index="' + i + '">' +
        '<img src="' + Catalog.image(p) + '" alt="' + esc(p.name) + '" loading="lazy">' +
        '<div class="card-body"><div class="card-name">' + esc(p.name) + '</div>' +
        '<div class="price">' + money(p.price) + '</div></div></a>' +
        '<button type="button" class="btn quick-add" data-index="' + i + '" aria-label="加入購物車：' + esc(p.name) + '">+</button></div>';
    }).join('') + '</div>';
    container.querySelectorAll('.card').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return; // 開新分頁就不攔
        e.preventDefault();
        var i = Number(a.dataset.index);
        DL.selectItemThenGo(products[i], i, listId, listName, a.getAttribute('href'));
      });
    });
    container.querySelectorAll('.quick-add').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = products[Number(b.dataset.index)];
        var img = b.parentNode.querySelector('img');
        if (p.variants.length > 1) pickVariant(p, img); else addToCart(p, p.variants[0], 1, img);
      });
    });
  }

  /* 列表的「加入購物車」：多規格商品先選規格，確認後才加入 */
  function pickVariant(p, img) {
    var d = document.createElement('dialog');
    d.className = 'picker';
    d.setAttribute('aria-label', '選擇規格：' + p.name);
    d.innerHTML = '<form method="dialog"><img src="' + Catalog.image(p, p.variants[0]) + '" alt="">' +
      '<div><div class="card-name">' + esc(p.name) + '</div><div class="price">' + money(p.price) + '</div></div>' +
      '<fieldset><legend>選擇規格</legend>' + p.variants.map(function (v, i) {
        return '<label><input type="radio" name="variant" value="' + esc(v) + '"' + (i === 0 ? ' checked' : '') + '><span>' + esc(v) + '</span></label>';
      }).join('') + '</fieldset>' +
      '<div class="picker-actions"><button class="btn" value="cancel" formnovalidate>取消</button><button class="btn btn-primary" value="add" autofocus>放進紙箱</button></div></form>';
    document.body.appendChild(d);
    function chosen() { return d.querySelector('input:checked').value; }
    d.addEventListener('change', function () { d.querySelector('img').src = Catalog.image(p, chosen()); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close('cancel'); });
    d.addEventListener('close', function () {
      if (d.returnValue === 'add') addToCart(p, chosen(), 1, img);
      d.remove();
    });
    d.showModal();
  }

  /* 加入購物車：更新購物車、送 add_to_cart、跳出免運提示卡。有給 img（商品圖）就播放裝箱動畫 */
  function addToCart(p, variant, qty, img) {
    var from = shipRatio();
    Cart.add(p.id, variant, qty);
    DL.addToCart(p, variant, qty);
    var delay = img && packAnimation(img, Catalog.image(p, variant)) ? 1250 : 0; // 等貓掌拍下去，購物車才彈、小貓才走
    shipCard('喵！已放進紙箱：' + p.name + '（' + variant + '）x ' + qty, from, delay);
    bumpCart(delay);
  }

  /* 瀏覽器不支援，或使用者設定「減少動態效果」時，不播任何動畫 */
  function still(el) { return !el || !el.animate || matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* 購物車按鈕輕輕回彈 */
  var bump = null;
  function bumpCart(delay) {
    var el = document.querySelector('.cart-link');
    if (still(el)) return;
    if (bump) bump.cancel(); // 連續加入時只彈最後一次
    bump = el.animate([
      { transform: 'none', easing: 'ease-out' }, { offset: 0.3, transform: 'scale(1.14)', easing: 'ease-in-out' },
      { offset: 0.6, transform: 'scale(.96)', easing: 'ease-in-out' }, { transform: 'none' }
    ], { duration: 460, delay: delay });
  }

  /* 裝箱動畫：紙箱升起 → 商品飛進去 → 貓掌拍一下 → 紙箱收走。
     純裝飾，不擋點擊；使用者設定「減少動態效果」時不播放 */
  var packing = null;
  function packAnimation(img, src) {
    if (still(img)) return false;
    if (packing) packing.remove(); // 連續點擊時重新開始
    var from = img.getBoundingClientRect();
    var o = packing = document.createElement('div');
    o.className = 'pack';
    o.setAttribute('aria-hidden', 'true');
    o.innerHTML =
      '<svg class="pack-box" viewBox="0 0 180 130"><path d="M22 34L4 12L70 18L90 34ZM158 34L176 12L110 18L90 34Z" fill="#E0B47C"/><path d="M22 34H158V60H22Z" fill="#8A5F2E"/></svg>' +
      '<img class="pack-item" src="' + src + '" alt="">' +
      '<svg class="pack-box" viewBox="0 0 180 130"><path d="M22 42H158V130H22Z" fill="#B9854A"/><path d="M22 42H158V54H22Z" fill="#E0B47C"/><g fill="#14235A"><circle cx="76" cy="84" r="5"/><circle cx="90" cy="79" r="5"/><circle cx="104" cy="84" r="5"/><ellipse cx="90" cy="99" rx="13" ry="10"/></g></svg>' +
      '<svg class="pack-paw" viewBox="0 0 60 190"><path d="M12 30H48V190H12Z" fill="#14235A"/><ellipse cx="30" cy="28" rx="28" ry="26" fill="#14235A"/><path d="M18 6V18M30 3V16M42 6V18" stroke="#FFC928" stroke-width="4" stroke-linecap="round"/></svg>';
    document.body.appendChild(o);
    var boxes = o.querySelectorAll('.pack-box'), item = o.querySelector('.pack-item'), paw = o.querySelector('.pack-paw');
    var size = 72, start = from.width / size;
    var x0 = from.left + from.width / 2, y0 = from.top + from.height / 2;
    var x1 = innerWidth / 2, y1 = innerHeight - 50; // 落點在紙箱裡面
    function at(x, y, s, r) { return 'translate(' + (x - size / 2) + 'px,' + (y - size / 2) + 'px) scale(' + s + ') rotate(' + r + 'deg)'; }
    function play(el, frames) { return el.animate(frames, { duration: 1700, fill: 'both' }); }

    boxes.forEach(function (b) {
      play(b, [
        { offset: 0, transform: 'translateY(110%)', easing: 'cubic-bezier(.2,.9,.3,1)' },
        { offset: 0.18, transform: 'none' }, { offset: 0.5, transform: 'none' },
        { offset: 0.54, transform: 'scale(1.05,.93)' }, { offset: 0.6, transform: 'none' },
        { offset: 0.7, transform: 'none' }, { offset: 0.74, transform: 'scale(1.1,.82)' }, { offset: 0.8, transform: 'none' },
        { offset: 0.88, transform: 'none', easing: 'ease-in' }, { offset: 1, transform: 'translateY(110%)' }
      ]);
    });
    play(item, [
      { offset: 0, transform: at(x0, y0, start, 0), opacity: 0.9, easing: 'ease-out' },
      { offset: 0.26, transform: at((x0 + x1) / 2, Math.max(60, Math.min(y0, y1 - 200) - 40), 1.3, -14), opacity: 1, easing: 'ease-in' },
      { offset: 0.5, transform: at(x1, y1, 0.8, 10), opacity: 1 },
      { offset: 0.51, transform: at(x1, y1, 0.8, 10), opacity: 0 },
      { offset: 1, transform: at(x1, y1, 0.8, 10), opacity: 0 }
    ]);
    play(paw, [
      { offset: 0, transform: 'translateY(110%) rotate(12deg)' }, { offset: 0.48, transform: 'translateY(110%) rotate(12deg)', easing: 'ease-out' },
      { offset: 0.64, transform: 'translateY(0) rotate(12deg)', easing: 'ease-in' }, { offset: 0.73, transform: 'translateY(0) rotate(-34deg)' },
      { offset: 0.77, transform: 'translateY(0) rotate(-34deg)', easing: 'ease-out' }, { offset: 0.86, transform: 'translateY(0) rotate(8deg)', easing: 'ease-in' },
      { offset: 1, transform: 'translateY(110%) rotate(12deg)' }
    ]).onfinish = function () { o.remove(); if (packing === o) packing = null; };
    return true;
  }

  /* 訂單金額明細：購物車頁與結帳頁共用 */
  function totals() {
    var ship = Cart.shipping(), off = Cart.discount(), c = Cart.coupon();
    return '<div class="sum-row"><span>小計</span><span>' + money(Cart.subtotal()) + '</span></div>' +
      (off ? '<div class="sum-row discount"><span>折扣（' + esc(c.code) + '）</span><span>−' + money(off) + '</span></div>' : '') +
      '<div class="sum-row"><span>運費' + (c && c.active && c.type === 'shipping' ? '（' + esc(c.code) + '）' : '') + '</span><span>' + (ship ? money(ship) : '免運') + '</span></div>' +
      '<div class="sum-row total"><span>總計</span><span>' + money(Cart.total()) + '</span></div>';
  }

  /* 免運進度：0 到 1，1 是已達免運 */
  function shipRatio() {
    var sub = Cart.subtotal();
    return sub && !Cart.shipping() ? 1 : Math.min(sub / SITE_CONFIG.FREE_SHIPPING_THRESHOLD, 1);
  }
  function shipText(r) {
    return r >= 1 ? '免運達成，主子吃到罐罐了！' : '再買 ' + money(SITE_CONFIG.FREE_SHIPPING_THRESHOLD - Cart.subtotal()) + '，罐罐免運到家';
  }
  function shipMarkup() {
    return '<div class="ship"><p class="ship-text"></p><div class="ship-row"><div class="ship-track">' +
      // 小虎斑：遠側的腳用深色、畫在身體後面；.sc-open 平常的眼睛，.sc-happy 免運達成的笑眼
      '<svg class="ship-cat" aria-hidden="true" viewBox="0 0 118 75"><path d="M27 42Q8 42 9 24Q10 13 19 14" fill="none" stroke="#FFC928" stroke-width="8.5" stroke-linecap="round"/>' +
      '<g stroke="#E3A50C" stroke-width="9.5" stroke-linecap="round"><path class="leg" style="transform-origin:43px 52px" d="M43 52L48 69"/><path class="leg" style="transform-origin:66px 52px" d="M66 52L61 69"/></g>' +
      '<path d="M21 43Q21 29 38 29H72Q88 30 88 45Q88 59 72 59H38Q21 59 21 43Z" fill="#FFC928"/><path d="M36 30V39M46 30V42M56 30V39" stroke="#E3A50C" stroke-width="4.5" stroke-linecap="round"/>' +
      '<g stroke="#FFC928" stroke-width="9.5" stroke-linecap="round"><g class="leg" style="transform-origin:32px 52px"><path d="M32 52L27 69"/><path d="M27.1 68.6L27 69" stroke="#fff"/></g><g class="leg" style="transform-origin:76px 52px"><path d="M76 52L81 69"/><path d="M80.9 68.6L81 69" stroke="#fff"/></g></g>' +
      '<path d="M67 31L68 8Q69 3 74 7L82 14Q89.5 12 97 14L105 7Q110 3 111 8L112 31Q112 48 89.5 48Q67 48 67 31Z" fill="#FFC928"/><path d="M71.5 12L72 23L80 16.5ZM107.5 12L107 23L99 16.5Z" fill="#F0806A"/>' +
      '<path d="M89.5 48Q76 47 78 38Q82 33 89.5 34Q97 33 101 38Q103 47 89.5 48Z" fill="#FFF3C9"/><path d="M89.5 13V20M83 15V19M96 15V19" stroke="#E3A50C" stroke-width="3" stroke-linecap="round"/>' +
      '<g fill="#FFA98F"><ellipse cx="73.5" cy="36.5" rx="3.6" ry="2.4"/><ellipse cx="105.5" cy="36.5" rx="3.6" ry="2.4"/></g>' +
      '<g class="sc-open"><g fill="#14235A"><ellipse cx="80" cy="29" rx="4.2" ry="5"/><ellipse cx="99" cy="29" rx="4.2" ry="5"/></g><g fill="#fff"><circle cx="81.5" cy="27" r="1.6"/><circle cx="100.5" cy="27" r="1.6"/></g></g>' +
      '<g fill="none" stroke="#14235A" stroke-linecap="round"><path class="sc-happy" d="M75 31Q80 24 85 31M94 31Q99 24 104 31" stroke-width="3"/><path d="M84 40.5Q87 43.5 89.5 40Q92 43.5 95 40.5" stroke-width="2"/></g><path d="M86.5 35.5H92.5L89.5 39Z" fill="#E8452C"/></svg></div>' +
      '<svg class="ship-can" aria-hidden="true" viewBox="0 0 60 44"><path d="M3 8H57V41H3Z" fill="#E8452C"/><ellipse cx="30" cy="9" rx="27" ry="7" fill="#F3F5FA"/><path d="M3 19H57V32H3Z" fill="#fff"/></svg></div></div>';
  }
  function placeCat(cat, r) { cat.style.left = 'calc((100% - 96px) * ' + r + ')'; }
  /* 免運達成時瞇眼笑；wait 是等小貓走到的時間 */
  function smile(cat, on, wait) {
    clearTimeout(cat.smiling);
    if (wait) cat.smiling = setTimeout(function () { smile(cat, on); }, wait);
    else cat.classList.toggle('happy', on);
  }
  function moveCat(cat, from, r) {
    var move = from !== r && !still(cat);
    smile(cat, r >= 1, move && r >= 1 ? 900 : 0);
    if (move) {
      placeCat(cat, from);
      cat.getBoundingClientRect(); // 先站在原位，CSS transition 才會從這裡出發
      walk(cat, r < from, r >= 1);
    }
    placeCat(cat, r);
  }

  /* 免運進度條（首頁、購物車頁）：貓往罐頭走，購物車變動時自動更新 */
  var shipAt = null; // 小貓目前走到哪；購物車頁重畫後才能從原地接著走
  function shipProgress(el) {
    el.innerHTML = shipMarkup();
    el.querySelector('.ship-text').setAttribute('aria-live', 'polite');
    function update() {
      if (!el.isConnected) { document.removeEventListener('cart:changed', update); return; }
      var r = shipRatio();
      el.querySelector('.ship-text').textContent = shipText(r);
      moveCat(el.querySelector('.ship-cat'), shipAt === null ? r : shipAt, r);
      setTimeout(function () { shipAt = r; }); // 購物車頁會在同一刻重畫一次，晚一步記錄才不會漏走
    }
    update();
    document.addEventListener('cart:changed', update);
  }

  /* 加入購物車的提示卡：出現在頁首購物車按鈕下方，小貓就在眼前往罐頭走。
     from 是加入前的進度，delay 是等裝箱動畫拍完的時間 */
  var card = null;
  function shipCard(msg, from, delay) {
    if (card) { // 連續加入：換成新卡片；上一張還沒開始走的話，從它的起點走
      if (card.waiting) from = card.from;
      clearTimeout(card.timer);
      card.el.remove();
    }
    var el = document.createElement('div'), r = shipRatio(), me = card = { el: el, from: from, waiting: true };
    el.className = 'ship-card';
    el.setAttribute('role', 'status');
    el.innerHTML = '<p class="ship-card-msg">' + esc(msg) + '</p>' + shipMarkup();
    el.querySelector('.ship-text').textContent = shipText(r);
    var cat = el.querySelector('.ship-cat');
    placeCat(cat, from);
    smile(cat, from >= 1);
    el.style.top = Math.max(document.querySelector('.header-card').getBoundingClientRect().bottom, 0) + 10 + 'px';
    document.body.appendChild(el);
    setTimeout(function () { el.classList.add('show'); }, 10);
    me.timer = setTimeout(function () {
      me.waiting = false;
      moveCat(cat, from, r);
      me.timer = setTimeout(function () {
        el.classList.remove('show');
        me.timer = setTimeout(function () { el.remove(); if (card === me) card = null; }, 300);
      }, r >= 1 && from < 1 ? 2600 : 1900);
    }, delay || 300);
  }

  /* 走路 0.9 秒（和 style.css 的 .ship-cat transition 相同）：四隻腳交錯擺動，往回走會轉身，達成免運再跳兩下 */
  function walk(cat, back, arrived) {
    var turn = back ? 'scaleX(-1) ' : '';
    cat.getAnimations({ subtree: true }).forEach(function (a) { if (!(a instanceof CSSTransition)) a.cancel(); });
    cat.querySelectorAll('.leg').forEach(function (leg, i) {
      var swing = [33, -33, -33, 33][i]; // 從站姿擺到另一側，最後剛好回到站姿
      leg.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + swing + 'deg)' }],
        { duration: 150, iterations: 6, direction: 'alternate', easing: 'ease-in-out' });
    });
    cat.animate([{ transform: turn + 'translateY(0)' }, { transform: turn + 'translateY(-2px)' }], { duration: 150, iterations: 6, direction: 'alternate' });
    if (arrived) cat.animate([
      { transform: 'none', easing: 'ease-out' }, { offset: 0.3, transform: 'translateY(-13px) rotate(-5deg)', easing: 'ease-in' },
      { offset: 0.58, transform: 'none', easing: 'ease-out' }, { offset: 0.78, transform: 'translateY(-6px)', easing: 'ease-in' }, { transform: 'none' }
    ], { duration: 720, delay: 900 });
  }

  /* 盯著你看的黑貓，用在空購物車、訂單完成等頁面 */
  function cat() {
    return '<svg class="cat-face" aria-hidden="true" viewBox="130 45 260 200"><g class="cf-all"><path d="M150 230L142 70Q144 52 160 64L214 108Q260 94 306 108L360 64Q376 52 378 70L370 230Q260 256 150 230Z" fill="#14235A"/>' +
      '<path d="M160 92L164 138L194 118ZM360 92L356 138L326 118Z" fill="#E8452C"/><ellipse cx="212" cy="168" rx="25" ry="27" fill="#FFC928"/>' +
      '<ellipse cx="214" cy="172" rx="9" ry="20" fill="#14235A"/><g class="cf-wink"><ellipse cx="308" cy="168" rx="25" ry="27" fill="#FFC928"/><ellipse cx="306" cy="172" rx="9" ry="20" fill="#14235A"/></g>' +
      '<path d="M250 200H270L260 211Z" fill="#E8452C"/></g></svg>';
  }

  /* 訂單完成：黑貓從下方探頭，再眨一隻眼 */
  function catGreet(root) {
    var all = root.querySelector('.cf-all');
    if (still(all)) return;
    all.animate([
      { transform: 'translateY(205px)', easing: 'cubic-bezier(.2,.8,.3,1)' }, { offset: 0.7, transform: 'translateY(-6px)', easing: 'ease-in-out' }, { transform: 'none' }
    ], { duration: 800, delay: 150, fill: 'backwards' });
    root.querySelector('.cf-wink').animate([
      { transform: 'none', easing: 'ease-in' }, { offset: 0.25, transform: 'scaleY(.07)' }, { offset: 0.65, transform: 'scaleY(.07)', easing: 'ease-out' }, { transform: 'none' }
    ], { duration: 420, delay: 1350 });
  }

  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 10);
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 300); }, 2000);
  }

  /* 右下角 dataLayer 事件面板 */
  function debugPanel() {
    if (!SITE_CONFIG.DEBUG_PANEL) return;
    var box = document.createElement('div');
    box.className = 'dl-panel collapsed';
    box.innerHTML = '<button type="button" class="dl-toggle">dataLayer ▲</button><ol class="dl-list"></ol>';
    document.body.appendChild(box);
    var list = box.querySelector('.dl-list');
    box.querySelector('.dl-toggle').addEventListener('click', function () {
      box.classList.toggle('collapsed');
      this.textContent = box.classList.contains('collapsed') ? 'dataLayer ▲' : 'dataLayer ▼';
    });
    function add(payload) {
      var copy = Object.assign({}, payload);
      delete copy.eventCallback; delete copy.eventTimeout;
      var li = document.createElement('li');
      li.innerHTML = '<strong>' + esc(payload.event) + '</strong><pre>' + esc(JSON.stringify(copy, null, 2)) + '</pre>';
      li.addEventListener('click', function () { li.classList.toggle('open'); });
      list.insertBefore(li, list.firstChild);
    }
    // 補上面板建立前已送出的事件
    window.dataLayer.forEach(function (p) { if (p && p.event && p.event.indexOf('gtm.') !== 0) add(p); });
    document.addEventListener('dl:pushed', function (e) { add(e.detail); });
  }

  document.addEventListener('cart:changed', updateCartCount);

  return {
    esc: esc, money: money, param: param, productGrid: productGrid, toast: toast,
    addToCart: addToCart, shipProgress: shipProgress, totals: totals, cat: cat, catGreet: catGreet,
    /* 每頁呼叫一次：畫版型並送 page_view_custom */
    init: function (pageType, extra) {
      renderHeader();
      renderFooter();
      DL.pageView(pageType, extra);
      debugPanel();
    }
  };
})();
