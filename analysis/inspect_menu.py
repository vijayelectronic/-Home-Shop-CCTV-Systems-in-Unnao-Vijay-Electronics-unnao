import json

with open('analysis/resultList.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

print("--- Web Menu Categories ---")
for item in data.get('webmenumodel', []):
    print(f"Cat ID: {item.get('categoryid')}, Parent: {item.get('parentid')}, Name: {item.get('categoryname')}, URL: {item.get('seourl')}")
    childs = item.get('childcategorymodel', [])
    if childs:
        print(f"   Children ({len(childs)}):")
        for c in childs[:5]:
            print(f"     - {c.get('categoryname')} ({c.get('seourl')})")

print("\n--- Trending Model Sample ---")
for p in data.get('trandingmodel', [])[:3]:
    print(f"Model: {p.get('modelno')}, Title: {p.get('title')}, Img: {p.get('smallimage')}")
    for k, v in list(p.items())[:10]:
        print(f"  {k}: {str(v)[:60]}")
