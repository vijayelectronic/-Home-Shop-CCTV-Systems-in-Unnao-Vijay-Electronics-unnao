import { esc, waHref, joinPath, joinUrl, renderLocationSummary } from './layout.mjs';

export const CATEGORY_META = {
  nvr: { name: 'Network Video Recorder (NVR)', short: 'NVR (IP रिकॉर्डर)', desc: 'IP कैमरों की रिकॉर्डिंग, PoE नेटवर्क व मल्टी-चैनल स्टोरेज के लिए CP PLUS NVR श्रृंखला।' },
  dvr: { name: 'Digital Video Recorder (DVR)', short: 'DVR (HD/हाइब्रिड रिकॉर्डर)', desc: 'कोएक्सियल Analog HD और अतिरिक्त IP कैमरों को जोड़ने वाले हाइब्रिड DVR मॉडल।' },
  ip: { name: 'Network Camera (IP)', short: 'IP कैमरे', desc: 'PoE और नेटवर्क केबल पर चलने वाले हाई-क्लैरिटी बुलेट, डोम, वेंडल व बॉक्स IP कैमरे।' },
  analog: { name: 'Analog HD Camera', short: 'Analog HD कैमरे', desc: '3+1 कोएक्सियल केबल पर चलने वाले 2.4MP, 5MP, illumax व Guard+ सीरीज़ कैमरे।' },
  ezyhome: { name: 'EzyHome Wi-Fi & 4G', short: 'Wi-Fi व 4G कैमरे', desc: 'बिना DVR की जरूरत के सीधे मोबाइल ऐप से चलने वाले स्मार्ट Wi-Fi व 4G SIM कैमरे।' },
  ptz: { name: 'Speed Dome (PTZ)', short: 'PTZ ज़ूम कैमरे', desc: 'बड़े मैदान, फैक्ट्री या यार्ड के लिए 25x–45x ऑप्टिकल ज़ूम व पैन-टिल्ट कैमरे।' },
  vdp: { name: 'Video Door Phones (VDP)', short: 'वीडियो डोर फोन', desc: 'घर और ऑफिस के मुख्य गेट पर विज़िटर पहचान व इंटरकॉम कॉलिंग सिस्टम।' },
  attendance: { name: 'Time & Attendance', short: 'बायोमेट्रिक अटेंडेंस', desc: 'स्कूल, ऑफिस और संस्थानों के लिए फेस व फिंगरप्रिंट अटेंडेंस टर्मिनल।' },
  switches: { name: 'PoE Switches', short: 'PoE स्विच', desc: 'IP कैमरों को एक ही CAT6 केबल से डेटा व पावर देने वाले PoE नेटवर्क स्विच।' }
};

const AREA_LABEL_EN = {
  'उन्नाव शहर': 'Unnao City',
  'शुक्लागंज': 'Shuklaganj',
  'सफीपुर': 'Safipur',
  'बांगरमऊ': 'Bangarmau',
  'नवाबगंज': 'Nawabganj',
  'पुरवा': 'Purwa',
  'हसनगंज': 'Hasanganj'
};

function truncateWords(text, maxLen) {
  const s = String(text || '').trim();
  if (s.length <= maxLen) return s;
  const sliced = s.slice(0, maxLen - 1);
  const cut = sliced.lastIndexOf(' ');
  return (cut > 10 ? sliced.slice(0, cut) : sliced).replace(/[-–—,\s]+$/, '') + '…';
}

function fitProductTitle(model, name) {
  const suffix = ' | Vijay Electronics Unnao';
  const budget = Math.max(16, 62 - model.length - 3 - suffix.length);
  const shortName = truncateWords(name, budget);
  const candidate = `${model} — ${shortName}${suffix}`;
  return candidate.length <= 64 ? candidate : `${model}${suffix}`;
}

function fitProductDescription(model, name) {
  const prefix = `${model} (`;
  const suffix = ') डेटाशीट PDF, फीचर्स व उन्नाव CP PLUS CCTV इंस्टॉलेशन सहायता — विजय इलेक्ट्रॉनिक्स 8090090051।';
  const budget = Math.max(12, 158 - prefix.length - suffix.length);
  const shortName = truncateWords(name, budget);
  return `${prefix}${shortName}${suffix}`;
}

function renderFaqSection(heading, faqs) {
  return `
    <div style="margin-top:22px;">
      <h2 style="font-size:19px; font-weight:800; color:#242a30; margin:0 0 10px;">${esc(heading)}</h2>
      <div class="ve-faq-list">
        ${faqs
          .map(
            (item, i) => `
          <details class="ve-faq-item" ${i === 0 ? 'open' : ''}>
            <summary>${esc(item.q)}</summary>
            <p>${esc(item.a)}</p>
          </details>`
          )
          .join('')}
      </div>
    </div>`;
}

function buildFaqSchema(pageUrl, faqs) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };
}

function renderProductPicture(basePath, p, eager = false) {
  const ff = p.formFactor || 'nvr';
  const imgRel = p.img || `assets/svg/${ff}.svg`;
  const catShort = CATEGORY_META[p.mainCategory]?.short || ff;
  const alt = `${p.model} (${p.name}) — ${catShort}`;
  return `<img src="${esc(joinPath(basePath, imgRel))}" alt="${esc(alt)}" width="240" height="180" loading="${eager ? 'eager' : 'lazy'}" decoding="async" onerror="window.imgError && window.imgError(this, '${esc(ff)}')" />`;
}

function renderCatalogShell(basePath, products, { defaultView = 'home' } = {}) {
  return `
    <div id="mobile-list" class="section-container seprate-tittle-full bg-white" data-default-view="${esc(defaultView)}">
      <div class="container">
        <div class="section-title-bar">
          <h2 class="section-title">
            Our Products - CP PLUS
            <small>नीचे किसी भी श्रेणी पर क्लिक करके संबंधित मॉडल (NVR, DVR, IP Camera, Analog HD, Wi-Fi व 4G, PTZ, VDP, PoE Switches) देखें, डेटाशीट PDF डाउनलोड करें और तुलना करें।</small>
          </h2>
          <button type="button" class="show-all-link" id="allcategoryshow" data-cat-jump="all">SHOW ALL (113)</button>
        </div>

        <div class="category-container">
          <aside class="category-sidebar" aria-label="CP PLUS उत्पाद श्रेणियाँ">
            <ul class="category-list">
              <li class="list-header">Top Categories</li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="all"><i class="fa-solid fa-layer-group" aria-hidden="true"></i> सभी 113 मॉडल देखें</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="4"><i class="fa-solid fa-angle-right"></i> Network Video Recorder (NVR)</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="8"><i class="fa-solid fa-angle-right"></i> Digital Video Recorder (DVR)</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="5"><i class="fa-solid fa-angle-right"></i> Network Camera (IP)</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="9"><i class="fa-solid fa-angle-right"></i> Analog HD Camera</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="168"><i class="fa-solid fa-angle-right"></i> illumax Color Night</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="137"><i class="fa-solid fa-angle-right"></i> Guard+</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="3"><i class="fa-solid fa-angle-right"></i> Speed Dome (PTZ)</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="116"><i class="fa-solid fa-angle-right"></i> EzyHome Wi-Fi &amp; 4G</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="1"><i class="fa-solid fa-angle-right"></i> Video Door Phones (VDP)</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="2"><i class="fa-solid fa-angle-right"></i> Time &amp; Attendance</button></li>
              <li><button type="button" class="cat-sidebar-btn" data-cat-jump="152"><i class="fa-solid fa-angle-right"></i> Switches &amp; Accessories</button></li>
            </ul>
          </aside>

          <div class="category-detail">
            <div class="category-featured-box">
              <div id="divproductcat"></div>
            </div>

            <div class="category-search-inline">
              <label class="sr-only" for="catalogSearchInput">मॉडल नंबर या नाम खोजें</label>
              <input id="catalogSearchInput" type="search" placeholder="यहाँ मॉडल नंबर लिखकर तुरंत खोजें (जैसे CP-UNR, CP-UVR, CP-Z45Q, EZ-S35T)..." />
            </div>

            <div class="category-item list" id="divproductsubcat"></div>
          </div>
        </div>

        <div id="comparePanel" class="compare-box" hidden>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
            <h3 style="margin:0; font-size:16px; font-weight:700;">मॉडल तुलना (Model Comparison)</h3>
            <button type="button" id="clearCompareBtn" class="btn btn-sm btn-outline-danger">तुलना साफ़ करें</button>
          </div>
          <div id="compareBody"></div>
        </div>

        <div class="category-active-header" id="categoryCountBanner"></div>
        <div class="category-products-grid" id="category-products-container"></div>
      </div>
    </div>
  `;
}

export function renderHomePage({ biz, origin, basePath, products }) {
  const sliderBanners = [
    { stem: 'assets/orig/banners/0bf96a04-8e23-4f7f-bff7-3228e15a0545', alt: 'CP PLUS ईज़ीकैम स्मार्ट सुरक्षा कैमरा बैनर' },
    { stem: 'assets/orig/banners/f65aa853-b0a8-4b13-8b31-a39ac50c71d1', alt: 'CP PLUS CP-SL06K सोलर पैनल कैमरा किट बैनर' },
    { stem: 'assets/orig/banners/5164f5fa-9ccd-44d6-a75a-299d85265ba4', alt: 'CP PLUS स्मार्ट Wi-Fi सुरक्षा कैमरा श्रृंखला बैनर' },
    { stem: 'assets/orig/banners/de1c07a9-5cb3-42c8-b72c-fde5af57a829', alt: 'CP PLUS illumax कलर नाइट विज़न कैमरा बैनर' },
    { stem: 'assets/orig/banners/62d4228d-0525-498c-a220-2e12f2a8933f', alt: 'CP PLUS वाहन डैशकैम सुरक्षा बैनर' },
    { stem: 'assets/orig/banners/cf82a6da-9a5e-4d33-b8d4-b2380aceebc9', alt: 'CP PLUS स्मार्ट सर्विलांस कैमरा समाधान बैनर' }
  ];

  const firstBanner960 = joinPath(basePath, `${sliderBanners[0].stem}-960.webp`);
  const firstBanner1900 = joinPath(basePath, `${sliderBanners[0].stem}.webp`);
  const homeExtraHead = `<link rel="preload" as="image" href="${esc(firstBanner1900)}" imagesrcset="${esc(firstBanner960)} 960w, ${esc(firstBanner1900)} 1900w" imagesizes="100vw" fetchpriority="high" />`;

  const trendingSpecs = [
    { id: 'cp_36', tag: 'Trending', shortName: '16Ch. 5MP Smart AI DVR' },
    { id: 'cp_1', tag: 'Best Seller', shortName: '4 Ch. 4K Network Video Recorder' },
    { id: 'cp_43', tag: 'Dual Light', shortName: '2MP Dual Light Smart Bullet IP' },
    { id: 'cp_64', tag: 'Full Color', shortName: '2.4MP Full Color Bullet Camera' },
    { id: 'cp_86', tag: '360° Wi-Fi', shortName: '4MP Smart Wi-Fi 360° PT Camera' },
    { id: 'cp_112', tag: 'PoE Gigabit', shortName: 'Gigabit PoE Switches' }
  ];

  const trendingCardsHtml = trendingSpecs
    .map((item) => {
      const p = products.find((x) => x.id === item.id);
      if (!p) return '';
      const waMsg = `नमस्ते विजय इलेक्ट्रॉनिक्स, मुझे उन्नाव में ${p.model} (${p.name}) के बारे में जानकारी व अनुमान चाहिए।`;
      return `
        <article class="trending-item-card" data-product-id="${esc(p.id)}">
          <span class="badge badge-danger" style="position:absolute; top:8px; left:8px; background:#cf1d22; color:#fff; font-size:10px;">${esc(item.tag)}</span>
          <div class="trending-thumb">${renderProductPicture(basePath, p, true)}</div>
          <h3 style="font-size:13.5px; font-weight:700; margin:8px 0 3px; color:#242a30; word-break:break-word;">${esc(p.model)}</h3>
          <p style="font-size:11.5px; color:#5e6670; margin:0 0 8px;">${esc(item.shortName)}</p>
          <div class="card-btn-row mb-1">
            <button type="button" class="btn-card-action btn-view-specs" data-open-modal="${esc(p.id)}" data-modal-tab="specs"><i class="fa-solid fa-list-check"></i> Data</button>
            <button type="button" class="btn-card-action btn-view-manual" data-open-modal="${esc(p.id)}" data-modal-tab="manual"><i class="fa-solid fa-book-open"></i> Manual</button>
          </div>
          <a href="${esc(waHref(biz, waMsg))}" target="_blank" rel="noopener noreferrer" class="btn-enquire-whatsapp btn-block" style="font-size:11.5px; padding:6px 8px;">
            <i class="fa-brands fa-whatsapp"></i> Enquire
          </a>
        </article>`;
    })
    .join('');

  const serviceSchema = {
    '@type': 'Service',
    '@id': `${joinUrl(origin, basePath, '')}#cctv-service`,
    name: 'CCTV Camera Installation, Repair & DVR/NVR Service in Unnao',
    serviceType: 'CCTV Camera Installation and Repair',
    provider: { '@id': `${joinUrl(origin, basePath, '')}#organization` },
    areaServed: {
      '@type': 'City',
      name: biz.primaryCity,
      containedInPlace: { '@type': 'State', name: biz.state }
    },
    description: 'उन्नाव में घर, दुकान, ऑफिस और स्कूल के लिए CCTV कैमरा इंस्टॉलेशन, रिपेयर, वायरिंग, DVR/NVR और मोबाइल लाइव व्यू सेटअप।'
  };

  const homeFaqs = [
    {
      q: 'उन्नाव में चार कैमरे लगवाने का खर्च किन चीजों से तय होता है?',
      a: '2, 4 या 8 कैमरा सेट का खर्च एक तय रेट नहीं होता — यह कैमरों की संख्या व प्रकार (Analog HD या IP, Night Vision या Full Colour), DVR/NVR रिकॉर्डर, हार्ड डिस्क (500GB/1TB/2TB), केबल लंबाई (Coaxial/CAT6), पावर सप्लाई/PoE, फिटिंग लेबर और मोबाइल लाइव व्यू सेटअप पर निर्भर करता है।'
    },
    {
      q: 'क्या बिना इंटरनेट के भी CCTV कैमरों की रिकॉर्डिंग होती है?',
      a: 'हाँ, DVR या NVR में लगी हार्ड डिस्क (HDD) में रिकॉर्डिंग बिना इंटरनेट के भी लगातार चलती है। इंटरनेट की जरूरत केवल मोबाइल ऐप (gCMOB/iCMOB) पर दूर से लाइव व्यू देखने के लिए होती है।'
    },
    {
      q: 'क्या पुराने CCTV कैमरे या पुरानी वायरिंग दोबारा चल सकते हैं?',
      a: 'साइट जाँच में कॉपर केबल, BNC/DC जॉइंट, 12V पावर सप्लाई और DVR/NVR की compatibility देखी जाती है। केवल केबल, एडॉप्टर या कुछ हिस्से खराब होने पर पूरा सिस्टम बदले बिना सुधार संभव है।'
    },
    {
      q: 'विजय इलेक्ट्रॉनिक्स उन्नाव कहाँ स्थित है और संपर्क कैसे करें?',
      a: 'विजय इलेक्ट्रॉनिक्स (Vijay Electronics), 9 पुरानी बाजार, उन्नाव (9 Purani Bazar, Unnao 209801, Uttar Pradesh) — CP PLUS CCTV camera shop, sales, dealer, installation & repair के लिए +91 8090090051 पर कॉल या WhatsApp करें।'
    }
  ];

  const homeFaqSchema = buildFaqSchema(joinUrl(origin, basePath, ''), homeFaqs);

  const content = `
    <!-- Instant Unnao H1 & Direct Call / WhatsApp Strip -->
    <section class="ve-hero-strip">
      <div class="container ve-hero-strip-inner">
        <div>
          <h1>उन्नाव में घर और दुकान के लिए CP PLUS कैमरा सेट</h1>
          <p>2, 4 या 8 कैमरों का सेट चुनें या पुराने कैमरे/DVR ठीक कराएँ — कैमरे, DVR/NVR, HDD, वायरिंग और फिटिंग का अलग-अलग खर्च पूछें।</p>
        </div>
        <div class="ve-hero-ctas">
          <a class="btn-ve-call" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone"></i> कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn-ve-wa" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> फिटिंग का खर्च पूछें</a>
          <a class="btn-ve-dark" href="${esc(waHref(biz, biz.whatsapp.cameraCountMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> मेरे यहाँ कितने कैमरे लगेंगे?</a>
        </div>
      </div>
    </section>

    <!-- BEGIN #slider (Original 6 Animated CP PLUS Banners) -->
    <div id="slider" aria-label="प्रमुख CP PLUS बैनर स्लाइडर">
      <div id="main-carousel" class="carousel slide">
        <div class="carousel-inner">
          ${sliderBanners
            .map((b, idx) => {
              const s960 = joinPath(basePath, `${b.stem}-960.webp`);
              const s1900 = joinPath(basePath, `${b.stem}.webp`);
              return `
          <div class="carousel-item ${idx === 0 ? 'active' : ''}">
            <img src="${esc(s1900)}" srcset="${esc(s960)} 960w, ${esc(s1900)} 1900w" sizes="100vw" alt="${esc(b.alt)}" width="1900" height="568" loading="${idx === 0 ? 'eager' : 'lazy'}" ${idx === 0 ? 'fetchpriority="high"' : ''} decoding="async" />
          </div>`;
            })
            .join('')}
        </div>
        <button type="button" class="carousel-arrow prev" id="carouselPrevBtn" aria-label="पिछली स्लाइड"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
        <button type="button" class="carousel-arrow next" id="carouselNextBtn" aria-label="अगली स्लाइड"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
        <div class="carousel-dots" id="carouselDots" role="tablist" aria-label="स्लाइड चुनें">
          ${sliderBanners
            .map(
              (_, idx) => `<button type="button" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" class="carousel-dot ${idx === 0 ? 'active' : ''}" data-slide-to="${idx}" aria-label="स्लाइड ${idx + 1}"></button>`
            )
            .join('')}
        </div>
      </div>
    </div>
    <!-- END #slider -->

    <!-- BEGIN #promotions (Original We Offer Banners) -->
    <section id="promotions" class="section-container seprate-tittle-full bg-white">
      <div class="container">
        <div class="section-title-bar">
          <h2 class="section-title">
            We Offer - ${esc(biz.businessName)}
            <small>उन्नाव में घर, दुकान, स्कूल, ऑफिस और गोदाम के लिए CP PLUS कैमरे, इंस्टॉलेशन, वायरिंग सुधार व DVR/NVR सर्विस — संपर्क: ${esc(biz.phone.display)}।</small>
          </h2>
          <a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}" class="show-all-link">सभी 113 मॉडल देखें</a>
        </div>

        <div class="promotions-grid">
          <button type="button" class="promo-banner-btn" data-cat-jump="116" aria-label="EzyHome Wi-Fi और 4G कैमरे देखें">
            <img src="${esc(joinPath(basePath, 'assets/orig/weoffer/a93ace42-3987-4c7f-8e95-6f0fa51cd310.webp'))}" alt="EzyKam स्मार्ट वाई-फाई कैमरा प्रोमो बैनर" width="566" height="342" loading="lazy" />
          </button>
          <button type="button" class="promo-banner-btn" data-cat-jump="5" aria-label="Network IP कैमरे देखें">
            <img src="${esc(joinPath(basePath, 'assets/orig/weoffer/2c0d47da-8983-4729-a25e-568ebd2b84bd.webp'))}" alt="नेटवर्क IP CCTV कैमरा प्रोमो बैनर" width="278" height="165" loading="lazy" />
          </button>
          <button type="button" class="promo-banner-btn" data-cat-jump="9" aria-label="Analog HD कैमरे देखें">
            <img src="${esc(joinPath(basePath, 'assets/orig/weoffer/535916d9-e22f-4e7f-8050-92f547673c03.webp'))}" alt="एनालॉग HD CCTV कैमरा प्रोमो बैनर" width="278" height="165" loading="lazy" />
          </button>
        </div>
      </div>
    </section>
    <!-- END #promotions -->

    <!-- BEGIN #trending-items (Original 6 CP PLUS Trending Cards with Real Photos) -->
    <section id="trending-items" class="section-container">
      <div class="container">
        <h2 class="section-title">
          Trending CP PLUS Items
          <small>लोकप्रिय व भरोसेमंद CP PLUS मॉडल — डेटा और मैनुअल देखने के लिए कार्ड पर क्लिक करें या सीधे ${esc(biz.phone.display)} पर WhatsApp करें।</small>
        </h2>
        <div class="trending-grid">
          ${trendingCardsHtml}
        </div>
      </div>
    </section>
    <!-- END #trending-items -->

    <!-- BEGIN #mobile-list (Original Category Sidebar + Dynamic Catalogue) -->
    ${renderCatalogShell(basePath, products, { defaultView: 'home' })}
    <!-- END #mobile-list -->

    <!-- Compact Unnao 4-Camera Cost Breakdown & FAQs (Matches Theme) -->
    <section id="unnao-guide" class="section-container" style="background:#f4f6f8;">
      <div class="container">
        <h2 class="section-title">
          उन्नाव में चार कैमरे लगवाने का खर्च किन चीजों से तय होता है?
          <small>किसी भी 2, 4 या 8 कैमरा सेट का खर्च एक जैसी तय कीमत नहीं होता — नीचे दिए हर हिस्से के अनुसार अलग-अलग अनुमान मिलता है:</small>
        </h2>

        <div class="ve-grid-2-desktop" style="align-items:start; margin-bottom:24px;">
          <div class="table-wrap">
            <table class="spec-table">
              <thead>
                <tr><th>खर्च तय करने वाला हिस्सा</th><th>क्या अंतर पड़ता है?</th></tr>
              </thead>
              <tbody>
                <tr><th>1. कैमरे (2 / 4 / 8 यूनिट)</th><td>Analog HD या Network IP, इंडोर Dome या आउटडोर Bullet, सामान्य IR या Full Colour नाइट विज़न, और बिना वाईफाई वाले 4G SIM कैमरे।</td></tr>
                <tr><th>2. DVR या NVR रिकॉर्डर</th><td>Analog सिस्टम में 4/8/16 Ch. DVR और IP कैमरों में NVR लगता है।</td></tr>
                <tr><th>3. हार्ड डिस्क (HDD)</th><td>500GB, 1TB या 2TB Surveillance Hard Disk — रिकॉर्डिंग क्षमता इसी से तय होती है।</td></tr>
                <tr><th>4. केबल की लंबाई</th><td>गेट व कमरों से DVR/NVR तक 3+1 Coaxial या CAT6 केबल की कुल मीटर दूरी व PVC पाइप।</td></tr>
                <tr><th>5. Power / PoE व बॉक्स</th><td>SMPS व BNC/DC पिन या PoE Switch व RJ45 कनेक्टर एवं आउटडोर PVC बॉक्स।</td></tr>
                <tr><th>6. फिटिंग व वायरिंग</th><td>दीवार ड्रिलिंग, पाइपिंग क्लैम्प, कैमरा एंगल सेटिंग और रैक व्यवस्थित करना।</td></tr>
                <tr><th>7. मोबाइल लाइव व्यू</th><td>राउटर LAN कनेक्शन से gCMOB / iCMOB ऐप पर लाइव व रिकॉर्डिंग प्लेबैक चालू करना।</td></tr>
              </tbody>
            </table>
          </div>

          <div class="ve-card" id="camera-count-guide">
            <h3>मेरे यहाँ कितने कैमरे लगेंगे? (2 / 4 / 8 Camera Setup Guide Unnao)</h3>
            <p style="font-size:13.5px; color:#343a40;">Vijay Electronics (CP PLUS CCTV camera shop &amp; dealer, 9 Purani Bazar, Unnao 209801) पर घर और दुकान के अनुसार अलग-अलग सेटअप उपलब्ध हैं:</p>
            <ul>
              <li><strong>2 कैमरे:</strong> छोटी दुकान, एंट्री गेट व काउंटर।</li>
              <li><strong>4 कैमरे:</strong> सामान्य घर या शोरूम (2 आउटडोर Bullet + 2 इंडोर Dome)।</li>
              <li><strong>8 कैमरे:</strong> बड़ा मकान, स्कूल या गोदाम।</li>
              <li><strong>बिना वाईफाई 4G व Wi-Fi कैमरे:</strong> ईज़ीहोम 4G SIM और 360° PT मॉडल।</li>
            </ul>
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;">
              <a href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer" class="btn-ve-wa"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> फिटिंग का खर्च पूछें</a>
              <a href="${esc(waHref(biz, biz.whatsapp.repairMessage))}" target="_blank" rel="noopener noreferrer" class="btn-ve-dark"><i class="fa-solid fa-wrench" aria-hidden="true"></i> रिपेयर WhatsApp</a>
              <a href="${esc(joinPath(basePath, 'service-areas/'))}" class="show-all-link">उन्नाव सेवा क्षेत्र देखें</a>
            </div>
          </div>
        </div>
        ${renderFaqSection('उन्नाव CCTV कैमरा सेटअप व खर्च से जुड़े आम सवाल (AEO FAQ)', homeFaqs)}
      </div>
    </section>

    <!-- BEGIN #Solutions-items (Original 6 Solutions Cards with Original Icons) -->
    <section id="Solutions-items" class="section-container bg-white">
      <div class="container">
        <h2 class="section-title">
          Our Solutions
          <small>बैंक, दुकान, फैक्ट्री, स्कूल, घर और अस्पताल — हर जगह की सुरक्षा जरूरत के अनुसार उन्नाव में CCTV समाधान।</small>
        </h2>
        <div class="ve-solutions-grid">
          <article class="ve-solution-card">
            <div class="ve-solution-icon"><img src="${esc(joinPath(basePath, 'assets/orig/misc/solution-banking-icon.png'))}" alt="बैंक व एटीएम सुरक्षा आइकन" width="52" height="52" loading="lazy" /></div>
            <div>
              <h3 style="font-size:16px; font-weight:700; margin:0 0 4px;">Banking &amp; ATMs</h3>
              <p style="font-size:13px; color:#5e6670; margin:0 0 6px;">एटीएम व ब्रांच प्रवेश, कैश काउंटर और मजबूत रिकॉर्डिंग बैकअप।</p>
              <a href="${esc(biz.phone.telHref)}" class="text-danger" style="font-size:12.5px; font-weight:700;">जानकारी लें <i class="fa-solid fa-angle-right"></i></a>
            </div>
          </article>
          <article class="ve-solution-card">
            <div class="ve-solution-icon"><img src="${esc(joinPath(basePath, 'assets/orig/misc/solutions-shopping-retail-icon.png'))}" alt="दुकान व शोरूम सुरक्षा आइकन" width="52" height="52" loading="lazy" /></div>
            <div>
              <h3 style="font-size:16px; font-weight:700; margin:0 0 4px;">Retail &amp; Showrooms</h3>
              <p style="font-size:13px; color:#5e6670; margin:0 0 6px;">कैश काउंटर पर साफ व्यू, एंट्री गेट WDR और गोदाम रैक कवरेज।</p>
              <a href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}" class="text-danger" style="font-size:12.5px; font-weight:700;">इंस्टॉलेशन गाइड <i class="fa-solid fa-angle-right"></i></a>
            </div>
          </article>
          <article class="ve-solution-card">
            <div class="ve-solution-icon"><img src="${esc(joinPath(basePath, 'assets/orig/misc/solution-industrail-icon.png'))}" alt="फैक्ट्री व गोदाम सुरक्षा आइकन" width="52" height="52" loading="lazy" /></div>
            <div>
              <h3 style="font-size:16px; font-weight:700; margin:0 0 4px;">Factories &amp; Warehouses</h3>
              <p style="font-size:13px; color:#5e6670; margin:0 0 6px;">लंबी दूरी PoE केबलिंग, लोडिंग गेट व परिधि निगरानी।</p>
              <a href="${esc(joinPath(basePath, 'cctv-amc/'))}" class="text-danger" style="font-size:12.5px; font-weight:700;">AMC सेवा <i class="fa-solid fa-angle-right"></i></a>
            </div>
          </article>
          <article class="ve-solution-card">
            <div class="ve-solution-icon"><img src="${esc(joinPath(basePath, 'assets/orig/misc/solutions-education-icon.png'))}" alt="स्कूल व कॉलेज सुरक्षा आइकन" width="52" height="52" loading="lazy" /></div>
            <div>
              <h3 style="font-size:16px; font-weight:700; margin:0 0 4px;">Schools &amp; Colleges</h3>
              <p style="font-size:13px; color:#5e6670; margin:0 0 6px;">गेट, कॉरिडोर, सीढ़ियाँ, ऑफिस व रैक सुरक्षित NVR स्थापना।</p>
              <a href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}" class="text-danger" style="font-size:12.5px; font-weight:700;">सेटअप विवरण <i class="fa-solid fa-angle-right"></i></a>
            </div>
          </article>
          <article class="ve-solution-card">
            <div class="ve-solution-icon"><img src="${esc(joinPath(basePath, 'assets/orig/misc/solutions-real-estate-icon.png'))}" alt="घर व विला सुरक्षा आइकन" width="52" height="52" loading="lazy" /></div>
            <div>
              <h3 style="font-size:16px; font-weight:700; margin:0 0 4px;">Homes, Villas &amp; Societies</h3>
              <p style="font-size:13px; color:#5e6670; margin:0 0 6px;">मेन गेट, पार्किंग, कलर नाइट विज़न, VDP व मोबाइल लाइव व्यू।</p>
              <a href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}" class="text-danger" style="font-size:12.5px; font-weight:700;">घर के पैकेज <i class="fa-solid fa-angle-right"></i></a>
            </div>
          </article>
          <article class="ve-solution-card">
            <div class="ve-solution-icon"><img src="${esc(joinPath(basePath, 'assets/orig/misc/solution-hospitality-health-care-icon.png'))}" alt="अस्पताल व क्लीनिक सुरक्षा आइकन" width="52" height="52" loading="lazy" /></div>
            <div>
              <h3 style="font-size:16px; font-weight:700; margin:0 0 4px;">Hospitals &amp; Clinics</h3>
              <p style="font-size:13px; color:#5e6670; margin:0 0 6px;">प्रवेश द्वार, मेडिकल काउंटर, गलियारे व निरंतर रिकॉर्डिंग जांच।</p>
              <a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}" class="text-danger" style="font-size:12.5px; font-weight:700;">DVR/NVR सहायता <i class="fa-solid fa-angle-right"></i></a>
            </div>
          </article>
        </div>
      </div>
    </section>
    <!-- END #Solutions-items -->

    <!-- BEGIN #policy (Original 4 Support Cards Strip) -->
    <section id="policy" class="section-container" style="background:#f8f9fa; border-top:1px solid #e2e7eb;">
      <div class="container">
        <h2 class="sr-only">विजय इलेक्ट्रॉनिक्स उन्नाव सहायता व सेवा विकल्प</h2>
        <div class="ve-policy-grid">
          <div class="ve-policy-card">
            <div class="ve-policy-icon"><i class="fa-solid fa-phone" aria-hidden="true"></i></div>
            <div>
              <h3 style="font-size:15px; font-weight:700; margin:0 0 4px;">कॉल सेल्स व सर्विस</h3>
              <p style="font-size:13px; color:#525860; margin:0;">अनुमान व तकनीकी सहायता:<br /><a href="${esc(biz.phone.telHref)}" class="text-danger" style="font-weight:700;">${esc(biz.phone.display)}</a></p>
            </div>
          </div>
          <div class="ve-policy-card">
            <div class="ve-policy-icon"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></div>
            <div>
              <h3 style="font-size:15px; font-weight:700; margin:0 0 4px;">WhatsApp सहायता</h3>
              <p style="font-size:13px; color:#525860; margin:0;">इलाका व जरूरत भेजें:<br /><a href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer" style="color:#15803d; font-weight:700;">मैसेज भेजें</a></p>
            </div>
          </div>
          <div class="ve-policy-card">
            <div class="ve-policy-icon"><i class="fa-solid fa-wrench" aria-hidden="true"></i></div>
            <div>
              <h3 style="font-size:15px; font-weight:700; margin:0 0 4px;">CCTV रिपेयर व AMC</h3>
              <p style="font-size:13px; color:#525860; margin:0;"><a href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">No Video जांच, रीवायरिंग</a> व <a href="${esc(joinPath(basePath, 'cctv-amc/'))}">AMC सेवा</a>।</p>
            </div>
          </div>
          <div class="ve-policy-card">
            <div class="ve-policy-icon"><i class="fa-solid fa-file-pdf" aria-hidden="true"></i></div>
            <div>
              <h3 style="font-size:15px; font-weight:700; margin:0 0 4px;">113 CP PLUS मॉडल गाइड</h3>
              <p style="font-size:13px; color:#525860; margin:0;">हर मॉडल की <a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">डेटाशीट PDF व तुलना</a> उपलब्ध।</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  return {
    title: 'Home-Shop-CCTV-Systems-in-Unnao-Vijay-Electronics-unnao',
    description: 'उन्नाव में 2, 4 या 8 कैमरों का सेट चुनें। कैमरे, DVR या NVR, हार्ड डिस्क, वायरिंग और फिटिंग का अलग-अलग खर्च पूछें। विजय इलेक्ट्रॉनिक्स 8090090051।',
    relPath: '',
    currentNav: 'home',
    breadcrumbs: [],
    extraHead: homeExtraHead,
    extraSchemas: [serviceSchema, homeFaqSchema],
    extraScripts: ['js/products_data.js', 'js/catalog.js'],
    content
  };
}

export function renderInstallationPage({ biz, origin, basePath }) {
  const serviceSchema = {
    '@type': 'Service',
    '@id': `${joinUrl(origin, basePath, 'cctv-installation-unnao/')}#service`,
    name: 'CCTV Camera Installation in Unnao',
    serviceType: 'CCTV Camera Installation',
    provider: { '@id': `${joinUrl(origin, basePath, '')}#organization` },
    areaServed: { '@type': 'City', name: biz.primaryCity }
  };

  const installFaqs = [
    {
      q: '4 camera CCTV set price with installation in Unnao किन हिस्सों से बनता है?',
      a: 'उन्नाव में 4 कैमरा सेट (CP Plus 4 camera set with DVR or NVR and hard disk) का खर्च कैमरा मॉडल, HDD साइज, केबल मीटर लंबाई, SMPS/PoE और CCTV fitting charges पर निर्भर करता है — हर आइटम का अलग-अलग विवरण कॉल या WhatsApp पर मिलता है।'
    },
    {
      q: 'घर या दुकान (dukan) के लिए 2 camera या 8 camera setup कब चुनें?',
      a: 'छोटी दुकान या एक प्रवेश द्वार के लिए 2 camera setup पर्याप्त होता है, सामान्य घर/शोरूम में 4 कैमरे, और बड़े मकान, स्कूल या warehouse CCTV setup में 8 या अधिक कैमरे लगते हैं।'
    }
  ];
  const installFaqSchema = buildFaqSchema(joinUrl(origin, basePath, 'cctv-installation-unnao/'), installFaqs);

  const content = `
    <section class="ve-page-hero">
      <div class="container">
        <h1>उन्नाव में घर, दुकान और स्कूल के लिए CCTV कैमरा इंस्टॉलेशन</h1>
        <p>Unnao में अनुभवी CCTV installer द्वारा सही जगह, लेंस, नाइट विज़न और केबल रूटिंग के लिए साइट सर्वे के बाद ही इंस्टॉलेशन किया जाता है।</p>
        <div class="ve-hero-ctas">
          <a class="btn-ve-call" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone" aria-hidden="true"></i> साइट सर्वे कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn-ve-wa" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> फिटिंग का खर्च पूछें</a>
          <a class="btn-ve-dark" href="${esc(waHref(biz, biz.whatsapp.cameraCountMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> मेरे यहाँ कितने कैमरे लगेंगे?</a>
        </div>
      </div>
    </section>

    <section class="ve-section">
      <div class="container ve-grid-3">
        <article class="ve-card">
          <h2>घर (Home &amp; Villa CCTV)</h2>
          <ul>
            <li>मेन गेट व गली कवर करने के लिए आउटडोर Bullet (IP67 व नाइट विज़न)</li>
            <li>कार/बाइक पार्किंग और पोर्च के लिए उचित ऊँचाई (लगभग 9–11 फीट)</li>
            <li>2 camera setup for home या 4 कैमरों के लिए इंडोर Dome कैमरा</li>
            <li>TV पर सीधा HDMI डिस्प्ले और घर के Wi-Fi से मोबाइल लाइव व्यू</li>
          </ul>
        </article>
        <article class="ve-card">
          <h2>दुकान व शोरूम (Shop CCTV Fitting)</h2>
          <ul>
            <li>कैश काउंटर के ठीक ऊपर साफ चेहरा और लेनदेन दिखने वाला एंगल</li>
            <li>ग्राहक प्रवेश द्वार पर बैक-लाइट से बचने वाला WDR/DWDR कैमरा</li>
            <li>Dukan me camera lagwane हेतु कंड्यूट पाइप के साथ सुरक्षित आउटडोर फिटिंग</li>
            <li>आवाज़ रिकॉर्डिंग जरूरत होने पर Built-in Mic मॉडल का विकल्प</li>
          </ul>
        </article>
        <article class="ve-card">
          <h2>स्कूल, कोचिंग, ऑफिस व गोदाम</h2>
          <ul>
            <li>मेन एंट्री गेट, कॉरिडोर, सीढ़ियाँ, स्टॉक क्षेत्र और रिसेप्शन कवरेज</li>
            <li>लंबे कैंपस व warehouse CCTV setup के लिए CAT6 आधारित PoE IP कैमरा सिस्टम</li>
            <li>प्रिंसिपल/ऑफिस डेस्क पर सेंट्रल स्क्रीन और जरूरत के हिसाब से HDD बैकअप</li>
            <li>सुरक्षित रैक बॉक्स में NVR व UPS पावर सप्लाई कनेक्शन</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="ve-section ve-section-white">
      <div class="container ve-grid-2">
        <div class="ve-card">
          <h3>साइट सर्वे व कैमरा Placement नियम</h3>
          <ul>
            <li>कैमरे का चेहरा सीधी सूरज की रोशनी या तेज स्ट्रीट लाइट के सामने न रखें।</li>
            <li>शीशे/कांच के पार बाहर देखने के लिए IR कैमरा न लगाएं (रात में स्क्रीन चमकती है)।</li>
            <li>बाहरी तार और जॉइंट को मौसम से बचाने के लिए PVC जंक्शन बॉक्स में बंद करें।</li>
            <li>निजता का सम्मान: वॉशरूम, चेंजिंग रूम या निजी स्थान की तरफ कैमरा न लगाएं।</li>
          </ul>
        </div>
        <div class="ve-card">
          <h3>2 / 4 / 8 कैमरे के सेट व CCTV camera lagwane ka kharcha (Unnao)</h3>
          <ul>
            <li><strong>2-कैमरा सेटअप:</strong> छोटी दुकान या घर का मेन गेट + अंदरूनी हॉल/काउंटर (4-Ch DVR/NVR भविष्य विस्तार सहित)।</li>
            <li><strong>4-कैमरा सेटअप (CP Plus 4 camera set with DVR and hard disk):</strong> सामान्य घर या शोरूम (2 आउटडोर Bullet + 2 इंडोर Dome, 4-Ch DVR/NVR, HDD, केबल व SMPS/PoE)।</li>
            <li><strong>8-कैमरा सेटअप (8 camera CCTV setup cost):</strong> दो-मंजिला मकान, स्कूल या गोदाम (8-Ch DVR/NVR + पर्याप्त HDD + PoE या SMPS पावर)।</li>
          </ul>
          <p>उन्नाव में चार कैमरे लगवाने का खर्च व CCTV fitting charges Unnao के अंतर्गत हर कोटेशन में कैमरा प्रकार, रिकॉर्डर, हार्ड डिस्क, केबल लंबाई, पावर/PoE, लेबर और मोबाइल सेटअप का अलग विवरण दिया जाता है।</p>
        </div>
      </div>
      <div class="container">
        ${renderFaqSection('Unnao CCTV Installation व खर्च से जुड़े सवाल', installFaqs)}
        <div class="ve-callout">
          <h3>संबंधित सेवा और मॉडल सहायता</h3>
          <p>मॉडल चुनने के लिए <a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">CP PLUS कैटलॉग</a>, रिकॉर्डिंग सहायता के लिए <a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}">DVR/NVR पेज</a> और कस्बों की विज़िट जांच के लिए <a href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव सेवा क्षेत्र</a> देखें।</p>
        </div>
      </div>
    </section>
  `;

  return {
    title: 'CCTV Camera Installation in Unnao | Vijay Electronics',
    description: 'उन्नाव में घर, दुकान व स्कूल के लिए CP PLUS CCTV कैमरा फिटिंग, 2/4/8 सेट खर्च व साइट सर्वे। विजय इलेक्ट्रॉनिक्स 9 पुरानी बाजार, उन्नाव 8090090051।',
    relPath: 'cctv-installation-unnao/',
    currentNav: 'install',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'CCTV इंस्टॉलेशन (उन्नाव)' }
    ],
    extraSchemas: [serviceSchema, installFaqSchema],
    content
  };
}

export function renderRepairPage({ biz, origin, basePath }) {
  const serviceSchema = {
    '@type': 'Service',
    '@id': `${joinUrl(origin, basePath, 'cctv-repair-unnao/')}#service`,
    name: 'CCTV Camera Repair & Upgrade Service in Unnao',
    serviceType: 'CCTV Repair and Troubleshooting',
    provider: { '@id': `${joinUrl(origin, basePath, '')}#organization` },
    areaServed: { '@type': 'City', name: biz.primaryCity }
  };

  const repairFaqs = [
    {
      q: 'उन्नाव में CCTV कैमरा ठीक कराने वाला (CCTV camera mechanic / repair service Unnao) कौन-कौन से फॉल्ट जाँचता है?',
      a: 'No Video / काली स्क्रीन, रात में धुंधली तस्वीर या IR न जलना, 12V SMPS पावर फॉल्ट, ढीले BNC/DC जॉइंट, कटी केबल व DVR चैनल पोर्ट की चरणबद्ध जाँच की जाती है।'
    },
    {
      q: 'क्या पुरानी CCTV वायरिंग (CCTV rewiring) व पुराने कैमरे की दोबारा फिटिंग (old CCTV camera reinstallation) हो जाती है?',
      a: 'हाँ, घर या दुकान शिफ्ट करते समय या पुताई के बाद purane CCTV camera ki fitting को उतारकर नई जगह साफ़ केबल रूटिंग और जरूरत पड़ने पर CCTV rewiring या upgrade किया जाता है।'
    }
  ];
  const repairFaqSchema = buildFaqSchema(joinUrl(origin, basePath, 'cctv-repair-unnao/'), repairFaqs);

  const content = `
    <section class="ve-page-hero">
      <div class="container">
        <h1>उन्नाव में CCTV कैमरा रिपेयर, वायरिंग सुधार व सिस्टम अपग्रेड</h1>
        <p>Unnao में अनुभवी CCTV camera mechanic द्वारा बिना पूरा सिस्टम बदले पावर सप्लाई, BNC/RJ45 जॉइंट, केबल, कैमरा और DVR/NVR की चरणबद्ध जांच की जाती है।</p>
        <div class="ve-hero-ctas">
          <a class="btn-ve-call" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone" aria-hidden="true"></i> रिपेयर कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn-ve-wa" href="${esc(waHref(biz, biz.whatsapp.repairMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> रिपेयर के लिए WhatsApp करें</a>
        </div>
      </div>
    </section>

    <section class="ve-section">
      <div class="container">
        <h2 class="section-title">
          प्रमुख CCTV रिपेयर, वायरिंग व अपग्रेड सेवाएँ (CCTV Repair Service Unnao)
          <small>No Video, रात की तस्वीर की समस्या, CCTV rewiring, old camera reinstallation और HD/IP सिस्टम अपग्रेड जाँच:</small>
        </h2>
        <div class="ve-grid-2" style="align-items:center;">
          <div class="ve-card" style="align-items:center; text-align:center;">
            <img src="${esc(joinPath(basePath, 'assets/images/cctv-repair-diagnostics.webp'))}" alt="CCTV कैमरा केबल, 12V पावर सप्लाई, BNC कनेक्टर और DVR/NVR जांच का चित्र" width="800" height="500" loading="eager" style="border-radius:6px; max-width:100%;" />
          </div>
          <div class="ve-grid-2">
            <article class="ve-card">
              <h3>No Video / काली स्क्रीन</h3>
              <p>12V DC एडॉप्टर या SMPS वोल्टेज ड्रॉप, ढीले या जंग लगे BNC/DC जॉइंट, कटी केबल और DVR पोर्ट की जांच।</p>
            </article>
            <article class="ve-card">
              <h3>रात में खराब तस्वीर</h3>
              <p>IR LED बोर्ड फॉल्ट, लेंस पर धूल/नमी, कम एम्पियर पावर सप्लाई या रात में लाइनें आने की जांच।</p>
            </article>
            <article class="ve-card">
              <h3>पुरानी वायरिंग व दोबारा फिटिंग (Rewiring &amp; Reinstallation)</h3>
              <p>पुताई, मरम्मत या दुकान/घर बदलने पर पुराने कैमरों की दोबारा फिटिंग (purane CCTV camera ki fitting) और साफ पाइपिंग के साथ रीवायरिंग।</p>
            </article>
            <article class="ve-card">
              <h3>पुराने सिस्टम का अपग्रेड (CCTV Upgrade)</h3>
              <p>सही केबल उपलब्ध होने पर पुराने कैमरों की जगह HD या हाइब्रिड DVR/NVR अपग्रेड विकल्प।</p>
            </article>
          </div>
        </div>
      </div>
      <div class="container" style="margin-top:28px;">
        <h2 class="section-title">
          पुराने कैमरे की तीन-चरणीय जाँच प्रक्रिया (Compatibility, Cable &amp; Recording Check)
          <small>उन्नाव में सीसीटीवी कैमरा ठीक कराने वाला तकनीशियन पहले इन 3 बिंदुओं को परखता है:</small>
        </h2>
        <div class="ve-grid-3">
          <article class="ve-card">
            <h3>1. कैमरा व DVR/NVR Compatibility</h3>
            <p>पुराना कैमरा Analog/CVBS है या AHD/TVI/CVI/IP — इसकी जाँच करके तय होता है कि मौजूदा DVR या कैमरे बिना पूरा बदले चलेंगे या नहीं।</p>
          </article>
          <article class="ve-card">
            <h3>2. केबल व पावर जाँच</h3>
            <p>Coaxial / CAT6 में कट, कार्बन, नमी से खराब BNC/DC जॉइंट और 12V SMPS वोल्टेज ड्रॉप की जाँच की जाती है।</p>
          </article>
          <article class="ve-card">
            <h3>3. रिकॉर्डिंग व लाइव व्यू जाँच</h3>
            <p>हार्ड डिस्क हेल्थ, तारीख-समय और ऐप कनेक्टिविटी जाँची जाती है। देखें <a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}">DVR/NVR सेवा</a> और <a href="${esc(joinPath(basePath, 'service-areas/'))}">सेवा क्षेत्र</a>।</p>
          </article>
        </div>
        ${renderFaqSection('CCTV Repair व री-इंस्टॉलेशन से जुड़े सवाल', repairFaqs)}
      </div>
    </section>
  `;

  return {
    title: 'CCTV Camera Repair in Unnao | Vijay Electronics',
    description: 'उन्नाव में बंद CCTV कैमरा, No Video, पुरानी वायरिंग सुधार, री-फिटिंग व अपग्रेड सर्विस। विजय इलेक्ट्रॉनिक्स 9 पुरानी बाजार, उन्नाव +91 8090090051।',
    relPath: 'cctv-repair-unnao/',
    currentNav: 'repair',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'CCTV रिपेयर (उन्नाव)' }
    ],
    extraSchemas: [serviceSchema, repairFaqSchema],
    content
  };
}

export function renderDvrNvrPage({ biz, origin, basePath }) {
  const serviceSchema = {
    '@type': 'Service',
    '@id': `${joinUrl(origin, basePath, 'dvr-nvr-service/')}#service`,
    name: 'DVR & NVR Recording, HDD & Mobile Live View Service in Unnao',
    serviceType: 'DVR and NVR Service',
    provider: { '@id': `${joinUrl(origin, basePath, '')}#organization` },
    areaServed: { '@type': 'City', name: biz.primaryCity }
  };

  const dvrFaqs = [
    {
      q: 'डीवीआर में रिकॉर्डिंग नहीं हो रही (CCTV recording problem) — क्या कारण हो सकते हैं?',
      a: 'हार्ड डिस्क Detect न होना, 12V एडॉप्टर कमज़ोर होना (जिससे HDD स्पिन न करे), गलत तारीख-समय या रिकॉर्डिंग शेड्यूल बंद होना मुख्य कारण हैं। जाँच के बाद आवश्यकता होने पर CCTV hard disk replacement Unnao में किया जाता है।'
    },
    {
      q: 'CCTV camera mobile se connect kaise kare (gCMOB / iCMOB / ezyKam+ setup Unnao)?',
      a: 'DVR/NVR को वाई-फाई राउटर से LAN केबल द्वारा जोड़कर नेटवर्क सेटिंग में P2P (Inston) Online किया जाता है, फिर मोबाइल ऐप में सीरियल नंबर व डिवाइस पासवर्ड से लाइव व्यू व प्लेबैक चालू किया जाता है।'
    }
  ];
  const dvrFaqSchema = buildFaqSchema(joinUrl(origin, basePath, 'dvr-nvr-service/'), dvrFaqs);

  const content = `
    <section class="ve-page-hero">
      <div class="container">
        <h1>DVR / NVR सर्विस, हार्ड डिस्क (HDD) रिकॉर्डिंग और मोबाइल लाइव व्यू सेटअप</h1>
        <p>Unnao में DVR repair, NVR service, CCTV hard disk replacement और CP PLUS mobile view setup (gCMOB/iCMOB) के लिए संपर्क करें।</p>
        <div class="ve-hero-ctas">
          <a class="btn-ve-call" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone" aria-hidden="true"></i> कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn-ve-wa" href="${esc(waHref(biz, biz.whatsapp.repairMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp सहायता लें</a>
        </div>
      </div>
    </section>

    <section class="ve-section">
      <div class="container ve-grid-3">
        <article class="ve-card">
          <h2>रिकॉर्डिंग व HDD जांच (HDD Replacement)</h2>
          <ul>
            <li>DVR/NVR में HDD Detect न होना या लगातार बीप आवाज़ आना (CCTV recording problem)</li>
            <li>गलत टाइम-डेट के कारण प्लेबैक न मिलना (Time Zone UTC+05:30 सुधार)</li>
            <li>सही Surveillance Hard Drive (जैसे 1TB/2TB) इंस्टॉल व फॉर्मेट करना</li>
            <li>Continuous व Motion रिकॉर्डिंग शेड्यूल सेट करना</li>
          </ul>
        </article>
        <article class="ve-card">
          <h2>मोबाइल लाइव व्यू सेटअप (gCMOB Setup)</h2>
          <ul>
            <li>राउटर से DVR/NVR को LAN केबल से जोड़कर P2P स्टेटस Online करना</li>
            <li>Android व iPhone पर gCMOB / iCMOB / ezyKam+ ऐप पेयरिंग</li>
            <li>प्लेबैक देखने व बैकअप क्लिप सेव करने की जानकारी देना</li>
            <li>केवल मालिक के सामने और सुरक्षित पासवर्ड के साथ सेटअप</li>
          </ul>
        </article>
        <article class="ve-card">
          <h2>सुरक्षा व पासवर्ड जानकारी</h2>
          <ul>
            <li>डिफ़ॉल्ट पासवर्ड बदलकर मजबूत पासवर्ड रखना</li>
            <li>डिवाइस मालिक के ईमेल/वेरिफिकेशन के माध्यम से आधिकारिक रीसेट प्रक्रिया</li>
            <li>किसी ग्राहक का QR कोड, पासवर्ड या लाइव फीड कभी साझा नहीं किया जाता</li>
          </ul>
        </article>
      </div>
      <div class="container">
        ${renderFaqSection('DVR/NVR रिकॉर्डिंग व मोबाइल व्यू से जुड़े सवाल', dvrFaqs)}
        <div class="ve-callout ve-callout-neutral">
          <h3>संबंधित पेज</h3>
          <p>यदि केबल या कैमरे में नो-वीडियो समस्या है तो <a href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">CCTV रिपेयर पेज</a>, नए मॉडल चुनने के लिए <a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">CP PLUS कैटलॉग</a>, या विज़िट के लिए <a href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव सेवा क्षेत्र</a> देखें।</p>
        </div>
      </div>
    </section>
  `;

  return {
    title: 'DVR/NVR Repair, HDD & Mobile View Unnao | Vijay Electronics',
    description: 'उन्नाव में DVR/NVR repair, रिकॉर्डिंग समस्या, हार्ड डिस्क (HDD replacement) व मोबाइल लाइव व्यू (gCMOB/iCMOB) सेटअप सेवा। कॉल +91 8090090051।',
    relPath: 'dvr-nvr-service/',
    currentNav: 'dvr',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'DVR / NVR सर्विस' }
    ],
    extraSchemas: [serviceSchema, dvrFaqSchema],
    content
  };
}

export function renderAmcPage({ biz, origin, basePath }) {
  const serviceSchema = {
    '@type': 'Service',
    '@id': `${joinUrl(origin, basePath, 'cctv-amc/')}#service`,
    name: 'CCTV Annual Maintenance Contract (AMC) in Unnao',
    serviceType: 'CCTV Maintenance Service',
    provider: { '@id': `${joinUrl(origin, basePath, '')}#organization` },
    areaServed: { '@type': 'City', name: biz.primaryCity }
  };

  const content = `
    <section class="ve-page-hero">
      <div class="container">
        <h1>उन्नाव में CCTV वार्षिक मेंटेनेंस (AMC) सेवा — स्पष्ट नियम व शर्तें</h1>
        <p>दुकान, स्कूल, हॉस्पिटल, ऑफिस और गोदाम में कैमरे हमेशा चालू और रिकॉर्डिंग में रहें, इसके लिए नियमित प्रिवेंटिव चेकिंग जरूरी है।</p>
        <div class="ve-hero-ctas">
          <a class="btn-ve-call" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone"></i> AMC कोटेशन के लिए कॉल करें</a>
          <a class="btn-ve-wa" href="${esc(waHref(biz, 'नमस्ते, मेरा इलाका ___ है। मुझे दुकान / स्कूल में CCTV वार्षिक मेंटेनेंस (AMC) की जानकारी व कोटेशन चाहिए।'))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> WhatsApp पर पूछें</a>
        </div>
      </div>
    </section>

    <section class="ve-section">
      <div class="container ve-grid-2">
        <article class="ve-card">
          <h2>AMC में क्या-क्या शामिल होता है (Scope)</h2>
          <ul>
            <li>तय अंतराल पर सभी कैमरों के लेंस की सफाई और एंगल जांच</li>
            <li>BNC, DC पिन व RJ45 कनेक्टर्स की जांच और ढीले जॉइंट ठीक करना</li>
            <li>DVR / NVR में रिकॉर्डिंग स्टेटस, हार्ड डिस्क हेल्थ व सही तारीख-समय की जांच</li>
            <li>SMPS / PoE पावर सप्लाई वोल्टेज की जांच</li>
            <li>जरूरत पड़ने पर मोबाइल लाइव व्यू ऐप री-कॉन्फ़िगरेशन</li>
          </ul>
        </article>
        <article class="ve-card">
          <h2>क्या शामिल नहीं होता (Exclusions)</h2>
          <ul>
            <li>खराब हुए या जले हुए कैमरे, DVR/NVR, HDD या पावर एडॉप्टर की नई कीमत (जब तक अलग से कोट न हो)</li>
            <li>आसमानी बिजली, शॉर्ट सर्किट, आग, पानी भरने या तोड़फोड़ से हुआ भौतिक नुकसान</li>
            <li>बिल्डिंग में मरम्मत/निर्माण के कारण पूरी नई वायरिंग या केबल बदलना</li>
            <li>ऊँची दीवारों पर विशेष स्कैफ़ोल्डिंग/सीढ़ी या सिविल कार्य</li>
          </ul>
        </article>
      </div>
      <div class="container">
        <div class="ve-callout ve-callout-neutral">
          <h3>नोट: कोटेशन साइट जांच व कैमरों की संख्या पर निर्भर</h3>
          <p>AMC शुल्क कैमरों की कुल संख्या (दुकान, स्कूल, ऑफिस या फैक्ट्री/वर्कशॉप), सिस्टम प्रकार (Analog/IP) और विज़िट आवृत्ति देखकर तय किया जाता है। <a href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">CCTV रिपेयर</a>, <a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}">DVR/NVR सर्विस</a> और <a href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव सेवा क्षेत्र</a> भी देखें।</p>
        </div>
      </div>
    </section>
  `;

  return {
    title: 'CCTV AMC Maintenance Service in Unnao | Vijay Electronics',
    description: 'उन्नाव में दुकान, स्कूल और ऑफिस के लिए CCTV वार्षिक मेंटेनेंस (AMC) सेवा — नियमित जांच, सफाई व स्पष्ट एक्सक्लूज़न शर्तें। कॉल +91 8090090051।',
    relPath: 'cctv-amc/',
    currentNav: 'amc',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'CCTV AMC सर्विस' }
    ],
    extraSchemas: [serviceSchema],
    content
  };
}

export function renderCatalogPage({ biz, origin, basePath, products }) {
  const byCat = {};
  for (const p of products) {
    if (!byCat[p.mainCategory]) byCat[p.mainCategory] = [];
    byCat[p.mainCategory].push(p);
  }

  const staticHtml = Object.entries(CATEGORY_META)
    .map(([catKey, meta]) => {
      const list = byCat[catKey] || [];
      return `
        <section id="cat-${esc(catKey)}" style="padding:22px 0; border-bottom:1px solid #e2e8f0;">
          <h2>${esc(meta.name)} (${list.length} मॉडल)</h2>
          <p>${esc(meta.desc)}</p>
          <div class="category-products-grid">
            ${list
              .map(
                (p) => `
              <article class="product-card-item">
                <div class="product-card-badge">${esc(p.badge)}</div>
                <div class="product-card-img">${renderProductPicture(basePath, p, false)}</div>
                <h3 class="product-card-model">${esc(p.model)}</h3>
                <p class="product-card-title">${esc(p.name)}</p>
                <div class="product-card-actions">
                  <div class="card-btn-row">
                    ${
                      p.hasStandalonePage
                        ? `<a class="btn-card-action btn-view-specs" href="${esc(joinPath(basePath, `products/${p.slug}/`))}">पूरा विवरण</a>`
                        : p.datasheetUrl
                          ? `<a class="btn-card-action btn-view-specs" href="${esc(p.datasheetUrl)}" target="_blank" rel="noopener noreferrer">Datasheet PDF</a>`
                          : `<a class="btn-card-action btn-view-specs" href="${esc(biz.phone.telHref)}">कॉल करें</a>`
                    }
                    ${
                      p.userManualUrl
                        ? `<a class="btn-card-action btn-view-manual" href="${esc(p.userManualUrl)}" target="_blank" rel="noopener noreferrer">User Manual</a>`
                        : `<a class="btn-card-action btn-view-manual" href="${esc(joinPath(basePath, 'contact/'))}">संपर्क</a>`
                    }
                  </div>
                  <a class="btn-enquire-whatsapp btn-block" href="${esc(
                    waHref(biz, `नमस्ते विजय इलेक्ट्रॉनिक्स, मुझे उन्नाव में ${p.model} (${p.name}) के बारे में जानकारी व अनुमान चाहिए।`)
                  )}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> WhatsApp पूछताछ</a>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    })
    .join('');

  const content = `
    <section class="ve-page-hero">
      <div class="container">
        <h1>CP PLUS CCTV उत्पाद कैटलॉग (सभी 113 मॉडल व 9 श्रेणियाँ)</h1>
        <p>मॉडल नंबर खोजें — Analog HD, IP कैमरा, Wi-Fi, बिना वाईफाई वाले 4G SIM कैमरे, Full Colour व Night Vision मॉडल फ़िल्टर करें, अधिकतम 3 की तुलना करें, डेटाशीट PDF देखें और सही SKU के साथ WhatsApp पर अनुमान पूछें।</p>
        <div class="ve-hero-ctas">
          <a class="btn-ve-call" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone"></i> कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn-ve-wa" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> फिटिंग का खर्च पूछें</a>
          <a class="btn-ve-dark" href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}">2/4/8 कैमरे के सेट देखें</a>
        </div>
      </div>
    </section>

    <div id="catalogApp">
      ${renderCatalogShell(basePath, products, { defaultView: 'all' })}

      <div id="staticCatalogFallback" class="container" style="padding-bottom:32px;">
        <div class="ve-callout ve-callout-neutral">
          <h3>सभी 9 श्रेणियों के 113 CP PLUS मॉडल</h3>
          <p>हर श्रेणी के सभी मॉडल नीचे सीधे पढ़े और डेटाशीट/WhatsApp लिंक से देखे जा सकते हैं।</p>
        </div>
        ${staticHtml}
      </div>
    </div>
  `;

  return {
    title: 'CP PLUS 113 CCTV Models Catalogue | Vijay Electronics Unnao',
    description: 'CP PLUS के सभी 113 CCTV मॉडल (NVR, DVR, IP Camera, Analog HD, Wi-Fi, 4G, PTZ, VDP, Biometric, PoE Switches) की डेटाशीट व उन्नाव इंस्टॉलेशन सहायता।',
    relPath: 'cp-plus-cameras/',
    currentNav: 'catalog',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'CP PLUS कैटलॉग' }
    ],
    extraScripts: ['js/products_data.js', 'js/catalog.js'],
    content
  };
}

export function renderProductPage({ biz, origin, basePath, product }) {
  const catMeta = CATEGORY_META[product.mainCategory] || { name: product.mainCategory };
  const waMsg = `नमस्ते विजय इलेक्ट्रॉनिक्स, मुझे उन्नाव में ${product.model} (${product.name}) के बारे में जानकारी, उपलब्धता और अलग-अलग अनुमान चाहिए।`;
  const canonicalUrl = joinUrl(origin, basePath, `products/${product.slug}/`);

  const productSchema = {
    '@type': 'Product',
    '@id': `${canonicalUrl}#product`,
    name: `${product.model} — ${product.name}`,
    sku: product.model,
    mpn: product.model,
    brand: { '@type': 'Brand', name: 'CP PLUS' },
    category: catMeta.name,
    description: product.unnaoUseCase || `${product.model} (${product.name}) — ${catMeta.name}`,
    image: joinUrl(origin, basePath, product.img || `assets/svg/${product.formFactor || 'nvr'}.svg`)
  };

  const specRows = Object.entries(product.fullSpecs || {})
    .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)
    .join('');

  const content = `
    <section class="ve-page-hero">
      <div class="container">
        <h1>${esc(product.model)} — ${esc(product.name)}</h1>
        <p>${esc(catMeta.name)} | सीरीज: ${esc(product.subCategory)} | निर्माता डेटाशीट आधारित सत्यापित विवरण</p>
        <div class="ve-hero-ctas">
          <a class="btn-ve-wa" href="${esc(waHref(biz, waMsg))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> WhatsApp पर अनुमान पूछें (${esc(product.model)})</a>
          <a class="btn-ve-call" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone"></i> कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn-ve-dark" href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">सभी 113 मॉडल देखें</a>
        </div>
      </div>
    </section>

    <section class="ve-section">
      <div class="container">
        <div class="ve-grid-2" style="align-items:start;">
          <div class="ve-card" style="align-items:center; text-align:center;">
            <div style="width:100%; max-width:340px; padding:12px; display:flex; justify-content:center;">
              ${renderProductPicture(basePath, product, true)}
            </div>
            <p style="font-size:12.5px; color:#5e6670;">मॉडल: ${esc(product.model)} — केबलिंग व सिस्टम मिलान के लिए आधिकारिक डेटाशीट PDF देखें।</p>
          </div>

          <div class="ve-card">
            <h2>मुख्य सत्यापित विशेषताएँ</h2>
            <ul>
              ${(product.specs || []).map((s) => `<li>${esc(s)}</li>`).join('')}
            </ul>
            ${
              product.unnaoUseCase
                ? `<div class="ve-callout ve-callout-neutral"><h3>उन्नाव में उपयोग के लिए उपयुक्तता</h3><p>${esc(product.unnaoUseCase)}</p></div>`
                : ''
            }
            <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:8px;">
              ${
                product.datasheetUrl
                  ? `<a class="btn-pdf-download" href="${esc(product.datasheetUrl)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-file-pdf"></i> Official Datasheet PDF</a>`
                  : ''
              }
              ${
                product.userManualUrl
                  ? `<a class="btn-pdf-download" style="background:#cf1d22;" href="${esc(product.userManualUrl)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-book" aria-hidden="true"></i> ${esc(product.userManualLabel || 'User Manual PDF')}</a>`
                  : ''
              }
            </div>
          </div>
        </div>

        <div style="margin-top:28px;">
          <h2 style="font-size:20px; font-weight:800; margin:0 0 12px;">तकनीकी स्पेसिफ़िकेशन (${esc(product.model)})</h2>
          <div class="table-wrap">
            <table class="spec-table">
              <tbody>${specRows}</tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `;

  return {
    title: fitProductTitle(product.model, product.name),
    description: fitProductDescription(product.model, product.name),
    relPath: `products/${product.slug}/`,
    currentNav: 'catalog',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'CP PLUS कैटलॉग', relPath: 'cp-plus-cameras/' },
      { name: product.model }
    ],
    extraSchemas: [productSchema],
    extraScripts: ['js/catalog.js'],
    content
  };
}

export function renderServiceAreasPage({ biz, origin, basePath }) {
  const dc = biz.districtCoverage;
  const serviceSchema = {
    '@type': 'Service',
    '@id': `${joinUrl(origin, basePath, 'service-areas/')}#service`,
    name: 'CCTV Camera Fitting & Repair Coverage Information in Unnao District',
    serviceType: 'CCTV Camera Installation and Repair',
    provider: { '@id': `${joinUrl(origin, basePath, '')}#organization` },
    areaServed: {
      '@type': 'City',
      name: biz.primaryCity,
      containedInPlace: { '@type': 'State', name: biz.state }
    },
    description: 'उन्नाव शहर में CCTV फिटिंग व रिपेयर सेवा तथा उन्नाव जिले के अन्य कस्बों, तहसीलों व गाँवों के लिए विज़िट उपलब्धता पूछताछ जानकारी।'
  };

  const content = `
    <section class="ve-page-hero">
      <div class="container">
        <h1>उन्नाव जिले में CCTV फिटिंग और सर्विस के क्षेत्र</h1>
        <p>यह पेज केवल उन्नाव जिले की स्पष्ट और वास्तविक जानकारी दिखाता है। बिना पुष्टि के किसी कस्बे में ब्रांच/दुकान का दावा नहीं किया जाता।</p>
        <div class="ve-hero-ctas">
          <a class="btn-ve-wa" href="${esc(waHref(biz, biz.whatsapp.areaCheckMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> अपने गाँव या कस्बे का नाम WhatsApp पर भेजें</a>
          <a class="btn-ve-call" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone"></i> कॉल: ${esc(biz.phone.display)}</a>
        </div>
      </div>
    </section>

    <section class="ve-section">
      <div class="container ve-grid-2">
        <article class="ve-card">
          <h2>1. मुख्य प्रमाणित स्थान व सेवा क्षेत्र</h2>
          <p><strong>${esc(dc.confirmedPrimary)}, उत्तर प्रदेश</strong> — विजय इलेक्ट्रॉनिक्स (<strong>${esc(biz.streetAddress || dc.confirmedPrimary)}, ${esc(biz.primaryCity)} ${esc(biz.postalCode || '')}</strong>) की प्राथमिक सेवा उन्नाव शहर पर केंद्रित है और स्कीमा में <code>Unnao, Uttar Pradesh</code> दर्ज है।</p>
          <p>इस सूची में केवल उन्नाव जिले की प्रशासनिक इकाइयों की संदर्भ जानकारी दी गई है (पड़ोसी जिले इसमें शामिल नहीं हैं)।</p>
        </article>

        <article class="ve-card">
          <h2>2. उन्नाव जिले के प्रमुख कस्बे (विज़िट उपलब्धता पूछताछ)</h2>
          <p>उन्नाव जिले में नीचे दिए कस्बों में CCTV camera fitting व repair विज़िट की उपलब्धता और यात्रा/लेबर खर्च कार्य व दूरी के अनुसार WhatsApp या कॉल पर पहले कन्फर्म किया जाता है:</p>
          <ul>
            ${dc.previouslyMentionedAreas
              .map((area) => {
                const enName = AREA_LABEL_EN[area] ? ` (${AREA_LABEL_EN[area]})` : '';
                const tag = area === dc.confirmedPrimary ? 'प्रमाणित प्राथमिक क्षेत्र' : 'विज़िट उपलब्धता व खर्च पुष्टि पर निर्भर';
                return `<li><strong>${esc(area + enName)}</strong> — ${esc(tag)}</li>`;
              })
              .join('')}
          </ul>
        </article>
      </div>
    </section>

    <section class="ve-section ve-section-white">
      <div class="container">
        <h2 class="section-title">
          उन्नाव जिले की तहसील और ब्लॉक संदर्भ सूची
          <small>नीचे जिले के 6 प्रशासनिक तहसील और 16 ब्लॉक सूचीबद्ध हैं, ताकि ग्राहक अपने सही कस्बे/ब्लॉक का नाम भेजकर जांच कर सकें:</small>
        </h2>

        <div class="ve-grid-tehsil-block" style="margin-bottom:20px;">
          <article class="ve-card">
            <h3>जिले की 6 तहसीलें</h3>
            <ul>
              ${dc.tehsils.map((t) => `<li>${esc(t)}</li>`).join('')}
            </ul>
          </article>
          <article class="ve-card">
            <h3>जिले के 16 ब्लॉक (Checklist)</h3>
            <ul class="block-checklist">
              ${dc.blocks.map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>
          </article>
        </div>

        <div class="ve-callout">
          <h3>महत्वपूर्ण स्पष्टीकरण — अपने गाँव या कस्बे का नाम WhatsApp पर भेजकर विजिट की उपलब्धता और खर्च पूछें</h3>
          <p>सरकारी प्रशासनिक सूची (तहसील या ब्लॉक का नाम) अपने आप सेवा उपलब्धता साबित नहीं करती, और जहाँ दुकान नहीं है वहाँ हम कोई नकली ब्रांच नहीं दिखाते।</p>
          <p style="margin-top:6px;">यदि आप इनमें से किसी कस्बे या गाँव में हैं, तो पहले WhatsApp पर अपने गाँव/कस्बे का नाम व कैमरों की जरूरत भेजकर विज़िट उपलब्धता और अलग-अलग खर्च पूछ लें।</p>
          <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:10px;">
            <a class="btn-ve-wa" href="${esc(waHref(biz, biz.whatsapp.areaCheckMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> अपने गाँव या कस्बे की उपलब्धता पूछें</a>
            <a class="show-all-link" href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}">CCTV इंस्टॉलेशन गाइड</a>
            <a class="show-all-link" href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">CCTV रिपेयर गाइड</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return {
    title: 'उन्नाव जिले में CCTV फिटिंग और सर्विस के क्षेत्र | विजय इलेक्ट्रॉनिक्स',
    description: 'उन्नाव शहर व जिले के कस्बों, 6 तहसीलों और 16 ब्लॉकों में CCTV कैमरा फिटिंग व रिपेयर विज़िट की उपलब्धता जांचें। WhatsApp या कॉल 8090090051।',
    relPath: 'service-areas/',
    currentNav: 'areas',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'उन्नाव सेवा क्षेत्र' }
    ],
    extraSchemas: [serviceSchema],
    content
  };
}

export function renderAboutPage({ biz, basePath }) {
  const content = `
    <section class="ve-page-hero">
      <div class="container">
        <h1>विजय इलेक्ट्रॉनिक्स (Vijay Electronics) — उन्नाव के बारे में</h1>
        <p>हम उन्नाव शहर, उत्तर प्रदेश में घर, दुकान, ऑफिस और स्कूल के लिए CCTV कैमरा इंस्टॉलेशन, रिपेयर, वायरिंग और DVR/NVR सर्विस प्रदान करते हैं।</p>
      </div>
    </section>

    <section class="ve-section">
      <div class="container ve-grid-2">
        <article class="ve-card">
          <h2>हमारा काम करने का तरीका</h2>
          <ul>
            <li><strong>साइट जांच पहले:</strong> बिना जगह देखे गलत या बढ़ा-चढ़ाकर सलाह नहीं दी जाती।</li>
            <li><strong>हिस्सावार पारदर्शिता:</strong> कैमरे, DVR/NVR, HDD, केबल की लंबाई और फिटिंग का अलग-अलग विवरण।</li>
            <li><strong>पुराने सिस्टम की सही परख:</strong> यदि पुरानी केबल व कुछ कैमरे ठीक हैं, तो पहले उन्हें चलाने या आंशिक अपग्रेड का विकल्प बताया जाता है।</li>
            <li><strong>निजता व सुरक्षा:</strong> किसी भी ग्राहक की निजी CCTV फुटेज, लॉगिन या पासवर्ड कभी सार्वजनिक नहीं किए जाते।</li>
            <li><strong>दुकान की अन्य इलेक्ट्रॉनिक्स सेवाएँ:</strong> CCTV कैमरा सेल्स व सर्विस के अलावा ऑटोमैटिक स्कूल वॉइस बेल सिस्टम, LED TV, लैपटॉप, डेस्कटॉप, मदरबोर्ड IC चिप-लेवल रिपेयर, सोलर पैनल व इंडस्ट्रियल इलेक्ट्रॉनिक्स कार्य।</li>
          </ul>
        </article>
        <article class="ve-card">
          <h2>सत्यापित संपर्क व पहचान नीति</h2>
          ${renderLocationSummary(biz)}
          <p><strong>कॉल / WhatsApp:</strong> <a href="${esc(biz.phone.telHref)}">${esc(biz.phone.display)}</a></p>
          <p>हम अपनी वेबसाइट पर केवल वही विवरण दिखाते हैं जो सत्यापित हैं। कोई नकली ग्राहक रिव्यू, मनगढ़ंत छूट या बिना प्रमाण के दावे प्रकाशित नहीं किए जाते।</p>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:6px;">
            <a class="btn-ve-call" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone"></i> कॉल करें</a>
            <a class="show-all-link" href="${esc(joinPath(basePath, 'contact/'))}">संपर्क पेज</a>
          </div>
        </article>
      </div>
    </section>
  `;

  return {
    title: 'हमारे बारे में | Vijay Electronics — Unnao CCTV Service',
    description: 'विजय इलेक्ट्रॉनिक्स, उन्नाव की वास्तविक सेवा जानकारी, कार्यप्रणाली, पारदर्शी अनुमान और ग्राहक निजता नीति। संपर्क +91 8090090051।',
    relPath: 'about/',
    currentNav: 'about',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'हमारे बारे में' }
    ],
    content
  };
}

export function renderContactPage({ biz, basePath }) {
  const content = `
    <section class="ve-page-hero">
      <div class="container">
        <h1>संपर्क करें — विजय इलेक्ट्रॉनिक्स, उन्नाव</h1>
        <p>नए CCTV इंस्टॉलेशन, पुराने कैमरे की रिपेयर, DVR/NVR रिकॉर्डिंग या AMC अनुमान के लिए सीधे कॉल करें या WhatsApp संदेश तैयार करें।</p>
      </div>
    </section>

    <section class="ve-section">
      <div class="container ve-grid-2">
        <article class="ve-card">
          <h2>सीधा संपर्क विवरण (Vijay Electronics Unnao)</h2>
          ${renderLocationSummary(biz)}
          <p><strong>फ़ोन / WhatsApp:</strong> <a href="${esc(biz.phone.telHref)}">${esc(biz.phone.display)}</a></p>
          <p>उन्नाव में CCTV camera shop, fitting या repair सहायता के लिए कॉल करें, या अन्य कस्बों में विज़िट उपलब्धता के लिए <a href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव सेवा क्षेत्र पेज</a> देखें।</p>
          <div class="btn-grid-2" style="margin-top:8px;">
            <a class="btn-ve-call" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone"></i> कॉल: ${esc(biz.phone.display)}</a>
            <a class="btn-ve-wa" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> फिटिंग का खर्च पूछें</a>
            <a class="btn-ve-dark" href="${esc(waHref(biz, biz.whatsapp.repairMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-wrench"></i> रिपेयर संदेश</a>
            <a class="show-all-link" style="text-align:center;" href="${esc(waHref(biz, biz.whatsapp.areaCheckMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> गाँव / कस्बा उपलब्धता पूछें</a>
          </div>
        </article>

        <article class="ve-card">
          <h2>WhatsApp पर अनुमान संदेश तैयार करें</h2>
          <p>यहाँ विवरण चुनने पर आपके डिवाइस में WhatsApp ऐप खुलेगा — कोई डेटा हमारे सर्वर पर सेव नहीं होता।</p>
          <form id="whatsappQuoteForm" class="ve-form-grid">
            <div class="ve-form-field">
              <label for="qProperty">स्थान का प्रकार</label>
              <select id="qProperty">
                <option value="घर">घर (Home)</option>
                <option value="दुकान / शोरूम">दुकान / शोरूम</option>
                <option value="स्कूल / कोचिंग">स्कूल / कोचिंग</option>
                <option value="ऑफिस / गोदाम">ऑफिस / गोदाम</option>
              </select>
            </div>
            <div class="ve-form-field">
              <label for="qCameras">कैमरों की संख्या</label>
              <select id="qCameras">
                <option value="2 कैमरे">2 कैमरे</option>
                <option value="4 कैमरे" selected>4 कैमरे</option>
                <option value="8 कैमरे">8 कैमरे</option>
                <option value="पुराने कैमरे / अन्य संख्या">पुराने कैमरे / अन्य संख्या</option>
              </select>
            </div>
            <div class="ve-form-field">
              <label for="qService">आवश्यक सेवा</label>
              <select id="qService">
                <option value="नया CCTV इंस्टॉलेशन">नया CCTV इंस्टॉलेशन</option>
                <option value="CCTV कैमरा / वायरिंग रिपेयर">CCTV कैमरा / वायरिंग रिपेयर</option>
                <option value="DVR / NVR / HDD / मोबाइल लाइव व्यू सेटअप">DVR / NVR / मोबाइल लाइव व्यू</option>
                <option value="CCTV वार्षिक मेंटेनेंस (AMC)">वार्षिक मेंटेनेंस (AMC)</option>
              </select>
            </div>
            <div class="ve-form-field">
              <label for="qLocality">इलाका / मोहल्ला (उन्नाव)</label>
              <input id="qLocality" type="text" placeholder="जैसे: सिविल लाइंस, पुरानी बाजार, शुक्लागंज रोड..." />
            </div>
            <div class="ve-form-field">
              <label for="qNotes">अतिरिक्त जानकारी (वैकल्पिक)</label>
              <textarea id="qNotes" rows="3" placeholder="जैसे: गेट से कमरे की दूरी, या कैमरे में आ रही समस्या..."></textarea>
            </div>
            <button type="submit" class="btn-ve-wa" style="justify-content:center;"><i class="fa-brands fa-whatsapp"></i> WhatsApp पर संदेश भेजें</button>
            <a id="quoteGeneratedLink" class="show-all-link" style="text-align:center;" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer" hidden>WhatsApp लिंक खोलें</a>
          </form>
        </article>
      </div>
    </section>
  `;

  return {
    title: 'संपर्क करें | Vijay Electronics Unnao — +91 8090090051',
    description: 'विजय इलेक्ट्रॉनिक्स, उन्नाव से CCTV कैमरा इंस्टॉलेशन, रिपेयर और DVR/NVR सहायता के लिए कॉल (+91 8090090051) या WhatsApp पर संपर्क करें।',
    relPath: 'contact/',
    currentNav: 'contact',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'संपर्क' }
    ],
    content
  };
}

export function renderPrivacyPage({ biz, basePath }) {
  const content = `
    <section class="ve-page-hero">
      <div class="container">
        <h1>प्राइवेसी नीति (Privacy Policy)</h1>
        <p>यह पेज बताता है कि ${esc(biz.businessName)} की वेबसाइट विज़िट के दौरान कोई व्यक्तिगत डेटा कैसे संभाला जाता है।</p>
      </div>
    </section>

    <section class="ve-section">
      <div class="container" style="display:grid; gap:14px;">
        <article class="ve-card">
          <h2>1. वेबसाइट द्वारा डेटा संग्रह (Data Collection)</h2>
          <p>यह एक स्टैटिक जानकारी वेबसाइट है। हम वेबसाइट पर कोई यूज़र अकाउंट, लॉगिन, डेटाबेस स्टोरेज या थर्ड-पार्टी विज्ञापन ट्रैकिंग कुकी नहीं चलाते। संपर्क पेज का WhatsApp संदेश फॉर्म केवल आपके ब्राउज़र में टेक्स्ट तैयार करता है।</p>
        </article>
        <article class="ve-card">
          <h2>2. बाहरी लिंक (WhatsApp, फ़ोन कॉल और PDF डेटाशीट)</h2>
          <p>जब आप फ़ोन कॉल (<code>tel:</code>), WhatsApp (<code>wa.me</code>) या निर्माता CP PLUS की PDF डेटाशीट/मैनुअल (<code>cpplusworld.com</code>) लिंक पर क्लिक करते हैं, तो आप संबंधित बाहरी सेवा पर जाते हैं। वहाँ उन सेवाओं की अपनी प्राइवेसी नीतियाँ लागू होती हैं।</p>
        </article>
        <article class="ve-card">
          <h2>3. ग्राहक की CCTV निजता</h2>
          <p>सेवा के दौरान उपयोग किए जाने वाले ग्राहक के DVR/NVR पासवर्ड, मोबाइल ऐप QR कोड या परिसर की फुटेज न तो इस वेबसाइट पर रखी जाती है और न ही बिना स्पष्ट अनुमति के कहीं साझा की जाती है।</p>
        </article>
        <article class="ve-card">
          <h2>4. संपर्क</h2>
          <p>किसी भी प्रश्न के लिए कॉल करें: <a href="${esc(biz.phone.telHref)}">${esc(biz.phone.display)}</a> या <a href="${esc(joinPath(basePath, 'contact/'))}">संपर्क पेज</a> देखें।</p>
        </article>
      </div>
    </section>
  `;

  return {
    title: 'प्राइवेसी नीति (Privacy Policy) | Vijay Electronics Unnao',
    description: 'विजय इलेक्ट्रॉनिक्स उन्नाव वेबसाइट की प्राइवेसी नीति — डेटा संग्रह की जानकारी, WhatsApp व बाहरी PDF लिंक और ग्राहक CCTV निजता सुरक्षा।',
    relPath: 'privacy/',
    currentNav: '',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'प्राइवेसी नीति' }
    ],
    content
  };
}

export function render404Page({ biz, basePath }) {
  const content = `
    <section class="ve-section">
      <div class="container">
        <div class="ve-card" style="max-width:680px; margin:20px auto; text-align:center;">
          <h1>404 — यह पेज उपलब्ध नहीं है</h1>
          <p>संभव है कि आपने गलत लिंक खोला हो या पुराना पता बदल गया हो। कृपया नीचे दिए गए मुख्य पेजों में से चुनें:</p>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin:12px 0;">
            <a class="btn-ve-call" href="${esc(joinPath(basePath, ''))}">होम पेज पर जाएँ</a>
            <a class="btn-ve-dark" href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">CP PLUS कैटलॉग (113 मॉडल)</a>
            <a class="show-all-link" href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}">CCTV इंस्टॉलेशन</a>
            <a class="show-all-link" href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">CCTV रिपेयर</a>
            <a class="show-all-link" href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव सेवा क्षेत्र</a>
            <a class="btn-ve-wa" href="${esc(waHref(biz, biz.whatsapp.defaultMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return {
    title: 'पेज नहीं मिला (404) | Vijay Electronics Unnao',
    description: 'अनुरोधित पेज नहीं मिला। विजय इलेक्ट्रॉनिक्स उन्नाव के मुख्य सेवा और कैटलॉग पेजों पर जाएँ।',
    relPath: '404.html',
    currentNav: '',
    breadcrumbs: [],
    noindex: true,
    content
  };
}
