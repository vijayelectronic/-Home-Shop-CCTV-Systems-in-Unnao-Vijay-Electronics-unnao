/**
 * VIJAY ELECTRONICS CP PLUS CAMERA SALE AND SERVICE
 * Main Interactive Application Script
 * Reverse-Engineered from cpplusworld.com
 * Dedicated Contact: 8090090051
 */

const PHONE_NUMBER = "8090090051";
const WHATSAPP_BASE = `https://api.whatsapp.com/send?phone=+91${PHONE_NUMBER}&text=`;

// Official CP PLUS Category Metadata from resultList
const CP_CATEGORIES = {
  5: {
    key: 'ip',
    name: 'Network Camera',
    urlkey: 'network-camera',
    image: 'https://cpplusworld.com/prodassets/category/830fb3d8-3498-4e24-8993-9505045e7940.webp',
    largeImage: 'https://cpplusworld.com/prodassets/category/e0da28bb-85db-4df4-9a8e-8ce4820d7b40.jpg',
    desc: 'Advanced IP cameras delivering high-resolution video, seamless connectivity, and reliable surveillance for diverse environments.',
    subs: ['All IP Cameras', '2 MP', '4 MP', '5 MP', '8 MP']
  },
  4: {
    key: 'nvr',
    name: 'Network Video Recorder (NVR)',
    urlkey: 'nvr',
    image: 'https://cpplusworld.com/prodassets/category/f2105db4-aa2c-4294-a27e-8bf49b2b5af0.webp',
    largeImage: 'https://cpplusworld.com/prodassets/category/c2759e0a-04b2-4d2c-806f-6f966113b2c6.jpg',
    desc: 'Powerful Network Video Recorders designed for smooth video recording, playback, and remote monitoring of high-definition IP cameras.',
    subs: ['All NVR', '4 Ch.', '8 Ch.', '16 Ch.', '32 Ch.', '64 Ch.']
  },
  9: {
    key: 'analog',
    name: 'Analog HD Camera',
    urlkey: 'analog-hd-camera',
    image: 'https://cpplusworld.com/prodassets/category/65b99d25-cffb-4143-9524-416b3345b656.webp',
    largeImage: 'https://cpplusworld.com/prodassets/category/05fa1ea3-f5eb-42f3-85ec-9a101f3db258.jpg',
    desc: 'High-definition analog cameras offering exceptional image clarity, easy installation, and cost-effective surveillance solutions.',
    subs: ['All Analog', '2.4 MP', '5 MP', 'illumax', 'Guard+']
  },
  8: {
    key: 'dvr',
    name: 'Digital Video Recorder (DVR)',
    urlkey: 'dvr',
    image: 'https://cpplusworld.com/prodassets/category/1b6e29db-59b1-4f5c-acf6-ec8b5407a54e.png',
    largeImage: 'https://cpplusworld.com/prodassets/category/0e1e2d77-cff3-4b6e-82fc-93f40f099279.jpg',
    desc: 'Smart AI Digital Video Recorders engineered for high-performance recording, intelligent search, and seamless analog camera integration.',
    subs: ['All DVR', '4 Ch.', '8 Ch.', '16 Ch.', '32 Ch.']
  },
  168: {
    key: 'analog',
    subFilter: 'illumax',
    name: 'illumax Color Night Vision',
    urlkey: 'illumax',
    image: 'https://cpplusworld.com/prodassets/category/b03e1758-3217-4f29-b308-7bbeecf273c8.png',
    largeImage: 'https://cpplusworld.com/prodassets/category/b03e1758-3217-4f29-b308-7bbeecf273c8.png',
    desc: 'Cutting-edge full color night vision surveillance cameras providing vivid colorful details even in pitch darkness.',
    subs: ['All illumax', 'Network', 'Analog']
  },
  137: {
    key: 'analog',
    subFilter: 'Guard+',
    name: 'Guard+',
    urlkey: 'guard-plus',
    image: 'https://cpplusworld.com/prodassets/category/5a6486a6-d093-4a28-87f4-f1c649c26f7c.png',
    largeImage: 'https://cpplusworld.com/prodassets/category/5a6486a6-d093-4a28-87f4-f1c649c26f7c.png',
    desc: 'Ultra high-definition surveillance with built-in active deterrence and audio recording capabilities.',
    subs: ['All Guard+', 'Analog']
  },
  3: {
    key: 'ptz',
    name: 'Speed Dome (PTZ)',
    urlkey: 'speed-dome',
    image: 'https://cpplusworld.com/prodassets/category/daa552f4-34da-446e-92b9-975fb459a9c1.jpg',
    largeImage: 'https://cpplusworld.com/prodassets/category/daa552f4-34da-446e-92b9-975fb459a9c1.jpg',
    desc: 'High-speed pan, tilt, and optical zoom cameras engineered for 360-degree expansive perimeter monitoring.',
    subs: ['All PTZ', 'PTZ Network']
  },
  116: {
    key: 'ezyhome',
    name: 'EzyHome Wi-Fi & 4G',
    urlkey: 'ezyhome',
    image: 'https://cpplusworld.com/prodassets/category/26bd9bc4-5fd5-4b32-a469-c07c7089b824.png',
    largeImage: 'https://cpplusworld.com/prodassets/category/26bd9bc4-5fd5-4b32-a469-c07c7089b824.png',
    desc: 'Plug & Play smart Wi-Fi cameras and 4G solar cameras with two-way audio, 360-degree rotation, and mobile live viewing.',
    subs: ['All EzyHome', 'Wi-Fi 360°', '4G SIM Solar']
  },
  1: {
    key: 'vdp',
    name: 'Video Door Phones',
    urlkey: 'video-door-phones',
    image: 'https://cpplusworld.com/prodassets/category/eab6abfe-d4b8-43bd-b543-c1faf9a9462c.png',
    largeImage: 'https://cpplusworld.com/prodassets/category/eab6abfe-d4b8-43bd-b543-c1faf9a9462c.png',
    desc: 'Smart video intercom and door phones for houses and villas, offering high-resolution video and electronic lock release.',
    subs: ['All VDP', 'Villa VDP']
  },
  2: {
    key: 'attendance',
    name: 'Time & Attendance',
    urlkey: 'time-attendence',
    image: 'https://cpplusworld.com/prodassets/category/eab6abfe-d4b8-43bd-b543-c1faf9a9462c.png',
    largeImage: 'https://cpplusworld.com/prodassets/category/eab6abfe-d4b8-43bd-b543-c1faf9a9462c.png',
    desc: 'Biometric fingerprint, face recognition, and RFID attendance management terminals for offices and factories.',
    subs: ['All Attendance', 'Biometric']
  },
  152: {
    key: 'switches',
    name: 'PoE Switches & Accessories',
    urlkey: 'switches',
    image: 'https://cpplusworld.com/prodassets/product/small/7ef9d793-773e-4f0a-87c0-6fe180814cab.png',
    largeImage: 'https://cpplusworld.com/prodassets/product/small/7ef9d793-773e-4f0a-87c0-6fe180814cab.png',
    desc: 'Heavy duty PoE switches, power supplies, cables, and CCTV accessories for seamless network connectivity.',
    subs: ['All Switches', 'PoE Switches']
  }
};

let activeCategoryKey = 'nvr';
let activeSubCategory = 'all';

document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  initSearch();
  initProductModalEvents();

  // Load NVR category as default (ID: 4)
  BindTopCategory(4);
});

/* ==========================================================================
   BIND TOP CATEGORY (EXACT CP PLUS LOGIC REVERSE-ENGINEERED)
   When user clicks NVR, DVR, IP, Analog, etc.
   ========================================================================== */
function BindTopCategory(categoryId) {
  const cat = CP_CATEGORIES[categoryId];
  if (!cat) return;

  activeCategoryKey = cat.key;
  activeSubCategory = cat.subFilter || 'all';

  // Highlight active sidebar item
  document.querySelectorAll('.category-list li').forEach(li => {
    li.classList.remove('active');
  });
  const activeLi = document.querySelector(`.category-list a[onclick="BindTopCategory(${categoryId})"]`);
  if (activeLi && activeLi.parentElement) {
    activeLi.parentElement.classList.add('active');
  }

  // 1. Update Left Featured Box (#divproductcat)
  const divProductCat = document.getElementById('divproductcat');
  if (divProductCat) {
    divProductCat.innerHTML = `
      <div class="item-cover">
        <img src="${cat.largeImage}" alt="${cat.name}" onerror="imgError(this);" loading="lazy" style="width: 100%; height: auto; object-fit: cover;" />
      </div>
      <div class="item-info bottom" style="padding: 18px; background: #fff;">
        <h4 class="item-title" style="font-size: 20px; font-weight: 700; color: #242a30; margin-bottom: 6px;">
          ${cat.name}
        </h4>
        <p class="item-desc" style="font-size: 13px; color: #707478; margin-bottom: 12px;">
          ${cat.desc}
        </p>
        <a href="https://api.whatsapp.com/send?phone=+91${PHONE_NUMBER}&text=Hello%20Vijay%20Electronics%20CP%20PLUS,%20I%20want%20to%20enquire%20about%20${encodeURIComponent(cat.name)}" target="_blank" class="btn-enquire-whatsapp">
          <i class="fa-brands fa-whatsapp"></i> Enquire for Best Dealer Price
        </a>
      </div>
    `;
  }

  // 2. Update Subcategories & Filter Buttons (#divproductsubcat)
  const divSubCat = document.getElementById('divproductsubcat');
  if (divSubCat) {
    let subButtonsHtml = `
      <div class="sub-filters-bar">
        <span style="font-size: 12px; font-weight: 700; color: #242a30; margin-right: 6px;">Filter ${cat.name}:</span>
    `;
    cat.subs.forEach((subName, idx) => {
      const isAct = (idx === 0 && activeSubCategory === 'all') || (subName === activeSubCategory);
      subButtonsHtml += `
        <button class="sub-filter-btn ${isAct ? 'active' : ''}" onclick="filterSubCategory('${subName}')">
          ${subName}
        </button>
      `;
    });
    subButtonsHtml += `</div>`;
    divSubCat.innerHTML = subButtonsHtml;
  }

  // 3. Render ALL Products for this category
  renderCategoryProducts();
}

/* ==========================================================================
   RENDER ALL PRODUCTS FOR SELECTED CATEGORY
   Click or Double-Click opens Full Product Detail & User Manual
   ========================================================================== */
function renderCategoryProducts(searchQuery = '') {
  const container = document.getElementById('category-products-container');
  const countBanner = document.getElementById('categoryCountBanner');
  if (!container) return;

  const products = (typeof CP_PLUS_PRODUCTS !== 'undefined') ? CP_PLUS_PRODUCTS : [];

  let filtered = products.filter(p => {
    // Match main category
    if (activeCategoryKey !== 'all' && p.mainCategory !== activeCategoryKey) {
      return false;
    }

    // Match sub-category if selected
    if (activeSubCategory && activeSubCategory !== 'all' && !activeSubCategory.startsWith('All')) {
      const match = (p.subCategory === activeSubCategory) ||
                    (p.subCategory.toLowerCase().includes(activeSubCategory.toLowerCase()));
      if (!match) return false;
    }

    // Search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const inModel = p.model.toLowerCase().includes(q);
      const inTitle = p.name.toLowerCase().includes(q);
      const inSub = p.subCategory.toLowerCase().includes(q);
      if (!inModel && !inTitle && !inSub) return false;
    }

    return true;
  });

  // Update Header Banner
  if (countBanner) {
    const catName = Object.values(CP_CATEGORIES).find(c => c.key === activeCategoryKey)?.name || 'Products';
    const subLabel = (activeSubCategory !== 'all' && !activeSubCategory.startsWith('All')) ? ` > ${activeSubCategory}` : '';
    countBanner.innerHTML = `
      <h3 class="category-active-title">
        <span>${catName}${subLabel}</span> (Found ${filtered.length} Genuine CP PLUS Models)
      </h3>
      <div style="font-size: 13px; color: #5e6670;">
        <i class="fa-solid fa-phone text-danger"></i> Helpline: <strong>${PHONE_NUMBER}</strong> | 100% Original Brand Warranty
      </div>
    `;
  }

  container.innerHTML = '';

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; background: #fff; border-radius: 6px; border: 1px dashed #ced4da;">
        <i class="fa-solid fa-box-open" style="font-size: 40px; color: #ced4da; margin-bottom: 12px;"></i>
        <h4>No products found in this filter</h4>
        <p style="color: #6c757d; font-size: 13px;">Please select another channel or reset filter.</p>
        <button class="btn btn-danger btn-sm" onclick="filterSubCategory('all')">Show All in ${activeCategoryKey.toUpperCase()}</button>
      </div>
    `;
    return;
  }

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card-item';
    card.setAttribute('onclick', `openProductDetails('${p.id}', 'specs')`);
    card.setAttribute('ondblclick', `openProductDetails('${p.id}', 'manual')`);
    card.setAttribute('title', 'Click for Full Data / Double-Click for User Manual');

    const whatsAppMsg = encodeURIComponent(
      `Hello Vijay Electronics CP PLUS!\nPlease share best dealer price and availability for:\n*Model:* ${p.model}\n*Product:* ${p.name}\n*Type:* ${p.subCategory}\n\nCall/WhatsApp: ${PHONE_NUMBER}`
    );

    card.innerHTML = `
      <div class="product-card-badge">${p.badge || 'CP PLUS Original'}</div>
      <div class="product-card-hint"><i class="fa-solid fa-hand-pointer"></i> Data &amp; Manual</div>
      <div class="product-card-img">
        <img src="${p.img}" alt="${p.model}" onerror="imgError(this);" loading="lazy" />
      </div>
      <h4 class="product-card-model">${p.model}</h4>
      <p class="product-card-title">${p.name}</p>
      <ul class="product-card-specs">
        ${(p.specs || []).slice(0, 3).map(s => `<li><i class="fa-solid fa-check text-danger"></i> ${s}</li>`).join('')}
      </ul>
      <div style="margin-bottom: 12px; padding: 6px 0; border-top: 1px solid #f0f2f5; display: flex; align-items: center; justify-content: space-between;">
        <span style="font-size: 11px; font-weight: 700; color: #28a745;"><i class="fa-solid fa-tag"></i> Best Dealer Price</span>
        <span style="font-size: 11px; color: #6c757d;">2 Yrs Brand Warranty</span>
      </div>
      <div class="product-card-actions">
        <div class="card-btn-row">
          <button type="button" class="btn-card-action btn-view-specs" onclick="event.stopPropagation(); openProductDetails('${p.id}', 'specs')">
            <i class="fa-solid fa-list-check"></i> Data
          </button>
          <button type="button" class="btn-card-action btn-view-manual" onclick="event.stopPropagation(); openProductDetails('${p.id}', 'manual')">
            <i class="fa-solid fa-book-open"></i> User Manual
          </button>
        </div>
        <a href="${WHATSAPP_BASE}${whatsAppMsg}" target="_blank" onclick="event.stopPropagation();" class="btn-enquire-whatsapp btn-block">
          <i class="fa-brands fa-whatsapp"></i> Enquire Dealer Price
        </a>
      </div>
    `;
    container.appendChild(card);
  });
}

function filterSubCategory(subName) {
  activeSubCategory = subName.startsWith('All') ? 'all' : subName;

  document.querySelectorAll('.sub-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim() === subName);
  });

  renderCategoryProducts();
}

/* ==========================================================================
   FULL PRODUCT DETAIL & USER MANUAL VIEW (REVERSE-ENGINEERED CP PLUS MODAL)
   Matches cpplusworld.com architecture:
   - Upper Section: Product Image, Model, Series, Bullet Features, Action Buttons
   - Lower Section: Tabs (Specification, User Manual & Setup Guide, Downloads, Enquiry)
   ========================================================================== */
function openProductDetails(productId, initialTab = 'specs') {
  const products = (typeof CP_PLUS_PRODUCTS !== 'undefined') ? CP_PLUS_PRODUCTS : [];
  const p = products.find(prod => prod.id === productId);
  if (!p) return;

  const modal = document.getElementById('productDetailModal');
  const content = document.getElementById('productDetailContent');
  const breadcrumb = document.getElementById('modalBreadcrumb');
  if (!modal || !content) return;

  // 1. Update Breadcrumb
  const catObj = Object.values(CP_CATEGORIES).find(c => c.key === p.mainCategory);
  const catName = catObj ? catObj.name : 'Surveillance';
  if (breadcrumb) {
    breadcrumb.innerHTML = `
      Home &gt; Products &gt; <a href="javascript:;" onclick="closeProductDetails(); BindTopCategory(${catObj ? Object.keys(CP_CATEGORIES).find(k => CP_CATEGORIES[k].key === p.mainCategory) : 4})" style="color: #adb5bd; text-decoration: none;">${catName}</a> &gt; <span>${p.model}</span>
    `;
  }

  // 2. Format Bullet Points (Upper Section)
  const features = p.featuresList && p.featuresList.length > 0 ? p.featuresList : (p.specs || []);
  const featuresHtml = features.map(item => `
    <li>
      <i class="fa-solid fa-check"></i>
      <span>${item}</span>
    </li>
  `).join('');

  // 3. Format Technical Specifications Table (Lower Tab 1)
  let specsRows = '';
  for (const [k, v] of Object.entries(p.fullSpecs || {})) {
    specsRows += `
      <tr>
        <td>${k}</td>
        <td>${v}</td>
      </tr>
    `;
  }

  // 4. Format User Manual & Installation Guide Steps (Lower Tab 2)
  const manualGuide = p.userManualGuide || {
    title: `User Manual & Setup Guide for ${p.model}`,
    steps: [
      { step: "Hardware Connection", desc: "Connect the power cable, network cable / BNC video cable, and monitor display cable." },
      { step: "Device Initialization", desc: "Power on the unit and configure master password, unlock pattern, and NTP time zone (UTC+05:30)." },
      { step: "Mobile Cloud P2P Viewing", desc: "Download gCMOB / iCMOB, scan the InstaOn cloud QR code from Network settings to view cameras anywhere." }
    ]
  };

  const stepsHtml = (manualGuide.steps || []).map((s, idx) => `
    <div class="manual-step-card">
      <div class="manual-step-title">
        <i class="fa-solid fa-circle-check"></i> ${s.step || `Step ${idx + 1}`}
      </div>
      <p class="manual-step-desc">${s.desc}</p>
    </div>
  `).join('');

  // 5. WhatsApp Message
  const whatsAppMsg = encodeURIComponent(
    `Hello Vijay Electronics CP PLUS!\nPlease provide dealer rate, quotation and delivery schedule for:\n*Model:* ${p.model}\n*Product:* ${p.name}\n*Type:* ${p.subCategory}\n\nDedicated Mobile / WhatsApp: ${PHONE_NUMBER}`
  );

  // 6. Build the Complete HTML Structure
  content.innerHTML = `
    <!-- UPPER SECTION: PRODUCT IMAGE & DATA -->
    <div class="product-detail-grid">
      <!-- Left Column: Gallery & Direct PDF Actions -->
      <div class="product-gallery-box">
        <div style="width: 100%; display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <span class="badge badge-danger" style="background: #ed3237; font-size: 11px; padding: 4px 10px; border-radius: 4px;">
            ${p.badge || 'CP PLUS Original'}
          </span>
          <span style="font-size: 11px; color: #6c757d; font-weight: 600;">
            <i class="fa-solid fa-shield"></i> 100% Genuine
          </span>
        </div>

        <img src="${p.img}" alt="${p.model}" onerror="imgError(this);" style="max-height: 260px; max-width: 100%; object-fit: contain; margin-bottom: 20px;" />

        <div style="width: 100%; display: flex; flex-direction: column; gap: 8px;">
          <a href="${p.datasheetUrl}" target="_blank" class="btn-pdf-download" style="width: 100%; justify-content: center;">
            <i class="fa-solid fa-file-pdf"></i> Download Datasheet (PDF)
          </a>
          <a href="${p.userManualUrl}" target="_blank" class="btn-pdf-download" style="width: 100%; justify-content: center; background: #ed3237;">
            <i class="fa-solid fa-book"></i> Download User Manual (PDF)
          </a>
        </div>
      </div>

      <!-- Right Column: Product Identity & Features List -->
      <div class="product-info-col">
        <div style="font-size: 12px; font-weight: 700; color: #ed3237; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">
          CP PLUS ${catName} | ${p.subCategory || 'Professional Series'}
        </div>
        <h1 class="product-title">${p.model}</h1>
        <p class="product-subtitle">${p.name}</p>

        <div class="warranty-pill">
          <i class="fa-solid fa-shield-halved"></i> 2 Years Official Brand Warranty &amp; Doorstep Support by Vijay Electronics
        </div>

        <div style="margin-bottom: 15px;">
          <h4 style="font-size: 14px; font-weight: 800; color: #242a30; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Key Features &amp; Performance:
          </h4>
          <ul class="product-info-list">
            ${featuresHtml}
          </ul>
        </div>

        <div class="product-quick-actions" style="background: #fdfdfd; padding: 16px; border: 1px solid #e9ecef; border-radius: 6px;">
          <div style="width: 100%; margin-bottom: 10px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
            <div>
              <span style="font-size: 12px; color: #6c757d; display: block;">Pricing Status:</span>
              <strong style="color: #28a745; font-size: 15px;"><i class="fa-solid fa-tag"></i> Best Dealer Price on Call/WhatsApp</strong>
            </div>
            <div>
              <span style="font-size: 12px; color: #6c757d; display: block;">Helpline / Orders:</span>
              <strong style="color: #ed3237; font-size: 15px;"><i class="fa-solid fa-phone"></i> ${PHONE_NUMBER}</strong>
            </div>
          </div>

          <div style="display: flex; gap: 10px; width: 100%; flex-wrap: wrap;">
            <a href="${WHATSAPP_BASE}${whatsAppMsg}" target="_blank" class="btn-enquire-whatsapp" style="flex: 1; padding: 10px 14px; font-size: 13px;">
              <i class="fa-brands fa-whatsapp" style="font-size: 16px;"></i> WhatsApp for Quote (${PHONE_NUMBER})
            </a>
            <a href="tel:${PHONE_NUMBER}" class="btn btn-danger btn-sm" style="background: #ed3237; border-color: #ed3237; font-weight: 700; padding: 10px 16px; display: inline-flex; align-items: center; gap: 6px;">
              <i class="fa-solid fa-phone"></i> Call Dealer
            </a>
            <button type="button" class="btn btn-outline-danger btn-sm" onclick="switchDetailTab('manual'); document.getElementById('productTabsNav')?.scrollIntoView({behavior: 'smooth'});" style="font-weight: 700;">
              <i class="fa-solid fa-book-open"></i> Read User Manual Below
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- LOWER SECTION: EXACT CP PLUS DETAIL TABS -->
    <div class="product-tabs-wrapper" id="productTabsNav">
      <ul class="detail-nav-tabs">
        <li class="active" data-tab="specs">
          <button type="button" onclick="switchDetailTab('specs')">
            <i class="fa-solid fa-list-check text-danger"></i> Specification
          </button>
        </li>
        <li data-tab="manual">
          <button type="button" onclick="switchDetailTab('manual')">
            <i class="fa-solid fa-book-open text-danger"></i> User Manual &amp; Installation Guide
          </button>
        </li>
        <li data-tab="downloads">
          <button type="button" onclick="switchDetailTab('downloads')">
            <i class="fa-solid fa-file-arrow-down text-danger"></i> Datasheet &amp; Downloads
          </button>
        </li>
        <li data-tab="enquiry">
          <button type="button" onclick="switchDetailTab('enquiry')">
            <i class="fa-solid fa-headset text-danger"></i> Dealer Service &amp; AMC Helpline
          </button>
        </li>
      </ul>

      <!-- Tab 1: Specification Table -->
      <div class="detail-tab-pane active" id="tab-specs">
        <h4 style="font-size: 16px; font-weight: 800; color: #242a30; margin-bottom: 14px;">
          Technical Specifications - ${p.model}
        </h4>
        <div style="overflow-x: auto; border: 1px solid #dee2e6; border-radius: 4px;">
          <table class="table-product">
            <tbody>
              ${specsRows}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Tab 2: User Manual & Installation Guide -->
      <div class="detail-tab-pane" id="tab-manual">
        <div class="manual-banner-box">
          <div class="manual-banner-text">
            <h4><i class="fa-solid fa-book text-danger"></i> ${manualGuide.title || `User Manual & Setup Guide for ${p.model}`}</h4>
            <p>Official step-by-step installation instructions, physical wiring, master password configuration, and remote smartphone viewing.</p>
          </div>
          <a href="${p.userManualUrl}" target="_blank" class="btn btn-danger btn-sm" style="background: #ed3237; border-color: #ed3237; font-weight: 700; white-space: nowrap;">
            <i class="fa-solid fa-file-pdf"></i> Open Official CP PLUS Manual (PDF)
          </a>
        </div>

        <h5 style="font-size: 15px; font-weight: 800; color: #242a30; margin-bottom: 14px;">
          Step-by-Step Setup &amp; Configuration Instructions:
        </h5>
        <div class="manual-steps-container">
          ${stepsHtml}
        </div>

        <!-- Quick Setup Reference Cheat Sheet -->
        <div style="background: #ffffff; border: 1px solid #dee2e6; border-radius: 6px; padding: 18px; margin-top: 20px;">
          <h5 style="font-size: 14px; font-weight: 800; color: #242a30; margin-bottom: 10px;">
            <i class="fa-solid fa-network-wired text-danger"></i> Factory Default Technical Parameters:
          </h5>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; font-size: 12px;">
            <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; border: 1px solid #e9ecef;">
              <strong>Default IP Address:</strong><br />192.168.1.108 or 192.168.1.250
            </div>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; border: 1px solid #e9ecef;">
              <strong>HTTP / Web Port:</strong><br />80 (TCP)
            </div>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; border: 1px solid #e9ecef;">
              <strong>TCP / Service Port:</strong><br />37777 (for gCMOB / KVMS Pro)
            </div>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; border: 1px solid #e9ecef;">
              <strong>Master Helpline:</strong><br />Vijay Electronics: 8090090051
            </div>
          </div>
          <p style="font-size: 12px; color: #6c757d; margin: 12px 0 0 0;">
            <i class="fa-solid fa-circle-info text-primary"></i> <strong>Note:</strong> During initial setup, the device will prompt you to set a strong custom password (8-32 alphanumeric characters) and security pattern. If you forget your password, contact Vijay Electronics at <strong>8090090051</strong> for authorised master reset.
          </p>
        </div>
      </div>

      <!-- Tab 3: Datasheet & Downloads -->
      <div class="detail-tab-pane" id="tab-downloads">
        <h4 style="font-size: 16px; font-weight: 800; color: #242a30; margin-bottom: 14px;">
          Official Documentation &amp; Software Downloads for ${p.model}
        </h4>
        <div class="download-cards-grid">
          <!-- Datasheet -->
          <div class="download-card-item">
            <h5 class="download-card-title"><i class="fa-solid fa-file-pdf text-danger" style="font-size: 20px;"></i> Technical Datasheet</h5>
            <p class="download-card-desc">Detailed optical, electrical, and software specifications issued by CP PLUS engineering.</p>
            <a href="${p.datasheetUrl}" target="_blank" class="btn btn-dark btn-sm" style="font-weight: 700; width: 100%; text-align: center;">
              <i class="fa-solid fa-download"></i> Download Datasheet PDF
            </a>
          </div>

          <!-- User Manual -->
          <div class="download-card-item">
            <h5 class="download-card-title"><i class="fa-solid fa-book text-danger" style="font-size: 20px;"></i> Complete User Manual</h5>
            <p class="download-card-desc">Comprehensive user manual covering hardware, software, network protocols, and troubleshooting.</p>
            <a href="${p.userManualUrl}" target="_blank" class="btn btn-danger btn-sm" style="background: #ed3237; border-color: #ed3237; font-weight: 700; width: 100%; text-align: center;">
              <i class="fa-solid fa-download"></i> Download User Manual PDF
            </a>
          </div>

          <!-- gCMOB Mobile App -->
          <div class="download-card-item">
            <h5 class="download-card-title"><i class="fa-brands fa-android text-success" style="font-size: 20px;"></i> gCMOB Mobile App (Android)</h5>
            <p class="download-card-desc">Official CP PLUS Android app for live viewing, PTZ control, multi-split playback, and push alarm alerts.</p>
            <a href="https://play.google.com/store/apps/details?id=com.mm.android.gcmob" target="_blank" class="btn btn-outline-success btn-sm" style="font-weight: 700; width: 100%; text-align: center;">
              <i class="fa-brands fa-google-play"></i> Get on Google Play
            </a>
          </div>

          <!-- iCMOB Mobile App -->
          <div class="download-card-item">
            <h5 class="download-card-title"><i class="fa-brands fa-apple text-dark" style="font-size: 20px;"></i> iCMOB Mobile App (iOS)</h5>
            <p class="download-card-desc">Official CP PLUS iOS app designed for Apple iPhone and iPad surveillance monitoring.</p>
            <a href="https://apps.apple.com/app/icmob/id514088219" target="_blank" class="btn btn-outline-dark btn-sm" style="font-weight: 700; width: 100%; text-align: center;">
              <i class="fa-brands fa-apple"></i> Download from App Store
            </a>
          </div>

          <!-- KVMS Pro CMS -->
          <div class="download-card-item">
            <h5 class="download-card-title"><i class="fa-solid fa-desktop text-primary" style="font-size: 20px;"></i> KVMS Pro CMS (PC / Mac)</h5>
            <p class="download-card-desc">Central management software client for managing up to 256 cameras, video walls, and scheduled backups.</p>
            <a href="tel:${PHONE_NUMBER}" class="btn btn-outline-primary btn-sm" style="font-weight: 700; width: 100%; text-align: center;">
              <i class="fa-solid fa-phone"></i> Call 8090090051 for Setup
            </a>
          </div>

          <!-- ConfigTool Utility -->
          <div class="download-card-item">
            <h5 class="download-card-title"><i class="fa-solid fa-toolbox text-warning" style="font-size: 20px;"></i> ConfigTool Network Utility</h5>
            <p class="download-card-desc">Discovery tool to scan LAN for CP PLUS IP cameras, batch modify IP addresses, and update firmware.</p>
            <a href="tel:${PHONE_NUMBER}" class="btn btn-outline-secondary btn-sm" style="font-weight: 700; width: 100%; text-align: center;">
              <i class="fa-solid fa-phone"></i> Call 8090090051 for Tool
            </a>
          </div>
        </div>
      </div>

      <!-- Tab 4: Dealer Service & AMC Helpline -->
      <div class="detail-tab-pane" id="tab-enquiry">
        <div class="dealer-contact-pane-box">
          <div>
            <span class="badge badge-danger" style="background: #ed3237; font-size: 11px; padding: 4px 8px;">Authorised Partner</span>
            <h3 style="font-size: 22px; font-weight: 800; color: #242a30; margin: 10px 0 6px;">Vijay Electronics</h3>
            <p style="font-size: 13px; color: #6c757d; margin-bottom: 16px;">
              Authorised CP PLUS Sales, CCTV Installation, System Repair, and Annual Maintenance Contracts (AMC).
            </p>

            <ul style="list-style: none; padding: 0; margin: 0 0 20px 0; font-size: 13px; color: #343a40;">
              <li style="margin-bottom: 8px;"><i class="fa-solid fa-phone text-danger" style="width: 20px;"></i> <strong>Phone / Helpline:</strong> <a href="tel:${PHONE_NUMBER}" style="color: #ed3237; font-weight: 700;">+91 ${PHONE_NUMBER}</a></li>
              <li style="margin-bottom: 8px;"><i class="fa-brands fa-whatsapp text-success" style="width: 20px;"></i> <strong>WhatsApp Chat:</strong> <a href="${WHATSAPP_BASE}${whatsAppMsg}" target="_blank" style="color: #25D366; font-weight: 700;">${PHONE_NUMBER}</a></li>
              <li style="margin-bottom: 8px;"><i class="fa-solid fa-clock text-danger" style="width: 20px;"></i> <strong>Service Timings:</strong> 9:30 AM - 8:30 PM (Daily Support)</li>
              <li style="margin-bottom: 8px;"><i class="fa-solid fa-certificate text-danger" style="width: 20px;"></i> <strong>Guarantee:</strong> 100% Genuine CP PLUS Original Equipment</li>
            </ul>

            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
              <a href="${WHATSAPP_BASE}${whatsAppMsg}" target="_blank" class="btn-enquire-whatsapp" style="padding: 10px 16px;">
                <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp (${PHONE_NUMBER})
              </a>
              <a href="tel:${PHONE_NUMBER}" class="btn btn-danger btn-sm" style="background: #ed3237; border-color: #ed3237; font-weight: 700; padding: 10px 16px;">
                <i class="fa-solid fa-phone"></i> Call Now: ${PHONE_NUMBER}
              </a>
            </div>
          </div>

          <div style="background: #ffffff; border: 1px solid #dee2e6; border-radius: 6px; padding: 20px;">
            <h4 style="font-size: 16px; font-weight: 800; color: #242a30; margin-bottom: 12px;">
              Request Quotation &amp; On-Site Demo:
            </h4>
            <div style="font-size: 13px; color: #495057; line-height: 1.6;">
              <p>Looking for a complete camera project setup with <strong>${p.model}</strong>? We provide:</p>
              <ul style="padding-left: 20px; margin-bottom: 16px;">
                <li>Free site survey and camera positioning consultation</li>
                <li>Professional CAT6 / RG59 cabling and conduit piping</li>
                <li>Master password reset and offline DVR recovery</li>
                <li>High capacity Western Digital Purple surveillance storage</li>
                <li>1 Year on-site free service with 2 Years brand warranty</li>
              </ul>
              <a href="${WHATSAPP_BASE}${whatsAppMsg}" target="_blank" class="btn btn-block btn-success" style="background: #25D366; border-color: #25D366; font-weight: 700; padding: 10px;">
                <i class="fa-brands fa-whatsapp"></i> Request Quotation for ${p.model}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // 7. Activate requested initial tab ('specs' or 'manual')
  switchDetailTab(initialTab);

  // 8. Display Modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // 9. If initialTab is manual, auto-scroll to the manual section
  if (initialTab === 'manual') {
    setTimeout(() => {
      const tabsNav = document.getElementById('productTabsNav');
      if (tabsNav) {
        tabsNav.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  }
}

/* ==========================================================================
   SWITCH PRODUCT DETAIL TABS (SPECIFICATION / USER MANUAL / DOWNLOADS / ENQUIRY)
   ========================================================================== */
function switchDetailTab(tabId) {
  // Update Tab Header Active States
  document.querySelectorAll('.detail-nav-tabs li').forEach(li => {
    const isAct = (li.getAttribute('data-tab') === tabId);
    li.classList.toggle('active', isAct);
  });

  // Update Tab Pane Active States
  document.querySelectorAll('.detail-tab-pane').forEach(pane => {
    pane.classList.remove('active');
  });
  const targetPane = document.getElementById(`tab-${tabId}`);
  if (targetPane) {
    targetPane.classList.add('active');
  }
}

/* ==========================================================================
   CLOSE PRODUCT DETAIL MODAL
   ========================================================================== */
function closeProductDetails() {
  const modal = document.getElementById('productDetailModal');
  if (modal) {
    modal.classList.remove('active');
  }
  document.body.style.overflow = '';
}

// Backward Compatibility Aliases
function openProductSpecs(productId) {
  openProductDetails(productId, 'specs');
}
function closeSpecsModal() {
  closeProductDetails();
}

function initProductModalEvents() {
  const modal = document.getElementById('productDetailModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeProductDetails();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductDetails();
    }
  });
}

/* ==========================================================================
   CAROUSEL SLIDER & LIVE SEARCH LOGIC
   ========================================================================== */
function initCarousel() {
  const items = document.querySelectorAll('.carousel-item');
  if (items.length === 0) return;

  let current = 0;
  setInterval(() => {
    items[current].classList.remove('active');
    current = (current + 1) % items.length;
    items[current].classList.add('active');
  }, 4500);
}

function initSearch() {
  const searchInput = document.getElementById('txtsearchcontaint');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim();
    if (q.length > 0) {
      activeCategoryKey = 'all';
      activeSubCategory = 'all';
      renderCategoryProducts(q);
      const catSec = document.getElementById('mobile-list');
      if (catSec) catSec.scrollIntoView({ behavior: 'smooth' });
    } else {
      BindTopCategory(4);
    }
  });
}

function searchmainproduct() {
  const searchInput = document.getElementById('txtsearchcontaint');
  if (searchInput && searchInput.value.trim() !== '') {
    renderCategoryProducts(searchInput.value.trim());
    const catSec = document.getElementById('mobile-list');
    if (catSec) catSec.scrollIntoView({ behavior: 'smooth' });
  }
}

function imgError(image) {
  image.onerror = null;
  image.src = "assets/camera-bullet.svg";
  return true;
}
