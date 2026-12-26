const {tools,categories}=CATALOG,$=s=>document.querySelector(s),content=$('#content'),search=$('#search'),detail=$('#detail');
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m4 17 6-6 4 4 3-3 4 5"/>',voice:'<path d="M4 10v4m4-7v10m4-14v18m4-14v10m4-7v4"/>',music:'<path d="M9 18V5l11-2v13M9 18c0 3-6 3-6 0s6-3 6 0Zm11-2c0 3-6 3-6 0s6-3 6 0Z"/>',code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',doc:'<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7m-7 4h7"/>',cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',flow:'<rect x="2" y="3" width="6" height="6" rx="1"/><rect x="16" y="15" width="6" height="6" rx="1"/><path d="M8 6h11v9M5 9v9h11"/>',chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',chart:'<path d="M4 3v18h17M8 16v-4m5 4V7m5 9v-7"/>',map:'<path d="m3 5 6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17"/>',pen:'<path d="m4 16 13-13 4 4L8 20l-5 1zM14 6l4 4"/>',book:'<path d="M12 5c-3-3-7-3-10-2v16c3-1 7-1 10 2 3-3 7-3 10-2V3c-3-1-7-1-10 2zm0 0v16"/>',brief:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V3h8v4M2 12h20m-12 0v3h4v-3"/>'};
const icon=c=>'<span class="cap-icon" style="--accent:'+c.accent+'"><svg viewBox="0 0 24 24">'+paths[c.icon]+'</svg></span>';
const symbol={chat:'◉',claude:'✳',gemini:'✦',runway:'R',eleven:'Ⅱ',replit:'▰',kling:'K',luma:'◈',suno:'♪',udio:'♫',perplex:'⌗',notebook:'▤',bolt:'ϟ',cursor:'◩',canva:'C',ideogram:'i',mesh:'⬡',comfy:'▣',midjourney:'◬',pocket:'P',n8n:'⎇',hugging:'H'};
const colors={chat:'#168767',claude:'#bd6d4a',gemini:'#6275ce',runway:'#171717',eleven:'#27272a',replit:'#ec7128',suno:'#bc5683',bolt:'#4667e9',perplex:'#277d83',notebook:'#4d78d6'};
const marks={
 chat:'<g fill="none" stroke="white" stroke-width="1.9">'+Array.from({length:6},(_,i)=>'<path transform="rotate('+60*i+' 16 16)" d="M12 17V9L18 6Q27 5 27 15"/>').join('')+'</g>',
 claude:Array.from({length:12},(_,i)=>'<path transform="rotate('+30*i+' 16 16)" d="M15 16L14 3H18L17 16Z"/>').join('')+'<circle cx="16" cy="16" r="4"/>',
 gemini:'<path d="M16 1Q17 15 31 16Q17 17 16 31Q15 17 1 16Q15 15 16 1"/>',
 eleven:'<path d="M7 4h6v24H7zm12 0h6v24h-6z"/>',
 replit:'<rect x="4" y="3" width="12" height="9" rx="2"/><rect x="16" y="12" width="12" height="9" rx="2"/><rect x="4" y="21" width="12" height="9" rx="2"/>'
};
const appIcon=k=>'<span class="appicon" aria-hidden="true" style="--logo:'+(colors[k]||'#48687b')+'" data-logo="'+k+'">'+(marks[k]?'<svg viewBox="0 0 32 32">'+marks[k]+'</svg>':escape(symbol[k]||tools[k].name[0]))+'</span>';
function read(key,def){try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}}function write(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch{setTimeout(()=>toast("Changes will last for this session only."),0)}}
const defaultPins=['chat','claude','runway','eleven','replit','gemini'];
const readList=(key,fallback)=>{const result=read(key,fallback);return Array.isArray(result)?[...new Set(result)]:fallback};
let favorites=readList('launchpad-pins',defaultPins).filter(k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(tools,k)),capBookmarks=readList('launchpad-caps',[]),view='home',catId='',directory=[],dirLoaded=false,dirFilter='',limit=40,searchTimer;
if(read('launchpad-dark',true))document.documentElement.classList.add('dark');
const flatten=categories.flatMap(c=>c.capabilities.map((cap,i)=>({...cap,id:c.id+':'+i,category:c})));
const count=flatten.length;
function launch(k,small=false){const t=tools[k];return '<a class="launch" href="'+escape(t.url)+'" target="_blank" rel="noopener noreferrer" title="'+escape(t.description)+'">'+(small?'':appIcon(k))+escape(t.name)+(small?'':' '+glyph('up')+'')+'</a>'}
function pin(k){favorites=favorites.includes(k)?favorites.filter(x=>x!==k):[...favorites,k];write('launchpad-pins',favorites);renderDock();document.querySelectorAll('[data-pin="'+k+'"]').forEach(b=>{b.classList.toggle('on',favorites.includes(k));if(b.classList.contains('star'))b.textContent=favorites.includes(k)?'★':'☆';b.setAttribute('aria-pressed',String(favorites.includes(k)))});toast(favorites.includes(k)?'Pinned '+tools[k].name:'Unpinned '+tools[k].name)}
function toast(s){const el=$('#toast');el.textContent=s;el.style.display='block';clearTimeout(el._timer);el._timer=setTimeout(()=>el.style.display='none',2000)}
function renderDock(){$('#pinned').innerHTML=favorites.length?favorites.map(k=>'<a href="'+escape(tools[k].url)+'" target="_blank" rel="noopener noreferrer">'+appIcon(k)+'<span>'+escape(tools[k].name)+'</span></a>').join(''):'<button id="add-pins">+ Choose your favorite tools</button>'}
function result(x){return '<article class="result"><span class="tag">'+escape(x.category.name)+'</span><h3>'+escape(x.title)+'</h3>'+(x.detail?'<p>'+escape(x.detail)+'</p>':'')+'<div class="tools-line">'+x.tools.map(k=>launch(k,true)).join('')+'</div><div style="display:flex;align-items:center;justify-content:space-between"><button class="chip" data-task="'+x.id+'">Tool details</button><button class="star '+(capBookmarks.includes(x.id)?'on':'')+'" data-cap="'+x.id+'" aria-label="Save capability">'+(capBookmarks.includes(x.id)?'★':'☆')+'</button></div></article>'}
function toolrow(k){const t=tools[k];return '<div class="toolrow">'+appIcon(k)+'<div class="info"><strong>'+escape(t.name)+'</strong><small>'+escape(t.description)+'</small><small>'+escape(t.mode)+' · Account or credits may be required</small></div><button class="star '+(favorites.includes(k)?'on':'')+'" data-pin="'+k+'" aria-label="Pin '+escape(t.name)+'" aria-pressed="'+favorites.includes(k)+'">'+(favorites.includes(k)?'★':'☆')+'</button><a class="launch" href="'+escape(t.url)+'" target="_blank" rel="noopener noreferrer">Launch '+glyph('up')+'</a></div>'}
function header(title,sub,extra=''){return '<div class="section-top"><div><h2>'+title+'</h2><p>'+sub+'</p></div>'+extra+'</div>'}
function setView(v,cat='',keepQuery=false,record=true){
 if(typeof closeFilterDrawer==='function')closeFilterDrawer();
 if(record){
   const url=new URL(location.href);
   url.hash=v==='home'?'':v==='category'?'tasks/'+cat:v;
   if(url.href!==location.href){try{history.pushState(null,'',url.href)}catch{ /* Embedded previews can restrict history. */ }}
 }
 view=v;catId=cat;limit=40;
 if(!keepQuery)search.value='';
 render();window.scrollTo(0,0);
}
function route(){
 const hash=location.hash.slice(1);
 if(hash.startsWith('tasks/')&&categories.some(c=>c.id===hash.slice(6)))setView('category',hash.slice(6),false,false);
 else setView(Object.hasOwnProperty.call(pages,hash)?hash:'home','',false,false);
}
function navState(){deckState()}
const surprise=['documents:16','voice:13','video:21','3d:1','documents:18','image:23','research:3','automation:6'];
function render(){navState();
const isFiles=view==='files';
document.body.classList.toggle('browsing-files',isFiles);
$('#intro').hidden=view!=='home'||!!search.value.trim();
if(isFiles){fileBrowser.open();return}
const q=search.value.trim().toLowerCase();$('#clear').hidden=!q;$('#quick').style.display=view==='home'&&!q?'flex':'none';if(q&&view!=='directory'&&view!=='filters'){content.innerHTML=searchContent(q);return}
if(view==='filters'){renderFilters();return}
if(view==='explore'){renderExplore();return}
if(view==='home'){content.innerHTML=homeContent();return}
if(view==='category'){const c=categories.find(x=>x.id===catId);content.innerHTML='<button class="back" data-view="home">‹ All capabilities</button>'+header(escape(c.name),escape(c.desc)+' · '+c.capabilities.length+' tasks')+'<div class="capability-quick-list">'+flatten.filter(x=>x.category.id===catId).map(x=>'<article class="quick-row"><button data-task="'+x.id+'" class="quick-title"><strong>'+escape(x.title)+'</strong><small>Details & examples</small></button><div class="quick-tools">'+x.tools.map(k=>'<a class="mini-tool" href="'+escape(tools[k].url)+'" target="_blank" rel="noopener noreferrer" title="Open '+escape(tools[k].name)+'">'+appIcon(k)+'<span>'+escape(tools[k].name)+'</span></a>').join('')+'</div></article>').join('')+'</div>';return}
if(view==='all'){content.innerHTML=header('All curated capabilities',count+' things to try')+'<div class="filter-row">'+categories.map(c=>'<button class="chip" data-category="'+c.id+'">'+escape(c.name)+'</button>').join('')+'</div><div class="results">'+flatten.slice(0,limit).map(result).join('')+'</div>'+(limit<count?'<button class="more" data-more>Show more capabilities</button>':'');return}
if(view==='favorites'){const saved=flatten.filter(x=>capBookmarks.includes(x.id));content.innerHTML=header('Favorite tools',favorites.length+' pinned destinations','<button id="manage-tools">Manage tools</button>')+'<div class="result">'+(favorites.map(toolrow).join('')||'<p>No tools pinned.</p>')+'</div>'+header('Saved capabilities',saved.length+' tasks')+'<div class="results">'+saved.map(result).join('')+'</div>'+savedFiles();return}
if(view==='directory'){renderDirectory(q)}}
function directoryVisual(x){const base="../";const safe=!window.previewMode&&typeof x.i==="string"&&/^assets\/[a-z0-9_./-]+$/i.test(x.i)&&!x.i.includes("..");let hue=0;for(const ch of x.n||"")hue=(hue*31+ch.charCodeAt(0))%360;const fallback='<div class="dir-placeholder" style="--hue:'+hue+'"><strong>'+escape(x.n)+'</strong><small>Catalog identification card</small></div>';return '<div class="directory-art">'+(safe?'<img src="'+escape(base+x.i)+'" loading="lazy" alt="Archived catalog illustration or website preview" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div hidden>'+fallback+'</div>':fallback)+'</div>'}
async function renderDirectory(q){if(!dirLoaded){content.innerHTML='<div class="empty">Loading the directory…</div>';try{if(window.previewRecords){directory=window.previewRecords}else{const r=await fetch('../deep-library.json');if(!r.ok)throw Error('Directory unavailable');directory=await r.json()}dirLoaded=true;if(view==='directory')render()}catch{if(view==='directory')content.textContent='Could not load the directory.'}return}const fields=[...new Set(directory.map(x=>x.c))];const hits=directory.filter(x=>(!dirFilter||dirFilter===x.c)&&(!q||q.split(/\s+/).every(t=>(x.n+' '+x.d+' '+x.c+' '+x.s).toLowerCase().includes(t))));content.innerHTML=header('Full directory',hits.length.toLocaleString()+' imported resources')+'<p class="dir-info">Search repositories, skills, MCP servers and documentation. Imported links may be unavailable or require setup.</p><div class="filter-row"><select id="dir-filter" aria-label="Filter directory"><option value="">All categories</option>'+fields.map(s=>'<option '+(s===dirFilter?'selected':'')+' value="'+escape(s)+'">'+escape(s)+'</option>').join('')+'</select></div><div class="results">'+hits.slice(0,limit).map(x=>'<article class="result directory-result">'+directoryVisual(x)+'<span class="tag">'+escape(x.c)+' · '+escape(x.t)+'</span><h3>'+escape(x.n)+'</h3><p>'+escape(String(x.d||'').slice(0,260))+'</p>'+(/^https?:\/\//i.test(x.u)?'<div><a class="launch" href="'+escape(x.u)+'" target="_blank" rel="noopener noreferrer">Open resource '+glyph('up')+'</a></div>':'')+'</article>').join('')+'</div>'+(hits.length>limit?'<button class="more" data-more>More results</button>':'')}
function showTask(id){const x=flatten.find(x=>x.id===id);if(!x)return;$('#detailContent').innerHTML='<div class="modal-head"><div><span class="tag">'+escape(x.category.name)+'</span><h2>'+escape(x.title)+'</h2></div><button class="close" aria-label="Close">×</button></div><p class="tag">'+escape(x.detail||'Choose a tool to open its own site. Availability and account requirements vary.')+'</p>'+x.tools.map(k=>toolrow(k)+'<button class="guide-link" data-tool-guide="'+k+'">See examples & full guide</button>').join('')+(x.proof?'<p><a class="launch" href="'+escape(x.proof)+'" target="_blank" rel="noopener noreferrer">Official capability guide</a></p>':'');present()}
function manage(){
 $('#detailContent').innerHTML=topOfDialog('Quick launch','Edit favorites')+
 '<p class="tag">Star a tool to add it. Use the arrows to change the order on this device.</p><div id="pin-order"></div><label class="pin-find">Find a tool<input id="pin-name" type="search" placeholder="Search by name" autocomplete="off"></label><div id="pin-picker"></div>';
 refreshPins();
 $('#pin-name').oninput=refreshPins;
 present();
}
function refreshPins(){
 const list=$('#pin-order');
 if(!list)return;
 list.innerHTML=favorites.map((k,i)=>'<div class="order">'+appIcon(k)+'<strong>'+escape(tools[k].name)+'</strong>'+[-1,1].map(d=>'<button '+(favorites[i+d]?'':'disabled')+' data-move="'+d+'" data-key="'+k+'" aria-label="Move '+escape(tools[k].name)+(d<0?' up':' down')+'">'+(d<0?'↑':'↓')+'</button>').join('')+'<button data-pin="'+k+'" aria-label="Unpin '+escape(tools[k].name)+'" class="star on">★</button></div>').join('');
 const q=$('#pin-name').value.toLowerCase().trim();
 $('#pin-picker').innerHTML=Object.keys(tools).filter(k=>!favorites.includes(k)&&tools[k].name.toLowerCase().includes(q)).map(k=>'<button class="pick-pin" data-pin="'+k+'">'+appIcon(k)+'<strong>'+escape(tools[k].name)+'</strong><span>☆</span></button>').join('')||'<p>No more matching tools.</p>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-move]');if(!b)return;
 const i=favorites.indexOf(b.dataset.key),j=i+Number(b.dataset.move);
 if(i<0||!favorites[j])return;
 [favorites[j],favorites[i]]=[favorites[i],favorites[j]];
 write('launchpad-pins',favorites);renderDock();refreshPins();
 document.querySelector('[data-key="'+b.dataset.key+'"]:not(:disabled)')?.focus({preventScroll:true});
});
detail.addEventListener('close',()=>{if(view==='favorites')render()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.toolGuide){showToolGuide(b.dataset.toolGuide);return;}else if(b.dataset.shelf!==undefined){showShelf(Number(b.dataset.shelf));return;}else if(b.dataset.railStep){const rail=document.getElementById(b.dataset.railStep);rail?.scrollBy({left:Number(b.dataset.direction)*Math.max(280,rail.clientWidth*.8),behavior:'smooth'});return;}else if(b.dataset.view){setView(b.dataset.view,'',b.dataset.view==='directory'&&!!search.value)}else if(b.dataset.category)setView('category',b.dataset.category);else if(b.dataset.task)showTask(b.dataset.task);else if(b.dataset.pin){pin(b.dataset.pin);refreshPins();if(view==='favorites'&&!detail.open)render()}else if(b.dataset.cap){const k=b.dataset.cap;capBookmarks=capBookmarks.includes(k)?capBookmarks.filter(x=>x!==k):[...capBookmarks,k];write('launchpad-caps',capBookmarks);render()}else if(b.hasAttribute('data-more')){limit+=40;render()}else if(b.id==='dock-edit'||b.id==='manage-tools'||b.id==='add-pins')manage();else if(b.classList.contains('close'))detail.close();else if(b.classList.contains('theme')){document.documentElement.classList.toggle('dark');write('launchpad-dark',document.documentElement.classList.contains('dark'))}else if(b.id==='clear'){search.value='';render();search.focus()}else if(b.dataset.query){search.value=b.dataset.query;render()}})
document.addEventListener('change',e=>{if(e.target.id==='dir-filter'){dirFilter=e.target.value;limit=40;render()}})
search.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{limit=40;render()},100)});document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();(view==='files'?$('#file-search'):search).focus()}});document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();setView('home')});
renderDock();
document.addEventListener('DOMContentLoaded',route);
window.addEventListener('hashchange',()=>{if(detail.open)detail.close();route()});
