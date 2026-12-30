(function () {
  var order = Store.get('ec_test_last_order', null);
  var main = document.getElementById('main');
  if (!order || order.id !== UI.param('order')) {
    UI.init('thankyou');
    main.innerHTML = '<div class="success">' + UI.cat() + '<p>找不到訂單資料，可能被貓坐住了。</p><a class="btn" href="index.html">回首頁</a></div>';
    return;
  }
  UI.init('thankyou', { transaction_id: order.id });
  main.innerHTML = '<div class="success">' + UI.cat() + '<h1>主子收到通知了！訂單已成立（測試）</h1>' +
    '<p>訂單編號：<strong>' + UI.esc(order.id) + '</strong></p>' +
    '<p>總金額：' + UI.money(order.total) + ' · ' + UI.esc(order.shipping_method) + ' · ' + UI.esc(order.payment_method) + '</p>' +
    (order.coupon ? '<p>已使用折扣碼：<strong>' + UI.esc(order.coupon) + '</strong>' + (order.discount ? '，折抵 ' + UI.money(order.discount) : '') + '</p>' : '') +
    '<a class="btn btn-primary" href="index.html">繼續囤貨</a></div>';

  // 重新整理不重複送 purchase
  if (!order.tracked) {
    DL.purchase(order);
    order.tracked = true;
    Store.set('ec_test_last_order', order);
  } else {
    console.info('[dataLayer] 此訂單已送過 purchase，重新整理不重複送');
  }
  UI.catGreet(main); // 放最後：動畫不影響 purchase
})();
