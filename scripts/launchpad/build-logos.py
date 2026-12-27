"""Works out the logo for every tool and writes launchpad/logos.js.
Usage: build-logos.py LOBEHUB_ICONS_DIR SIMPLE_ICONS_PACKAGE_DIR ICONIFY_LOGOS_JSON
1. Saved logo file (launchpad/logos/) from open icon collections.
2. GitHub projects: the owner's own picture.  3. Everything else: the icon from the company's website."""
import json,re,sys
from pathlib import Path
from urllib.parse import urlparse
L,S,I=map(Path,sys.argv[1:4])
D=Path(__file__).resolve().parents[2]/'launchpad';O=D/'logos';O.mkdir(exist_ok=True)
tools=json.loads((D/'catalog.js').read_text()[15:-1])['tools']
lobe='''chat=openai claude gemini runway kling luma pika capcut firefly=adobefirefly ideogram midjourney eleven=elevenlabs isolator=elevenlabs elevenmusic=elevenlabs suno udio replit lovable cursor v0 github=githubcopilot perplex=perplexity notebook=notebooklm deepl deeplwrite=deepl ollama lmstudio hugging=huggingface comfy=comfyui mesh=meshy tripo n8n make dify colab adobe figma word=copilot copilotstudio=copilot grok openweb=openwebui fishaudio aistudio seedance=bytedance hailuo wan=qwen pixverse vidu ltx=lightricks hunyuanvideo=hunyuan hunyuan3d=hunyuan metaai flux=bfl krea recraft vectorizer=vectorizerai topaz=topazlabs claudecode codex antigravity windsurf devin cline opencode manus crewai notion anthropicacademy=anthropic musicgen=meta adobeexpress=adobe flow=google edgegallery=google'''
simple='''zapier resolve=davinciresolve audacity semantic=semanticscholar blender mermaid qgis map=mapbox kaggle wolfram framer photopea bandlab veed kdenlive picsart pixlr gimp krita googlescholar pubmed zotero archiveorg=internetarchive ilovepdf tinkercad freecad openscad sketchfab langflow ifttt nodered deepnote duckdb googleearth arcgis storymaps=arcgis earthengine=googleearthengine maplibre osm=openstreetmap buffer khan=khanacademy khanmigo=khanacademy quizlet anki duolingo quickbooks mymaps=googlemaps sheets=googlesheets'''
logos='''bolt=bolt-icon descript=descript-icon otter=otter-ai calibre=calibre-icon eraser=eraser-icon illustrator=adobe-illustrator photoshop=adobe-photoshop lightroom=adobe-lightroom cartesia=cartesia-icon hume=hume-icon higgsfield=higgsfield-icon bubble=bubble-icon airtable powerbi=microsoft-power-bi tableau=tableau-icon grammarly=grammarly-icon hubspot'''
pairs=lambda s:[(x.split('=')*2)[:2] for x in s.split()]
hexes={x['slug'] if 'slug' in x else re.sub(r'[^a-z0-9]','',x['title'].lower()):x['hex'] for x in json.loads((S/'data/simple-icons.json').read_text())}
out={};missing=[]
def save(k,svg):(O/(k+'.svg')).write_text(svg);out[k]='logos/'+k+'.svg'
for k,n in pairs(lobe):
 f=next((p for p in (L/(n+'-color.svg'),L/(n+'.svg')) if p.exists()),None)
 save(k,f.read_text().replace('currentColor','#111')) if f else missing.append(k)
for k,n in pairs(simple):
 f=S/'icons'/(n+'.svg')
 save(k,f.read_text().replace('<svg ','<svg fill="#%s" '%hexes.get(n,'222222'),1)) if f.exists() else missing.append(k)
J=json.loads(I.read_text())
for k,n in pairs(logos):
 x=J['icons'].get(n)
 if x and max(x.get('width',256),x.get('height',256))/min(x.get('width',256),x.get('height',256))<1.7:save(k,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %s %s">%s</svg>'%(x.get('width',256),x.get('height',256),x['body'].replace('currentColor','#111')))
 else:missing.append(k)
# Better address for the icon when the launch link points at a shared page.
SITE=dict(worldlabs='worldlabs.ai',copernicus='dataspace.copernicus.eu',excel='excel.cloud.microsoft',powerautomate='make.powerautomate.com',msdesigner='designer.microsoft.com',fusion='autodesk.com',macwhisper='macwhisper.com',seedance='seed.bytedance.com',adobepod='podcast.adobe.com')
# These have no real logo to load (only a developer photo or random pattern), so they keep the letter.
LETTER={'pocket','acestep','koboldcpp','umap'}
out['aider']='https://github.com/Aider-AI.png?size=96'
for k,t in tools.items():
 if k in out or k in LETTER:continue
 u=urlparse(t['url']);h=SITE.get(k,u.netloc)
 out[k]='https://github.com/%s.png?size=96'%u.path.split('/')[1] if h=='github.com' else 'https://www.google.com/s2/favicons?sz=128&domain='+h
(D/'logos.js').write_text('window.LOGOS='+json.dumps(out,separators=(',',':'))+';\n')
print('saved',sum(v.startswith('logos/') for v in out.values()),'github',sum('github.com/' in v for v in out.values()),'website',sum('s2/' in v for v in out.values()),'not in collections:',missing)
