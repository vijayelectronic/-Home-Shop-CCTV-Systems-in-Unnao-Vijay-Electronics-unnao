from html.parser import HTMLParser

class AssetCollector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.categories = []
        self.products = []
        self.solutions = []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == 'img':
            src = d.get('src', '')
            alt = d.get('alt', '')
            if '/category/' in src:
                self.categories.append((src, alt))
            elif '/product' in src:
                self.products.append((src, alt))
            elif 'solution' in src:
                self.solutions.append((src, alt))

c = AssetCollector()
with open('cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    c.feed(f.read())

print("Categories:", len(c.categories))
for s, a in c.categories[:10]:
    print(f"Cat: {a} -> {s}")

print("\nProducts:", len(c.products))
for s, a in c.products[:10]:
    print(f"Prod: {a} -> {s}")

print("\nSolutions:", len(c.solutions))
for s, a in c.solutions[:10]:
    print(f"Sol: {a} -> {s}")
