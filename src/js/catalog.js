/* ==========================================================================
   Vijay Electronics (Unnao) — CP PLUS 113-Model Interactive Catalogue
   ========================================================================== */
(function () {
  const root = document.getElementById('catalogApp');
  if (!root) return;

  const products = Array.isArray(window.CP_PLUS_PRODUCTS) ? window.CP_PLUS_PRODUCTS : [];
  const biz = window.VE_BUSINESS || {
    phoneDisplay: '+91 8090090051',
    telHref: 'tel:+918090090051',
    whatsappNumber: '918090090051',
    basePath: '/'
  };

  const basePath = biz.basePath || '/';

  const CATEGORIES = [
    { key: 'all', label: 'सभी श्रेणियाँ (113)', subs: [] },
    { key: 'nvr', label: 'NVR (29)', subs: ['All', '4 Ch.', '8 Ch.', '16 Ch.', '32 Ch.', '64 Ch.'] },
    { key: 'dvr', label: 'DVR (13)', subs: ['All', '4 Ch.', '8 Ch.', '16 Ch.', '32 Ch.'] },
    { key: 'ip', label: 'Network IP Camera (21)', subs: ['All', '2 MP', '4 MP', '5 MP', '8 MP'] },
    { key: 'analog', label: 'Analog HD Camera (22)', subs: ['All', '2.4 MP', '5 MP', 'illumax', 'Guard+'] },
    { key: 'ezyhome', label: 'Wi-Fi & 4G (12)', subs: ['All', 'Wi-Fi 360°', '4G SIM Solar'] },
    { key: 'ptz', label: 'Speed Dome PTZ (7)', subs: ['All', 'PTZ Network'] },
    { key: 'vdp', label: 'Video Door Phones (3)', subs: ['All', 'Villa VDP'] },
    { key: 'attendance', label: 'Time & Attendance (3)', subs: ['All', 'Biometric'] },
    { key: 'switches', label: 'PoE Switches (3)', subs: ['All', 'PoE Switches'] }
  ];

  let activeCat = 'all';
  let activeSub = 'All';
  let searchQuery = '';
  let compareSet = [];
  let lastFocusedTrigger = null;

  const catChipsEl = document.getElementById('catChips');
  const subChipsEl = document.getElementById('subChips');
  const searchInput = document.getElementById('catalogSearch');
  const statusEl = document.getElementById('catalogStatus');
  const gridEl = document.getElementById('catalogGrid');
  const comparePanel = document.getElementById('comparePanel');
  const compareBody = document.getElementById('compareBody');
  const staticFallback = document.getElementById('staticCatalogFallback');

  const modal = document.getElementById('productDetailModal');
  const modalBody = document.getElementById('productDetailBody');
  const modalTitle = document.getElementById('productModalTitle');

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildWhatsAppUrl(model, name) {
    const msg = `नमस्ते विजय इलेक्ट्रॉनिक्स, मुझे उन्नाव में ${model} (${name}) के बारे में जानकारी, उपलब्धता और अलग-अलग अनुमान चाहिए।`;
    return `https://wa.me/${biz.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  window.handleProductImgError = function (imgEl, formFactor) {
    if (!imgEl || imgEl.dataset.fallbackApplied === '1') return;
    imgEl.dataset.fallbackApplied = '1';
    const ff = formFactor || 'nvr';
    const picture = imgEl.parentElement;
    if (picture && picture.tagName === 'PICTURE') {
      picture.querySelectorAll('source').forEach((s) => s.remove());
    }
    imgEl.src = `${basePath}assets/svg/${ff}.svg`;
  };

  function renderVisualHtml(p, eager) {
    const ff = p.formFactor || 'nvr';
    const loadAttr = eager ? 'eager' : 'lazy';
    const alt = `${p.model} — ${p.name}`;
    return `
      <picture>
        <source type="image/avif" srcset="${basePath}assets/images/products/${ff}.avif" />
        <source type="image/webp" srcset="${basePath}assets/images/products/${ff}.webp" />
        <img src="${basePath}assets/svg/${ff}.svg" alt="${esc(alt)}" width="320" height="240" loading="${loadAttr}" decoding="async" onerror="window.handleProductImgError(this, '${esc(ff)}')" />
      </picture>
    `;
  }

  function renderCategoryChips() {
    if (!catChipsEl) return;
    catChipsEl.innerHTML = CATEGORIES.map(
      (c) =>
        `<button type="button" class="chip ${c.key === activeCat ? 'active' : ''}" data-cat="${esc(c.key)}">${esc(c.label)}</button>`
    ).join('');

    catChipsEl.querySelectorAll('button[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        activeSub = 'All';
        renderCategoryChips();
        renderSubChips();
        renderGrid();
      });
    });
  }

  function renderSubChips() {
    if (!subChipsEl) return;
    const cat = CATEGORIES.find((c) => c.key === activeCat);
    if (!cat || cat.subs.length === 0) {
      subChipsEl.innerHTML = '';
      subChipsEl.hidden = true;
      return;
    }
    subChipsEl.hidden = false;
    subChipsEl.innerHTML = cat.subs
      .map(
        (s) =>
          `<button type="button" class="chip ${s === activeSub ? 'active' : ''}" data-sub="${esc(s)}">${esc(s)}</button>`
      )
      .join('');

    subChipsEl.querySelectorAll('button[data-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSub = btn.dataset.sub;
        renderSubChips();
        renderGrid();
      });
    });
  }

  function getFiltered() {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (activeCat !== 'all' && p.mainCategory !== activeCat) return false;
      if (activeSub !== 'All' && p.subCategory !== activeSub) return false;
      if (q) {
        const hay = `${p.model} ${p.name} ${p.subCategory} ${p.mainCategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCompare() {
    if (!comparePanel || !compareBody) return;
    if (compareSet.length === 0) {
      comparePanel.hidden = true;
      compareBody.innerHTML = '';
      return;
    }
    comparePanel.hidden = false;
    const items = compareSet.map((id) => products.find((p) => p.id === id)).filter(Boolean);
    compareBody.innerHTML = `
      <div class="table-wrap">
        <table class="spec-table compare-table">
          <thead>
            <tr>
              <th>विवरण</th>
              ${items.map((p) => `<th>${esc(p.model)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>नाम</th>
              ${items.map((p) => `<td>${esc(p.name)}</td>`).join('')}
            </tr>
            <tr>
              <th>कैटेगरी / सीरीज</th>
              ${items.map((p) => `<td>${esc(p.mainCategory.toUpperCase())} · ${esc(p.subCategory)}</td>`).join('')}
            </tr>
            <tr>
              <th>मुख्य बिंदु</th>
              ${items.map((p) => `<td>${esc((p.specs || []).slice(0, 3).join(' | '))}</td>`).join('')}
            </tr>
            <tr>
              <th>डेटाशीट / पूछताछ</th>
              ${items
                .map(
                  (p) =>
                    `<td>${
                      p.datasheetUrl
                        ? `<a href="${esc(p.datasheetUrl)}" target="_blank" rel="noopener noreferrer">PDF</a> · `
                        : ''
                    }<a href="${esc(buildWhatsAppUrl(p.model, p.name))}" target="_blank" rel="noopener noreferrer">WhatsApp</a></td>`
                )
                .join('')}
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function renderGrid() {
    if (!gridEl) return;
    const items = getFiltered();
    if (statusEl) {
      statusEl.innerHTML = `<strong>${items.length} मॉडल</strong> दिख रहे हैं (कुल ${products.length} मॉडल, 9 श्रेणियाँ) — जानकारी व कोटेशन के लिए कॉल करें: <a href="${esc(biz.telHref)}">${esc(biz.phoneDisplay)}</a>`;
    }

    if (items.length === 0) {
      gridEl.innerHTML = `
        <div class="card" style="grid-column: 1 / -1; text-align:center;">
          <h3>इस फ़िल्टर में कोई मॉडल नहीं मिला</h3>
          <p>कृपया खोज शब्द बदलें या सभी श्रेणियाँ चुनें।</p>
          <div><button type="button" class="btn btn-primary btn-sm" id="resetCatalogBtn">सभी 113 मॉडल दिखाएँ</button></div>
        </div>
      `;
      document.getElementById('resetCatalogBtn')?.addEventListener('click', () => {
        activeCat = 'all';
        activeSub = 'All';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        renderCategoryChips();
        renderSubChips();
        renderGrid();
      });
      return;
    }

    gridEl.innerHTML = items
      .map((p, idx) => {
        const wa = buildWhatsAppUrl(p.model, p.name);
        const isCompared = compareSet.includes(p.id);
        const detailHref = p.hasStandalonePage ? `${basePath}products/${p.slug}/` : `#model=${encodeURIComponent(p.slug)}`;
        return `
          <article class="product-card" data-id="${esc(p.id)}">
            <span class="product-badge">${esc(p.badge)}</span>
            <div class="product-thumb">${renderVisualHtml(p, idx < 4)}</div>
            <h3 class="product-model">${esc(p.model)}</h3>
            <p class="product-name">${esc(p.name)}</p>
            <div class="product-actions">
              <div class="product-action-row">
                <button type="button" class="btn btn-secondary btn-sm" data-open-modal="${esc(p.id)}">डेटा व गाइड</button>
                <button type="button" class="btn btn-outline btn-sm" data-toggle-compare="${esc(p.id)}">${
                  isCompared ? 'तुलना से हटाएँ' : 'तुलना करें'
                }</button>
              </div>
              ${
                p.hasStandalonePage
                  ? `<a class="btn btn-outline btn-sm btn-block" href="${esc(detailHref)}">पूरा उत्पाद पेज देखें</a>`
                  : ''
              }
              <a class="btn btn-whatsapp btn-sm btn-block" href="${esc(wa)}" target="_blank" rel="noopener noreferrer">WhatsApp पर अनुमान पूछें</a>
            </div>
          </article>
        `;
      })
      .join('');

    gridEl.querySelectorAll('button[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.openModal, true));
    });

    gridEl.querySelectorAll('button[data-toggle-compare]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleCompare;
        if (compareSet.includes(id)) {
          compareSet = compareSet.filter((x) => x !== id);
        } else {
          if (compareSet.length >= 3) compareSet.shift();
          compareSet.push(id);
        }
        renderGrid();
        renderCompare();
      });
    });
  }

  function openModal(idOrSlug, pushHistory) {
    const p = products.find((x) => x.id === idOrSlug || x.slug === idOrSlug);
    if (!p || !modal || !modalBody) return;

    if (modalTitle) {
      modalTitle.textContent = `${p.model} — ${p.name}`;
    }

    const specRows = Object.entries(p.fullSpecs || {})
      .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)
      .join('');

    const wa = buildWhatsAppUrl(p.model, p.name);
    modalBody.innerHTML = `
      <div class="grid-2" style="align-items:start;">
        <div class="product-thumb">${renderVisualHtml(p, true)}</div>
        <div>
          <span class="product-badge">${esc(p.badge)}</span>
          <h2 style="margin:8px 0 6px;">${esc(p.model)}</h2>
          <p style="margin:0 0 12px; color:#475569;">${esc(p.name)}</p>
          <ul>
            ${(p.specs || []).map((s) => `<li>${esc(s)}</li>`).join('')}
          </ul>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:14px;">
            <a class="btn btn-whatsapp btn-sm" href="${esc(wa)}" target="_blank" rel="noopener noreferrer">WhatsApp पर पूछताछ (${esc(p.model)})</a>
            <a class="btn btn-primary btn-sm" href="${esc(biz.telHref)}">कॉल: ${esc(biz.phoneDisplay)}</a>
            ${
              p.hasStandalonePage
                ? `<a class="btn btn-outline btn-sm" href="${esc(basePath)}products/${esc(p.slug)}/">स्थायी उत्पाद पेज खोलें</a>`
                : ''
            }
          </div>
        </div>
      </div>

      <div class="tab-bar" role="tablist">
        <button type="button" class="tab-btn active" role="tab" aria-selected="true" data-tab-panel="panelSpecs">Technical Specs</button>
        <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab-panel="panelDocs">Datasheet &amp; Manual</button>
      </div>

      <div id="panelSpecs" class="tab-panel active">
        <div class="table-wrap">
          <table class="spec-table"><tbody>${specRows}</tbody></table>
        </div>
      </div>

      <div id="panelDocs" class="tab-panel">
        <div class="grid-2">
          <div class="card">
            <h3>Official Datasheet (PDF)</h3>
            ${
              p.datasheetUrl
                ? `<p>निर्माता डेटाशीट उपलब्ध है:</p><a class="btn btn-secondary btn-sm" href="${esc(p.datasheetUrl)}" target="_blank" rel="noopener noreferrer">Datasheet PDF खोलें</a>`
                : `<p>इस श्रेणी शीर्षक (${esc(p.model)}) के लिए अलग एकल PDF डेटाशीट उपलब्ध नहीं है। सही मॉडल चयन के लिए कॉल करें।</p>`
            }
          </div>
          <div class="card">
            <h3>User Manual &amp; Setup Guide</h3>
            ${
              p.userManualUrl
                ? `<p>${esc(p.userManualLabel || 'संगत यूज़र मैनुअल')}</p><a class="btn btn-primary btn-sm" href="${esc(p.userManualUrl)}" target="_blank" rel="noopener noreferrer">User Manual PDF खोलें</a>`
                : `<p>इस मॉडल श्रेणी के लिए अलग सत्यापित यूज़र मैनुअल यहाँ लिंक नहीं है — गलत मैनुअल से बचने के लिए इंस्टॉलेशन सहायता हेतु कॉल करें।</p>`
            }
          </div>
        </div>
      </div>
    `;

    modalBody.querySelectorAll('.tab-btn').forEach((tb) => {
      tb.addEventListener('click', () => {
        modalBody.querySelectorAll('.tab-btn').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        modalBody.querySelectorAll('.tab-panel').forEach((pn) => pn.classList.remove('active'));
        tb.classList.add('active');
        tb.setAttribute('aria-selected', 'true');
        document.getElementById(tb.dataset.tabPanel)?.classList.add('active');
      });
    });

    lastFocusedTrigger = document.activeElement;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.getElementById('closeProductModal')?.focus();

    if (pushHistory) {
      const targetHash = `#model=${encodeURIComponent(p.slug)}`;
      if (window.location.hash !== targetHash) {
        history.pushState({ model: p.slug }, '', targetHash);
      }
    }
  }

  function closeModal(fromPopState) {
    if (!modal || !modal.classList.contains('active')) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
    if (!fromPopState && window.location.hash.startsWith('#model=')) {
      history.pushState({}, '', window.location.pathname + window.location.search);
    }
  }

  document.getElementById('closeProductModal')?.addEventListener('click', () => closeModal(false));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal(false);
  });
  document.getElementById('clearCompareBtn')?.addEventListener('click', () => {
    compareSet = [];
    renderGrid();
    renderCompare();
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderGrid();
    });
  }

  function syncFromHash() {
    const h = window.location.hash || '';
    if (h.startsWith('#model=')) {
      const slug = decodeURIComponent(h.slice('#model='.length));
      openModal(slug, false);
    } else {
      closeModal(true);
      if (h.startsWith('#cat-')) {
        const key = h.slice('#cat-'.length);
        if (CATEGORIES.some((c) => c.key === key)) {
          activeCat = key;
          activeSub = 'All';
          renderCategoryChips();
          renderSubChips();
          renderGrid();
        }
      }
    }
  }

  window.addEventListener('popstate', syncFromHash);
  window.addEventListener('hashchange', syncFromHash);

  // Enhance page cleanly while keeping static HTML intact for JS-off crawlers
  if (staticFallback) {
    staticFallback.hidden = true;
    staticFallback.innerHTML = '';
  }
  const interactiveShell = document.getElementById('interactiveCatalog');
  if (interactiveShell) {
    interactiveShell.hidden = false;
  }

  renderCategoryChips();
  renderSubChips();
  renderGrid();
  syncFromHash();
})();
