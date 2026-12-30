(function () {
  UI.init('login');
  var main = document.getElementById('main');
  var u = User.current();
  if (u) {
    main.innerHTML = '<div class="auth panel"><h1>鏟屎官中心</h1>' +
      '<p>姓名：' + UI.esc(u.name) + '<br>Email：' + UI.esc(u.email) + '<br>User ID：<code>' + UI.esc(u.user_id) + '</code></p>' +
      '<button class="btn" id="logout">登出</button></div>';
    document.getElementById('logout').addEventListener('click', function () {
      User.logout();
      DL.logout();
      setTimeout(function () { location.reload(); }, 300);
    });
    return;
  }
  main.innerHTML = '<div class="auth panel">' +
    '<div class="tabs"><button type="button" class="active" data-tab="login">登入</button><button type="button" data-tab="register">註冊</button></div>' +
    '<p class="hint">⚠️ 假會員系統：資料只存在你的瀏覽器，不會送出。密碼不會被檢查，請勿使用真實密碼。</p>' +
    '<form id="auth-form" novalidate>' +
      '<div id="name-field" style="display:none"><label for="name">姓名</label><input type="text" id="name"></div>' +
      '<label for="email">Email</label><input type="email" id="email" placeholder="test1@example.com">' +
      '<label for="pw">密碼</label><input type="password" id="pw" placeholder="任意輸入即可">' +
      '<p id="err" style="color:#c00"></p>' +
      '<button type="submit" class="btn btn-primary btn-block" id="submit">登入</button>' +
    '</form></div>';

  var mode = 'login';
  main.querySelector('.tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    mode = b.dataset.tab;
    this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('active', x === b); });
    document.getElementById('name-field').style.display = mode === 'register' ? 'block' : 'none';
    document.getElementById('submit').textContent = mode === 'register' ? '註冊' : '登入';
  });

  document.getElementById('auth-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('email').value.trim().toLowerCase();
    var err = document.getElementById('err');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = '請輸入正確的 Email 格式'; return; }
    var user;
    if (mode === 'register') {
      user = User.register(document.getElementById('name').value.trim(), email);
      DL.signUp(user);
    } else {
      user = User.login(email);
      DL.login(user);
    }
    setTimeout(function () { location.href = 'index.html'; }, 400);
  });
})();
