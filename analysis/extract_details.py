import re

with open('cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

print("--- Product Sections & Cards ---")
# Find product blocks or cards
cards = re.findall(r'<div[^>]+class=["\'][^"\']*(?:product|card|item|box)[^"\']*["\'][^>]*>(.*?)</div>', html, re.I | re.S)
print(f"Total potential cards: {len(cards)}")

# Search for banners
banners = re.findall(r'(https?://[^"\']+\.(?:png|jpg|jpeg|webp)|/[^"\']+\.(?:png|jpg|jpeg|webp))', html, re.I)
clean_banners = set()
for b in banners:
    if 'banner' in b.lower() or 'slider' in b.lower() or 'prodassets' in b.lower():
        clean_banners.add(b)

print(f"Found {len(clean_banners)} banners/prodassets:")
for b in list(clean_banners)[:15]:
    print(" ", b)

# Search for model numbers like CP-
models = re.findall(r'\b(CP-[A-Za-z0-9\-]+)\b', html)
print(f"\nFound {len(set(models))} unique CP- models:")
for m in sorted(list(set(models)))[:20]:
    print(" ", m)
