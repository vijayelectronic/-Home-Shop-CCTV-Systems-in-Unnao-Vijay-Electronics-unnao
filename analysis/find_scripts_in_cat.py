import re

with open('analysis/cat_nvr.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

scripts = re.findall(r'<script[^>]*>(.*?)</script>', html, re.S | re.I)
print(f"Total scripts: {len(scripts)}")
for idx, s in enumerate(scripts):
    if 'resultList' in s or 'product' in s.lower() or 'model' in s.lower():
        print(f"Script {idx} has matches ({len(s)} chars):")
        for line in s.split('\n')[:8]:
            if line.strip():
                print("  ", line.strip()[:100])
