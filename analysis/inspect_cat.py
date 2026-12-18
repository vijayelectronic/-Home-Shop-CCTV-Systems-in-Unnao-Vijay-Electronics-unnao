import re
import json

with open('analysis/cat_nvr.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

m = re.search(r'var\s+resultList\s*=\s*(\{.*?\});', html, re.S)
if m:
    data = json.loads(m.group(1))
    print("Keys in cat_nvr resultList:", list(data.keys()))
    for k in data.keys():
        val = data[k]
        if isinstance(val, list):
            print(f"  {k}: {len(val)} items")
            if val and isinstance(val[0], dict):
                print(f"     Sample item keys: {list(val[0].keys())}")
                print(f"     Sample item: model={val[0].get('modelnumber')}, title={val[0].get('producttitle') or val[0].get('title')}, img={val[0].get('smallimage') or val[0].get('smallimagepath')}")
