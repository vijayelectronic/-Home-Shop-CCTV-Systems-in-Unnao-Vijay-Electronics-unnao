with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

mob_start = html.find('id="mobile-list"')
det_start = html.find('class="category-detail"', mob_start)
print(html[det_start:det_start+2000])
