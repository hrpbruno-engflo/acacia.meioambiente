document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Hero carousel (auto-advancing crossfade, pauses if reduced motion is preferred)
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('.hero-dots button');
  if (slides.length > 1) {
    var current = 0;
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(i) {
      slides.forEach(function (s, idx) { s.classList.toggle('is-active', idx === i); });
      dots.forEach(function (d, idx) { d.classList.toggle('is-active', idx === i); });
      current = i;
    }

    dots.forEach(function (d, idx) {
      d.addEventListener('click', function () { show(idx); resetTimer(); });
    });

    var timer;
    function resetTimer() {
      if (prefersReducedMotion) return;
      clearInterval(timer);
      timer = setInterval(function () { show((current + 1) % slides.length); }, 5500);
    }
    resetTimer();
  }

  // Reveal-on-scroll. Elements are fully visible by default (see CSS) — only
  // opt into the hidden "pending" state right before we start observing them,
  // so a slow/blocked/broken script can never leave content invisible.
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) {
      el.classList.add('reveal-pending');
      observer.observe(el);
    });
  }
});
