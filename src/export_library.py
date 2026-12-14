"""Print the same cards as the web library. Check the resulting PDF before publishing."""
from pathlib import Path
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
article {break-before:page;padding:5mm 0;border-top:2px solid #1662af;font-size:12pt;line-height:1.48}
article h2 {font-size:16pt;margin:5mm 0} article p {margin:3mm 0}
.over {font-weight:bold;color:#1662af;letter-spacing:.3pt}
p {margin:1mm 0} .key {background:#def5ec;color:#10553f;padding:1.6mm 2mm}
ol {list-style:none;padding:0;margin:1.5mm 0;display:grid;grid-template-columns:1fr 1fr;gap:1mm 4mm}
li:last-child {grid-column:1/-1} details {font-size:11pt;color:#435872}
.source-line {overflow-wrap:anywhere;margin-top:6mm;padding-top:3mm;border-top:1px solid #acc2db;font-size:10pt;color:#435872}
button,summary{display:none}
'''
with sync_playwright() as p:
    browser = p.chromium.launch(channel='msedge')
    page = browser.new_page(offline=True)
    page.goto((root/'index.html').as_uri())
    ids = page.evaluate('''() => {
      const cover = `<section class="cover"><div class="over">TỔ CHỨC MÁY TÍNH &nbsp; / &nbsp; 502044</div>
        <h1>Thư viện câu hỏi</h1><p>${bank.length} câu · Đáp án và hướng dẫn giải</p>
        <p>Chọn chương bên dưới hoặc tìm theo mã câu. Hãy tự giải trước khi đọc phần màu xanh. Đề thi trên web trộn phương án nên hãy đối chiếu nội dung thay vì chữ cái.</p>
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
      document.body.innerHTML=cover+toc+'<p>Nguyễn Minh Hiếu · Hệ thống Thông tin</p></section>'+cards;
      for(const d of document.querySelectorAll('details')) d.open=true;
      for(const link of document.querySelectorAll('.source-line a')) {
        link.querySelector('span').remove();
        link.replaceWith(...link.childNodes);
      }
      if(ids.length!==bank.length) throw Error('Missing chapter');
      return ids;
    }''')
    page.add_style_tag(content=css)
    pdf = page.pdf(print_background=True, prefer_css_page_size=True)
    browser.close()
with pymupdf.open(stream=pdf, filetype='pdf') as doc:
    assert len(doc)==len(ids)+1, len(doc)
    for n, qid in enumerate(ids, 1):
        text = doc[n].get_text()
        for marker in ['Cách giải.', 'Nguồn · '+qid+' ', 'Đáp án ', 'Ghi nhớ.', 'Ví dụ.']:
            assert marker in text, (n+1, qid, marker)
        assert 'undefined' not in text and not doc[n].get_links()
    print(len(doc),'pages,',len(ids),'complete cards')
out.write_bytes(pdf)
