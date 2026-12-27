import json
from pathlib import Path
# Each capability is independently named and maps to deliberately selected launch destinations.
tools={}
def tool(k,n,u,d,mode='Web'):
 tools[k]={'name':n,'url':u,'description':d,'mode':mode}
tool('chat','ChatGPT','https://chatgpt.com/','General reasoning, writing, data analysis and visual creation.')
tool('claude','Claude','https://claude.ai/','Writing, reasoning and code assistance.')
tool('gemini','Gemini','https://gemini.google.com/','Multimodal assistant, writing and analysis.')
tool('runway','Runway','https://app.runwayml.com/','Generative video and visual editing.')
tool('kling','Kling AI','https://kling.ai/','Image-to-video and text-to-video generation.')
tool('luma','Luma Dream Machine','https://dream-machine.lumalabs.ai/','Generate and animate video.')
tool('pika','Pika','https://pika.art/','Short AI video generation and effects.')
tool('capcut','CapCut','https://www.capcut.com/','Video editing, captions and phone-friendly workflow.')
tool('descript','Descript','https://www.descript.com/','Text-based audio and video editing.')
tool('resolve','DaVinci Resolve','https://www.blackmagicdesign.com/products/davinciresolve','Professional editing, color and audio.','Download')
tool('firefly','Adobe Firefly','https://firefly.adobe.com/','Generative image and visual editing tools.')
tool('ideogram','Ideogram','https://ideogram.ai/','Image generation with typography.')
tool('midjourney','Midjourney','https://www.midjourney.com/','Illustration and concept art generation.')
tool('canva','Canva','https://www.canva.com/','Graphic design and presentation creation.')
tool('photoroom','Photoroom','https://www.photoroom.com/','Product imagery and background editing.')
tool('upscale','Upscayl','https://upscayl.org/','Local AI image upscaling.','Download')
tool('eleven','ElevenLabs','https://elevenlabs.io/','Synthetic speech, voice design and sound effects.')
tool('adobepod','Adobe Podcast','https://podcast.adobe.com/','Speech enhancement and podcast creation.')
tool('audacity','Audacity','https://www.audacityteam.org/','Audio editing; optional AI plugin workflows.','Download')
tool('whisper','Whisper','https://github.com/openai/whisper','Open-source speech recognition.','Local setup')
tool('suno','Suno','https://suno.com/','Original song and instrumental generation.')
tool('udio','Udio','https://www.udio.com/','Original music generation.')
tool('replit','Replit','https://replit.com/','Build, test and deploy software.')
tool('bolt','Bolt','https://bolt.new/','Browser-based AI app prototyping.')
tool('lovable','Lovable','https://lovable.dev/','Build web applications from descriptions.')
tool('cursor','Grok Build (was Cursor)','https://cursor.com/','Code editor with built-in AI agents. Renamed from Cursor in November 2026.','Download')
tool('v0','v0','https://v0.app/','Generate web UI and app prototypes.')
tool('github','GitHub Copilot','https://github.com/features/copilot','AI coding assistance.')
tool('perplex','Perplexity','https://www.perplexity.ai/','Web research with cited sources.')
tool('notebook','Gemini Notebook (NotebookLM)','https://notebooklm.google.com/','Source-grounded document notebooks.')
tool('elicit','Elicit','https://elicit.com/','Research paper discovery and evidence synthesis.')
tool('consensus','Consensus','https://consensus.app/','Search research literature.')
tool('scite','Scite','https://scite.ai/','Research citations and context.')
tool('semantic','Semantic Scholar','https://www.semanticscholar.org/','Scholarly paper discovery.')
tool('gamma','Gamma','https://gamma.app/','Generate presentations and visual documents.')
tool('deepl','DeepL','https://www.deepl.com/translator','Translate text and documents.')
tool('tesseract','Tesseract','https://github.com/tesseract-ocr/tesseract','Open-source OCR for scanned text.','Local setup')
tool('ollama','Ollama','https://ollama.com/','Run local language models.','Download')
tool('lmstudio','LM Studio','https://lmstudio.ai/','Desktop local-model experimentation.','Download')
tool('pocket','PocketPal AI','https://github.com/a-ghorbani/pocketpal-ai','On-device AI model runner for phones.','App / setup')
tool('hugging','Hugging Face','https://huggingface.co/models','Discover downloadable models.')
tool('comfy','ComfyUI','https://www.comfy.org/','Custom node-based generative media workflows.','Local setup')
tool('mesh','Meshy','https://www.meshy.ai/','AI 3D asset generation.')
tool('tripo','Tripo','https://www.tripo3d.ai/','Generate 3D models from images or prompts.')
tool('blender','Blender','https://www.blender.org/','3D modeling, animation and rendering.','Download')
tool('n8n','n8n','https://n8n.io/','Automate workflows with AI and integrations.')
tool('make','Make','https://www.make.com/','Visual workflow automation.')
tool('zapier','Zapier','https://zapier.com/','Connect apps and automate repetitive tasks.')
tool('flowise','Flowise','https://flowiseai.com/','Visual AI agent and retrieval pipelines.','Web / setup')
tool('dify','Dify','https://dify.ai/','Build AI workflows and applications.')
tool('mermaid','Mermaid Chart','https://www.mermaidchart.com/','Text-driven diagrams and flowcharts.')
tool('qgis','QGIS','https://qgis.org/','Geospatial analysis and mapping.','Download')
tool('map','Mapbox','https://www.mapbox.com/','Custom interactive map development.')
tool('kaggle','Kaggle','https://www.kaggle.com/','Datasets, notebooks and machine learning practice.')
tool('colab','Google Colab','https://colab.research.google.com/','Browser-based Python notebooks.')
tool('wolfram','Wolfram Alpha','https://www.wolframalpha.com/','Computational knowledge and calculations.')
tool('otter','Otter.ai','https://otter.ai/','Meeting transcription and summaries.')
tool('adobe','Adobe Acrobat','https://www.adobe.com/acrobat.html','PDF editing and document tools.')
tool('calibre','Calibre','https://calibre-ebook.com/','Ebook organization and format conversion.','Download')
tool('figma','Figma','https://www.figma.com/','Collaborative interface design and prototyping.')
tool('framer','Framer','https://www.framer.com/','Design and publish websites.')
tool('heygen','HeyGen','https://www.heygen.com/','Avatar and translated video creation.')
tool('synthesia','Synthesia','https://www.synthesia.io/','AI presenter and training video creation.')
tool('opust','OpusClip','https://www.opus.pro/','Clip longer videos into shorts.')
tool('photopea','Photopea','https://www.photopea.com/','Browser image editor.')
tool('d-id','D-ID','https://www.d-id.com/','Talking avatar videos.')
tool('word','Microsoft Copilot','https://copilot.microsoft.com/','General assistant and productivity workflows.')
tool('grok','Grok','https://grok.com/','General assistant and research.')
tool('eraser','Eraser','https://www.eraser.io/','Technical diagrams and documentation.')
tool('napkin','Napkin AI','https://www.napkin.ai/','Turn text into visual diagrams.')
tool('guidde','Guidde','https://www.guidde.com/','Create software walkthroughs and training videos.')
tool('tts','Piper','https://github.com/OHF-Voice/piper1-gpl','Local text-to-speech.','Local setup')
tool('openweb','Open WebUI','https://openwebui.com/','Self-hosted interface for local and connected models.','Local setup')
cats=[]
def cat(id,name,desc,icon,accent,rows):
 caps=[]
 for row in rows.strip().splitlines():
  title,ids,*rest=row.split('|')
  keys=ids.split(',')
  assert all(k in tools for k in keys),(title,keys)
  caps.append({'title':title,'tools':keys,'detail':rest[0] if rest else ''})
 cats.append(dict(id=id,name=name,desc=desc,icon=icon,accent=accent,capabilities=caps))
cat('video','Video & motion','Generate, animate, edit and finish video.','video','#7751d8','''
Turn an image into video|runway,kling,luma|Animate one still using a motion prompt.
Generate video from text|runway,kling,luma
Create a product commercial|runway,capcut,resolve
Animate a mascot|runway,kling,pika
Extend a video shot|runway,luma
Create cinematic camera motion|runway,kling,luma
Generate B-roll from a prompt|runway,kling
Create a storyboard|chat,claude,midjourney
Create an AI presenter|heygen,synthesia
Make a photo talk|d-id,heygen
Dub a video into another language|heygen,eleven
Create auto captions|capcut,descript
Extract social clips from long footage|opust,capcut
Remove a video background|capcut,runway
Edit video by editing a transcript|descript
Create a looping social video|pika,capcut
Color-grade footage|resolve
Upscale and polish footage|resolve,capcut
Build a software walkthrough|guidde,capcut
Create a training video|synthesia,heygen,guidde
Plan a multi-scene animation|chat,claude,runway
''')
cat('image','Images & design','Art, photo editing and visual branding.','image','#6153df','''
Generate a photorealistic image|chat,firefly,midjourney
Make a comic panel|chat,midjourney,firefly
Create a book cover|ideogram,chat,canva
Generate accurate text inside images|ideogram,chat
Design apparel artwork|ideogram,chat,firefly
Create a logo concept|ideogram,canva
Remove an image background|photoroom,canva
Replace a product photo background|photoroom,firefly
Expand an image beyond its edges|firefly,chat
Remove an unwanted object|firefly,photopea
Restore an old photograph|firefly,chat
Upscale a low-resolution photo|upscale
Generate a poster|ideogram,canva
Make a consistent character reference sheet|chat,midjourney
Generate an architectural concept|midjourney,chat
Create a product mockup|photoroom,canva
Generate an infographic|canva,napkin
Create a visual style guide|chat,figma,canva
Design a thumbnail|canva,ideogram
Make a seamless pattern|firefly,midjourney
Generate a website moodboard|midjourney,figma
Build reusable image workflows|comfy
Create stickers and decals|ideogram,canva
''')
cat('voice','Voice & speech','Narration, dialogue and speech processing.','voice','#914fbe','''
Generate natural narration|eleven
Design an original character voice|eleven
Create multi-character dialogue|eleven,descript
Generate speech in another language|eleven
Create consensual voice replicas|eleven
Transcribe a voice memo|whisper,descript
Transcribe a meeting|otter,whisper
Clean noisy spoken audio|adobepod,descript
Summarize a conversation transcript|chat,claude
Create voice timing for animation|eleven,resolve
Generate local offline speech|tts
Create podcast narration|eleven,adobepod
Turn written notes into spoken audio|eleven,tts
''')
cat('music','Music & sound','Original music, ambience and sound editing.','music','#ea7634','''
Generate an original song|suno,udio
Generate instrumental background music|suno,udio
Create an original cinematic score|suno,udio
Generate a short original jingle|suno,udio
Create a sound effect from text|eleven
Generate industrial ambience|eleven
Create footsteps or Foley effects|eleven
Clean noisy recordings|audacity,adobepod
Edit a soundtrack to fit video|resolve,audacity
Normalize dialogue and music levels|audacity,resolve
Plan soundtrack cues to match scenes|chat,claude
Generate original ambient music|suno,udio
''')
cat('build','Build apps & websites','From a concept to working software.','code','#4767e6','''
Build a website from a description|bolt,replit,lovable
Build a mobile-friendly web app|replit,bolt,lovable
Generate a polished UI prototype|v0,figma,bolt
Redesign an existing website|v0,bolt,cursor
Build a personal dashboard|replit,bolt
Create a browser game|replit,bolt
Build a calculator|replit,chat
Generate a responsive landing page|framer,v0,bolt
Create an offline-first PWA|cursor,replit,claude
Analyze an existing codebase|cursor,claude,github
Find and fix a software bug|cursor,github,claude
Write automated code tests|cursor,github
Build a browser extension|cursor,replit
Create a database schema|claude,chat,replit
Build an API prototype|replit,cursor
Build a custom form builder|bolt,replit
Create a searchable catalog|replit,bolt
Generate a technical architecture diagram|eraser,mermaid
Deploy a website|replit,framer
Build a mockup from a screenshot|v0,bolt
''')
cat('research','Research & discovery','Find sources and explore evidence.','search','#18966c','''
Research a topic with sources|perplex,chat,gemini
Find original research papers|elicit,semantic
Compare evidence across studies|elicit,consensus
Check how a paper has been cited|scite,semantic
Build a source-grounded research notebook|notebook
Ask questions across several reports|notebook,chat
Compare competing claims|perplex,claude
Build a historical timeline|notebook,chat
Trace a quote to its origin|perplex,chat
Extract a bibliography|notebook,claude
Find a data source|perplex,kaggle
Compare products and specifications|perplex,chat
Summarize a long technical report|notebook,claude
Find a primary-source document|perplex,chat
Plan a systematic literature search|elicit,semantic
Create a study guide from sources|notebook,chat
''')
cat('documents','Documents & books','Read, convert, organize and extract.','doc','#2679bd','''
Ask questions about a PDF|notebook,chat,claude
Extract text from scanned pages|tesseract,adobe
Summarize a book chapter|notebook,claude
Create a professional report|claude,chat,gamma
Translate a document|deepl,gemini
Extract tables from a PDF|chat,gemini
Compare document versions|claude,chat
Turn notes into a presentation|gamma,canva
Build a printable checklist|chat,canva
Convert an ebook format|calibre
Create a fillable form concept|chat,adobe
Write a technical manual|claude,chat
Create a searchable text archive|tesseract,chat
Extract entities from a report|chat,claude
Make an audio overview of sources|notebook
Turn text into flashcards|notebook,chat
''')
cat('3d','3D & spatial design','Objects, environments and visualization.','cube','#b16431','''
Generate a 3D object from text|mesh,tripo
Generate a 3D object from an image|mesh,tripo
Create a low-poly concept model|mesh,tripo,blender
Generate a textured 3D asset|mesh,tripo
Build an interactive 3D scene|blender,replit
Create a 3D product visualization|blender,mesh
Draft a 3D model for printing|blender,mesh
Visualize an interior design concept|midjourney,blender
Prototype a spatial layout|blender,chat
Create 3D game assets|mesh,tripo
''')
cat('automation','Automation & agents','Connect tools and delegate repetitive work.','flow','#a052ce','''
Automate a recurring report|n8n,make,zapier
Send a summary when an email arrives|n8n,zapier
Route documents by category|n8n,make
Connect a form to a spreadsheet|make,zapier
Build a human-reviewed AI workflow|n8n,dify
Build an AI assistant for a knowledge base|dify,flowise
Create a retrieval-augmented chatbot|flowise,dify
Schedule a data collection workflow|n8n,make
Extract structured data from emails|n8n,make
Prototype a multi-step agent|flowise,dify
Generate draft customer responses|chat,claude,n8n
Connect approved business apps|make,zapier
Create a recurring inventory workflow|n8n,make
''')
cat('local','Local & offline AI','Run models on your own devices.','chip','#64748b','''
Run an AI chat model on a phone|pocket
Run a local AI model on a computer|ollama,lmstudio
Compare small language models|hugging,lmstudio
Find a downloadable GGUF model|hugging,pocket
Build a private local AI interface|openweb,ollama
Create local AI images|comfy
Generate speech without internet|tts
Transcribe speech locally|whisper
Explore open-weight models|hugging
Experiment with local model settings|lmstudio,ollama
''')
cat('data','Data & analysis','Spreadsheets, graphs and calculations.','chart','#247f86','''
Analyze a spreadsheet|chat,gemini
Generate a chart from a dataset|chat,colab
Clean messy CSV data|chat,colab
Find duplicate records|chat,colab
Generate a statistical summary|chat,colab
Explore a public dataset|kaggle,colab
Build a data dashboard|replit,chat
Check a mathematical calculation|wolfram,chat
Create a business cost comparison|chat,claude
Extract structured data from text|chat,claude
Build a visual timeline from data|chat,replit
Generate a reusable Python notebook|colab,chat
''')
cat('maps','Maps & location','Spatial data, maps and geography.','map','#3f8f73','''
Build an interactive map|map,replit
Visualize locations from coordinates|qgis,chat
Import and inspect GeoJSON|qgis
Create a route visualization|map,qgis
Map population statistics|qgis,colab
Explore terrain and elevation data|qgis
Create a historical map concept|chat,qgis
Build a map-based dashboard|map,replit
''')
cat('writing','Writing & communication','Clear text for every purpose.','pen','#ac6d45','''
Draft an email|claude,chat
Rewrite a technical explanation|claude,chat
Create social media copy|chat,claude
Write an editorial with sources|claude,notebook
Create a video script|chat,claude
Draft a job proposal|claude,chat
Write product descriptions|chat,claude
Generate lesson plans|chat,gemini
Turn rough notes into finished prose|claude,chat
Brainstorm alternative names|chat,claude
Write a press release|claude,chat
Create a prompt for another AI tool|chat,claude
''')
cat('learn','Learning & teaching','Understand unfamiliar topics faster.','book','#7b64c5','''
Create a personalized tutor|chat,gemini
Explain an unfamiliar technical diagram|chat,gemini
Make practice questions from notes|notebook,chat
Generate a visual step-by-step guide|chat,canva
Create a training course outline|claude,gamma
Simulate an interview|chat,claude
Create a study schedule|chat,claude
Generate an illustrated explainer|chat,canva
Discuss a research paper|notebook,chat
Make a learning audio overview|notebook
''')
cat('business','Business & field work','Practical office and business tasks.','brief','#697eab','''
Create an equipment comparison|chat,perplex
Convert field notes into a service report|claude,chat
Draft a project estimate template|chat,claude
Prepare a sales presentation|gamma,canva
Create a proposal cover|canva,ideogram
Build a visual site survey form|replit,bolt
Generate a parts inventory template|chat,claude
Create a troubleshooting checklist|chat,claude
Make an original brand campaign concept|chat,canva
Create meeting action items|otter,chat
Build a client onboarding workflow|make,n8n
Create a job tracking dashboard|bolt,replit
''')
tool('pinpoint','Google Pinpoint','https://journaliststudio.google.com/pinpoint/about/','Search document collections and extract structured data from similar forms.','Web / account')
tool('isolator','ElevenLabs Voice Isolator','https://elevenlabs.io/voice-isolator','Isolate speech from background noise.','Web / account')
tool('illustrator','Adobe Illustrator','https://www.adobe.com/products/illustrator.html','Vector illustration and generative recolor.','Desktop')
additions={
 'documents':[('Extract tables from scanned forms',['pinpoint'],'For similar forms, turn repeated fields into structured data.','https://journaliststudio.google.com/pinpoint/about/'),('Search handwriting in archived documents',['pinpoint'],'Search digitized handwritten scans. Recognition quality varies.','https://journaliststudio.google.com/pinpoint/about/'),('Make a mind map of sources',['notebook'],'Generate a clickable map of concepts; not currently supported in the NotebookLM mobile app.','https://support.google.com/gemininotebook/answer/16212283')],
 'voice':[('Remove shop or fan noise from speech',['isolator'],'Upload a short speech recording and isolate the voice.','https://elevenlabs.io/voice-isolator')],
 'video':[('Edit an unwanted object out of existing video',['runway'],'In Runway, open Edit Studio and provide a clip and editing instruction.','https://help.runwayml.com/hc/en-us/articles/51683104370451-Creating-with-Edit-Studio')],
 'image':[('Generate alternative ink palettes for vector art',['illustrator'],'Use Generative Recolor with existing vector artwork. Verify spot-color separations separately.','https://helpx.adobe.com/illustrator/desktop/use-generative-ai/generative-ai-faq-illustrator.html')]
}
for c in cats:
 for title,keys,detail,proof in additions.get(c['id'],[]):
  c['capabilities'].append(dict(title=title,tools=keys,detail=detail,proof=proof))
ROOT=Path(__file__).resolve().parents[2]
# Extra tools and jobs live in two plain text files so they are easy to edit.
HERE=Path(__file__).resolve().parent
MODES={'W':'Web','D':'Download','S':'Local setup','A':'Phone app'}
for line in (HERE/'more-tools.txt').read_text().splitlines():
 if not line or line[0]=='#':continue
 k,n,u,m,price,d=line.split('|')[:6]
 assert k not in tools,k
 tool(k,n,u,d,MODES[m]);tools[k]['price']=price
byid={c['id']:c for c in cats}
for line in (HERE/'more-tasks.txt').read_text().splitlines():
 if not line or line[0]=='#':continue
 cid,title,keys=line.split('|');keys=keys.split(',')
 assert all(k in tools for k in keys),(title,keys)
 cap=next((c for c in byid[cid]['capabilities'] if c['title']==title),None)
 # New jobs go at the end: saved bookmarks are stored by position.
 if cap is None:byid[cid]['capabilities'].append({'title':title,'tools':keys,'detail':''})
 else:cap['tools']+=[k for k in keys if k not in cap['tools']]
unused=set(tools)-{k for c in cats for x in c['capabilities'] for k in x['tools']}
assert not unused,unused
p=ROOT/'launchpad';p.mkdir(exist_ok=True)
p.joinpath('catalog.js').write_text('window.CATALOG='+json.dumps({'tools':tools,'categories':cats},ensure_ascii=False,separators=(',',':'))+';')
print(len(tools),sum(len(c['capabilities']) for c in cats),len(cats))
