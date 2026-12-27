import json,shutil
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2];D=ROOT/'launchpad';A=ROOT/'assets';V=D/'visuals';V.mkdir(exist_ok=True)
data=json.loads((D/'catalog.js').read_text()[15:-1])
# Tool-specific guides: input, output, first try, caveat; original examples, not claims of rendered results.
rows='''
chat|A question, a prompt, a photo, PDF or spreadsheet|An explained answer, draft, image, chart or code depending on available mode|Upload a fictional service report and ask for a one-page summary with a parts list.|Check facts and calculations; model and file features vary by plan.
claude|Text, code, or supported documents|A polished draft, explanation, analysis or code|Paste rough job notes and request a natural-sounding client email.|Inspect generated code and verify factual claims.
gemini|Text, photos, documents or supported media|Answers, summaries and multimodal analyses|Upload a photo of a workspace and ask for a list of objects and labels.|Available creation features depend on device, account and region.
runway|A still image, video clip or text prompt|Short generated or edited motion footage|Animate a product photo with a slow camera push, keeping the product stationary.|Short clips can drift; preview before spending more credits.
kling|A still image or prompt|Short generated video clip|Animate a fictional warehouse mascot walking naturally toward a tool cart.|Character consistency and exact mechanical movement need review.
luma|A reference image or text description|Cinematic motion and generated footage|Turn a desert still into a gentle traveling camera shot.|Do not expect exact geometry or consistent product markings.
pika|A photo or prompt|Short animated video or stylized effect|Add a playful transformation to a simple object image.|Effects may alter details; test a short sample.
capcut|Existing video clips and audio|Edited video with captions, transitions and effects|Import three clips, add automatic captions and export a vertical reel.|Some AI features require subscription; proofread captions.
descript|Audio or video recording|Transcript and edited audio/video|Import a narration recording and remove a repeated sentence by editing the transcript.|Check transcript accuracy and listen for abrupt cuts.
resolve|Video footage, graphics and audio|Finished edited video, color grade or soundtrack mix|Synchronize voiceover and sound effects with three clips.|Desktop software; some AI features are Studio-only.
firefly|Text, reference image or selected area of an image|Generated visuals, object removal or expanded image|Extend the edges of a product photo for a wide banner.|Check generated details and export rights.
ideogram|A subject description and desired text|Image with composed typography|Create a vintage book cover with the title FIELD NOTES.|Proofread every letter; generated text can still be wrong.
midjourney|A text or image reference|Stylized concept art or photorealistic scenes|Generate three art directions for a fictional industrial brand.|Not an exact design or mechanical drawing.
canva|A draft, photo, logo or blank design|Editable social card, poster or slides|Create a client presentation with a cover and three project slides.|Some templates and AI features require payment.
photoroom|A product photograph|Clean product image with a new background|Remove a cluttered bench and place a product on a neutral studio surface.|Inspect product edges and ensure the AI has not changed the item.
upscale|A small image file|A larger image with AI-enhanced detail|Enlarge a low-resolution logo reference, then compare edges.|Upscaling invents details; use source vector art when possible.
eleven|A script, voice style, or sound request|Synthetic voiceover, dialogue or sound effect|Generate a ten-second narration in a confident, conversational voice.|Usage is metered; use your own or authorized voices.
adobepod|A noisy spoken recording|Cleaner speech audio|Upload a short recording with background hum and compare it before and after.|Can distort music or overlapping voices; listen critically.
audacity|An audio file|Edited audio, adjusted levels and effects|Trim silence and balance volume across a narration and soundtrack.|Traditional editor; AI processing may require extra plugins.
whisper|A local speech recording|A transcript with recognized words|Transcribe a voice memo into text on a computer.|Needs local setup; names and technical terms may be misheard.
suno|Description of original music, style and mood|An original generated song or instrumental|Request a 20-second original upbeat instrumental concept.|Actual length and available usage rights depend on service.
udio|Description of an original musical idea|Generated original music|Create a short atmospheric instrumental for a fictional scene.|Check plan terms and edit length to fit the project.
replit|A description of a software need or existing code|A working app prototype and development workspace|Build a mobile-friendly equipment checklist with local storage.|Review code, deployment costs and data handling.
bolt|A plain-language website or app brief|A generated web project you can preview and revise|Build a clean equipment comparison page with sample data.|Large iterations consume credits; generated apps require testing.
lovable|A description of a web application|Clickable app interface and connected app structure|Build a private job-list prototype using fictional records.|Review authentication and data access before use.
cursor|A software project folder and instructions|Code changes, explanations and tests|Ask for a fix to one failing page, then inspect the diff.|Desktop coding editor; do not apply unreviewed changes.
v0|A UI description or screenshot|Front-end components and prototypes|Create three mobile dashboard layout variations.|A polished preview does not guarantee the full backend works.
github|A codebase and coding task|Suggested code and explanations in supported workflows|Generate a unit test for a simple validation function.|Review all changes; supported tools depend on plan.
perplex|A research question|A web answer with links to sources|Find official documentation comparing two software products.|Follow the links to verify that they support the answer.
notebook|A collection of documents or sources|Source-grounded notes, summaries and selected audio or visual study features|Load three manuals and ask where they disagree on a topic.|Source limits and mobile feature availability vary.
elicit|A research question|Paper lists and structured research summaries|Find studies on an engineering or nutrition question and compare study types.|Read original studies; summaries are not final evidence.
consensus|A research question|Relevant research papers and summaries|Ask a narrow question and inspect the referenced papers.|Coverage and abstract interpretation have limits.
scite|A paper title or DOI|Citation records and citation context|Look up a paper to see how later literature refers to it.|A citation classification does not establish truth.
semantic|A topic, author or paper|Scholarly search and related papers|Search a paper title and explore references.|May not provide free full text.
gamma|A report, outline or prompt|An editable presentation or visual document|Turn five service highlights into a short slide deck.|Check figures and wording before presenting.
deepl|Text or supported document|Translated text/document|Translate a short non-sensitive sample and compare technical terms.|Formatting and language support depend on plan.
tesseract|Scanned page images|Machine-readable text|Recognize text from a clean, high-contrast scan.|Local installation; handwriting and complex layouts are harder.
ollama|A compatible downloadable model|Local model chat or API on your computer|Run a small model and ask a simple question offline.|Memory and speed depend on model size and hardware.
lmstudio|A compatible model file or catalog model|Desktop interface for local AI inference|Download a small quantized model and try a short prompt.|Requires adequate RAM and storage.
pocket|A compatible phone-sized model|Offline chat on iOS or Android|Download a small model, turn on airplane mode and ask a question.|Phone memory matters more than storage alone.
hugging|A model name or capability|Model cards, weights and example code|Find a small model with a clearly stated license and device requirements.|Not every model runs in the browser or on a phone.
comfy|A compatible image/video model and workflow|Custom image generation and processing pipeline|Run a simple text-to-image workflow before adding nodes.|Local setup and GPU resources may be required.
mesh|A text description or reference image|Editable 3D asset with optional textures|Create a decorative wrench-shaped prop and inspect its mesh.|Concept geometry is not dimensionally accurate engineering.
tripo|A reference image or prompt|Generated 3D asset|Convert a fictional product reference into a draft 3D model.|Verify mesh quality, dimensions and licensing.
blender|Mesh, textures and scene references|3D scene, rendered images or animation|Import a concept mesh and light it with a studio setup.|Professional desktop editor; AI workflows may require add-ons.
n8n|A trigger, connected services and steps|An automated workflow|Use a test form to create a sample spreadsheet row.|Review credentials and keep human approval for consequential actions.
make|An event and connected apps|A visual automation scenario|Send a test form entry to a worksheet.|Account and operation limits vary.
zapier|A trigger and supported apps|An automated sequence of app actions|Create a test reminder from a sample form submission.|Some connections/actions are paid.
flowise|A model, retrieval data and node chain|An AI app or retrieval pipeline|Build a chatbot over a few fictional manuals.|Needs setup and appropriate model credentials.
dify|A model and workflow instructions|An AI application, knowledge chatbot or workflow|Create a draft FAQ assistant on fictional data.|Check access permissions and model charges.
mermaid|A description of a process or diagram syntax|A diagram with connected boxes or flows|Draw a service-call workflow from arrival to completion.|Review diagram relationships rather than treating them as verified.
qgis|Geographic datasets|Maps and spatial analysis|Load a public boundary dataset and color regions by a sample metric.|Desktop GIS; data quality and coordinate systems matter.
map|Location data and design requirements|Interactive map interface or map layers|Make a map with sample job locations and category pins.|Token and usage fees may apply.
kaggle|A research interest or dataset|Machine-learning datasets and notebooks|Find a public dataset and inspect its description and license.|Not every dataset is complete or fit for a particular purpose.
colab|Python code and data|Executed notebook, charts and calculations|Load a fictional CSV and plot monthly costs.|Hosted session limits; avoid sensitive files.
wolfram|A calculation or factual computational question|Calculated result and supporting math|Check a unit conversion or formula.|Verify assumptions and units.
otter|A meeting recording or permitted meeting connection|Transcript and meeting notes|Transcribe a short practice meeting and extract action items.|Get consent where required.
adobe|PDF documents|Edited, converted, recognized or organized PDFs|Run OCR on a clean sample scanned page.|Capabilities vary by Acrobat plan.
calibre|An ebook file|Converted ebook or organized local library|Convert a sample EPUB into another reading format.|Complex layouts can change; encrypted content may not open.
figma|Design requirements or UI sketches|Editable interface mockups and prototypes|Make a mobile task dashboard with reusable components.|A visual prototype is not automatically a production app.
framer|Website brief and visuals|Responsive website and published design|Make a simple portfolio landing page.|Custom domain and hosting can cost extra.
heygen|Script, authorized presenter or clip|Synthetic presenter or translated video|Create a short fictional training intro with an avatar.|Review synchronization and identity permissions.
synthesia|Script and presentation structure|AI presenter video|Produce a sample safety-training introduction.|Verify spoken accuracy and plan restrictions.
opust|Long video recording|Selected short clips with captions|Extract possible highlights from a fictional interview.|Review selections and framing before publishing.
photopea|Images or layered artwork|Edited layered graphic, image or export|Place a logo on a fictional T-shirt mockup.|Browser editor; not all operations are AI-powered.
d-id|An authorized portrait and script|Talking-avatar clip|Make an original fictional avatar read one line.|Consent and lip-sync quality matter.
word|Questions and productivity prompts|Drafts, answers and assisted workflows|Draft a concise project-update message.|Office integration availability varies by account.
grok|Research or creative prompt|Generated responses and supported media|Compare public claims using source links.|Verify sources and available model modes.
eraser|Technical system description|Editable architecture or workflow diagram|Diagram a basic job intake workflow.|Review all connections and technical assumptions.
napkin|Written explanation or short outline|Visual diagram or infographic|Turn a three-stage installation workflow into a visual.|Check labels and factual accuracy.
guidde|Screen capture or workflow description|Tutorial and step-by-step video|Record a sample workflow and create an instructional guide.|Review recorded content for private information.
tts|Text and compatible local voice model|Speech audio generated locally|Generate a short spoken message without an internet connection.|Requires compatible local setup and voice models.
openweb|Local or hosted model connection|Self-hosted chat interface|Connect a local small model and test a basic prompt.|Needs setup; protect local access and credentials.
pinpoint|A collection of scanned documents|Searchable documents and structured extraction for suitable forms|Upload a small set of similar sample forms and attempt to extract matching fields.|Not all handwriting and layouts are recognized.
isolator|A recording containing speech mixed with environmental noise|An isolated speech track|Try a short voice memo recorded near a fan.|Listen for speech distortion; usage terms vary.
illustrator|Vector artwork or an original design brief|Editable vector graphics and palette variants|Try alternate colors on original artwork using Generative Recolor.|Desktop software; inspect separation and print requirements.
'''
guides={}
for line in rows.strip().splitlines():
 k,i,o,t,c=line.split('|');guides[k]={'input':i,'output':o,'try':t,'caution':c}
EXTRA=[l.split('|') for l in (Path(__file__).resolve().parent/'more-tools.txt').read_text().splitlines() if l and l[0]!='#']
for k,_,_,_,_,_,i,o,t,c in EXTRA:guides[k]={'input':i,'output':o,'try':t,'caution':c}
assert set(guides)==set(data['tools']),(set(data['tools'])-set(guides))
maps={
'chat':'','claude':'','gemini':'','runway':'video-pages/runway.webp','kling':'video-pages/kling-ai.webp','luma':'video-pages/luma-ai.webp','pika':'video-pages/pika.webp','capcut':'video-pages/capcut.webp','descript':'video-pages/descript.webp','resolve':'video-pages/davinci-resolve.webp','firefly':'video-pages/adobe-firefly.webp','ideogram':'design-pages/ideogram.webp','midjourney':'design-pages/midjourney.webp','canva':'design-pages/canva.webp','photoroom':'design-pages/photoroom.webp','eleven':'video-pages/elevenlabs.webp','audacity':'video-pages/audacity.webp','whisper':'video-pages/whisper.webp','suno':'video-pages/suno.webp','udio':'video-pages/udio.webp','replit':'build-pages/replit.webp','bolt':'build-pages/bolt-new.webp','lovable':'build-pages/lovable.webp','cursor':'build-pages/cursor.webp','v0':'build-pages/v0-by-vercel.webp','github':'build-pages/github-copilot.webp','perplex':'research-pages/perplexity.webp','notebook':'research-pages/notebooklm.webp','elicit':'research-pages/elicit.webp','consensus':'research-pages/consensus.webp','scite':'research-pages/scite.webp','semantic':'research-pages/semantic-scholar.webp','gamma':'present-sources/gamma.webp','ollama':'local-ai-sources/ollama.webp','lmstudio':'local-ai-sources/lm-studio.webp','pocket':'local-ai-sources/pocketpal-ai.webp','comfy':'design-pages/comfyui.webp','mesh':'design-pages/meshy.webp','blender':'design-pages/blender.webp','figma':'design-pages/figma.webp','framer':'build-pages/framer.webp','heygen':'video-pages/heygen.webp','synthesia':'video-pages/synthesia.webp','opust':'video-pages/opusclip.webp','photopea':'design-pages/photopea.webp','napkin':'design-pages/napkin-ai.webp','tts':'video-pages/piper-tts.webp','openweb':'local-ai-sources/open-webui.webp'}
maps.update({k:p for k,p in dict(auphonic='video-pages/auphonic',riverside='video-pages/riverside',podcastle='video-pages/podcastle',turboscribe='video-pages/turboscribe',macwhisper='video-pages/macwhisper',whispercpp='video-pages/whisper-cpp',musicgen='video-pages/musicgen',freesound='video-pages/freesound',flow='video-pages/google-flow',seedance='video-pages/seedance-by-bytedance',hailuo='video-pages/hailuo-ai',pixverse='video-pages/pixverse',vidu='video-pages/vidu',ltx='video-pages/ltx-video',hunyuanvideo='video-pages/hunyuanvideo',captions='video-pages/captions',invideo='video-pages/invideo-ai',veed='video-pages/veed',kapwing='video-pages/kapwing',clipchamp='video-pages/clipchamp',kdenlive='video-pages/kdenlive',hyperframes='video-pages/hyperframes',leonardo='design-pages/leonardo-ai',flux='design-pages/flux-by-black-forest-labs',krea='design-pages/krea',adobeexpress='design-pages/adobe-express',msdesigner='design-pages/microsoft-designer',gimp='design-pages/gimp',krita='design-pages/krita',invoke='design-pages/invokeai',claudecode='build-pages/claude-code',codex='build-pages/codex',windsurf='build-pages/windsurf',devin='build-pages/devin',cline='build-pages/cline',opencode='build-pages/opencode',aider='build-pages/aider',genspark='research-pages/genspark',scispace='research-pages/scispace',researchrabbit='research-pages/researchrabbit',connectedpapers='research-pages/connected-papers',litmaps='research-pages/litmaps',pubmed='research-pages/pubmed',openalex='research-pages/openalex',zotero='research-pages/zotero',arena='research-pages/lmarena',artificialanalysis='research-pages/artificial-analysis',archiveorg='research-pages/internet-archive',humata='research-pages/humata',beautifulai='present-sources/beautiful-ai',pitch='present-sources/pitch',hunyuan3d='design-pages/hunyuan3d',trellis='design-pages/trellis',spline='design-pages/spline',sketchfab='design-pages/sketchfab',polyhaven='design-pages/poly-haven',jan='local-ai-sources/jan',anythingllm='local-ai-sources/anythingllm',msty='local-ai-sources/msty',llamacpp='local-ai-sources/llama-cpp',koboldcpp='local-ai-sources/koboldcpp',localai='local-ai-sources/localai',edgegallery='local-ai-sources/google-ai-edge-gallery',datawrapper='data-sources/datawrapper',flourish='data-sources/flourish',duckdb='data-sources/duckdb',copernicus='data-sources/copernicus-browser',geojsonio='data-sources/geojson-io',mapshaper='data-sources/mapshaper',maplibre='data-sources/maplibre-gl-js',osm='data-sources/openstreetmap').items()})
for k,p in list(maps.items()):
 if p and not p.endswith('.webp'):maps[k]=p+'.webp'
for k,p in maps.items():
 if p and (A/p).is_file():
  dest=V/(k+'-site.webp');shutil.copyfile(A/p,dest);guides[k]['screenshot']='visuals/'+dest.name
# Image sample families correspond to original illustrated outputs, not provider output.
examples={
'video':0,'image':4,'voice':8,'music':9,'build':12,'research':18,'documents':17,'3d':11,'automation':21,'local':20,'data':14,'maps':15,'writing':19,'learn':23,'business':12}
tool_examples={}
for c in data['categories']:
 for cap in c['capabilities']:
  for k in cap['tools']:tool_examples.setdefault(k,examples[c['id']])
tool_examples.update(runway=0,kling=1,luma=0,pika=1,capcut=2,descript=8,resolve=2,firefly=3,ideogram=4,midjourney=5,canva=7,photoroom=3,upscale=6,eleven=8,adobepod=8,audacity=9,whisper=8,suno=10,udio=10,opust=2,heygen=1,synthesia=1,mesh=11,tripo=11,blender=11,notebook=18,elicit=18,semantic=18,scite=18,consensus=18,perplex=18,replit=12,bolt=13,lovable=12,v0=13,framer=13,figma=13,mermaid=22,eraser=22,napkin=22,pinpoint=16,isolator=8,illustrator=7,calibre=4,tesseract=16,adobe=17,deepl=17,tts=8)
for k,g in guides.items():
 if k in {e[0] for e in EXTRA}:continue  # new tools show their real website or a name tile
 g['sample']='visuals/tool-'+k+'.webp' if (V/('tool-'+k+'.webp')).exists() else 'visuals/sample-%02d.webp'%tool_examples.get(k,12)
shelves=[
('Start creating today','Get straight to a finished thing, not another AI chat.','runway,ideogram,eleven,replit,canva,suno,chat'),
('Make videos that look like commercials','From storyboards and animation to editing and finishing.','runway,kling,luma,pika,capcut,resolve,opust,descript'),
('Images worth showing off','Product shots, illustrations, typography and artwork.','midjourney,ideogram,firefly,photoroom,upscale,photopea,canva'),
('Give it a voice','Narration, characters, transcription and clear speech.','eleven,isolator,adobepod,whisper,descript,tts,otter'),
('Make the soundtrack','Original music, sound effects, and the tools to put it together.','suno,udio,eleven,audacity,resolve'),
('Build your own apps','Make useful software without beginning with a blank editor.','bolt,replit,lovable,v0,cursor,github,framer,figma'),
('The research rabbit hole','Go beyond a single search result and organize the evidence.','notebook,perplex,elicit,consensus,scite,semantic,pinpoint'),
('Things you probably didn’t know AI could do','From noisy shop recordings to scanned handwriting and 3D objects.','isolator,pinpoint,mesh,tripo,napkin,heygen,illustrator'),
('Turn paper into usable information','Scan, convert, translate, extract, and read.','pinpoint,tesseract,adobe,calibre,deepl,notebook'),
('Run AI without the cloud','Local models, private workspaces and phone-sized AI.','pocket,ollama,lmstudio,openweb,comfy,tts,whisper,hugging'),
('Make the invisible visible','Data, maps, diagrams and technical illustrations.','napkin,mermaid,eraser,qgis,map,colab,wolfram'),
('Build once, automate repeatedly','Connect the tools you already use and reduce busywork.','n8n,make,zapier,dify,flowise,guidde'),
('Ideas for your business','Polished reports, client materials and practical workflows.','gamma,canva,photoroom,chat,claude,replit,otter'),
('Make something in 3D','From one photograph to a concept model or animated scene.','mesh,tripo,blender,comfy'),
('Build your own AI workshop','Model libraries, local runners, and customizable pipelines.','hugging,ollama,lmstudio,openweb,comfy,flowise,dify'),
('Learn something new','Build source notebooks, visual explainers and study material.','notebook,gamma,chat,gemini,semantic,consensus'),
('Write, explain and translate','Make confusing information understandable.','claude,chat,gemini,deepl,word,grok'),
('Present an idea visually','Slides, diagrams, editable mockups and audience-ready graphics.','gamma,canva,figma,napkin,mermaid,eraser,v0'),
('Explore the world with data','Map, analyze and visualize publicly available data.','qgis,map,kaggle,colab,wolfram,perplex'),
('Make a fictional presenter','Create authorized avatars and assemble a training clip.','heygen,synthesia,d-id,eleven,capcut,guidde'),
('Make a shirt, poster or book cover','Create original graphics with readable type, then refine the print file.','ideogram,midjourney,firefly,illustrator,canva,photopea'),
('Turn a photograph into something new','Animate it, remove the background, enlarge it or generate 3D.','runway,kling,luma,photoroom,upscale,mesh,tripo'),
('Rescue a rough recording','Clean noisy speech, transcribe it and edit the spoken words.','isolator,adobepod,descript,whisper,audacity'),
('Create a complete brand kit','Explore an identity, make product images and assemble customer-facing materials.','ideogram,midjourney,canva,illustrator,figma,photoroom'),
('Make a social video with captions','Find highlights, cut clips and add readable captions.','opust,capcut,descript,resolve'),
('AI for field technicians','Turn job notes, photos and manuals into clear reports and training.','chat,claude,notebook,otter,mermaid,guidde'),
('Bring an old archive to life','Search handwritten documents, recognize text and organize historic files.','pinpoint,tesseract,notebook,calibre,upscale'),
('Get from data to a decision','Analyze rows, generate charts and compare numbers.','chat,colab,wolfram,kaggle,gemini'),
('Plan a film before spending credits','Develop the storyboard, reference images, voice and edit plan.','chat,claude,midjourney,runway,eleven,resolve'),
('Make a personal knowledge base','Build searchable source libraries and question-answer systems.','notebook,pinpoint,dify,flowise,openweb'),
('For people who hate coding','Create working website concepts using plain English and visual editors.','bolt,lovable,replit,v0,framer'),
('Build from a reference image','Use a photo or screenshot as a creative starting point.','v0,firefly,runway,mesh,photoroom'),
('Turn information into a lesson','Make study prompts, slide decks, diagrams and instructional clips.','notebook,chat,gamma,guidde,napkin,synthesia'),
('Models you can run yourself','Discover open weights and run compatible models locally.','hugging,ollama,lmstudio,pocket,comfy,tts,whisper'),
('A fast start for writers','Turn a rough idea into a readable, structured piece.','claude,chat,gemini,deepl,notebook'),
('Create visual explanations','Turn a difficult concept into a flowchart, graphic or presentation.','napkin,mermaid,eraser,canva,gamma'),

]
# Put every tool in at least one collection, using the category it belongs to.
SHELF={'video':1,'image':2,'voice':3,'music':4,'build':5,'research':6,'documents':8,'local':9,'maps':10,'automation':11,'business':12,'3d':13,'learn':15,'writing':16,'data':27}
for c in data['categories']:
 t,d,ks=shelves[SHELF[c['id']]];have=ks.split(',')
 for cap in c['capabilities']:
  for k in cap['tools']:
   if k not in have:have.append(k)
 shelves[SHELF[c['id']]]=(t,d,','.join(have))
assert len(set(k for _,_,ks in shelves for k in ks.split(',')))==len(guides),(set(guides)-set(k for _,_,ks in shelves for k in ks.split(',')))
(D/'explore-data.js').write_text('window.EXPLORE='+json.dumps({'guides':guides,'shelves':[{'title':t,'desc':d,'tools':ks.split(',')} for t,d,ks in shelves]},ensure_ascii=False,separators=(',',':'))+';')
print('guides',len(guides),'shelves',len(shelves),'archived screenshots',sum('screenshot' in g for g in guides.values()))
