import re

with open('analysis/product_detail_nvr.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

# Find main sections, tabs, download links, user manuals
print("--- Product Title / Model ---")
title = re.search(r'<h1[^>]*>(.*?)</h1>', html, re.S)
if title:
    print("H1:", title.group(1).strip())

# Tabs in product detail page
tabs = re.findall(r'<li[^>]*>\s*<a[^>]+data-toggle=["\']tab["\'][^>]*>(.*?)</a>', html, re.S | re.I)
if not tabs:
    tabs = re.findall(r'<ul[^>]+class=["\']nav nav-tabs[^"\']*["\'][^>]*>(.*?)</ul>', html, re.S | re.I)
print("Tabs found:", tabs)

# Check for "User Manual", "Manual", "Datasheet", "Download", "Specification"
downloads = re.findall(r'<a[^>]+href=["\']([^"\']*(?:pdf|manual|download|datasheet|firmware)[^"\']*)["\'][^>]*>(.*?)</a>', html, re.I | re.S)
print(f"\nFound {len(downloads)} download links:")
for href, txt in downloads[:15]:
    clean = re.sub(r'<[^>]+>', ' ', txt).strip()
    clean = ' '.join(clean.split())
    print(f"  {clean} -> {href}")

# Let's inspect tab-content or sections
tab_content = re.search(r'<div[^>]+class=["\']tab-content[^"\']*["\'][^>]*>(.*?)</div>\s*<!-- END tab-content -->', html, re.S | re.I)
if not tab_content:
    tab_content = re.search(r'<div[^>]+class=["\']tab-content[^"\']*["\'][^>]*>(.*?)<!-- (?:BEGIN|END)', html, re.S | re.I)

if tab_content:
    print("\n--- Tab Content Length:", len(tab_content.group(1)))
    # find tab-pane ids
    panes = re.findall(r'<div[^>]+id=["\']([^"\']+)["\'][^>]+class=["\']tab-pane[^"\']*["\']', tab_content.group(1))
    print("Tab Panes:", panes)
