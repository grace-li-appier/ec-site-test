/* 購物車：存在 localStorage，格式 [{ id, variant, qty }] */
window.Cart = (function () {
  var KEY = 'ec_test_cart';
  var COUPON_KEY = 'ec_test_coupon';
  function changed() { document.dispatchEvent(new CustomEvent('cart:changed')); }
  /* 略過已下架的商品編號（例如改版前留在瀏覽器裡的舊購物車） */
  function items() {
    return Store.get(KEY, []).filter(function (i) { return Catalog.getProduct(i.id); });
  }
  function save(list) {
    Store.set(KEY, list);
    changed();
  }
  function findCoupon(code) {
    return (SITE_CONFIG.COUPONS || []).find(function (c) { return c.code === code; });
  }
  function find(list, id, variant) {
    return list.find(function (i) { return i.id === id && i.variant === variant; });
  }
  return {
    items: items,
    add: function (id, variant, qty) {
      var list = items();
      var line = find(list, id, variant);
      if (line) line.qty += qty; else list.push({ id: id, variant: variant, qty: qty });
      save(list);
    },
    setQty: function (id, variant, qty) {
      var list = items();
      var line = find(list, id, variant);
      if (!line) return;
      line.qty = Math.max(1, qty);
      save(list);
    },
    remove: function (id, variant) {
      save(items().filter(function (i) { return !(i.id === id && i.variant === variant); }));
    },
    clear: function () { Store.remove(COUPON_KEY); save([]); },
    count: function () { return items().reduce(function (s, i) { return s + i.qty; }, 0); },
    /* 帶商品資料的明細 */
    lines: function () {
      return items().map(function (i) {
        var p = Catalog.getProduct(i.id);
        return p ? { product: p, variant: i.variant, qty: i.qty, subtotal: p.price * i.qty } : null;
      }).filter(Boolean);
    },
    subtotal: function () { return this.lines().reduce(function (s, l) { return s + l.subtotal; }, 0); },
    /* 套用折扣碼，不分大小寫。回傳錯誤訊息，成功回傳空字串 */
    applyCoupon: function (input) {
      var code = String(input || '').trim().toUpperCase();
      if (!code) return '請輸入折扣碼';
      var c = findCoupon(code);
      if (!c) return '找不到這組折扣碼，可能被貓叼走了';
      var gap = c.min - this.subtotal();
      if (gap > 0) return '還差 NT$' + gap.toLocaleString('en-US') + ' 才能使用這組折扣碼';
      Store.set(COUPON_KEY, code);
      changed();
      return '';
    },
    removeCoupon: function () { Store.remove(COUPON_KEY); changed(); },
    /* 已套用的折扣碼；金額降到低消以下時 active 會是 false，不折抵 */
    coupon: function () {
      var c = findCoupon(Store.get(COUPON_KEY, null));
      return c ? { code: c.code, type: c.type, value: c.value, label: c.label, gap: Math.max(0, c.min - this.subtotal()), active: this.subtotal() >= c.min } : null;
    },
    discount: function () {
      var c = this.coupon(), sub = this.subtotal();
      if (!c || !c.active) return 0;
      if (c.type === 'amount') return Math.min(c.value, sub);
      if (c.type === 'percent') return Math.round(sub * c.value / 100);
      return 0;
    },
    /* 應付總額 = 小計 - 折扣 + 運費；免運門檻看折扣前的小計 */
    total: function () { return this.subtotal() - this.discount() + this.shipping(); },
    shipping: function () {
      var sub = this.subtotal();
      if (sub === 0) return 0;
      var c = this.coupon();
      if (c && c.active && c.type === 'shipping') return 0;
      return sub >= SITE_CONFIG.FREE_SHIPPING_THRESHOLD ? 0 : SITE_CONFIG.SHIPPING_FEE;
    }
  };
})();
