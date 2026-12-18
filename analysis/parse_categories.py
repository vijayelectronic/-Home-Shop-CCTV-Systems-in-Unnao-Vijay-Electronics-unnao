import json

with open('analysis/resultList.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for item in data.get('webmenumodel', []):
    name = item.get('categoryname')
    catid = item.get('categoryid')
    children = item.get('children', [])
    print(f"\n==========================================")
    print(f"MAIN CATEGORY: {name} (ID: {catid}) - {len(children)} Subcategories")
    for ch in children:
        ch_name = ch.get('categoryname')
        ch_id = ch.get('categoryid')
        ch_sub = ch.get('children') or []
        print(f"   [SUB] {ch_name} (ID: {ch_id})")
        for sc in ch_sub:
            print(f"       * {sc.get('categoryname')} (ID: {sc.get('categoryid')})")
