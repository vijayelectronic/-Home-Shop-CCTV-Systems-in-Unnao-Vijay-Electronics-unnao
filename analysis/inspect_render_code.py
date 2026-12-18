with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

idx = html.find('var resultList =')
if idx != -1:
    end_script = html.find('</script>', idx)
    script_content = html[idx:end_script]
    print("Script content total length:", len(script_content))
    # Find where the JS code starts after resultList JSON
    # Usually 'var resultList = {...};'
    semi_idx = script_content.find(';\r\n', 800000)
    if semi_idx == -1:
        semi_idx = script_content.find(';\n', 800000)
    if semi_idx != -1:
        print("Code after resultList JSON (length:", len(script_content[semi_idx:]), "):")
        print(script_content[semi_idx:semi_idx+2500])
