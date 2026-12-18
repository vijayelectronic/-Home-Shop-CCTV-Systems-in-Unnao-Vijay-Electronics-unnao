/* ==========================================================================
   Vijay Electronics (Unnao) — Original CP PLUS Category Browser,
   113 Real-Photo Product Cards, 3-Model Compare, & 4-Tab Detail Modal
   ========================================================================== */
(function () {
  const biz = window.VE_BUSINESS || {
    phoneDisplay: '+91 8090090051',
    telHref: 'tel:+918090090051',
    whatsappNumber: '918090090051',
    basePath: '/'
  };
  const basePath = biz.basePath || '/';
  const products = Array.isArray(window.CP_PLUS_PRODUCTS) ? window.CP_PLUS_PRODUCTS : [];

  const CP_CATEGORIES = {
    all: {
      key: 'all',
      name: 'सभी CP PLUS उत्पाद (All 113 Models)',
      image: `${basePath}assets/orig/category/e0da28bb-85db-4df4-9a8e-8ce4820d7b40.jpg`,
      desc: 'NVR, DVR, Network IP कैमरे, Analog HD, Wi-Fi व 4G SIM कैमरे, Speed Dome PTZ, Video Door Phone, Attendance व PoE Switches — सभी 113 सत्यापित मॉडल।',
      subs: ['All Models']
    },
    4: {
      key: 'nvr',
      name: 'Network Video Recorder (NVR)',
      image: `${basePath}assets/orig/category/f2105db4-aa2c-4294-a27e-8bf49b2b5af0.webp`,
      desc: 'IP कैमरों की स्मूद रिकॉर्डिंग, प्लेबैक और रिमोट मोबाइल व्यू के लिए 4 Ch. से 64 Ch. तक CP PLUS NVR श्रृंखला।',
      subs: ['All NVR', '4 Ch.', '8 Ch.', '16 Ch.', '32 Ch.', '64 Ch.']
    },
    8: {
      key: 'dvr',
      name: 'Digital Video Recorder (DVR)',
      image: `${basePath}assets/orig/category/1b6e29db-59b1-4f5c-acf6-ec8b5407a54e.png`,
      desc: 'कोएक्सियल Analog HD और हाइब्रिड कैमरा सेटअप के लिए भरोसेमंद 4/8/16/32 चैनल CP PLUS DVR मॉडल।',
      subs: ['All DVR', '4 Ch.', '8 Ch.', '16 Ch.', '32 Ch.']
    },
    5: {
      key: 'ip',
      name: 'Network Camera (IP)',
      image: `${basePath}assets/orig/category/e0da28bb-85db-4df4-9a8e-8ce4820d7b40.jpg`,
      desc: 'PoE नेटवर्क केबल पर चलने वाले 2MP, 4MP, 5MP व 8MP हाई-क्लैरिटी बुलेट, डोम और वेंडल प्रूफ IP कैमरे।',
      subs: ['All IP Cameras', '2 MP', '4 MP', '5 MP', '8 MP']
    },
    9: {
      key: 'analog',
      name: 'Analog HD Camera',
      image: `${basePath}assets/orig/category/65b99d25-cffb-4143-9524-416b3345b656.webp`,
      desc: '3+1 कोएक्सियल केबल पर चलने वाले 2.4MP, 5MP, illumax Color Night Vision व Guard+ Analog HD कैमरे।',
      subs: ['All Analog', '2.4 MP', '5 MP', 'illumax', 'Guard+']
    },
    168: {
      key: 'analog',
      subFilter: 'illumax',
      name: 'illumax Color Night Vision',
      image: `${basePath}assets/orig/category/b03e1758-3217-4f29-b308-7bbeecf273c8.png`,
      desc: 'रात के अंधेरे में भी साफ़ रंगीन तस्वीर देने वाली CP PLUS illumax Full Color श्रृंखला।',
      subs: ['All illumax', 'illumax']
    },
    137: {
      key: 'analog',
      subFilter: 'Guard+',
      name: 'Guard+ Active Deterrence',
      image: `${basePath}assets/orig/category/5a6486a6-d093-4a28-87f4-f1c649c26f7c.png`,
      desc: 'दुकान, गेट और शोरूम के लिए हाई-क्लैरिटी व ऑडियो सपोर्ट के साथ Guard+ सीरीज़ कैमरे।',
      subs: ['All Guard+', 'Guard+']
    },
    3: {
      key: 'ptz',
      name: 'Speed Dome (PTZ)',
      image: `${basePath}assets/orig/category/daa552f4-34da-446e-92b9-975fb459a9c1.jpg`,
      desc: 'फैक्ट्री, स्कूल ग्राउंड और बड़े परिसर के लिए ऑप्टिकल ज़ूम व 360° पैन-टिल्ट स्पीड डोम कैमरे।',
      subs: ['All PTZ', 'PTZ Network']
    },
    116: {
      key: 'ezyhome',
      name: 'EzyHome Wi-Fi & 4G',
      image: `${basePath}assets/orig/category/26bd9bc4-5fd5-4b32-a469-c07c7089b824.png`,
      desc: 'बिना DVR या बिना ब्रॉडबैंड (4G SIM / Solar व Wi-Fi) चलने वाले स्मार्ट 360° कैमरे।',
      subs: ['All EzyHome', 'Wi-Fi 360°', '4G SIM Solar']
    },
    1: {
      key: 'vdp',
      name: 'Video Door Phones (VDP)',
      image: `${basePath}assets/orig/category/eab6abfe-d4b8-43bd-b543-c1faf9a9462c.png`,
      desc: 'घर व विला के मेन गेट पर विज़िटर पहचान और दो-तरफ़ा बातचीत के लिए वीडियो डोर फोन सिस्टम।',
      subs: ['All VDP', 'Villa VDP']
    },
    2: {
      key: 'attendance',
      name: 'Time & Attendance',
      image: `${basePath}assets/orig/products/f4074d61-10e1-4938-b0cf-001122334455.png`,
      desc: 'स्कूल, ऑफिस और संस्थानों के लिए फेस व फिंगरप्रिंट आधारित बायोमेट्रिक अटेंडेंस मशीन।',
      subs: ['All Attendance', 'Biometric']
    },
    152: {
      key: 'switches',
      name: 'PoE Switches & Accessories',
      image: `${basePath}assets/orig/products/7ef9d793-773e-4f0a-87c0-6fe180814cab.png`,
      desc: 'IP कैमरों को डेटा और पावर देने वाले भरोसेमंद PoE नेटवर्क स्विच।',
      subs: ['All Switches', 'PoE Switches']
    }
  };

  // Fix cp attendance showcase image to exact cp_108 product asset if missing static alias
  const attProd = products.find((p) => p.mainCategory === 'attendance');
  if (attProd && attProd.img) {
    CP_CATEGORIES[2].image = `${basePath}${attProd.img}`;
  }

  let activeCatId = '4';
  let activeCatKey = 'nvr';
  let activeSub = 'all';
  let searchQuery = '';
  let compareSet = [];
  let lastFocusedTrigger = null;

  const mobileListRoot = document.getElementById('mobile-list');
  const gridEl = document.getElementById('category-products-container');
  const countBanner = document.getElementById('categoryCountBanner');
  const divCat = document.getElementById('divproductcat');
  const divSubCat = document.getElementById('divproductsubcat');
  const searchInputInline = document.getElementById('catalogSearchInput');
  const comparePanel = document.getElementById('comparePanel');
  const compareBody = document.getElementById('compareBody');
  const staticFallback = document.getElementById('staticCatalogFallback');

  const modal = document.getElementById('productDetailModal');
  const modalBody = document.getElementById('productDetailContent');
  const breadcrumb = document.getElementById('modalBreadcrumb');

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

  window.imgError = function (image, ff) {
    if (!image || image.dataset.fallbackApplied === '1') return;
    image.dataset.fallbackApplied = '1';
    image.src = `${basePath}assets/svg/${ff || 'bullet'}.svg`;
    return true;
  };

  function keyToCatId(key) {
    const map = { nvr: '4', dvr: '8', ip: '5', analog: '9', ptz: '3', ezyhome: '116', vdp: '1', attendance: '2', switches: '152', all: 'all' };
    return map[key] || 'all';
  }

  window.BindTopCategory = function (categoryId) {
    const cid = String(categoryId);
    const cat = CP_CATEGORIES[cid];
    if (!cat) return;

    activeCatId = cid;
    activeCatKey = cat.key;
    activeSub = cat.subFilter || 'all';
    if (cid !== 'all') {
      searchQuery = '';
      if (searchInputInline) searchInputInline.value = '';
    }

    document.querySelectorAll('.category-list li').forEach((li) => li.classList.remove('active'));
    const activeBtn = document.querySelector(`.category-list [data-cat-jump="${cid}"]`);
    if (activeBtn && activeBtn.parentElement) activeBtn.parentElement.classList.add('active');

    if (divCat) {
      const catWa = `नमस्ते विजय इलेक्ट्रॉनिक्स, मुझे उन्नाव में CP PLUS ${cat.name} के मॉडल व फिटिंग अनुमान के बारे में जानकारी चाहिए।`;
      divCat.innerHTML = `
        <div class="category-featured-grid">
          <div class="category-featured-img">
            <img src="${esc(cat.image)}" alt="${esc(cat.name)}" width="400" height="360" onerror="window.imgError(this, '${esc(cat.key === 'all' ? 'nvr' : cat.key)}');" loading="eager" />
          </div>
          <div style="padding:18px;">
            <h3 style="font-size:20px; font-weight:800; color:#242a30; margin:0 0 6px;">${esc(cat.name)}</h3>
            <p style="font-size:13.5px; color:#5e6670; margin:0 0 12px;">${esc(cat.desc)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <a href="https://wa.me/${esc(biz.whatsappNumber)}?text=${encodeURIComponent(catWa)}" target="_blank" rel="noopener noreferrer" class="btn-enquire-whatsapp">
                <i class="fa-brands fa-whatsapp"></i> WhatsApp पर कोटेशन पूछें
              </a>
              <a href="${esc(biz.telHref)}" class="btn-ve-call" style="padding:7px 12px; font-size:12px;">
                <i class="fa-solid fa-phone"></i> ${esc(biz.phoneDisplay)}
              </a>
            </div>
          </div>
        </div>`;
    }

    renderSubButtons();
    renderCategoryProducts();
  };

  function renderSubButtons() {
    const cat = CP_CATEGORIES[activeCatId];
    if (!divSubCat || !cat) return;
    let html = `<div class="sub-filters-bar"><span style="font-size:12px; font-weight:700; color:#242a30; margin-right:6px;">फ़िल्टर (${esc(cat.name)}):</span>`;
    cat.subs.forEach((subName, idx) => {
      const isAct = (idx === 0 && activeSub === 'all') || subName === activeSub;
      html += `<button type="button" class="sub-filter-btn ${isAct ? 'active' : ''}" data-sub="${esc(subName)}">${esc(subName)}</button>`;
    });
    html += '</div>';
    divSubCat.innerHTML = html;

    divSubCat.querySelectorAll('.sub-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sub = btn.dataset.sub || 'All';
        activeSub = sub.startsWith('All') ? 'all' : sub;
        renderSubButtons();
        renderCategoryProducts();
      });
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
      </div>`;
  }

  function renderCategoryProducts() {
    if (!gridEl) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = products.filter((p) => {
      if (activeCatKey !== 'all' && p.mainCategory !== activeCatKey) return false;
      if (activeSub && activeSub !== 'all' && !activeSub.startsWith('All')) {
        if (p.subCategory !== activeSub && !p.subCategory.toLowerCase().includes(activeSub.toLowerCase())) return false;
      }
      if (q) {
        const hay = `${p.model} ${p.name} ${p.subCategory} ${p.mainCategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countBanner) {
      const catName = CP_CATEGORIES[activeCatId]?.name || 'Products';
      const subLabel = activeSub !== 'all' && !activeSub.startsWith('All') ? ` > ${activeSub}` : '';
      countBanner.innerHTML = `
        <h3 class="category-active-title">
          <span>${esc(catName)}${esc(subLabel)}</span> (${filtered.length} / ${products.length} मॉडल)
        </h3>
        <div style="font-size:13px; color:#5e6670;">
          <i class="fa-solid fa-phone text-danger"></i> हेल्पलाइन: <strong>${esc(biz.phoneDisplay)}</strong>
        </div>`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="ve-card" style="grid-column: 1 / -1; text-align:center; align-items:center;">
          <h3>इस फ़िल्टर में कोई मॉडल नहीं मिला</h3>
          <p>कृपया खोज शब्द बदलें या सभी 113 मॉडल देखें।</p>
          <button type="button" class="btn-ve-call" id="resetCatalogBtn">सभी 113 मॉडल दिखाएँ</button>
        </div>`;
      document.getElementById('resetCatalogBtn')?.addEventListener('click', () => {
        searchQuery = '';
        if (searchInputInline) searchInputInline.value = '';
        window.BindTopCategory('all');
      });
      return;
    }

    gridEl.innerHTML = filtered
      .map((p, idx) => {
        const wa = buildWhatsAppUrl(p.model, p.name);
        const isCompared = compareSet.includes(p.id);
        const imgUrl = `${basePath}${p.img || `assets/svg/${p.formFactor || 'bullet'}.svg`}`;
        const standaloneUrl = `${basePath}products/${p.slug}/`;
        return `
          <article class="product-card-item" data-id="${esc(p.id)}">
            <div class="product-card-badge">${esc(p.badge || 'CP PLUS')}</div>
            <div class="product-card-hint"><i class="fa-solid fa-hand-pointer"></i> Data &amp; Manual</div>
            <div class="product-card-img">
              <img src="${esc(imgUrl)}" alt="${esc(p.model)} — ${esc(p.name)}" width="240" height="180" loading="${idx < 6 ? 'eager' : 'lazy'}" decoding="async" onerror="window.imgError(this, '${esc(p.formFactor || 'bullet')}');" />
            </div>
            <h3 class="product-card-model">${esc(p.model)}</h3>
            <p class="product-card-title">${esc(p.name)}</p>
            <ul class="product-card-specs">
              ${(p.specs || []).slice(0, 3).map((s) => `<li><i class="fa-solid fa-check text-danger"></i> ${esc(s)}</li>`).join('')}
            </ul>
            <div class="product-card-actions">
              <div class="card-btn-row">
                <button type="button" class="btn-card-action btn-view-specs" data-open-modal="${esc(p.id)}" data-modal-tab="specs"><i class="fa-solid fa-list-check"></i> Data</button>
                <button type="button" class="btn-card-action btn-view-manual" data-toggle-compare="${esc(p.id)}">${isCompared ? 'हटाएँ' : 'तुलना करें'}</button>
              </div>
              ${
                p.hasStandalonePage
                  ? `<a class="btn-card-action btn-outline-secondary" href="${esc(standaloneUrl)}" style="border-color:#ced4da; color:#242a30;">पूरा उत्पाद पेज देखें</a>`
                  : ''
              }
              <a href="${esc(wa)}" target="_blank" rel="noopener noreferrer" class="btn-enquire-whatsapp btn-block">
                <i class="fa-brands fa-whatsapp"></i> WhatsApp पर पूछें
              </a>
            </div>
          </article>`;
      })
      .join('');
  }

  function openModal(idOrSlug, initialTab = 'specs', pushHistory = true) {
    const p = products.find((x) => x.id === idOrSlug || x.slug === idOrSlug);
    if (!p || !modal || !modalBody) return;

    const catId = keyToCatId(p.mainCategory);
    const catName = CP_CATEGORIES[catId]?.name || p.mainCategory;
    if (breadcrumb) {
      breadcrumb.innerHTML = `Home &gt; Products &gt; <span>${esc(catName)} &gt; ${esc(p.model)}</span>`;
    }

    const features = p.featuresList && p.featuresList.length > 0 ? p.featuresList : p.specs || [];
    const featuresHtml = features.map((f) => `<li><i class="fa-solid fa-check"></i><span>${esc(f)}</span></li>`).join('');
    const specRows = Object.entries(p.fullSpecs || {}).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('');
    const guide = p.userManualGuide || {
      title: `Setup & Installation Guide for ${p.model}`,
      steps: [
        { step: '1. केबल व पावर कनेक्शन', desc: 'कैमरा/रिकॉर्डर से सही Coaxial या CAT6 केबल, SMPS/PoE पावर सप्लाई और डिस्प्ले केबल जोड़ें।' },
        { step: '2. डिवाइस प्रारंभिक सेटिंग', desc: 'सिस्टम चालू करके मजबूत पासवर्ड और भारतीय समय (UTC+05:30) सेट करें।' },
        { step: '3. मोबाइल लाइव व्यू', desc: 'राउटर LAN जोड़कर gCMOB / iCMOB ऐप से लाइव व प्लेबैक चालू करें।' }
      ]
    };
    const stepsHtml = (guide.steps || [])
      .map(
        (s, idx) => `
      <div class="manual-step-card">
        <div class="manual-step-title"><i class="fa-solid fa-circle-check"></i> ${esc(s.step || `Step ${idx + 1}`)}</div>
        <p class="manual-step-desc">${esc(s.desc)}</p>
      </div>`
      )
      .join('');

    const wa = buildWhatsAppUrl(p.model, p.name);
    const imgUrl = `${basePath}${p.img || `assets/svg/${p.formFactor || 'nvr'}.svg`}`;

    modalBody.innerHTML = `
      <div class="product-detail-grid">
        <div class="product-gallery-box">
          <div style="width:100%; display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span class="badge badge-danger" style="background:#cf1d22; color:#fff; font-size:11px; padding:4px 8px;">${esc(p.badge || 'CP PLUS')}</span>
            <span style="font-size:11px; color:#525860; font-weight:600;">${esc(p.subCategory)}</span>
          </div>
          <img src="${esc(imgUrl)}" alt="${esc(p.model)}" width="240" height="180" onerror="window.imgError(this, '${esc(p.formFactor || 'nvr')}');" style="max-height:240px; margin-bottom:16px;" />
          <div style="width:100%; display:flex; flex-direction:column; gap:8px;">
            ${
              p.datasheetUrl
                ? `<a href="${esc(p.datasheetUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pdf-download" style="width:100%; justify-content:center;"><i class="fa-solid fa-file-pdf"></i> Official Datasheet PDF</a>`
                : ''
            }
            ${
              p.userManualUrl
                ? `<a href="${esc(p.userManualUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pdf-download" style="width:100%; justify-content:center; background:#cf1d22;"><i class="fa-solid fa-book"></i> ${esc(p.userManualLabel || 'User Manual PDF')}</a>`
                : ''
            }
          </div>
        </div>

        <div class="product-info-col">
          <div style="font-size:12px; font-weight:700; color:#cf1d22; text-transform:uppercase; margin-bottom:4px;">CP PLUS ${esc(catName)}</div>
          <h2 class="product-title" style="font-size:24px; font-weight:800; margin:0 0 6px;">${esc(p.model)}</h2>
          <p class="product-subtitle">${esc(p.name)}</p>

          <h3 style="font-size:13.5px; font-weight:800; text-transform:uppercase; margin:0 0 8px;">मुख्य विशेषताएँ (Key Features):</h3>
          <ul class="product-info-list">${featuresHtml}</ul>

          <div class="product-quick-actions" style="background:#fdfdfd; padding:14px; border:1px solid #e9ecef; border-radius:6px;">
            <div style="display:flex; gap:10px; flex-wrap:wrap; width:100%;">
              <a href="${esc(wa)}" target="_blank" rel="noopener noreferrer" class="btn-enquire-whatsapp" style="flex:1; padding:10px 14px; font-size:13px;"><i class="fa-brands fa-whatsapp"></i> WhatsApp पर अनुमान पूछें</a>
              <a href="${esc(biz.telHref)}" class="btn-ve-call"><i class="fa-solid fa-phone"></i> कॉल: ${esc(biz.phoneDisplay)}</a>
              ${
                p.hasStandalonePage
                  ? `<a href="${esc(basePath)}products/${esc(p.slug)}/" class="show-all-link">पूरा पेज खोलें</a>`
                  : ''
              }
            </div>
          </div>
        </div>
      </div>

      <div class="product-tabs-wrapper">
        <ul class="detail-nav-tabs" role="tablist">
          <li class="${initialTab !== 'manual' ? 'active' : ''}" data-tab="specs"><button type="button" data-tab-btn="specs"><i class="fa-solid fa-list-check text-danger"></i> Specification</button></li>
          <li class="${initialTab === 'manual' ? 'active' : ''}" data-tab="manual"><button type="button" data-tab-btn="manual"><i class="fa-solid fa-book-open text-danger"></i> Setup Guide</button></li>
          <li data-tab="downloads"><button type="button" data-tab-btn="downloads"><i class="fa-solid fa-file-arrow-down text-danger"></i> Datasheet &amp; Apps</button></li>
        </ul>

        <div class="detail-tab-pane ${initialTab !== 'manual' ? 'active' : ''}" id="tab-specs">
          <div class="table-wrap">
            <table class="table-product"><tbody>${specRows}</tbody></table>
          </div>
        </div>

        <div class="detail-tab-pane ${initialTab === 'manual' ? 'active' : ''}" id="tab-manual">
          ${p.userManualUrl ? `<div class="manual-banner-box"><div class="manual-banner-text"><h4>${esc(p.userManualLabel || 'संगत User Manual PDF')}</h4><p>सेटअप व केबलिंग मार्गदर्शन के लिए नीचे चरण देखें या PDF खोलें।</p></div><a href="${esc(p.userManualUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ve-call">Manual PDF खोलें</a></div>` : ''}
          <div class="manual-steps-container">${stepsHtml}</div>
        </div>

        <div class="detail-tab-pane" id="tab-downloads">
          <div class="download-cards-grid">
            <div class="download-card-item">
              <h5 class="download-card-title"><i class="fa-solid fa-file-pdf text-danger"></i> Technical Datasheet</h5>
              <p class="download-card-desc">${esc(p.model)} की आधिकारिक निर्माता डेटाशीट PDF।</p>
              ${p.datasheetUrl ? `<a href="${esc(p.datasheetUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pdf-download" style="justify-content:center;">Download Datasheet</a>` : '<p>सही विकल्प के लिए कॉल करें।</p>'}
            </div>
            <div class="download-card-item">
              <h5 class="download-card-title"><i class="fa-brands fa-android text-success"></i> gCMOB / iCMOB मोबाइल ऐप</h5>
              <p class="download-card-desc">Android व iOS फोन पर लाइव व्यू और प्लेबैक के लिए।</p>
              <a href="${esc(wa)}" target="_blank" rel="noopener noreferrer" class="btn-enquire-whatsapp">मोबाइल सेटअप सहायता पूछें</a>
            </div>
          </div>
        </div>
      </div>`;

    modalBody.querySelectorAll('[data-tab-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.tabBtn;
        modalBody.querySelectorAll('.detail-nav-tabs li').forEach((li) => li.classList.toggle('active', li.dataset.tab === t));
        modalBody.querySelectorAll('.detail-tab-pane').forEach((pane) => pane.classList.toggle('active', pane.id === `tab-${t}`));
      });
    });

    lastFocusedTrigger = document.activeElement;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.getElementById('closeProductModal')?.focus();

    if (pushHistory) {
      const targetHash = `#model=${encodeURIComponent(p.slug)}`;
      if (window.location.hash !== targetHash) history.pushState({ model: p.slug }, '', targetHash);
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
    renderCompare();
    renderCategoryProducts();
  });

  // Event delegation for both Trending cards & Category grid
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-modal]');
    if (openBtn) {
      e.stopPropagation();
      openModal(openBtn.dataset.openModal, openBtn.dataset.modalTab || 'specs', true);
      return;
    }
    const cmpBtn = e.target.closest('[data-toggle-compare]');
    if (cmpBtn) {
      e.stopPropagation();
      const id = cmpBtn.dataset.toggleCompare;
      if (compareSet.includes(id)) compareSet = compareSet.filter((x) => x !== id);
      else {
        if (compareSet.length >= 3) compareSet.shift();
        compareSet.push(id);
      }
      renderCompare();
      renderCategoryProducts();
    }
  });

  window.applyCatalogSearch = function (q, shouldScroll) {
    if (!mobileListRoot) return;
    searchQuery = q || '';
    if (searchInputInline && searchInputInline.value !== searchQuery) searchInputInline.value = searchQuery;
    if (searchQuery) {
      activeCatId = 'all';
      activeCatKey = 'all';
      activeSub = 'all';
      window.BindTopCategory('all');
    } else {
      const def = mobileListRoot.dataset.defaultView === 'all' ? 'all' : '4';
      window.BindTopCategory(def);
    }
    if (shouldScroll) mobileListRoot.scrollIntoView({ behavior: 'smooth' });
  };

  searchInputInline?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    if (searchQuery.trim() && activeCatKey !== 'all') {
      activeCatId = 'all';
      activeCatKey = 'all';
      activeSub = 'all';
      document.querySelectorAll('.category-list li').forEach((li) => li.classList.remove('active'));
      document.querySelector('.category-list [data-cat-jump="all"]')?.parentElement?.classList.add('active');
    }
    renderCategoryProducts();
  });

  function syncFromHash() {
    const h = window.location.hash || '';
    if (h.startsWith('#model=')) {
      const slug = decodeURIComponent(h.slice('#model='.length));
      openModal(slug, 'specs', false);
    } else {
      closeModal(true);
      if (h.startsWith('#cat-') && mobileListRoot) {
        const key = h.slice('#cat-'.length);
        window.BindTopCategory(keyToCatId(key));
      }
    }
  }

  window.addEventListener('popstate', syncFromHash);
  window.addEventListener('hashchange', syncFromHash);

  // Initialize catalogue when #mobile-list exists
  if (mobileListRoot && products.length > 0) {
    if (staticFallback) {
      staticFallback.hidden = true;
      staticFallback.innerHTML = '';
    }
    const urlParams = new URLSearchParams(window.location.search);
    const initialQ = (urlParams.get('q') || '').trim();
    if (initialQ) {
      window.applyCatalogSearch(initialQ, false);
    } else {
      const def = mobileListRoot.dataset.defaultView === 'all' ? 'all' : '4';
      window.BindTopCategory(def);
    }
  }
  syncFromHash();
})();
