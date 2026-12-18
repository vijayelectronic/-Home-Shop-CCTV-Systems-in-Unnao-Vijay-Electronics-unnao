/* ==========================================================================
   Vijay Electronics (Unnao) — Core Navigation, Animated Carousel & Search
   ========================================================================== */
(function () {
  const biz = window.VE_BUSINESS || {
    phoneDisplay: '+91 8090090051',
    telHref: 'tel:+918090090051',
    whatsappNumber: '918090090051',
    basePath: '/'
  };
  const basePath = biz.basePath || '/';

  // 1. Mobile Navigation Toggle
  const menuBtn = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Mobile dropdown toggle for Products Mega Menu
  const megaTrigger = document.getElementById('productsDropdownTrigger');
  const megaLi = document.getElementById('productsMegaMenu');
  if (megaTrigger && megaLi) {
    megaTrigger.addEventListener('click', (e) => {
      if (window.innerWidth < 1120) {
        e.preventDefault();
        const isOpen = megaLi.classList.toggle('open');
        megaTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      }
    });
  }

  // 2. Original Animated Hero Carousel Slider (#main-carousel)
  const carousel = document.getElementById('main-carousel');
  if (carousel) {
    const items = [...carousel.querySelectorAll('.carousel-item')];
    const dots = [...carousel.querySelectorAll('.carousel-dot')];
    const prevBtn = document.getElementById('carouselPrevBtn');
    const nextBtn = document.getElementById('carouselNextBtn');
    let current = 0;
    let timer = null;

    function showSlide(nextIdx) {
      if (items.length === 0) return;
      items[current]?.classList.remove('active');
      dots[current]?.classList.remove('active');
      dots[current]?.setAttribute('aria-selected', 'false');
      current = (nextIdx + items.length) % items.length;
      items[current]?.classList.add('active');
      dots[current]?.classList.add('active');
      dots[current]?.setAttribute('aria-selected', 'true');
    }

    function startTimer() {
      if (timer) clearInterval(timer);
      if (items.length > 1) {
        timer = setInterval(() => showSlide(current + 1), 4500);
      }
    }

    prevBtn?.addEventListener('click', () => {
      showSlide(current - 1);
      startTimer();
    });
    nextBtn?.addEventListener('click', () => {
      showSlide(current + 1);
      startTimer();
    });
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.slideTo || 0);
        showSlide(idx);
        startTimer();
      });
    });

    carousel.addEventListener('mouseenter', () => timer && clearInterval(timer));
    carousel.addEventListener('mouseleave', startTimer);
    startTimer();
  }

  // 3. Global Header Search Box
  const searchForm = document.getElementById('headerSearchForm');
  const headerSearchInput = document.getElementById('txtsearchcontaint');
  if (searchForm && headerSearchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = headerSearchInput.value.trim();
      if (typeof window.applyCatalogSearch === 'function') {
        window.applyCatalogSearch(q, true);
      } else {
        window.location.href = q
          ? `${basePath}cp-plus-cameras/?q=${encodeURIComponent(q)}`
          : `${basePath}cp-plus-cameras/`;
      }
    });

    headerSearchInput.addEventListener('input', () => {
      if (typeof window.applyCatalogSearch === 'function') {
        window.applyCatalogSearch(headerSearchInput.value.trim(), false);
      }
    });
  }

  // 4. Category Jump Buttons (Promotions, Mega Menu, Footer)
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-cat-jump]');
    if (!trigger) return;
    const catId = trigger.dataset.catJump;
    if (typeof window.BindTopCategory === 'function' && document.getElementById('mobile-list')) {
      e.preventDefault();
      window.BindTopCategory(catId);
      if (mainNav?.classList.contains('open')) {
        mainNav.classList.remove('open');
        menuBtn?.setAttribute('aria-expanded', 'false');
      }
      if (megaLi?.classList.contains('open')) {
        megaLi.classList.remove('open');
      }
      if (!trigger.closest('#mobile-list')) {
        document.getElementById('mobile-list')?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });

  // 5. Contact page WhatsApp Estimate Builder (never puts shop phone as customer phone)
  const quoteForm = document.getElementById('whatsappQuoteForm');
  if (quoteForm) {
    function buildQuoteUrl() {
      const propType = (document.getElementById('qProperty')?.value || 'घर / दुकान').trim();
      const camCount = (document.getElementById('qCameras')?.value || '4 कैमरे').trim();
      const serviceType = (document.getElementById('qService')?.value || 'नया CCTV इंस्टॉलेशन').trim();
      const locality = (document.getElementById('qLocality')?.value || 'उन्नाव').trim();
      const notes = (document.getElementById('qNotes')?.value || '').trim();

      const isRepairOrService = /रिपेयर|DVR|NVR|AMC|रीवायरिंग|अपग्रेड/i.test(serviceType);
      let msg = isRepairOrService
        ? `नमस्ते, मेरा इलाका ${locality} है। मुझे ${propType} में ${serviceType} (${camCount}) करानी है। कृपया जांच व रिपेयर का अलग-अलग खर्च बताइए।`
        : `नमस्ते, मेरा इलाका ${locality} है। मुझे ${propType} में ${camCount} लगवाने हैं। कैमरे, रिकॉर्डिंग और फिटिंग का अलग-अलग खर्च बताइए।`;
      if (notes) {
        msg += ` विवरण: ${notes}`;
      }
      return `https://wa.me/${biz.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    }

    function syncPreviewLink(reveal) {
      const previewLink = document.getElementById('quoteGeneratedLink');
      if (previewLink) {
        previewLink.href = buildQuoteUrl();
        if (reveal) previewLink.hidden = false;
      }
    }

    quoteForm.addEventListener('input', () => syncPreviewLink(true));
    quoteForm.addEventListener('change', () => syncPreviewLink(true));
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const url = buildQuoteUrl();
      syncPreviewLink(true);
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
