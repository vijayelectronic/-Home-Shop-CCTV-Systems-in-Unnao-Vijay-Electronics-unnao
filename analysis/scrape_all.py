import urllib.request
import re
import json

targets = [
    # NVR (All Channels)
    ('nvr', '4 Ch.', 'https://cpplusworld.com/products/nvr/4-ch'),
    ('nvr', '8 Ch.', 'https://cpplusworld.com/products/nvr/8-ch'),
    ('nvr', '16 Ch.', 'https://cpplusworld.com/products/nvr/16-ch'),
    ('nvr', '32 Ch.', 'https://cpplusworld.com/products/nvr/32-ch'),
    ('nvr', '64 Ch.', 'https://cpplusworld.com/products/nvr/64-ch'),
    
    # DVR (All Channels)
    ('dvr', '4 Ch.', 'https://cpplusworld.com/products/dvr/4-ch'),
    ('dvr', '8 Ch.', 'https://cpplusworld.com/products/dvr/8-ch'),
    ('dvr', '16 Ch.', 'https://cpplusworld.com/products/dvr/16-ch'),
    ('dvr', '32 Ch.', 'https://cpplusworld.com/products/dvr/32-ch'),
    
    # Network IP Camera (All MP)
    ('ip', '2 MP', 'https://cpplusworld.com/products/network-camera/2-mp'),
    ('ip', '4 MP', 'https://cpplusworld.com/products/network-camera/4-mp'),
    ('ip', '5 MP', 'https://cpplusworld.com/products/network-camera/5-mp'),
    ('ip', '8 MP', 'https://cpplusworld.com/products/network-camera/8-mp'),
    
    # Analog HD Camera (Cosmic & illumax)
    ('analog', '2.4 MP', 'https://cpplusworld.com/products/analog-hd-camera/2-4-mp'),
    ('analog', '5 MP', 'https://cpplusworld.com/products/analog-hd-camera/5-mp'),
    ('analog', 'illumax', 'https://cpplusworld.com/products/illumax/analog'),
    ('analog', 'Guard+', 'https://cpplusworld.com/products/guard-plus/analog'),
    
    # EzyHome (Wi-Fi 360 & 4G)
    ('ezyhome', 'Wi-Fi 360°', 'https://cpplusworld.com/products/ezyhome/ezykam'),
    ('ezyhome', '4G SIM Solar', 'https://cpplusworld.com/products/ezyhome/ezy4g'),
    
    # Speed Dome PTZ
    ('ptz', 'PTZ Network', 'https://cpplusworld.com/products/speed-dome/network'),
    
    # Video Door Phones
    ('vdp', 'Villa VDP', 'https://cpplusworld.com/products/video-door-phones/villa'),
    
    # Time & Attendance (Biometric)
    ('attendance', 'Biometric', 'https://cpplusworld.com/products/time-attendence/biometric'),
    
    # Switches & Accessories
    ('switches', 'PoE Switches', 'https://cpplusworld.com/products/switches/poe')
]

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

all_products = []
seen_models = set()

for main_cat, sub_cat, url in targets:
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=10) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
            
            # Find all product blocks using regex
            # <div class="item ..."> ... <img src="..." alt="CP-..." ...> ... <h4 class="item-title">...<strong>(MODEL)</strong>...</h4> ... <p class="item-desc">(DESC)</p>
            pattern = re.compile(
                r'<a[^>]+class=["\']item-image["\'][^>]*>\s*<img[^>]+src=["\']([^"\']+)["\'][^>]+alt=["\']([^"\']*)["\'][^>]*>.*?'
                r'<h4[^>]+class=["\']item-title["\'][^>]*>.*?<strong>(.*?)</strong>.*?</h4>.*?'
                r'<p[^>]+class=["\']item-desc["\'][^>]*>(.*?)</p>',
                re.S | re.I
            )
            
            matches = pattern.findall(html)
            count = 0
            for img, alt, model, desc in matches:
                clean_model = re.sub(r'<[^>]+>', '', model).strip()
                clean_desc = re.sub(r'<[^>]+>', '', desc).strip()
                clean_desc = ' '.join(clean_desc.split())
                
                if not clean_model:
                    clean_model = alt.strip()
                    
                if not clean_model or clean_model in seen_models:
                    continue
                    
                seen_models.add(clean_model)
                img_url = f"https://cpplusworld.com{img}" if img.startswith('/') else img
                
                all_products.append({
                    'id': f"prod_{len(all_products)+1}",
                    'mainCategory': main_cat,
                    'subCategory': sub_cat,
                    'model': clean_model,
                    'title': clean_desc or f"CP PLUS {clean_model}",
                    'image': img_url,
                    'url': url
                })
                count += 1
            print(f"[{main_cat} | {sub_cat}]: Found {count} items")
    except Exception as e:
        print(f"Failed {url}: {e}")

print(f"\nTotal real CP PLUS products scraped: {len(all_products)}")
with open('analysis/scraped_products.json', 'w', encoding='utf-8') as f:
    json.dump(all_products, f, indent=2)
