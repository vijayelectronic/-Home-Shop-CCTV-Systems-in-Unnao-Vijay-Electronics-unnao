import re

with open('analysis/nvr_4ch.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

# Match product block
blocks = re.findall(r'<div[^>]+class=["\'][^"\']*product-item[^"\']*["\'][^>]*>(.*?)</div>\s*</div>', html, re.S | re.I)
if not blocks:
    blocks = re.findall(r'<div[^>]+class=["\'][^"\']*col-[^"\']*["\'][^>]*>(.*?)</div>\s*</div>', html, re.S | re.I)

print(f"Blocks found: {len(blocks)}")
for b in blocks[:5]:
    m = re.search(r'(CP-[A-Za-z0-9\-]+)', b)
    if m:
        img = re.search(r'src=["\']([^"\']+)["\']', b)
        text = re.sub(r'<[^>]+>', ' ', b)
        text = ' '.join(text.split())
        print("Model:", m.group(1))
        print("Img:", img.group(1) if img else "None")
        print("Snippet:", text[:160])
        print("---")
