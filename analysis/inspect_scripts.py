import re

with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

scripts = re.findall(r'<script[^>]+src=["\']([^"\']+)["\']', html, re.I)
print('--- Scripts in cpplus_home.html ---')
for s in scripts:
    print(' ', s)

# Look for inline scripts
inline = re.findall(r'<script(?![^>]*src=)[^>]*>(.*?)</script>', html, re.I | re.S)
print(f'\nTotal inline scripts: {len(inline)}')
for idx, s in enumerate(inline):
    if len(s.strip()) > 50:
        print(f"\n[Inline Script {idx}] ({len(s)} chars):")
        lines = [line.strip() for line in s.split('\n') if line.strip()]
        for l in lines[:10]:
            print("   ", l[:120])
