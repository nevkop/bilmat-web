/* BİLMAT tanıtım sayfası — hafif etkileşimler (bağımlılık yok). */
(function () {
  'use strict';

  /* ---- Sürüm bilgisi ----
     Sayfa açılınca son sürüm GitHub'dan (nevkop/bilmat-surumler, "Latest") okunur.
     Okunamazsa (internet yok / GitHub sınırı) aşağıdaki yedek değerler kalır. */
  var SURUM = '0.2.10';
  var BOYUT = '163 MB';
  var DEPO = 'https://github.com/nevkop/bilmat-surumler/releases';
  var API = 'https://api.github.com/repos/nevkop/bilmat-surumler/releases/latest';

  var $ = function (s, k) { return (k || document).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };

  function surumYaz(surum, boyut, dosya) {
    $$('[data-surum]').forEach(function (e) { e.textContent = surum; });
    $$('[data-boyut]').forEach(function (e) { e.textContent = boyut; });
    $$('[data-indir-dosya]').forEach(function (a) { a.href = dosya; });
  }
  surumYaz(SURUM, BOYUT, DEPO + '/download/v' + SURUM + '/BILMAT-Kurulum-' + SURUM + '.exe');

  function surumIsle(d) {
    var exe = (d.assets || []).filter(function (a) { return /^BILMAT-Kurulum-[\d.]+\.exe$/.test(a.name); })[0];
    var surum = String(d.tag_name || '').replace(/^v/, '');
    if (!exe || !/^\d+(\.\d+)+$/.test(surum) || !/^https:\/\/github\.com\//.test(exe.browser_download_url)) return;
    surumYaz(surum, Math.round(exe.size / 1048576) + ' MB', exe.browser_download_url);
  }
  try {
    var onbellek = JSON.parse(sessionStorage.getItem('bilmat-surum') || 'null');
    if (onbellek) surumIsle(onbellek);
    else if (window.fetch) {
      fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d) return;
          var az = { tag_name: d.tag_name, assets: (d.assets || []).map(function (a) { return { name: a.name, size: a.size, browser_download_url: a.browser_download_url }; }) };
          try { sessionStorage.setItem('bilmat-surum', JSON.stringify(az)); } catch (e) {}
          surumIsle(az);
        })['catch'](function () {});
    }
  } catch (e) {}
  $$('[data-yil]').forEach(function (e) { e.textContent = String(Math.max(2026, new Date().getFullYear())); });

  /* Telefon / tablet: kurulum dosyası yerine bağlantıyı kopyalama notu */
  var dokunmatik = (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(max-width: 767px)').matches) && !/Windows NT/i.test(navigator.userAgent);
  if (dokunmatik) $$('[data-mobil-not]').forEach(function (e) { e.classList.remove('hidden'); });

  /* ---- Bildirim ---- */
  var bildirim = $('#bildirim'), bTimer;
  function bildir(metin) {
    bildirim.textContent = metin;
    bildirim.classList.remove('opacity-0', 'translate-y-4');
    clearTimeout(bTimer);
    bTimer = setTimeout(function () { bildirim.classList.add('opacity-0', 'translate-y-4'); }, 2200);
  }

  /* ---- Panoya kopyala ---- */
  function kopyala(metin) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(metin);
    return new Promise(function (ok, hata) {
      var t = document.createElement('textarea');
      t.value = metin; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy') ? ok() : hata(); } catch (e) { hata(e); }
      document.body.removeChild(t);
    });
  }
  $$('[data-kopyala]').forEach(function (b) {
    b.addEventListener('click', function () {
      var m = b.getAttribute('data-kopyala');
      kopyala(m).then(function () { bildir('Kopyalandı: ' + m); }, function () { bildir(m); });
    });
  });

  /* ---- Üst menü: kaydırınca alt çizgi, mobil menü ---- */
  var ust = $('#ust');
  function golge() { ust.classList.toggle('border-slate-200', window.scrollY > 8); ust.classList.toggle('shadow-sm', window.scrollY > 8); }
  window.addEventListener('scroll', golge, { passive: true }); golge();

  var menuBtn = $('#menu-ac'), menu = $('#mobil-menu');
  function menuKapat() { menu.classList.add('hidden'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var acik = menu.classList.toggle('hidden') === false;
    menuBtn.setAttribute('aria-expanded', String(acik));
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', menuKapat); });

  /* ---- Ekran sekmeleri ---- */
  $$('[data-galeri]').forEach(function (g) {
    var sekmeler = $$('[data-sekme]', g), paneller = $$('[data-panel]', g);
    function sec(i, odak) {
      sekmeler.forEach(function (s, k) {
        var on = k === i;
        s.setAttribute('aria-selected', String(on));
        s.tabIndex = on ? 0 : -1;
        if (on && odak) { s.focus(); }
        if (on) s.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      });
      paneller.forEach(function (p, k) { p.hidden = k !== i; });
    }
    sekmeler.forEach(function (s, k) {
      s.id = 'sekme-' + k; paneller[k].setAttribute('aria-labelledby', s.id);
      s.addEventListener('click', function () { sec(k); });
      s.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') sec((k + 1) % sekmeler.length, true);
        if (e.key === 'ArrowLeft') sec((k - 1 + sekmeler.length) % sekmeler.length, true);
      });
    });
    sekmeler.forEach(function (s) { s.setAttribute('aria-selected', 'false'); });
    sekmeler[0].setAttribute('aria-selected', 'true');
    paneller.forEach(function (p, k) { p.hidden = k !== 0; });
    sekmeler.forEach(function (s, k) { s.tabIndex = k === 0 ? 0 : -1; });
  });

  /* ---- Pencere (modal) yardımcıları ---- */
  var sonOdak = null;
  function pencereAc(el) {
    sonOdak = document.activeElement;
    el.classList.remove('hidden'); el.classList.add('flex');
    document.documentElement.style.overflow = 'hidden';
    var k = $('[data-kapat]', el); if (k) k.focus();
  }
  function pencereKapat(el) {
    el.classList.add('hidden'); el.classList.remove('flex');
    document.documentElement.style.overflow = '';
    if (sonOdak && sonOdak.focus) sonOdak.focus();
  }

  /* ---- Büyütme (lightbox) ---- */
  var lb = $('#buyutme'), lbResim = $('#buyutme-resim'), lbBaslik = $('#buyutme-baslik'), lbAlan = $('#buyutme-alan');
  var tamBoyut = false;
  function lbSigdir() {
    // Varsayılan: genişliğe sığdır (telefonda kaydırarak okunur). Dokununca tam boyut / sığdır.
    lbResim.style.width = tamBoyut ? (lbResim.naturalWidth + 'px') : '100%';
    lbResim.style.maxWidth = tamBoyut ? 'none' : (lbResim.naturalWidth + 'px');
    lbResim.style.cursor = tamBoyut ? 'zoom-out' : 'zoom-in';
  }
  $$('[data-buyut]').forEach(function (b) {
    b.addEventListener('click', function () {
      tamBoyut = false;
      lbResim.src = b.getAttribute('data-buyut');
      lbResim.alt = (b.querySelector('img') || {}).alt || '';
      lbBaslik.textContent = b.getAttribute('data-baslik') || '';
      lbResim.style.width = '100%';
      pencereAc(lb);
      lbAlan.scrollTop = 0; lbAlan.scrollLeft = 0;
      if (lbResim.complete) lbSigdir(); else lbResim.onload = lbSigdir;
    });
  });
  lbResim.addEventListener('click', function (e) {
    e.stopPropagation();
    var r = lbResim.getBoundingClientRect();
    var oranX = (e.clientX - r.left) / r.width, oranY = (e.clientY - r.top) / r.height;
    tamBoyut = !tamBoyut; lbSigdir();
    if (tamBoyut) { // tıklanan noktayı ortala
      lbAlan.scrollLeft = oranX * lbResim.offsetWidth - lbAlan.clientWidth / 2;
      lbAlan.scrollTop = oranY * lbResim.offsetHeight - lbAlan.clientHeight / 2;
    }
  });
  lbAlan.addEventListener('click', function (e) { if (e.target === lbAlan) pencereKapat(lb); });
  $('[data-kapat]', lb).addEventListener('click', function () { pencereKapat(lb); });

  /* ---- Video ---- */
  var vp = $('#video-pencere'), video = $('#video'), vBaslik = $('#video-baslik');
  function videoKapat() { video.pause(); pencereKapat(vp); }
  function videoAc(src, baslik) {
    if (video.getAttribute('src') !== src) { video.src = src; }
    vBaslik.textContent = baslik || '';
    pencereAc(vp);
    var p = video.play(); if (p && p.catch) p.catch(function () {});
  }
  $$('[data-video-ac]').forEach(function (b) {
    b.addEventListener('click', function () { videoAc(video.getAttribute('data-src'), 'Bir dakikada BİLMAT'); });
  });
  $$('[data-video]').forEach(function (b) {
    b.addEventListener('click', function () { videoAc(b.getAttribute('data-video'), b.getAttribute('data-baslik')); });
  });
  vp.addEventListener('click', function (e) { if (e.target === vp) videoKapat(); });
  $('[data-kapat]', vp).addEventListener('click', videoKapat);

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!lb.classList.contains('hidden')) pencereKapat(lb);
    if (!vp.classList.contains('hidden')) videoKapat();
    if (!menu.classList.contains('hidden')) menuKapat();
  });
})();
