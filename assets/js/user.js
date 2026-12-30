/* 假會員：只存在本機 localStorage，不會送到任何伺服器 */
window.User = (function () {
  var KEY = 'ec_test_user';
  var ACCOUNTS = 'ec_test_accounts';
  function makeId(email) {
    var h = 0;
    for (var i = 0; i < email.length; i++) h = (h * 31 + email.charCodeAt(i)) >>> 0;
    return 'U' + String(h).padStart(10, '0');
  }
  return {
    current: function () { return Store.get(KEY, null); },
    isLoggedIn: function () { return !!this.current(); },
    register: function (name, email) {
      var accounts = Store.get(ACCOUNTS, {});
      var user = { user_id: makeId(email), email: email, name: name || email.split('@')[0] };
      accounts[email] = user;
      Store.set(ACCOUNTS, accounts);
      Store.set(KEY, user);
      return user;
    },
    login: function (email) {
      var accounts = Store.get(ACCOUNTS, {});
      var user = accounts[email] || { user_id: makeId(email), email: email, name: email.split('@')[0] };
      Store.set(KEY, user);
      return user;
    },
    logout: function () { Store.remove(KEY); }
  };
})();
