import re
import json

with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

# Inspect how top-nav and header are written
tn_match = re.search(r'(<!-- BEGIN #top-nav -->.*?<!-- END #top-nav -->)', html, re.S)
if not tn_match:
    tn_match = re.search(r'(<div[^>]+id=["\']top-nav["\'].*?</div>\s*<div[^>]+id=["\']header["\'])', html, re.S)

hdr_match = re.search(r'(<!-- BEGIN #header -->.*?<!-- END #header -->)', html, re.S)
if not hdr_match:
    hdr_match = re.search(r'(<div[^>]+id=["\']header["\'].*?</div>\s*<div[^>]+id=["\']slider["\'])', html, re.S)

sld_match = re.search(r'(<!-- BEGIN #slider -->.*?<!-- END #slider -->)', html, re.S)
prom_match = re.search(r'(<!-- BEGIN #promotions -->.*?<!-- END #promotions -->)', html, re.S)
trend_match = re.search(r'(<!-- BEGIN #trending-items -->.*?<!-- END #trending-items -->)', html, re.S)
mob_match = re.search(r'(<!-- BEGIN #Cameras -->.*?<!-- END #Cameras -->)', html, re.S)
sol_match = re.search(r'(<!-- BEGIN #Solution -->.*?<!-- END #Solution -->)', html, re.S)
pol_match = re.search(r'(<!-- BEGIN #policy -->.*?<!-- END #policy -->)', html, re.S)
ftr_match = re.search(r'(<!-- BEGIN #footer -->.*?<!-- END #footer-copyright -->)', html, re.S)

print("Top Nav:", bool(tn_match))
print("Header:", bool(hdr_match))
print("Slider:", bool(sld_match))
print("Promotions:", bool(prom_match))
print("Trending:", bool(trend_match))
print("Cameras/Mobile-list:", bool(mob_match))
print("Solutions:", bool(sol_match))
print("Policy:", bool(pol_match))
print("Footer:", bool(ftr_match))
