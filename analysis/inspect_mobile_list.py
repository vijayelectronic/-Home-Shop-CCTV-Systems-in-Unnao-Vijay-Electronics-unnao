with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

mob_start = html.find('id="mobile-list"')
sol_start = html.find('id="Solutions-items"')
print(html[mob_start:mob_start+3000])
