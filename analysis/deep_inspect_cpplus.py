import re

with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

# Find major landmarks: header, nav, main, sections, footer
landmarks = re.findall(r'<(header|nav|section|footer|main)[^>]*>', html, re.I)
print("Landmarks:", landmarks)

# Extract main headings (h1, h2, h3) with their surrounding container classes
headings_with_parents = re.findall(r'<div[^>]+class=["\']([^"\']+)["\'][^>]*>\s*<(h[1-4])[^>]*>(.*?)</\2>', html, re.S | re.I)
print("\n--- Headings and parent classes ---")
for cls, tag, txt in headings_with_parents[:25]:
    clean_txt = re.sub(r'<[^>]+>', ' ', txt).strip()
    clean_txt = ' '.join(clean_txt.split())
    if clean_txt:
        print(f"[{cls}] <{tag}>: {clean_txt[:90]}")

# Look at how the actual header / navbar is structured in cpplus_home.html
header_match = re.search(r'(<header[^>]*>.*?</header>)', html, re.S | re.I)
if header_match:
    print("\n--- Header Structure Length:", len(header_match.group(1)))
    # print sample lines
    lines = header_match.group(1).split('\n')
    for l in lines[:30]:
        if l.strip():
            print("  ", l.strip()[:100])
else:
    print("No <header> tag found, searching for navbar div")
    nav_match = re.search(r'(<div[^>]+class=["\'][^"\']*(?:navbar|header|top-header)[^"\']*["\'][^>]*>.*?</div>)', html, re.S | re.I)
    if nav_match:
        print("Found nav div:", nav_match.group(1)[:200])

# Look at how banners/slider are structured
slider_match = re.search(r'(<div[^>]+class=["\'][^"\']*(?:carousel|slider|banner)[^"\']*["\'][^>]*>.*?)<div[^>]+class=["\'](?:container|row)', html, re.S | re.I)
if slider_match:
    print("\n--- Slider snippet:\n", slider_match.group(1)[:300])
