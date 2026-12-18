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
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const siteMeta = window.VE_BUSINESS || { whatsappNumber: '918090090051' };
      const propType = (document.getElementById('qProperty')?.value || 'घर / दुकान').trim();
      const camCount = (document.getElementById('qCameras')?.value || '4 कैमरे').trim();
      const serviceType = (document.getElementById('qService')?.value || 'नया CCTV इंस्टॉलेशन').trim();
      const locality = (document.getElementById('qLocality')?.value || 'उन्नाव').trim();
      const notes = (document.getElementById('qNotes')?.value || '').trim();

      let msg = `नमस्ते विजय इलेक्ट्रॉनिक्स, मुझे उन्नाव (${locality}) में ${propType} के लिए ${camCount} (${serviceType}) के बारे में अनुमान व जानकारी चाहिए।`;
      if (notes) {
        msg += ` विवरण: ${notes}`;
      }

      const url = `https://wa.me/${siteMeta.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      const previewLink = document.getElementById('quoteGeneratedLink');
      if (previewLink) {
        previewLink.href = url;
        previewLink.hidden = false;
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
