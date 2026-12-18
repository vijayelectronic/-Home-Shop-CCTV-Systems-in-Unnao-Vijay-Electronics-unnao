import urllib.request
import re

test_urls = [
    ('CP-UVR-1601F1V-I', 'https://cpplusworld.com/cp-uvr-1601f1v-i-'),
    ('CP-UNC-TA21L3C-LQ2', 'https://cpplusworld.com/cp-unc-ta21l3c-lq2'),
    ('CP-Z45Q', 'https://cpplusworld.com/cp-z45q')
]

for model, url in test_urls:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=10) as r:
            html = r.read().decode('utf-8', errors='ignore')
            ds = re.findall(r'href=["\']([^"\']*(?:datasheet|usermannual)[^"\']*)["\']', html, re.I)
            print(f"{model} -> found {len(ds)} links:")
            for l in ds:
                print("   ", l)
    except Exception as e:
        print(f"{model} failed: {e}")
