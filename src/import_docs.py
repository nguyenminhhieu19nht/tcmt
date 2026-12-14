"""Optional offline import. Only read identified collections. Never publish source documents."""
import re,json,hashlib,sys
from pathlib import Path
from docx import Document
root=Path(__file__).resolve().parents[1]
base=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent
course=next(base.glob('502044 - *máy tính'))
mid=base/'On_tap_To_chuc_may_tinh_TDTU_6_chuong'
data={}
for f in [*course.rglob('*.docx'),*mid.rglob('*.docx')]:
    d=Document(f)
    assert not d.tables and not d.inline_shapes
    text='\n'.join(p.text.strip() for p in d.paragraphs)
    assert not re.search(r'(?i)mssv|@|student id|họ và tên|\b[2-9]\d{7}\b',text+str(d.core_properties.author))
    name=f.stem.split(' - ')[-1]
    item={'file':f.name,'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'keys':{}}
    data[name]=item
    if name.startswith('Chuong_'):
        for m in re.finditer(r'(?m)^Câu (\d+)\. (.+)\nA\. (.+)\nB\. (.+)\nC\. (.+)\nD\. (.+)\nĐáp án kiểm định: ([ABCD])\s*\|\s*(.+)',text):
            n,t,*rest=m.groups()
            item['keys'][n]=rest[-2]
            item.setdefault('items',{})[n]=[t,rest[:4],rest[-1]]
    else:
        item['keys']=dict(re.findall(r'(?ms)^Question (\d+)\s.*?Answer:\s*([ABCD])',text))
    assert len(item['keys'])==len(re.findall(r'(?m)^(?:Question|Câu) \d+',text)),name
    print(name,len(item['keys']))
assert len(data)==23
(root/'src/docs.json').write_text(json.dumps(data,ensure_ascii=False,indent=1),encoding='utf8')
