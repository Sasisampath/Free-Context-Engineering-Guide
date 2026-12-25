"""Optional local production smoke test. Requires Python Playwright and Chromium.
Run from any directory: CHROMIUM_EXECUTABLE=/path/to/chromium python tests/browser_review.py
"""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import threading, os, re, json
from playwright.sync_api import sync_playwright, expect
root=Path(__file__).resolve().parents[1]
assert (root/'out'/'index.html').exists(), 'Run npm run build first'
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root/'out')))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}'
with sync_playwright() as p:
    opts={'headless':True,'args':['--no-sandbox','--disable-dev-shm-usage','--no-proxy-server']}
    if os.environ.get('CHROMIUM_EXECUTABLE'): opts['executable_path']=os.environ['CHROMIUM_EXECUTABLE']
    browser=p.chromium.launch(**opts)
    context=browser.new_context(accept_downloads=True,device_scale_factor=1)
    page=context.new_page();errors=[];bad=[];external=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('response',lambda r:bad.append(f'{r.status}: {r.url}') if r.status>=400 else None)
    page.on('request',lambda r: external.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
    root.joinpath('screenshots').mkdir(exist_ok=True)
    for width,height,label in [(320,800,'mobile320'),(390,844,'mobile'),(768,900,'tablet'),(1440,950,'desktop')]:
        page.set_viewport_size({'width':width,'height':height})
        assert page.goto(url+'/',wait_until='networkidle').status==200
        page.evaluate('''async()=>{await document.fonts.ready; for(const img of document.images){img.loading='eager'; try{await img.decode()}catch{}}}''')
        state=page.evaluate('''() => ({width:document.documentElement.scrollWidth, viewport:innerWidth, badImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),font:document.fonts.check('16px Inter')})''')
        assert state['width']==width and not state['badImages'] and state['font'],(width,state)
        assert page.locator('h1').count()==1 and page.locator('meta[name=robots]').get_attribute('content')=='noindex, nofollow'
        missing=page.evaluate('''() => [...document.querySelectorAll('a[href^="#"]')].map(a=>a.hash).filter(h=>h.length>1&&!document.getElementById(h.slice(1)))''')
        assert not missing, missing
        if label in ['desktop','mobile','mobile320']:
            page.screenshot(path=str(root/'screenshots'/f'JazzHQ-Context-{label}-hero.png'),animations='disabled')
        if label in ['desktop','mobile']:
            page.screenshot(path=str(root/'screenshots'/f'JazzHQ-Context-{label}-full.png'),full_page=True,animations='disabled')
        if width==390:
            page.get_by_role('button',name='Open navigation').click()
            expect(page.get_by_role('navigation',name='Mobile navigation')).to_be_visible()
            page.get_by_role('navigation',name='Mobile navigation').get_by_text('Playground').click()
            expect(page.get_by_role('button',name='Open navigation')).to_be_visible()
    print('PASS: actual production export at 320, 390, 768 and 1440; font/logo/anchors/noindex')
    page.locator('#playground').scroll_into_view_if_needed()
    expect(page.locator('.improved .email-head')).to_contain_text('0 / 6 selected')
    baseline=page.locator('.baseline .email-body').inner_text()
    expect(page.locator('.improved .email-body')).to_have_text(baseline)
    options=page.locator('.switches input[type=checkbox]')
    for option in options.all():
        option.check()
    expect(page.locator('.improved .email-head')).to_contain_text('6 / 6 selected')
    for phrase in ['Maya','last Thursday','Atlas Desk','onboarding disruption','Thanks,','20-minute conversation']:
        expect(page.locator('.improved .email-body')).to_contain_text(phrase)
    for width,label in [(1440,'desktop'),(390,'mobile')]:
        page.set_viewport_size({'width':width,'height':900})
        page.locator('.playground').screenshot(path=str(root/'screenshots'/f'JazzHQ-Context-{label}-playground.png'),animations='disabled')
    page.get_by_role('button',name='Reset',exact=True).click()
    expect(page.locator('.improved .email-head')).to_contain_text('0 / 6 selected')
    page.get_by_role('button',name='Add all six').click()
    expect(page.locator('.improved .email-head')).to_contain_text('6 / 6 selected')
    for cb in page.locator('.check-panel input[type=checkbox]').all():cb.check()
    expect(page.locator('.check-percent')).to_have_text('100%')
    page.get_by_role('button',name='Reset checklist').click()
    expect(page.locator('.check-percent')).to_have_text('0%')
    page.locator('.check-panel input').first.check()
    page.reload(wait_until='networkidle')
    expect(page.locator('.check-percent')).to_have_text('0%')
    expect(page.locator('.improved .email-head')).to_contain_text('0 / 6 selected')
    page.locator('.faq-list summary').first.click()
    assert page.locator('.faq-list details').first.get_attribute('open') is not None
    links=page.locator('a[download]')
    assert links.count()==2
    for link in links.all():
        href=link.get_attribute('href')
        payload=(root/'out'/href.lstrip('/')).read_bytes()
        assert payload.startswith(b'PK') and context.request.get(url+href).body()==payload
    with page.expect_download() as event:links.first.click()
    assert Path(event.value.path()).read_bytes()==payload
    clubs=page.locator('a[href^="https://docs.google.com/forms/"]')
    assert clubs.count()>=2
    for link in clubs.all():
        assert link.get_attribute('target')=='_blank' and 'noopener' in link.get_attribute('rel')
    assert not errors and not bad and not external,(errors,bad,external)
    assert not context.cookies() and page.evaluate('localStorage.length+sessionStorage.length')==0
    print('PASS: six toggles, add all, reset, nine checklist items, refresh, FAQ, mobile nav, exact ZIP download, external CTA attributes.')
    print(json.dumps({'page_errors':len(errors),'http_errors':len(bad),'third_party_requests':len(external),'cookies':len(context.cookies())}))
    browser.close()
server.shutdown()
