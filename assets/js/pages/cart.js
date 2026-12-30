(function () {
  UI.init('cart');
  var main = document.getElementById('main');

  var couponError = '', couponInput = '';

  function couponBox() {
    var c = Cart.coupon();
    if (c) {
      return '<div class="coupon"><div class="coupon-applied' + (c.active ? '' : ' inactive') + '"><div><strong>' + UI.esc(c.code) + '</strong><span>' + UI.esc(c.label) + '</span></div>' +
        '<button type="button" class="link-btn" id="coupon-remove" aria-label="移除折扣碼 ' + UI.esc(c.code) + '">移除</button></div>' +
        (c.active ? '' : '<p class="field-error" role="status">還差 ' + UI.money(c.gap) + ' 才能使用，目前未折抵</p>') + '</div>';
    }
    return '<form class="coupon" id="coupon-form" novalidate><label for="coupon">折扣碼</label><div class="coupon-row">' +
      '<input type="text" id="coupon" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="例如 MEOW100" aria-describedby="err-coupon"' +
      (couponError ? ' aria-invalid="true"' : '') + ' value="' + UI.esc(couponInput) + '"><button type="submit" class="btn" id="coupon-apply">套用</button></div>' +
      '<p class="field-error" id="err-coupon" role="alert">' + UI.esc(couponError) + '</p></form>';
  }

  function summary() {
    return '<div class="panel">' + couponBox() + UI.totals() +
      '<a class="btn btn-primary btn-block" href="checkout.html" style="margin-top:12px">前往結帳</a>' +
      '<a class="btn btn-block" href="index.html" style="margin-top:8px">繼續囤貨</a></div>';
  }

  function bindCoupon() {
    var form = document.getElementById('coupon-form'), remove = document.getElementById('coupon-remove');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      couponInput = document.getElementById('coupon').value.trim();
      couponError = Cart.applyCoupon(couponInput);
      if (!couponError) { couponInput = ''; UI.toast('喵！折扣碼已套用'); }
      render();
      document.getElementById(couponError ? 'coupon' : 'coupon-remove').focus();
    });
    if (remove) remove.addEventListener('click', function () {
      Cart.removeCoupon();
      render();
      document.getElementById('coupon').focus();
    });
  }

  function render() {
    var lines = Cart.lines();
    if (!lines.length) {
      main.innerHTML = '<h1>購物車</h1><div class="empty">' + UI.cat() + '<p>購物車空空，主子正在瞪你。</p><a class="btn btn-primary" href="index.html">去囤罐罐</a></div>';
      return;
    }
    main.innerHTML = '<h1>購物車</h1><div id="ship"></div><div class="layout-2col"><div class="panel">' +
      lines.map(function (l, i) {
        var p = l.product;
        return '<div class="cart-line" data-i="' + i + '">' +
          '<a href="product.html?id=' + p.id + '"><img src="' + Catalog.image(p, l.variant) + '" alt=""></a>' +
          '<div><a href="product.html?id=' + p.id + '">' + UI.esc(p.name) + '</a>' +
            '<div class="meta">規格：' + UI.esc(l.variant) + ' · 單價 ' + UI.money(p.price) + '</div>' +
            '<div class="qty" style="margin-top:6px"><button type="button" data-act="minus">−</button>' +
            '<input type="text" value="' + l.qty + '" readonly aria-label="數量"><button type="button" data-act="plus">+</button></div> ' +
            '<button class="link-btn" data-act="remove">移除</button></div>' +
          '<div class="price">' + UI.money(l.subtotal) + '</div></div>';
      }).join('') +
      '</div>' + summary() + '</div>';

    UI.shipProgress(document.getElementById('ship'));
    bindCoupon();

    main.querySelectorAll('.cart-line').forEach(function (row) {
      var l = lines[Number(row.dataset.i)];
      row.addEventListener('click', function (e) {
        var act = e.target.dataset && e.target.dataset.act;
        if (!act) return;
        couponError = '';
        if (act === 'plus') {
          Cart.setQty(l.product.id, l.variant, l.qty + 1);
          DL.addToCart(l.product, l.variant, 1);
        } else if (act === 'minus') {
          if (l.qty <= 1) return;
          Cart.setQty(l.product.id, l.variant, l.qty - 1);
          DL.removeFromCart(l.product, l.variant, 1);
        } else if (act === 'remove') {
          Cart.remove(l.product.id, l.variant);
          DL.removeFromCart(l.product, l.variant, l.qty);
        }
        render();
      });
    });
  }

  render();
  if (Cart.count()) DL.viewCart();
})();
