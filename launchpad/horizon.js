const glyphs={
 home:'<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3z"/>',
 explore:'<circle cx="12" cy="12" r="9"/><path d="M16 8l-2 6-6 2 2-6z"/>',
 files:'<path d="M3 6q0-2 2-2h5l3 3h6q2 0 2 2v9q0 2-2 2H5q-2 0-2-2zM3 10h18"/>',
 favorites:'<path d="M6 3h12v18l-6-4-6 4z"/>',
 all:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
 filters:'<path d="M3 7h6m5 0h7M3 17h10m5 0h3"/><circle cx="11" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',
 directory:'<path d="M4 4h16v16H4zM7 8h10M7 12h10M7 16h6"/>',
 more:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 theme:'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 light:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/>',
 forward:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
 up:'<path d="M5 19 19 5M6 5h13v13"/>',
 swap:'<path d="M4 7h3q2 0 4 5t4 5h6m-4-4 4 4-4 4M4 17h3l2-3m5-6 1-1h6m-4-4 4 4-4 4"/>',
 search:paths.search,book:paths.book
};
const glyph=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" class="hz-icon">${glyphs[k]}</svg>`;
const pages={home:'Launch',explore:'Explore',files:'Files & Ideas',favorites:'Favorites',all:'Tasks',filters:'Tools',directory:'Directory'};
const routes=[
 ['Make a product film','From a shot list to a captioned clip.',['video:7','video:2','video:11']],
 ['Build an offline app','Sketch the interface, save it locally and test it.',['build:2','build:8','build:11']],
 ['Create a digital library','From a stack of scans to a searchable collection.',['documents:1','documents:12','build:16']],
 ['Turn field notes into a quote','Start with a voice memo and finish with a draft estimate.',['voice:5','business:1','business:2']],
 ['Map a road trip','Locate your stops and turn them into an interactive route.',['maps:1','maps:3','maps:0']],
 ['Design a brand','Choose a name and give the project a visual identity.',['writing:9','image:5','image:17']]
];
const navButton=k=>`<button data-view="${k}">${glyph(k)}<span>${pages[k]}</span></button>`;
const libraryLinks=[['original-home.html#make','Project guides'],['learn.html','Learn AI'],['education.html','AI education'],['original-home.html#try','Live demos'],['classic.html#catalog','Classic catalog'],['deep-library.html','Deep library'],['catalog-auditor.html','Catalog auditor']];
const hrefFor=u=>window.previewMode?'https://thefanguys.github.io/AI-Launcher/'+u:'../'+u;
const links=libraryLinks.map(([url,label])=>`<a href="${hrefFor(url)}">${label}${glyph('up')}</a>`).join('');
function prepareDeck(){
  $('#nav').innerHTML=Object.keys(pages).map(navButton).join('');
  $('#pocket').innerHTML=['home','explore','files','favorites'].map(navButton).join('')+`<button id="more-nav" aria-label="More navigation">${glyph('more')}<span>More</span></button>`;
  $('#extras').innerHTML=links;
  $('.theme').innerHTML=glyph('theme')+glyph('light');
  $('#panorama').innerHTML=drawHorizon();
  $('#quick').innerHTML=['Animate a photo','Build an app','Offline AI'].map(q=>`<button data-query="${q}">${q}</button>`).join('');
  $('.search-icon').innerHTML=glyph('search');
  $('#go-search').innerHTML=glyph('forward');
  $('#project-step').innerHTML=glyph('swap');
  $('#dock-edit').innerHTML=glyph('filters')+' Edit';
  $('#nav-library').innerHTML=glyph('book')+'<span>Learn</span>';
  setProject(0);
}
let projectNo=0;
function setProject(i){
  projectNo=i%routes.length;
  $('#project-open').innerHTML=`<small>PROJECT 0${projectNo+1} / 0${routes.length}</small><strong>${routes[projectNo][0]} ${glyph('forward')}</strong>`;
  $('#panorama').style.setProperty('--angle',[0,150,320,18,195,286][projectNo]+'deg');
  const el=$('#project-open');el.classList.remove('land');void el.offsetWidth;el.classList.add('land');
}
const topOfDialog=(tag,title)=>`<div class="modal-head"><div><span class="tag">${tag}</span><h2>${escape(title)}</h2></div><button class="close" aria-label="Close">×</button></div>`;
function showProject(i){
  const [title,hint,steps]=routes[i];setProject(i);
  $('#detailContent').innerHTML=topOfDialog('Three steps',title)+`<p>${hint}</p><div class="path-list">${steps.map((id,n)=>{
    const t=flatten.find(x=>x.id===id);
    return `<button data-route-task="${id}"><b>0${n+1}</b><span>${escape(t.title)}<small>${t.tools.map(k=>escape(tools[k].name)).join(' · ')}</small></span>${glyph('forward')}</button>`
  }).join('')}</div>`;
  present();
}
function present(){
  if(!detail.open)detail.showModal();
  detail.scrollTop=0;
  if(!detail.classList.contains('fi-dialog'))detail.querySelector('.close')?.focus({preventScroll:true});
}
function showMenu(){
 $('#detailContent').innerHTML=topOfDialog('AI Launcher','More destinations')+`<div class="other-views">${['all','filters','directory'].map(navButton).join('')}</div><div class="other-links">${links}</div>`;present();
}
function deckState(){
  document.body.dataset.view=view;
  const name=view==='category'?categories.find(c=>c.id===catId)?.name:pages[view];
  document.title=(view==='home'?'':name+' · ')+'AI Launcher';
  const selected=view==='category'?'all':view;
  document.querySelectorAll('#pocket button,#nav button').forEach(b=>{
    const active=b.dataset.view===selected||(b.id==='more-nav'&&['all','filters','directory'].includes(selected));
    b.classList.toggle('active',active);
    if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')
  });
  search.placeholder=({filters:'Search tools and features',directory:'Search the imported directory',home:'Search tasks, tools and files'})[view]||'Search tasks, tools and files';
  $('#dock').hidden=view!=='home';
  $('#intro').classList.toggle('compact',view!=='home');
}
const keyColor=i=>['#f6804e','#77cab8','#b8a0dd','#f2bb52','#7bb6de','#ec9a92'][i%6];
function deckCard(c,i){
  const color=keyColor(i);
  return `<button class="deck-key" data-category="${c.id}" style="--tint:${color}"><span class="key-art">${instrument(c.id)}</span><span class="key-label">${escape(c.name)}<small>${c.capabilities.length} tasks</small></span>${glyph('up')}</button>`;
}
function homeContent(){
  return `<div class="hz-line"><h2>Browse by task</h2><button data-view="all">All ${count} tasks ${glyph('forward')}</button></div>
    <div class="deck-keys">${categories.map(deckCard).join('')}</div>
    <div class="hz-line"><h2>Project paths</h2><button data-view="explore">Explore collections ${glyph('forward')}</button></div>
    <div class="paths-list">${routes.map(([name,desc,steps],i)=>`<button data-path="${i}"><span>0${i+1}</span><strong>${name}</strong><small>${desc}</small>${glyph('up')}</button>`).join('')}</div>
    <div class="hz-line"><h2>Try something different</h2></div><div class="discover">${surprise.map(id=>{const t=flatten.find(x=>x.id===id);return `<button data-task="${id}"><span class="tag">${escape(t.category.name)}</span><strong>${escape(t.title)}</strong><small>See tools ↗</small></button>`}).join('')}</div>`;
}
function savedFiles(){
  const saved=fileBrowser.bookmarks();
  const selected=fileSources.filter(x=>Array.isArray(saved)&&saved.includes(x.id));
  return header('Saved sources',selected.length+' bookmarks','<button data-view="files">Files &amp; Ideas →</button>')+
    (selected.length?`<div class="paths-list">${selected.map(x=>`<button data-saved-source="${x.id}"><span>${escape(x.category)}</span><strong>${escape(x.title)}</strong><small>${escape(x.formats.join(' · '))}</small>${glyph('up')}</button>`).join('')}</div>`:'<p class="tag">Bookmark a file source to keep it here.</p>');
}
function searchContent(q){
 const aliases={'animate a photo':'image video','build an app':'build app','offline ai':'offline local','voiceover':'narration','website builder':'build website','text to speech':'speech','pdf ocr':'extract scanned','speech to text':'transcribe'};
 const terms=(aliases[q]||q).split(/\s+/).filter(t=>!['i','my','a','an','the','to','can','want','from','into','and','with','of','for','in','how'].includes(t));
 const words=terms.length?terms:[q];
 const score=(label,extra)=>{
  const title=label.toLowerCase(),details=extra.toLowerCase();
  const weights=words.map(t=>title.includes(t)?5:details.includes(t)?1:0);
  return weights.filter(Boolean).length<Math.ceil(words.length*.6)?0:weights.reduce((a,b)=>a+b,0)+(title===q?12:0)
 };
 const rank=(list,fn)=>list.map(x=>[x,fn(x)]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]).map(a=>a[0]);
 const tasks=rank(flatten,x=>score(x.title,x.category.name+' '+x.detail+' '+x.tools.map(k=>tools[k].name).join(' ')));
 const matches=rank(Object.keys(tools),k=>score(tools[k].name,tools[k].description));
 const files=rank(fileSources,x=>score(x.title,x.keywords+' '+x.formats.join(' ')+' '+x.summary));
 const total=tasks.length+matches.length+files.length;
 return header(total?'Search results':'Try a different search',tasks.length+' tasks · '+matches.length+' tools · '+files.length+' sources','<button data-view="directory">Search directory →</button>')+
 (matches.length?`<div class="hz-hits">${matches.slice(0,limit).map(k=>`<button data-tool-guide="${k}">${appIcon(k)}${escape(tools[k].name)} ${glyph('up')}</button>`).join('')}</div>`:'')+
 (files.length?`<div class="source-hits">${files.map(x=>`<button data-saved-source="${x.id}">${glyph('files')}${escape(x.title)}</button>`).join('')}</div>`:'')+
 (tasks.length?`<div class="results">${tasks.slice(0,limit).map(result).join('')}</div>`:'')+
 (Math.max(matches.length,tasks.length)>limit?'<button class="more" data-more>More results</button>':'')+
 (!total?'<div class="empty">Try a file type like PDF, a tool name, or an action like “transcribe”.</div>':'');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='more-nav'||b.id==='nav-library')showMenu();
 if(b.id==='project-step')setProject(projectNo+1);
 if(b.id==='project-open')showProject(projectNo);
 if(b.dataset.path!==undefined)showProject(+b.dataset.path);
 if(b.dataset.routeTask){
   showTask(b.dataset.routeTask);
   $('#detailContent').insertAdjacentHTML('afterbegin','<button class="back" data-path="'+projectNo+'">← '+routes[projectNo][0]+'</button>');
 }
 if(b.dataset.savedSource){
   setView('files');fileBrowser.show(fileSources.find(x=>x.id===b.dataset.savedSource));
 }
 if(b.id==='go-search'){
   if(!search.value.trim())search.focus();
   else{render();search.blur();content.querySelector('button:not([data-view]),a')?.focus()}
 }
 if(b.dataset.view&&detail.open)detail.close();
});
search.addEventListener('keydown',e=>{if(e.key==='Enter')$('#go-search').click()});
detail.addEventListener('click',e=>{
 if(e.target!==detail)return;
 const r=detail.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)detail.close()
});
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
 const box=$('#intro');
 box.addEventListener('pointermove',e=>{
   const r=box.getBoundingClientRect();
   box.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));
 });
 box.addEventListener('pointerleave',()=>box.style.setProperty('--px','0'));
}
prepareDeck();
