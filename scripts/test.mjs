import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import { createStaticServer } from './preview.mjs';
import { renderLayout } from '../src/templates/layout.mjs';
import { renderContactPage } from '../src/templates/pages.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function runBuild(env = {}, extraArgs = []) {
  execFileSync(process.execPath, [path.join(ROOT, 'scripts/build.mjs'), ...extraArgs], {
    cwd: ROOT,
    env: { ...process.env, ...env },
    stdio: 'pipe'
  });
}

async function testProductionGuard() {
  let blockedMissing = false;
  try {
    runBuild({ SITE_URL: '' }, ['--production']);
  } catch {
    blockedMissing = true;
  }
  assert.ok(blockedMissing, 'Production build MUST reject empty SITE_URL');

  let blockedPlaceholder = false;
  try {
    runBuild({ SITE_URL: 'https://vijayelectronics.com' }, ['--production']);
  } catch {
    blockedPlaceholder = true;
  }
  assert.ok(blockedPlaceholder, 'Production build MUST reject placeholder vijayelectronics.com');

  let blockedHttp = false;
  try {
    runBuild({ SITE_URL: 'http://example.com' }, ['--production']);
  } catch {
    blockedHttp = true;
  }
  assert.ok(blockedHttp, 'Production build MUST reject non-HTTPS / placeholder domain');
  console.log('[PASS] Production SITE_URL validation guard blocks missing/placeholder/non-HTTPS URLs');
}

function testConfigDrivenRebuild() {
  const baseBiz = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/business.json'), 'utf8'));
  const verifiedBiz = {
    ...baseBiz,
    isPublicStorefront: true,
    streetAddress: '9 Purani Bazar',
    postalCode: '209801',
    googleMapsShareUrl: 'https://maps.app.goo.gl/exampleVerified',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    openingHours: { opens: '10:00', closes: '20:00' },
    email: 'owner-verified@example.org'
  };
  const page = renderContactPage({ biz: verifiedBiz, basePath: '/' });
  const html = renderLayout({ biz: verifiedBiz, origin: 'https://verified.example', basePath: '/', ...page });
  assert.ok(html.includes('9 Purani Bazar'), 'Verified streetAddress renders when isPublicStorefront=true');
  assert.ok(html.includes('209801'), 'Verified postalCode renders');
  assert.ok(html.includes('https://maps.app.goo.gl/exampleVerified'), 'Verified Google Maps share link renders');
  assert.ok(html.includes('mailto:owner-verified@example.org'), 'Verified email renders');
  assert.ok(html.includes('"ElectronicsStore"'), 'Schema upgrades to ElectronicsStore when storefront confirmed');
  console.log('[PASS] Single data/business.json edit propagates to contact HTML, directions, email, hours, and schema');
}

async function verifyBuiltSite(origin, basePath) {
  // Build with exact SITE_URL
  runBuild({ SITE_URL: `${origin}${basePath}` });

  const products = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/products.json'), 'utf8'));
  assert.equal(products.length, 113, 'Must preserve all 113 CP PLUS models');
  const uniqueCategories = new Set(products.map((p) => p.mainCategory));
  assert.equal(uniqueCategories.size, 9, 'Must preserve all 9 categories');

  const srv = createStaticServer(DIST, basePath);
  await new Promise((resolve) => srv.listen(0, '127.0.0.1', resolve));
  const port = srv.address().port;
  const liveOrigin = `http://127.0.0.1:${port}`;
  const liveRoot = `${liveOrigin}${basePath}`;

  try {
    // 1. Check robots.txt & sitemap.xml
    const robotsResp = await fetch(`${liveRoot}robots.txt`);
    assert.equal(robotsResp.status, 200, 'robots.txt must return 200');
    const robotsTxt = await robotsResp.text();
    assert.ok(robotsTxt.includes('User-agent: Googlebot'), 'robots.txt must cover Googlebot');
    assert.ok(robotsTxt.includes('User-agent: Bingbot'), 'robots.txt must cover Bingbot');
    assert.ok(robotsTxt.includes('User-agent: OAI-SearchBot'), 'robots.txt must cover OAI-SearchBot');
    assert.ok(robotsTxt.includes('User-agent: GPTBot'), 'robots.txt must define GPTBot separately');
    assert.ok(robotsTxt.includes(`Sitemap: ${origin}${basePath}sitemap.xml`), 'robots.txt must point to absolute sitemap URL');

    const smResp = await fetch(`${liveRoot}sitemap.xml`);
    assert.equal(smResp.status, 200, 'sitemap.xml must return 200');
    const smXml = await smResp.text();
    const locs = [...smXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const imageLocs = [...smXml.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map((m) => m[1]);
    assert.equal(locs.length, 28, 'sitemap.xml must contain exactly 28 canonical indexable URLs');
    assert.equal(new Set(locs).size, locs.length, 'sitemap.xml must have zero duplicate URLs');
    assert.ok(locs.every((u) => !u.includes('?') && !u.includes('404')), 'sitemap.xml must not contain query filters or 404');
    assert.ok(imageLocs.length >= 130, `sitemap.xml must include verified <image:loc> entries (got ${imageLocs.length})`);
    for (const imgU of new Set(imageLocs)) {
      assert.ok(imgU.startsWith(`${origin}${basePath}`), `Image sitemap URL matches base origin: ${imgU}`);
      const imgFetch = await fetch(`${liveOrigin}${imgU.slice(origin.length)}`);
      assert.equal(imgFetch.status, 200, `Sitemap image returns 200 OK: ${imgU}`);
    }
    assert.ok(!fs.existsSync(path.join(DIST, 'keyword-map.csv')), 'keyword-map.csv must stay outside dist/ build');
    const kmCsv = fs.readFileSync(path.join(ROOT, 'keyword-map.csv'), 'utf8').trim().split(/\r?\n/);
    assert.equal(kmCsv[0], 'query,intent,area,target_url,priority,verification_status,impressions,clicks,leads', 'keyword-map.csv header match');

    // 2. Check all 27 pages + 404
    const seenTitles = new Set();
    const seenDescs = new Set();
    const assetPathsToCheck = new Set();
    const checkedInternalPaths = new Set();

    const forbiddenStrings = [
      'Authorised Partner',
      'Official Service Centre',
      '2 Years Brand Warranty',
      '2 Years Official Brand Warranty',
      '1 Year on-site',
      '24x7',
      '9:30 AM',
      '8:30 PM',
      '15 से 25 दिन',
      '₹'
    ];
    const currentBiz = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/business.json'), 'utf8'));
    const currentSiteCfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/site.json'), 'utf8'));

    for (const expectedCanonical of locs) {
      assert.ok(expectedCanonical.startsWith(`${origin}${basePath}`), `Canonical prefix match: ${expectedCanonical}`);
      const rel = expectedCanonical.slice(`${origin}${basePath}`.length);
      const fetchUrl = `${liveRoot}${rel}`;
      const r = await fetch(fetchUrl);
      assert.equal(r.status, 200, `Page 200 OK: ${fetchUrl}`);
      const html = await r.text();

      assert.ok(!html.includes('javascript:'), `No javascript: href/code in ${rel}`);
      assert.ok(!/&#x[0-9a-f]+;/i.test(html), `No raw hex HTML entity strings like &#x2B; in ${rel}`);

      for (const bad of forbiddenStrings) {
        assert.ok(!html.includes(bad), `Forbidden unverified claim "${bad}" found in ${rel}`);
      }

      const $ = cheerio.load(html);
      assert.equal($('html').attr('lang'), 'hi', `lang="hi" on ${rel}`);

      const viewport = $('meta[name="viewport"]').attr('content') || '';
      assert.ok(!viewport.includes('user-scalable=no') && !viewport.includes('maximum-scale=1'), `Mobile zoom enabled on ${rel}`);

      const title = $('title').text().trim();
      const desc = $('meta[name="description"]').attr('content') || '';
      assert.equal($('meta[name="keywords"]').length, 0, `No meta keywords tag allowed on ${rel}`);
      assert.ok(title.length > 10, `Title non-empty on ${rel}`);
      assert.ok(desc.length > 40, `Description non-empty on ${rel}`);
      assert.ok(!seenTitles.has(title), `Unique title on ${rel}: ${title}`);
      assert.ok(!seenDescs.has(desc), `Unique description on ${rel}`);
      seenTitles.add(title);
      seenDescs.add(desc);

      assert.equal($('h1').length, 1, `Exactly one H1 on ${rel}`);
      if ($('main h3').length > 0) {
        assert.ok($('main h2').length >= 1, `Heading hierarchy check: ${rel} has <h3> without any <h2>`);
      }
      if (rel.startsWith('products/')) {
        assert.ok(title.length <= 65, `Product title concise (<=65 chars) on ${rel}: "${title}" (${title.length})`);
        assert.ok(desc.length <= 165, `Product meta description concise (<=165 chars) on ${rel}: (${desc.length})`);
      }
      if (currentBiz.isPublicStorefront === true && currentBiz.streetAddress) {
        assert.ok(html.includes(currentBiz.streetAddress), `Storefront streetAddress rendered on ${rel}`);
        assert.ok(html.includes(currentBiz.email), `Verified email rendered on ${rel}`);
        assert.ok(html.includes('"ElectronicsStore"'), `ElectronicsStore JSON-LD present on ${rel}`);
      }
      if (currentSiteCfg.googleSiteVerification) {
        assert.equal(
          $('meta[name="google-site-verification"]').attr('content'),
          currentSiteCfg.googleSiteVerification,
          `Google Search Console verification meta tag matches on ${rel}`
        );
      }
      if (currentSiteCfg.bingSiteVerification) {
        assert.equal(
          $('meta[name="msvalidate.01"]').attr('content'),
          currentSiteCfg.bingSiteVerification,
          `Bing Webmaster verification meta tag matches on ${rel}`
        );
      }
      assert.equal($('link[rel="canonical"]').attr('href'), expectedCanonical, `Canonical matches on ${rel}`);
      assert.equal($('meta[property="og:url"]').attr('content'), expectedCanonical, `og:url matches on ${rel}`);
      assert.equal($('meta[property="og:image"]').attr('content'), `${origin}${basePath}assets/images/og-share.png`, `og:image matches on ${rel}`);
      assert.equal($('meta[name="twitter:card"]').attr('content'), 'summary_large_image', `Twitter card on ${rel}`);

      // Verify #home target exists
      assert.equal($('#home').length, 1, `#home target exists on ${rel}`);

      // Verify JSON-LD parses cleanly
      const ldScripts = $('script[type="application/ld+json"]');
      assert.ok(ldScripts.length >= 1, `JSON-LD present on ${rel}`);
      ldScripts.each((_, el) => {
        const parsed = JSON.parse($(el).text());
        assert.ok(parsed['@graph'] || parsed['@type'], `Valid JSON-LD object on ${rel}`);
      });

      // Verify tel: and wa.me links
      $('a[href]').each((_, el) => {
        const href = $(el).attr('href');
        if (href.startsWith('tel:')) {
          assert.equal(href, 'tel:+918090090051', `Exact tel:+918090090051 required (got ${href}) on ${rel}`);
        } else if (href.includes('wa.me/')) {
          assert.ok(href.startsWith('https://wa.me/918090090051?text='), `Exact wa.me format on ${rel}: ${href}`);
          const rawQ = href.split('?text=')[1];
          assert.ok(!rawQ.includes('%25'), `No double-encoding in WhatsApp URL on ${rel}: ${href}`);
          const decoded = decodeURIComponent(rawQ);
          assert.ok(!decoded.includes('8090090051'), `Shop phone must not be put inside customer message text: ${decoded}`);
          if (rel.startsWith('products/') && $(el).closest('main').length > 0) {
            const prodSlug = rel.replace(/^products\/|\/$/g, '');
            const prod = products.find((p) => p.slug === prodSlug);
            assert.ok(decoded.includes(prod.model), `Product main WhatsApp message must include SKU ${prod.model}`);
          }
        } else if (href.startsWith(basePath)) {
          const clean = href.split('#')[0];
          checkedInternalPaths.add(clean);
        }
      });

      // Collect local assets to verify HTTP 200
      $('link[href], script[src], img[src], source[srcset]').each((_, el) => {
        const attr = $(el).attr('href') || $(el).attr('src') || $(el).attr('srcset');
        if (attr && attr.startsWith(basePath) && !attr.endsWith('/') && !attr.endsWith('.html')) {
          assetPathsToCheck.add(attr);
        }
      });

      // Verify hero image is not lazy-loaded & Home exact metadata
      if (rel === '') {
        assert.equal(title, 'Home-Shop-CCTV-Systems-in-Unnao-Vijay-Electronics-unnao', 'Exact Home title required');
        assert.equal($('h1').text().trim(), 'उन्नाव में घर और दुकान के लिए CP PLUS कैमरा सेट', 'Exact Home H1 required');
        assert.equal(
          desc,
          'उन्नाव में 2, 4 या 8 कैमरों का सेट चुनें। कैमरे, DVR या NVR, हार्ड डिस्क, वायरिंग और फिटिंग का अलग-अलग खर्च पूछें। विजय इलेक्ट्रॉनिक्स 8090090051।',
          'Exact Home description required'
        );
        const bodyText = $('main').text();
        assert.ok(bodyText.includes('मेरे यहाँ कितने कैमरे लगेंगे?'), 'Home CTA 1 present');
        assert.ok(bodyText.includes('फिटिंग का खर्च पूछें'), 'Home CTA 2 present');
        const heroImg = $('#main-carousel .carousel-item.active img');
        assert.equal($('#main-carousel .carousel-item').length, 6, 'Animated hero carousel must preserve all 6 original banners');
        assert.equal(heroImg.attr('loading'), 'eager', 'Hero image must NOT be lazy-loaded');
        assert.ok(heroImg.attr('width') && heroImg.attr('height'), 'Hero image must specify width and height');
        assert.equal($('#trending-items .trending-item-card').length, 6, 'Home must preserve 6 Trending CP PLUS cards');
      }

      if (rel === 'service-areas/') {
        assert.equal(title, 'उन्नाव जिले में CCTV फिटिंग और सर्विस के क्षेत्र | विजय इलेक्ट्रॉनिक्स', 'Exact service-areas title');
        const areaBody = $('main').text();
        for (const nonUnnao of ['कानपुर', 'Kanpur', 'लखनऊ', 'Lucknow']) {
          assert.ok(!areaBody.includes(nonUnnao), `Must not list ${nonUnnao} inside Unnao district page`);
        }
        for (const reqArea of ['Unnao', 'Hasanganj', 'Safipur', 'Purwa', 'Bighapur', 'Bangarmau', 'Ganj Moradabad', 'Fatehpur Chaurasi', 'Miyanganj', 'Auras', 'Nawabganj', 'Asoha', 'Hilauli', 'Sumerpur', 'Bichia', 'Sikandarpur Sirausi', 'Sikandarpur Karan']) {
          assert.ok(areaBody.includes(reqArea), `service-areas page must list ${reqArea}`);
        }
        assert.ok(areaBody.includes('अपने गाँव या कस्बे का नाम WhatsApp पर भेजकर विजिट की उपलब्धता और खर्च पूछें'), 'District availability disclaimer CTA present');
        const ldText = $('script[type="application/ld+json"]').text();
        const ldParsed = JSON.parse(ldText);
        const svc = ldParsed['@graph'].find((n) => n['@type'] === 'Service');
        assert.equal(svc.areaServed.name, 'Unnao', 'Schema areaServed must stay strictly Unnao until other towns verified');
      }

      // Verify JS-off catalogue contains all 113 models
      if (rel === 'cp-plus-cameras/') {
        const fallbackText = $('#staticCatalogFallback').text();
        for (const p of products) {
          assert.ok(fallbackText.includes(p.model), `Static JS-off catalogue missing model ${p.model}`);
        }
      }
    }

    // 3. Verify all internal links & assets return 200
    for (const p of [...checkedInternalPaths, ...assetPathsToCheck]) {
      const targetUrl = `${liveOrigin}${p}`;
      const r = await fetch(targetUrl);
      assert.equal(r.status, 200, `Asset / internal path 200 OK: ${targetUrl}`);
    }

    // 4. Verify 404 returns 404 status with noindex
    const r404 = await fetch(`${liveRoot}non-existent-unnao-test-page/`);
    assert.equal(r404.status, 404, 'Missing page returns HTTP 404');
    const html404 = await r404.text();
    assert.ok(html404.includes('noindex'), '404 page has noindex');

    console.log(`[PASS] Static HTML, SEO, Schema, Sitemap, Robots, WhatsApp decoding, Assets & JS-off checks passed for basePath="${basePath}" (${locs.length} pages, ${assetPathsToCheck.size} assets)`);

    // 5. Run Headless Chrome / Playwright visual & responsive checks across 360, 390, 768, 1366px
    await new Promise((resolve, reject) => {
      const child = spawn('python', ['-u', path.join(ROOT, 'scripts/browser_check.py'), liveRoot], {
        cwd: ROOT,
        stdio: ['ignore', 'pipe', 'pipe']
      });
      let stdout = '';
      let stderr = '';
      child.stdout.on('data', (d) => { stdout += d.toString(); });
      child.stderr.on('data', (d) => { stderr += d.toString(); });
      child.on('close', (code) => {
        if (code === 0) {
          console.log(stdout.trim());
          resolve();
        } else {
          reject(new Error(`Playwright browser check failed (code ${code}):\n${stdout}\n${stderr}`));
        }
      });
      child.on('error', reject);
    });
  } finally {
    await new Promise((resolve) => srv.close(resolve));
  }
}

await testProductionGuard();
testConfigDrivenRebuild();
await verifyBuiltSite('http://127.0.0.1:4173', '/');
await verifyBuiltSite('http://127.0.0.1:4173', '/test-repo/');
await verifyBuiltSite('https://vijayelectronic.github.io', '/-Home-Shop-CCTV-Systems-in-Unnao-Vijay-Electronics-unnao/');
// Leave dist/ built cleanly in production mode using data/site.json confirmed URL
runBuild({}, ['--production']);
console.log('[ALL TESTS PASSED]');
