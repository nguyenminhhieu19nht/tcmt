from pathlib import Path
import tempfile,sys,zipfile
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as temp,sync_playwright() as p:
    url=(root/'index.html').as_uri()
    if len(sys.argv)>1:
        url=sys.argv[1]
        if url.endswith('.zip'):
            with zipfile.ZipFile(url) as z:z.extractall(temp)
            url=(Path(temp)/'index.html').as_uri()
    browser=p.chromium.launch(channel='msedge')
    ctx=browser.new_context(offline=url.startswith('file:'),viewport={'width':390,'height':844})
    t=ctx.new_page();errors=[];t.set_default_timeout(5000)
    t.on('pageerror',lambda e:errors.append(str(e)))
    t.on('dialog',lambda d:d.accept())
    t.goto(url);assert t.locator('.card').count()==8,errors
    if t.is_visible('#analytics-consent'):t.click('[data-analytics-consent=no]')
    t.click('nav [data-go=library]');assert t.locator('.answer-key').count()==244
    t.fill('#library-search','mips12');assert 'Đáp án X' in t.inner_text('.key')
    t.click('[data-feedback=mips12]');assert 'mips12' in t.inner_text('#feedback-context')
    t.keyboard.press('Escape');t.click('[data-term="0"]');assert t.locator('.source-line').count()==256
    assert t.evaluate('document.body.scrollWidth<=innerWidth')
    t.click('[data-term="1"]');t.click('nav [data-go=home]')
    assert t.evaluate('document.body.scrollWidth<=innerWidth')
    t.click('[data-act=quick]');t.click('[data-act=star]');t.click('[data-a="4"]');assert t.locator('#feedback').is_visible()
    t.reload();t.click('[data-act=resume]');assert t.locator('#feedback').is_visible()
    t.click('nav [data-go=report]');assert '1 câu đã lưu' in t.inner_text('main')
    t.click('nav [data-go=exam]');t.click('[data-exam="45"]');assert t.evaluate('run.ids.length===45 && new Set(run.ids).size===45')
    t.click('[data-a="0"]');t.click('[data-a="1"]');assert not t.locator('#feedback').count()
    t.click('nav [data-go=home]');t.evaluate('db.run.end=Date.now()-1;save()');t.reload();assert 'Đã hết giờ' in t.inner_text('main')
    t.click('[data-index="0"]');assert t.locator('#feedback').count()==1
    t.click('nav [data-go=exam]');t.click('[data-term="0"]');t.click('[data-exam="30"]');assert t.evaluate('run.ids.length===30 && run.ids.every(id=>byId.get(id).c<=6)')
    t.evaluate('run.ids.forEach((id,i)=>run.answers[i]=byId.get(id).a)');t.click('[data-act=finish]');assert '30/30' in t.inner_text('main')
    t.click('nav [data-tool=logic]');t.click('#tool [data-lab=b]');assert 'Y = 1' in t.inner_text('#tool')
    t.click('#mini');t.click('#full');t.click('#full');t.click('#close')
    t.click('nav [data-tool=mars]');t.locator('#tool .board button').nth(1).click();assert 'RAM[1028] = 8' in t.inner_text('#tool pre')
    t.fill('#tool textarea','li $t0, 4\nloop: addi $t0, $t0, -1\nbne $t0, $zero, loop');t.locator('#tool .board button').nth(1).click();assert '$t0 = 0' in t.inner_text('#tool pre');t.click('#close')
    t.click('header [data-go=settings]');t.check('[data-pref=dark]');t.click('#dismiss');assert t.evaluate('document.documentElement.classList.contains("dark")')
    print('Quick practice, resume, bookmarks, 45/30 exams, timing, labs, theme OK')
    tested=t.evaluate('''()=>{let n=0;review=true;for(const q of bank){
      if(!q.ref||!q.e||q.d.length!==5||q.d.some(x=>!x)||q.o.length!==4)throw Error(q.id);
      run={ids:[q.id],i:0,answers:{0:q.a},orders:[[3,0,1,2,4]]};quiz();
      if(!document.querySelector('.lab .board')||document.body.scrollWidth>innerWidth||!document.querySelector('.source-line').textContent.includes(q.ref))throw Error('layout '+q.id);
      const link=document.querySelector('article > .source-line:last-child a');
      if(!link||link.target!=='_blank'||link.hash!=='#page='+pdfPages.get(q.id))throw Error('PDF link '+q.id);
      for(let i=0;i<5;i++){let html=feedback(q,i,run.orders[0]);if(!html.includes(q.e)||!html.includes(q.d[i])||html.includes('undefined'))throw Error(q.id+' '+i);n++}
    }return n}''')
    assert not errors,errors
    print(tested,'feedback paths OK',url[:15]);browser.close()
