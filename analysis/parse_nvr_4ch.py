import re

with open('analysis/nvr_4ch.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

models = re.findall(r'<h4[^>]*class=["\']product-title[^"\']*["\'][^>]*>(.*?)</h4>', html, re.I | re.S)
if not models:
    models = re.findall(r'<h4[^>]*>(.*?)</h4>', html, re.I | re.S)

print("H4 elements in nvr_4ch.html:", len(models))
for m in models[:20]:
    clean = re.sub(r'<[^>]+>', '', m).strip()
    if clean:
        print("  ", clean)

# Find images with product
imgs = re.findall(r'<img[^>]+src=["\']([^"\']+/product/[^"\']+)["\']', html, re.I)
print("Product images:", len(imgs))
for img in imgs[:10]:
    print("  ", img)
