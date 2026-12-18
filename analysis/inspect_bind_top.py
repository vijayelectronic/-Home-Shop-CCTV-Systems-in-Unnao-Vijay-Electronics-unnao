with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

idx = html.find('function BindTopCategory')
if idx != -1:
    print(html[idx:idx+2500])
