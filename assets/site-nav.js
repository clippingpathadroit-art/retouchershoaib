(function(){
  var path = (window.location.pathname || '/').replace(/\.html$/, '') || '/';
  if (path !== '/' && path.endsWith('/')) path = path.slice(0, -1);

  var pLower = (window.location.pathname || '').toLowerCase();
  var isDe = (document.documentElement.lang || '').toLowerCase() === 'de' ||
             pLower === '/de' || pLower.indexOf('/de/') === 0;

  // Desktop Services Dropdown ARIA + Click/Escape Support
  document.querySelectorAll('[data-nav-drop]').forEach(function(drop){
    var btn = drop.querySelector('.nav-drop-btn');
    var menu = drop.querySelector('.nav-dd-menu');
    if (!btn || !menu) return;

    function setOpen(v){
      drop.classList.toggle('open', v);
      btn.setAttribute('aria-expanded', v ? 'true' : 'false');
      if (v && menu.classList.contains('nav-mega')) {
        menu.style.left = '';
        var rect = menu.getBoundingClientRect();
        var pad = 16;
        if (rect.right > window.innerWidth - pad) {
          var shift = rect.right - (window.innerWidth - pad);
          var curLeft = parseFloat(getComputedStyle(menu).left) || 0;
          menu.style.left = (curLeft - shift) + 'px';
        }
        rect = menu.getBoundingClientRect();
        if (rect.left < pad) {
          var curL = parseFloat(getComputedStyle(menu).left) || 0;
          menu.style.left = (curL + (pad - rect.left)) + 'px';
        }
      }
    }

    // Split Mega-Menu Tab Switching (Manual Post-Production vs AI Fashion & Product Video)
    var megaTabs = menu.querySelectorAll('[data-svc-tab]');
    var megaPanes = menu.querySelectorAll('[data-svc-pane]');
    function activateMegaTab(key){
      if (!megaTabs.length) return;
      megaTabs.forEach(function(t){
        var isHit = t.getAttribute('data-svc-tab') === key;
        t.classList.toggle('active', isHit);
        t.setAttribute('aria-selected', isHit ? 'true' : 'false');
      });
      megaPanes.forEach(function(p){
        p.classList.toggle('active', p.getAttribute('data-svc-pane') === key);
      });
    }
    megaTabs.forEach(function(t){
      var key = t.getAttribute('data-svc-tab');
      t.addEventListener('mouseenter', function(){ activateMegaTab(key); });
      t.addEventListener('focus', function(){ activateMegaTab(key); });
      t.addEventListener('click', function(e){
        e.preventDefault();
        e.stopPropagation();
        activateMegaTab(key);
      });
    });

    btn.addEventListener('click', function(e){
      e.preventDefault();
      setOpen(!drop.classList.contains('open'));
    });

    document.addEventListener('click', function(e){
      if (!drop.contains(e.target)) {
        setOpen(false);
      }
    });

    drop.addEventListener('mouseenter', function(){ setOpen(true); });
    drop.addEventListener('mouseleave', function(){ setOpen(false); });
    drop.addEventListener('focusin', function(){ setOpen(true); });
    drop.addEventListener('focusout', function(e){
      if (!drop.contains(e.relatedTarget)) setOpen(false);
    });
    drop.addEventListener('keydown', function(e){
      if (e.key === 'Escape') {
        setOpen(false);
        btn.focus();
      }
    });

    // Mark active dropdown item + parent Services / Leistungen link when on service subpages
    var matchedSub = false;
    var activeGroupKey = null;
    menu.querySelectorAll('a').forEach(function(a){
      var href = (a.getAttribute('href') || '').split('#')[0];
      if (href && href !== '/' && href !== '/services' && href !== '/de' && href !== '/de/' && (path === href || path === href.replace(/\/$/, ''))) {
        a.classList.add('cur-sub');
        a.setAttribute('aria-current', 'page');
        matchedSub = true;
        var pane = a.closest('[data-svc-pane]');
        if (pane) activeGroupKey = pane.getAttribute('data-svc-pane');
      } else if ((path === '/services' && href === '/services') || ((path === '/de' || path === '/de/') && (href === '/de' || href === '/de/'))) {
        a.classList.add('cur-sub');
      }
    });
    if (activeGroupKey) {
      activateMegaTab(activeGroupKey);
    }
    if (matchedSub || path === '/services') {
      btn.classList.add('cur');
    }
  });

  // Mobile Slide Drawer (Mounted on <body> so backdrop-filter <header> never clips it)
  var mobBtn = document.getElementById('navMobBtn');
  if (!mobBtn) return;

  var drawer = document.getElementById('mobDrawer');
  if (!drawer) {
    drawer = document.createElement('div');
    drawer.id = 'mobDrawer';
    drawer.className = 'mob-drawer';
    drawer.setAttribute('aria-hidden', 'true');

    if (isDe) {
      drawer.innerHTML =
        '<div class="mob-panel notranslate" translate="no" role="dialog" aria-modal="true" aria-label="Webseitennavigation">' +
          '<div class="mob-top">' +
            '<span class="mob-title">Retoucher Shoaib<sup>&reg;</sup></span>' +
            '<button class="mob-close" id="mobClose" type="button" aria-label="Menü schließen">&times;</button>' +
          '</div>' +
          '<div class="mob-list">' +
            '<a class="mob-link" href="/de/">Startseite</a>' +
            '<details class="mob-acc" open>' +
              '<summary>Leistungen (DACH) <span aria-hidden="true">&#9662;</span></summary>' +
              '<div class="mob-sub">' +
                '<a href="/de/"><span>Alle Leistungen (Übersicht)</span></a>' +
                '<a href="/de/produktfotos-bearbeiten-lassen"><span>Produktfotos &amp; Freisteller</span><em class="nav-new">Neu</em></a>' +
                '<a href="/de/schmuckretusche"><span>Schmuck &amp; Uhren</span><em class="nav-new">Neu</em></a>' +
                '<a href="/de/geisterpuppe-mode-retusche"><span>Geisterpuppe &amp; Mode</span><em class="nav-new">Neu</em></a>' +
                '<a href="/de/beauty-retusche"><span>Beauty &amp; Porträts</span><em class="nav-new">Neu</em></a>' +
              '</div>' +
            '</details>' +
            '<a class="mob-link" href="/de/#preise">Preise (€)</a>' +
            '<a class="mob-link" href="/de/#faq">Fragen &amp; Antworten</a>' +
            '<a class="mob-link" href="/de/ratgeber">Ratgeber &amp; Leitfäden</a>' +
            '<a class="mob-link" href="/de/kontakt">Kontakt</a>' +
            '' +
          '</div>' +
          '<div class="mob-ctas">' +
            '<a class="mob-cta-p" href="/de/kontakt">Kostenlose Testbearbeitung anfordern &rarr;</a>' +
            '<a class="mob-cta-s" href="/portal" rel="nofollow">Anmelden</a>' +
          '</div>' +
        '</div>';
    } else {
      drawer.innerHTML =
        '<div class="mob-panel" role="dialog" aria-modal="true" aria-label="Site navigation">' +
          '<div class="mob-top">' +
            '<span class="mob-title">Retoucher Shoaib<sup>&reg;</sup></span>' +
            '<button class="mob-close" id="mobClose" type="button" aria-label="Close navigation menu">&times;</button>' +
          '</div>' +
          '<div class="mob-list">' +
            '<a class="mob-link" href="/">Home</a>' +
            '<details class="mob-acc" open>' +
              '<summary>Manual Post-Production <span aria-hidden="true">&#9662;</span></summary>' +
              '<div class="mob-sub">' +
                '<a href="/services"><span class="mob-sub-left"><span class="mob-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></span><span>All Services Overview</span></span></a>' +
                '<a href="/ecommerce-product-retouching"><span class="mob-sub-left"><span class="mob-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/></svg></span><span>E-Commerce Product Retouching</span></span></a>' +
                '<a href="/ghost-mannequin-fashion-photo-retouching"><span class="mob-sub-left"><span class="mob-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M16 4l4 3-2 4-2-1v10H8V10L6 11 4 7l4-3 2 2h4l2-2z"/></svg></span><span>Fashion &amp; Ghost Mannequin</span></span></a>' +
                '<a href="/jewelry-watch-photo-retouching"><span class="mob-sub-left"><span class="mob-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><polygon points="6 4 18 4 22 9 12 20 2 9 6 4"/><line x1="2" y1="9" x2="22" y2="9"/><polyline points="12 4 9 9 12 20 15 9 12 4"/></svg></span><span>Jewelry &amp; Watch Retouching</span></span></a>' +
                '<a href="/model-portrait-photo-retouching"><span class="mob-sub-left"><span class="mob-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.5"/><path d="M6 20a6 6 0 0 1 12 0"/><rect x="3" y="3" width="18" height="18" rx="4"/></svg></span><span>Model &amp; Beauty Portraits</span></span></a>' +
                '<a href="/services#still"><span class="mob-sub-left"><span class="mob-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M10 7h4l2 4v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8l2-4z"/><line x1="8" y1="14" x2="16" y2="14"/></svg></span><span>Still Life &amp; Cosmetics</span></span></a>' +
                '<a href="/automotive-photo-retouching"><span class="mob-sub-left"><span class="mob-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 13l2-5h10l2 5"/><path d="M3 13h18v4a1 1 0 0 1-1 1h-1v-2H5v2H4a1 1 0 0 1-1-1v-4z"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/></svg></span><span>Automotive Photo Retouching</span></span></a>' +
              '</div>' +
            '</details>' +
            '<details class="mob-acc" open>' +
              '<summary>AI Fashion &amp; Product Video <span aria-hidden="true">&#9662;</span></summary>' +
              '<div class="mob-sub">' +
                '<a href="/ai-fashion-photography"><span class="mob-sub-left"><span class="mob-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><polygon points="10 9 16 12 10 15 10 9"/></svg></span><span>AI Fashion &amp; Product Video</span></span><em class="nav-new">New</em></a>' +
                '<a href="/ai-product-photography"><span class="mob-sub-left"><span class="mob-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"/><path d="M5 17l1 2.2L8.2 20 6 20.8 5 23l-1-2.2L1.8 20 4 19.2 5 17z"/></svg></span><span>AI Product Photography &amp; Video</span></span><em class="nav-new">Free</em></a>' +
              '</div>' +
            '</details>' +
            '<a class="mob-link" href="/studio">Studio</a>' +
            '<a class="mob-link" href="/work">Work</a>' +
            '<a class="mob-link" href="/feed">Feed</a>' +
            '<a class="mob-link" href="/contact">Contact</a>' +
          '</div>' +
          '<div class="mob-ctas">' +
            '<a class="mob-cta-p" href="/contact?service=ecom">Request 24h Test Retouch &rarr;</a>' +
            '<a class="mob-cta-s" href="/portal" rel="nofollow">Client Portal</a>' +
          '</div>' +
        '</div>';
    }
    document.body.appendChild(drawer);
  }

  // Highlight active route in mobile drawer
  drawer.querySelectorAll('a[href]').forEach(function(a){
    var href = (a.getAttribute('href') || '').split('#')[0].split('?')[0];
    if (href !== '/' && href.endsWith('/')) href = href.slice(0, -1);
    if ((href === '/' && path === '/') || (href === '/de' && (path === '/de' || path === '/de/')) || (href && href !== '/' && href !== '/de' && path === href)) {
      a.classList.add('cur');
    }
  });

  var closeBtn = drawer.querySelector('#mobClose');
  var prevOverflow = '';

  function openDrawer(){
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    mobBtn.setAttribute('aria-expanded', 'true');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer(){
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    mobBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = prevOverflow;
    mobBtn.focus();
  }

  mobBtn.addEventListener('click', function(){
    if (drawer.classList.contains('open')) closeDrawer();
    else openDrawer();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  drawer.addEventListener('click', function(e){
    if (e.target === drawer) closeDrawer();
    else if (e.target.closest('a[href]')) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      mobBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = prevOverflow;
    }
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });

  // Central Unified Client Portal Auth State Sync (Both Desktop & Mobile Drawer)
  function syncHeaderClientState() {
    var sessionRaw = sessionStorage.getItem('shoaib_client_session') ||
                     localStorage.getItem('shoaib_client_session') ||
                     localStorage.getItem('shoaib_client_profile');
    var authBtn = document.getElementById('navAuthBtn');
    var mobAuthBtn = drawer ? drawer.querySelector('.mob-cta-s') : null;

    var session = null;
    if (sessionRaw) {
      try { session = JSON.parse(sessionRaw); } catch(e) {}
    }

    var isLoggedIn = !!(session && (session.email || session.name));
    var isDirector = isLoggedIn && (session.email || '').toLowerCase().trim() === 'retouchershoaib@gmail.com';

    // Update Desktop Header Auth Button
    if (authBtn) {
      if (isDirector) {
        authBtn.href = '/admin';
        authBtn.innerHTML = '&#x1f6e1;&#xfe0f; Director Console';
        authBtn.setAttribute('title', 'Studio Director Console');
      } else if (isLoggedIn) {
        authBtn.href = '/portal';
        authBtn.innerHTML = isDe ? 'Kundenportal &#x1f512;' : 'Client Portal';
        authBtn.setAttribute('title', isDe ? 'Ihr persönlicher Kundenbereich' : 'Open your client workspace');
      } else {
        authBtn.href = '/portal';
        authBtn.innerHTML = isDe ? 'Anmelden' : 'Log In';
        authBtn.setAttribute('title', isDe ? 'Im Kundenportal anmelden' : 'Log In or Sign Up to Client Portal');
      }
    }

    // Update Mobile Drawer Secondary CTA
    if (mobAuthBtn) {
      if (isDirector) {
        mobAuthBtn.href = '/admin';
        mobAuthBtn.innerHTML = '&#x1f6e1;&#xfe0f; Director Console';
      } else if (isLoggedIn) {
        mobAuthBtn.href = '/portal';
        mobAuthBtn.innerHTML = isDe ? 'Kundenportal &#x1f512;' : 'Client Portal';
      } else {
        mobAuthBtn.href = '/portal';
        mobAuthBtn.innerHTML = isDe ? 'Anmelden' : 'Log In';
      }
    }
  }

  window.syncHeaderClientState = syncHeaderClientState;
  syncHeaderClientState();

  window.addEventListener('storage', function(e){
    if (e.key === 'shoaib_client_session' || e.key === 'shoaib_client_profile' || e.key === 'shoaib_sync_ping') {
      syncHeaderClientState();
    }
  });
  document.addEventListener('visibilitychange', function(){
    if (document.visibilityState === 'visible') syncHeaderClientState();
  });
  window.addEventListener('focus', syncHeaderClientState);
  window.addEventListener('pageshow', syncHeaderClientState);
})();
