import re

with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

# Let's inspect the exact lines from top-nav to footer
# Find top-nav start
tn_start = html.find('id="top-nav"')
hdr_start = html.find('id="header"')
sld_start = html.find('id="slider"')
prom_start = html.find('id="promotions"')
trend_start = html.find('id="trending-items"')
mob_start = html.find('id="mobile-list"')
sol_start = html.find('id="Solutions-items"')
pol_start = html.find('id="policy"')
ftr_start = html.find('id="footer"')

print(f"Indices: tn={tn_start}, hdr={hdr_start}, sld={sld_start}, prom={prom_start}, trend={trend_start}, mob={mob_start}, sol={sol_start}, pol={pol_start}, ftr={ftr_start}")

# Print snippet of promotions section (where categories are)
if prom_start != -1 and trend_start != -1:
    print("\n--- PROMOTIONS SECTION SNIPPET ---")
    print(html[prom_start-20:prom_start+1500])

# Print snippet of trending items section
if trend_start != -1 and mob_start != -1:
    print("\n--- TRENDING ITEMS SECTION SNIPPET ---")
    print(html[trend_start-20:trend_start+1500])
