with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

for marker in ['id="promotions"', 'id="mobile-list"', 'id="policy"', 'id="footer"']:
    idx = html.find(marker)
    print(f"Marker {marker} found at {idx}")
    if idx != -1:
        # print previous 100 chars
        print("  Prev 80 chars:", repr(html[max(0, idx-80):idx]))
