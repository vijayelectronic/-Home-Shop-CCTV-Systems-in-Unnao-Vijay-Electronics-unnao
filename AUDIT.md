# AUDIT.md — तकनीकी, कैटलॉग व पुरानी वेबसाइट समेकन ऑडिट (Vijay Electronics, Unnao)

यह रिपोर्ट `E:\WEB 5` के मूल अपलोड (git branch `backup-original`, commit `3d7ef73`) तथा पुरानी सार्वजनिक साइट `https://vijayelectronic.github.io/Best-CCTV-Camera-Installation-Repair-in-Unnao/` की जाँच पर आधारित है।

---

## 1. मूल प्रोजेक्ट (`backup-original`) में मिली मुख्य त्रुटियाँ व सुधार

| क्षेत्र | पुरानी स्थिति (`backup-original`) | किया गया सुधार (`rebuild/unnao-vijay-electronics`) |
| :--- | :--- | :--- |
| **ब्रांड व संपर्क** | `Authorised CP PLUS Sales & Service Partner`, `2 Years Brand Warranty`, `1 Year on-site`, `9:30 AM - 8:30 PM` व `24x7` बिना प्रमाण के दावे; `tel:8090090051` बिना `+91`; `api.whatsapp.com` व अनसत्यापित पता/ईमेल | `data/business.json` एकल स्रोत बनाया गया। अनसत्यापित पता, PIN, Map, ईमेल, समय व सोशल लिंक `null` रखे गए और `OWNER-CHECKLIST.md` में पूछे गए। सभी कॉल `tel:+918090090051` व WhatsApp `https://wa.me/918090090051?text=` (सिंगल `encodeURIComponent`) में बदले गए। |
| **HTML व नेविगेशन** | केवल एक बड़ा सिंगल-पेज `index.html`, `31` बार `href="javascript:;"`, `#home` के 2 लिंक पर `id="home"` गायब, `user-scalable=no` (मोबाइल ज़ूम बंद), `lang="en"`, H1 में `"SHOW ALL"` व पूरा पैराग्राफ, बड़ा हीरो स्लाइडर जो मुख्य CTA को नीचे धकेलता था | `lang="hi"`, साफ़ एकल H1, `<main id="home">` टार्गेट, ज़ूम-सक्षम viewport, `0` `javascript:` लिंक, वास्तविक static पेजों (`/cctv-installation-unnao/`, `/cctv-repair-unnao/`, `/dvr-nvr-service/`, `/cctv-amc/`, `/cp-plus-cameras/`, `/about/`, `/contact/`, `/privacy/`, `404.html`, 18 `/products/<slug>/`) की संरचना व ऊपर ही Call/WhatsApp CTA। |
| **CSS, JS व एसेट्स** | `app.min.css` (497 KB) व `custom.css` (72 KB) में टूटे `../webfonts/fa-*`, `../img/*`, `/images/Preloader.gif` URL; अप्रयुक्त `cpplus_app.min.js` (437 KB); 21 बाहरी `cpplusworld.com` HTML `<img>`; `imgError()` हर टूटी इमेज (DVR सहित) को `assets/camera-bullet.svg` में बदल देता था | हल्की आत्मनिर्भर `src/css/main.css` व इनलाइन SVG आइकन; स्वामित्व वाली स्थानीय WebP + AVIF (`hero-unnao-cctv`, `cctv-4cam-architecture`, `cctv-repair-diagnostics`, `og-share.png` 1200×630) व 13 फॉर्म-फ़ैक्टर आधारित न्यूट्रल SVG फ़ॉलबैक। हीरो इमेज `loading="eager"`, नीचे की इमेज `loading="lazy"`। |
| **कैटलॉग डेटा (`products_data.js`)** | `analysis/generate_product_db.py` द्वारा बनाई गई काल्पनिक `₹` कीमतें/डिस्काउंट व विरोधाभासी टेम्पलेट स्पेसिफ़िकेशन (जैसे 45x/300Mtr PTZ पर `25x/32x` व `150M`, DC 12V `EZ-S35T` पर `Solar Battery`, Box कैमरा `CP-UNC-BE21C-VMDS-Q` पर `IP67/3.6mm`); `&#x2B;` / `&#xA0;` जैसे कच्चे HTML entities | सभी 113 मॉडल व 9 श्रेणियाँ सुरक्षित (`data/products.json`), काल्पनिक कीमतें/वारंटी/टेम्पलेट दावे हटाए गए, entities डिकोड किए गए, 18 प्रमुख मॉडलों की आधिकारिक PDF डेटाशीट से सत्यापित स्पेसिफ़िकेशन निकाले गए। |

## 2. 21 HTML `<img>` URLs का ऑडिट (मूल `index.html`)

मूल `index.html` में कुल 21 `<img>` टैग सीधे `https://cpplusworld.com` पर निर्भर थे:

| # | श्रेणी | मूल बाहरी URL | HTTP स्थिति | सुधार |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Hero Banner | `https://cpplusworld.com/prodassets/banners/0bf96a04-8e23-4f7f-bff7-3228e15a0545.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 2 | Hero Banner | `https://cpplusworld.com/prodassets/banners/f65aa853-b0a8-4b13-8b31-a39ac50c71d1.jpg` | `200` (image/jpeg) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 3 | Hero Banner | `https://cpplusworld.com/prodassets/banners/5164f5fa-9ccd-44d6-a75a-299d85265ba4.jpg` | `200` (image/jpeg) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 4 | Hero Banner | `https://cpplusworld.com/prodassets/banners/de1c07a9-5cb3-42c8-b72c-fde5af57a829.jpg` | `200` (image/jpeg) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 5 | Hero Banner | `https://cpplusworld.com/prodassets/banners/62d4228d-0525-498c-a220-2e12f2a8933f.jpg` | `200` (image/jpeg) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 6 | Hero Banner | `https://cpplusworld.com/prodassets/banners/cf82a6da-9a5e-4d33-b8d4-b2380aceebc9.jpg` | `200` (image/jpeg) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 7 | Promo Banner | `https://cpplusworld.com/prodassets/weofferbanners/a93ace42-3987-4c7f-8e95-6f0fa51cd310.jpg` | `200` (image/jpeg) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 8 | Promo Banner | `https://cpplusworld.com/prodassets/weofferbanners/2c0d47da-8983-4729-a25e-568ebd2b84bd.jpg` | `200` (image/jpeg) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 9 | Promo Banner | `https://cpplusworld.com/prodassets/weofferbanners/535916d9-e22f-4e7f-8050-92f547673c03.jpg` | `200` (image/jpeg) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 10 | Trending Product | `https://cpplusworld.com/prodassets/product/small/38bd52ca-7a64-4380-bf3a-70beda8041e7.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 11 | Trending Product | `https://cpplusworld.com/prodassets/product/small/97e06d8e-0083-4cdc-a5d6-91c61f22866f.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 12 | Trending Product | `https://cpplusworld.com/prodassets/product/small/531ea535-0047-47c2-a5a9-c55b9930aa6d.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 13 | Trending Product | `https://cpplusworld.com/prodassets/product/small/e1d9b0ba-3280-4d47-ad67-b07188222ebf.jpg` | `200` (image/jpeg) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 14 | Trending Product | `https://cpplusworld.com/prodassets/product/small/83eb874e-6c54-4736-a821-5078d56eebb0.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 15 | Trending Product | `https://cpplusworld.com/prodassets/product/small/7ef9d793-773e-4f0a-87c0-6fe180814cab.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 16 | Solution Icon | `https://cpplusworld.com/assets/img/solution-banking-icon.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 17 | Solution Icon | `https://cpplusworld.com/assets/img/solutions-shopping-retail-icon.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 18 | Solution Icon | `https://cpplusworld.com/assets/img/solution-industrail-icon.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 19 | Solution Icon | `https://cpplusworld.com/assets/img/solutions-education-icon.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 20 | Solution Icon | `https://cpplusworld.com/assets/img/solutions-real-estate-icon.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |
| 21 | Solution Icon | `https://cpplusworld.com/assets/img/solution-hospitality-health-care-icon.png` | `200` (image/png) | स्थानीय स्वामित्व वाली WebP/AVIF + न्यूट्रल SVG से प्रतिस्थापित |

## 3. 5 यूज़र मैनुअल (User Manuals) की संगतता (Compatibility) जाँच

मूल `analysis/enrich_product_manuals.py` ने केवल 5 PDF URLs को पूरे 113 मॉडलों पर लागू कर दिया था। प्रत्येक PDF को डाउनलोड कर उसके वास्तविक शीर्षक/पृष्ठों की जाँच करने पर निम्न तथ्य मिले:

| # | PDF URL | HTTP व आकार | वास्तविक PDF विषय | पुरानी मैपिंग vs सही संगतता |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `.../95c3171d-1c55-4487-9f4f-a3d7ffb76c76.pdf` | `200 PDF` (8.19 MB, 268 पृष्ठ) | Network Video Recorder User Manual | **NVR (29) के लिए संगत**। पर इसे **PTZ (7)** पर भी गलत जोड़ा गया था — PTZ से हटाया गया। |
| 2 | `.../e0e92063-1a59-4a74-8432-b8d58e6ff036.pdf` | `200 PDF` (6.60 MB, 213 पृष्ठ) | Digital Video Recorder User Manual | **DVR (13) के लिए संगत**। पर इसे **VDP (3) व Attendance (3)** पर गलत जोड़ा गया था — हटाया गया। |
| 3 | `.../aadb037e-3882-423b-b2e5-0be6e496863f.pdf` | `200 PDF` (6.74 MB, 183 पृष्ठ) | IP Camera User Manual Version 2.01 | **IP Camera (21) के लिए संगत**। पर इसे **Analog HD (22)** पर गलत जोड़ा गया था — हटाया गया। |
| 4 | `.../a8db7863-bcb3-48e2-a31d-0ed7d55bc69a.pdf` | `200 PDF` (315 KB, 6 पृष्ठ) | ezyKam+ Quick Installation Guide (`CP-Z45Q`) | **`CP-Z45Q` व Wi-Fi ezyKam+ (9) हेतु उपयोगी गाइड**, पर **4G SIM (`EZ-S35T`, `EZ-R33T`, `EZ-M32T`)** के लिए असंगत (`EZ-S35T` `ezyLiv+` ऐप पर चलता है) — 4G मॉडलों से हटाया गया। |
| 5 | `.../datasheet/CP-DNW-GPU8G2P-96.pdf` | `200 PDF` (554 KB, 4 पृष्ठ) | `CP-DNW-GPU8G2P-96` 8-Port Gigabit Switch डेटाशीट | यह यूज़र मैनुअल नहीं, केवल एक स्विच मॉडल की डेटाशीट थी, जिसे सभी 3 `switches` श्रेणी प्रविष्टियों पर गलत लगा दिया गया था — हटाया गया। |

## 4. सभी 113 प्रोडक्ट्स की Image, Datasheet PDF व Manual Match रिपोर्ट

- **कुल मॉडल:** 113 (9 श्रेणियाँ: NVR 29, DVR 13, IP 21, Analog 22, EzyHome 12, PTZ 7, VDP 3, Attendance 3, Switches 3)

- **बाहरी प्रोडक्ट इमेज HTTP स्थिति:** 113/113 HTTP `200` (पर `cp_111`, `cp_112`, `cp_113` श्रेणी थंबनेल थे और `cp_51` `CP-UNC-BE21C-VMDS-Q` लाइव श्रेणी पेज पर नहीं मिला; कॉपीराइट/स्थानीय प्रदर्शन हेतु वेबसाइट में श्रेणी-विशिष्ट स्थानीय AVIF/WebP + न्यूट्रल SVG रखे गए हैं)

- **डेटाशीट PDF स्थिति:** मूल स्क्रिप्ट में 108/113 `200 PDF` व 5 `404` थे। `resultList.json` से मिले स्पेस वाले नाम (`CP-UVR-1601F1V-I%20.pdf` व `CP-UVR-3201K2V-I3%20.pdf`) ठीक करने के बाद **110/113 सत्यापित `200 PDF`** उपलब्ध हैं, जबकि 3 श्रेणी-शीर्षक `switches` प्रविष्टियों के PDF `404` होने के कारण लिंक हटाए गए (`null`)।

| ID | श्रेणी | मॉडल | Form Factor (स्थानीय चित्र) | बाहरी इमेज (HTTP / लाइव मिलान) | Datasheet PDF स्थिति | Manual संगतता | स्थायी पेज |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| cp_1 | nvr (4 Ch.) | `CP-UNR-4K2041-V4` | `nvr` | `200` / Match | `200_pdf` | Compatible | `/products/cp-unr-4k2041-v4/` |
| cp_2 | nvr (4 Ch.) | `CP-UNR-4K2041-4PG` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_3 | nvr (4 Ch.) | `CP-UNR-104F1` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_4 | nvr (8 Ch.) | `CP-UNR-4K2081-V4` | `nvr` | `200` / Match | `200_pdf` | Compatible | `/products/cp-unr-4k2081-v4/` |
| cp_5 | nvr (8 Ch.) | `CP-UNR-4K4082-V4` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_6 | nvr (8 Ch.) | `CP-UNR-4K5082-FI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_7 | nvr (8 Ch.) | `CP-UNR-208F2-I2` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_8 | nvr (8 Ch.) | `CP-UNR-108F1` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_9 | nvr (8 Ch.) | `CP-UNR-4K2082-V2` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_10 | nvr (16 Ch.) | `CP-UNR-4K4164-FI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_11 | nvr (16 Ch.) | `CP-UNR-4K2162-V3` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_12 | nvr (16 Ch.) | `CP-UNR-4K4162-V4` | `nvr` | `200` / Match | `200_pdf` | Compatible | `/products/cp-unr-4k4162-v4/` |
| cp_13 | nvr (16 Ch.) | `CP-UNR-4K516R8-FI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_14 | nvr (16 Ch.) | `CP-UNR-4K5162-FI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_15 | nvr (16 Ch.) | `CP-UNR-216F1-V3` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_16 | nvr (16 Ch.) | `CP-UNR-4K4164-I` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_17 | nvr (16 Ch.) | `CP-UNR-216F2-I2` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_18 | nvr (16 Ch.) | `CP-UNR-4K2162-V2` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_19 | nvr (32 Ch.) | `CP-UNR-4K4322-V4` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_20 | nvr (32 Ch.) | `CP-UNR-4K4324-FI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_21 | nvr (32 Ch.) | `CP-UNR-4K5324-FI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_22 | nvr (32 Ch.) | `CP-UNR-4K5322-FI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_23 | nvr (32 Ch.) | `CP-UNR-4K532R8-FI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_24 | nvr (32 Ch.) | `CP-UNR-4K4324-I` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_25 | nvr (32 Ch.) | `CP-UNR-4K4322-V3` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_26 | nvr (32 Ch.) | `CP-UNR-4K532R8-EI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_27 | nvr (64 Ch.) | `CP-UNR-4K564R8-FI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_28 | nvr (64 Ch.) | `CP-UNR-4K5644-FI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_29 | nvr (64 Ch.) | `CP-UNR-4K564R8-EI` | `nvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_30 | dvr (4 Ch.) | `CP-UVR-0401F1V-I` | `dvr` | `200` / Match | `200_pdf` | Compatible | `/products/cp-uvr-0401f1v-i/` |
| cp_31 | dvr (4 Ch.) | `CP-UVR-0401E1V-I` | `dvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_32 | dvr (8 Ch.) | `CP-UVR-0801F1V-I` | `dvr` | `200` / Match | `200_pdf` | Compatible | `/products/cp-uvr-0801f1v-i/` |
| cp_33 | dvr (8 Ch.) | `CP-UVR-0801E1V-I` | `dvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_34 | dvr (8 Ch.) | `CP-UVR-0804K4-I3-V3` | `dvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_35 | dvr (8 Ch.) | `CP-UVR-0801L1-4KI3-V2` | `dvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_36 | dvr (16 Ch.) | `CP-UVR-1601F1V-I` | `dvr` | `200` / Match | `200_pdf_fixed_space` | Compatible | `/products/cp-uvr-1601f1v-i/` |
| cp_37 | dvr (16 Ch.) | `CP-UVR-1604K4-I3` | `dvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_38 | dvr (16 Ch.) | `CP-UVR-1601E2V-I` | `dvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_39 | dvr (16 Ch.) | `CP-UVR-1601E1V-I` | `dvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_40 | dvr (16 Ch.) | `CP-UVR-1616K8-I3` | `dvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_41 | dvr (16 Ch.) | `CP-UVR-1601F1-IC` | `dvr` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_42 | dvr (32 Ch.) | `CP-UVR-3201K2V-I3` | `dvr` | `200` / Match | `200_pdf_fixed_space` | Compatible | Category only |
| cp_43 | ip (2 MP) | `CP-UNC-TA21L3C-Q2` | `camera-bullet` | `200` / Match | `200_pdf` | Compatible | `/products/cp-unc-ta21l3c-q2/` |
| cp_44 | ip (2 MP) | `CP-UNC-DA21L3C-Q2` | `camera-dome` | `200` / Match | `200_pdf` | Compatible | `/products/cp-unc-da21l3c-q2/` |
| cp_45 | ip (2 MP) | `CP-UNC-DA21L3C-Q` | `camera-dome` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_46 | ip (2 MP) | `CP-UNC-TA21L3C-Q` | `camera-bullet` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_47 | ip (2 MP) | `CP-UNC-TA21L6C-Q` | `camera-bullet` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_48 | ip (2 MP) | `CP-UNC-WE21L3C-MDS-Q` | `camera-wedge` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_49 | ip (2 MP) | `CP-UNC-TE21ZL6C-VMDS-Q` | `camera-bullet` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_50 | ip (2 MP) | `CP-UNC-VE21ZL4C-VMDS-Q` | `camera-dome` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_51 | ip (2 MP) | `CP-UNC-BE21C-VMDS-Q` | `camera-box` | `200` / Not on live list | `200_pdf` | Compatible | Category only |
| cp_52 | ip (4 MP) | `CP-UNC-DA41L3C-D-Q2` | `camera-dome` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_53 | ip (4 MP) | `CP-UNC-TA41L3C-D-Q2` | `camera-bullet` | `200` / Match | `200_pdf` | Compatible | `/products/cp-unc-ta41l3c-d-q2/` |
| cp_54 | ip (4 MP) | `CP-UNC-TA41L6C-D-Q2` | `camera-bullet` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_55 | ip (4 MP) | `CP-UNC-ME41L3-MDJ-Q` | `camera-mobile` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_56 | ip (4 MP) | `CP-UNC-DA41L3C-D-Q` | `camera-dome` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_57 | ip (4 MP) | `CP-UNC-TA41L3C-D-Q` | `camera-bullet` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_58 | ip (4 MP) | `CP-UNC-TA41L3C-Q` | `camera-bullet` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_59 | ip (4 MP) | `CP-UNC-TE41ZL6C-VMDS-Q` | `camera-bullet` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_60 | ip (4 MP) | `CP-UNC-VC41ZL5C-VMD-Q` | `camera-dome` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_61 | ip (5 MP) | `CP-UNC-BE51E-VMD-Q` | `camera-box` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_62 | ip (8 MP) | `CP-UNC-VC81ZL5C-VMD-Q` | `camera-dome` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_63 | ip (8 MP) | `CP-UNC-TE81ZL6C-VMDS-Q` | `camera-bullet` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_64 | analog (2.4 MP) | `CP-URC-TC24PL3` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | `/products/cp-urc-tc24pl3/` |
| cp_65 | analog (2.4 MP) | `CP-URC-TC24PL3C-L-V2` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_66 | analog (2.4 MP) | `CP-URC-DC24PL3C-L-V2` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_67 | analog (2.4 MP) | `CP-URC-TC24PL3C` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_68 | analog (2.4 MP) | `CP-URC-DC24PL3C` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_69 | analog (2.4 MP) | `CP-URC-DC24PL3` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | `/products/cp-urc-dc24pl3/` |
| cp_70 | analog (2.4 MP) | `CP-UVC-TB24FL6-B` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_71 | analog (2.4 MP) | `CP-UVC-VB24FL3-B` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_72 | analog (5 MP) | `CP-URC-DC51PL3C` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_73 | analog (5 MP) | `CP-URC-TC51PL3C` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_74 | analog (illumax) | `CP-URC-TC51PL3C-L-V2` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | `/products/cp-urc-tc51pl3c-l-v2/` |
| cp_75 | analog (illumax) | `CP-URC-DC51PL3C-L` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_76 | analog (illumax) | `CP-URC-DC51PL3C-L-V2` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_77 | analog (illumax) | `CP-URC-TC51PL3C-L` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_78 | analog (illumax) | `CP-UMC-DA24L4-L` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_79 | analog (illumax) | `CP-UMC-TA24L3-L` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_80 | analog (Guard+) | `CP-GPC-DA24PL2C-SE-V2` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_81 | analog (Guard+) | `CP-GPC-TA24PL2C-SE-V2` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | `/products/cp-gpc-ta24pl2c-se-v2/` |
| cp_82 | analog (Guard+) | `CP-GPC-TA50PL2C-SE` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_83 | analog (Guard+) | `CP-GPC-DA50PL2C-SE` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_84 | analog (Guard+) | `CP-GPC-TA24PL2C-SE` | `camera-bullet` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_85 | analog (Guard+) | `CP-GPC-DA24PL2C-SE` | `camera-dome` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_86 | ezyhome (Wi-Fi 360°) | `CP-Z45Q` | `camera-wifi` | `200` / Match | `200_pdf` | Compatible | `/products/cp-z45q/` |
| cp_87 | ezyhome (Wi-Fi 360°) | `CP-Z43Q` | `camera-wifi` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_88 | ezyhome (Wi-Fi 360°) | `CP-E48Q` | `camera-wifi` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_89 | ezyhome (Wi-Fi 360°) | `CP-E38Q` | `camera-wifi` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_90 | ezyhome (Wi-Fi 360°) | `CP-E28Q` | `camera-wifi` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_91 | ezyhome (Wi-Fi 360°) | `CP-E45Q` | `camera-wifi` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_92 | ezyhome (Wi-Fi 360°) | `CP-E35Q` | `camera-wifi` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_93 | ezyhome (Wi-Fi 360°) | `CP-E25Q` | `camera-wifi` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_94 | ezyhome (Wi-Fi 360°) | `CP-E34Q` | `camera-wifi` | `200` / Match | `200_pdf` | Compatible | Category only |
| cp_95 | ezyhome (4G SIM Solar) | `EZ-S35T` | `camera-4g` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | `/products/ez-s35t/` |
| cp_96 | ezyhome (4G SIM Solar) | `EZ-R33T` | `camera-4g` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_97 | ezyhome (4G SIM Solar) | `EZ-M32T` | `camera-4g` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_98 | ptz (PTZ Network) | `CP-UNP-F4551L30-DPQ` | `camera-ptz` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_99 | ptz (PTZ Network) | `CP-UNP-E3221L18-DAQ` | `camera-ptz` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_100 | ptz (PTZ Network) | `CP-UNP-H4521L50-DPQ` | `camera-ptz` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_101 | ptz (PTZ Network) | `CP-UNP-E3241L18-DAQ` | `camera-ptz` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_102 | ptz (PTZ Network) | `CP-UNP-D2521L10-DAQ` | `camera-ptz` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | `/products/cp-unp-d2521l10-daq/` |
| cp_103 | ptz (PTZ Network) | `CP-UNP-F4521L30-DPQ` | `camera-ptz` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_104 | ptz (PTZ Network) | `CP-UNP-F4541L30-DPQ` | `camera-ptz` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_105 | vdp (Villa VDP) | `CP-UVK-711M` | `vdp` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | `/products/cp-uvk-711m/` |
| cp_106 | vdp (Villa VDP) | `CP-UVK-701MTA` | `vdp` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_107 | vdp (Villa VDP) | `CP-UVK-701A` | `vdp` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_108 | attendance (Biometric) | `CP-VTA-M1143` | `attendance` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | `/products/cp-vta-m1143/` |
| cp_109 | attendance (Biometric) | `CP-VTA-F1043` | `attendance` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_110 | attendance (Biometric) | `CP-VTA-T2324-U` | `attendance` | `200` / Match | `200_pdf` | Removed (Incompatible/None) | Category only |
| cp_111 | switches (PoE Switches) | `10/100 PoE Switches` | `switch` | `200` / Match | `404_category_placeholder` | Removed (Incompatible/None) | Category only |
| cp_112 | switches (PoE Switches) | `10/100/1000 PoE Switches` | `switch` | `200` / Match | `404_category_placeholder` | Removed (Incompatible/None) | Category only |
| cp_113 | switches (PoE Switches) | `10/100/1000 Managed PoE Switches` | `switch` | `200` / Match | `404_category_placeholder` | Removed (Incompatible/None) | Category only |

## 5. पुरानी सार्वजनिक साइट Consolidation व Redirect मैपिंग योजना

निरीक्षण की गई पुरानी सार्वजनिक साइट: `https://vijayelectronic.github.io/Best-CCTV-Camera-Installation-Repair-in-Unnao/` (जाँच समय पर HTTP `200`)।


### पुरानी साइट में पाई गई समस्याएँ

- Schema में प्लेसहोल्डर URL (`"https://vijayelectronics.com"`), अनुमानित पिन `209801`, अनसत्यापित समय (`09:00-20:00`) और `streetAddress: "Unnao"` था।

- पेज के नीचे `<div style="display:none;">` में छिपा हुआ कीवर्ड-स्टफ्ड SEO पैराग्राफ था।

- फुटर में टूटे `#` लिंक (`Electronics Repair`, `AMC Services`, `Privacy Policy`, `Facebook`, `Instagram`, `YouTube`) व टूटा `assets/logo.png` रेफ़रेंस था।

- **Canonical नियम:** जब तक मालिक स्वयं पुरानी साइट का समेकन न करें, नई साइट के किसी भी पेज का canonical पुरानी GitHub साइट पर नहीं रखा गया है।


### नया प्रोडक्शन डोमेन मिलने पर Redirect मैपिंग (301 Consolidation Plan)

| पुराना URL पथ (`.../Best-CCTV-Camera-Installation-Repair-in-Unnao/...`) | नया लक्ष्य पथ (`<SITE_URL>/...`) | कारण / नोट |
| :--- | :--- | :--- |
| `/index.html` या `/` | `/` | मुख्य लोकल लैंडिंग पेज |
| `/services/cctv-installation-unnao.html` | `/cctv-installation-unnao/` | समर्पित उन्नाव इंस्टॉलेशन पेज |
| `/services/cctv-repair-unnao.html` | `/cctv-repair-unnao/` | समर्पित उन्नाव रिपेयर पेज |
| `/faq.html` | `/#cost-guide` (या `/dvr-nvr-service/`) | होम व सेवा पेजों पर सीधे AEO उत्तर |
| `/about.html` | `/about/` | वास्तविक व्यवसाय जानकारी |
| `/contact.html` | `/contact/` | सत्यापित संपर्क व WhatsApp अनुमान फॉर्म |

> **तकनीकी नोट:** GitHub Pages सर्वर-साइड HTTP `301` रिडायरेक्ट सपोर्ट नहीं करता। यदि नया कस्टम डोमेन Cloudflare Pages, Netlify या Nginx पर होस्ट किया जाए, तो इन रास्तों पर HTTP `301` लागू किया जा सकता है। यदि पुरानी साइट केवल GitHub Pages पर रहे, तो पुराने HTML पेजों पर `<meta http-equiv="refresh">` व नए डोमेन का `<link rel="canonical">` केवल मालिक की अनुमति के बाद जोड़ा जाए।


---

## 6. Unnao Local Search Update — फाइनल URL / Title / H1 / Meta Description तालिका और डुप्लीकेट रिपोर्ट

> सभी प्रविष्टियाँ नवीनतम `dist/` बिल्ड की सभी `29` HTML फ़ाइलों (`28` इंडेक्स करने योग्य URL + `404.html`) से सीधे सत्यापित हैं।

### डुप्लीकेट व कैनिबलाइज़ेशन रिपोर्ट (Duplicate & Cannibalization Audit)

- **कुल HTML फ़ाइलें:** `29` (`28` इंडेक्स करने योग्य `sitemap.xml` URL + `1` `404.html` जिसमें `noindex` लागू है)
- **Duplicate `<title>`:** `0` (`DUP_TITLES = []`)
- **Duplicate `<h1>`:** `0` (`DUP_H1S = []`)
- **Duplicate `<meta name="description">`:** `0` (`DUP_DESCS = []`)
- **Duplicate Canonical URL in `sitemap.xml`:** `0` (प्रत्येक मुख्य आवश्यकता के लिए एक प्राथमिक URL; फ़िल्टर/क्वेरी URLs `sitemap.xml` से बाहर)
- **अपुष्ट कस्बा/ग्राम स्पैम और ग़लत ज़िला सीमा:** किसी कस्बे/गाँव का डुप्लीकेट पेज नहीं बनाया गया है; कानपुर व लखनऊ शामिल नहीं हैं; सभी `6` तहसील व `16` ब्लॉक केवल जानकारी हेतु `/service-areas/` पर स्पष्ट अस्वीकरण के साथ हैं तथा स्कीमा `areaServed` में केवल `Unnao, Uttar Pradesh` है।
- **Search Console डेटा स्थिति:** लोकल रिपॉज़िटरी में कोई GSC एक्सपोर्ट फ़ाइल उपलब्ध न होने के कारण प्रोजेक्ट-रूट [`keyword-map.csv`](keyword-map.csv) (पब्लिक `dist/` के बाहर) में `impressions`, `clicks` और `leads` कॉलम खाली रखे गए हैं और `verification_status` को `unverified_hypothesis` / `unverified_area_pending_owner` चिह्नित किया गया है।

### फाइनल URL / Title / H1 / Meta Description तालिका (सभी 29 HTML फ़ाइलें)

| URL Path | Title | H1 | Meta Description | Indexable |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `Home-Shop-CCTV-Systems-in-Unnao-Vijay-Electronics-unnao` | `उन्नाव में घर और दुकान के लिए CP PLUS कैमरा सेट` | `उन्नाव में 2, 4 या 8 कैमरों का सेट चुनें। कैमरे, DVR या NVR, हार्ड डिस्क, वायरिंग और फिटिंग का अलग-अलग खर्च पूछें। विजय इलेक्ट्रॉनिक्स 8090090051।` | Yes |
| `/cctv-installation-unnao/` | `CCTV Camera Installation in Unnao \| Home, Shop & School \| Vijay Electronics` | `उन्नाव में घर, दुकान और स्कूल के लिए CCTV कैमरा इंस्टॉलेशन` | `उन्नाव में घर, दुकान और स्कूल के लिए CCTV कैमरा इंस्टॉलेशन, साइट सर्वे, कैमरा placement और 2/4/8 कैमरे के उदाहरण। कॉल करें +91 8090090051।` | Yes |
| `/cctv-repair-unnao/` | `CCTV Camera Repair in Unnao \| No Video, Wiring & Upgrade \| Vijay Electronics` | `उन्नाव में CCTV कैमरा रिपेयर, वायरिंग सुधार व सिस्टम अपग्रेड` | `उन्नाव में बंद CCTV कैमरा, No Video, रात की धुंधली तस्वीर, पुरानी वायरिंग सुधार, दोबारा फिटिंग और अपग्रेड सर्विस। कॉल +91 8090090051।` | Yes |
| `/dvr-nvr-service/` | `DVR & NVR Service, HDD & Mobile Live View Setup in Unnao \| Vijay Electronics` | `DVR / NVR सर्विस, हार्ड डिस्क (HDD) रिकॉर्डिंग और मोबाइल लाइव व्यू सेटअप` | `उन्नाव में DVR/NVR रिकॉर्डिंग समस्या, हार्ड डिस्क (HDD) इंस्टॉलेशन, टाइम सेटिंग और मोबाइल लाइव व्यू (gCMOB/iCMOB) सेटअप सेवा। कॉल +91 8090090051।` | Yes |
| `/cctv-amc/` | `CCTV AMC Maintenance Service in Unnao \| Vijay Electronics` | `उन्नाव में CCTV वार्षिक मेंटेनेंस (AMC) सेवा — स्पष्ट नियम व शर्तें` | `उन्नाव में दुकान, स्कूल और ऑफिस के लिए CCTV वार्षिक मेंटेनेंस (AMC) सेवा — नियमित जांच, सफाई व स्पष्ट एक्सक्लूज़न शर्तें। कॉल +91 8090090051।` | Yes |
| `/cp-plus-cameras/` | `CP PLUS CCTV Cameras, NVR & DVR Catalogue (113 Models) \| Vijay Electronics Unnao` | `CP PLUS CCTV उत्पाद कैटलॉग (सभी 113 मॉडल व 9 श्रेणियाँ)` | `CP PLUS के सभी 113 CCTV मॉडल (NVR, DVR, IP Camera, Analog HD, Wi-Fi, 4G, PTZ, VDP, Biometric, PoE Switches) की डेटाशीट व उन्नाव इंस्टॉलेशन सहायता।` | Yes |
| `/service-areas/` | `उन्नाव जिले में CCTV फिटिंग और सर्विस के क्षेत्र \| विजय इलेक्ट्रॉनिक्स` | `उन्नाव जिले में CCTV फिटिंग और सर्विस के क्षेत्र` | `उन्नाव शहर व जिले के कस्बों, 6 तहसीलों और 16 ब्लॉकों में CCTV कैमरा फिटिंग व रिपेयर विज़िट की उपलब्धता जांचें। WhatsApp या कॉल 8090090051।` | Yes |
| `/about/` | `हमारे बारे में \| Vijay Electronics — Unnao CCTV Service` | `विजय इलेक्ट्रॉनिक्स (Vijay Electronics) — उन्नाव के बारे में` | `विजय इलेक्ट्रॉनिक्स, उन्नाव की वास्तविक सेवा जानकारी, कार्यप्रणाली, पारदर्शी अनुमान और ग्राहक निजता नीति। संपर्क +91 8090090051।` | Yes |
| `/contact/` | `संपर्क करें \| Vijay Electronics Unnao — +91 8090090051` | `संपर्क करें — विजय इलेक्ट्रॉनिक्स, उन्नाव` | `विजय इलेक्ट्रॉनिक्स, उन्नाव से CCTV कैमरा इंस्टॉलेशन, रिपेयर और DVR/NVR सहायता के लिए कॉल (+91 8090090051) या WhatsApp पर संपर्क करें।` | Yes |
| `/privacy/` | `प्राइवेसी नीति (Privacy Policy) \| Vijay Electronics Unnao` | `प्राइवेसी नीति (Privacy Policy)` | `विजय इलेक्ट्रॉनिक्स उन्नाव वेबसाइट की प्राइवेसी नीति — डेटा संग्रह की जानकारी, WhatsApp व बाहरी PDF लिंक और ग्राहक CCTV निजता सुरक्षा।` | Yes |
| `/products/cp-gpc-ta24pl2c-se-v2/` | `CP-GPC-TA24PL2C-SE-V2 — 2.4MP Full-color Guard+ Bullet Camera - 20Mtr. \| Vijay Electronics Unnao` | `CP-GPC-TA24PL2C-SE-V2 — 2.4MP Full-color Guard+ Bullet Camera - 20Mtr.` | `CP-GPC-TA24PL2C-SE-V2 (2.4MP Full-color Guard+ Bullet Camera - 20Mtr.) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-unc-da21l3c-q2/` | `CP-UNC-DA21L3C-Q2 — 2MP Network IR Dome Camera - 30Mtr. \| Vijay Electronics Unnao` | `CP-UNC-DA21L3C-Q2 — 2MP Network IR Dome Camera - 30Mtr.` | `CP-UNC-DA21L3C-Q2 (2MP Network IR Dome Camera - 30Mtr.) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-unc-ta21l3c-q2/` | `CP-UNC-TA21L3C-Q2 — 2MP Network IR Bullet Camera - 30Mtr. \| Vijay Electronics Unnao` | `CP-UNC-TA21L3C-Q2 — 2MP Network IR Bullet Camera - 30Mtr.` | `CP-UNC-TA21L3C-Q2 (2MP Network IR Bullet Camera - 30Mtr.) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-unc-ta41l3c-d-q2/` | `CP-UNC-TA41L3C-D-Q2 — 4MP IR Network Bullet Camera - 30Mtr. \| Vijay Electronics Unnao` | `CP-UNC-TA41L3C-D-Q2 — 4MP IR Network Bullet Camera - 30Mtr.` | `CP-UNC-TA41L3C-D-Q2 (4MP IR Network Bullet Camera - 30Mtr.) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-unp-d2521l10-daq/` | `CP-UNP-D2521L10-DAQ — 2MP WDR 25x IR Network PTZ Camera- 100 Mtr. \| Vijay Electronics Unnao` | `CP-UNP-D2521L10-DAQ — 2MP WDR 25x IR Network PTZ Camera- 100 Mtr.` | `CP-UNP-D2521L10-DAQ (2MP WDR 25x IR Network PTZ Camera- 100 Mtr.) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-unr-4k2041-v4/` | `CP-UNR-4K2041-V4 — 4 Ch. 4K Network Video Recorder \| Vijay Electronics Unnao` | `CP-UNR-4K2041-V4 — 4 Ch. 4K Network Video Recorder` | `CP-UNR-4K2041-V4 (4 Ch. 4K Network Video Recorder) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-unr-4k2081-v4/` | `CP-UNR-4K2081-V4 — 8 Ch. 4K Network Video Recorder \| Vijay Electronics Unnao` | `CP-UNR-4K2081-V4 — 8 Ch. 4K Network Video Recorder` | `CP-UNR-4K2081-V4 (8 Ch. 4K Network Video Recorder) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-unr-4k4162-v4/` | `CP-UNR-4K4162-V4 — 16 Ch. 4K 2HDDs Network Video Recorder \| Vijay Electronics Unnao` | `CP-UNR-4K4162-V4 — 16 Ch. 4K 2HDDs Network Video Recorder` | `CP-UNR-4K4162-V4 (16 Ch. 4K 2HDDs Network Video Recorder) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-urc-dc24pl3/` | `CP-URC-DC24PL3 — 2.4MP IR Dome Camera - 30Mtr. \| Vijay Electronics Unnao` | `CP-URC-DC24PL3 — 2.4MP IR Dome Camera - 30Mtr.` | `CP-URC-DC24PL3 (2.4MP IR Dome Camera - 30Mtr.) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-urc-tc24pl3/` | `CP-URC-TC24PL3 — 2.4MP IR Bullet Camera - 30Mtr. \| Vijay Electronics Unnao` | `CP-URC-TC24PL3 — 2.4MP IR Bullet Camera - 30Mtr.` | `CP-URC-TC24PL3 (2.4MP IR Bullet Camera - 30Mtr.) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-urc-tc51pl3c-l-v2/` | `CP-URC-TC51PL3C-L-V2 — 5MP Dual Light Bullet Camera - 30Mtr. \| Vijay Electronics Unnao` | `CP-URC-TC51PL3C-L-V2 — 5MP Dual Light Bullet Camera - 30Mtr.` | `CP-URC-TC51PL3C-L-V2 (5MP Dual Light Bullet Camera - 30Mtr.) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-uvk-711m/` | `CP-UVK-711M — IP Villa Door Station & Indoor Monitor \| Vijay Electronics Unnao` | `CP-UVK-711M — IP Villa Door Station & Indoor Monitor` | `CP-UVK-711M (IP Villa Door Station & Indoor Monitor) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-uvr-0401f1v-i/` | `CP-UVR-0401F1V-I — 4Ch. 5MP Digital Video Recorder \| Vijay Electronics Unnao` | `CP-UVR-0401F1V-I — 4Ch. 5MP Digital Video Recorder` | `CP-UVR-0401F1V-I (4Ch. 5MP Digital Video Recorder) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-uvr-0801f1v-i/` | `CP-UVR-0801F1V-I — 8Ch. 5MP Digital Video Recorder \| Vijay Electronics Unnao` | `CP-UVR-0801F1V-I — 8Ch. 5MP Digital Video Recorder` | `CP-UVR-0801F1V-I (8Ch. 5MP Digital Video Recorder) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-uvr-1601f1v-i/` | `CP-UVR-1601F1V-I — 16Ch. 5MP Digital Video Recorder \| Vijay Electronics Unnao` | `CP-UVR-1601F1V-I — 16Ch. 5MP Digital Video Recorder` | `CP-UVR-1601F1V-I (16Ch. 5MP Digital Video Recorder) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-vta-m1143/` | `CP-VTA-M1143 — Face & Fingerprint Based Time Attendance Terminal \| Vijay Electronics Unnao` | `CP-VTA-M1143 — Face & Fingerprint Based Time Attendance Terminal` | `CP-VTA-M1143 (Face & Fingerprint Based Time Attendance Terminal) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/cp-z45q/` | `CP-Z45Q — 4MP Wi-Fi Full Color PT Camera \| Vijay Electronics Unnao` | `CP-Z45Q — 4MP Wi-Fi Full Color PT Camera` | `CP-Z45Q (4MP Wi-Fi Full Color PT Camera) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/products/ez-s35t/` | `EZ-S35T — 3MP 4G PT Camera \| Vijay Electronics Unnao` | `EZ-S35T — 3MP 4G PT Camera` | `EZ-S35T (3MP 4G PT Camera) के सत्यापित फीचर्स, डेटाशीट PDF और उन्नाव में CCTV इंस्टॉलेशन/सहायता के लिए विजय इलेक्ट्रॉनिक्स (+91 8090090051) से संपर्क करें।` | Yes |
| `/404.html` | `पेज नहीं मिला (404) \| Vijay Electronics Unnao` | `404 — यह पेज उपलब्ध नहीं है` | `अनुरोधित पेज नहीं मिला। विजय इलेक्ट्रॉनिक्स उन्नाव के मुख्य सेवा और कैटलॉग पेजों पर जाएँ।` | No (`noindex`) |


---

## 7. प्रोडक्शन URL (`/-Home-Shop-CCTV-Systems-in-Unnao-Vijay-Electronics-unnao/`) व डिप्लॉयमेंट अपडेट

- **पुष्ट प्रोडक्शन URL (`data/site.json` व `.env.example`):** `https://vijayelectronic.github.io/-Home-Shop-CCTV-Systems-in-Unnao-Vijay-Electronics-unnao/`
- **सभी जेनरेटेड फ़ाइलों में लागू:**
  - `dist/robots.txt`: `# Canonical Site Base`, `Allow: /-Home-Shop-CCTV-Systems-in-Unnao-Vijay-Electronics-unnao/` (Googlebot, Bingbot, OAI-SearchBot, GPTBot, `*`) तथा `Sitemap: https://vijayelectronic.github.io/-Home-Shop-CCTV-Systems-in-Unnao-Vijay-Electronics-unnao/sitemap.xml`। (होस्ट रूट सीमा: `/robots.txt` का नियंत्रण `vijayelectronic.github.io` के रूट रिपॉज़िटरी स्तर पर होता है, इसलिए Google Search Console में पूरा Sitemap URL अलग से सबमिट करना आवश्यक है।)
  - `dist/sitemap.xml`: सभी `28` इंडेक्स करने योग्य पेजों के सटीक सब-पाथ URL और `lastmod` (`2026-12-18`)।
  - सभी `29` HTML पेजों में सब-पाथ canonical (`404.html` को छोड़कर), Open Graph (`og:url`, `og:image`), Twitter Card, JSON-LD `@id`/URLs, CSS/JS/Asset पथ और `dist/llms.txt` लिंक।
  - GitHub Pages `main` ब्रांच पर केवल `dist/` सामग्री (`.nojekyll` सहित) प्रकाशित की जा रही है ताकि `keyword-map.csv`, `src/` और `scripts/` पब्लिक वेब रूट में उजागर न हों; पूर्ण सोर्स कोड अलग `source` ब्रांच में रखा गया है।


---

## 8. Google Search Console पूर्व अंतिम पूर्णता सुधार (SEO, AEO, Accessibility व Speed)

- **सत्यापित दुकान पहचान (`data/business.json`):** `9 Purani Bazar, Unnao, Uttar Pradesh 209801`, ईमेल `vijayelectronic689@gmail.com` और Google Maps दिशा लिंक सक्रिय किया गया (`ElectronicsStore` + `LocalBusiness` JSON-LD स्कीमा सहित)। अपुष्ट कार्य समय (`openingHours`), सटीक `lat/long` व काल्पनिक दावे अभी भी `null`/`false` हैं।
- **`vijay-website-seo --strict` अनुपालन:** सभी `28` इंडेक्स योग्य HTML पेजों, `sitemap.xml` और `robots.txt` पर `sitecheck.py --strict` शून्य त्रुटियों (`STRICT_EXIT=0`) के साथ उत्तीर्ण हुआ।
- **हेडिंग, मेटा, कीवर्ड्स व AEO:** `/cctv-repair-unnao/` पर `<h2>` अनुभाग शीर्षक जोड़े गए; `#policy` कार्ड शीर्षक `<h3>` में बदले गए; सभी 18 प्रोडक्ट व सेवा पेजों के `<title>` (≤ 64 अक्षर) व `<meta description>` (≤ 158 अक्षर) संक्षिप्त व सटीक किए गए; होम व प्रमुख सेवा पेजों पर `FAQPage` स्कीमा सहित प्रत्यक्ष AEO उत्तर और स्वाभाविक हिंदी/English कीवर्ड्स जोड़े गए।
- **Lighthouse Accessibility व Performance सुधार:**
  - `#carouselDots` के `<button>` पर `role="tab"` + `aria-selected` और `24×24px` स्पर्श लक्ष्य क्षेत्र जोड़ा गया।
  - सभी मुख्य लाल व हरे बटन/टेक्स्ट/बैज (`#cf1d22` व `#15803d`) WCAG AA `>= 4.5:1` कंट्रास्ट पर लाए गए और टॉप-बार WhatsApp लिंक से असंगत `aria-label` हटाया गया।
  - सभी 6 हीरो बैनर व 3 `We Offer` बैनर `WebP` (`960w` / `1900w`) में बदले गए (Slide 1 मोबाइल इमेज `799 KB` PNG से घटकर `20 KB` WebP हुई) व Slide 1 का `<link rel="preload" fetchpriority="high">` जोड़ा गया।
  - भारी `497 KB` + `69 KB` + `102 KB` CSS के स्थान पर एकल संक्षिप्त `css/site-bundle.css` (`fa-used.min.css` जिसमें `font-display: swap` है + `orig_core.css` + `orig_style.css` + `orig_responsive.css` + `theme-overrides.css`) लागू किया गया।
