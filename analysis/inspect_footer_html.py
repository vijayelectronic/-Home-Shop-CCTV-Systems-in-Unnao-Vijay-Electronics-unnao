with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

pol_start = html.find('id="policy"')
ftr_start = html.find('id="footer"')
ftr_end = html.find('<!-- END #footer-copyright -->')

print("Policy html snippet:")
print(html[pol_start-20:pol_start+1500])

print("\nFooter html snippet:")
print(html[ftr_start-20:ftr_start+1500])
