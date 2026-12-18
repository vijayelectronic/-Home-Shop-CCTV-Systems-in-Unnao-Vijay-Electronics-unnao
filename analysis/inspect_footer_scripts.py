import re

with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

body_end = html[html.rfind('<script'):]
scripts = re.findall(r'<script[^>]+src=["\']([^"\']+)["\']', html)
print("Scripts:")
for s in scripts:
    print(" ", s)
