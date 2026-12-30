(function () {
  var cat = Catalog.getCategory(UI.param('c')) || CATEGORIES[0];
  document.title = cat.name + ' | 罐罐商行';
  UI.init('category', { category_id: cat.id, category_name: cat.name });
  var main = document.getElementById('main');
  main.innerHTML =
    '<div class="breadcrumb"><a href="index.html">首頁</a> › ' + UI.esc(cat.name) + '</div>' +
    '<div class="cat-head"><h1>' + UI.esc(cat.name) + '</h1><p>' + UI.esc(cat.tagline) + '</p></div>' +
    '<div style="margin-bottom:12px"><label for="sort" style="display:inline">排序：</label> ' +
    '<select id="sort" style="width:auto"><option value="default">預設</option><option value="asc">價格低到高</option><option value="desc">價格高到低</option></select></div>' +
    '<div id="list"></div>';
  var listId = 'category_' + cat.id;
  var listName = '分類：' + cat.name;
  function render(sort) {
    var products = Catalog.byCategory(cat.id).slice();
    if (sort === 'asc') products.sort(function (a, b) { return a.price - b.price; });
    if (sort === 'desc') products.sort(function (a, b) { return b.price - a.price; });
    UI.productGrid(document.getElementById('list'), products, listId, listName);
    return products;
  }
  DL.viewItemList(render('default'), listId, listName);
  DL.categoryViewed(cat);
  document.getElementById('sort').addEventListener('change', function () { render(this.value); });
})();
