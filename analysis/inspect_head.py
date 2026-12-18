import re

with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

head_chunk = html[:html.find('</head>')]
links = re.findall(r'<link[^>]+>', head_chunk)
for l in links:
    print(l)
