import json,re,os,sys,html,glob,shutil
sys.path.insert(0,os.path.dirname(__file__))
from shots import render
from specs import SPEC
SITE=sys.argv[1]; D=sys.argv[2]
out=os.path.join(SITE,'public','images','shots'); os.makedirs(out,exist_ok=True)
for f in glob.glob(out+'/*'): os.remove(f)
order=json.load(open(f'{D}/_order.json'))
miss=[]
for s in order:
    sp=SPEC[s]; m=json.load(open(f'{D}/{s}/meta.json',encoding='utf8')); b=open(f'{D}/{s}/body.html',encoding='utf8').read()
    cat=m['categorySlug']
    render(sp['cover'],cat,'cover',f'{out}/{s}-cover.png')
    m['coverImage']=f'/images/shots/{s}-cover.png'; m['coverAlt']=sp['alt']
    b=re.sub(r'\s*<figure class="figure">[\s\S]*?</figure>\s*','\n',b)
    b=re.sub(r'\s*<figure class="shot">[\s\S]*?</figure>\s*','\n',b)
    il=sp['inline']; w,h=render(il['spec'],cat,'inline',f'{out}/{s}-1.png')
    fig=(f'<figure class="shot"><img src="/images/shots/{s}-1.png" alt="{html.escape(il["alt"])}" width="{w//2}" height="{h//2}" loading="lazy" decoding="async"/>'
         f'<figcaption>{html.escape(il["caption"])}</figcaption></figure>')
    i=b.find(f'<h2 id="{il["after"]}"')
    if i<0: miss.append(s); continue
    j=b.find('</p>',i)
    nxt=b.find('<h2',i+5)
    if j<0 or (nxt>0 and j>nxt): j=b.find('</h2>',i)+5-4
    b=b[:j+4]+'\n'+fig+'\n'+b[j+4:]
    json.dump(m,open(f'{D}/{s}/meta.json','w',encoding='utf8'),indent=2,ensure_ascii=False)
    open(f'{D}/{s}/body.html','w',encoding='utf8').write(b)
print('done',len(order),'missing anchors',miss)
