"""Compare public citation metadata with Crossref and PubMed, separately from page tests.

The report distinguishes unavailable records from actual mismatches. Matching
metadata does not validate the clinical interpretation or a paper's conclusions.
"""
from difflib import SequenceMatcher
from html import unescape
from pathlib import Path
from subprocess import check_output
from time import sleep
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json
import re
import unicodedata

root=Path(__file__).resolve().parent.parent
rows=json.loads(check_output(['node','tests/validate.cjs','--papers'],cwd=root).splitlines()[-1])
def normalized(s):
    text=unicodedata.normalize('NFKD',unescape(re.sub('<[^>]+>','',s))).lower()
    return ''.join(c for c in text if c.isalnum())

def records(url,params):
    try:
        req=Request(url+'?'+urlencode(params),headers={'User-Agent':'PainStudyRoom/1.0 (https://github.com/tad820423ntu/pain_learning)'})
        with urlopen(req,timeout=12) as f:
            return json.load(f)
    except (OSError,ValueError) as exc:
        print('Metadata not available',type(exc).__name__,getattr(exc,'code',''))
        return {}

crossref={}
unique=list(dict.fromkeys(r['doi'].lower() for r in rows))
for i in range(0,len(unique),25):
    current=unique[i:i+25]
    data=records('https://api.crossref.org/works',{'filter':','.join('doi:'+x for x in current),'select':'DOI,title','rows':len(current)})
    for r in data.get('message',{}).get('items',[]):
        if r.get('title'):crossref[r['DOI'].lower()]=r['title'][0]
    sleep(1.1)
pmids=[str(r['pmid']) for r in rows if r.get('pmid')]
pub=records('https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi',{'db':'pubmed','retmode':'json','id':','.join(pmids)}).get('result',{})
matched=linked=0
for row in rows:
    doi=row['doi'].lower()
    meta=pub.get(str(row.get('pmid')),{})
    observed=[a.get('value','').lower() for a in meta.get('articleids',[]) if a.get('idtype')=='doi']
    if doi in observed: linked+=1
    elif row.get('pmid'):print('CHECK_PMID',doi,row['pmid'],observed)
    row['pubmed_dois']=observed
    title=crossref.get(doi) or (meta.get('title') if doi in observed else None)
    row['registered_title']=title
    if not title:
        print('CHECK_DOI',doi,'unavailable')
        continue
    match=SequenceMatcher(None,normalized(title),normalized(row['title']),autojunk=False).ratio()
    row['title_similarity']=round(match,4)
    if match<0.98:
        print('CHECK_TITLE',doi,row['title'],'=>',title)
    else:matched+=1
print('CITATIONS',len(rows),'cards,',len(unique),'unique DOI,',len(crossref),'Crossref records,',matched,'title matches,',linked,'of',len(pmids),'PMID links matched')
(root/'qa-preview').mkdir(exist_ok=True)
(root/'qa-preview'/'literature.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
