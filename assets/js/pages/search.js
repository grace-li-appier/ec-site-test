(function () {
  var q = (UI.param('q') || '').trim();
  UI.init('search', { search_term: q });
  var main = document.getElementById('main');
  if (!q) {
    main.innerHTML = '<h1>搜尋</h1><p class="muted">請在上方輸入關鍵字，例如：罐罐、貓砂、逗貓棒。</p>';
    return;
  }
  var results = Catalog.search(q);
  main.innerHTML = '<h1>「' + UI.esc(q) + '」的搜尋結果（' + results.length + '）</h1><div id="list"></div>';
  UI.productGrid(document.getElementById('list'), results, 'search_results', '搜尋結果');
  DL.search(q, results.length);
  if (results.length) DL.viewItemList(results, 'search_results', '搜尋結果');
})();
