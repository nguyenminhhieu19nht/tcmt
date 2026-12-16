"""Learning content coverage and real browser flows, including offline releases."""
import json,sys,tempfile,zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as temp,sync_playwright() as p:
    url=sys.argv[1] if len(sys.argv)>1 else (root/'index.html').as_uri()
    if url.endswith('.zip'):
        with zipfile.ZipFile(url) as z:z.extractall(temp)
        url=(Path(temp)/'index.html').as_uri()
    browser=p.chromium.launch(channel='msedge')
    context=browser.new_context(offline=url.startswith('file:'),viewport={'width':390,'height':844})
    page=context.new_page();errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    page.goto(url,timeout=60000)
    if page.is_visible('#analytics-consent'):page.click('[data-analytics-consent=no]')
    result=page.evaluate('''()=>{
      if(bank.length!==500||new Set(bank.map(q=>q.id)).size!==500)throw Error('Question count');
      for(const q of bank){
        const s=q.study,l=lessonById.get(q.lesson);
        if(!s||!l||s.prerequisites.length<2||s.steps.length<3||!s.check||!s.pitfall)throw Error('Study '+q.id);
        if(!l.chapters.includes(q.c)||q.d.length!==5||q.d[q.a]!==q.e)throw Error('Review '+q.id);
        if(!Number.isInteger(pdfPageIndex[q.id]))throw Error('PDF '+q.id);
        const html=libraryCard(q);
        for(const text of ['Cách giải từng bước','Tự kiểm tra.','Lỗi dễ mắc.','Quy tắc và công thức'])if(!html.includes(text))throw Error(text+q.id);
        if(html.includes('undefined'))throw Error('undefined '+q.id);
      }
      return {questions:bank.length,lessons:lessons.length,steps:bank.reduce((n,q)=>n+q.study.steps.length,0)};
    }''')
    # Resuming an ordinary question after changing term must still open its lesson.
    page.evaluate('db.term=0;begin([byId.get("b1-5")],"Kiểm tra đổi kỳ");db.term=1;quiz()')
    requested=page.evaluate('byId.get("b1-5").lesson')
    page.click('.question-basics summary')
    page.click('.learning-block [data-lesson]')
    assert page.evaluate('db.term')==0
    assert page.locator('#lesson-'+requested).count()==1
    page.evaluate('db.run=null;save()')
    for term in [0,1]:
        page.evaluate('(term)=>{db.term=term;foundations()}',term)
        assert page.locator('.foundation-lesson').count()>0
        assert page.evaluate('document.body.scrollWidth<=innerWidth')
        lesson=page.locator('[data-lesson-practice]').first.get_attribute('data-lesson-practice')
        page.fill('#foundation-search',page.locator('.foundation-lesson h2').first.inner_text())
        assert page.locator('.foundation-lesson').count()>=1
        page.click('[data-lesson-practice]')
        assert page.evaluate('(id)=>run.ids.every(q=>byId.get(q).lesson===id)',lesson)
        assert page.locator('.question-basics').count()==1
        page.click('[data-a="4"]')
        assert page.locator('.solution-steps').count()==1
        page.click('.learning-block [data-lesson]')
        page.click('[data-act=resume]')
        assert page.locator('#feedback').is_visible()
        page.evaluate('db.run=null;save()')
    for term,core in [(0,51),(1,49)]:
        page.evaluate('(term)=>{db.term=term;pareto()}',term)
        assert page.locator('.pareto-block').count()==(10 if term==0 else 12)
        assert page.evaluate('paretoPlan().questions.length')==core
        assert page.evaluate('''()=>{const p=paretoPlan();return p.test.length===15 &&
          new Set([...p.questions,...p.test].map(q=>q.id)).size===p.questions.length+15 &&
          p.questions.every(q=>+(q.c>=7)===db.term) &&
          p.blocks.every(b=>b.questions.length>0&&b.questions.every(q=>lessonById.has(q.lesson)))}''')
        page.click('[data-pareto="all"]')
        assert page.evaluate('run.sprint.kind==="pareto" && run.ids.length')==core
        assert page.locator('section.pareto-cue').is_visible()
        page.click('.narrow > .row [data-go=pareto]')
        assert page.locator('h1').inner_text()=='Ôn 80/20'
        page.click('.pareto-next [data-act=resume]')
        page.click('[data-a="4"]');assert page.locator('.solution-steps').count()==1
        page.reload();page.click('nav [data-go=sprint]');page.click('[data-go=pareto]')
        page.click('.pareto-next [data-act=resume]');assert page.locator('#feedback').is_visible()
        page.click('[data-act=finish]');assert page.locator('.pareto-recap').is_visible()
        page.click('[data-act=retry]');assert page.evaluate('run.sprint.kind==="pareto"')
        page.evaluate('db.run=null;pareto()');page.click('[data-pareto="wrong"]')
        assert page.evaluate('run.ids.every(id=>wrong(byId.get(id)))')
        page.evaluate('db.run=null;pareto()');page.click('.pareto-test [data-pareto="test"]')
        assert page.evaluate('run.ids.length===15 && !!run.end && run.sprint.kind==="pareto"')
        assert page.locator('.learning-block,.sprint-hint,.pareto-cue').count()==0
        assert page.locator('.source-line a').count()==0
        page.click('[data-a="4"]');page.click('[data-act=finish]')
        assert page.locator('.pareto-recap').is_visible()
        page.click('[data-index="0"]');assert page.locator('.solution-steps').count()==1
        page.click('.learning-block [data-lesson]')
        assert page.locator('.foundation-lesson').count()>0
        page.evaluate('db.run=null;save()')
    # Timed exams must not expose lesson links, formulas, solutions, or lab hints.
    page.evaluate('db.term=1;begin(examList(15),"Kiểm thử",20)')
    assert page.locator('.learning-block,.sprint-hint,.lab').count()==0
    assert page.locator('.source-line a').count()==0
    page.click('[data-a="0"]')
    assert page.locator('.learning-block,#feedback').count()==0
    page.click('[data-act=finish]');page.click('[data-index="0"]')
    assert page.locator('.solution-steps').count()==1
    # Render every enhanced question and every option; inspect actual DOM and layout.
    count=page.evaluate('''()=>{let n=0;review=true;for(const q of bank){
      run={ids:[q.id],i:0,answers:{0:q.a},orders:[[3,0,1,2,4]]};quiz();
      if(document.querySelectorAll('.solution-steps li').length!==q.study.steps.length)throw Error('Steps '+q.id);
      if(document.body.scrollWidth>innerWidth)throw Error('Overflow '+q.id);
      for(let a=0;a<5;a++){const f=feedback(q,a,run.orders[0]);if(!f.includes(q.e)||!f.includes(q.d[a])||f.includes('undefined'))throw Error('Feedback '+q.id+' '+a);n++}
    }return n}''')
    for width in [320,390,768,1240]:
        page.set_viewport_size({'width':width,'height':900})
        for term in [0,1]:
            page.evaluate('(term)=>{db.term=term;db.big=true;db.dark=true;theme();foundations()}',term)
            page.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
            assert page.evaluate('document.body.scrollWidth<=innerWidth'),('foundations',width,term,page.evaluate('''({body:document.body.scrollWidth,root:document.documentElement.scrollWidth,viewport:innerWidth,items:Array.from(document.querySelectorAll('body *')).filter(e=>e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>innerWidth).map(e=>[e.tagName,e.className,e.textContent.slice(0,70),e.scrollWidth,e.clientWidth,e.getBoundingClientRect().left,e.getBoundingClientRect().right]).slice(0,30)})'''))
            page.evaluate('pareto()')
            page.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
            assert page.evaluate('document.body.scrollWidth<=innerWidth'),('pareto',width,term)
    assert not errors,errors
    print(json.dumps(result,ensure_ascii=False),count,'feedback paths; foundations, linked practice, timed secrecy, 320–1240px dark/large OK')
    browser.close()
