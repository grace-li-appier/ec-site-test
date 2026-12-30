(function () {
  UI.init('checkout');
  var main = document.getElementById('main');
  var lines = Cart.lines();
  if (!lines.length) {
    main.innerHTML = '<h1>結帳</h1><div class="empty">' + UI.cat() + '<p>購物車空空，主子不准你結帳。</p><a class="btn btn-primary" href="index.html">去囤罐罐</a></div>';
    return;
  }
  var u = User.current();
  var sub = Cart.subtotal(), ship = Cart.shipping(), off = Cart.discount(), coupon = Cart.coupon();

  main.innerHTML = '<h1>結帳</h1><div class="layout-2col">' +
    '<form class="panel" id="checkout-form" novalidate>' +
      '<p class="hint">⚠️ 測試網站，請勿填寫真實個人資料。可按「填入測試資料」。</p>' +
      '<button type="button" class="btn" id="fill-test">填入測試資料</button>' +
      '<label for="name">收件人姓名</label><input type="text" id="name" autocomplete="off" aria-describedby="err-name" required><p class="field-error" id="err-name"></p>' +
      '<label for="phone">手機</label><input type="tel" id="phone" autocomplete="off" aria-describedby="err-phone" required><p class="field-error" id="err-phone"></p>' +
      '<label for="email">Email</label><input type="email" id="email" autocomplete="off" aria-describedby="err-email" required value="' + (u ? UI.esc(u.email) : '') + '"><p class="field-error" id="err-email"></p>' +
      '<label for="address">地址</label><input type="text" id="address" autocomplete="off" aria-describedby="err-address" required><p class="field-error" id="err-address"></p>' +
      '<div class="group-label" id="lbl-shipping">配送方式</div><div class="radio-row" id="shipping" role="radiogroup" aria-labelledby="lbl-shipping" aria-describedby="err-shipping">' +
        '<label><input type="radio" name="shipping" value="宅配"> 宅配</label>' +
        '<label><input type="radio" name="shipping" value="超商取貨"> 超商取貨</label></div><p class="field-error" id="err-shipping"></p>' +
      '<div class="group-label" id="lbl-payment">付款方式</div><div class="radio-row" id="payment" role="radiogroup" aria-labelledby="lbl-payment" aria-describedby="err-payment">' +
        '<label><input type="radio" name="payment" value="信用卡（模擬）"> 信用卡（模擬）</label>' +
        '<label><input type="radio" name="payment" value="貨到付款"> 貨到付款</label>' +
        '<label><input type="radio" name="payment" value="ATM 轉帳"> ATM 轉帳</label></div><p class="field-error" id="err-payment"></p>' +
      '<p class="hint">本站不會收取任何款項，也不需要輸入卡號。</p>' +
      '<button type="submit" class="btn btn-primary btn-block" id="place-order">下單，餵飽主子</button>' +
    '</form>' +
    '<div class="panel"><strong>訂單明細</strong>' +
      lines.map(function (l) {
        return '<div class="sum-row"><span>' + UI.esc(l.product.name) + '（' + UI.esc(l.variant) + '）x' + l.qty + '</span><span>' + UI.money(l.subtotal) + '</span></div>';
      }).join('') +
      '<div class="sum-divider"></div>' + UI.totals() +
      '<a href="cart.html" class="link-btn">修改購物車或折扣碼</a></div>' +
    '</div>';

  DL.beginCheckout();

  var sentShipping = false, sentPayment = false;
  function val(id) { return document.getElementById(id).value.trim(); }
  function validEmail(s) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s); }
  function radio(name) { var r = document.querySelector('input[name=' + name + ']:checked'); return r ? r.value : ''; }

  document.getElementById('shipping').addEventListener('change', function () { DL.addShippingInfo(radio('shipping')); sentShipping = true; });
  document.getElementById('payment').addEventListener('change', function () { DL.addPaymentInfo(radio('payment')); sentPayment = true; });

  /* 錯誤顯示在欄位下方，重新填寫就清掉 */
  function setError(id, msg) {
    document.getElementById('err-' + id).textContent = msg;
    var el = document.getElementById(id);
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }
  ['name', 'phone', 'email', 'address'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', function () { setError(id, ''); });
  });
  ['shipping', 'payment'].forEach(function (id) {
    document.getElementById(id).addEventListener('change', function () { setError(id, ''); });
  });

  document.getElementById('fill-test').addEventListener('click', function () {
    document.getElementById('name').value = '測試用戶';
    document.getElementById('phone').value = '0900000000';
    if (!validEmail(val('email'))) document.getElementById('email').value = 'test.user@example.com';
    document.getElementById('address').value = '測試市測試區測試路 1 號';
    ['name', 'phone', 'email', 'address'].forEach(function (id) { setError(id, ''); });
  });

  document.getElementById('checkout-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var shipping = radio('shipping'), payment = radio('payment');
    var errors = {
      name: val('name') ? '' : '請填寫收件人姓名',
      phone: val('phone') ? '' : '請填寫手機',
      email: !val('email') ? '請填寫 Email' : validEmail(val('email')) ? '' : 'Email 格式不正確，例如 test@example.com',
      address: val('address') ? '' : '請填寫地址',
      shipping: shipping ? '' : '請選擇配送方式',
      payment: payment ? '' : '請選擇付款方式'
    };
    Object.keys(errors).forEach(function (id) { setError(id, errors[id]); });
    var first = Object.keys(errors).find(function (id) { return errors[id]; });
    if (first) {
      var target = document.getElementById(first);
      (target.querySelector('input') || target).focus();
      return;
    }
    if (!sentShipping) DL.addShippingInfo(shipping);
    if (!sentPayment) DL.addPaymentInfo(payment);

    var order = {
      id: 'T' + Date.now(),
      created_at: new Date().toISOString(),
      items: DL.cartItems(),
      subtotal: sub,
      shipping: ship,
      discount: off,
      coupon: coupon && coupon.active ? coupon.code : null,
      total: sub - off + ship,
      shipping_method: shipping,
      payment_method: payment,
      email: val('email'),
      user_id: u ? u.user_id : null,
      tracked: false
    };
    Store.set('ec_test_last_order', order);
    Cart.clear();
    document.getElementById('place-order').disabled = true;
    setTimeout(function () { location.href = 'thankyou.html?order=' + order.id; }, 300);
  });
})();
