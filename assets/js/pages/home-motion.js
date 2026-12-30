/* 首頁動畫（GSAP）：黑貓登場、眼神跟隨、眨眼抖耳、白貓拍逗貓棒、橘貓呼吸與偷看。
   純裝飾，不送事件也不擋點擊；GSAP 沒載入或使用者設定「減少動態效果」時，畫面維持靜態 */
window.HomeMotion = (function () {
  /* 元素進出畫面時通知，離開畫面就不用播 */
  function watch(el, threshold, fn) {
    var io = new IntersectionObserver(function (es) { fn(es[es.length - 1].isIntersecting); }, { threshold: threshold });
    io.observe(el);
    return function () { io.disconnect(); };
  }

  function twitch(ear) {
    var left = ear.classList.contains('hc-ear-l');
    return gsap.timeline({ defaults: { svgOrigin: left ? '176 124' : '344 124' } })
      .to(ear, { rotation: left ? -9 : 9, duration: 0.09, ease: 'power2.out' })
      .to(ear, { rotation: left ? 4 : -4, duration: 0.1 })
      .to(ear, { rotation: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
  }

  function blink(eyes) {
    var tl = gsap.timeline();
    eyes.forEach(function (eye, i) {
      tl.to(eye, { scaleY: 0.06, svgOrigin: (i ? 308 : 212) + ' 170', duration: 0.08, ease: 'power2.in', repeat: 1, yoyo: true, repeatDelay: 0.04 }, 0);
    });
    return tl;
  }

  /* 罐頭落定 → 貓掌搭上 → 探頭 → 抖耳朵，標語同時浮現 */
  function entrance(hero, ears) {
    return gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from(hero.querySelector('.hc-all'), { y: 330, duration: 0.55, ease: 'back.out(1.1)' }, 0)
      .from(hero.querySelectorAll('.hero-copy > *'), { y: 18, opacity: 0, duration: 0.5, stagger: 0.08, clearProps: 'all' }, 0.15)
      .from(hero.querySelectorAll('.hc-paw'), { scale: 0, transformOrigin: '50% 0%', duration: 0.28, stagger: 0.1, ease: 'back.out(1.8)' }, 0.42)
      .from(hero.querySelector('.hc-head'), { y: 195, duration: 0.55, ease: 'back.out(1.3)' }, 0.62)
      .add(twitch(ears[1]), 1.1);
  }

  /* 眨眼、抖耳朵：每 4 到 7 秒隨機一次，離開畫面就暫停 */
  function idle(eyes, ears) {
    var wait;
    function next() {
      wait = gsap.delayedCall(gsap.utils.random(4, 7), function () {
        if (Math.random() < 0.6) blink(eyes); else twitch(gsap.utils.random(ears));
        next();
      });
    }
    next();
    return function (on) { wait.paused(!on); };
  }

  /* 瞳孔跟著游標；指到「開始囤罐」時盯著按鈕，瞳孔放大 */
  function gaze(hero, svg, pupils, cta) {
    var toX = gsap.quickTo(pupils, 'x', { duration: 0.45, ease: 'power3' });
    var toY = gsap.quickTo(pupils, 'y', { duration: 0.45, ease: 'power3' });
    function look(x, y) {
      var b = svg.getBoundingClientRect(), k = b.width / 440;
      var dx = x - (b.left + 220 * k), dy = y - (b.top + 125 * k), d = Math.hypot(dx, dy) || 1, pull = Math.min(d / 260, 1);
      toX(dx / d * 9 * pull);
      toY(dy / d * 4 * pull - 2);
    }
    function move(e) {
      if (cta.matches(':hover')) { var c = cta.getBoundingClientRect(); look(c.left + c.width / 2, c.top + c.height / 2); } else look(e.clientX, e.clientY);
    }
    function wide(e) { gsap.to(pupils, { scaleX: e.type === 'mouseenter' ? 1.3 : 1, transformOrigin: '50% 50%', duration: 0.3, overwrite: 'auto' }); }
    function rest() { toX(0); toY(0); }
    window.addEventListener('mousemove', move, { passive: true });
    document.documentElement.addEventListener('mouseleave', rest);
    cta.addEventListener('mouseenter', wide);
    cta.addEventListener('mouseleave', wide);
    return function () {
      window.removeEventListener('mousemove', move);
      document.documentElement.removeEventListener('mouseleave', rest);
      cta.removeEventListener('mouseenter', wide);
      cta.removeEventListener('mouseleave', wide);
    };
  }

  /* 白貓：手往後收 → 拍出去 → 羽毛盪開再慢慢停住 */
  function swat(card) {
    var arm = card.querySelectorAll('.pc-arm'), feather = card.querySelector('.pc-feather'), pupils = card.querySelector('.pc-pupils');
    return gsap.timeline({ paused: true })
      .to(arm, { rotation: -13, svgOrigin: '246 192', duration: 0.28, ease: 'power2.out' }, 0)
      .to(pupils, { x: 3, y: -2, duration: 0.2 }, 0)
      .to(arm, { rotation: 9, duration: 0.12, ease: 'power3.in' }, 0.36)
      .to(feather, { rotation: -26, svgOrigin: '424 46', duration: 0.22, ease: 'power2.out' }, 0.45)
      .to(arm, { rotation: 0, duration: 0.6, ease: 'back.out(1.6)' }, 0.55)
      .to(feather, { rotation: 0, duration: 1.7, ease: 'elastic.out(1.1, 0.28)' }, 0.67)
      .to(pupils, { x: 0, y: 0, duration: 0.4 }, 1.3);
  }

  /* 橘貓：睡著時身體慢慢起伏 */
  function breathe(card) {
    return gsap.timeline({ paused: true, repeat: -1, yoyo: true, defaults: { duration: 1.9, ease: 'sine.inOut' } })
      .to(card.querySelector('.bc-body'), { scaleY: 1.055, scaleX: 1.008, svgOrigin: '292 216' }, 0)
      .to(card.querySelector('.bc-head'), { y: -2.5 }, 0.12);
  }

  /* 橘貓：滑過去時睜開一隻眼偷看，離開再閉上 */
  function peek(card) {
    var open = card.querySelector('.bc-open');
    return gsap.timeline({ paused: true })
      .set(card.querySelector('.bc-shut'), { opacity: 0 }, 0.05)
      .set(open, { opacity: 1 }, 0.05)
      .fromTo(open, { scaleY: 0.1, transformOrigin: '50% 50%' }, { scaleY: 1, transformOrigin: '50% 50%', duration: 0.28, ease: 'power2.out' }, 0.05);
  }

  function start() {
    if (!window.gsap) return;
    var mm = gsap.matchMedia();
    var hero = document.querySelector('.hero'), svg = hero.querySelector('.hero-art'), card = document.querySelector('.promo.light'), bed = document.querySelector('.promo.dark');

    mm.add('(prefers-reduced-motion: no-preference)', function () {
      var eyes = gsap.utils.toArray(hero.querySelectorAll('.hc-eye')), ears = [hero.querySelector('.hc-ear-l'), hero.querySelector('.hc-ear-r')];
      entrance(hero, ears);
      var stopHero = watch(svg, 0.2, idle(eyes, ears));

      var hit = swat(card), seen = false;
      function play() { if (!hit.isActive()) hit.restart(); }
      var stopCard = watch(card, 0.6, function (on) { if (on && !seen) { seen = true; play(); } });
      card.addEventListener('mouseenter', play);

      var breath = breathe(bed), eye = peek(bed);
      var stopBed = watch(bed, 0.1, function (on) { breath.paused(!on); });
      function wake() { eye.play(); }
      function doze() { eye.reverse(); }
      bed.addEventListener('mouseenter', wake);
      bed.addEventListener('mouseleave', doze);
      return function () {
        stopHero(); stopCard(); stopBed();
        card.removeEventListener('mouseenter', play);
        bed.removeEventListener('mouseenter', wake);
        bed.removeEventListener('mouseleave', doze);
      };
    });

    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', function () {
      return gaze(hero, svg, hero.querySelectorAll('.hc-pupil'), document.getElementById('hero-cta'));
    });
  }

  return { start: start };
})();
