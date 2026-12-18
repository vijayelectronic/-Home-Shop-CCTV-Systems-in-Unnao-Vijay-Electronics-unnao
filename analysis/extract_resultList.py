import re
import json

with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

m = re.search(r'var\s+resultList\s*=\s*(\{.*?\});\s*(?:var|function|\$\()', html, re.S)
if m:
    raw_json = m.group(1)
    print("Found resultList! Length:", len(raw_json))
    try:
        data = json.loads(raw_json)
        print("Keys in resultList:", list(data.keys()))
        for k in data.keys():
            v = data[k]
            if isinstance(v, list):
                print(f"  {k}: list of {len(v)} items")
            elif isinstance(v, dict):
                print(f"  {k}: dict with keys {list(v.keys())}")
            else:
                print(f"  {k}: {type(v)}")

        # Save extracted json for full inspection
        with open('analysis/resultList.json', 'w', encoding='utf-8') as out:
            json.dump(data, out, indent=2)
        print("Saved to analysis/resultList.json")
    except Exception as e:
        print("JSON parse error:", e)
        # Save raw anyway
        with open('analysis/resultList_raw.js', 'w', encoding='utf-8') as out:
            out.write(raw_json)
        print("Saved raw to analysis/resultList_raw.js")
else:
    print("resultList not matched by regex")
