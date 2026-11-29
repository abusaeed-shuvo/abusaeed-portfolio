import re, html, sys

h = open(sys.argv[1], encoding='utf-8', errors='ignore').read()
t = re.search(r'<title>(.*?)</title>', h, re.S)
print('TITLE:', html.unescape(t.group(1)).strip() if t else 'none')
d = re.search(r'name="description" content="(.*?)"', h)
print('DESC:', html.unescape(d.group(1)).strip()[:400] if d else 'none')
hs = re.findall(r'<h[123][^>]*>(.*?)</h[123]>', h, re.S)
print('HEADINGS:', [html.unescape(re.sub('<[^>]+>', '', x)).strip()[:90] for x in hs[:15]])
kw = ['cart', 'Cart', 'checkout', 'Checkout', 'order', 'Order', 'login', 'sign in', 'category',
      'product', 'কার্ট', 'অর্ডার', 'লগইন', 'ক্যাটেগরি', 'whatsapp', 'WhatsApp', 'bdt', '৳', 'price']
print('MARKERS:', {k: h.count(k) for k in kw if h.count(k) > 0})
body = re.sub(r'<script.*?</script>', '', h, flags=re.S)
body = re.sub(r'<style.*?</style>', '', body, flags=re.S)
body = re.sub(r'<[^>]+>', ' ', body)
body = html.unescape(re.sub(r'\s+', ' ', body)).strip()
print('TEXT[:900]:', body[:900])
