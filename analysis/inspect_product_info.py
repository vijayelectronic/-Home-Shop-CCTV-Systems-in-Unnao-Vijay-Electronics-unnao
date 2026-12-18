with open('analysis/product_detail_nvr.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

p_info_start = html.find('class="product-info"')
print(html[p_info_start:p_info_start+3000])
