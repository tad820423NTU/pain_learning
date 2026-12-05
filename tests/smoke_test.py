"""Homepage + content regression checks for the public Pain Study Room.

Run from repository root: python tests/smoke_test.py
Requires playwright and Chromium. The tool-only browser disallows direct
navigation, so page.set_content uses an in-memory localStorage shim.
This exercises application persistence logic, not production storage policy.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json
import os
import re

root=Path(__file__).resolve().parent.parent
html=(root/'index.html').read_text(encoding='utf-8')
# Inline only for the about:blank test environment. Production uses local files.
for topic in ('tn','fibro','psps2','mps','oih','reg','cervical','brachial'):
    tag=f'<script src="chapters/{topic}.js"></script>'
    assert tag in html, f'Missing chapter script: {topic}'
    src=(root/'chapters'/f'{topic}.js').read_text(encoding='utf-8')
    html=html.replace(tag,'<script>'+src+'</script>',1)
shim="""<script>
window.__testStorage={};
Object.defineProperty(window,'localStorage',{configurable:true,value:{
getItem(k){return window.__testStorage[k]??null},
setItem(k,v){window.__testStorage[k]=String(v)},
removeItem(k){delete window.__testStorage[k]}
}});
</script>"""
assert "<script>\n'use strict';" in html
html=html.replace("<script>\n'use strict';",shim+"<script>\n'use strict';",1)
checks=[]

def ck(name,condition):
    checks.append({'check':name,'pass':bool(condition)})
    if not condition:print('FAIL',name)

def atlas_layout_ok(page,width):
    """The six Mechanism Atlas buttons must form PHN-style equal-width columns.
    At <=520px they become a deliberate one-column mobile layout.
    """
    buttons=page.locator('#stageContent .mechanism-button')
    if buttons.count()!=6:
        return False
    boxes=[buttons.nth(i).bounding_box() for i in range(6)]
    if any(b is None for b in boxes):
        return False
    if max(b['width'] for b in boxes)-min(b['width'] for b in boxes)>2:
        return False
    if width<=520:
        return (all(abs(b['x']-boxes[0]['x'])<2 for b in boxes)
                and all(boxes[i+1]['y']>boxes[i]['y'] for i in range(5)))
    return (abs(boxes[0]['y']-boxes[1]['y'])<2
            and abs(boxes[0]['x']-boxes[2]['x'])<2
            and abs(boxes[1]['x']-boxes[3]['x'])<2
            and boxes[2]['y']>boxes[0]['y']
            and abs(boxes[0]['height']-boxes[1]['height'])<2)


with sync_playwright() as p:
    opts={'headless':True,'args':['--no-sandbox','--disable-dev-shm-usage']}
    if os.path.exists('/usr/bin/chromium'):opts['executable_path']='/usr/bin/chromium'
    browser=p.chromium.launch(**opts)
    for width,device in [(1440,'desktop'),(768,'tablet'),(390,'mobile')]:
        context=browser.new_context(viewport={'width':width,'height':900})
        page=context.new_page()
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html,wait_until='load')
        page.wait_for_timeout(50)
        ck(f'{device}: landing visible',page.locator('#homeView').is_visible() and not page.locator('#lessonView').is_visible())
        ck(f'{device}: eleven available courses',page.locator('#homeFeatured .featured-card').count()==11)
        ck(f'{device}: 26 catalog topics',page.locator('#homeCatalog .topic-card').count()==26)
        ck(f'{device}: exactly 15 planned topics',page.locator('#homeCatalog .topic-card:not(.live)').count()==15)
        boxes=[page.locator('.home-step').nth(i).bounding_box() for i in range(4)]
        ck(f'{device}: four-step balanced layout',len(set(round(b['y']) for b in boxes))==(1 if width>=720 else 2))
        ck(f'{device}: home-step equal widths',max(b['width'] for b in boxes)-min(b['width'] for b in boxes)<2)
        page.locator('#homeSearch').fill('pHn')
        ck(f'{device}: case-insensitive search',page.locator('#homeCatalog .topic-card').count()==1)
        page.locator('#homeSearch').fill('')
        page.locator('button[data-home-group="解剖"]').click()
        ck(f'{device}: anatomy filter',page.locator('#homeCatalog .topic-card').count()==6)
        page.locator('button[data-home-group="全部"]').click()
        page.locator('#homeFeatured [data-home-topic="crps"]').click()
        page.wait_for_timeout(50)
        ck(f'{device}: open CRPS and hide home',page.locator('#lessonView').is_visible() and not page.locator('#homeView').is_visible())
        ck(f'{device}: CRPS 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#noteInput').fill('study-note-persisted')
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: six CRPS mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: CRPS PHN-style atlas layout',atlas_layout_ok(page,width))
        page.locator('[data-mech="central"]').click()
        ck(f'{device}: CRPS mechanism detail','central' in page.locator('.mech-head h3').inner_text().lower())
        page.locator('#homeOpen').click()
        ck(f'{device}: return home',page.locator('#homeView').is_visible())
        page.locator('#homeFeatured [data-home-topic="crps"]').click()
        page.locator('#navList button[data-nav="0"]').click()
        ck(f'{device}: original notes key survives',page.locator('#noteInput').input_value()=='study-note-persisted')
        page.evaluate("location.hash='#/topic/phn'")
        page.wait_for_timeout(50)
        ck(f'{device}: PHN shareable hash route',page.locator('#lessonView').is_visible() and page.locator('#navList .nav-item').count()==13)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: six PHN mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: PHN PHN-style atlas layout',atlas_layout_ok(page,width))
        page.locator('[data-mech="phn-central"]').click()
        ck(f'{device}: PHN mechanism detail','central' in page.locator('.mech-head h3').inner_text().lower())
        page.locator('#homeOpen').click()
        page.locator('#homeFeatured [data-home-topic="tn"]').click()
        ck(f'{device}: TN 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: six TN mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: TN PHN-style atlas layout',atlas_layout_ok(page,width))
        page.locator('[data-mech="tn-ephaptic"]').click()
        ck(f'{device}: TN mechanism detail','Ephaptic' in page.locator('.mech-head h3').inner_text())
        page.locator('#homeOpen').click()
        page.locator('#homeFeatured [data-home-topic="fibro"]').click()
        ck(f'{device}: Fibromyalgia 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: six Fibromyalgia mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: Fibromyalgia PHN-style atlas layout',atlas_layout_ok(page,width))
        page.locator('[data-mech="fm-small"]').click()
        ck(f'{device}: Fibromyalgia mechanism detail','Small-fiber' in page.locator('.mech-head h3').inner_text())
        page.locator('#homeOpen').click()
        page.locator('#homeFeatured [data-home-topic="psps"]').click()
        ck(f'{device}: PSPS 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: six PSPS mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: PSPS PHN-style atlas layout',atlas_layout_ok(page,width))
        ck(f'{device}: default PSPS mechanism', 'Residual' in page.locator('.mech-head h3').inner_text())
        page.locator('[data-mech="ps-scar"]').click()
        ck(f'{device}: PSPS fibrosis mechanism detail', 'fibrosis' in page.locator('.mech-head h3').inner_text().lower())
        page.locator('#homeOpen').click()
        page.evaluate("location.hash='#/topic/psps'")
        page.wait_for_timeout(30)
        ck(f'{device}: PSPS hash route',page.locator('#lessonView').is_visible() and page.locator('#navList .nav-item').count()==12)
        page.locator('#homeOpen').click()
        ck(f'{device}: PSPS return home',page.locator('#homeView').is_visible())
        page.locator('#homeFeatured [data-home-topic="mps"]').click()
        ck(f'{device}: MPS 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: six MPS mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: MPS PHN-style atlas layout',atlas_layout_ok(page,width))
        ck(f'{device}: default MPS mechanism', 'Motor endplate' in page.locator('.mech-head h3').inner_text())
        page.locator('[data-mech="mps-referral"]').click()
        ck(f'{device}: MPS referred pain mechanism detail', 'Referred pain' in page.locator('.mech-head h3').inner_text())
        page.locator('#homeOpen').click()
        page.evaluate("location.hash='#/topic/mps'")
        page.wait_for_timeout(30)
        ck(f'{device}: MPS hash route',page.locator('#lessonView').is_visible() and page.locator('#navList .nav-item').count()==12)
        page.locator('#homeOpen').click()
        ck(f'{device}: MPS return home',page.locator('#homeView').is_visible())
        page.locator('#homeFeatured [data-home-topic="oih"]').click()
        ck(f'{device}: OIH 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: OIH six mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: OIH PHN-style atlas layout',atlas_layout_ok(page,width))
        ck(f'{device}: OIH default MOR mechanism','MOR' in page.locator('.mech-head h3').inner_text())
        page.locator('[data-mech="oih-hcn"]').click()
        ck(f'{device}: OIH HCN mechanism detail','HCN2' in page.locator('.mech-head h3').inner_text())
        page.locator('#homeOpen').click()
        page.evaluate("location.hash='#/topic/oih'")
        page.wait_for_timeout(30)
        ck(f'{device}: OIH deep link',page.locator('#lessonView').is_visible() and page.locator('#navList .nav-item').count()==12)
        page.locator('#homeOpen').click()
        ck(f'{device}: OIH return home',page.locator('#homeView').is_visible())
        page.locator('#homeFeatured [data-home-topic="reg"]').click()
        ck(f'{device}: Regulation 13 modules',page.locator('#navList .nav-item').count()==13)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: Regulation six policy nodes',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: Regulation PHN-style atlas layout',atlas_layout_ok(page,width))
        ck(f'{device}: Regulation default hierarchy', 'Regulatory hierarchy' in page.locator('.mech-head h3').inner_text())
        page.locator('[data-mech="reg-days"]').click()
        ck(f'{device}: Regulation time limits','Clinical duration' in page.locator('.mech-head h3').inner_text())
        page.locator('#homeOpen').click()
        page.evaluate("location.hash='#/topic/reg'")
        page.wait_for_timeout(30)
        ck(f'{device}: Regulation deep link',page.locator('#lessonView').is_visible() and page.locator('#navList .nav-item').count()==13)
        page.locator('#homeOpen').click()
        ck(f'{device}: Regulation return home',page.locator('#homeView').is_visible())
        # Seven literature panels (five articles each), while regulation and basics stay unchanged.
        for evidence_id, evidence_index in [('crps',10),('phn',11),('tn',10),
                                            ('fibro',10),('psps',10),('mps',10),('oih',10)]:
            page.evaluate("(topic) => { location.hash = '#/topic/' + topic }",evidence_id)
            page.wait_for_timeout(50)
            page.locator(f'#navList button[data-nav="{evidence_index}"]').click()
            page.locator('#nextBtn').click()
            panel=page.locator('#stageContent details.paper-collection')
            ck(f'{device}: {evidence_id} literature panel present',panel.count()==1)
            panel.locator('summary').click()
            card=page.locator('#stageContent .paper-collection .paper-card')
            ck(f'{device}: {evidence_id} five article cards',card.count()==5 and card.first.is_visible())
            ck(f'{device}: {evidence_id} article metadata',page.locator('#stageContent .paper-card .paper-title').count()==5 and page.locator('#stageContent .paper-card .paper-type').count()==5 and page.locator('#stageContent .paper-card .paper-meta').count()==5)
            ck(f'{device}: {evidence_id} findings and limitations',page.locator('#stageContent .paper-card .paper-finding').count()==5 and page.locator('#stageContent .paper-card .paper-limits').count()==5)
            doi_links=page.locator('#stageContent .paper-card a.paper-doi')
            ck(f'{device}: {evidence_id} five DOI links',doi_links.count()==5 and all((doi_links.nth(n).get_attribute('href') or '').startswith('https://doi.org/') for n in range(5)))
        page.locator('#homeOpen').click()
        # New anatomy courses: preserve existing nine topics and storage formats.
        for anatomy_id, default_node, second_node in [
            ('cervical','cp-sensory','cp-ansa'),
            ('brachial','bp-roots','bp-trunks')
        ]:
            page.evaluate("(id) => { location.hash = '#/topic/' + id }",anatomy_id)
            page.wait_for_timeout(35)
            ck(f'{device}: {anatomy_id} 10 modules',page.locator('#navList .nav-item').count()==10 and page.locator('#lessonView').is_visible())
            page.locator('#navList button[data-nav="0"]').click()
            ck(f'{device}: {anatomy_id} free reading and image gallery',not page.locator('#stageNav').is_visible() and page.locator('.atlas-figure img').count()>=4 and page.locator('.atlas-reading').count()==4)
            page.locator('#navList button[data-nav="1"]').click()
            ck(f'{device}: {anatomy_id} six atlas nodes',page.locator('#stageContent .mechanism-button').count()==6)
            ck(f'{device}: {anatomy_id} atlas PHN grid',atlas_layout_ok(page,width))
            ck(f'{device}: {anatomy_id} default node',page.locator(f'[data-mech="{default_node}"]').get_attribute('class').find('active')!=-1)
            page.locator(f'[data-mech="{second_node}"]').click()
            ck(f'{device}: {anatomy_id} detail selectable',page.locator(f'[data-mech="{second_node}"]').get_attribute('class').find('active')!=-1 and page.locator('.mech-head h3').count()==1)
            page.locator('#navList button[data-nav="8"]').click()
            panel=page.locator('#stageContent details.paper-collection')
            ck(f'{device}: {anatomy_id} five-paper panel',panel.count()==1)
            panel.locator('summary').click()
            ck(f'{device}: {anatomy_id} five original DOI cards',page.locator('#stageContent .paper-card').count()==5 and page.locator('#stageContent a.paper-doi').count()==5)
            page.locator('#navList button[data-nav="9"]').click()
            ck(f'{device}: {anatomy_id} five clinical cases',page.locator('#stageContent .reveal-btn').count()==5)
            page.locator('#stageContent .reveal-btn').first.click()
            ck(f'{device}: {anatomy_id} answer reveal works',page.locator('#stageContent .reveal.open').count()==1)
            page.locator('#homeOpen').click()
            ck(f'{device}: {anatomy_id} return home',page.locator('#homeView').is_visible())
        page.locator('#homeFeatured [data-home-topic="basics"]').click()
        ck(f'{device}: basics 4 guided modules',page.locator('#lessonView').is_visible() and page.locator('#navList .nav-item').count()==4)
        page.locator('#homeOpen').click()
        ck(f'{device}: no horizontal overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
        ck(f'{device}: zero JS runtime errors',len(errors)==0)
        context.close()
    browser.close()

ck('static: no private Notion page URLs','app.notion.com/p/' not in html)
ck('static: public preview medical disclaimer','臨床處置內容仍持續接受專業審閱' in html)
ck('static: DOI source links',html.count('https://doi.org/')>=5)
ck('static: no remote JS dependency',not re.search(r'<script[^>]+src=[\x22\x27]https?://',html))
ck('static: 4 learning stages preserved',"const stages=['先建立概念','拆解原理','帶到臨床','讀後整理'];" in html)
ck('static: no user identifiable string',not any(s in html for s in ['家豪','Chia-Hao','亞東醫院','病歷號','病人姓名']))

report={'date':'2026-11-20','passed':sum(x['pass'] for x in checks),'failed':sum(not x['pass'] for x in checks),'checks':checks,'full_medical_review_completed':False,'live_pages_browser_check_completed':False,'scope':'Local Chromium smoke tests, with test-only in-memory storage shim'}
(root/'qa-results.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f"Passed {report['passed']}; failed {report['failed']}")
if report['failed']:raise SystemExit(1)
