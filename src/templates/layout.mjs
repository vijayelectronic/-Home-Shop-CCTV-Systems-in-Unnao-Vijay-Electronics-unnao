export function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function waHref(biz, message) {
  const msg = message || biz.whatsapp.defaultMessage;
  return `${biz.whatsapp.baseUrl}${encodeURIComponent(msg)}`;
}

export function joinPath(basePath, rel = '') {
  const cleanRel = String(rel).replace(/^\/+/, '');
  return `${basePath}${cleanRel}`;
}

export function joinUrl(origin, basePath, rel = '') {
  return `${origin}${joinPath(basePath, rel)}`;
}

export function renderLocationSummary(biz) {
  const parts = [];
  if (biz.isPublicStorefront === true && biz.streetAddress) {
    const addr = [biz.streetAddress, `${biz.primaryCity}, ${biz.state}`, biz.postalCode].filter(Boolean).join(', ');
    parts.push(`<p><strong>दुकान का पता:</strong> ${esc(addr)}</p>`);
  } else {
    parts.push(`<p><strong>सेवा क्षेत्र:</strong> ${esc(biz.serviceAreaDisplay)}</p>`);
  }
    if (biz.workingDays && biz.openingHours?.opens && biz.openingHours?.closes) {
    parts.push(`<p><strong>कार्य समय:</strong> ${esc(biz.workingDays)} · ${esc(biz.openingHours.opens)} – ${esc(biz.openingHours.closes)}</p>`);
  }
  if (biz.email) {
    parts.push(`<p><strong>ईमेल:</strong> <a href="mailto:${esc(biz.email)}">${esc(biz.email)}</a></p>`);
  }
  if (biz.isPublicStorefront === true && biz.googleMapsShareUrl) {
    parts.push(`<p><a class="btn btn-sm btn-outline-danger" href="${esc(biz.googleMapsShareUrl)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Google Maps पर रास्ता देखें</a></p>`);
  }
  return parts.join('\n');
}

export function buildOrganizationSchema(biz, origin, basePath) {
  const rootUrl = joinUrl(origin, basePath, '');
  const orgId = `${rootUrl}#organization`;
  const hasPublicAddress = biz.isPublicStorefront === true && Boolean(biz.streetAddress);

  const org = {
    '@type': hasPublicAddress ? ['ElectronicsStore', 'LocalBusiness'] : 'Organization',
    '@id': orgId,
    name: biz.businessName,
    alternateName: 'विजय इलेक्ट्रॉनिक्स उन्नाव',
    url: rootUrl,
    logo: {
      '@type': 'ImageObject',
      url: joinUrl(origin, basePath, 'apple-touch-icon.png')
    },
    image: joinUrl(origin, basePath, 'assets/images/og-share.png'),
    telephone: biz.phone.e164,
    areaServed: {
      '@type': 'City',
      name: biz.primaryCity,
      containedInPlace: {
        '@type': 'State',
        name: biz.state
      }
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Vijay Electronics Unnao Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CCTV Camera Installation' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CCTV Sales and Service' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CCTV Camera Repair and Rewiring' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'DVR NVR Recording and Mobile Live View Setup' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CCTV Annual Maintenance Contract (AMC)' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Automatic School Voice Bell System' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Electronics Sales and Service' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Solar Panel Supply, Installation and Service' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Industrial Electronics and Electrical Work' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Laptop, Desktop, LED TV and Motherboard IC Chip-Level Repair' } }
      ]
    }
  };

  if (biz.email) org.email = biz.email;

  if (hasPublicAddress) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: biz.streetAddress,
      addressLocality: biz.primaryCity,
      addressRegion: biz.state,
      addressCountry: biz.country
    };
    if (biz.postalCode) org.address.postalCode = biz.postalCode;
    if (biz.googleMapsShareUrl) org.hasMap = biz.googleMapsShareUrl;
    if (biz.geo?.latitude != null && biz.geo?.longitude != null) {
      org.geo = {
        '@type': 'GeoCoordinates',
        latitude: biz.geo.latitude,
        longitude: biz.geo.longitude
      };
    }
  }

  if (biz.workingDays && biz.openingHours?.opens && biz.openingHours?.closes) {
    org.openingHoursSpecification = {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: Array.isArray(biz.workingDays) ? biz.workingDays : [biz.workingDays],
      opens: biz.openingHours.opens,
      closes: biz.openingHours.closes
    };
  }

  const sameAs = Object.values(biz.socialLinks || {}).filter(Boolean);
  if (sameAs.length > 0) org.sameAs = sameAs;

  const website = {
    '@type': 'WebSite',
    '@id': `${rootUrl}#website`,
    url: rootUrl,
    name: biz.businessName,
    inLanguage: 'hi-IN',
    publisher: { '@id': orgId }
  };

  return { org, website, orgId, rootUrl };
}

export function renderLayout({
  biz,
  siteCfg = {},
  origin,
  basePath,
  relPath,
  title,
  description,
  currentNav = '',
  breadcrumbs = [],
  noindex = false,
  extraSchemas = [],
  extraHead = '',
  extraScripts = [],
  content
}) {
  const canonicalUrl = joinUrl(origin, basePath, relPath);
  const ogImageUrl = joinUrl(origin, basePath, 'assets/images/og-share.png');
  const { org, website, orgId } = buildOrganizationSchema(biz, origin, basePath);

  const graph = [org, website];

  if (!noindex) {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: 'hi-IN',
      isPartOf: { '@id': `${joinUrl(origin, basePath, '')}#website` },
      about: { '@id': orgId }
    });
  }

  if (breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((b, i) => {
        const item = { '@type': 'ListItem', position: i + 1, name: b.name };
        if (b.relPath !== undefined) item.item = joinUrl(origin, basePath, b.relPath);
        return item;
      })
    });
  }

  for (const s of extraSchemas) graph.push(s);
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });

  const topLocText =
    biz.isPublicStorefront === true && biz.streetAddress
      ? [biz.streetAddress, biz.primaryCity, biz.postalCode].filter(Boolean).join(', ')
      : biz.serviceAreaDisplay;

  const clientBizJson = JSON.stringify({
    businessName: biz.businessName,
    phoneDisplay: biz.phone.display,
    rawPhone: biz.phone.raw,
    telHref: biz.phone.telHref,
    whatsappNumber: biz.whatsapp.number,
    basePath
  });

  const breadcrumbHtml =
    breadcrumbs.length > 0
      ? `<nav class="ve-breadcrumbs" aria-label="Breadcrumb">
          <div class="container">
            <ol>
              ${breadcrumbs
                .map((b, idx) =>
                  idx === breadcrumbs.length - 1 || b.relPath === undefined
                    ? `<li aria-current="page">${esc(b.name)}</li>`
                    : `<li><a href="${esc(joinPath(basePath, b.relPath))}">${esc(b.name)}</a></li>`
                )
                .join('')}
            </ol>
          </div>
        </nav>`
      : '';

  const catUrl = (catKey) => `${joinPath(basePath, 'cp-plus-cameras/')}#cat-${catKey}`;

  return `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}" />
  ${!noindex && siteCfg?.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(siteCfg.googleSiteVerification)}" />` : ''}
  ${!noindex && siteCfg?.bingSiteVerification ? `<meta name="msvalidate.01" content="${esc(siteCfg.bingSiteVerification)}" />` : ''}
  ${noindex ? '' : `<link rel="canonical" href="${esc(canonicalUrl)}" />`}
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="hi_IN" />
  <meta property="og:site_name" content="${esc(biz.businessName)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  ${noindex ? '' : `<meta property="og:url" content="${esc(canonicalUrl)}" />`}
  <meta property="og:image" content="${esc(ogImageUrl)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="विजय इलेक्ट्रॉनिक्स उन्नाव — CP PLUS CCTV कैमरा सेटअप और रिपेयर सेवा" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(ogImageUrl)}" />
  <link rel="icon" href="${esc(joinPath(basePath, 'favicon.ico'))}" sizes="any" />
  <link rel="icon" type="image/svg+xml" href="${esc(joinPath(basePath, 'favicon.svg'))}" />
  <link rel="apple-touch-icon" href="${esc(joinPath(basePath, 'apple-touch-icon.png'))}" />
  <link rel="stylesheet" href="${esc(joinPath(basePath, 'css/site-bundle.css'))}" />
  ${extraHead}
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
  <a class="skip-link" href="#home">मुख्य सामग्री पर जाएँ</a>

  <div id="page-container">
    <!-- BEGIN #top-nav -->
    <div id="top-nav" class="top-nav">
      <div class="container top-nav-inner">
        <ul class="nav-top-group">
          <li><a href="${esc(waHref(biz, biz.whatsapp.defaultMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp text-success" aria-hidden="true"></i> WhatsApp: ${esc(biz.phone.display)}</a></li>
          <li><a href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone" aria-hidden="true"></i> कॉल: ${esc(biz.phone.display)}</a></li>
          <li><span><i class="fa-solid fa-location-dot text-danger" aria-hidden="true"></i> ${esc(topLocText)} · CP PLUS सेल्स व सर्विस</span></li>
        </ul>
        <ul class="nav-top-group">
          <li><a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">कैटलॉग (113)</a></li>
          <li><a href="${esc(joinPath(basePath, 'about/'))}">हमारे बारे में</a></li>
          <li><a href="${esc(joinPath(basePath, 'service-areas/'))}">सेवा क्षेत्र</a></li>
          <li><a href="${esc(joinPath(basePath, 'contact/'))}">संपर्क</a></li>
        </ul>
      </div>
    </div>
    <!-- END #top-nav -->

    <!-- BEGIN #header -->
    <header id="header" class="header">
      <div class="container header-container">
        <div class="header-logo">
          <a href="${esc(joinPath(basePath, ''))}" class="brand-header-box">
            <div class="brand-badge" aria-hidden="true">
              CP+
              <span>SECURITY</span>
            </div>
            <div class="brand-text-wrap">
              <span class="brand-name-main">VIJAY <span>ELECTRONICS</span></span>
              <span class="brand-name-sub">CP PLUS CAMERA SALE &amp; SERVICE · उन्नाव</span>
            </div>
          </a>
        </div>

        <button type="button" id="menuToggle" class="navbar-toggle" aria-expanded="false" aria-controls="mainNav" aria-label="नेविगेशन मेन्यू खोलें">
          <span class="icon-bar"></span>
          <span class="icon-bar"></span>
          <span class="icon-bar"></span>
        </button>

        <nav id="mainNav" class="header-nav" aria-label="Primary Navigation">
          <ul class="nav-main-list">
            <li><a href="${esc(joinPath(basePath, ''))}" ${currentNav === 'home' ? 'aria-current="page"' : ''}>होम</a></li>
            <li class="dropdown dropdown-full-width" id="productsMegaMenu">
              <a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}" ${currentNav === 'catalog' ? 'aria-current="page"' : ''} aria-haspopup="true" aria-expanded="false" id="productsDropdownTrigger">
                उत्पाद (CP PLUS) <i class="fa-solid fa-caret-down"></i>
              </a>
              <div class="dropdown-menu prod-menu">
                <div class="prod-menu-grid">
                  <div>
                    <strong class="text-danger"><i class="fa-solid fa-video"></i> कैमरे</strong>
                    <ul class="mega-links">
                      <li><a href="${esc(catUrl('ip'))}" data-cat-jump="5"><i class="fa-solid fa-angle-right"></i> Network Camera (IP)</a></li>
                      <li><a href="${esc(catUrl('analog'))}" data-cat-jump="9"><i class="fa-solid fa-angle-right"></i> Analog HD Camera</a></li>
                      <li><a href="${esc(catUrl('analog'))}" data-cat-jump="168"><i class="fa-solid fa-angle-right"></i> illumax Color Night</a></li>
                      <li><a href="${esc(catUrl('analog'))}" data-cat-jump="137"><i class="fa-solid fa-angle-right"></i> Guard+ Active Deterrence</a></li>
                      <li><a href="${esc(catUrl('ptz'))}" data-cat-jump="3"><i class="fa-solid fa-angle-right"></i> Speed Dome (PTZ)</a></li>
                    </ul>
                  </div>
                  <div>
                    <strong class="text-danger"><i class="fa-solid fa-server"></i> रिकॉर्डर (NVR व DVR)</strong>
                    <ul class="mega-links">
                      <li><a href="${esc(catUrl('nvr'))}" data-cat-jump="4"><i class="fa-solid fa-angle-right"></i> Network Video Recorder (NVR)</a></li>
                      <li><a href="${esc(catUrl('dvr'))}" data-cat-jump="8"><i class="fa-solid fa-angle-right"></i> Digital Video Recorder (DVR)</a></li>
                      <li><a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}"><i class="fa-solid fa-angle-right"></i> रिकॉर्डिंग व HDD सर्विस</a></li>
                    </ul>
                  </div>
                  <div>
                    <strong class="text-danger"><i class="fa-solid fa-wifi"></i> स्मार्ट होम व 4G</strong>
                    <ul class="mega-links">
                      <li><a href="${esc(catUrl('ezyhome'))}" data-cat-jump="116"><i class="fa-solid fa-angle-right"></i> EzyHome 360° Wi-Fi व 4G</a></li>
                      <li><a href="${esc(catUrl('vdp'))}" data-cat-jump="1"><i class="fa-solid fa-angle-right"></i> Video Door Phones (VDP)</a></li>
                    </ul>
                  </div>
                  <div>
                    <strong class="text-danger"><i class="fa-solid fa-gears"></i> नेटवर्क व सहायता</strong>
                    <ul class="mega-links">
                      <li><a href="${esc(catUrl('attendance'))}" data-cat-jump="2"><i class="fa-solid fa-angle-right"></i> Time &amp; Attendance</a></li>
                      <li><a href="${esc(catUrl('switches'))}" data-cat-jump="152"><i class="fa-solid fa-angle-right"></i> PoE Switches</a></li>
                      <li><a href="${esc(biz.phone.telHref)}" class="text-danger" style="font-weight:700;"><i class="fa-solid fa-phone"></i> ${esc(biz.phone.display)}</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li><a href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}" ${currentNav === 'install' ? 'aria-current="page"' : ''}>इंस्टॉलेशन</a></li>
            <li><a href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}" ${currentNav === 'repair' ? 'aria-current="page"' : ''}>रिपेयर</a></li>
            <li><a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}" ${currentNav === 'dvr' ? 'aria-current="page"' : ''}>DVR / NVR</a></li>
            <li><a href="${esc(joinPath(basePath, 'cctv-amc/'))}" ${currentNav === 'amc' ? 'aria-current="page"' : ''}>AMC</a></li>
            <li><a href="${esc(joinPath(basePath, 'service-areas/'))}" ${currentNav === 'areas' ? 'aria-current="page"' : ''}>सेवा क्षेत्र</a></li>
            <li><a href="${esc(joinPath(basePath, 'contact/'))}" ${currentNav === 'contact' ? 'aria-current="page"' : ''}>संपर्क</a></li>
          </ul>
        </nav>

        <div class="header-search">
          <form class="search-form" id="headerSearchForm" role="search">
            <label class="sr-only" for="txtsearchcontaint">CP PLUS मॉडल खोजें</label>
            <input type="search" id="txtsearchcontaint" class="form-control" placeholder="मॉडल खोजें (CP-UNR, CP-Z45Q)..." />
            <button class="btn-search" type="submit" aria-label="मॉडल खोजें"><i class="fa-solid fa-magnifying-glass"></i></button>
          </form>
        </div>
      </div>
    </header>
    <!-- END #header -->

    ${breadcrumbHtml}

    <main id="home" tabindex="-1">
      ${content}
    </main>

    <!-- BEGIN #footer -->
    <footer id="footer" class="footer">
      <div class="container">
        <div class="ve-footer-grid">
          <div>
            <strong class="footer-header">${esc(biz.businessName)} · उन्नाव</strong>
            <p style="font-size:13px; line-height:1.6; color:#e2e8f0;">
              उन्नाव में घर, दुकान, ऑफिस और स्कूल के लिए CP PLUS CCTV कैमरा सेटअप, पुराने कैमरों की रिपेयर, वायरिंग व DVR/NVR मोबाइल व्यू सेवा।
            </p>
            <div style="font-size:13px; color:#e2e8f0;">
              ${renderLocationSummary(biz)}
            </div>
            <p style="font-size:12px; line-height:1.55; color:#cbd5e1; margin-top:8px;">
              <strong>अन्य इलेक्ट्रॉनिक्स सेवाएँ:</strong> ऑटोमैटिक स्कूल वॉइस बेल सिस्टम, LED TV, लैपटॉप, डेस्कटॉप, मदरबोर्ड IC चिप-लेवल रिपेयर, सोलर पैनल व इंडस्ट्रियल इलेक्ट्रॉनिक्स कार्य।
            </p>
            <div style="margin-top:10px;">
              <a href="${esc(biz.phone.telHref)}" class="btn-ve-call"><i class="fa-solid fa-phone" aria-hidden="true"></i> कॉल: ${esc(biz.phone.display)}</a>
            </div>
          </div>

          <div>
            <strong class="footer-header">उत्पाद श्रेणियाँ (CP PLUS)</strong>
            <ul>
              <li><a href="${esc(catUrl('nvr'))}" data-cat-jump="4"><i class="fa-solid fa-angle-right"></i> Network Video Recorder (NVR)</a></li>
              <li><a href="${esc(catUrl('dvr'))}" data-cat-jump="8"><i class="fa-solid fa-angle-right"></i> Digital Video Recorder (DVR)</a></li>
              <li><a href="${esc(catUrl('ip'))}" data-cat-jump="5"><i class="fa-solid fa-angle-right"></i> Network Camera (IP)</a></li>
              <li><a href="${esc(catUrl('analog'))}" data-cat-jump="9"><i class="fa-solid fa-angle-right"></i> Analog HD व Color Night</a></li>
              <li><a href="${esc(catUrl('ezyhome'))}" data-cat-jump="116"><i class="fa-solid fa-angle-right"></i> EzyHome Wi-Fi व 4G SIM</a></li>
              <li><a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}"><i class="fa-solid fa-angle-right"></i> सभी 113 मॉडल देखें</a></li>
            </ul>
          </div>

          <div>
            <strong class="footer-header">हमारी सेवाएँ व जानकारी पेज</strong>
            <ul>
              <li><a href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}"><i class="fa-solid fa-angle-right"></i> CCTV कैमरा इंस्टॉलेशन (उन्नाव)</a></li>
              <li><a href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}"><i class="fa-solid fa-angle-right"></i> CCTV कैमरा रिपेयर व रीवायरिंग</a></li>
              <li><a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}"><i class="fa-solid fa-angle-right"></i> DVR / NVR, HDD व मोबाइल व्यू</a></li>
              <li><a href="${esc(joinPath(basePath, 'cctv-amc/'))}"><i class="fa-solid fa-angle-right"></i> वार्षिक मेंटेनेंस (AMC)</a></li>
              <li><a href="${esc(joinPath(basePath, 'service-areas/'))}"><i class="fa-solid fa-angle-right"></i> उन्नाव जिला सेवा क्षेत्र</a></li>
              <li><a href="${esc(joinPath(basePath, 'about/'))}"><i class="fa-solid fa-angle-right"></i> हमारे बारे में</a></li>
              <li><a href="${esc(joinPath(basePath, 'privacy/'))}"><i class="fa-solid fa-angle-right"></i> प्राइवेसी नीति</a></li>
            </ul>
          </div>

          <div>
            <strong class="footer-header">सीधा संपर्क व हेल्पलाइन</strong>
            <div style="font-size:13px; line-height:1.6;">
              <p><i class="fa-solid fa-phone text-danger"></i> <strong>फ़ोन:</strong><br /><a href="${esc(biz.phone.telHref)}" style="color:#fff; font-size:15px; font-weight:700;">${esc(biz.phone.display)}</a></p>
              <p><i class="fa-brands fa-whatsapp text-success"></i> <strong>WhatsApp पूछताछ:</strong><br /><a href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer" style="color:#4ade80; font-weight:700;">फिटिंग का खर्च पूछें</a></p>
              <p><i class="fa-solid fa-screwdriver-wrench text-danger"></i> <a href="${esc(waHref(biz, biz.whatsapp.repairMessage))}" target="_blank" rel="noopener noreferrer" style="color:#f8fafc;">रिपेयर के लिए WhatsApp करें</a></p>
              <p><a href="${esc(joinPath(basePath, 'contact/'))}" class="btn-ve-wa" style="margin-top:6px;"><i class="fa-solid fa-clipboard-list"></i> अनुमान संदेश तैयार करें</a></p>
            </div>
          </div>
        </div>
      </div>
    </footer>

    <div id="footer-copyright" class="footer-copyright">
      <div class="container text-center">
        <p style="margin:0 0 4px;">&copy; 2026 <strong>${esc(biz.businessName)}</strong> (${esc(topLocText)}) · फ़ोन / WhatsApp: <strong>${esc(biz.phone.display)}</strong></p>
        <p style="font-size:11px; color:#cbd5e1; margin:0;">नोट: CP PLUS उत्पाद ब्रांड नाम व ट्रेडमार्क संबंधित स्वामी की संपत्ति हैं। सभी मॉडल डेटाशीट विवरण निर्माता दस्तावेज़ों पर आधारित हैं।</p>
      </div>
    </div>
  </div>

  <!-- Floating Desktop Actions -->
  <div class="floating-actions" aria-label="त्वरित संपर्क बटन">
    <a href="${esc(waHref(biz, biz.whatsapp.defaultMessage))}" target="_blank" rel="noopener noreferrer" class="float-btn float-whatsapp" aria-label="WhatsApp चैट खोलें">
      <i class="fa-brands fa-whatsapp"></i>
      <span class="tooltip">WhatsApp: ${esc(biz.phone.display)}</span>
    </a>
    <a href="${esc(biz.phone.telHref)}" class="float-btn float-call" aria-label="सीधा कॉल करें">
      <i class="fa-solid fa-phone"></i>
      <span class="tooltip">कॉल करें: ${esc(biz.phone.display)}</span>
    </a>
  </div>

  <!-- Mobile Bottom Sticky Bar -->
  <div class="mobile-action-bar" role="region" aria-label="मोबाइल त्वरित संपर्क">
    <a class="btn-ve-call" style="justify-content:center;" href="${esc(biz.phone.telHref)}"><i class="fa-solid fa-phone"></i> कॉल करें</a>
    <a class="btn-ve-wa" style="justify-content:center;" href="${esc(waHref(biz, biz.whatsapp.defaultMessage))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
  </div>

  <!-- Exact CP PLUS Product Detail & User Manual Modal Overlay -->
  <div class="product-detail-modal-overlay" id="productDetailModal" role="dialog" aria-modal="true" aria-labelledby="modalBreadcrumb">
    <div class="product-detail-modal-box">
      <div class="product-modal-top-bar">
        <div class="breadcrumb-text" id="modalBreadcrumb">
          Home &gt; Products &gt; <span>CP PLUS Surveillance</span>
        </div>
        <button type="button" class="product-modal-close-btn" id="closeProductModal" aria-label="Close Modal">
          <i class="fa-solid fa-xmark"></i> बंद करें [ESC]
        </button>
      </div>
      <div class="product-detail-body" id="productDetailContent"></div>
    </div>
  </div>

  <script>window.VE_BUSINESS = ${clientBizJson};</script>
  <script src="${esc(joinPath(basePath, 'js/site.js'))}" defer></script>
  ${extraScripts.map((s) => `<script src="${esc(joinPath(basePath, s))}" defer></script>`).join('\n  ')}
</body>
</html>`;
}
