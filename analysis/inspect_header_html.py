with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

hdr_start = html.find('<!-- BEGIN #header -->')
hdr_end = html.find('<!-- END #header -->')
print("Header length:", hdr_end - hdr_start)
hdr_html = html[hdr_start:hdr_end+len('<!-- END #header -->')]
print(hdr_html[:2000])
