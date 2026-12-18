import re

with open('cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

title_m = re.search(r'<title>(.*?)</title>', html, re.I | re.S)
print('TITLE:', title_m.group(1).strip() if title_m else 'None')

meta_tags = re.findall(r'<meta[^>]+(?:name|property)=["\']([^"\']+)["\'][^>]+content=["\']([^"\']*)["\']', html, re.I)
print("\n--- Meta Tags ---")
for k, v in meta_tags[:10]:
    print(f"{k}: {v}")

print('\n--- Headings ---')
headings = re.findall(r'<(h[1-4])[^>]*>(.*?)</\1>', html, re.I | re.S)
for htag, hcontent in headings[:30]:
    clean_h = re.sub(r'<[^>]+>', ' ', hcontent)
    clean_h = ' '.join(clean_h.split())
    if clean_h:
        print(f'[{htag}] {clean_h}')

print('\n--- Navigation / Key Links ---')
menu_matches = re.findall(r'<a[^>]+href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', html, re.I | re.S)
seen = set()
for href, text in menu_matches:
    clean_text = re.sub(r'<[^>]+>', ' ', text)
    clean_text = ' '.join(clean_text.split())
    if 2 < len(clean_text) < 45 and clean_text not in seen:
        seen.add(clean_text)
        print(f'{clean_text} -> {href}')
    if len(seen) > 40:
        break

# Look for CSS stylesheets
print('\n--- Stylesheets ---')
css = re.findall(r'<link[^>]+href=["\']([^"\']+\.css[^"\']*)["\']', html, re.I)
for c in set(css):
    print('CSS:', c)

# Look for image assets
print('\n--- Key Images ---')
images = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', html, re.I)
for img in set(images[:30]):
    print('IMG:', img)
