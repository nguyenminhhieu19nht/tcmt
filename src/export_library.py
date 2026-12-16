"""Print the same cards as the web library. Check the resulting PDF before publishing."""
from pathlib import Path
import json,re
import pymupdf
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
out = root / 'docs/thu-vien-cau-hoi-va-loi-giai.pdf'
css = '''
@page { size:A4; margin:14mm 16mm 17mm;
 @bottom-left { content:'TCMT    /    502044'; font:8pt Arial; color:#54667c }
 @bottom-right { content:counter(page) '    /    ' counter(pages); font:8pt Arial; color:#54667c } }
body {font:10pt/1.38 'Segoe UI',Arial,sans-serif;color:#192e47;margin:0}
.cover {break-after:page;padding-top:13mm} h1 {font-size:34pt;margin:8mm 0 2mm;letter-spacing:-1pt}
.cover p {font-size:11pt} .cover a {display:flex;justify-content:space-between;text-decoration:none;color:#185992;border-bottom:1px solid #dee7f0;padding:1.4mm 0}
h3 {font-size:13pt;margin:6mm 0 1mm} h2 {font-size:12pt;line-height:1.25;margin:2mm 0}
article {break-before:page;padding:2mm 0;border-top:2px solid #1662af;font-size:10pt;line-height:1.38}
article h2 {font-size:14pt;margin:3mm 0} article p {margin:2mm 0}
.over {font-weight:bold;color:#1662af;letter-spacing:.3pt}
p {margin:1mm 0} .key {background:#def5ec;color:#10553f;padding:1.6mm 2mm}
ol {list-style:none;padding:0;margin:1.5mm 0;display:grid;grid-template-columns:1fr 1fr;gap:1mm 4mm}
li:last-child {grid-column:1/-1} details {font-size:10pt;color:#435872}
.solution-steps {display:block;list-style:decimal;padding-left:6mm;margin:2mm 0}
.solution-steps li {display:list-item;margin:1.4mm 0;break-inside:avoid}
.learning-block ul,.foundation-lesson ul {padding-left:5mm;margin:2mm 0}
.learning-block h3,.foundation-lesson h3 {font-size:11pt;margin:3mm 0 1mm;break-after:avoid}
.formula-list {background:#edf4fc;padding:1mm 3mm} .formula-list p {break-inside:avoid}
.pdf-question-marker {font-size:8pt;color:#435872} .foundation-lesson {break-before:page}
h2,h3 {break-after:avoid} .key {break-inside:avoid}
.source-line {overflow-wrap:anywhere;margin-top:6mm;padding-top:3mm;border-top:1px solid #acc2db;font-size:10pt;color:#435872}
button,summary{display:none}
'''
def index_pdf(pdf,ids):
    found={}
    with pymupdf.open(stream=pdf,filetype='pdf') as document:
        for n,page in enumerate(document):
            for qid in re.findall(r'Mã tra cứu:\s*([a-z0-9-]+)',page.get_text()):
                assert qid not in found, ('Duplicate PDF question',qid)
                found[qid]=n+1
        assert set(found)==set(ids), ('Missing PDF questions',set(ids)-set(found))
    return found

with sync_playwright() as p:
    browser = p.chromium.launch(channel='msedge')
    page = browser.new_page(offline=True)
    page.goto((root/'index.html').as_uri())
    render = '''() => {
      const cover = `<section class="cover"><div class="over">TỔ CHỨC MÁY TÍNH &nbsp; / &nbsp; 502044</div>
        <h1>Thư viện câu hỏi</h1><p>${bank.length} câu · Đáp án và hướng dẫn giải</p>
        <p>Chọn chương bên dưới hoặc tìm theo mã câu. Hãy tự giải trước khi đọc phần màu xanh. Đề thi trên web trộn phương án nên hãy đối chiếu nội dung thay vì chữ cái.</p>
        <p>Mỗi câu có kiến thức cần biết, công thức, lời giải từng bước, tự kiểm tra và lỗi dễ mắc. Các bài học căn bản ở cuối sách. Một câu có thể kéo dài qua nhiều trang; tìm mã tra cứu để đến đúng câu.</p>
        <p>Nguồn ghi tên tệp và vị trí. Bài tự soạn ghi mã trong src/extra.txt. Một số câu đã được biên tập hoặc sửa khóa khi đề thiếu dữ kiện.</p>`;
      let toc='',cards='',ids=[];
      for(const c of libraryChapters) {
        const group=bank.filter(q=>q.c===c);
        if(c===7||c===0)toc+=`<h3>${c?'Cuối kỳ':'Giữa kỳ'}</h3>`;
        toc+=`<a href="#q-${group[0].id}"><span>${c}. ${titles[c]}</span><span>${group.length} câu · trang ${pdfPages.get(group[0].id)}</span></a>`;
        cards+=group.map(libraryCard).join('');
        ids.push(...group.map(q=>q.id));
      }
      document.head.innerHTML='<meta charset="utf-8"><title>Thư viện câu hỏi</title>';
      document.body.innerHTML=cover+toc+'<p>Phụ lục: '+lessons.length+' bài học kiến thức căn bản có ví dụ mẫu.</p><p>Nguyễn Minh Hiếu · Hệ thống Thông tin</p></section>'+cards+lessons.map(lessonCard).join('');
      for(const d of document.querySelectorAll('details')) d.open=true;
      for(const link of document.querySelectorAll('.source-line a')) {
        link.querySelector('span').remove();
        link.replaceWith(...link.childNodes);
      }
      if(ids.length!==bank.length) throw Error('Missing chapter');
      return ids;
    }'''
    ids=page.evaluate(render)
    page.add_style_tag(content=css)
    pdf = page.pdf(print_background=True, prefer_css_page_size=True)
    mapping=index_pdf(pdf,ids)
    # Second pass prints the real start pages in the contents, without assuming one page per card.
    page.goto((root/'index.html').as_uri())
    page.evaluate('(mapping)=>{for(const [id,n] of Object.entries(mapping))pdfPages.set(id,n)}',mapping)
    page.evaluate(render)
    page.add_style_tag(content=css)
    pdf=page.pdf(print_background=True,prefer_css_page_size=True)
    assert index_pdf(pdf,ids)==mapping, 'Contents layout changed question pagination'
    browser.close()
with pymupdf.open(stream=pdf, filetype='pdf') as doc:
    for i,qid in enumerate(ids):
        start=mapping[qid]-1
        end=mapping[ids[i+1]]-1 if i+1<len(ids) else len(doc)
        text='\n'.join(doc[n].get_text() for n in range(start,end))
        for marker in ['Cách giải.', 'Nguồn · '+qid, 'Đáp án ', 'Ghi nhớ.', 'Ví dụ.', 'Cách giải từng bước', 'Tự kiểm tra.', 'Lỗi dễ mắc.']:
            assert marker in text, (start+1,qid,marker)
        assert 'undefined' not in text
    print(len(doc),'pages,',len(ids),'complete cards')
out.write_bytes(pdf)
(root/'pdf-pages.js').write_text('// Actual question start pages in the exported library PDF.\nconst pdfPageIndex = '+json.dumps(mapping,ensure_ascii=False,indent=1)+';\n','utf8')
