import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderLayout, joinUrl } from '../src/templates/layout.mjs';
import {
  renderHomePage,
  renderInstallationPage,
  renderRepairPage,
  renderDvrNvrPage,
  renderAmcPage,
  renderCatalogPage,
  renderProductPage,
  renderAboutPage,
  renderServiceAreasPage,
  renderContactPage,
  renderPrivacyPage,
  render404Page
} from '../src/templates/pages.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const args = process.argv.slice(2);
const isProduction = args.includes('--production') || process.env.PRODUCTION === '1';

const biz = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/business.json'), 'utf8'));
const siteCfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/site.json'), 'utf8'));
const products = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/products.json'), 'utf8'));

function parseSiteUrl() {
  const raw = (process.env.SITE_URL ?? siteCfg.siteUrl ?? '').trim();
  if (isProduction) {
    if (!raw) {
      console.error('PRODUCTION BUILD BLOCKED: SITE_URL missing. Set SITE_URL=https://yourdomain.com (or with subpath).');
      process.exit(1);
    }
    let u;
    try {
      u = new URL(raw);
    } catch {
      console.error(`PRODUCTION BUILD BLOCKED: Invalid SITE_URL "${raw}".`);
      process.exit(1);
    }
    const host = u.hostname.toLowerCase();
    const badHosts = ['localhost', '127.0.0.1', '0.0.0.0', 'example.com', 'www.example.com', 'vijayelectronics.com'];
    if (badHosts.includes(host) || host.includes('placeholder') || u.protocol !== 'https:') {
      console.error(`PRODUCTION BUILD BLOCKED: Unverified/placeholder or non-HTTPS SITE_URL "${raw}".`);
      process.exit(1);
    }
    let bp = u.pathname || '/';
    if (!bp.startsWith('/')) bp = '/' + bp;
    if (!bp.endsWith('/')) bp += '/';
    return { origin: u.origin, basePath: bp, isPreview: false };
  }

  // Preview mode fallback
  const fallback = `${siteCfg.previewOrigin || 'http://127.0.0.1:4173'}${siteCfg.previewBasePath || '/'}`;
  const effective = raw || fallback;
  const u = new URL(effective);
  let bp = u.pathname || '/';
  if (!bp.startsWith('/')) bp = '/' + bp;
  if (!bp.endsWith('/')) bp += '/';
  return { origin: u.origin, basePath: bp, isPreview: !raw };
}

function getLatestSourceIsoDate() {
  const paths = [
    path.join(ROOT, 'data/business.json'),
    path.join(ROOT, 'data/site.json'),
    path.join(ROOT, 'data/products.json'),
    path.join(ROOT, 'src/templates/layout.mjs'),
    path.join(ROOT, 'src/templates/pages.mjs'),
    path.join(ROOT, 'src/css/theme-overrides.css')
  ];
  let maxMs = 0;
  for (const p of paths) {
    if (fs.existsSync(p)) {
      const m = fs.statSync(p).mtimeMs;
      if (m > maxMs) maxMs = m;
    }
  }
  return new Date(maxMs || Date.now()).toISOString().slice(0, 10);
}

function copyDir(src, dest, filterFn = null) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(s, d, filterFn);
    } else if (!filterFn || filterFn(s, entry.name)) {
      fs.copyFileSync(s, d);
    }
  }
}

function writePage(relPath, html) {
  const outFile =
    relPath === ''
      ? path.join(DIST, 'index.html')
      : relPath.endsWith('.html')
        ? path.join(DIST, relPath)
        : path.join(DIST, relPath, 'index.html');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
  return outFile;
}

const { origin, basePath, isPreview } = parseSiteUrl();
const lastModDate = getLatestSourceIsoDate();

// Clean dist/
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// Bundle single slim CSS file cleanly in cascade order (reduces 6 render-blocking requests to 1 tiny bundle)
fs.mkdirSync(path.join(DIST, 'css'), { recursive: true });
const cssOrder = ['fa-used.min.css', 'orig_core.css', 'orig_style.css', 'orig_responsive.css', 'theme-overrides.css'];
const bundledCss = cssOrder
  .map((f) => {
    const srcCss = path.join(ROOT, 'src/css', f);
    return fs.existsSync(srcCss) ? `/* === ${f} === */\n${fs.readFileSync(srcCss, 'utf8')}` : '';
  })
  .filter(Boolean)
  .join('\n');
fs.writeFileSync(path.join(DIST, 'css/site-bundle.css'), bundledCss, 'utf8');

fs.mkdirSync(path.join(DIST, 'js'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'src/js/site.js'), path.join(DIST, 'js/site.js'));
fs.copyFileSync(path.join(ROOT, 'src/js/catalog.js'), path.join(DIST, 'js/catalog.js'));

// Build products_data.js cleanly from data/products.json into dist/
const clientProducts = products.map(({ audit, ...rest }) => rest);
const productsJsContent = `// Generated from data/products.json (${clientProducts.length} verified CP PLUS models)\nwindow.CP_PLUS_PRODUCTS = ${JSON.stringify(clientProducts)};\n`;
fs.writeFileSync(path.join(DIST, 'js/products_data.js'), productsJsContent, 'utf8');

// Copy assets (prefer .webp optimized files in banners/ and weoffer/ to keep dist lean)
copyDir(path.join(ROOT, 'assets/images'), path.join(DIST, 'assets/images'));
copyDir(path.join(ROOT, 'assets/svg'), path.join(DIST, 'assets/svg'));
if (fs.existsSync(path.join(ROOT, 'assets/orig'))) {
  copyDir(path.join(ROOT, 'assets/orig'), path.join(DIST, 'assets/orig'), (fullPath, name) => {
    const norm = fullPath.replace(/\\/g, '/');
    if (norm.includes('/banners/') || norm.includes('/weoffer/')) {
      return name.endsWith('.webp');
    }
    return true;
  });
}
if (fs.existsSync(path.join(ROOT, 'assets/webfonts'))) {
  copyDir(path.join(ROOT, 'assets/webfonts'), path.join(DIST, 'assets/webfonts'));
}
for (const iconName of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png']) {
  const srcIcon = path.join(ROOT, 'assets', iconName);
  if (fs.existsSync(srcIcon)) {
    fs.copyFileSync(srcIcon, path.join(DIST, iconName));
  }
}

// Render all indexable pages
const pages = [
  renderHomePage({ biz, origin, basePath, products }),
  renderInstallationPage({ biz, origin, basePath }),
  renderRepairPage({ biz, origin, basePath }),
  renderDvrNvrPage({ biz, origin, basePath }),
  renderAmcPage({ biz, origin, basePath }),
  renderCatalogPage({ biz, origin, basePath, products }),
  renderServiceAreasPage({ biz, origin, basePath }),
  renderAboutPage({ biz, basePath }),
  renderContactPage({ biz, basePath }),
  renderPrivacyPage({ biz, basePath })
];

const standaloneProducts = products.filter((p) => p.hasStandalonePage);
for (const product of standaloneProducts) {
  pages.push(renderProductPage({ biz, origin, basePath, product }));
}

function xmlEsc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function extractMainImages(html, origin, basePath) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const scope = mainMatch ? mainMatch[1] : html;
  const seen = new Set();
  const out = [];
  for (const m of scope.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)) {
    const src = m[1];
    if (!src.startsWith(basePath)) continue;
    const rel = decodeURIComponent(src.slice(basePath.length)).split(/[?#]/)[0];
    if (!/\.(?:webp|png|jpe?g)$/i.test(rel)) continue;
    if (!fs.existsSync(path.join(DIST, rel))) continue;
    const absUrl = joinUrl(origin, basePath, rel);
    if (!seen.has(absUrl)) {
      seen.add(absUrl);
      out.push(absUrl);
    }
  }
  return out;
}

const indexableEntries = [];
const allSitemapImages = new Set();
for (const pg of pages) {
  const html = renderLayout({ biz, siteCfg, origin, basePath, ...pg });
  writePage(pg.relPath, html);
  const loc = joinUrl(origin, basePath, pg.relPath);
  const images = extractMainImages(html, origin, basePath);
  images.forEach((u) => allSitemapImages.add(u));
  indexableEntries.push({ loc, images });
}

// 404.html (noindex)
const page404 = render404Page({ biz, basePath });
writePage('404.html', renderLayout({ biz, siteCfg, origin, basePath, ...page404 }));

// sitemap.xml (ONLY canonical indexable URLs + verified page images via Google image extension)
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${indexableEntries
  .map(
    (entry) => `  <url>
    <loc>${xmlEsc(entry.loc)}</loc>
    <lastmod>${lastModDate}</lastmod>${
      entry.images.length
        ? '\n' +
          entry.images
            .map(
              (imgLoc) => `    <image:image>
      <image:loc>${xmlEsc(imgLoc)}</image:loc>
    </image:image>`
            )
            .join('\n')
        : ''
    }
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
const totalImageTags = indexableEntries.reduce((sum, e) => sum + e.images.length, 0);

// robots.txt
const gptAllowed = String(process.env.GPTBOT_ALLOW ?? siteCfg.allowGPTBot ?? true).toLowerCase() !== 'false';
const allowRule = basePath !== '/' ? `Allow: /\nAllow: ${basePath}` : 'Allow: /';
const robotsTxt = `# Canonical Site Base: ${joinUrl(origin, basePath, '')}
User-agent: Googlebot
${allowRule}

User-agent: Bingbot
${allowRule}

User-agent: OAI-SearchBot
${allowRule}

User-agent: GPTBot
${gptAllowed ? allowRule : 'Disallow: /'}

User-agent: *
${allowRule}

Sitemap: ${joinUrl(origin, basePath, 'sitemap.xml')}
`;
fs.writeFileSync(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8');

// .nojekyll for static hosting compatibility
fs.writeFileSync(path.join(DIST, '.nojekyll'), '', 'utf8');

// Optional concise llms.txt factual summary
if (siteCfg.includeOptionalLlmsTxt !== false) {
  const locLine =
    biz.isPublicStorefront === true && biz.streetAddress
      ? `${biz.streetAddress}, ${biz.primaryCity}, ${biz.state}${biz.postalCode ? ' ' + biz.postalCode : ''}`
      : biz.serviceAreaDisplay;
  const llmsTxt = `# ${biz.businessName} (${biz.primaryCity}, ${biz.state})

> Optional factual summary for search and AI assistants.

- Business Name: ${biz.businessName} (विजय इलेक्ट्रॉनिक्स उन्नाव)
- Address / Location: ${locLine}
- Phone / WhatsApp: ${biz.phone.display}${biz.email ? `\n- Email: ${biz.email}` : ''}${biz.googleMapsShareUrl ? `\n- Directions: ${biz.googleMapsShareUrl}` : ''}
- Core Services: CCTV Camera Installation, CCTV Sales & Service, CCTV Camera Repair, DVR/NVR Recording & HDD Service, Mobile Live View Setup, CCTV AMC, CP PLUS 113-Model Reference; plus Automatic School Voice Bell System, LED TV, Laptop, Desktop, Motherboard IC Repair, Solar Panel & Industrial Electronics Work.
- Key Pages:
  - Home: ${joinUrl(origin, basePath, '')}
  - CCTV Installation (Unnao): ${joinUrl(origin, basePath, 'cctv-installation-unnao/')}
  - CCTV Repair (Unnao): ${joinUrl(origin, basePath, 'cctv-repair-unnao/')}
  - DVR / NVR Service: ${joinUrl(origin, basePath, 'dvr-nvr-service/')}
  - CCTV AMC: ${joinUrl(origin, basePath, 'cctv-amc/')}
  - CP PLUS Catalogue (113 models): ${joinUrl(origin, basePath, 'cp-plus-cameras/')}
  - Unnao District Service Areas: ${joinUrl(origin, basePath, 'service-areas/')}
  - Contact: ${joinUrl(origin, basePath, 'contact/')}
`;
  fs.writeFileSync(path.join(DIST, 'llms.txt'), llmsTxt, 'utf8');
}

console.log(`Built ${indexableEntries.length} indexable pages (${totalImageTags} <image:image> entries, ${allSitemapImages.size} unique images) + 404.html into dist/`);
console.log(`Origin: ${origin} | BasePath: ${basePath} | Mode: ${isProduction ? 'PRODUCTION' : isPreview ? 'LOCAL_PREVIEW' : 'CUSTOM_SITE_URL'}`);
