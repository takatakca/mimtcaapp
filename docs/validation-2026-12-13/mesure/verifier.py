"""Contrôle hors connexion des mesures Chromium, sans relancer de navigateur."""
from pathlib import Path
import hashlib, json
root=Path(__file__).parent
sources=['baseline','patched','portal-measures','component','component-patched']
docs={s:json.loads((root/f'{s}.json').read_text()) for s in sources}
rows=[t for d in docs.values() for t in d['tests']]
assert all(d['revision']=='a31535f77cd7503c5f789082e3c396bbeec8d5c8' and d['thirdPartyNetworkPassThrough'] is False for d in docs.values())
assert len(rows)==104 and not any(t['privateMarkerInCommands'] or t['cookieCount'] for t in rows)
for lang in ('fr','en'):
    read=lambda key:{t['stage']:t for t in docs[key]['tests'] if t['lang']==lang}
    base,web,portal,component,fixed=map(read,sources)
    assert [len(x) for x in (base,web,portal,component,fixed)]==[9,9,8,13,13]
    for x in (base,web):
        for step in ['initial','denied-hold','denied-reload','invalid-reload']:
            assert not x[step]['scriptHosts'] and x[step]['consent']['analytics_storage']=='denied'
        assert all(x['initial']['consent'][k]=='denied' for k in ['ad_storage','ad_user_data','ad_personalization','analytics_storage'])
        assert x['initial']['hasBanner'] and x['invalid-reload']['hasBanner'] and x['denied-hold']['affiliateStored']
        assert len(x['granted-reload']['scriptHosts'])==2 and len(x['granted-hold']['configs'])==2
    steps=['denied-hold','grant-without-hold','granted-hold','withdrawn-hold','withdrawn-other-tab-hold']
    assert [len(base[k]['events']) for k in steps]==[2,2,4,6,2]
    assert [len(web[k]['events']) for k in steps]==[0,0,2,2,0]
    assert web['granted-hold']['events']==[['generate_lead',{'method':'number_picker','send_to':'G-TEST000001'}],['conversion',{'send_to':'AW-0000000000/TestOnly'}]]
    assert web['granted-hold']['overrides']==[{'page_location':'https://web.invalid/'+('en/' if lang=='en' else ''),'page_referrer':''}]
    assert web['withdrawn-other-tab-hold']['consent']['analytics_storage']=='denied'
    assert [portal['demo-consent-'+s]['personalisedSwitch'] for s in ['off','on','withdrawn']]==[False,True,False]
    assert not any(t['events'] or t['configs'] for t in portal.values())
    assert portal['demo-list']['adMode']=='placeholder'
    assert list(portal['demo-activity']['summary'].values())==['3','2','1','6:59','2:20']
    assert portal['demo-activity']['summary']==portal['demo-line']['summary']
    assert list(portal['demo-empty-range']['summary'].values())==['0','0','0','—','—']
    for s in ['call','excluded']:
        assert component['resolved-'+s]['scriptHosts'] and not fixed['resolved-'+s]['scriptHosts']
    for s in ['granted','refused','unset','error']:
        assert component['pending-'+s]['queuedUnits']==1 and fixed['pending-'+s]['queuedUnits']==0
        assert fixed['resolved-'+s]['queuedUnits']==1 and fixed['resolved-'+s]['adNpa']==(0 if s=='granted' else 1)
    assert not fixed['resolved-premium']['scriptHosts']
files=sorted([*root.glob('*.patch'),*(root/'screens').glob('*.png'),*(root.glob('*.json'))])
sha={str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in files if p.name!='index.json'}
index={'revision':docs['baseline']['revision'],'execution':'Locale, Chromium 156.0.8078.79, captures 1400 × 960, fr-CA et en-CA','production_verifiee':False,'relais_reseau':False,'observations':len(rows),'observations_par_fichier':{k+'.json':len(d['tests']) for k,d in docs.items()},'captures':len(list((root/'screens').glob('*.png'))),'tests':{'vitrine_corrigee':84,'publicite_portail_origine':21,'publicite_portail_corrigee':23,'calculs_affaires':8},'sha256':sha}
if (root/'index.json').is_file(): assert index==json.loads((root/'index.json').read_text())
else: (root/'index.json').write_text(json.dumps(index,indent=2,ensure_ascii=False)+'\n')
print('OK',len(rows),'observations,',index['captures'],'captures,',len(sha),'empreintes')
