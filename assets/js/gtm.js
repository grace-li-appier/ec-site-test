/* 依 config.js 的 GTM_ID 載入 Google Tag Manager（等同官方 <head> 安裝碼） */
(function () {
  var id = window.SITE_CONFIG && window.SITE_CONFIG.GTM_ID;
  if (!id || id === 'GTM-XXXXXXX') {
    console.info('[GTM] 尚未設定 GTM_ID，未載入 GTM');
    return;
  }
  (function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
    f.parentNode.insertBefore(j, f);
  })(window, document, 'script', 'dataLayer', id);
})();
