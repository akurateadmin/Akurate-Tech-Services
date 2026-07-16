/* ==========================================================================
   AKURATE TECH SERVICES — NAVIGATION.JS
   Handles: sticky header, mobile menu, active link state, smooth scroll
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initStickyHeader();
    initMobileMenu();
    setActiveNavLink();
    initSmoothScroll();
  });

  /**
   * Adds a shadow/background change to the header once the page
   * has been scrolled past a small threshold.
   */
  function initStickyHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    var SCROLL_THRESHOLD = 12;

    function handleScroll() {
      if (window.scrollY > SCROLL_THRESHOLD) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    // Run once on load in case the page is loaded mid-scroll (e.g. refresh)
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  /**
   * Controls the mobile hamburger menu: toggling open/closed state,
   * syncing aria-expanded for screen readers, closing on link click,
   * closing on outside click, and closing on Escape key.
   */
  function initMobileMenu() {
    var toggle = document.querySelector('.nav-toggle');
    var menu = document.querySelector('.nav-menu');

    if (!toggle || !menu) return;

    function openMenu() {
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    function toggleMenu() {
      var isOpen = menu.classList.contains('is-open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    toggle.addEventListener('click', toggleMenu);

    // Close menu when a nav link is clicked (mobile UX expectation)
    menu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', function (event) {
      var isClickInsideMenu = menu.contains(event.target);
      var isClickOnToggle = toggle.contains(event.target);

      if (!isClickInsideMenu && !isClickOnToggle && menu.classList.contains('is-open')) {
        closeMenu();
      }
    });

    // Close menu on Escape key press
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });

    // Close menu automatically if viewport is resized to desktop width
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && menu.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  /**
   * Highlights the nav link that matches the current page URL by
   * comparing the pathname's filename against each link's href.
   */
  function setActiveNavLink() {
    var currentPath = window.location.pathname.split('/').pop() || 'index.html';
    var navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(function (link) {
      var linkPath = link.getAttribute('href');
      if (!linkPath) return;

      linkPath = linkPath.split('/').pop();

      // Treat empty path and index.html as equivalent
      var normalizedCurrent = currentPath === '' ? 'index.html' : currentPath;
      var normalizedLink = linkPath === '' ? 'index.html' : linkPath;

      if (normalizedLink === normalizedCurrent) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Enables smooth scrolling for same-page anchor links (e.g. href="#services").
   * Accounts for the sticky header height via CSS scroll-margin-top,
   * already defined globally in style.css.
   */
  function initSmoothScroll() {
    var anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');

    anchorLinks.forEach(function (link) {
      link.addEventListener('click', function (event) {
        var targetId = link.getAttribute('href').slice(1);
        var targetEl = document.getElementById(targetId);

        if (!targetEl) return;

        event.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Move focus to the target for keyboard/screen reader users
        targetEl.setAttribute('tabindex', '-1');
        targetEl.focus({ preventScroll: true });
      });
    });
  }

})();