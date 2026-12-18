from html.parser import HTMLParser

class CPPlusParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.products = []
        self.current_tag = None
        self.current_attrs = {}
        self.current_text = []
        self.images = []
        self.banners = []

    def handle_starttag(self, tag, attrs):
        attr_dict = dict(attrs)
        self.current_tag = tag
        self.current_attrs = attr_dict
        if tag == 'img':
            src = attr_dict.get('src', '')
            alt = attr_dict.get('alt', '')
            if src:
                self.images.append((src, alt))
                if 'banner' in src.lower() or 'slider' in src.lower() or 'prodassets' in src.lower():
                    self.banners.append((src, alt))

    def handle_data(self, data):
        txt = data.strip()
        if txt and ('CP-' in txt or 'Camera' in txt or 'NVR' in txt or 'DVR' in txt):
            if len(txt) < 80:
                self.products.append(txt)

parser = CPPlusParser()
with open('cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    parser.feed(f.read())

print(f"Total banners found: {len(parser.banners)}")
for b, alt in parser.banners[:10]:
    print(f"Banner: {b} | Alt: {alt}")

print(f"\nTotal product mentions found: {len(parser.products)}")
seen = set()
for p in parser.products:
    if p not in seen:
        seen.add(p)
        print("Product/Text:", p)
    if len(seen) > 30:
        break
