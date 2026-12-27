// Dark mode toggle — the initial theme is set in <head> before paint to avoid flash
const themeToggles = document.querySelectorAll('.theme-icon-btn');
if (themeToggles.length) {
  const root = document.documentElement;
  let themeTimer;
  const syncAria = () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    themeToggles.forEach(btn => btn.setAttribute('aria-checked', isDark));
  };
  syncAria();
  themeToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.classList.add('theme-transition');
      root.setAttribute('data-theme', next);
      syncAria();
      try { localStorage.setItem('theme', next); } catch (e) {}
      clearTimeout(themeTimer);
      themeTimer = setTimeout(() => root.classList.remove('theme-transition'), 500);
    });
  });
}

// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');
const iconMenu = document.getElementById('icon-menu');
const iconClose = document.getElementById('icon-close');

hamburger?.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  iconMenu.style.display = isOpen ? 'none' : 'block';
  iconClose.style.display = isOpen ? 'block' : 'none';
});

// Close mobile nav on link click
mobileNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    iconMenu.style.display = 'block';
    iconClose.style.display = 'none';
  });
});

// Fade-up on scroll. Only elements that start below the first screen are
// hidden and revealed: anything already in view at load is left alone, so the
// top of a page never shows up washed out while it fades in. Skipped entirely
// for visitors who ask for reduced motion.
const fadeEls = [...document.querySelectorAll('.fade-up')]
  .filter(el => el.getBoundingClientRect().top > window.innerHeight);
if (fadeEls.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      observer.unobserve(el);
      el.classList.replace('fade-pending', 'fade-revealing');
      // Drop the transition once done, so it doesn't override the element's
      // own (e.g. an article card's hover lift).
      const done = (e) => {
        if (e.target !== el) return; // a child's transition bubbling up
        el.classList.remove('fade-revealing');
        el.removeEventListener('transitionend', done);
      };
      el.addEventListener('transitionend', done);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => { el.classList.add('fade-pending'); observer.observe(el); });
}

// RSS button: offer to open the feed in the reader app installed on the device.
// A page cannot tell which apps are installed, so it hands the feed to the
// system with the feed: scheme (the OS or browser asks "open in <app>?" if
// something handles it) and keeps every other way one click away: web readers,
// copying the address, and the raw feed. Without JavaScript the button is a
// plain link to the raw feed.
(() => {
  const trigger = document.querySelector('[data-rss-open]');
  const dialog = document.getElementById('rss-dialog');
  if (!trigger || !dialog || typeof dialog.showModal !== 'function') return;
  const $ = (id) => document.getElementById(id);
  // The feed is whichever language is ticked; the page's own is ticked first.
  const radios = dialog.querySelectorAll('input[name="rss-lang"]');
  const chosen = () => (dialog.querySelector('input[name="rss-lang"]:checked') || radios[0]).value;
  const point = () => {
    const feed = chosen();
    const enc = encodeURIComponent(feed);
    $('rss-open-app').href = 'feed:' + feed;
    $('rss-feedly').href = 'https://feedly.com/i/subscription/feed/' + enc;
    $('rss-inoreader').href = 'https://www.inoreader.com/?add_feed=' + enc;
    $('rss-newsblur').href = 'https://www.newsblur.com/?url=' + enc;
    $('rss-raw').href = feed;
  };
  radios.forEach((r) => r.addEventListener('change', () => { $('rss-hint').hidden = true; point(); }));
  point();

  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    $('rss-hint').hidden = true;
    dialog.showModal();
  });
  $('rss-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  // If the page is still in front a moment after the click, nothing took the link.
  $('rss-open-app').addEventListener('click', () => {
    let left = false;
    const gone = () => { left = true; };
    addEventListener('blur', gone, { once: true });
    document.addEventListener('visibilitychange', gone, { once: true });
    setTimeout(() => { if (!left) $('rss-hint').hidden = false; }, 1500);
  });

  $('rss-copy').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const label = btn.textContent;
    try {
      await navigator.clipboard.writeText(chosen());
      btn.textContent = btn.dataset.copied;
      setTimeout(() => { btn.textContent = label; }, 2000);
    } catch (err) {
      window.prompt(label, chosen());
    }
  });
})();
