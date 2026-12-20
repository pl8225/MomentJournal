"""Fresh and upgraded WebView fixtures. No device data or native secrets."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,os,json
mock=Path('tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',Path('www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^"]+"></script>','',html)
js=Path('www/js/app-alpha1.js').read_text()
errors=[];passed=[]
def boot(b,raw=None):
  p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,locale='zh-CN')
  p.on('pageerror',lambda ex:errors.append(str(ex)))
  p.set_content(html);p.add_script_tag(content=mock)
  if raw!=None:p.evaluate("s=>MJEncryptedStore253.setItem('momentJournal.v1',s)",raw)
  p.add_script_tag(content=js);p.wait_for_timeout(250)
  assert not errors,errors
  return p,p.evaluate
