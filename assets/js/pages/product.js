(function () {
  var p = Catalog.getProduct(UI.param('id'));
  var main = document.getElementById('main');
  if (!p) {
    UI.init('product_not_found');
    main.innerHTML = '<div class="empty">' + UI.cat() + '<p>這個商品被貓推下桌了。</p><a class="btn" href="index.html">回首頁</a></div>';
    return;
  }
  var cat = Catalog.getCategory(p.category);
  document.title = p.name + ' | 罐罐商行';
  UI.init('product', { product_id: p.id, product_name: p.name, product_price: p.price, category_name: cat.name });

  var variant = p.variants[0];
  main.innerHTML =
    '<div class="breadcrumb"><a href="index.html">首頁</a> › <a href="category.html?c=' + cat.id + '">' + UI.esc(cat.name) + '</a> › ' + UI.esc(p.name) + '</div>' +
    '<div class="product">' +
      '<img id="product-img" src="' + Catalog.image(p, variant) + '" alt="' + UI.esc(p.name) + '">' +
      '<div>' +
        '<div class="muted">' + UI.esc(p.brand) + ' · 商品編號 ' + p.id + '</div>' +
        '<h1>' + UI.esc(p.name) + '</h1>' +
        '<div class="price">' + UI.money(p.price) + '</div>' +
        '<p>' + UI.esc(p.desc) + '</p>' +
        '<label>規格</label><div class="variants" id="variants">' +
          p.variants.map(function (v, i) { return '<button type="button" class="' + (i === 0 ? 'active' : '') + '" data-v="' + UI.esc(v) + '">' + UI.esc(v) + '</button>'; }).join('') +
        '</div>' +
        '<label>數量</label><div class="qty"><button type="button" id="minus">−</button><input id="qty" type="text" inputmode="numeric" value="1" aria-label="數量"><button type="button" id="plus">+</button></div>' +
        '<div class="actions">' +
          '<button class="btn" id="add-to-cart">加入購物車</button>' +
          '<button class="btn btn-primary" id="buy-now">立即購買</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<h2>主子可能也會踩一腳</h2><div id="related"></div>';

  DL.viewItem(p);

  var related = Catalog.byCategory(p.category).filter(function (x) { return x.id !== p.id; }).slice(0, 4);
  UI.productGrid(document.getElementById('related'), related, 'related_' + p.id, '相關商品');

  document.getElementById('variants').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    this.querySelectorAll('button').forEach(function (x) { x.classList.remove('active'); });
    b.classList.add('active');
    variant = b.dataset.v;
    document.getElementById('product-img').src = Catalog.image(p, variant);
  });
  var qtyInput = document.getElementById('qty');
  function qty() { var n = parseInt(qtyInput.value, 10); return n > 0 ? Math.min(n, 99) : 1; }
  document.getElementById('minus').addEventListener('click', function () { qtyInput.value = Math.max(1, qty() - 1); });
  document.getElementById('plus').addEventListener('click', function () { qtyInput.value = Math.min(99, qty() + 1); });
  qtyInput.addEventListener('change', function () { qtyInput.value = qty(); });

  function add(animate) {
    var n = qty();
    UI.addToCart(p, variant, n, animate ? document.getElementById('product-img') : null);
  }
  document.getElementById('add-to-cart').addEventListener('click', function () { add(true); });
  document.getElementById('buy-now').addEventListener('click', function () {
    add(false); // 馬上要換頁，不播動畫
    setTimeout(function () { location.href = 'checkout.html'; }, 400);
  });
})();
