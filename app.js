// Cyber Shot download site: small effects only. No libraries.
(function () {
  document.documentElement.classList.add('js');

  /* ── Star field on the canvas ── */
  var cv = document.getElementById('stars');
  if (cv && cv.getContext) {
    var ctx = cv.getContext('2d');
    var dots = [];
    var COUNT = 70;
    var running = window.matchMedia('(prefers-reduced-motion: reduce)').matches === false;

    function size() {
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
    }
    function make() {
      dots = [];
      for (var i = 0; i < COUNT; i++) {
        dots.push({
          x: Math.random() * cv.width,
          y: Math.random() * cv.height,
          r: Math.random() * 1.8 + 0.4,
          s: Math.random() * 0.35 + 0.08,
          c: Math.random() < 0.25 ? '255,0,110' : (Math.random() < 0.3 ? '0,255,136' : '0,245,255')
        });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        d.y -= d.s;
        if (d.y < -4) { d.y = cv.height + 4; d.x = Math.random() * cv.width; }
        ctx.fillStyle = 'rgba(' + d.c + ',0.7)';
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, 6.2832);
        ctx.fill();
      }
      if (running) requestAnimationFrame(draw);
    }
    size();
    make();
    draw();
    window.addEventListener('resize', function () { size(); make(); });
  }

  /* ── Hero character leans with the mouse ── */
  var art = document.querySelector('.hero-art');
  var char = document.querySelector('.hero-char');
  if (art && char && window.matchMedia('(pointer: fine)').matches) {
    art.addEventListener('mousemove', function (e) {
      var r = art.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      char.style.rotate = (dx * 7).toFixed(2) + 'deg';
      char.style.translate = (dx * 10).toFixed(1) + 'px ' + (dy * 8).toFixed(1) + 'px';
    });
    art.addEventListener('mouseleave', function () {
      char.style.rotate = '';
      char.style.translate = '';
    });
  }

  /* ── Fade sections in on scroll ── */
  var targets = document.querySelectorAll('.feat, .wep, .dl-card, .cta h2');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  /* ── Tell the visitor when a download file is not on the site yet ── */
  var links = document.querySelectorAll('a[data-download]');
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a.classList.contains('is-missing')) {
        e.preventDefault();
        var card = a.closest('.dl-card');
        if (card) card.querySelector('[data-status]').textContent = 'This file is not on the site yet.';
      }
    });
  });
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    links.forEach(function (a) {
      fetch(a.getAttribute('href'), { method: 'HEAD' }).then(function (res) {
        if (res.ok) return;
        a.classList.add('is-missing');
        a.setAttribute('aria-disabled', 'true');
        var card = a.closest('.dl-card');
        if (card) card.querySelector('[data-status]').textContent = '⬆ File not added yet — upload it to the downloads folder.';
      }).catch(function () { /* keep the link as it is */ });
    });
  }
})();
