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

  /* ── English / Arabic switch ── */
  var TEXT = {
    en: {
      pageTitle: 'Cyber Shot — Download for Windows & Android',
      navDownload: 'Download', navFeatures: 'Features', navWeapons: 'Weapons', playFree: 'PLAY FREE',
      chip: '⚡ v11 · ENHANCED EDITION',
      heroSub: 'THE FUTURE SHOOTING GAME',
      heroAr: 'لعبة الشوت المستقبلية',
      heroDesc: 'Aim, fire, reload. Hit the targets, keep your streak alive and climb the waves. Bosses, power-ups and 13 weapons are waiting.',
      btnWindows: 'WINDOWS', btnAndroid: 'ANDROID',
      factFree: 'FREE', factOffline: 'OFFLINE PLAY', factLangs: 'AR / EN',
      tagRapid: '🔥 RAPID FIRE!', tagBomb: '💣 BOMB!',
      statWeapons: 'WEAPONS', statModes: 'GAME MODES', statBosses: 'BOSSES', statBadges: 'BADGES', statPlayers: 'PLAYERS',
      dlKicker: '// GET THE GAME', dlTitle: 'DOWNLOAD <span>CYBER SHOT</span>',
      dlLead: 'Pick your platform. Both versions are the same game.',
      winTitle: 'WINDOWS', winReq: 'Windows 10 / 11 · 64-bit',
      winDesc: 'Install the game with the setup file, or run the single file without install.',
      btnSetup: 'DOWNLOAD SETUP (.EXE)', btnPortable: 'PORTABLE (.EXE) · NO INSTALL',
      winStep1: 'Open the file you downloaded.',
      winStep2: 'If Windows shows a blue warning, click <b>More info</b>, then <b>Run anyway</b>.',
      winStep3: 'Start the game from the new shortcut or file.',
      androidTitle: 'ANDROID', androidReq: 'Android 7.0 and newer',
      androidDesc: 'Tap the targets with your finger. The gun reloads by itself.',
      btnApk: 'DOWNLOAD APK',
      androidStep1: 'Open the APK file you downloaded.',
      androidStep2: 'If the phone asks, allow installs from this source in Settings.',
      androidStep3: 'Install, then open <b>Cyber Shot</b>.',
      featKicker: '// WHY PLAY', featTitle: 'GAME <span>FEATURES</span>',
      f1t: '8 GAME MODES', f1d: 'Classic, Blitz, Endless, Survival, Zen, Hardcore, Time Attack and Boss Rush.',
      f2t: '13 WEAPONS', f2d: 'From the Pistol to the Nuke. Each one has its own sound, power and upgrades.',
      f3t: '5 SKILLS', f3d: 'Slow-Mo, Rapid Fire, Auto-Aim, Shield and Bomb. Use them when the wave gets hard.',
      f4t: 'BOSS FIGHTS', f4d: '5 boss types with more health each wave. Boss Rush gives you one in every wave.',
      f5t: '2 PLAYERS', f5d: 'Two players on one device, or an online match with a 5-letter room code.',
      f6t: 'BADGES & RANKS', f6d: '12 badges, daily challenges, a lucky wheel, loot boxes and the Royal Pass.',
      f7t: 'COMBO & STREAKS', f7d: 'Hit targets without a miss. Your score goes up to ×4 with a long streak.',
      f8t: 'ARABIC & ENGLISH', f8d: 'Full Arabic and English text, with a guide that fits your phone or your PC.',
      wepKicker: '// YOUR ARSENAL', wepTitle: 'CHOOSE YOUR <span>WEAPON</span>',
      w1n: 'PISTOL', w1d: 'Default · accurate', w2n: 'SHOTGUN', w2d: 'High damage',
      w3n: 'SMG', w3d: 'Fast and many shots', w4n: 'SNIPER', w4d: 'One shot is enough',
      w5n: 'LASER', w5d: 'No reload wait', w6n: 'ROCKET', w6d: 'Big explosion',
      w7n: 'PLASMA', w7d: 'Hits many targets', w8n: 'MINIGUN', w8d: 'Non-stop barrage',
      w9n: 'THUNDER', w9d: 'Electric bolt', w10n: 'FREEZE', w10d: 'Stops the targets',
      w11n: 'NUKE', w11d: 'Clears the room', w12n: 'DRAGON', w12d: 'Burns every target',
      w13n: 'RAILGUN', w13d: 'Pierces everything',
      ctaTitle: 'READY TO <span>SHOOT?</span>', ctaBtn: 'DOWNLOAD NOW',
      footer: '© 2026 Cyber Shot · The Future Shooting Game',
      missing: 'This file is not on the site yet.'
    },
    ar: {
      pageTitle: 'سايبر شوت — حمّل اللعبة للكمبيوتر والأندرويد',
      navDownload: 'التحميل', navFeatures: 'المميزات', navWeapons: 'الأسلحة', playFree: 'العب مجاناً',
      chip: '⚡ v11 · النسخة المحسّنة',
      heroSub: 'لعبة الشوت المستقبلية',
      heroAr: 'THE FUTURE SHOOTING GAME',
      heroDesc: 'صوّب، أطلق، وأعد التلقيم. أصب الأهداف، حافظ على سلسلة إصاباتك، وتقدّم بين الموجات. الزعماء والقوى الخاصة و13 سلاحاً بانتظارك.',
      btnWindows: 'ويندوز', btnAndroid: 'أندرويد',
      factFree: 'مجاني', factOffline: 'لعب بدون إنترنت', factLangs: 'عربي / إنجليزي',
      tagRapid: '🔥 إطلاق سريع!', tagBomb: '💣 قنبلة!',
      statWeapons: 'سلاح', statModes: 'أطوار لعب', statBosses: 'زعماء', statBadges: 'شارة', statPlayers: 'لاعبين',
      dlKicker: '// احصل على اللعبة', dlTitle: 'حمّل <span>سايبر شوت</span>',
      dlLead: 'اختر جهازك. النسختان نفس اللعبة.',
      winTitle: 'ويندوز', winReq: 'ويندوز 10 / 11 · 64 بت',
      winDesc: 'ثبّت اللعبة بملف التثبيت، أو شغّل الملف المباشر بدون تثبيت.',
      btnSetup: 'تحميل ملف التثبيت (.EXE)', btnPortable: 'نسخة محمولة (.EXE) · بدون تثبيت',
      winStep1: 'افتح الملف الذي حمّلته.',
      winStep2: 'إذا ظهر تحذير أزرق من ويندوز، اضغط <b>مزيد من المعلومات</b> ثم <b>التشغيل على أي حال</b>.',
      winStep3: 'ابدأ اللعبة من الاختصار الجديد أو من الملف.',
      androidTitle: 'أندرويد', androidReq: 'أندرويد 7.0 وأحدث',
      androidDesc: 'المس الأهداف بإصبعك. السلاح يعيد التلقيم تلقائياً.',
      btnApk: 'تحميل ملف APK',
      androidStep1: 'افتح ملف APK الذي حمّلته.',
      androidStep2: 'إذا طلب الهاتف، اسمح بالتثبيت من هذا المصدر في الإعدادات.',
      androidStep3: 'ثبّت اللعبة ثم افتح <b>سايبر شوت</b>.',
      featKicker: '// لماذا تلعب', featTitle: '<span>مميزات</span> اللعبة',
      f1t: '8 أطوار لعب', f1d: 'كلاسيك، بليتز، بلا نهاية، البقاء، زن، هاردكور، تايم أتاك، وهجوم الزعماء.',
      f2t: '13 سلاحاً', f2d: 'من المسدس إلى القنبلة النووية. لكل سلاح صوته وقوته وترقياته.',
      f3t: '5 مهارات', f3d: 'تبطيء الزمن، إطلاق سريع، تصويب تلقائي، درع، وقنبلة. استخدمها عندما تصعب الموجة.',
      f4t: 'معارك الزعماء', f4d: '5 أنواع من الزعماء بصحة أكبر في كل موجة. طور هجوم الزعماء يعطيك زعيماً في كل موجة.',
      f5t: 'لاعبان', f5d: 'لاعبان على جهاز واحد، أو مباراة أونلاين بكود غرفة من 5 أحرف.',
      f6t: 'شارات ورتب', f6d: '12 شارة، تحديات يومية، عجلة حظ، صناديق جوائز، ورويال باس.',
      f7t: 'كومبو وسلاسل', f7d: 'أصب الأهداف بدون خطأ. نقاطك تتضاعف حتى ×4 مع سلسلة طويلة.',
      f8t: 'عربي وإنجليزي', f8d: 'نصوص كاملة بالعربية والإنجليزية، ودليل يختلف بين الهاتف والكمبيوتر.',
      wepKicker: '// ترسانتك', wepTitle: 'اختر <span>سلاحك</span>',
      w1n: 'مسدس', w1d: 'الافتراضي · دقيق', w2n: 'شوتجن', w2d: 'ضرر عالي',
      w3n: 'رشاش', w3d: 'سريع وطلقات كثيرة', w4n: 'قناصة', w4d: 'طلقة واحدة تكفي',
      w5n: 'ليزر', w5d: 'بدون انتظار التلقيم', w6n: 'صاروخ', w6d: 'انفجار كبير',
      w7n: 'بلازما', w7d: 'يصب عدة أهداف', w8n: 'ميني جن', w8d: 'وابل بلا توقف',
      w9n: 'صاعقة', w9d: 'شرارة كهربائية', w10n: 'تجميد', w10d: 'يوقف الأهداف',
      w11n: 'نووي', w11d: 'يمسح الساحة', w12n: 'تنين', w12d: 'يحرق كل هدف',
      w13n: 'ريل جن', w13d: 'يخترق كل شيء',
      ctaTitle: 'جاهز <span>للإطلاق؟</span>', ctaBtn: 'حمّل الآن',
      footer: '© 2026 سايبر شوت · لعبة الشوت المستقبلية',
      missing: 'هذا الملف غير موجود على الموقع بعد.'
    }
  };
  var langBtn = document.getElementById('langBtn');
  function setLang(lang) {
    if (!TEXT[lang]) lang = 'en';
    var t = TEXT[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.pageTitle;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (t[k]) el.innerHTML = t[k];
      if (k === 'heroAr') el.setAttribute('lang', lang === 'ar' ? 'en' : 'ar');
    });
    if (langBtn) {
      langBtn.textContent = lang === 'ar' ? 'English' : 'العربية';
      langBtn.setAttribute('lang', lang === 'ar' ? 'en' : 'ar');
      langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'Switch to Arabic');
    }
    try { localStorage.setItem('cs-lang', lang); } catch (e) { /* private mode */ }
  }
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      setLang(document.documentElement.lang === 'ar' ? 'en' : 'ar');
    });
    var saved = null;
    try { saved = localStorage.getItem('cs-lang'); } catch (e) { /* private mode */ }
    if (!saved) saved = (navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
    setLang(saved);
  }
})();
