"""Practice conversions and check every displayed numeral by evaluating its digits."""
from string import ascii_lowercase

def notation(value, base):
    if base == 'BCD':
        return ' '.join(f'{int(x):04b}' for x in str(value))
    return format(value, {2:'b', 8:'o', 10:'d', 16:'X'}[base])

def check(s,base):
    if base=='BCD':
        nums=[int(x,2) for x in s.split()]
        assert all(0<=x<10 for x in nums)
        return int(''.join(map(str,nums)))
    return sum(int(ch,16)*base**i for i,ch in enumerate(reversed(s)))

def breakdown(s,base):
    if base=='BCD':
        return ' · '.join(f'{group} → {int(group,2)}' for group in s.split())
    return ' + '.join(f'{int(d,16)}×{base**k}' for k,d in reversed(list(enumerate(reversed(s)))) if d!='0')

def generate(add):
    binary='10110 10001101 100100001001 01011011 11111111 01110111 1111010111 10111111'
    octal='743 36 3777 2000 165 5 257 1204'
    for no,frombase,tobase,values in [
        (1,2,10,binary),(2,10,2,'37 14 189 1024 77 405 205 2313 511'),
        (4,8,10,octal),(5,10,8,'59 372 919 1024 771 2313 65536 255'),
        (6,8,2,octal),(7,2,8,binary),(9,16,10,'92 1A6 37FD ABCD 000F 55 2C0 7FF'),
        (10,10,16,'75 314 2048 14 7245 389 25619 4095'),(11,10,'BCD','47 962 187 6727 13 888 42_689_627 1204'),
        (13,'BCD',10,'1001011101010010 000110000100 011010010101 0111011101110101 010010010010 010101010101')]:
        for j,raw in enumerate(values.split()):
            if frombase=='BCD':raw=' '.join(raw[k:k+4] for k in range(0,len(raw),4))
            raw=raw.replace('_','')
            x=check(raw,frombase)
            base=frombase if tobase==10 else tobase
            step=10 if base=='BCD' else base
            candidates=[x,x-1,x+1,x+step]
            opts=[notation(v,tobase) for v in candidates]
            assert [check(o,tobase) for o in opts]==candidates
            t=f'Đổi {raw} ({"mã BCD 8421" if frombase=="BCD" else "cơ số "+str(frombase)}) sang {"BCD 8421" if tobase=="BCD" else "hệ cơ số "+str(tobase)}. Chọn kết quả không dấu.'
            if frombase=='BCD' or tobase=='BCD':
                e='Đọc từng nhóm bốn bit như một chữ số thập phân. '+breakdown(raw if frombase=='BCD' else opts[0],'BCD')+'.'
                ex='BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.'
            else:
                expansion=breakdown(raw,frombase) if frombase!=10 else breakdown(opts[0],tobase)
                e=f'Tính từ hàng đơn vị bên phải. {expansion} = {x} trong hệ mười.'
                if frombase!=10 and tobase!=10:e+=f' Đổi ngược để kiểm tra, {breakdown(opts[0],tobase)} = {x}.'
                ex=f'Với {x} viên bi, chia theo nhóm {step} được {x//step} nhóm và dư {x%step}. Chữ số cuối trong hệ {step} phải là {notation(x%step,step)}.'
            wrong=[f'Giá trị này là {x-1} trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.',f'Đổi ngược được {x+1}, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.',f'Giá trị {x+step} dư một nhóm {step}. Hàng đơn vị đúng nhưng phần có trọng số {step} đã tăng thêm một.']
            pg=24 if no==1 else 26 if no==13 or no==11 and j>=6 else 25
            if x>=10000000:
                t=t.replace(raw,format(x,'_').replace('_',' '))
                wrong=[s.replace(str(v),format(v,'_').replace('_',' ')) for s,v in zip(wrong,candidates[1:])]
            add(f'base{no}-{j}',1,3,t,opts,0,e,ex,wrong,f'Chuong_1_Cac_he_thong_so_dem.pdf · Trang {pg}, bài {no}{ascii_lowercase[j]}')
