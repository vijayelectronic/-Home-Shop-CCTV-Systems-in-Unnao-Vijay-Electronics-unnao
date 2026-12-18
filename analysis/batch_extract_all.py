import urllib.request
import re
import json

targets = [
    # NVR
    ('nvr', '4 Ch.', 'https://cpplusworld.com/products/nvr/4-ch'),
    ('nvr', '8 Ch.', 'https://cpplusworld.com/products/nvr/8-ch'),
    ('nvr', '16 Ch.', 'https://cpplusworld.com/products/nvr/16-ch'),
    ('nvr', '32 Ch.', 'https://cpplusworld.com/products/nvr/32-ch'),
    # DVR
    ('dvr', '4 Ch.', 'https://cpplusworld.com/products/dvr/4-ch'),
    ('dvr', '8 Ch.', 'https://cpplusworld.com/products/dvr/8-ch'),
    ('dvr', '16 Ch.', 'https://cpplusworld.com/products/dvr/16-ch'),
    # Network IP Camera
    ('ip', '2 MP', 'https://cpplusworld.com/products/network-camera/2-mp'),
    ('ip', '4 MP', 'https://cpplusworld.com/products/network-camera/4-mp'),
    ('ip', '5 MP', 'https://cpplusworld.com/products/network-camera/5-mp'),
    ('ip', '8 MP', 'https://cpplusworld.com/products/network-camera/8-mp'),
    # Analog HD
    ('analog', '2.4 MP', 'https://cpplusworld.com/products/analog-hd-camera/2-4-mp'),
    ('analog', '5 MP', 'https://cpplusworld.com/products/analog-hd-camera/5-mp'),
    # EzyHome
    ('ezyhome', 'ezyKam+', 'https://cpplusworld.com/products/ezyhome/ezykam'),
    ('ezyhome', 'Ezy 4G', 'https://cpplusworld.com/products/ezyhome/ezy4g'),
    # Speed Dome PTZ
    ('ptz', 'Network PTZ', 'https://cpplusworld.com/products/speed-dome/network'),
    # Video Door Phones
    ('vdp', 'Villa VDP', 'https://cpplusworld.com/products/video-door-phones/villa'),
    # Biometric Attendance
    ('attendance', 'Biometric', 'https://cpplusworld.com/products/time-attendence/biometric'),
    # Switches
    ('switches', 'PoE Switches', 'https://cpplusworld.com/products/switches/poe')
]

req_headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

all_products = []
seen_models = set()

for main_cat, sub_cat, url in targets:
    try:
        req = urllib.request.Request(url, headers=req_headers)
        with urllib.request.urlopen(req, timeout=8) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
            
            # Find all products on this page
            # Typically has: /prodassets/product/small/UUID.ext and model number
            # Let's find patterns like:
            # <div ...> ... <img src="...small/UUID.ext"> ... <h4>CP-...</h4> ... </div>
            cards = re.findall(r'<img[^>]+src=["\']([^"\']+/prodassets/product/[^"\']+)["\'][^>]*>.*?<(?:h[3-5]|div)[^>]*>\s*(CP-[A-Za-z0-9\-]+|EZ-[A-Za-z0-9\-]+)\s*</(?:h[3-5]|div)>(?:.*?<(?:p|div)[^>]*>(.*?)</(?:p|div)>)?', html, re.S | re.I)
            
            # If regex didn't catch the exact tag, find images and nearby models
            if not cards:
                # Find all images with product
                imgs = re.findall(r'src=["\']([^"\']+/prodassets/product/small/[^"\']+)["\']', html, re.I)
                models = re.findall(r'>\s*(CP-[A-Za-z0-9\-]+|EZ-[A-Za-z0-9\-]+)\s*<', html)
                for i in range(min(len(imgs), len(models))):
                    cards.append((imgs[i], models[i], ''))

            count = 0
            for img, model, title in cards:
                model = model.strip()
                if model in seen_models:
                    continue
                seen_models.add(model)
                clean_title = re.sub(r'<[^>]+>', '', title).strip() if title else ''
                all_products.append({
                    'mainCategory': main_cat,
                    'subCategory': sub_cat,
                    'model': model,
                    'title': clean_title or f"CP PLUS {model}",
                    'image': f"https://cpplusworld.com{img}" if img.startswith('/') else img,
                    'url': url
                })
                count += 1
            print(f"[{main_cat} > {sub_cat}] Extracted {count} products from {url}")
    except Exception as e:
        print(f"Error {url}: {e}")

print(f"\nTOTAL PRODUCTS EXTRACTED: {len(all_products)}")
with open('analysis/all_cpplus_products.json', 'w', encoding='utf-8') as f:
    json.dump(all_products, f, indent=2)
print("Saved to analysis/all_cpplus_products.json")
