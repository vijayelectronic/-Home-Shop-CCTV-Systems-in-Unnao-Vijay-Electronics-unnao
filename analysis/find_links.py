import re

with open('analysis/cat_nvr.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

# Search for /product/ or /products/
prod_links = re.findall(r'<a[^>]+href=["\']([^"\']*/products/[^"\']+)["\'][^>]*>(.*?)</a>', html, re.S | re.I)
print("Products links in cat_nvr.html:", len(prod_links))
for href, text in prod_links[:25]:
    clean_text = re.sub(r'<[^>]+>', ' ', text).strip()
    clean_text = ' '.join(clean_text.split())
    if clean_text:
        print(f"  {clean_text} -> {href}")
