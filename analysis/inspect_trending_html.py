with open('analysis/cpplus_home.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

trend_start = html.find('<!-- BEGIN #trending-items -->')
trend_end = html.find('<!-- END #trending-items -->')
print("Trending length:", trend_end - trend_start)
trend_html = html[trend_start:trend_end+len('<!-- END #trending-items -->')]
print(trend_html[:2000])
