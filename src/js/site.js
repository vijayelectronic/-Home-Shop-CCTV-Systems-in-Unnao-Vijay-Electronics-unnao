/* ==========================================================================
   Vijay Electronics (Unnao) — Shared Site Behavior
   ========================================================================== */
(function () {
  const menuBtn = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Contact page WhatsApp Estimate Builder (never puts shop phone as customer phone)
  const quoteForm = document.getElementById('whatsappQuoteForm');
  if (quoteForm) {
    function buildQuoteUrl() {
      const siteMeta = window.VE_BUSINESS || { whatsappNumber: '918090090051' };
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
      return `https://wa.me/${siteMeta.whatsappNumber}?text=${encodeURIComponent(msg)}`;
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
