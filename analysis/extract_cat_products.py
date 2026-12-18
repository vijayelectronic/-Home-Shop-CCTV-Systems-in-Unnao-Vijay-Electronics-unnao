import glob
import re
import json
from html.parser import HTMLParser

class ProductExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.products = []
        self.current_img = None
        self.current_model = None
        self.current_title = None
        self.capture_title = False
        self.capture_model = False

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        classes = d.get('class', '')
        if tag == 'img' and '/product/' in d.get('src', ''):
            self.current_img = d.get('src', '')
        if (tag == 'h4' or tag == 'h5' or tag == 'h3') and ('title' in classes or 'product' in classes or 'name' in classes):
            self.capture_title = True
        if 'model' in classes:
            self.capture_model = True

    def handle_endtag(self, tag):
        if tag in ['h4', 'h5', 'h3']:
            self.capture_title = False
        self.capture_model = False

    def handle_data(self, data):
        txt = data.strip()
        if not txt:
            return
        if self.capture_model or (txt.startswith('CP-') and len(txt) < 35):
            self.current_model = txt
        elif self.capture_title or (self.current_model and not self.current_title and len(txt) > 3):
            self.current_title = txt
            if self.current_img and self.current_model:
                self.products.append({
                    'model': self.current_model,
                    'title': self.current_title,
                    'image': self.current_img
                })
                self.current_img = None
                self.current_model = None
                self.current_title = None

results = {}
for filepath in glob.glob('analysis/cat_*.html'):
    cat_key = filepath.replace('analysis\\cat_', '').replace('.html', '')
    with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
        html = f.read()

    # Also search by regex for products
    # CP Plus product cards have <div class="product-box"> or similar
    # Let's extract model and image pairs
    items = []
    # Pattern: image with /prodassets/product/... followed by model
    raw_blocks = re.findall(r'<img[^>]+src=["\']([^"\']+/prodassets/product/[^"\']+)["\'][^>]*>.*?<(?:h[3-5]|div|p)[^>]*>\s*(CP-[A-Za-z0-9\-]+|EZ-[A-Za-z0-9\-]+)\s*</(?:h[3-5]|div|p)>(?:.*?<(?:p|div|h[4-6])[^>]*>(.*?)</(?:p|div|h[4-6])>)?', html, re.S | re.I)
    for img, model, title in raw_blocks:
        clean_title = re.sub(r'<[^>]+>', '', title).strip() if title else ''
        items.append({
            'model': model.strip(),
            'title': clean_title or model.strip(),
            'image': img.strip()
        })
    results[cat_key] = items
    print(f"Category '{cat_key}': extracted {len(items)} products")

with open('analysis/extracted_products.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2)
