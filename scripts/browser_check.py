import sys
from playwright.sync_api import sync_playwright

base_url = sys.argv[1].rstrip('/') + '/'
viewports = [360, 390, 768, 1366]
pages_to_check = [
    '',
    'cctv-installation-unnao/',
    'cctv-repair-unnao/',
    'dvr-nvr-service/',
    'cctv-amc/',
    'cp-plus-cameras/',
    'products/cp-unr-4k2041-v4/',
    'service-areas/',
    'about/',
    'contact/',
    'privacy/'
]

with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',
        headless=True
    )
    context = browser.new_context()
    console_errors = []
    page_errors = []
    failed_requests = []

    for vp in viewports:
        page = context.new_page()
        page.set_default_timeout(15000)
        page.set_viewport_size({'width': vp, 'height': 800})
        page.on('console', lambda msg: console_errors.append(f'{vp}px: {msg.text}') if msg.type == 'error' else None)
        page.on('pageerror', lambda err: page_errors.append(f'{vp}px: {err}'))
        page.on('requestfailed', lambda req: failed_requests.append(f'{vp}px: {req.url} ({req.failure})'))

        for rel in pages_to_check:
            url = base_url + rel
            resp = page.goto(url, wait_until='load')
            assert resp and resp.status == 200, f'Expected 200 for {url}, got {resp.status if resp else None}'

            dims = page.evaluate('() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })')
            assert dims['sw'] <= dims['cw'], f'Horizontal overflow at {vp}px on {url}: scrollWidth={dims["sw"]} > clientWidth={dims["cw"]}'

            broken_imgs = page.evaluate('''() => {
                const imgs = [...document.querySelectorAll('img')];
                return imgs.filter(i => {
                    const st = getComputedStyle(i);
                    const hidden = i.closest('[hidden]') !== null || st.display === 'none';
                    return !hidden && i.loading !== 'lazy' && (!i.complete || i.naturalWidth === 0);
                }).map(i => i.src);
            }''')
            assert len(broken_imgs) == 0, f'Broken eager images at {vp}px on {url}: {broken_imgs}'

            if rel == '':
                cta_box = page.evaluate('''() => {
                    const call = document.querySelector('.ve-hero-ctas a[href^="tel:"]');
                    const wa = document.querySelector('.ve-hero-ctas a[href*="wa.me"]');
                    return {
                        callBottom: call ? call.getBoundingClientRect().bottom : 9999,
                        waBottom: wa ? wa.getBoundingClientRect().bottom : 9999
                    };
                }''')
                assert cta_box['callBottom'] <= 800 and cta_box['waBottom'] <= 800, f'Hero CTAs not above fold at {vp}px: {cta_box}'

        if vp in (360, 1366):
            page.goto(base_url + 'cp-plus-cameras/', wait_until='load')
            page.keyboard.press('Tab')
            focused_class = page.evaluate('() => document.activeElement?.className || ""')
            assert 'skip-link' in focused_class, f'First Tab on fresh page should reach skip-link, got {focused_class}'
            assert page.locator('#category-products-container .product-card-item').count() == 113, 'Expected 113 initial cards'
            assert not page.locator('#comparePanel').is_visible(), '#comparePanel must be hidden when 0 models selected'
            assert page.locator('button[data-toggle-compare="cp_1"]').count() == 1, 'Flagship cp_1 must support Compare'
            page.click('button[data-toggle-compare="cp_1"]')
            page.click('button[data-toggle-compare="cp_2"]')
            assert page.locator('#comparePanel').is_visible(), '#comparePanel must appear when models selected'
            page.click('#clearCompareBtn')
            assert not page.locator('#comparePanel').is_visible(), '#comparePanel must hide again after clearing'
            page.fill('#catalogSearchInput', 'CP-Z45Q')
            assert page.locator('#category-products-container .product-card-item').count() == 1, 'Search CP-Z45Q should match 1 card'
            page.click('button[data-open-modal="cp_86"]')
            assert page.locator('#productDetailModal.active').count() == 1, 'Modal should open'
            page.go_back(wait_until='load')
            page.wait_for_timeout(150)
            assert page.locator('#productDetailModal.active').count() == 0, 'Browser Back should close modal'
            page.click('button[data-open-modal="cp_86"]')
            assert page.locator('#productDetailModal.active').count() == 1, 'Modal should reopen'
            page.keyboard.press('Escape')
            assert page.locator('#productDetailModal.active').count() == 0, 'Escape key should close modal'

        if vp == 360:
            page.goto(base_url, wait_until='load')
            hdr_check = page.evaluate('''() => {
                const b = document.querySelector('.brand-header-box').getBoundingClientRect();
                const m = document.querySelector('#menuToggle').getBoundingClientRect();
                return { menuTop: m.top, brandBottom: b.bottom };
            }''')
            assert hdr_check['menuTop'] < hdr_check['brandBottom'], f'Menu toggle must stay on same row as brand at 360px: {hdr_check}'
            page.click('#menuToggle')
            assert page.locator('#mainNav.open').count() == 1, 'Mobile menu should open on toggle'
            page.goto(base_url + 'service-areas/', wait_until='load')
            col_count = page.evaluate('() => getComputedStyle(document.querySelector(".block-checklist")).columnCount')
            assert col_count == '1', f'Expected 1 column checklist at 360px, got {col_count}'

        if vp == 1366:
            page.goto(base_url, wait_until='load')
            nav_h = page.evaluate('() => document.querySelector(".nav-main-list")?.getBoundingClientRect().height || 999')
            assert nav_h <= 46, f'Header nav should fit cleanly without ugly multi-row wrap at 1366px (height={nav_h})'
            page.click('#carouselNextBtn')
            assert page.locator('#main-carousel .carousel-item').nth(1).evaluate('el => el.classList.contains("active")'), 'Carousel Next button should advance to slide 2'
            assert page.locator('#trending-items .trending-item-card').count() == 6, 'Home trending section should render 6 items'
            assert page.locator('#category-products-container .product-card-item').count() == 29, 'Home default BindTopCategory(4) should render 29 NVR models'
            page.goto(base_url + 'contact/', wait_until='load')
            page.fill('#qLocality', 'सिविल लाइंस')
            page.evaluate('() => { window.open = () => null; }')
            page.click('#whatsappQuoteForm button[type="submit"]')
            href = page.locator('#quoteGeneratedLink').get_attribute('href')
            assert href and href.startswith('https://wa.me/918090090051?text='), f'Unexpected generated WhatsApp link: {href}'

        print(f'  [Playwright] Verified {vp}px viewport cleanly', flush=True)
        page.close()

    # Verify core info, call and WhatsApp links work even with JavaScript disabled on mobile (360px)
    nojs_ctx = browser.new_context(java_script_enabled=False, viewport={'width': 360, 'height': 800})
    nojs_page = nojs_ctx.new_page()
    for rel in ['', 'cctv-installation-unnao/', 'service-areas/', 'cp-plus-cameras/', 'contact/']:
        r = nojs_page.goto(base_url + rel, wait_until='load')
        assert r and r.status == 200, f'No-JS 200 expected on {rel}'
        assert nojs_page.locator('a[href="tel:+918090090051"]').count() >= 1, f'No-JS tel link missing on {rel}'
        assert nojs_page.locator('a[href^="https://wa.me/918090090051?text="]').count() >= 1, f'No-JS WhatsApp link missing on {rel}'
        if rel == 'cp-plus-cameras/':
            assert nojs_page.locator('#staticCatalogFallback .product-card-item').count() == 113, 'No-JS fallback must show 113 products'
    nojs_ctx.close()
    print('  [Playwright] Verified JS-disabled mobile view (360px) core info, call & WhatsApp links cleanly', flush=True)

    assert len(console_errors) == 0, f'Console errors: {console_errors}'
    assert len(page_errors) == 0, f'Page errors: {page_errors}'
    assert len(failed_requests) == 0, f'Failed requests: {failed_requests}'

    # Dedicated 404 verification page (404 status expected for document, zero JS errors or failed CSS)
    p404 = context.new_page()
    p404_errors = []
    p404.on('pageerror', lambda err: p404_errors.append(str(err)))
    r404 = p404.goto(base_url + 'missing-route-check/', wait_until='load')
    assert r404 and r404.status == 404, f'Expected 404, got {r404.status if r404 else None}'
    assert '404' in p404.locator('h1').inner_text(), '404 heading visible'
    dims404 = p404.evaluate('() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })')
    assert dims404['sw'] <= dims404['cw'], 'No horizontal overflow on 404 page'
    assert len(p404_errors) == 0, f'404 page JS errors: {p404_errors}'
    p404.close()

    browser.close()

print(f'[PASS] Playwright headless Chrome verified {len(pages_to_check)} pages + 404 + interactive flows across {viewports}px at {base_url}', flush=True)
