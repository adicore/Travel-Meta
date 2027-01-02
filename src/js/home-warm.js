/* ==========================================================================
   TravelMeta — Home "Warm Sunset" v2.2 (index-warm.html)
   Motion tambahan yang tidak mengubah main.js / index2.js:
   - stagger .scroll-reveal (70ms, maks 6 item per kelompok)
   - count-up angka statistik sekali (900ms) + hormati reduced-motion
   - back-to-top muncul setelah 400px, klik 450ms (instan saat reduced-motion)
   - hero autoplay 5s + tombol jeda/putar, berhenti setelah interaksi manual,
     mati total pada reduced-motion, zoom halus slide baru
   ========================================================================== */
(function () {
  'use strict';

  function init() {
    var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

    function prefersReduced() {
      return !!(reduceQuery && reduceQuery.matches);
    }

    /* -------------------------------------------------------------------
       1. Stagger scroll-reveal: hanya antar .scroll-reveal bersaudara
       ------------------------------------------------------------------- */
    var revealGroups = new Map();
    Array.prototype.forEach.call(document.querySelectorAll('.scroll-reveal'), function (el) {
      var parent = el.parentElement;
      if (!parent) return;
      if (!revealGroups.has(parent)) revealGroups.set(parent, 0);
      var index = revealGroups.get(parent);
      revealGroups.set(parent, index + 1);
      el.style.setProperty('--reveal-delay', ((index % 6) * 70) + 'ms');
    });

    /* -------------------------------------------------------------------
       2. Count-up statistik (sekali saat masuk viewport)
       ------------------------------------------------------------------- */
    function parseCounter(text) {
      var match = text.trim().match(/^([\d.,]+)(.*)$/);
      if (!match) return null;
      var numPart = match[1];
      var suffix = match[2] || '';
      var hasComma = numPart.indexOf(',') !== -1;
      var value = parseFloat(numPart.replace(/,/g, ''));
      if (!isFinite(value)) return null;
      var decimals = numPart.indexOf('.') !== -1 ? numPart.split('.')[1].length : 0;
      return { value: value, suffix: suffix, decimals: decimals, hasComma: hasComma };
    }

    function formatCounter(current, info) {
      var formatted = info.hasComma
        ? current.toLocaleString('en-US', { minimumFractionDigits: info.decimals, maximumFractionDigits: info.decimals })
        : current.toFixed(info.decimals);
      return formatted + info.suffix;
    }

    function animateCounter(el) {
      if (el.dataset.countDone === '1') return;
      el.dataset.countDone = '1';
      var info = parseCounter(el.textContent || '');
      if (!info || info.value <= 0 || prefersReduced()) return;

      var original = el.textContent;
      var duration = 900;
      var start = null;

      function frame(now) {
        if (prefersReduced()) {
          el.textContent = original;
          return;
        }
        if (start === null) start = now;
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatCounter(info.value * eased, info);
        if (progress < 1) {
          window.requestAnimationFrame(frame);
        } else {
          el.textContent = original;
        }
      }

      el.textContent = formatCounter(0, info);
      window.requestAnimationFrame(frame);
    }

    var counters = document.querySelectorAll('.about-trust-value, .app-stat-value');
    if (counters.length && 'IntersectionObserver' in window && !prefersReduced()) {
      var counterObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            animateCounter(entry.target);
          }
        });
      }, { threshold: 0.4 });
      Array.prototype.forEach.call(counters, function (el) { counterObserver.observe(el); });
    }

    /* -------------------------------------------------------------------
       3. Back-to-top: main.js menampilkan mulai 300px; kloning memakai 400px.
       init() berjalan sesudah handler DOMContentLoaded main.js sehingga
       listener ini selalu dieksekusi paling akhir pada tiap event scroll.
       ------------------------------------------------------------------- */
    var backBtn = document.getElementById('backToTopBtn');
    if (backBtn) {
      var syncBackBtn = function () {
        if (window.scrollY <= 400) backBtn.classList.remove('show');
        else backBtn.classList.add('show');
      };
      window.addEventListener('scroll', syncBackBtn, { passive: true });
      window.addEventListener('resize', syncBackBtn);
      window.addEventListener('load', syncBackBtn);
      syncBackBtn();

      /* Klik back-to-top: 450ms ease-out (design v2.2) dan instan pada
         reduced-motion. Capture di document mengalahkan handler main.js. */
      document.addEventListener('click', function (e) {
        if (!e.target || !e.target.closest || !e.target.closest('#backToTopBtn')) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        var startY = window.scrollY || window.pageYOffset || 0;
        if (startY <= 0) return;
        if (prefersReduced()) {
          window.scrollTo(0, 0);
          syncBackBtn();
          return;
        }
        var duration = 450;
        var startTime = null;
        function step(now) {
          if (startTime === null) startTime = now;
          var progress = Math.min((now - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          window.scrollTo(0, Math.round(startY * (1 - eased)));
          if (progress < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
      }, true);
    }

    /* -------------------------------------------------------------------
       4. Hero: autoplay 5s + tombol jeda/putar, berhenti setelah interaksi
          manual pertama, mati total pada reduced-motion; zoom halus slide
          baru lewat kelas tm-slide-in (crossfade 550ms diatur CSS).
       ------------------------------------------------------------------- */
    var hero = document.getElementById('heroSlider');
    if (hero) {
      var heroToggle = hero.querySelector('.tm-hero-toggle');
      var heroCarousel = null;
      var heroPlaying = true;

      var getHeroCarousel = function () {
        if (!heroCarousel && window.bootstrap && window.bootstrap.Carousel) {
          heroCarousel = window.bootstrap.Carousel.getOrCreateInstance(hero);
        }
        return heroCarousel;
      };

      var paintHeroToggle = function () {
        if (!heroToggle) return;
        var playing = heroPlaying && !prefersReduced();
        heroToggle.hidden = prefersReduced();
        var icon = heroToggle.querySelector('i');
        if (icon) icon.className = 'bi ' + (playing ? 'bi-pause-fill' : 'bi-play-fill');
        var label = playing ? 'Jeda slideshow' : 'Putar slideshow';
        heroToggle.setAttribute('aria-label', label);
        heroToggle.setAttribute('title', label);
        heroToggle.setAttribute('aria-pressed', playing ? 'false' : 'true');
      };

      var stopHeroAutoplay = function () {
        heroPlaying = false;
        hero.removeAttribute('data-bs-ride');
        var carousel = getHeroCarousel();
        if (carousel) {
          if (carousel._config) carousel._config.ride = false;
          carousel.pause();
        }
        paintHeroToggle();
      };

      var startHeroAutoplay = function () {
        if (prefersReduced()) return;
        heroPlaying = true;
        var carousel = getHeroCarousel();
        if (carousel) {
          if (carousel._config) {
            carousel._config.ride = 'carousel';
            carousel._config.interval = 5000;
          }
          carousel.cycle();
        }
        paintHeroToggle();
      };

      if (prefersReduced()) {
        hero.removeAttribute('data-bs-ride');
        heroPlaying = false;
      } else if (!hero.getAttribute('data-bs-ride')) {
        hero.setAttribute('data-bs-ride', 'carousel');
      }

      if (heroToggle) {
        heroToggle.addEventListener('click', function () {
          if (prefersReduced()) return;
          if (heroPlaying) stopHeroAutoplay();
          else startHeroAutoplay();
        });
      }

      Array.prototype.forEach.call(hero.querySelectorAll('.carousel-control-prev, .carousel-control-next, .carousel-indicators [data-bs-target]'), function (control) {
        control.addEventListener('click', function () {
          stopHeroAutoplay();
        });
      });

      paintHeroToggle();

      window.addEventListener('load', function () {
        if (prefersReduced()) stopHeroAutoplay();
        else paintHeroToggle();
      });

      if (reduceQuery && typeof reduceQuery.addEventListener === 'function') {
        reduceQuery.addEventListener('change', function () {
          if (reduceQuery.matches) stopHeroAutoplay();
          else paintHeroToggle();
        });
      }

      hero.addEventListener('slid.bs.carousel', function () {
        var active = hero.querySelector('.carousel-item.active');
        Array.prototype.forEach.call(hero.querySelectorAll('.carousel-item'), function (item) {
          item.classList.remove('tm-slide-in');
        });
        if (!active || prefersReduced()) return;
        void active.offsetWidth;
        active.classList.add('tm-slide-in');
      });
    }

    /* Jika reduced-motion diaktifkan saat halaman terbuka, hentikan animasi
       angka yang belum selesai dan biarkan teks final tampil. */
    if (reduceQuery && typeof reduceQuery.addEventListener === 'function') {
      reduceQuery.addEventListener('change', function () {
        if (!reduceQuery.matches) return;
        Array.prototype.forEach.call(counters, function (el) {
          if (el.dataset.countDone === '1') return;
          el.dataset.countDone = '1';
        });
      });
    }
  }

  /* Selalu daftar lewat DOMContentLoaded agar init berjalan sesudah handler
     main.js/index2.js (keduanya defer + DOMContentLoaded), sehingga listener
     scroll back-to-top milik kloning terpasang paling akhir. */
  if (document.readyState === 'complete') {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})();
