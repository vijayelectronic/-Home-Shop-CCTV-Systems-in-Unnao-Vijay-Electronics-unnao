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

export const ICONS = {
  phone: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  whatsapp: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.78 1.47h.01c6.58 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.88-9.91 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.71.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z"/></svg>',
  mapPin: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  menu: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>'
};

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
    parts.push(`<p><a class="btn btn-outline btn-sm" href="${esc(biz.googleMapsShareUrl)}" target="_blank" rel="noopener noreferrer">Google Maps पर रास्ता देखें</a></p>`);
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
    }
  };

  if (biz.email) {
    org.email = biz.email;
  }

  if (hasPublicAddress) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: biz.streetAddress,
      addressLocality: biz.primaryCity,
      addressRegion: biz.state,
      addressCountry: biz.country
    };
    if (biz.postalCode) {
      org.address.postalCode = biz.postalCode;
    }
    if (biz.googleMapsShareUrl) {
      org.hasMap = biz.googleMapsShareUrl;
    }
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
  if (sameAs.length > 0) {
    org.sameAs = sameAs;
  }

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
        const item = {
          '@type': 'ListItem',
          position: i + 1,
          name: b.name
        };
        if (b.relPath !== undefined) {
          item.item = joinUrl(origin, basePath, b.relPath);
        }
        return item;
      })
    });
  }

  for (const s of extraSchemas) {
    graph.push(s);
  }

  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });

  const navItems = [
    { key: 'home', label: 'होम', rel: '' },
    { key: 'install', label: 'इंस्टॉलेशन', rel: 'cctv-installation-unnao/' },
    { key: 'repair', label: 'रिपेयर', rel: 'cctv-repair-unnao/' },
    { key: 'dvr', label: 'DVR / NVR', rel: 'dvr-nvr-service/' },
    { key: 'amc', label: 'AMC', rel: 'cctv-amc/' },
    { key: 'areas', label: 'सेवा क्षेत्र', rel: 'service-areas/' },
    { key: 'catalog', label: 'कैटलॉग', rel: 'cp-plus-cameras/' },
    { key: 'about', label: 'हमारे बारे में', rel: 'about/' },
    { key: 'contact', label: 'संपर्क', rel: 'contact/' }
  ];

  const topLocText =
    biz.isPublicStorefront === true && biz.streetAddress
      ? [biz.streetAddress, biz.primaryCity, biz.postalCode].filter(Boolean).join(', ')
      : biz.serviceAreaDisplay;

  const clientBizJson = JSON.stringify({
    businessName: biz.businessName,
    phoneDisplay: biz.phone.display,
    telHref: biz.phone.telHref,
    whatsappNumber: biz.whatsapp.number,
    basePath
  });

  const breadcrumbHtml =
    breadcrumbs.length > 0
      ? `<nav class="breadcrumbs" aria-label="Breadcrumb">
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

  return `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}" />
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
  <meta property="og:image:alt" content="विजय इलेक्ट्रॉनिक्स उन्नाव — CCTV कैमरा सेटअप और रिपेयर सेवा कार्ड" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(ogImageUrl)}" />
  <link rel="icon" href="${esc(joinPath(basePath, 'favicon.ico'))}" sizes="any" />
  <link rel="icon" type="image/svg+xml" href="${esc(joinPath(basePath, 'favicon.svg'))}" />
  <link rel="apple-touch-icon" href="${esc(joinPath(basePath, 'apple-touch-icon.png'))}" />
  <link rel="stylesheet" href="${esc(joinPath(basePath, 'css/main.css'))}" />
  ${extraHead}
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
  <a class="skip-link" href="#home">मुख्य सामग्री पर जाएँ</a>

  <div class="top-bar">
    <div class="container top-bar-inner">
      <div class="top-bar-group">
        <span>${ICONS.mapPin} ${esc(topLocText)}</span>
      </div>
      <div class="top-bar-group">
        <a href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल: ${esc(biz.phone.display)}</a>
        <a href="${esc(waHref(biz, biz.whatsapp.defaultMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} WhatsApp</a>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-link" href="${esc(joinPath(basePath, ''))}">
        <div class="brand-mark" aria-hidden="true">VE<span>UNNAO</span></div>
        <div class="brand-title">
          <span class="brand-name">${esc(biz.businessName)}</span>
          <span class="brand-sub">CCTV इंस्टॉलेशन, रिपेयर व DVR/NVR सेवा</span>
        </div>
      </a>

      <button type="button" id="menuToggle" class="menu-toggle" aria-expanded="false" aria-controls="mainNav">
        ${ICONS.menu} मेन्यू
      </button>

      <nav id="mainNav" class="main-nav" aria-label="Primary Navigation">
        <ul class="nav-list">
          ${navItems
            .map(
              (n) =>
                `<li><a href="${esc(joinPath(basePath, n.rel))}" ${
                  currentNav === n.key ? 'aria-current="page"' : ''
                }>${esc(n.label)}</a></li>`
            )
            .join('')}
        </ul>
      </nav>

      <div class="header-cta">
        <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} ${esc(biz.phone.display)}</a>
        <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.defaultMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} WhatsApp</a>
      </div>
    </div>
  </header>

  ${breadcrumbHtml}

  <main id="home" tabindex="-1">
    ${content}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h3>${esc(biz.businessName)}</h3>
          <p>उन्नाव में घर, दुकान, ऑफिस और स्कूल के लिए CCTV कैमरा इंस्टॉलेशन, पुराने कैमरे की रिपेयर, वायरिंग व DVR/NVR सेटअप सेवा।</p>
          ${renderLocationSummary(biz)}
          <p><strong>फ़ोन / WhatsApp:</strong> <a href="${esc(biz.phone.telHref)}">${esc(biz.phone.display)}</a></p>
        </div>

        <div>
          <h3>हमारी मुख्य सेवाएँ</h3>
          <ul>
            <li><a href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}">CCTV कैमरा इंस्टॉलेशन (उन्नाव)</a></li>
            <li><a href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">CCTV कैमरा रिपेयर व अपग्रेड</a></li>
            <li><a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}">DVR / NVR रिकॉर्डिंग व लाइव व्यू</a></li>
            <li><a href="${esc(joinPath(basePath, 'cctv-amc/'))}">CCTV वार्षिक मेंटेनेंस (AMC)</a></li>
            <li><a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">CP PLUS 113 मॉडल कैटलॉग</a></li>
            <li><a href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव जिला सेवा क्षेत्र</a></li>
          </ul>
        </div>

        <div>
          <h3>जरूरी पेज</h3>
          <ul>
            <li><a href="${esc(joinPath(basePath, ''))}">होम पेज</a></li>
            <li><a href="${esc(joinPath(basePath, 'service-areas/'))}">सेवा क्षेत्र व तहसील सूची</a></li>
            <li><a href="${esc(joinPath(basePath, 'about/'))}">हमारे बारे में</a></li>
            <li><a href="${esc(joinPath(basePath, 'contact/'))}">संपर्क व अनुमान फॉर्म</a></li>
            <li><a href="${esc(joinPath(basePath, 'privacy/'))}">प्राइवेसी नीति (Privacy Policy)</a></li>
          </ul>
        </div>

        <div>
          <h3>सीधा संपर्क</h3>
          <p>4-कैमरा सेटअप या रिपेयर अनुमान के लिए WhatsApp पर संदेश भेजें या सीधे कॉल करें:</p>
          <div style="display:grid; gap:8px;">
            <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल: ${esc(biz.phone.display)}</a>
            <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} 4-कैमरा अनुमान पूछें</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 ${esc(biz.businessName)} · ${esc(biz.serviceAreaDisplay)}</span>
        <span>नोट: CP PLUS उत्पाद ब्रांड नाम है; सभी मॉडल स्पेसिफ़िकेशन निर्माता डेटाशीट व साइट आवश्यकता अनुसार पुष्टि योग्य हैं।</span>
      </div>
    </div>
  </footer>

  <div class="mobile-bar" role="region" aria-label="त्वरित संपर्क">
    <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल करें</a>
    <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.defaultMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} WhatsApp</a>
  </div>

  <script>window.VE_BUSINESS = ${clientBizJson};</script>
  <script src="${esc(joinPath(basePath, 'js/site.js'))}" defer></script>
  ${extraScripts.map((s) => `<script src="${esc(joinPath(basePath, s))}" defer></script>`).join('\n  ')}
</body>
</html>`;
}
