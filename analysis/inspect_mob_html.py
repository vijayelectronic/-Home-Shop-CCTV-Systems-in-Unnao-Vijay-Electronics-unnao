with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

mob_start = html.find('id="mobile-list"')
sol_start = html.find('id="Solutions-items"')
mob_html = html[mob_start-20:sol_start]
print("Mobile list length:", len(mob_html))
print(mob_html[:2500])
