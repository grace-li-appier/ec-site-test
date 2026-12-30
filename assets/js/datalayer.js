/* 所有 dataLayer 事件集中在這裡，分成兩份，由 GTM 分別轉送：
   - GA：GA4 標準名稱與 ecommerce 格式
   - AQ：aq() 送出的事件，參數都在最外層
   login 兩邊共用同一個事件 */
window.DL = (function () {
  window.dataLayer = window.dataLayer || [];
  var CUR = SITE_CONFIG.CURRENCY;

  function toItem(p, opts) {
    opts = opts || {};
    var c = Catalog.getCategory(p.category);
    var item = {
      item_id: p.id,
      item_name: p.name,
      item_brand: p.brand,
      item_category: c ? c.name : p.category,
      price: p.price,
      quantity: opts.qty || 1
    };
    if (opts.variant) item.item_variant = opts.variant;
    if (opts.index !== undefined) item.index = opts.index;
    if (opts.listId) { item.item_list_id = opts.listId; item.item_list_name = opts.listName || opts.listId; }
    return item;
  }

  function cartItems() {
    return Cart.lines().map(function (l) { return toItem(l.product, { qty: l.qty, variant: l.variant }); });
  }

  function sum(items) {
    return items.reduce(function (s, i) { return s + i.price * i.quantity; }, 0);
  }

  function push(event, ecommerce, extra) {
    var payload = Object.assign({ event: event }, extra || {});
    if (ecommerce) {
      window.dataLayer.push({ ecommerce: null }); // 清掉上一筆 ecommerce
      payload.ecommerce = ecommerce;
    }
    window.dataLayer.push(payload);
    console.log('[dataLayer]', event, payload);
    document.dispatchEvent(new CustomEvent('dl:pushed', { detail: payload }));
    return payload;
  }

  /* 給 AQ 的事件：送在同一個行為的 GA 事件之後 */
  function aq(event, params) { push(event, null, params); }

  function aqProduct(p) {
    return { product_id: p.id, product_name: p.name, product_price: p.price, product_currency: CUR };
  }

  /* 先送事件再換頁：GTM 有載入就等 eventCallback，最多等 500ms */
  function pushThenGo(event, ecommerce, url) {
    var done = false;
    function go() { if (!done) { done = true; location.href = url; } }
    push(event, ecommerce, { eventCallback: go, eventTimeout: 500 });
    setTimeout(go, 600);
  }

  return {
    toItem: toItem,
    cartItems: cartItems,
    push: push,

    pageView: function (pageType, extra) {
      var u = User.current();
      push('page_view_custom', null, Object.assign({
        page_type: pageType,
        login_status: u ? 'logged_in' : 'guest',
        user_id: u ? u.user_id : undefined,
        user_email: u ? u.email : undefined
      }, extra || {}));
    },
    viewItemList: function (products, listId, listName) {
      var items = products.map(function (p, i) { return toItem(p, { index: i, listId: listId, listName: listName }); });
      push('view_item_list', { item_list_id: listId, item_list_name: listName, items: items });
    },
    categoryViewed: function (cat) {
      aq('category_viewed', { category_id: cat.id, category_name: cat.name });
    },
    selectItemThenGo: function (p, index, listId, listName, url) {
      var item = toItem(p, { index: index, listId: listId, listName: listName });
      pushThenGo('select_item', { item_list_id: listId, item_list_name: listName, items: [item] }, url);
    },
    viewItem: function (p) {
      var item = toItem(p);
      push('view_item', { currency: CUR, value: p.price, items: [item] });
      aq('product_viewed', Object.assign(aqProduct(p), {
        product_url: new URL('product.html?id=' + encodeURIComponent(p.id), location.href).href
      }));
    },
    addToCart: function (p, variant, qty) {
      var item = toItem(p, { variant: variant, qty: qty });
      push('add_to_cart', { currency: CUR, value: p.price * qty, items: [item] });
      aq('product_added_to_cart', aqProduct(p));
    },
    removeFromCart: function (p, variant, qty) {
      var item = toItem(p, { variant: variant, qty: qty });
      push('remove_from_cart', { currency: CUR, value: p.price * qty, items: [item] });
      aq('product_removed_from_cart', aqProduct(p));
    },
    viewCart: function () {
      var items = cartItems();
      push('view_cart', { currency: CUR, value: sum(items), items: items });
    },
    beginCheckout: function () {
      var items = cartItems();
      push('begin_checkout', { currency: CUR, value: sum(items), items: items });
    },
    addShippingInfo: function (tier) {
      var items = cartItems();
      push('add_shipping_info', { currency: CUR, value: sum(items), shipping_tier: tier, items: items });
    },
    addPaymentInfo: function (type) {
      var items = cartItems();
      push('add_payment_info', { currency: CUR, value: sum(items), payment_type: type, items: items });
    },
    purchase: function (order) {
      var ecommerce = {
        transaction_id: order.id,
        currency: CUR,
        value: order.subtotal - (order.discount || 0), // 折扣後的商品金額，不含運費
        shipping: order.shipping,
        tax: 0,
        items: order.items
      };
      if (order.coupon) ecommerce.coupon = order.coupon; // 沒用折扣碼就不帶這個欄位
      push('purchase', ecommerce, { user_id: order.user_id, user_email: order.email });
      order.items.forEach(function (i) { // 每種商品（含規格）一次
        aq('product_purchased', { order_id: order.id, product_id: i.item_id, product_name: i.item_name, product_price: i.price, quantity: i.quantity });
      });
      aq('checkout_completed', { // 每張訂單一次
        order_id: order.id,
        currency: CUR,
        shipping_fee: order.shipping,
        order_amount: order.total, // 實付金額：商品 - 折扣 + 運費
        payment_method: order.payment_method,
        shipping_method: order.shipping_method
      });
    },
    search: function (term, resultCount) {
      push('search', null, { search_term: term, search_results: resultCount });
      aq('searched', { searched_keyword: term });
    },
    login: function (u, method) {
      push('login', null, { method: method || 'email', user_id: u.user_id, user_email: u.email });
    },
    signUp: function (u, method) {
      push('sign_up', null, { method: method || 'email', user_id: u.user_id, user_email: u.email });
      aq('registration_completed', { method: method || 'email', user_id: u.user_id, user_email: u.email });
    },
    logout: function () {
      push('logout', null);
    }
  };
})();
