// Shared behaviour for every page. Page-specific scripts (blog search, contact form, TOC) stay inline in their pages.
(function () {
  var root = document.documentElement;

  // Theme: follows the OS until the visitor picks one (stored as ku-theme; set before paint by the inline <head> snippet)
  var themeBtn = document.getElementById('theme-btn');
  function current() { return root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
  function label() { if (themeBtn) themeBtn.setAttribute('aria-label', current() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); }
  if (themeBtn) {
    label();
    themeBtn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('ku-theme', next); } catch (e) {}
      label();
    });
  }

  // Mobile nav
  var navBtn = document.getElementById('nav-btn'), drawer = document.getElementById('nav-drawer');
  if (navBtn && drawer) {
    navBtn.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      navBtn.classList.toggle('open', open);
      navBtn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', function (e) {
      if (!navBtn.contains(e.target) && !drawer.contains(e.target)) {
        drawer.classList.remove('open'); navBtn.classList.remove('open'); navBtn.setAttribute('aria-expanded', false);
      }
    });
  }

  // Copy buttons on code blocks
  document.querySelectorAll('.codeblock').forEach(function (block) {
    if (block.parentNode.classList.contains('codeblock-wrap')) return;
    var wrap = document.createElement('div');
    wrap.className = 'codeblock-wrap';
    block.parentNode.insertBefore(wrap, block);
    wrap.appendChild(block);
    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      var pre = block.querySelector('pre');
      navigator.clipboard.writeText(pre ? pre.innerText : block.innerText).then(function () {
        btn.textContent = 'Copied'; btn.classList.add('copied');
        setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
      });
    });
    wrap.appendChild(btn);
  });

  // Share strip on articles: URL comes from <link rel="canonical">, so no per-page script is needed
  var canon = document.querySelector('link[rel="canonical"]');
  var url = canon ? canon.href : location.href;
  var shareLi = document.getElementById('share-li');
  if (shareLi) shareLi.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url);
  var copyLink = document.getElementById('copy-link');
  if (copyLink) copyLink.addEventListener('click', function () {
    navigator.clipboard.writeText(url).then(function () {
      copyLink.textContent = 'Link copied';
      setTimeout(function () { copyLink.textContent = 'Copy link'; }, 2000);
    });
  });

  // Reading progress (article pages have #reading-progress)
  var bar = document.getElementById('reading-progress');
  if (bar) window.addEventListener('scroll', function () {
    var d = root.scrollHeight - innerHeight;
    bar.style.width = (d > 0 ? scrollY / d * 100 : 0) + '%';
  }, { passive: true });
})();
