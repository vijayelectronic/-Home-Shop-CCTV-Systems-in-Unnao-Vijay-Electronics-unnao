with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

sld_start = html.find('<!-- BEGIN #slider -->')
sld_end = html.find('<!-- END #slider -->')
print("Slider length:", sld_end - sld_start)
sld_html = html[sld_start:sld_end+len('<!-- END #slider -->')]
print(sld_html[:3000])
