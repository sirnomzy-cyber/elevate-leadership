/* =========================================================
   ELEVATE LEADERSHIP ACADEMY — Funnel Interactions
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Loader ---------- */
  var loader = document.querySelector('.loader');
  if (loader) {
    window.addEventListener('load', function () {
      setTimeout(function () { loader.classList.add('is-hidden'); }, 250);
    });
    // fallback in case load already fired
    setTimeout(function () { loader.classList.add('is-hidden'); }, 1200);
  }

  /* ---------- Sticky nav + scroll progress ---------- */
  var nav = document.querySelector('.nav');
  var progress = document.querySelector('.scroll-progress');
  var floatingApply = document.querySelector('.floating-apply');
  var backToTop = document.querySelector('.back-to-top');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('is-scrolled', y > 40);

    var doc = document.documentElement;
    var pct = (y / (doc.scrollHeight - doc.clientHeight)) * 100;
    if (progress) progress.style.width = (isFinite(pct) ? pct : 0) + '%';

    if (floatingApply) floatingApply.classList.toggle('is-visible', y > 700);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 700);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('is-open');
      var open = navLinks.classList.contains('is-open');
      navToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    var counted = new WeakSet();
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !counted.has(entry.target)) {
          counted.add(entry.target);
          animateCounter(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var prefix = el.getAttribute('data-prefix') || '';
    var duration = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progressPct = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progressPct, 3);
      var value = target * eased;
      el.textContent = prefix + (target % 1 === 0 ? Math.floor(value).toLocaleString() : value.toFixed(1)) + suffix;
      if (progressPct < 1) requestAnimationFrame(step);
      else el.textContent = prefix + (target % 1 === 0 ? target.toLocaleString() : target) + suffix;
    }
    requestAnimationFrame(step);
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      item.closest('.faq-list').querySelectorAll('.faq-item').forEach(function (other) {
        other.classList.remove('is-open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('is-open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Testimonials carousel ---------- */
  var track = document.querySelector('.carousel-track');
  if (track) {
    var cards = track.querySelectorAll('.t-card');
    var perView = window.innerWidth < 640 ? 1 : (window.innerWidth < 980 ? 2 : 3);
    var index = 0;
    var prevBtn = document.querySelector('[data-carousel-prev]');
    var nextBtn = document.querySelector('[data-carousel-next]');

    function update() {
      perView = window.innerWidth < 640 ? 1 : (window.innerWidth < 980 ? 2 : 3);
      var maxIndex = Math.max(cards.length - perView, 0);
      index = Math.min(index, maxIndex);
      var cardWidth = cards[0].getBoundingClientRect().width + 24;
      track.style.transform = 'translateX(-' + (index * cardWidth) + 'px)';
    }
    track.style.transition = 'transform .5s ease';
    if (nextBtn) nextBtn.addEventListener('click', function () {
      var maxIndex = Math.max(cards.length - perView, 0);
      index = index >= maxIndex ? 0 : index + 1;
      update();
    });
    if (prevBtn) prevBtn.addEventListener('click', function () {
      var maxIndex = Math.max(cards.length - perView, 0);
      index = index <= 0 ? maxIndex : index - 1;
      update();
    });
    window.addEventListener('resize', update);

    // autoplay
    var autoplay = setInterval(function () {
      if (nextBtn) nextBtn.click();
    }, 6000);
    track.addEventListener('mouseenter', function () { clearInterval(autoplay); });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length > 1) {
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          var navHeight = nav ? nav.offsetHeight : 0;
          var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- Application form validation ---------- */
  var appForm = document.getElementById('application-form');
  if (appForm) {
    appForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      var requiredFields = appForm.querySelectorAll('[required]');
      requiredFields.forEach(function (field) {
        var wrapper = field.closest('.field') || field.closest('.checkbox-row');
        var fieldValid = field.type === 'checkbox' ? field.checked : field.value.trim() !== '';
        if (field.type === 'email' && fieldValid) {
          fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        }
        if (wrapper) wrapper.classList.toggle('has-error', !fieldValid);
        if (!fieldValid) valid = false;
      });
      if (!valid) {
        var firstError = appForm.querySelector('.has-error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      var submitBtn = appForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting…';
      }
      setTimeout(function () {
        window.location.href = 'thank-you.html';
      }, 700);
    });

    appForm.querySelectorAll('input, textarea, select').forEach(function (field) {
      field.addEventListener('input', function () {
        var wrapper = field.closest('.field') || field.closest('.checkbox-row');
        if (wrapper) wrapper.classList.remove('has-error');
      });
    });
  }

  /* ---------- Booking confirm (book-call.html) ---------- */
  var confirmBtn = document.getElementById('confirm-appointment');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', function () {
      confirmBtn.innerHTML = '<i class="fa-solid fa-check"></i> Request Sent — We\'ll Confirm by Email';
      confirmBtn.disabled = true;
    });
  }

  /* ---------- Hero "Ascent Line" SVG draw-in ---------- */
  var ascentPath = document.querySelector('.ascent-path');
  if (ascentPath) {
    var len = ascentPath.getTotalLength();
    ascentPath.style.strokeDasharray = len;
    ascentPath.style.strokeDashoffset = len;
    requestAnimationFrame(function () {
      ascentPath.style.transition = 'stroke-dashoffset 2.2s cubic-bezier(.16,.84,.44,1) .3s';
      ascentPath.style.strokeDashoffset = '0';
    });
  }

});
