# OWNER-CHECKLIST.md — विजय इलेक्ट्रॉनिक्स (उन्नाव) सत्यापन सूची

इस वेबसाइट के सभी संपर्क, पता, मैप, कार्य समय, स्कीमा (JSON-LD) और सेवा दावे एक ही फ़ाइल [`data/business.json`](data/business.json) से बनते हैं। जो विवरण मालिक या सत्यापित Google Business Profile (GBP) से प्रमाणित नहीं थे, उन्हें जानबूझकर `null` / `false` रखा गया है। तब तक वेबसाइट केवल **"सेवा क्षेत्र: उन्नाव शहर, उत्तर प्रदेश"** और फ़ोन **`+91 8090090051`** दिखाती है।

कृपया नीचे दिए गए सभी बिंदुओं की पुष्टि एक साथ दें (या सीधे `data/business.json` अपडेट करें):

---

## 1. Google Business Profile (GBP) व दुकान पहचान

- [ ] **दुकान का प्रकार (`isPublicStorefront`)**: क्या ग्राहक सीधे दुकान पर आ सकते हैं (`true`) या केवल घर/साइट विज़िट सेवा है (`false`)?
  - *ध्यान दें:* सार्वजनिक दुकान की पुष्टि (`true`) होने पर ही वेबसाइट व `ElectronicsStore / LocalBusiness` स्कीमा में सड़क का पता दिखाया जाएगा।
- [ ] **उन्नाव जिले के बाहर/कस्बों में सेवा उपलब्धता (`districtCoverage`)**:
  - अभी केवल **उन्नाव शहर, उत्तर प्रदेश** प्रमाणित है (`previouslyMentionedVerified: false`)।
  - कृपया कन्फर्म करें कि **शुक्लागंज, सफीपुर, बांगरमऊ, नवाबगंज, पुरवा, हसनगंज और बीघापुर** सहित किन तहसीलों/ब्लॉकों में आप विज़िट करते हैं, क्या न्यूनतम विज़िट/यात्रा शुल्क अलग है, और क्या इनमें से किसी इलाके का वास्तविक काम व फोटो उपलब्ध है?
- [ ] **पूरा सड़क पता (`streetAddress`)**: पुराने नोट्स में संभावित पता **`9 Purani Bazar`** मिला है, जबकि पुराने सार्वजनिक पेज पर केवल **`Unnao`** लिखा था। आपके सत्यापित GBP के अनुसार सटीक दुकान नंबर व मोहल्ला क्या है?
- [ ] **पिन कोड (`postalCode`)**: पुरानी साइट पर **`209801`** लिखा है — क्या यह आपका सही पिन कोड है?
- [ ] **Google Maps शेयर URL व लोकेशन (`googleMapsShareUrl`, `geo.latitude`, `geo.longitude`)**: कृपया अपने सत्यापित Google Business Profile से आधिकारिक `https://maps.app.goo.gl/...` शेयर लिंक दें।
- [ ] **कार्यदिवस व सटीक समय (`workingDays`, `openingHours`)**: पुरानी फ़ाइलों में तीन अलग-अलग समय मिले थे:
  - पुरानी GitHub साइट JSON-LD: `Monday–Saturday, 09:00 – 20:00`
  - पुराने `WEB 5/index.html` में: `9:30 AM - 8:30 PM` और साथ में `24x7`
  - अभी सभी अनसत्यापित दावे हटा दिए गए हैं। कृपया अपने GBP से मेल खाने वाले सही कार्यदिवस व समय दें।
- [ ] **ईमेल पता (`email`)**: पुरानी साइट में **`vijayelectronic689@gmail.com`** था। क्या इसे सार्वजनिक रूप से दिखाना है?
- [ ] **सोशल मीडिया लिंक (`socialLinks`)**: क्या आपके Facebook, Instagram या YouTube के आधिकारिक चैनल URL हैं? (बिना URL के कोई `#` नकली लिंक नहीं लगाया गया है।)

---

## 2. दावे, प्रमाणपत्र और कीमतें (बिना प्रमाण नहीं दिखाए गए)

- [ ] **Authorised CP PLUS Partner / Official Service Centre**: क्या आपके पास CP PLUS / Aditya Infotech का वैध डीलर या सर्विस सेंटर प्रमाणपत्र है? (`data/business.json` में `claims.authorisedPartner` और `claims.officialServiceCentre` अभी `false` हैं।)
- [ ] **वारंटी व फ्री ऑन-साइट सर्विस**: पुरानी साइट पर "2 Years Brand Warranty" व "1 Year on-site free service" लिखा था। क्या आप इसकी लिखित शर्तें दिखाना चाहते हैं? (`warrantyYears`, `freeOnsiteServiceYears` अभी `null` हैं।)
- [ ] **STQC / कीमतें / डिस्काउंट / स्टॉक**: `products_data.js` में जनरेट की गई नकली कीमतें (जैसे `₹4,200` / `₹6,500`) व बिना प्रमाण के दावे हटा दिए गए हैं। यदि किसी मॉडल की वास्तविक कीमत या ऑफर दिखाना हो तो लिखित मूल्य सूची दें।

---

## 3. वास्तविक कार्य की तस्वीरें और पुरानी साइट का समेकन (Consolidation)

- [ ] **अनुमति वाली असली तस्वीरें (Real Work Photos)**: क्या आपके पास उन्नाव में किए गए असली इंस्टॉलेशन (कैमरा, रैक, केबल पाइपिंग) की साफ़ तस्वीरें हैं, जिनमें किसी ग्राहक का चेहरा, निजी परिसर की गोपनीय जानकारी या DVR/NVR का पासवर्ड/QR कोड न दिखता हो?
- [ ] **प्रोडक्शन डोमेन (`SITE_URL`)**: आप इस नई वेबसाइट को किस अंतिम HTTPS URL (या subpath) पर लाइव करेंगे? (जैसे `https://vijayelectronicsunnao.com` या कोई सबपाथ)
- [ ] **पुरानी GitHub साइट का समेकन**: क्या `https://vijayelectronic.github.io/Best-CCTV-Camera-Installation-Repair-in-Unnao/` आपके स्वामित्व में है? यदि हाँ, तो नई साइट लाइव होने के बाद पुरानी साइट के URLs को नए पेजों पर redirect/consolidate करने की प्रक्रिया लागू करें (योजना [`AUDIT.md`](AUDIT.md) में दी गई है)।

---

## 4. पुष्टि मिलने के बाद 1-स्टेप अपडेट व री-बिल्ड

पुष्टि मिलने पर केवल [`data/business.json`](data/business.json) में `null` मान भरें (और `isPublicStorefront` को `true` या `false` सेट करें), फिर नीचे दिए कमांड चलाएँ:

```powershell
$env:SITE_URL = "https://your-confirmed-domain.com"
npm run build:prod
npm test
```

इससे Contact पेज, Footer, Top Bar, Google Maps Directions, Email, Opening Hours, JSON-LD स्कीमा, Canonical URLs, Open Graph व `sitemap.xml` एक साथ अपडेट हो जाएँगे।
