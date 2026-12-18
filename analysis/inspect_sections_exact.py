import re

# We don't have bs4, standard python parser
with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

# Let's extract:
# 1. Top nav
top_nav = re.search(r'(<div[^>]+id=["\']top-nav["\'][^>]*>.*?</div>\s*<!-- END #top-nav -->)', html, re.S)
if not top_nav:
    top_nav = re.search(r'(<div[^>]+id=["\']top-nav["\'][^>]*>.*?</div>\s*<div[^>]+id=["\']header["\'])', html, re.S)
print("Top Nav found:", bool(top_nav))

# 2. Header
header = re.search(r'(<div[^>]+id=["\']header["\'][^>]*>.*?</div>\s*<!-- END #header -->)', html, re.S)
if not header:
    header = re.search(r'(<div[^>]+id=["\']header["\'][^>]*>.*?</div>\s*<div[^>]+id=["\']slider["\'])', html, re.S)
print("Header found:", bool(header))

# 3. Slider
slider = re.search(r'(<div[^>]+id=["\']slider["\'][^>]*>.*?</div>\s*<!-- END #slider -->)', html, re.S)
if not slider:
    slider = re.search(r'(<div[^>]+id=["\']slider["\'][^>]*>.*?</div>\s*<div[^>]+id=["\']promotions["\'])', html, re.S)
print("Slider found:", bool(slider))

# 4. Promotions / Categories
promotions = re.search(r'(<div[^>]+id=["\']promotions["\'][^>]*>.*?</div>\s*<!-- END #promotions -->)', html, re.S)
if not promotions:
    promotions = re.search(r'(<div[^>]+id=["\']promotions["\'][^>]*>.*?</div>\s*<div[^>]+id=["\']trending-items["\'])', html, re.S)
print("Promotions found:", bool(promotions))

# 5. Trending Items
trending = re.search(r'(<div[^>]+id=["\']trending-items["\'][^>]*>.*?</div>\s*<!-- END #trending-items -->)', html, re.S)
if not trending:
    trending = re.search(r'(<div[^>]+id=["\']trending-items["\'][^>]*>.*?</div>\s*<div[^>]+id=["\']mobile-list["\'])', html, re.S)
print("Trending found:", bool(trending))

# 6. Solutions
solutions = re.search(r'(<div[^>]+id=["\']Solutions-items["\'][^>]*>.*?</div>\s*<!-- END #Solutions-items -->)', html, re.S)
if not solutions:
    solutions = re.search(r'(<div[^>]+id=["\']Solutions-items["\'][^>]*>.*?</div>\s*<div[^>]+id=["\']policy["\'])', html, re.S)
print("Solutions found:", bool(solutions))

# 7. Policy / Contact
policy = re.search(r'(<div[^>]+id=["\']policy["\'][^>]*>.*?</div>\s*<!-- END #policy -->)', html, re.S)
if not policy:
    policy = re.search(r'(<div[^>]+id=["\']policy["\'][^>]*>.*?</div>\s*<div[^>]+id=["\']subscribe["\'])', html, re.S)
print("Policy found:", bool(policy))

# 8. Footer
footer = re.search(r'(<div[^>]+id=["\']footer["\'][^>]*>.*?</div>\s*<div[^>]+id=["\']footer-copyright["\'][^>]*>.*?</div>)', html, re.S)
print("Footer found:", bool(footer))
