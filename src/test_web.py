from pathlib import Path
import tempfile,sys,zipfile
from playwright.sync_api import sync_playwright, expect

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
    t.goto(url,timeout=30000);assert t.locator('.card').count()==8,errors
    if t.is_visible('#analytics-consent'):t.click('[data-analytics-consent=no]')
    t.click('nav [data-go=library]');assert t.locator('.answer-key').count()==244
    t.fill('#library-search','mips12')
    key_line=t.locator('#q-mips12 .key')
    key_line.scroll_into_view_if_needed()
    expect(key_line).to_contain_text('Đáp án X',use_inner_text=True)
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
    t.evaluate('localStorage.removeItem(key)');t.reload()
    t.click('.sprint-link')
    t.select_option('#remaining','5')
    for term in [0,1]:
        t.click(f'[data-term="{term}"]')
        for days in [1,2,3,4,5]:
            t.select_option('#days',str(days))
            assert t.locator('.day-block').count()==days
            assert t.evaluate('sprintPlan().blocks.flatMap(b=>b.questions).length')==[2,4,5,6,7][days-1]*(12 if term else 10)
            assert t.evaluate('''()=>{
              const {blocks,test}=sprintPlan(),qs=blocks.flatMap(b=>b.questions),all=qs.concat(test);
              return test.length===15 && new Set(all.map(q=>q.id)).size===all.length &&
                new Set(blocks.map(b=>b.day)).size===db.days && blocks.every(b=>b.day>=1) &&
                new Set(qs.map(q=>q.c)).size===chapterList().length &&
                all.every(q=>pool().includes(q)&&q.a!==4) && document.body.scrollWidth<=innerWidth;
            }''')
    t.select_option('#remaining','2');assert t.input_value('#days')=='2' and t.locator('#days option').count()==2
    t.select_option('#remaining','5');t.select_option('#days','1');t.select_option('#sprintMode','solo')
    t.reload();t.click('nav [data-go=sprint]')
    assert t.input_value('#days')=='1' and t.input_value('#remaining')=='5'
    t.click('.day-start');assert t.evaluate('run.ids.length===24') and not t.locator('.sprint-hint').count()
    t.click('.move [data-index="1"]');t.click('[data-a="4"]');assert t.is_visible('.sprint-hint')
    t.click('[data-act=finish]');t.click('.sprint-recap [data-go=sprint]');t.select_option('#sprintMode','mistakes')
    t.click('.sprint-next .primary');assert t.evaluate('run.ids.length===1 && wrong(byId.get(run.ids[0]))')
    t.evaluate('localStorage.removeItem(key)');t.reload();t.click('.sprint-link')
    t.click('.sprint-next .primary');assert t.is_visible('.sprint-hint[open]')
    t.click('[data-a="4"]');t.click('.move [data-index="1"]');t.reload()
    t.click('nav [data-go=sprint]');t.click('[data-act=resume]')
    assert t.evaluate('run.i===1 && run.answers[0]===4 && run.sprint.term===1')
    t.click('[data-act=finish]');assert t.is_visible('.sprint-recap li')
    t.click('[data-act=retry]');assert t.evaluate('run.ids.length===5 && !!run.sprint')
    t.evaluate('''()=>{for(const [i,id] of run.ids.entries()){run.i=i;answer(byId.get(id).a)}finish()}''')
    t.click('.sprint-recap .primary');assert t.evaluate('run.ids[0]==="isa2"')
    t.click('.narrow [data-go=sprint]');t.click('.sprint-test .primary')
    assert t.is_visible('#time') and not t.locator('.sprint-hint').count()
    t.click('[data-a="4"]');t.click('[data-act=finish]');assert t.locator('.sprint-recap li').count()==12
    t.click('.sprint-recap [data-go=sprint]');t.click('.sprint-test [data-result]')
    t.click('[data-index="0"]');assert t.is_visible('.sprint-hint') and t.is_visible('#feedback')
    print('Ten sprint plans, three modes, daily sets, resumable study, retry, next lesson and timed check OK')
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
