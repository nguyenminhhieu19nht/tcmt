from pathlib import Path
import re,json,collections
src=Path(__file__).resolve().parent
docs=json.loads((src/'docs.json').read_text('utf8'))
bank=[]
def add(id,c,p,t,o,a,e,example,wrong,ref):
    assert len(o)==len(set(o))==4 and len(wrong)==len(set(wrong))==(4 if a==4 else 3),id
    d=wrong.copy();d.insert(a,e)
    if a!=4:d.append('Đề đủ dữ kiện để chọn «'+o[a]+'». '+e)
    bank.append(dict(id=id,c=c,p=p,t=t,o=o,a=a,e=e,ex=example,d=d,ref=ref))
for f in ['final','core','processor','last']:
    for line in (src/(f+'.txt')).read_text('utf8').splitlines():
        if line.startswith('#'):
            _,group,ch,name=line.split(' ',3);doc=docs[name];nums=list(doc['keys']);continue
        n=nums.pop(0);id=group+n;ch=int(ch)
        t,*data=line[2:].split('|');a='ABCD'.index(doc['keys'][n]);c=ch
        if id=='pipe5':a=0
        if id=='mips12':a=4
        if group=='cache' and 11<=int(n)<=17:c=14
        add(id,c,int(line[0]),t,data[:4],a,data[4],data[5],data[6:],doc['file']+' · Câu '+n)
assert len(bank)==179
for chunk in (src/'mid.notes').read_text('utf8').split('# ')[1:]:
    first,*lines=chunk.splitlines();c=int(first);doc=next(v for k,v in docs.items() if k.startswith('Chuong_'+first+'_'))
    assert len(lines)==len(doc['items'])
    for i,line in enumerate(lines,1):
        t,o,e=doc['items'][str(i)];a='ABCD'.index(doc['keys'][str(i)])
        if (c==2 and i==16) or (c==3 and i in (5,9,10,12,19)):o=['0','1','10','Không xác định'];a=int(doc['items'][str(i)][1][a])
        if c==2 and i==37:t='Dạng De Morgan nào khai triển phủ định của một tích AND?'
        if c==2 and i==20:t='Đèn bật khi A bật hoặc khi cả A và B cùng bật. Có thể thay mạch bằng biểu thức nào?'
        if c==2 and i==34:t='Hai nhánh song song lần lượt cho A và A·B. Tín hiệu OR tối giản ở đầu ra là gì?'
        if c==2 and i==33:e='AND được phân phối lên từng số hạng của OR, nên A·(B+C)=A·B+A·C.'
        if c==2 and i==40:e='Luật Boole cho phép đổi cách viết mà vẫn giữ kết quả ở mọi hàng của bảng chân trị.'
        if c==1 and i==19:o[0]='Bảng chữ số hex có ít ký hiệu khác nhau hơn bảng chữ số nhị phân'
        add(f'b{c}-{i}',c,4 if (c==4 and i>=10 or c==1 and i>=24 or 'De Morgan' in t or 'clock' in t) else 3,t,o,a,e,'',line.split('|'),doc['file']+' · Câu '+str(i))
for line in (src/'extra.txt').read_text('utf8').splitlines():
    if line.startswith('#'):
        _,group,c,ref=line.split(' ',3);i=0;continue
    i+=1;t,*data=line[2:].split('|')
    citation=f'Bài tự soạn · src/extra.txt · {group}{i}'
    if group!='vm':
        if group=='digits':
            part=['25, bài 3','25, bài 3','25, bài 8','26, bài 12a','26, bài 12b','26, bài 14a','26, bài 14b','26, bài 14c','26, bài 15'][i-1]
            ref=ref.split(' · ')[0]+' · Trang '+part
        if group=='addr':ref=ref.split(' · ')[0]+' · Trang 26, bài 16'+'abc'[i-1]
        citation+=' · Tham khảo '+ref
    add(group+str(i),int(c),int(line[0]),t,data[:4],0,data[4],data[5],data[6:],citation)
from radix import generate
generate(add)
assert len(set(q['id'] for q in bank))==len(bank)
assert len(bank)==500, 'Keep the existing 500 question IDs; do not add questions.'
reviews=[]
lessons=[]
for file in sorted(src.glob('review-*.json')):
    reviews.extend(json.loads(file.read_text('utf8')))
for file in sorted(src.glob('lessons-*.json')):
    lessons.extend(json.loads(file.read_text('utf8')))
assert len(reviews)==500 and len({r['id'] for r in reviews})==500, 'Every question needs one individual review.'
assert {r['id'] for r in reviews}=={q['id'] for q in bank}
assert len({l['id'] for l in lessons})==len(lessons)
lesson_ids={l['id'] for l in lessons}
for l in lessons:
    assert l['title'] and l['chapters'] and len(l['basics'])>=2, l['id']
    assert isinstance(l['formulas'],list) and l['method'] and l['traps'], l['id']
    assert l['example']['problem'] and len(l['example']['steps'])>=2 and l['example']['answer'], l['id']
    assert all(f['expression'] and f['meaning'] for f in l['formulas']), l['id']
by_review={r['id']:r for r in reviews}
for q in bank:
    r=by_review[q['id']]
    assert r['lesson'] in lesson_ids, q['id']
    assert len(r['prerequisites'])>=2 and len(r['steps'])>=3 and r['check'] and r['pitfall'], q['id']
    edits=r.get('edits',{})
    assert set(edits)<=set('t o a e ex d'.split()), q['id']
    q.update(edits)
    assert len(q['o'])==len(set(q['o']))==4 and 0<=q['a']<=4 and len(q['d'])==5, q['id']
    # The correct-choice feedback and short answer share one canonical explanation.
    q['d'][q['a']]=q['e']
    if 'e' in edits and 'd' not in edits and q['a']!=4:
        q['d'][4]='Đề đủ dữ kiện để chọn «'+q['o'][q['a']]+'». '+q['e']
    assert q['d'][q['a']]==q['e'], ('Correct-answer explanation differs',q['id'])
    q['lesson']=r['lesson']
    q['study']={k:r[k] for k in ['prerequisites','steps','check','pitfall']}
    l=next(l for l in lessons if l['id']==q['lesson'])
    assert q['c'] in l['chapters'], ('Lesson scope',q['id'])
(src.parent/'lessons.js').write_text('const lessons='+json.dumps(lessons,ensure_ascii=False,indent=1)+';\n','utf8')
assert all(re.search(r'\.(docx|pptx|pdf|txt) · ',q['ref']) for q in bank)
text=json.dumps(bank,ensure_ascii=False,indent=1)
assert not re.search(r'(?i)@|mssv|họ và tên|lomoarc|student\.|\b[0-9]{8}\b(?![₂₁])(?<![01]{8})',text)
(src.parent/'bank.js').write_text('const bank='+text+';\n','utf8')
print(len(bank),sorted(collections.Counter(q['c'] for q in bank).items()))
