# Vijay Electronics (Unnao) — CCTV वेबसाइट प्रोजेक्ट गाइड

यह रिपॉज़िटरी **Vijay Electronics (उन्नाव, उत्तर प्रदेश)** के लिए एक स्टैटिक, तेज़, SEO/AEO/GEO-तैयार वेबसाइट बिल्ड करती है। इसमें 10 मुख्य स्टैटिक पेज (नया `/service-areas/` जिला क्षेत्र पेज सहित), 18 डेटाशीट-सत्यापित CP PLUS उत्पाद पेज, सभी 113 CP PLUS मॉडलों की खोज योग्य सूची और `404.html` शामिल हैं। प्रोजेक्ट रूट में (पब्लिक `dist/` के बाहर) [`keyword-map.csv`](keyword-map.csv) रखा गया है।

---

## 1. फ़ोल्डर संरचना

- `data/business.json` — व्यवसाय पहचान, फ़ोन (`+91 8090090051`), सेवा क्षेत्र, और सत्यापन योग्य पता/समय/ईमेल का एकल स्रोत (Single Source of Truth)
- `data/site.json` — `SITE_URL` और `GPTBot` नीति की डिफ़ॉल्ट सेटिंग
- `data/products.json` — सभी 113 CP PLUS मॉडल, 9 श्रेणियाँ, फॉर्म-फ़ैक्टर मैपिंग, डेटाशीट/मैनुअल सत्यापन और 18 प्रमुख मॉडलों के PDF-सत्यापित स्पेसिफ़िकेशन
- `src/templates/layout.mjs` — साझा HTML लेआउट, नेविगेशन, ब्रेडक्रम्ब्स, Open Graph, Twitter Card और JSON-LD स्कीमा जनरेटर
- `src/templates/pages.mjs` — सभी स्टैटिक पेजों व 18 उत्पाद पेजों के टेम्पलेट
- `src/css/main.css` — हल्की, रेस्पॉन्सिव CSS (बिना बाहरी CDN फ़ॉन्ट/आइकन निर्भरता)
- `src/js/site.js` — मोबाइल मेन्यू और `/contact/` WhatsApp अनुमान संदेश बिल्डर
- `src/js/catalog.js` — `/cp-plus-cameras/` के लिए सर्च, फ़िल्टर, तुलना, मोडल और Back बटन सपोर्ट
- `assets/` — स्थानीय WebP, AVIF, PNG (1200×630 OG शेयर इमेज), `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` और 13 श्रेणी-विशिष्ट न्यूट्रल SVG फ़ॉलबैक
- `scripts/build.mjs` — `dist/` जनरेट करने वाला मुख्य बिल्ड स्क्रिप्ट
- `scripts/preview.mjs` — `dist/` को लोकल सर्व करने वाला सर्वर
- `scripts/test.mjs` व `scripts/browser_check.py` — संपूर्ण HTML, SEO, WhatsApp, लिंक, 404 और Playwright क्रॉस-ब्राउज़र जाँच

---

## 2. लोकल बिल्ड, प्रीव्यू और टेस्ट कमांड

```powershell
# 1. निर्भरताएँ इंस्टॉल करें
npm ci

# 2. लोकल प्रीव्यू बिल्ड बनाएँ (http://127.0.0.1:4173/ के लिए)
npm run build

# 3. सभी स्वचालित जाँच (HTML, Schema, Sitemap, WhatsApp, Playwright 360/390/768/1366px) चलाएँ
npm test

# 4. ब्राउज़र में लोकल प्रीव्यू देखने के लिए सर्वर चलाएँ
npm run preview
```

---

## 3. Production URL (`SITE_URL`) के साथ Rebuild करने का तरीका

सक्रिय प्रोडक्शन URL (`data/site.json` में सेट):
`https://vijayelectronic.github.io/-Home-Shop-CCTV-Systems-in-Unnao-Vijay-Electronics-unnao/`

यदि भविष्य में आपका कस्टम डोमेन तय हो जाए या `data/business.json` अपडेट हो, तब `--production` मोड में बिल्ड बनाएँ। यदि `SITE_URL` खाली है, `http://` है या `localhost` / `example.com` जैसा प्लेसहोल्डर है, तो `build:prod` सुरक्षा के लिए बिल्ड रोक देगा।

### रूट डोमेन के लिए (उदाहरण):
```powershell
$env:SITE_URL = "https://vijayelectronicsunnao.example"
npm run build:prod
```

### सबपाथ होस्टिंग के लिए (उदाहरण):
```powershell
$env:SITE_URL = "https://your-host.example/unnao-cctv"
npm run build:prod
```

### एक लाइन में Linux/macOS या Git Bash पर:
```bash
SITE_URL="https://your-confirmed-domain.com" npm run build:prod
```

---

## 4. होस्टिंग विकल्प और GitHub Pages संबंधी महत्वपूर्ण सावधानी

1. **वाणिज्यिक व्यवसाय (Commercial Business) होस्टिंग:**
   - चूँकि यह एक व्यावसायिक वेबसाइट है, कृपया **GitHub Pages की Commercial Restrictions / Acceptable Use शर्तें** ध्यान में रखें। व्यावसायिक उपयोग के लिए GitHub रिपॉज़िटरी से सीधे जुड़ने वाली उपयुक्त कमर्शियल स्टैटिक होस्टिंग (जैसे **Cloudflare Pages**, **Netlify**, **Vercel**, या अपनी कस्टम होस्टिंग/VPS) का उपयोग करना अधिक सुरक्षित विकल्प है। केवल `dist/` फ़ोल्डर (या `dist.zip` की सामग्री जिसमें रूट पर `index.html` है) अपलोड करें।
2. **यदि GitHub Pages अनुमति के भीतर उपयोग करें (वैकल्पिक):**
   - बिल्ड आउटपुट `dist/` में पहले से `.nojekyll` शामिल है।
   - अनावश्यक `CNAME` फ़ाइल तब तक न जोड़ें जब तक आपका कस्टम डोमेन DNS कॉन्फ़िगर न हो।
   - **Subpath `/repo/robots.txt` सीमा:** यदि आपकी साइट किसी सबपाथ पर चलती है (जैसे `https://username.github.io/repo/`), तो `/repo/robots.txt` पूरे होस्ट रूट (`username.github.io/robots.txt`) को नियंत्रित नहीं करता। इसलिए Google Search Console में **पूरा सबपाथ सहित Sitemap URL** (जैसे `https://username.github.io/repo/sitemap.xml`) अलग से सबमिट करना अनिवार्य होता है।
3. **GPTBot नीति:**
   - `Googlebot`, `Bingbot` और `OAI-SearchBot` को सभी सार्वजनिक पेजों और एसेट्स की अनुमति है। यदि आप OpenAI के `GPTBot` को रोकना चाहते हैं, तो `data/site.json` में `"allowGPTBot": false` करें या `GPTBOT_ALLOW=false` सेट करके री-बिल्ड करें।
4. **`llms.txt`:**
   - `dist/llms.txt` केवल एक वैकल्पिक (optional) संक्षिप्त तथ्यात्मक सारांश फ़ाइल है; यह किसी सर्च इंजन के लिए अनिवार्य नहीं है।

---

## 5. साइट Live होने के बाद की जाँच और मापन चेकलिस्ट

साइट डिप्लॉय करने से पहले और बाद में इन चरणों को पूरा करें:

1. **Google Business Profile (GBP):** अपनी GBP प्रोफ़ाइल में वही सटीक वेबसाइट URL, फ़ोन नंबर (`+91 8090090051`) और पता/सेवा क्षेत्र अपडेट करें जो `data/business.json` में है।
2. **Google Search Console (GSC):**
   - डोमेन या URL-prefix प्रॉपर्टी जोड़ें और DNS/HTML सत्यापन पूरा करें।
   - `Sitemaps` सेक्शन में पूरा URL सबमिट करें (जैसे `https://yourdomain.com/sitemap.xml` या subpath सहित `.../sitemap.xml`)।
   - **URL Inspection** टूल से होम पेज, `/cctv-installation-unnao/`, `/cctv-repair-unnao/`, `/cp-plus-cameras/` और `/contact/` की लाइव क्रॉलिंग जाँचें।
3. **Bing Webmaster Tools:** साइट वेरिफाई करें और वही `sitemap.xml` सबमिट करें।
4. **Rich Results Test & PageSpeed Insights:**
   - Google Rich Results Test पर मुख्य पेजों का `Organization` / `Service` / `Product` / `BreadcrumbList` JSON-LD वैलिडेशन जाँचें।
   - PageSpeed Insights (Mobile और Desktop) पर LCP, CLS और एक्सेसिबिलिटी स्कोर देखें।
5. **Unnao Queries, Calls और WhatsApp Clicks मापने का तरीका:**
   - **Unnao Search Queries & 28-Day Comparison:** Google Search Console → *Performance* → *Date: Compare* में **"Compare last 28 days to previous period"** चुनें। *Queries*, *Pages*, *Impressions*, *Clicks* और *CTR* को अलग-अलग देखें (कम से कम `"unnao"`, `"उन्नाव"`, `"cp plus"`, `"dvr"`, `"shuklaganj"` आदि की तुलना करें) और प्राप्त वास्तविक डेटा से [`keyword-map.csv`](keyword-map.csv) की खाली `impressions` और `clicks` पंक्तियाँ अपडेट करें।
   - **Calls & Directions:** Google Business Profile Insights में monthly *Calls*, *Website clicks* और *Direction requests* (यदि स्टोरफ्रंट सत्यापित हो) ट्रैक करें।
   - **Clicks vs Real Bookings (जरूरी अंतर):** वेबसाइट के `tel:+918090090051` या `wa.me` बटन पर आए **WhatsApp / Phone Clicks को कभी भी पक्की बुकिंग (Confirmed Bookings / Leads) न मानें**। वास्तविक बुकिंग/लीड्स वही गिनें जहाँ ग्राहक ने फोन या WhatsApp पर बात करके साइट विज़िट, कोटेशन या काम कन्फर्म किया हो — और उन्हें अलग कॉलम में दर्ज करें।
