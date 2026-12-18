from html.parser import HTMLParser

class HeroParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_banner = False
        self.banners = []

    def handle_starttag(self, tag, attrs):
        attr_dict = dict(attrs)
        classes = attr_dict.get('class', '')
        if 'banner' in classes or 'slider' in classes or 'carousel' in classes:
            self.in_banner = True
        if tag == 'img' and ('banner' in attr_dict.get('src', '').lower() or 'slider' in attr_dict.get('src', '').lower()):
            self.banners.append((attr_dict.get('src', ''), attr_dict.get('alt', '')))

parser = HeroParser()
with open('cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    parser.feed(f.read())

print("Banners found:")
for b in parser.banners:
    print(b)
