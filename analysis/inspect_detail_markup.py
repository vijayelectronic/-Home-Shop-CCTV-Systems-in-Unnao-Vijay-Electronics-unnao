import re

with open('analysis/product_detail_nvr.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

# Let's inspect from <div class="product"> or <div id="product">
p_start = html.find('class="product')
if p_start == -1:
    p_start = html.find('class="page-header-cover')
if p_start == -1:
    p_start = html.find('class="item-info')
print("Product section starts around:", p_start)

# Print 3000 chars from p_start
print(html[p_start:p_start+3000])
