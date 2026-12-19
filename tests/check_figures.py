"""Check open-access figure mirrors; keep thumbnails and attribution for visual QA."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from subprocess import check_output
from urllib.request import Request, urlopen
from urllib.parse import urlsplit
import json

root=Path(__file__).resolve().parent.parent
output=root/'qa-preview'/'figures'
output.mkdir(parents=True,exist_ok=True)
rows=json.loads(check_output(['node','tests/validate.cjs','--figures'],cwd=root).splitlines()[-1])
def inspect(row):
    original=row['url']
    assert urlsplit(original).scheme=='https' and urlsplit(original).hostname in {'mdpi-res.com','upload.wikimedia.org'}
    info=dict(row,license='public domain' if original.endswith('.svg') else 'https://creativecommons.org/licenses/by/4.0/')
    for target in dict.fromkeys([original,original.replace('-550.jpg','.jpg'),original.replace('-550.jpg','.png')]):
        try:
            with urlopen(Request(target,headers={'User-Agent':'PainStudyRoom/1.0 (public course figure validation)'}),timeout=8) as f:
                body=f.read(4000001)
            if len(body)>4000000: continue
            if body.startswith(b'\xff\xd8\xff'): ext='jpg'
            elif body.startswith(b'\x89PNG'): ext='png'
            elif original.endswith('.svg') and b'<svg' in body[:2048]: ext='svg'
            else: continue
            name=Path(target).stem+'.'+ext
            if ext!='svg': (output/name).write_bytes(body)
            info.update(verified=target,name=name,size=len(body))
            return info
        except OSError as exc:
            info['last_error']=type(exc).__name__+' '+str(getattr(exc,'code',''))
    return info

with ThreadPoolExecutor(max_workers=3) as pool:
    result=list(pool.map(inspect,{r['url']:r for r in rows}.values()))
for r in result:
    print('FIGURE',Path(r['url']).name,r.get('name','unavailable'),r.get('size',r.get('last_error','')))
print('Verified images',sum('verified' in r for r in result),'of',len(result))
(output/'attribution.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
