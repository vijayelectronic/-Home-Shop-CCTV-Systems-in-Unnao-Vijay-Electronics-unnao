import re

with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

# Let's inspect the body tag and its direct children
body_start = html.find('<body')
print("Body starts at:", body_start)
body_chunk = html[body_start:body_start+5000]

# Extract major section / container divs
divs = re.findall(r'<div[^>]+id=["\']([^"\']+)["\'][^>]*class=["\']([^"\']+)["\']', html)
print("Major containers with ID and Class:")
for i, c in divs:
    print(f"  id='{i}' class='{c}'")
