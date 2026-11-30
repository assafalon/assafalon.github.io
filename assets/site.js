(function () {
  // ----- Home page search -----
  var search = document.getElementById('search');
  if (search) {
    var cards = document.querySelectorAll('[data-shelf] .card');
    var shelves = document.querySelectorAll('[data-shelf]');
    var empty = document.getElementById('no-results');
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      cards.forEach(function (c) {
        c.hidden = q && c.dataset.search.indexOf(q) === -1;
      });
      var any = false;
      shelves.forEach(function (s) {
        var visible = s.querySelector('.card:not([hidden])');
        s.hidden = !visible;
        any = any || !!visible;
      });
      empty.hidden = any;
    });
  }

  // ----- All-recipes page filter -----
  var filter = document.getElementById('index-filter');
  if (filter) {
    var groups = document.querySelectorAll('[data-az-group]');
    var azEmpty = document.getElementById('az-empty');
    filter.addEventListener('input', function () {
      var q = filter.value.trim().toLowerCase();
      var any = false;
      groups.forEach(function (g) {
        var shown = 0;
        g.querySelectorAll('li').forEach(function (li) {
          li.hidden = q && li.dataset.search.toLowerCase().indexOf(q) === -1;
          if (!li.hidden) shown++;
        });
        g.hidden = !shown;
        any = any || shown > 0;
      });
      azEmpty.hidden = any;
    });
  }

  // ----- English / Hebrew tabs (remembers your choice) -----
  var tabs = document.querySelectorAll('[data-lang-tab]');
  function showLang(lang) {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset.langTab === lang); });
    document.querySelectorAll('[data-lang-panel]').forEach(function (p) {
      p.hidden = p.dataset.langPanel !== lang;
    });
  }
  if (tabs.length) {
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        showLang(t.dataset.langTab);
        try { localStorage.setItem('recipe-lang', t.dataset.langTab); } catch (e) {}
      });
    });
    try { if (localStorage.getItem('recipe-lang') === 'he') showLang('he'); } catch (e) {}
  }

  // ----- Tap an ingredient or step to cross it off -----
  document.querySelectorAll('.recipe__body li').forEach(function (li) {
    li.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      e.stopPropagation();
      li.classList.toggle('done');
    });
  });

  // ----- Print -----
  var printBtn = document.querySelector('[data-print]');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  // ----- Keep screen on while cooking -----
  var cookBtn = document.querySelector('[data-cook-mode]');
  if (cookBtn && 'wakeLock' in navigator) {
    var lock = null;
    cookBtn.hidden = false;
    var release = function () {
      if (lock) lock.release();
      lock = null;
      cookBtn.setAttribute('aria-pressed', 'false');
    };
    cookBtn.addEventListener('click', function () {
      if (lock) return release();
      navigator.wakeLock.request('screen').then(function (l) {
        lock = l;
        cookBtn.setAttribute('aria-pressed', 'true');
        l.addEventListener('release', function () { lock = null; cookBtn.setAttribute('aria-pressed', 'false'); });
      }).catch(function () {});
    });
  }

  // ----- Step videos -----
  var dialog = document.querySelector('.video-dialog');
  if (dialog) {
    var video = dialog.querySelector('video');
    var title = dialog.querySelector('.video-dialog__title');
    document.querySelectorAll('[data-video]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        title.textContent = btn.dataset.title || '';
        video.src = btn.dataset.video;
        dialog.showModal();
        video.play().catch(function () {});
      });
    });
    dialog.addEventListener('close', function () {
      video.pause();
      video.removeAttribute('src');
      video.load();
    });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
  }
})();
