/* ==========================================================================
   AKURATE TECH SERVICES — SCRIPT.JS
   Handles: scroll-reveal animations, back-to-top button, stat counters,
   lazy image loaded-state, dynamic footer year
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initBackToTop();
    initStatCounters();
    initLazyImageLoadedState();
    setFooterYear();
  });

  /**
   * Uses IntersectionObserver to add the `.is-visible` class to any
   * element with a `.reveal`, `.reveal-left`, `.reveal-right`, or
   * `.reveal-scale` class once it scrolls into the viewport.
   * Falls back to immediately revealing everything if IntersectionObserver
   * isn't supported.
   */
  function initScrollReveal() {
    var revealEls = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale'
    );

    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * Shows a "back to top" button once the user has scrolled down the
   * page, and smooth-scrolls to the top when clicked.
   */
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;

    var SCROLL_THRESHOLD = 400;

    function toggleVisibility() {
      if (window.scrollY > SCROLL_THRESHOLD) {
        btn.classList.add('is-visible');
      } else {
        btn.classList.remove('is-visible');
      }
    }

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /**
   * Animates the numeric statistics in the "Stats" section, counting
   * up from 0 to the target value once they scroll into view.
   * Target value and optional suffix (e.g. "+", "%") are read from
   * data attributes: data-count-to and data-count-suffix.
   */
  function initStatCounters() {
    var counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    var hasAnimated = new WeakSet();

    function animateCounter(el) {
      var target = parseInt(el.getAttribute('data-count-to'), 10) || 0;
      var suffix = el.getAttribute('data-count-suffix') || '';
      var duration = 1400; // ms
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        // Ease-out for a smoother finish
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.floor(eased * target);

        el.textContent = current + suffix;

        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = target + suffix;
        }
      }

      window.requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !hasAnimated.has(entry.target)) {
            hasAnimated.add(entry.target);
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * Adds an `is-loaded` class to lazy-loaded images once their
   * `load` event fires, allowing animations.css to remove the
   * shimmer placeholder background.
   */
  function initLazyImageLoadedState() {
    var lazyImages = document.querySelectorAll('img[loading="lazy"]');

    lazyImages.forEach(function (img) {
      if (img.complete) {
        img.classList.add('is-loaded');
        return;
      }

      img.addEventListener('load', function () {
        img.classList.add('is-loaded');
      });

      img.addEventListener('error', function () {
        img.classList.add('is-loaded');
      });
    });
  }

  /**
   * Injects the current year into any element with the
   * `data-current-year` attribute (used in the footer copyright line).
   */
  function setFooterYear() {
    var yearEls = document.querySelectorAll('[data-current-year]');
    if (!yearEls.length) return;

    var currentYear = new Date().getFullYear();
    yearEls.forEach(function (el) {
      el.textContent = currentYear;
    });
  }

})();