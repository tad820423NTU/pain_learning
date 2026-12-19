"""Serve the actual site locally and test it in isolated Chromium profiles."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from pathlib import Path
from playwright.sync_api import sync_playwright
from datetime import datetime
from zoneinfo import ZoneInfo
import json
import os
import re

root=Path(__file__).resolve().parent.parent
html=(root/'index.html').read_text(encoding='utf-8')
app=html+'\n'.join((root/path).read_text(encoding='utf-8') for path in re.findall(r'<script src="(chapters/[^"]+)"',html))

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

server=ThreadingHTTPServer(('127.0.0.1',0),partial(QuietHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html'
checks=[]
preview=root/'qa-preview'
preview.mkdir(exist_ok=True)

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
    if os.getenv('CHROMIUM_PATH'):opts['executable_path']=os.environ['CHROMIUM_PATH']
    browser=p.chromium.launch(**opts)
    for width,device in [(1440,'desktop'),(768,'tablet'),(390,'mobile')]:
        context=browser.new_context(viewport={'width':width,'height':900})
        page=context.new_page()
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(7000)
        page.route('https://**/*',lambda route:route.abort())
        page.goto(url,wait_until='domcontentloaded')
        page.wait_for_timeout(50)
        page.screenshot(path=str(preview/(device+'-home.png')))
        ck(f'{device}: landing visible',page.locator('#homeView').is_visible() and not page.locator('#lessonView').is_visible())
        ck(f'{device}: three starting points',page.locator('#homeFeatured .featured-card').count()==3)
        ck(f'{device}: 26 catalog topics',page.locator('#homeCatalog .topic-card').count()==26)
        ck(f'{device}: every topic is live',page.locator('#homeCatalog .topic-card:not(.live)').count()==0)
        boxes=[page.locator('.home-step').nth(i).bounding_box() for i in range(4)]
        ck(f'{device}: four-step balanced layout',len(set(round(b['y']) for b in boxes))==(1 if width>=720 else 2))
        ck(f'{device}: home-step equal widths',max(b['width'] for b in boxes)-min(b['width'] for b in boxes)<2)
        page.locator('#homeSearch').fill('pHn')
        ck(f'{device}: case-insensitive search',page.locator('#homeCatalog .topic-card').count()==1)
        page.locator('#homeSearch').fill('')
        page.locator('button[data-home-group="解剖"]').click()
        ck(f'{device}: anatomy filter',page.locator('#homeCatalog .topic-card').count()==6)
        page.locator('button[data-home-group="全部"]').click()
        page.locator('#homeCatalog [data-home-topic="crps"]').click()
        page.locator('#lessonView').wait_for()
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
        page.locator('#homeView').wait_for()
        ck(f'{device}: return home',page.locator('#homeView').is_visible())
        page.locator('#homeCatalog [data-home-topic="crps"]').click()
        page.locator('#lessonView').wait_for()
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
        page.locator('#homeView').wait_for()
        page.locator('#homeCatalog [data-home-topic="tn"]').click()
        page.locator('#lessonView').wait_for()
        ck(f'{device}: TN 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: six TN mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: TN PHN-style atlas layout',atlas_layout_ok(page,width))
        page.locator('[data-mech="tn-ephaptic"]').click()
        ck(f'{device}: TN mechanism detail','Ephaptic' in page.locator('.mech-head h3').inner_text())
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        page.locator('#homeCatalog [data-home-topic="fibro"]').click()
        page.locator('#lessonView').wait_for()
        ck(f'{device}: Fibromyalgia 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: six Fibromyalgia mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: Fibromyalgia PHN-style atlas layout',atlas_layout_ok(page,width))
        page.locator('[data-mech="fm-small"]').click()
        ck(f'{device}: Fibromyalgia mechanism detail','Small-fiber' in page.locator('.mech-head h3').inner_text())
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        page.locator('#homeCatalog [data-home-topic="psps"]').click()
        page.locator('#lessonView').wait_for()
        ck(f'{device}: PSPS 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: six PSPS mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: PSPS PHN-style atlas layout',atlas_layout_ok(page,width))
        ck(f'{device}: default PSPS mechanism', 'Residual' in page.locator('.mech-head h3').inner_text())
        page.locator('[data-mech="ps-scar"]').click()
        ck(f'{device}: PSPS fibrosis mechanism detail', 'fibrosis' in page.locator('.mech-head h3').inner_text().lower())
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        page.evaluate("location.hash='#/topic/psps'")
        page.wait_for_timeout(30)
        ck(f'{device}: PSPS hash route',page.locator('#lessonView').is_visible() and page.locator('#navList .nav-item').count()==12)
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        ck(f'{device}: PSPS return home',page.locator('#homeView').is_visible())
        page.locator('#homeCatalog [data-home-topic="mps"]').click()
        page.locator('#lessonView').wait_for()
        ck(f'{device}: MPS 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: six MPS mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: MPS PHN-style atlas layout',atlas_layout_ok(page,width))
        ck(f'{device}: default MPS mechanism', 'Motor endplate' in page.locator('.mech-head h3').inner_text())
        page.locator('[data-mech="mps-referral"]').click()
        ck(f'{device}: MPS referred pain mechanism detail', 'Referred pain' in page.locator('.mech-head h3').inner_text())
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        page.evaluate("location.hash='#/topic/mps'")
        page.wait_for_timeout(30)
        ck(f'{device}: MPS hash route',page.locator('#lessonView').is_visible() and page.locator('#navList .nav-item').count()==12)
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        ck(f'{device}: MPS return home',page.locator('#homeView').is_visible())
        page.locator('#homeCatalog [data-home-topic="oih"]').click()
        page.locator('#lessonView').wait_for()
        ck(f'{device}: OIH 12 modules',page.locator('#navList .nav-item').count()==12)
        page.locator('#navList button[data-nav="2"]').click()
        page.locator('#nextBtn').click()
        ck(f'{device}: OIH six mechanisms',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: OIH PHN-style atlas layout',atlas_layout_ok(page,width))
        ck(f'{device}: OIH default MOR mechanism','MOR' in page.locator('.mech-head h3').inner_text())
        page.locator('[data-mech="oih-hcn"]').click()
        ck(f'{device}: OIH HCN mechanism detail','HCN2' in page.locator('.mech-head h3').inner_text())
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        page.evaluate("location.hash='#/topic/oih'")
        page.wait_for_timeout(30)
        ck(f'{device}: OIH deep link',page.locator('#lessonView').is_visible() and page.locator('#navList .nav-item').count()==12)
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        ck(f'{device}: OIH return home',page.locator('#homeView').is_visible())
        page.locator('#homeCatalog [data-home-topic="reg"]').click()
        page.locator('#lessonView').wait_for()
        page.locator('#modes [data-view="learn"]').click()
        page.locator('#navList button[data-nav="12"]').wait_for()
        ck(f'{device}: Regulation 13 modules',page.locator('#navList .nav-item').count()==13)
        page.locator('#navList button[data-nav="2"]').click()
        ck(f'{device}: Regulation six policy nodes',page.locator('.mechanism-button').count()==6)
        ck(f'{device}: Regulation PHN-style atlas layout',atlas_layout_ok(page,width))
        ck(f'{device}: Regulation default hierarchy', 'Regulatory hierarchy' in page.locator('.mech-head h3').inner_text())
        page.locator('[data-mech="reg-days"]').click()
        ck(f'{device}: Regulation time limits','Clinical duration' in page.locator('.mech-head h3').inner_text())
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        page.evaluate("location.hash='#/topic/reg'")
        page.wait_for_timeout(30)
        ck(f'{device}: Regulation deep link',page.locator('.scenario-grid [data-scenario]').count()==8)
        page.locator('[data-scenario="3"]').click()
        page.screenshot(path=str(preview/(device+'-reg.png')))
        ck(f'{device}: lost drugs case','藥品遺失' in page.locator('.scenario').inner_text())
        page.locator('#modes [data-view="rules"]').click()
        page.locator('#lawSearch').fill('貼片')
        ck(f'{device}: search guidance',0<page.locator('#lawList .rule').count()<14)
        page.locator('#lawSearch').fill('')
        page.locator('[data-law="法律義務"]').click()
        ck(f'{device}: legal hierarchy',page.locator('#lawList .rule').count()==3)
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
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
        page.locator('#homeView').wait_for()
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
            page.locator('#homeView').wait_for()
            ck(f'{device}: {anatomy_id} return home',page.locator('#homeView').is_visible())
        page.locator('#homeCatalog [data-home-topic="basics"]').click()
        page.locator('#lessonView').wait_for()
        ck(f'{device}: basics 11 guided modules',page.locator('#lessonView').is_visible() and page.locator('#navList .nav-item').count()==11)
        page.locator('.case-thread summary').first.click()
        ck(f'{device}: opening clinical question',page.locator('.case-thread details[open]').count()==1)
        page.locator('#modes [data-view="circuit"]').click()
        page.locator('.circuit button').nth(2).click()
        page.locator('#navList [data-nav="4"][aria-current="true"]').wait_for()
        ck(f'{device}: circuit link opens ascending pathway','上行' in page.locator('#chapterTitle').inner_text())
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        # Every mode and module, using browser DOM and measuring layout at each viewport.
        problems=page.evaluate("""() => {
          const bad=[];
          const visit=(k,v)=>{
            history.replaceState(null,'','#/topic/'+k+'/'+v);
            routeByHash();
            if(mode!==v||id!==k||el('heroTitle').textContent!==topic(k).title)bad.push(k+'/'+v);
          };
          const fits=label=>{
            if(document.documentElement.scrollWidth>innerWidth+2)bad.push(label+' width '+document.documentElement.scrollWidth);
          };
          for(const k of ids){
            for(const [v] of modes(k)){
              visit(k,v);
              if(v==='learn'){
                for(let i=0;i<topicModules[k].length;i++){
                  current=i;
                  const count=el('stageNav').hidden?1:4;
                  for(let j=0;j<count;j++){
                    store.steps[i]=j;render();
                    const s=el('stageContent'),label=[k,i,j].join('/');
                    if(!s.textContent.trim()||s.textContent.includes('undefined'))bad.push(label+' empty');
                    const atlas=[...s.querySelectorAll('.mechanism-button')];
                    if(atlas.length){
                      const r=atlas.map(b=>b.getBoundingClientRect());
                      if(r.length!==6||r.some(b=>Math.abs(b.width-r[0].width)>2||b.width<80))bad.push(label+' grid');
                      if(innerWidth>520 ? r[0].top!==r[1].top||r[0].left!==r[2].left : r[0].top>=r[1].top)bad.push(label+' layout');
                      for(const b of atlas){
                        b.click();
                        if(!b.classList.contains('active')||!s.querySelector('.mech-head h3')?.textContent)bad.push(label+' node');
                      }
                    }
                    if(k!=='reg'&&i===topicModules[k].length-2&&(count===1||j===1)){
                      const stack=s.querySelector('details.paper-collection');
                      if(!stack)bad.push(label+' missing papers');
                      else{
                        stack.open=true;
                        const articles=[...stack.querySelectorAll('.paper-card')];
                        if(articles.length!==5||!articles.every(a=>a.querySelector('.paper-doi')?.href.startsWith('https://doi.org/') && a.querySelector('.paper-title')?.textContent.trim() && a.querySelector('.paper-finding') && a.querySelector('.paper-limits')))bad.push(label+' references');
                      }
                    }
                    for(const d of s.querySelectorAll('.proof,.case-thread details'))d.open=true;
                    fits(label);
                  }
                }
              }else{
                if(v==='cases'&&document.querySelectorAll('#altView .quiz-card').length!==5)bad.push(k+' cases');
                if(v==='quick'&&document.querySelectorAll('.quicklist li').length<4)bad.push(k+' quick review');
                fits(k+'/'+v);
              }
            }
          }
          visit('lumbar','compare');
          return bad;
        }""")
        if problems: print('VIEW FAILURES',device,problems[:30])
        ck(f'{device}: complete course sweep (97 views, 295 modules, 871 reading screens)',not problems)
        page.locator('[data-nerve="1"]').click()
        page.screenshot(path=str(preview/(device+'-lumbar.png')))
        ck(f'{device}: select nerve branch',page.locator('[data-nerve="1"]').get_attribute('aria-pressed')=='true')
        page.locator('[data-mask]').click()
        ck(f'{device}: conceal labels','?' in page.locator('.network').text_content())
        page.locator('[data-compare="0"]').select_option('2')
        ck(f'{device}: comparison selector',page.locator('[data-compare="0"]').input_value()=='2')
        page.locator('#modes [data-view="localize"]').click()
        page.locator('[data-locate="3"]').click()
        page.locator('.recall summary').first.click()
        ck(f'{device}: reveal localization',page.locator('.recall[open]').count()==1)
        page.locator('#modes [data-view="learn"]').click()
        page.locator('#navList [data-nav="0"]').click()
        page.locator('.atlas-figure').first.scroll_into_view_if_needed()
        page.wait_for_function("document.querySelector('.atlas-figure img').naturalWidth > 0")
        page.locator('.atlas-figure img').first.click()
        page.locator('#figureViewer[open]').wait_for()
        page.locator('#largePicture').click()
        ck(f'{device}: local atlas zoom',page.locator('#largePicture.zoomed').count()==1)
        page.keyboard.press('ArrowRight')
        ck(f'{device}: gallery next',page.locator('#imageIndex').inner_text()=='2 / 4')
        page.locator('#largePicture').evaluate('img=>img.decode()')
        ck(f'{device}: viewer and caption agree',page.locator('#largePicture').get_attribute('alt')==page.locator('#imageHeading').inner_text())
        page.screenshot(path=str(preview/(device+'-viewer.png')))
        page.keyboard.press('Escape')
        page.locator('#figureViewer').wait_for(state='hidden')
        page.route('**/media/atlas/*.jpg',lambda route:route.abort())
        page.locator('#navList [data-nav="5"]').click()
        page.locator('.atlas-figure').first.scroll_into_view_if_needed()
        page.locator('.source-fallback').first.wait_for()
        page.unroute('**/media/atlas/*.jpg')
        ck(f'{device}: blocked image uses original reference',page.locator('.source-fallback').first.get_attribute('href').startswith('https://doi.org/'))
        page.locator('#modes [data-view="cases"]').click()
        page.locator('[data-case="0"]').wait_for()
        wrong,correct=page.evaluate('[(questions.lumbar[0].answer+1)%3,questions.lumbar[1].answer]')
        page.locator(f'[data-answer="0,{wrong}"]').click()
        page.locator(f'[data-answer="1,{correct}"]').click()
        page.reload(wait_until='domcontentloaded')
        ck(f'{device}: reload answers',page.locator('.quiz-card .reason').count()==2 and page.locator('.wrong').count()==1)
        page.locator('[data-retry="wrong"]').click()
        ck(f'{device}: retry only mistakes',page.locator('.quiz-card .reason').count()==1 and page.locator('[data-case="1"] .right').count()==1)
        page.locator('#homeOpen').click()
        page.locator('.backup summary').click()
        with page.expect_download() as event:
            page.locator('#exportBtn').click()
        backup=event.value.path().read_bytes()
        ck(f'{device}: exported notes',json.loads(backup)['topics']['crps']['notes']['0']=='study-note-persisted')
        def upload(data):
            page.locator('#importFile').set_input_files({'name':'backup.json','mimeType':'application/json','buffer':data})
        upload(b'{"format":"pain-study-room/1","topics":{"crps":{"done":[99],"notes":{},"steps":{}}}}')
        page.locator('#backupStatus',has_text="匯入失敗").wait_for()
        ck(f'{device}: invalid backup leaves notes unchanged',page.evaluate("JSON.parse(localStorage.getItem(storageKey('crps'))).notes[0]")=='study-note-persisted')
        page.evaluate("localStorage.removeItem(storageKey('crps'))")
        page.once('dialog',lambda d:d.accept())
        upload(backup)
        page.locator('#backupStatus',has_text='已匯入').wait_for()
        ck(f'{device}: restored original notes',page.evaluate("JSON.parse(localStorage.getItem(storageKey('crps'))).notes[0]")=='study-note-persisted')
        # The library dialog is launched inside a lesson. Home already contains the full catalog.
        page.locator('#homeCatalog [data-home-topic="crps"]').click()
        page.locator('#libraryOpen').click()
        page.locator('#librarySearch').fill('股外側皮神經')
        ck(f'{device}: library nerve search',page.locator('#catalogList [data-home-topic="lumbar"]').count()==1)
        page.keyboard.press('Escape')
        page.locator('#glossaryOpen').click()
        page.locator('#termSearch').fill('LAST')
        ck(f'{device}: glossary lookup','局部麻醉藥' in page.locator('#termResults').inner_text())
        page.keyboard.press('Escape')
        page.locator('#homeOpen').click()
        page.locator('#homeView').wait_for()
        if errors: print('RUNTIME',errors[:8])
        ck(f'{device}: no horizontal overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
        ck(f'{device}: zero JS runtime errors',len(errors)==0)
        context.close()
    browser.close()

ck('static: no private Notion page URLs','app.notion.com/p/' not in app)
ck('static: public preview medical disclaimer','臨床處置內容仍持續接受專業審閱' in app)
ck('static: DOI source links',html.count('https://doi.org/')>=5)
ck('static: no remote JS dependency',not re.search(r'<script[^>]+src=[\x22\x27]https?://',html))
ck('static: 4 learning stages preserved',"const stages=['先建立概念','拆解原理','帶到臨床','讀後整理'];" in html)
ck('static: no user identifiable string',not any(s in app for s in ['家豪','Chia-Hao','亞東醫院','病歷號','病人姓名']))

server.shutdown()
server.server_close()
report={'date':datetime.now(ZoneInfo('Asia/Taipei')).date().isoformat(),'passed':sum(x['pass'] for x in checks),'failed':sum(not x['pass'] for x in checks),'checks':checks,'full_medical_review_completed':False,'live_pages_browser_check_completed':False,'scope':'Chromium on localhost, real localStorage, external resources deliberately blocked'}
(root/'qa-results.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
for i in range(0,len(checks),12):
    print('QA_BATCH '+json.dumps([x['check'] for x in checks[i:i+12]],ensure_ascii=False))
print(f"Passed {report['passed']}; failed {report['failed']}")
if report['failed']:raise SystemExit(1)
