(function () {
  UI.init('home');
  var main = document.getElementById('main');

  /* 分類圖卡：圖片底色和圖卡相同，所以只看得到商品 */
  var catArt = { food: 'CN001', toys: 'TY006', litter: 'LT001', beds: 'BD003' };
  var cats = CATEGORIES.map(function (c) {
    return '<a class="cat-tile" href="category.html?c=' + c.id + '"><img src="' + Catalog.image(Catalog.getProduct(catArt[c.id])) + '" alt="">' +
      '<strong>' + UI.esc(c.name) + '</strong><span>' + UI.esc(c.tagline) + '</span></a>';
  }).join('');

  /* 主題橫幅：只是連到分類頁，不送事件 */
  function promo(cls, cat, word, title, cta, art) {
    return '<a class="promo ' + cls + '" href="category.html?c=' + cat + '"><span class="promo-word" aria-hidden="true">' + word + '</span>' + art +
      '<span class="promo-text"><strong>' + title + '</strong><span class="promo-cta">' + cta + '</span></span></a>';
  }
  var sleepingCat =
    '<svg viewBox="0 0 560 278" role="img" aria-label="橘貓睡在圓形窩墊裡" class="promo-art"><ellipse cx="290" cy="226" rx="236" ry="86" fill="#5C9BD6"/><ellipse cx="290" cy="196" rx="190" ry="56" fill="#CFE3F7"/><g class="bc-body"><path d="M146 200Q150 96 300 98Q440 100 438 204Q300 250 146 200Z" fill="#F08A2C"/><path d="M320 100V124M352 104V130M384 116V140" stroke="#A8520F" stroke-width="9" stroke-linecap="round"/></g><path d="M438 196Q470 236 380 232" fill="none" stroke="#F08A2C" stroke-width="30" stroke-linecap="round"/><g class="bc-head"><path d="M118 186L112 92Q114 80 126 88L160 112Q186 106 210 112L244 88Q256 80 258 92L252 186Q184 236 118 186Z" fill="#F08A2C"/><path d="M125 104L128 128L146 116ZM245 104L242 128L224 116Z" fill="#FFD3AE"/><path d="M146 156Q158 168 170 156" fill="none" stroke="#14235A" stroke-width="6" stroke-linecap="round"/><path class="bc-shut" d="M200 156Q212 168 224 156" fill="none" stroke="#14235A" stroke-width="6" stroke-linecap="round"/><g class="bc-open" opacity="0"><ellipse cx="212" cy="156" rx="15" ry="14" fill="#FFC928"/><ellipse cx="210" cy="157" rx="5" ry="11" fill="#14235A"/></g><path d="M179 172H191L185 179Z" fill="#14235A"/><path d="M185 108V126" stroke="#A8520F" stroke-width="9" stroke-linecap="round"/></g><path d="M54 226Q60 312 290 312Q520 312 526 226Q470 276 290 276Q110 276 54 226Z" fill="#3E7FC1"/></svg>';
  var playingCat =
    '<svg viewBox="0 0 560 278" role="img" aria-label="白貓坐著，舉起一隻手拍逗貓棒" class="promo-art">' +
    '<defs><clipPath id="pc-head"><path d="M128 112L124 34Q126 20 138 29L172 56Q200 49 228 56L262 29Q274 20 276 34L272 112Q270 170 200 170Q130 170 128 112Z"/></clipPath></defs>' +
    '<ellipse cx="206" cy="268" rx="118" ry="10" fill="#B4C2DB"/>' +
    '<path d="M140 250Q66 262 62 208Q60 176 84 166" fill="none" stroke="#FFFFFF" stroke-width="26" stroke-linecap="round"/><path d="M62 204Q62 176 84 166" fill="none" stroke="#8E99B3" stroke-width="26" stroke-linecap="round"/>' +
    '<path d="M156 146Q112 196 118 248Q120 268 142 268H262Q286 268 286 246Q288 196 244 146Z" fill="#FFFFFF"/>' +
    '<path class="pc-arm" d="M240 196Q306 198 332 136" fill="none" stroke="#FFFFFF" stroke-width="38" stroke-linecap="round"/>' +
    '<path d="M140 156Q200 196 260 156L256 168Q200 204 146 168Z" fill="#DCE4F1"/>' +
    '<path d="M128 112L124 34Q126 20 138 29L172 56Q200 49 228 56L262 29Q274 20 276 34L272 112Q270 170 200 170Q130 170 128 112Z" fill="#FFFFFF"/>' +
    '<g clip-path="url(#pc-head)"><path d="M206 40Q202 92 236 104Q262 110 284 92V10H206Z" fill="#8E99B3"/></g>' +
    '<path d="M136 48L139 80L160 64ZM264 48L261 80L240 64Z" fill="#F5B5B5"/>' +
    '<circle cx="168" cy="110" r="18" fill="#FFC928"/><circle cx="234" cy="110" r="18" fill="#FFC928"/><g class="pc-pupils"><circle cx="173" cy="108" r="12" fill="#14235A"/><circle cx="239" cy="108" r="12" fill="#14235A"/><circle cx="178" cy="103" r="4" fill="#FFFFFF"/><circle cx="244" cy="103" r="4" fill="#FFFFFF"/></g>' +
    '<path d="M194 128H210L202 137Z" fill="#E8452C"/><path d="M186 141Q195 150 202 138Q209 150 218 141" fill="none" stroke="#14235A" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M146 132L112 126M146 141L114 146M256 132L290 126M256 141L288 146" stroke="#14235A" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M202 222V256" stroke="#CBD6E9" stroke-width="4" stroke-linecap="round"/><ellipse cx="172" cy="258" rx="28" ry="14" fill="#FFFFFF"/><ellipse cx="232" cy="258" rx="28" ry="14" fill="#FFFFFF"/><path d="M164 256V266M178 256V266M226 256V266M240 256V266" stroke="#8E99B3" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M556 8L424 46" stroke="#14235A" stroke-width="9" stroke-linecap="round"/><g class="pc-feather"><path d="M424 46Q388 54 386 88" fill="none" stroke="#14235A" stroke-width="3.5"/>' +
    '<path d="M386 86Q344 108 352 162Q384 138 386 86Z" fill="#E8452C"/><path d="M386 86Q376 138 396 176Q418 132 386 86Z" fill="#FFC928"/><path d="M386 86Q420 108 430 152Q440 104 386 86Z" fill="#5C9BD6"/></g>' +
    '<g class="pc-arm"><circle cx="334" cy="128" r="25" fill="#FFFFFF"/><ellipse cx="334" cy="135" rx="10" ry="8" fill="#F5B5B5"/><circle cx="321" cy="122" r="4.5" fill="#F5B5B5"/><circle cx="332" cy="116" r="4.5" fill="#F5B5B5"/><circle cx="344" cy="120" r="4.5" fill="#F5B5B5"/></g>' +
    '</svg>';

  main.innerHTML =
    '<section class="hero full-bleed"><div class="hero-inner">' +
      '<span class="hero-word" aria-hidden="true">罐</span><span class="hero-word right" aria-hidden="true">罐</span>' +
      '<div class="hero-copy"><h1>主子的罐罐，<br><span>不能斷。</span></h1>' +
      '<p>六罐過週末，一箱過整個月。</p>' +
      '<div class="hero-btns"><a class="btn btn-primary" href="category.html?c=food" id="hero-cta">開始囤罐</a><a class="btn" href="#new">看新品</a></div></div>' +
      '<svg class="hero-art" viewBox="40 45 440 425" role="img" aria-label="一隻黑貓從巨大的罐頭後面探出頭">' +
        /* hc-* 是給 home-motion.js 用的部位名稱；耳朵、眼睛分開畫才能各自動 */
        '<g class="hc-all"><g class="hc-head">' +
        '<path d="M150 300V230L144.7 124L160 134L214 108Q260 94 306 108L360 134L375.3 124L370 230V300Z" fill="#14235A"/>' +
        '<g class="hc-ear-l"><path d="M145 130L142 70Q144 52 160 64L238 127.6L170 170L147 165Z" fill="#14235A"/><path d="M160 92L164 138L194 118Z" fill="#E8452C"/></g>' +
        '<g class="hc-ear-r"><path d="M375 130L378 70Q376 52 360 64L282 127.6L350 170L373 165Z" fill="#14235A"/><path d="M360 92L356 138L326 118Z" fill="#E8452C"/></g>' +
        '<g class="hc-eye"><ellipse cx="212" cy="168" rx="25" ry="27" fill="#FFC928"/><ellipse class="hc-pupil" cx="214" cy="174" rx="9" ry="20" fill="#14235A"/></g>' +
        '<g class="hc-eye"><ellipse cx="308" cy="168" rx="25" ry="27" fill="#FFC928"/><ellipse class="hc-pupil" cx="306" cy="174" rx="9" ry="20" fill="#14235A"/></g>' +
        '<path d="M250 200H270L260 211Z" fill="#E8452C"/></g>' +
        '<path d="M60 262V540H460V262Z" fill="#E8452C"/><ellipse cx="260" cy="262" rx="200" ry="42" fill="#F3F5FA"/><ellipse cx="260" cy="262" rx="178" ry="33" fill="#C9D2E6"/>' +
        '<ellipse cx="260" cy="257" rx="42" ry="10" fill="none" stroke="#14235A" stroke-width="7"/><path d="M60 312Q260 384 460 312V446Q260 518 60 446Z" fill="#fff"/>' +
        '<text x="260" y="436" text-anchor="middle" class="hero-art-text">FOOD</text>' +
        '<g class="hc-paw"><ellipse cx="128" cy="258" rx="36" ry="25" fill="#14235A"/><path d="M116 262v14M130 264v15" stroke="#FFC928" stroke-width="4" stroke-linecap="round"/></g>' +
        '<g class="hc-paw"><ellipse cx="392" cy="258" rx="36" ry="25" fill="#14235A"/><path d="M380 264v15M394 262v14" stroke="#FFC928" stroke-width="4" stroke-linecap="round"/></g></g></svg>' +
    '</div></section>' +
    '<h2>主子今天缺什麼？</h2><div class="cat-row">' + cats + '</div>' +
    '<div id="ship"></div>' +
    '<div class="promo-row">' +
      promo('dark', 'beds', '好睡', '雖然牠更愛紙箱，還是買了床', '逛窩墊跳台', sleepingCat) +
      promo('light', 'toys', '開玩', '半夜三點的體力，現在消耗', '逛玩具逗貓', playingCat) + '</div>' +
    '<h2 id="new">剛拆箱的新品</h2><div id="newest"></div>' +
    '<h2>鏟屎官都在囤</h2><div id="featured"></div>';
  UI.shipProgress(document.getElementById('ship'));

  function list(elId, products, listId, listName) {
    UI.productGrid(document.getElementById(elId), products, listId, listName);
    DL.viewItemList(products, listId, listName);
  }
  list('newest', Catalog.newest(), 'home_new', '首頁新品');
  list('featured', Catalog.featured(), 'home_featured', '首頁熱門商品');
  if (window.HomeMotion) HomeMotion.start(); // 放最後：動畫有問題也不影響商品與事件
})();
