with open('analysis/product_detail_nvr.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

p_info_start = html.find('class="product-info"')
tab_sec = html.find('class="product-tab"', p_info_start)
if tab_sec == -1:
    tab_sec = html.find('nav-tabs', p_info_start)
print("Tab section starts at:", tab_sec)
print(html[tab_sec-100:tab_sec+3500])
