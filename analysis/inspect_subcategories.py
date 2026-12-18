import json

with open('analysis/resultList.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for item in data.get('webmenumodel', []):
    print("-----------------------------------------")
    print(f"MAIN CAT: {item.get('categoryname')} (ID: {item.get('categoryid')})")
    childs = item.get('childcategorymodel', [])
    for c in childs:
        subchilds = c.get('childcategorymodel', [])
        print(f"   -> SUB: {c.get('categoryname')} (ID: {c.get('categoryid')}, URL: {c.get('seourl')}) - subchildren: {len(subchilds)}")
        for sc in subchilds:
            print(f"        * {sc.get('categoryname')} ({sc.get('seourl')})")
