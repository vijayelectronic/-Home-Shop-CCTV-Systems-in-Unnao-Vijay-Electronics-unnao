from html.parser import HTMLParser

class ProdParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.items = []
        self.cur_img = None
        self.cur_title = None

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == 'img' and '/product/' in d.get('src', ''):
            self.cur_img = (d.get('src', ''), d.get('alt', ''))
        if tag == 'h4' or tag == 'h3' or tag == 'h5':
            self.in_h = True

    def handle_data(self, data):
        txt = data.strip()
        if txt and self.cur_img:
            self.items.append((self.cur_img, txt))
            self.cur_img = None

p = ProdParser()
with open('cpplus_ezyhome.html', 'r', encoding='utf-8', errors='ignore') as f:
    p.feed(f.read())

print("Ezyhome items found:", len(p.items))
for img, title in p.items[:15]:
    print(f"{title} -> {img[0]}")
