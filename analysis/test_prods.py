# Generator script for Vijay Electronics CP PLUS Exact Clone Website
import json

with open('js/products_data.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Extract json from js/products_data.js
json_start = text.find('[')
json_end = text.rfind(']')
products = json.loads(text[json_start:json_end+1])
print(f"Loaded {len(products)} products from products_data.js")

# Check counts per category
from collections import Counter
counts = Counter([p['mainCategory'] for p in products])
print("Category counts:", counts)
