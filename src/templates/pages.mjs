import { esc, waHref, joinPath, joinUrl, ICONS, renderLocationSummary } from './layout.mjs';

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

function renderProductPicture(basePath, p, eager = false) {
  const ff = p.formFactor || 'nvr';
  const catShort = CATEGORY_META[p.mainCategory]?.short || ff;
  const alt = `${p.model} (${p.name}) — ${catShort} उत्पाद चित्र`;
  return `<picture>
    <source type="image/avif" srcset="${esc(joinPath(basePath, `assets/images/products/${ff}.avif`))}" />
    <source type="image/webp" srcset="${esc(joinPath(basePath, `assets/images/products/${ff}.webp`))}" />
    <img src="${esc(joinPath(basePath, `assets/svg/${ff}.svg`))}" alt="${esc(alt)}" width="320" height="240" loading="${eager ? 'eager' : 'lazy'}" decoding="async" onerror="window.handleProductImgError && window.handleProductImgError(this, '${esc(ff)}')" />
  </picture>`;
}

export function renderHomePage({ biz, origin, basePath, products }) {
  const featuredModels = [
    'CP-UNR-4K2041-V4',
    'CP-UVR-0401F1V-I',
    'CP-UNC-TA21L3C-Q2',
    'CP-UNC-DA21L3C-Q2',
    'CP-Z45Q',
    'EZ-S35T'
  ];
  const featured = featuredModels.map((m) => products.find((p) => p.model === m)).filter(Boolean);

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

  const content = `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="hero-badge">${esc(biz.businessName)} • ${esc(biz.serviceAreaDisplay)}</span>
          <h1>उन्नाव में घर और दुकान के लिए CP PLUS कैमरा सेट</h1>
          <p class="hero-lead">
            उन्नाव में 2, 4 या 8 कैमरों का सेट चुनें — घर, दुकान, स्कूल या गोदाम के लिए। कैमरे, DVR या NVR, हार्ड डिस्क, वायरिंग और फिटिंग का अलग-अलग खर्च पूछें या पुराने CCTV कैमरे व DVR ठीक कराएँ।
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल करें: ${esc(biz.phone.display)}</a>
            <a class="btn btn-whatsapp" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} फिटिंग का खर्च पूछें</a>
            <a class="btn btn-secondary" href="${esc(waHref(biz, biz.whatsapp.cameraCountMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} मेरे यहाँ कितने कैमरे लगेंगे?</a>
          </div>
          <div class="hero-meta">
            <span>नया इंस्टॉलेशन व पुराने कैमरे की रिपेयर</span>
            <span>कैमरे, रिकॉर्डिंग, केबल व फिटिंग का अलग अनुमान</span>
            <span>113 CP PLUS मॉडल की सत्यापित जानकारी</span>
          </div>
        </div>
        <div class="hero-media">
          <picture>
            <source type="image/avif" srcset="${esc(joinPath(basePath, 'assets/images/hero-unnao-cctv.avif'))}" />
            <source type="image/webp" srcset="${esc(joinPath(basePath, 'assets/images/hero-unnao-cctv.webp'))}" />
            <img src="${esc(joinPath(basePath, 'assets/images/hero-unnao-cctv.webp'))}" alt="CCTV बुलेट और डोम कैमरा सेटअप, DVR/NVR रिकॉर्डर, हार्ड डिस्क और मोबाइल लाइव व्यू चित्र" width="960" height="640" loading="eager" fetchpriority="high" decoding="async" />
          </picture>
        </div>
      </div>
    </section>

    <section class="section section-alt" id="cost-guide">
      <div class="container">
        <div class="section-head">
          <h2>उन्नाव में चार कैमरे लगवाने का खर्च किन चीजों से तय होता है?</h2>
          <p>किसी भी 4-कैमरा सेटअप का कुल खर्च एक जैसी तय कीमत नहीं होता — यह इन 7 हिस्सों और आपकी जगह की दूरी पर निर्भर करता है। सही अनुमान के लिए हर हिस्सा अलग-अलग समझना जरूरी है:</p>
        </div>

        <div class="grid-2-desktop" style="align-items:center; margin-bottom:24px;">
          <div class="table-wrap">
            <table class="spec-table">
              <thead>
                <tr><th>खर्च तय करने वाला हिस्सा</th><th>क्या अंतर पड़ता है?</th></tr>
              </thead>
              <tbody>
                <tr><th>1. कैमरे (4 यूनिट)</th><td>Analog HD (2.4MP/5MP) या Network IP (2MP/4MP), इंडोर Dome या आउटडोर Bullet, सामान्य IR या Dual Light / Color Night Vision।</td></tr>
                <tr><th>2. DVR या NVR (4-Channel)</th><td>Analog सिस्टम में 4-Ch DVR लगता है; IP सिस्टम में 4-Ch NVR लगता है।</td></tr>
                <tr><th>3. हार्ड डिस्क (HDD)</th><td>500GB, 1TB या 2TB Surveillance Hard Disk — रिकॉर्डिंग कितने दिन सेव रहेगी, यह इसी से तय होता है।</td></tr>
                <tr><th>4. केबल की लंबाई</th><td>कमरों व मुख्य गेट से DVR/NVR तक 3+1 Coaxial या CAT6 केबल की कुल मीटर लंबाई व PVC कंड्यूट पाइप।</td></tr>
                <tr><th>5. Power Supply / PoE व बॉक्स</th><td>Analog में 4-Ch SMPS व BNC/DC पिन; IP में PoE Switch व RJ45 कनेक्टर और आउटडोर PVC जंक्शन बॉक्स।</td></tr>
                <tr><th>6. फिटिंग व वायरिंग</th><td>दीवार/छत ड्रिलिंग, पाइप क्लैम्पिंग, कैमरा एंगल सेटिंग और पावर रैक व्यवस्थित करना।</td></tr>
                <tr><th>7. मोबाइल लाइव व्यू सेटअप</th><td>Wi-Fi राउटर से LAN जोड़कर मोबाइल ऐप (जैसे gCMOB / iCMOB) पर लाइव व प्लेबैक चालू करना।</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <picture>
              <source type="image/avif" srcset="${esc(joinPath(basePath, 'assets/images/cctv-4cam-architecture.avif'))}" />
              <source type="image/webp" srcset="${esc(joinPath(basePath, 'assets/images/cctv-4cam-architecture.webp'))}" />
              <img src="${esc(joinPath(basePath, 'assets/images/cctv-4cam-architecture.webp'))}" alt="चार कैमरों वाले CCTV सिस्टम का चित्र: कैमरे, केबल कनेक्शन, SMPS या PoE पावर सप्लाई, DVR/NVR रिकॉर्डर और मोबाइल ऐप" width="960" height="540" loading="lazy" decoding="async" style="border-radius:12px; border:1px solid #cbd5e1;" />
            </picture>
          </div>
        </div>

        <div class="callout">
          <h3>अपने घर या दुकान के लिए हिस्सावार खर्च व सेटअप अनुमान मँगवाएँ</h3>
          <p>WhatsApp पर अपना इलाका और जगह (घर / दुकान / स्कूल) बताएं — हम कैमरे, रिकॉर्डिंग (DVR/NVR व HDD), केबल और फिटिंग का अलग-अलग अनुमान साझा करेंगे।</p>
          <p style="margin-top:10px; display:flex; flex-wrap:wrap; gap:10px;">
            <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} फिटिंग का खर्च पूछें</a>
            <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}">2, 4 व 8 कैमरे के उदाहरण देखें</a>
          </p>
        </div>
      </div>
    </section>

    <section class="section" id="camera-count-guide">
      <div class="container">
        <div class="section-head">
          <h2>मेरे यहाँ कितने कैमरे लगेंगे? (2, 4 या 8 कैमरों का चुनाव)</h2>
          <p>सही कैमरा संख्या जगह के एंट्री गेट, काउंटर, पार्किंग और ब्लाइंड कॉर्नर देखकर तय होती है:</p>
        </div>
        <div class="grid-3" style="margin-bottom:20px;">
          <article class="card">
            <h3>2 कैमरे का सेटअप</h3>
            <p>छोटी दुकान, एक एंट्री गेट और कैश काउंटर या घर के मुख्य द्वार व पोर्च के लिए व्यावहारिक।</p>
          </article>
          <article class="card">
            <h3>4 कैमरे का सेटअप</h3>
            <p>मध्यम घर, शोरूम या ऑफिस के लिए — 2 आउटडोर Bullet (गेट व सड़क/पार्किंग) और 2 इंडोर Dome कैमरे।</p>
          </article>
          <article class="card">
            <h3>8 कैमरे का सेटअप</h3>
            <p>दो-मंजिला मकान, स्कूल, हॉस्पिटल या बड़े गोदाम के लिए जहाँ कई कॉरिडोर, सीढ़ियाँ और स्टॉक क्षेत्र हों।</p>
          </article>
        </div>
        <div class="callout callout-info">
          <h3>कमरे, दूरी या बिना Wi-Fi वाली जगह के लिए सही मॉडल कैसे चुनें?</h3>
          <p>Wi-Fi कैमरे, बिना वाईफाई वाले 4G SIM कैमरे, Full Colour नाइट विज़न, आउटडोर Bullet, इंडोर Dome, Analog HD या IP सिस्टम की तुलना के लिए <a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">CP PLUS 113 मॉडल कैटलॉग</a> देखें या सलाह लें:</p>
          <p style="margin-top:10px; display:flex; flex-wrap:wrap; gap:10px;">
            <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.cameraCountMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} मेरे यहाँ कितने कैमरे लगेंगे?</a>
            <a class="btn btn-outline btn-sm" href="${esc(waHref(biz, biz.whatsapp.repairMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} पुराने कैमरे की रिपेयर पूछें</a>
          </p>
        </div>

        <div class="section-head" style="margin-top:34px;">
          <h2>आम सवालों के छोटे और सटीक जवाब</h2>
          <p>नया CCTV लगवाने या पुराना सिस्टम ठीक कराने से पहले सबसे ज्यादा पूछे जाने वाले व्यावहारिक सवाल:</p>
        </div>
        <div class="faq-list">
          <article class="faq-item">
            <h3>1. क्या पुराने कैमरे और पुरानी केबल दोबारा चल सकते हैं?</h3>
            <p>हाँ, अगर पुरानी Coaxial या CAT6 केबल कहीं से कटी नहीं है और तांबे (Copper) की गुणवत्ता सही है, तो केवल खराब एडॉप्टर, BNC/DC पिन, हार्ड डिस्क या खराब कैमरे बदलकर पुराना सिस्टम चल सकता है। नई तकनीक (AHD/TVI/CVI/IP) के हिसाब से DVR/NVR की संगतता साइट जांच के बाद तय होती है (<a href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">रिपेयर व रीवायरिंग विवरण</a>)।</p>
          </article>
          <article class="faq-item">
            <h3>2. क्या बिना इंटरनेट के भी CCTV रिकॉर्डिंग होती रहती है?</h3>
            <p>हाँ। DVR या NVR के अंदर लगी Hard Disk में रिकॉर्डिंग पूरी तरह लोकल (ऑफलाइन) होती है और इंटरनेट न होने पर भी चलती रहती है। इंटरनेट की जरूरत केवल तब पड़ती है जब आपको घर या दुकान से बाहर रहकर मोबाइल ऐप (gCMOB / iCMOB) पर लाइव या पुरानी रिकॉर्डिंग देखनी हो।</p>
          </article>
          <article class="faq-item">
            <h3>3. एक हार्ड डिस्क में कितने दिन की Storage (रिकॉर्डिंग) मिलती है?</h3>
            <p>रिकॉर्डिंग के दिन कोई एक तय संख्या नहीं होते — यह कैमरों की संख्या, रिज़ॉल्यूशन (2MP / 4MP / 5MP), वीडियो कम्प्रेशन (H.265 / H.264), हार्ड डिस्क क्षमता (जैसे 500GB, 1TB, 2TB) और Continuous बनाम Motion रिकॉर्डिंग सेटिंग पर निर्भर करता है। आपकी जरूरत देखकर सही HDD क्षमता सुझाई जाती है।</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2>हमारी CCTV और सुरक्षा सेवाएँ — उन्नाव</h2>
          <p>हर जरूरत के लिए अलग जानकारी पेज और सीधा मार्गदर्शन:</p>
        </div>
        <div class="grid-3">
          <article class="card">
            <h3>CCTV कैमरा इंस्टॉलेशन</h3>
            <p>घर, दुकान, ऑफिस और स्कूल के लिए साइट सर्वे, सही कैमरा एंगल और 2/4/8 कैमरे के प्लान।</p>
            <a class="card-footer-link" href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}">इंस्टॉलेशन विवरण देखें &rarr;</a>
          </article>
          <article class="card">
            <h3>CCTV कैमरा रिपेयर व अपग्रेड</h3>
            <p>No Video, रात में काली/धुंधली तस्वीर, कटी हुई केबल, दोबारा फिटिंग और पुराने सिस्टम का अपग्रेड।</p>
            <a class="card-footer-link" href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">रिपेयर गाइड देखें &rarr;</a>
          </article>
          <article class="card">
            <h3>DVR / NVR व मोबाइल लाइव व्यू</h3>
            <p>रिकॉर्डिंग न होना, हार्ड डिस्क जांच, तारीख-समय सेटिंग और फोन ऐप पर लाइव व्यू सेटअप।</p>
            <a class="card-footer-link" href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}">DVR/NVR सेवा देखें &rarr;</a>
          </article>
          <article class="card">
            <h3>वार्षिक मेंटेनेंस (AMC)</h3>
            <p>दुकान, स्कूल व संस्थानों के लिए नियमित जांच, क्लीनिंग, कनेक्टर सर्विस और स्पष्ट शर्तें।</p>
            <a class="card-footer-link" href="${esc(joinPath(basePath, 'cctv-amc/'))}">AMC स्कोप देखें &rarr;</a>
          </article>
          <article class="card">
            <h3>CP PLUS 113 मॉडल कैटलॉग</h3>
            <p>NVR, DVR, IP, Analog HD, Wi-Fi, 4G, PTZ, VDP, Attendance और PoE Switch मॉडल खोजें।</p>
            <a class="card-footer-link" href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">कैटलॉग खोलें &rarr;</a>
          </article>
          <article class="card">
            <h3>उन्नाव जिले में सेवा क्षेत्र</h3>
            <p>उन्नाव शहर सहित जिले के कस्बों, 6 तहसीलों और 16 ब्लॉकों में विज़िट उपलब्धता की स्पष्ट जानकारी।</p>
            <a class="card-footer-link" href="${esc(joinPath(basePath, 'service-areas/'))}">सेवा क्षेत्र देखें &rarr;</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2>प्रमुख CP PLUS मॉडल (सत्यापित डेटाशीट विवरण सहित)</h2>
          <p>पूरे 113 मॉडलों की सूची व फ़िल्टर के लिए <a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">CP PLUS कैटलॉग पेज</a> देखें। नीचे प्रमुख श्रेणियों के चुनिंदा मॉडल हैं:</p>
        </div>
        <div class="product-grid product-grid-3">
          ${featured
            .map(
              (p) => `<article class="product-card">
                <span class="product-badge">${esc(p.badge)}</span>
                <div class="product-thumb">${renderProductPicture(basePath, p, false)}</div>
                <h3 class="product-model">${esc(p.model)}</h3>
                <p class="product-name">${esc(p.name)}</p>
                <div class="product-actions">
                  <div class="product-action-row">
                    <a class="btn btn-secondary btn-sm" href="${esc(joinPath(basePath, `products/${p.slug}/`))}">विवरण देखें</a>
                    ${
                      p.datasheetUrl
                        ? `<a class="btn btn-outline btn-sm" href="${esc(p.datasheetUrl)}" target="_blank" rel="noopener noreferrer">Datasheet</a>`
                        : `<a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">कैटलॉग</a>`
                    }
                  </div>
                  <a class="btn btn-whatsapp btn-sm btn-block" href="${esc(
                    waHref(biz, `नमस्ते विजय इलेक्ट्रॉनिक्स, मुझे उन्नाव में ${p.model} (${p.name}) के बारे में जानकारी व अनुमान चाहिए।`)
                  )}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} WhatsApp पूछताछ</a>
                </div>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="card">
          <h2>${esc(biz.businessName)} — संपर्क और सेवा क्षेत्र</h2>
          ${renderLocationSummary(biz)}
          <p><strong>कॉल व WhatsApp नंबर:</strong> <a href="${esc(biz.phone.telHref)}">${esc(biz.phone.display)}</a></p>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:8px;">
            <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल करें: ${esc(biz.phone.display)}</a>
            <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.defaultMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} इंस्टॉलेशन WhatsApp</a>
            <a class="btn btn-secondary btn-sm" href="${esc(waHref(biz, biz.whatsapp.repairMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} रिपेयर WhatsApp</a>
            <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'service-areas/'))}">जिले के सेवा क्षेत्र देखें</a>
            <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'contact/'))}">अनुमान फॉर्म खोलें</a>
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
    extraSchemas: [serviceSchema],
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

  const content = `
    <section class="page-hero">
      <div class="container">
        <h1>उन्नाव में घर, दुकान और स्कूल के लिए CCTV कैमरा इंस्टॉलेशन</h1>
        <p>सही कैमरा तभी उपयोगी होता है जब उसकी जगह, लेंस, नाइट विज़न और केबल रूटिंग सही हो। हम लगाने से पहले साइट सर्वे और एंगल प्लान करते हैं।</p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} साइट सर्वे कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} फिटिंग का खर्च पूछें</a>
          <a class="btn btn-secondary btn-sm" href="${esc(waHref(biz, biz.whatsapp.cameraCountMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} मेरे यहाँ कितने कैमरे लगेंगे?</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid-3">
        <article class="card">
          <h2>घर (Home &amp; Villa)</h2>
          <ul>
            <li>मेन गेट व गली कवर करने के लिए आउटडोर Bullet (IP67 व नाइट विज़न)</li>
            <li>कार/बाइक पार्किंग और पोर्च के लिए उचित ऊँचाई (लगभग 9–11 फीट)</li>
            <li>बरामदे या लॉबी के लिए इंडोर Dome कैमरा</li>
            <li>TV पर सीधा HDMI डिस्प्ले और घर के Wi-Fi से मोबाइल लाइव व्यू</li>
          </ul>
        </article>
        <article class="card">
          <h2>दुकान व शोरूम</h2>
          <ul>
            <li>कैश काउंटर के ठीक ऊपर साफ चेहरा और लेनदेन दिखने वाला एंगल</li>
            <li>ग्राहक प्रवेश द्वार पर बैक-लाइट से बचने वाला WDR/DWDR कैमरा</li>
            <li>स्टॉक रैक व शटर के बाहर सुरक्षित कंड्यूट पाइप के साथ आउटडोर कैमरा</li>
            <li>आवाज़ रिकॉर्डिंग जरूरत होने पर Built-in Mic मॉडल का विकल्प</li>
          </ul>
        </article>
        <article class="card">
          <h2>स्कूल, कोचिंग, ऑफिस व गोदाम</h2>
          <ul>
            <li>मेन एंट्री गेट, कॉरिडोर, सीढ़ियाँ, स्टॉक क्षेत्र और रिसेप्शन कवरेज</li>
            <li>लंबे कैंपस, बड़े गोदाम (Warehouse) व ज्यादा दूरी के लिए CAT6 आधारित PoE IP कैमरा सिस्टम</li>
            <li>प्रिंसिपल/ऑफिस डेस्क पर सेंट्रल स्क्रीन और जरूरत के हिसाब से HDD बैकअप</li>
            <li>सुरक्षित रैक बॉक्स में NVR व UPS पावर सप्लाई कनेक्शन</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2>साइट सर्वे और कैमरा Placement के व्यावहारिक नियम</h2>
          <p>कैमरा लगवाते समय इन बातों का ध्यान रखने से रात में चमक (glare) और केबल खराबी से बचा जा सकता है:</p>
        </div>
        <div class="grid-2">
          <div class="card">
            <h3>कैमरा Placement में क्या रखें?</h3>
            <ul>
              <li>कैमरे का चेहरा सीधी सूरज की रोशनी या तेज स्ट्रीट लाइट के सामने न रखें।</li>
              <li>शीशे/कांच के पार बाहर देखने के लिए IR कैमरा न लगाएं (रात में IR रिफ्लेक्ट होकर स्क्रीन सफेद हो जाती है)।</li>
              <li>बाहरी तार और जॉइंट को मौसम से बचाने के लिए PVC जंक्शन बॉक्स में बंद करें।</li>
              <li>निजता का सम्मान: वॉशरूम, चेंजिंग रूम या किसी निजी स्थान की तरफ कैमरा न लगाएं।</li>
            </ul>
          </div>
          <div class="card">
            <h3>2 / 4 / 8 कैमरे के व्यावहारिक उदाहरण व लागत के हिस्से</h3>
            <ul>
              <li><strong>2-कैमरा सेटअप:</strong> छोटी दुकान या घर का मेन गेट + अंदरूनी हॉल/काउंटर (4-Ch DVR/NVR भविष्य में विस्तार के लिए)।</li>
              <li><strong>4-कैमरा सेटअप:</strong> सामान्य घर या शोरूम (2 आउटडोर Bullet + 2 इंडोर Dome, 4-Ch DVR/NVR, HDD, केबल व SMPS/PoE)।</li>
              <li><strong>8-कैमरा सेटअप:</strong> दो-मंजिला मकान, स्कूल या बड़ा गोदाम (8-Ch DVR/NVR + पर्याप्त HDD + PoE या SMPS पावर)।</li>
            </ul>
            <p style="margin-top:8px;">हर कोटेशन में <strong>कैमरा प्रकार, रिकॉर्डर (DVR/NVR), HDD, केबल की लंबाई (मीटर में), पावर सप्लाई/PoE, लेबर व फिटिंग और मोबाइल लाइव व्यू सेटअप</strong> का अलग-अलग विवरण दिया जाता है।</p>
          </div>
        </div>
        <div class="callout" style="margin-top:20px;">
          <h3>संबंधित सेवा और मॉडल सहायता</h3>
          <p>सिस्टम के मॉडल देखने के लिए <a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">CP PLUS कैटलॉग</a>, रिकॉर्डिंग/मोबाइल सेटअप के लिए <a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}">DVR/NVR पेज</a>, और आस-पास के इलाकों की जांच के लिए <a href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव सेवा क्षेत्र</a> देखें।</p>
        </div>
      </div>
    </section>
  `;

  return {
    title: 'CCTV Camera Installation in Unnao | Home, Shop & School | Vijay Electronics',
    description: 'उन्नाव में घर, दुकान और स्कूल के लिए CCTV कैमरा इंस्टॉलेशन, साइट सर्वे, कैमरा placement और 2/4/8 कैमरे के उदाहरण। कॉल करें +91 8090090051।',
    relPath: 'cctv-installation-unnao/',
    currentNav: 'install',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'CCTV इंस्टॉलेशन (उन्नाव)' }
    ],
    extraSchemas: [serviceSchema],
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

  const content = `
    <section class="page-hero">
      <div class="container">
        <h1>उन्नाव में CCTV कैमरा रिपेयर, वायरिंग सुधार व सिस्टम अपग्रेड</h1>
        <p>बिना जांच किए पूरा सिस्टम बदलने के बजाय हम पावर सप्लाई, BNC/RJ45 जॉइंट, केबल, कैमरा और DVR/NVR की चरणबद्ध जांच करते हैं।</p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} रिपेयर कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn btn-whatsapp btn-sm" href="${esc(
            waHref(biz, biz.whatsapp.repairMessage)
          )}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} रिपेयर के लिए WhatsApp करें</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2" style="align-items:center;">
        <div>
          <picture>
            <source type="image/avif" srcset="${esc(joinPath(basePath, 'assets/images/cctv-repair-diagnostics.avif'))}" />
            <source type="image/webp" srcset="${esc(joinPath(basePath, 'assets/images/cctv-repair-diagnostics.webp'))}" />
            <img src="${esc(joinPath(basePath, 'assets/images/cctv-repair-diagnostics.webp'))}" alt="CCTV कैमरा केबल, 12V पावर सप्लाई, BNC कनेक्टर और DVR/NVR जांच का चित्र" width="800" height="500" loading="lazy" decoding="async" style="border-radius:12px; border:1px solid #cbd5e1;" />
          </picture>
        </div>
        <div class="grid-2">
          <article class="card">
            <h3>No Video / काली स्क्रीन</h3>
            <p>12V DC एडॉप्टर या SMPS वोल्टेज ड्रॉप, ढीले या जंग लगे BNC/DC जॉइंट, कटी केबल और DVR पोर्ट की जांच।</p>
          </article>
          <article class="card">
            <h3>रात में खराब या धुंधली तस्वीर</h3>
            <p>IR LED बोर्ड फॉल्ट, लेंस पर धूल/नमी, कम एम्पियर पावर सप्लाई या रात में लाइनें आने की समस्या की जांच।</p>
          </article>
          <article class="card">
            <h3>पुरानी वायरिंग व दोबारा फिटिंग</h3>
            <p>पुताई, मरम्मत या दुकान/घर बदलने पर पुराने कैमरों को सुरक्षित खोलकर नई जगह साफ पाइपिंग के साथ लगाना।</p>
          </article>
          <article class="card">
            <h3>पुराने सिस्टम का अपग्रेड</h3>
            <p>सही केबल उपलब्ध होने पर पुराने लो-रिज़ॉल्यूशन कैमरों की जगह HD या हाइब्रिड DVR/NVR अपग्रेड विकल्प।</p>
          </article>
        </div>
      </div>
      <div class="container" style="margin-top:24px;">
        <div class="grid-3">
          <article class="card">
            <h3>1. कैमरा व DVR/NVR संगतता (Compatibility)</h3>
            <p>पुराना कैमरा Analog/CVBS है या AHD/TVI/CVI/IP — इसकी जाँच करके पता किया जाता है कि मौजूदा DVR/NVR या कैमरे बिना पूरा बदले चलेंगे या नहीं।</p>
          </article>
          <article class="card">
            <h3>2. केबल व पावर जाँच</h3>
            <p>Coaxial / CAT6 में कट, कार्बन, नमी से खराब BNC/DC जॉइंट और 12V SMPS वोल्टेज ड्रॉप की जाँच की जाती है।</p>
          </article>
          <article class="card">
            <h3>3. रिकॉर्डिंग व लाइव व्यू जाँच</h3>
            <p>हार्ड डिस्क हेल्थ, तारीख-समय और ऐप कनेक्टिविटी जाँची जाती है। देखें <a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}">DVR/NVR सेवा</a> और <a href="${esc(joinPath(basePath, 'service-areas/'))}">सेवा क्षेत्र</a>।</p>
          </article>
        </div>
      </div>
    </section>
  `;

  return {
    title: 'CCTV Camera Repair in Unnao | No Video, Wiring & Upgrade | Vijay Electronics',
    description: 'उन्नाव में बंद CCTV कैमरा, No Video, रात की धुंधली तस्वीर, पुरानी वायरिंग सुधार, दोबारा फिटिंग और अपग्रेड सर्विस। कॉल +91 8090090051।',
    relPath: 'cctv-repair-unnao/',
    currentNav: 'repair',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'CCTV रिपेयर (उन्नाव)' }
    ],
    extraSchemas: [serviceSchema],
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

  const content = `
    <section class="page-hero">
      <div class="container">
        <h1>DVR / NVR सर्विस, हार्ड डिस्क (HDD) रिकॉर्डिंग और मोबाइल लाइव व्यू सेटअप</h1>
        <p>अगर कैमरे दिख रहे हैं पर पुरानी रिकॉर्डिंग नहीं मिल रही, मशीन लगातार बीप कर रही है या मोबाइल ऐप पर Offline दिख रहा है — तो उसकी सही जांच कराएं।</p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn btn-whatsapp btn-sm" href="${esc(
            waHref(biz, 'नमस्ते विजय इलेक्ट्रॉनिक्स, मुझे उन्नाव में DVR/NVR रिकॉर्डिंग, HDD या मोबाइल लाइव व्यू सेटअप करवाना है।')
          )}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} WhatsApp सहायता लें</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid-3">
        <article class="card">
          <h2>रिकॉर्डिंग व HDD जांच</h2>
          <ul>
            <li>DVR/NVR में HDD Detect न होना या लगातार बीप आवाज़ आना</li>
            <li>गलत टाइम-डेट के कारण प्लेबैक न मिलना (Time Zone UTC+05:30 सुधार)</li>
            <li>सही Surveillance Hard Drive (जैसे 1TB/2TB) इंस्टॉल व फॉर्मेट करना</li>
            <li>Continuous व Motion रिकॉर्डिंग शेड्यूल सेट करना</li>
          </ul>
        </article>
        <article class="card">
          <h2>मोबाइल लाइव व्यू सेटअप</h2>
          <ul>
            <li>राउटर से DVR/NVR को LAN केबल से जोड़कर P2P स्टेटस Online करना</li>
            <li>Android व iPhone पर gCMOB / iCMOB / ezyKam+ ऐप पेयरिंग</li>
            <li>प्लेबैक देखने व बैकअप क्लिप सेव करने की जानकारी देना</li>
            <li>केवल मालिक के सामने और सुरक्षित पासवर्ड के साथ सेटअप</li>
          </ul>
        </article>
        <article class="card">
          <h2>सुरक्षा व पासवर्ड जानकारी</h2>
          <ul>
            <li>डिफ़ॉल्ट पासवर्ड बदलकर मजबूत पासवर्ड रखना</li>
            <li>डिवाइस मालिक के ईमेल/वेरिफिकेशन के माध्यम से आधिकारिक रीसेट प्रक्रिया</li>
            <li>किसी ग्राहक का QR कोड, पासवर्ड या लाइव फीड कभी साझा नहीं किया जाता</li>
          </ul>
        </article>
      </div>
      <div class="container" style="margin-top:20px;">
        <div class="callout callout-info">
          <h3>संबंधित पेज</h3>
          <p>यदि केबल या कैमरे में नो-वीडियो समस्या है तो <a href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">CCTV रिपेयर पेज</a>, नए मॉडल चुनने के लिए <a href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">CP PLUS कैटलॉग</a>, या विज़िट के लिए <a href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव सेवा क्षेत्र</a> देखें।</p>
        </div>
      </div>
    </section>
  `;

  return {
    title: 'DVR & NVR Service, HDD & Mobile Live View Setup in Unnao | Vijay Electronics',
    description: 'उन्नाव में DVR/NVR रिकॉर्डिंग समस्या, हार्ड डिस्क (HDD) इंस्टॉलेशन, टाइम सेटिंग और मोबाइल लाइव व्यू (gCMOB/iCMOB) सेटअप सेवा। कॉल +91 8090090051।',
    relPath: 'dvr-nvr-service/',
    currentNav: 'dvr',
    breadcrumbs: [
      { name: 'होम', relPath: '' },
      { name: 'DVR / NVR सर्विस' }
    ],
    extraSchemas: [serviceSchema],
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
    <section class="page-hero">
      <div class="container">
        <h1>उन्नाव में CCTV वार्षिक मेंटेनेंस (AMC) सेवा — स्पष्ट नियम व शर्तें</h1>
        <p>दुकान, स्कूल, हॉस्पिटल, ऑफिस और गोदाम में कैमरे हमेशा चालू और रिकॉर्डिंग में रहें, इसके लिए नियमित प्रिवेंटिव चेकिंग जरूरी है।</p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} AMC कोटेशन के लिए कॉल करें</a>
          <a class="btn btn-whatsapp btn-sm" href="${esc(
            waHref(biz, 'नमस्ते विजय इलेक्ट्रॉनिक्स, मुझे उन्नाव में अपने CCTV सिस्टम के लिए AMC (मेंटेनेंस) की जानकारी चाहिए।')
          )}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} WhatsApp पर पूछें</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <h2>AMC में क्या-क्या शामिल होता है (Scope)</h2>
          <ul>
            <li>तय अंतराल पर सभी कैमरों के लेंस की सफाई और एंगल जांच</li>
            <li>BNC, DC पिन व RJ45 कनेक्टर्स की जांच और ढीले जॉइंट ठीक करना</li>
            <li>DVR / NVR में रिकॉर्डिंग स्टेटस, हार्ड डिस्क हेल्थ व सही तारीख-समय की जांच</li>
            <li>SMPS / PoE पावर सप्लाई वोल्टेज की जांच</li>
            <li>जरूरत पड़ने पर मोबाइल लाइव व्यू ऐप री-कॉन्फ़िगरेशन</li>
          </ul>
        </article>
        <article class="card">
          <h2>क्या शामिल नहीं होता (Exclusions)</h2>
          <ul>
            <li>खराब हुए या जले हुए कैमरे, DVR/NVR, HDD या पावर एडॉप्टर की नई कीमत (जब तक अलग से कोट न हो)</li>
            <li>आसमानी बिजली, शॉर्ट सर्किट, आग, पानी भरने या तोड़फोड़ से हुआ भौतिक नुकसान</li>
            <li>बिल्डिंग में मरम्मत/निर्माण के कारण पूरी नई वायरिंग या केबल बदलना</li>
            <li>ऊँची दीवारों पर विशेष स्कैफ़ोल्डिंग/सीढ़ी या सिविल कार्य</li>
          </ul>
        </article>
      </div>
      <div class="container" style="margin-top:20px;">
        <div class="callout callout-info">
          <h3>नोट: कोटेशन साइट जांच व कैमरों की संख्या पर निर्भर</h3>
          <p>AMC शुल्क कैमरों की कुल संख्या (दुकान, स्कूल, ऑफिस या फैक्ट्री/वर्कशॉप), सिस्टम प्रकार (Analog/IP) और विज़िट आवृत्ति देखकर लिखित/WhatsApp अनुमान में तय किया जाता है। <a href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">CCTV रिपेयर</a>, <a href="${esc(joinPath(basePath, 'dvr-nvr-service/'))}">DVR/NVR सर्विस</a> और <a href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव सेवा क्षेत्र</a> भी देखें।</p>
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
        <section class="section" id="cat-${esc(catKey)}" style="padding:24px 0; border-bottom:1px solid #e2e8f0;">
          <h2>${esc(meta.name)} (${list.length} मॉडल)</h2>
          <p>${esc(meta.desc)}</p>
          <div class="product-grid product-grid-3">
            ${list
              .map(
                (p) => `
              <article class="product-card">
                <span class="product-badge">${esc(p.badge)}</span>
                <div class="product-thumb">${renderProductPicture(basePath, p, false)}</div>
                <h3 class="product-model">${esc(p.model)}</h3>
                <p class="product-name">${esc(p.name)}</p>
                <div class="product-actions">
                  <div class="product-action-row">
                    ${
                      p.hasStandalonePage
                        ? `<a class="btn btn-secondary btn-sm" href="${esc(joinPath(basePath, `products/${p.slug}/`))}">पूरा विवरण</a>`
                        : p.datasheetUrl
                          ? `<a class="btn btn-secondary btn-sm" href="${esc(p.datasheetUrl)}" target="_blank" rel="noopener noreferrer">Datasheet PDF</a>`
                          : `<a class="btn btn-secondary btn-sm" href="${esc(biz.phone.telHref)}">कॉल करें</a>`
                    }
                    ${
                      p.userManualUrl
                        ? `<a class="btn btn-outline btn-sm" href="${esc(p.userManualUrl)}" target="_blank" rel="noopener noreferrer">User Manual</a>`
                        : `<a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'contact/'))}">संपर्क</a>`
                    }
                  </div>
                  <a class="btn btn-whatsapp btn-sm btn-block" href="${esc(
                    waHref(biz, `नमस्ते विजय इलेक्ट्रॉनिक्स, मुझे उन्नाव में ${p.model} (${p.name}) के बारे में जानकारी व अनुमान चाहिए।`)
                  )}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} WhatsApp पूछताछ</a>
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
    <section class="page-hero">
      <div class="container">
        <h1>CP PLUS CCTV उत्पाद कैटलॉग (सभी 113 मॉडल व 9 श्रेणियाँ)</h1>
        <p>मॉडल नंबर खोजें — Analog HD, IP कैमरा, Wi-Fi, बिना वाईफाई वाले 4G SIM कैमरे, Full Colour व Night Vision मॉडल फ़िल्टर करें, अधिकतम 3 की तुलना करें, डेटाशीट PDF देखें और सही SKU के साथ WhatsApp पर अनुमान पूछें।</p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} फिटिंग का खर्च पूछें</a>
          <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}">2/4/8 कैमरे के सेट देखें</a>
        </div>
      </div>
    </section>

    <section class="section" id="catalogApp">
      <div class="container">
        <div id="interactiveCatalog" hidden>
          <div class="catalog-toolbar">
            <div class="search-row">
              <label class="sr-only" for="catalogSearch">मॉडल नंबर या नाम खोजें</label>
              <input id="catalogSearch" class="input" type="search" placeholder="मॉडल नंबर या नाम खोजें (जैसे CP-UNR, CP-UVR, CP-Z45Q, EZ-S35T)..." />
            </div>
            <div class="chip-row" id="catChips" aria-label="मुख्य श्रेणियाँ"></div>
            <div class="chip-row" id="subChips" aria-label="उप-श्रेणियाँ" hidden></div>
          </div>

          <div id="comparePanel" class="card" style="margin-bottom:20px;" hidden>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
              <h2 style="margin:0; font-size:18px;">मॉडल तुलना (Model Comparison)</h2>
              <button type="button" id="clearCompareBtn" class="btn btn-outline btn-sm">तुलना साफ़ करें</button>
            </div>
            <div id="compareBody"></div>
          </div>

          <div id="catalogStatus" class="catalog-status"></div>
          <div id="catalogGrid" class="product-grid"></div>
        </div>

        <div id="staticCatalogFallback">
          <div class="callout callout-info js-only-notice">
            <h3>सभी 9 श्रेणियों के 113 CP PLUS मॉडल</h3>
            <p>नीचे हर श्रेणी के सभी मॉडल सीधे पढ़े और डेटाशीट/WhatsApp लिंक से देखे जा सकते हैं।</p>
            <div class="chip-row" style="margin-top:10px;">
              ${Object.entries(CATEGORY_META)
                .map(([k, m]) => `<a class="chip" href="#cat-${esc(k)}">${esc(m.short)} (${(byCat[k] || []).length})</a>`)
                .join('')}
            </div>
          </div>
          ${staticHtml}
        </div>
      </div>
    </section>

    <div class="modal-overlay" id="productDetailModal" role="dialog" aria-modal="true" aria-labelledby="productModalTitle">
      <div class="modal-dialog">
        <div class="modal-head">
          <span id="productModalTitle" style="font-weight:700; font-size:15px;">Product Details</span>
          <button type="button" id="closeProductModal" class="modal-close">बंद करें [ESC]</button>
        </div>
        <div class="modal-body" id="productDetailBody"></div>
      </div>
    </div>
  `;

  return {
    title: 'CP PLUS CCTV Cameras, NVR & DVR Catalogue (113 Models) | Vijay Electronics Unnao',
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
    image: joinUrl(origin, basePath, `assets/images/products/${product.formFactor}.webp`)
  };

  const specRows = Object.entries(product.fullSpecs || {})
    .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)
    .join('');

  const content = `
    <section class="page-hero">
      <div class="container">
        <h1>${esc(product.model)} — ${esc(product.name)}</h1>
        <p>${esc(catMeta.name)} | सीरीज: ${esc(product.subCategory)} | निर्माता डेटाशीट आधारित सत्यापित विवरण</p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, waMsg))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} WhatsApp पर अनुमान पूछें (${esc(product.model)})</a>
          <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल: ${esc(biz.phone.display)}</a>
          <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">सभी 113 मॉडल देखें</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2" style="align-items:start;">
          <div class="card" style="align-items:center; text-align:center;">
            <div class="product-thumb product-thumb-plain" style="width:100%; max-width:340px;">
              ${renderProductPicture(basePath, product, true)}
            </div>
            <p style="font-size:13px;">नोट: यह श्रेणी-आधारित प्रतीकात्मक चित्र है। वास्तविक केबलिंग व मॉडल मिलान के लिए आधिकारिक डेटाशीट PDF देखें।</p>
          </div>

          <div class="card">
            <h2>मुख्य सत्यापित विशेषताएँ</h2>
            <ul>
              ${(product.specs || []).map((s) => `<li>${esc(s)}</li>`).join('')}
            </ul>
            ${
              product.unnaoUseCase
                ? `<div class="callout callout-info"><h3>उन्नाव में उपयोग के लिए उपयुक्तता</h3><p>${esc(product.unnaoUseCase)}</p></div>`
                : ''
            }
            <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:8px;">
              ${
                product.datasheetUrl
                  ? `<a class="btn btn-secondary btn-sm" href="${esc(product.datasheetUrl)}" target="_blank" rel="noopener noreferrer">Official Datasheet PDF</a>`
                  : ''
              }
              ${
                product.userManualUrl
                  ? `<a class="btn btn-outline btn-sm" href="${esc(product.userManualUrl)}" target="_blank" rel="noopener noreferrer">${esc(product.userManualLabel || 'User Manual PDF')}</a>`
                  : ''
              }
            </div>
          </div>
        </div>

        <div style="margin-top:28px;">
          <h2>तकनीकी स्पेसिफ़िकेशन (${esc(product.model)})</h2>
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
    title: `${product.model} — ${product.name} | Vijay Electronics Unnao`,
    description: `${product.model} (${product.name}) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।`,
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

export function renderAboutPage({ biz, basePath }) {
  const content = `
    <section class="page-hero">
      <div class="container">
        <h1>विजय इलेक्ट्रॉनिक्स (Vijay Electronics) — उन्नाव के बारे में</h1>
        <p>हम उन्नाव शहर, उत्तर प्रदेश में घर, दुकान, ऑफिस और स्कूल के लिए CCTV कैमरा इंस्टॉलेशन, रिपेयर, वायरिंग और DVR/NVR सर्विस प्रदान करते हैं।</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <h2>हमारा काम करने का तरीका</h2>
          <ul>
            <li><strong>साइट जांच पहले:</strong> बिना जगह देखे गलत या बढ़ा-चढ़ाकर सलाह नहीं दी जाती।</li>
            <li><strong>हिस्सावार पारदर्शिता:</strong> कैमरे, DVR/NVR, HDD, केबल की लंबाई और फिटिंग का अलग-अलग विवरण।</li>
            <li><strong>पुराने सिस्टम की सही परख:</strong> यदि पुरानी केबल व कुछ कैमरे ठीक हैं, तो पहले उन्हें चलाने या आंशिक अपग्रेड का विकल्प बताया जाता है।</li>
            <li><strong>निजता व सुरक्षा:</strong> किसी भी ग्राहक की निजी CCTV फुटेज, लॉगिन या पासवर्ड कभी सार्वजनिक नहीं किए जाते।</li>
          </ul>
        </article>
        <article class="card">
          <h2>सत्यापित संपर्क व पहचान नीति</h2>
          ${renderLocationSummary(biz)}
          <p><strong>कॉल / WhatsApp:</strong> <a href="${esc(biz.phone.telHref)}">${esc(biz.phone.display)}</a></p>
          <p>हम अपनी वेबसाइट पर केवल वही विवरण दिखाते हैं जो सत्यापित हैं। कोई नकली ग्राहक रिव्यू, मनगढ़ंत छूट या बिना प्रमाण के दावे प्रकाशित नहीं किए जाते। वास्तविक कार्य की तस्वीरें व केस केवल ग्राहक की अनुमति मिलने पर जोड़े जाते हैं।</p>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल करें</a>
            <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'contact/'))}">संपर्क पेज</a>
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
    <section class="page-hero">
      <div class="container">
        <h1>संपर्क करें — विजय इलेक्ट्रॉनिक्स, उन्नाव</h1>
        <p>नए CCTV इंस्टॉलेशन, पुराने कैमरे की रिपेयर, DVR/NVR रिकॉर्डिंग या AMC अनुमान के लिए सीधे कॉल करें या WhatsApp संदेश तैयार करें।</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <h2>सीधा संपर्क विवरण</h2>
          ${renderLocationSummary(biz)}
          <p><strong>फ़ोन / WhatsApp:</strong> <a href="${esc(biz.phone.telHref)}">${esc(biz.phone.display)}</a></p>
          <p>उन्नाव जिले के अन्य कस्बों या गाँवों में विज़िट की उपलब्धता और यात्रा खर्च पूछने के लिए <a href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव सेवा क्षेत्र पेज</a> देखें।</p>
          <div class="btn-grid-2" style="margin-top:8px;">
            <a class="btn btn-primary" href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल: ${esc(biz.phone.display)}</a>
            <a class="btn btn-whatsapp" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} फिटिंग का खर्च पूछें</a>
            <a class="btn btn-secondary btn-sm" href="${esc(waHref(biz, biz.whatsapp.repairMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} रिपेयर संदेश</a>
            <a class="btn btn-outline btn-sm" href="${esc(waHref(biz, biz.whatsapp.areaCheckMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} गाँव / कस्बा उपलब्धता पूछें</a>
          </div>
        </article>

        <article class="card">
          <h2>WhatsApp पर अनुमान संदेश तैयार करें</h2>
          <p>यहाँ विवरण चुनने पर आपके डिवाइस में WhatsApp ऐप खुलेगा — कोई डेटा हमारे सर्वर पर सेव नहीं होता।</p>
          <form id="whatsappQuoteForm" class="form-grid">
            <div class="form-field">
              <label for="qProperty">स्थान का प्रकार</label>
              <select id="qProperty">
                <option value="घर">घर (Home)</option>
                <option value="दुकान / शोरूम">दुकान / शोरूम</option>
                <option value="स्कूल / कोचिंग">स्कूल / कोचिंग</option>
                <option value="ऑफिस / गोदाम">ऑफिस / गोदाम</option>
              </select>
            </div>
            <div class="form-field">
              <label for="qCameras">कैमरों की संख्या</label>
              <select id="qCameras">
                <option value="2 कैमरे">2 कैमरे</option>
                <option value="4 कैमरे" selected>4 कैमरे</option>
                <option value="8 कैमरे">8 कैमरे</option>
                <option value="पुराने कैमरे / अन्य संख्या">पुराने कैमरे / अन्य संख्या</option>
              </select>
            </div>
            <div class="form-field">
              <label for="qService">आवश्यक सेवा</label>
              <select id="qService">
                <option value="नया CCTV इंस्टॉलेशन">नया CCTV इंस्टॉलेशन</option>
                <option value="CCTV कैमरा / वायरिंग रिपेयर">CCTV कैमरा / वायरिंग रिपेयर</option>
                <option value="DVR / NVR / HDD / मोबाइल लाइव व्यू सेटअप">DVR / NVR / मोबाइल लाइव व्यू</option>
                <option value="CCTV वार्षिक मेंटेनेंस (AMC)">वार्षिक मेंटेनेंस (AMC)</option>
              </select>
            </div>
            <div class="form-field">
              <label for="qLocality">इलाका / मोहल्ला (उन्नाव)</label>
              <input id="qLocality" type="text" placeholder="जैसे: सिविल लाइंस, पुरानी बाजार, शुक्लागंज रोड..." />
            </div>
            <div class="form-field">
              <label for="qNotes">अतिरिक्त जानकारी (वैकल्पिक)</label>
              <textarea id="qNotes" rows="3" placeholder="जैसे: गेट से कमरे की दूरी, या कैमरे में आ रही समस्या..."></textarea>
            </div>
            <button type="submit" class="btn btn-whatsapp">${ICONS.whatsapp} WhatsApp पर संदेश भेजें</button>
            <a id="quoteGeneratedLink" class="btn btn-outline btn-sm" href="${esc(waHref(biz, biz.whatsapp.fourCamQuoteMessage))}" target="_blank" rel="noopener noreferrer" hidden>WhatsApp लिंक खोलें</a>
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
    <section class="page-hero">
      <div class="container">
        <h1>प्राइवेसी नीति (Privacy Policy)</h1>
        <p>यह पेज बताता है कि ${esc(biz.businessName)} की वेबसाइट विज़िट के दौरान कोई व्यक्तिगत डेटा कैसे संभाला जाता है।</p>
      </div>
    </section>

    <section class="section">
      <div class="container faq-list">
        <article class="card">
          <h2>1. वेबसाइट द्वारा डेटा संग्रह (Data Collection)</h2>
          <p>यह एक स्टैटिक जानकारी वेबसाइट है। हम वेबसाइट पर कोई यूज़र अकाउंट, लॉगिन, डेटाबेस स्टोरेज या थर्ड-पार्टी विज्ञापन ट्रैकिंग कुकी नहीं चलाते। संपर्क पेज का WhatsApp संदेश फॉर्म केवल आपके ब्राउज़र में टेक्स्ट तैयार करता है।</p>
        </article>
        <article class="card">
          <h2>2. बाहरी लिंक (WhatsApp, फ़ोन कॉल और PDF डेटाशीट)</h2>
          <p>जब आप फ़ोन कॉल (<code>tel:</code>), WhatsApp (<code>wa.me</code>) या निर्माता CP PLUS की PDF डेटाशीट/मैनुअल (<code>cpplusworld.com</code>) लिंक पर क्लिक करते हैं, तो आप संबंधित बाहरी सेवा पर जाते हैं। वहाँ उन सेवाओं की अपनी प्राइवेसी नीतियाँ लागू होती हैं।</p>
        </article>
        <article class="card">
          <h2>3. ग्राहक की CCTV निजता</h2>
          <p>सेवा के दौरान उपयोग किए जाने वाले ग्राहक के DVR/NVR पासवर्ड, मोबाइल ऐप QR कोड या परिसर की फुटेज न तो इस वेबसाइट पर रखी जाती है और न ही बिना स्पष्ट अनुमति के कहीं साझा की जाती है।</p>
        </article>
        <article class="card">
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
    <section class="page-hero">
      <div class="container">
        <h1>उन्नाव जिले में CCTV फिटिंग और सर्विस के क्षेत्र</h1>
        <p>यह पेज केवल उन्नाव जिले की स्पष्ट और वास्तविक जानकारी दिखाता है। बिना पुष्टि के किसी कस्बे में ब्रांच/दुकान का दावा नहीं किया जाता।</p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.areaCheckMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} अपने गाँव या कस्बे का नाम WhatsApp पर भेजें</a>
          <a class="btn btn-primary btn-sm" href="${esc(biz.phone.telHref)}">${ICONS.phone} कॉल: ${esc(biz.phone.display)}</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <h2>1. मुख्य प्रमाणित सेवा क्षेत्र</h2>
          <p><strong>${esc(dc.confirmedPrimary)}, उत्तर प्रदेश</strong> — विजय इलेक्ट्रॉनिक्स की प्राथमिक सेवा ${esc(biz.serviceAreaDisplay)} केंद्रित है। सार्वजनिक दुकान के पूरे पते के मालिक-सत्यापन तक केवल यही प्रमाणित सेवा क्षेत्र स्कीमा व संपर्क में दिखाया जाता है।</p>
          <p>इस सूची में केवल उन्नाव जिले की प्रशासनिक इकाइयों की संदर्भ जानकारी दी गई है।</p>
        </article>

        <article class="card">
          <h2>2. पहले से उल्लिखित कस्बे (पुष्टि प्रतीक्षित)</h2>
          <p>उन्नाव जिले में पूर्व उल्लेख के अनुसार नीचे दिए गए क्षेत्र संदर्भ में आते हैं — इनमें उन्नाव शहर के बाहर विज़िट की उपलब्धता और यात्रा/लेबर खर्च कार्य व दूरी के अनुसार WhatsApp या कॉल पर पहले कन्फर्म किया जाता है:</p>
          <ul>
            ${dc.previouslyMentionedAreas
              .map((area) => {
                const tag = area === dc.confirmedPrimary ? 'प्रमाणित प्राथमिक क्षेत्र' : 'विज़िट उपलब्धता व खर्च पुष्टि पर निर्भर';
                return `<li><strong>${esc(area)}</strong> — ${esc(tag)}</li>`;
              })
              .join('')}
          </ul>
        </article>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2>उन्नाव जिले की तहसील और ब्लॉक संदर्भ सूची</h2>
          <p>नीचे जिले के 6 प्रशासनिक तहसील और 16 ब्लॉक सूचीबद्ध हैं, ताकि ग्राहक अपने सही कस्बे/ब्लॉक का नाम भेजकर जांच कर सकें:</p>
        </div>

        <div class="grid-tehsil-block" style="margin-bottom:20px;">
          <article class="card">
            <h3>जिले की 6 तहसीलें</h3>
            <ul>
              ${dc.tehsils.map((t) => `<li>${esc(t)}</li>`).join('')}
            </ul>
          </article>
          <article class="card">
            <h3>जिले के 16 ब्लॉक (Checklist)</h3>
            <ul class="block-checklist">
              ${dc.blocks.map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>
          </article>
        </div>

        <div class="callout">
          <h3>महत्वपूर्ण स्पष्टीकरण — अपने गाँव या कस्बे का नाम WhatsApp पर भेजकर विजिट की उपलब्धता और खर्च पूछें</h3>
          <p>सरकारी प्रशासनिक सूची (तहसील या ब्लॉक का नाम) अपने आप सेवा उपलब्धता साबित नहीं करती, और जहाँ दुकान नहीं है वहाँ हम कोई नकली ब्रांच नहीं दिखाते।</p>
          <p>यदि आप इनमें से किसी कस्बे या गाँव में हैं, तो पहले WhatsApp पर अपने गाँव/कस्बे का नाम व कैमरों की जरूरत भेजकर विज़िट उपलब्धता और अलग-अलग खर्च पूछ लें।</p>
          <p style="margin-top:10px; display:flex; flex-wrap:wrap; gap:10px;">
            <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.areaCheckMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} अपने गाँव या कस्बे की उपलब्धता पूछें</a>
            <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}">CCTV इंस्टॉलेशन गाइड</a>
            <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">CCTV रिपेयर गाइड</a>
          </p>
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

export function render404Page({ biz, basePath }) {
  const content = `
    <section class="section">
      <div class="container">
        <div class="card" style="max-width:680px; margin:20px auto; text-align:center;">
          <h1>404 — यह पेज उपलब्ध नहीं है</h1>
          <p>संभव है कि आपने गलत लिंक खोला हो या पुराना पता बदल गया हो। कृपया नीचे दिए गए मुख्य पेजों में से चुनें:</p>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin:12px 0;">
            <a class="btn btn-primary btn-sm" href="${esc(joinPath(basePath, ''))}">होम पेज पर जाएँ</a>
            <a class="btn btn-secondary btn-sm" href="${esc(joinPath(basePath, 'cp-plus-cameras/'))}">CP PLUS कैटलॉग (113 मॉडल)</a>
            <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'cctv-installation-unnao/'))}">CCTV इंस्टॉलेशन</a>
            <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'cctv-repair-unnao/'))}">CCTV रिपेयर</a>
            <a class="btn btn-outline btn-sm" href="${esc(joinPath(basePath, 'service-areas/'))}">उन्नाव सेवा क्षेत्र</a>
            <a class="btn btn-whatsapp btn-sm" href="${esc(waHref(biz, biz.whatsapp.defaultMessage))}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp} WhatsApp</a>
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
