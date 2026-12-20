"""Chromium integration; native bridge mocked; ZIP parsed using Python stdlib."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys,io,zipfile,base64
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));js=(root/'www/js/app-alpha1.js').read_text();results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=js);p.wait_for_timeout(250);ev=p.evaluate;wait=p.wait_for_timeout
 def ok(name):
  assert not errors,errors;results.append(name);print('PASS',name,flush=True);Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))

 for lang in ['zh-CN','zh-TW','en','ja']:
  ev("lang=>{state.settings.language=lang;go('settings');openSettings55('about','about')}",lang);wait(100)
  assert ev("app.querySelector('.mj22-brand')?.textContent.includes('V1.26.0')"),lang
  p.locator('button[data-act=mj22changelog]').filter(visible=True).click();wait(100)
  assert ev("()=>{const host=overlay.querySelector('.changes78')||app.querySelector('.changes78');if(!host)return false;const rows=[...host.querySelectorAll(':scope>details')];return rows.slice(0,12).map(d=>d.querySelector('strong').textContent).join(',')===Array.from({length:12},(_,i)=>'V'+(112-i)).join(',')&&rows[0].open&&rows[0].querySelector('.current-label79')&&rows[0].querySelector('li').textContent===changelog81[0][2][uiLocale()][0] }"),lang
  ok('About and current changelog + historical sequence '+lang)
  ev("closeModal();window.supportUrls112=[];window.MJDataNative.openExternal=async ({url})=>{window.supportUrls112.push(url)}")
  assert ev("app.querySelector('.support-state84').textContent===tr('赞赏完全自愿，不影响任何功能的使用。')"),lang
  p.locator('button[data-act=support82]').filter(visible=True).click();wait(100)
  assert ev("supportUrls112.length===1&&supportUrls112[0]==='https://github.com/pl8225/MomentJournal/blob/HEAD/SUPPORT.md'"),lang
  assert not ev("!!overlay.querySelector('.modal')"),lang
  ok('Support opens external URL without modal '+lang)
 b.close()
