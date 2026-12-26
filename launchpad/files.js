// A separate source browser keeps its bookmarks isolated from tool pins and reviews.
const fileBrowser = (() => {
  const storageKey='launchpad-file-bookmarks-v1';
  const stored=read(storageKey,[]);
  const saved=new Set(Array.isArray(stored)?stored.filter(id=>fileSources.some(x=>x.id===id)):[]);
  const groups=['All','Field work','App ideas','Code','Data & maps','Books & art'];
  const icons={
    save:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z"/>',
    arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
    out:'<path d="M6 18 18 6m-10 0h10v10"/>',
    close:'<path d="M6 6l12 12M18 6 6 18"/>',
    search:'<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>',
    filter:'<path d="M4 6h16M7 12h10M10 18h4"/>'
  };
  const icon=k=>'<svg class="fi-icon" aria-hidden="true" viewBox="0 0 24 24">'+icons[k]+'</svg>';
  let filter='All',onlySaved=false,query='',sort='featured';
  const index=fileSources.map(x=>({x,text:Object.values(x).join(' ').toLowerCase()}));
  const hero=`<svg class="fi-stack" viewBox="0 0 420 270" aria-hidden="true">
  <defs>
   <linearGradient id="fi-back" x2=".4" y2="1"><stop stop-color="#b7aaff"/><stop offset="1" stop-color="#4935bd"/></linearGradient>
   <linearGradient id="fi-cover" x1="0" x2=".28" y2="1"><stop stop-color="#b9afff"/><stop offset=".45" stop-color="#9380ff"/><stop offset="1" stop-color="#6440e1"/></linearGradient>
   <linearGradient id="fi-sheen" x2="1" y2=".6"><stop stop-color="white" stop-opacity=".6"/><stop offset=".65" stop-color="#d4caff" stop-opacity="0"/></linearGradient>
   <pattern id="fi-blueprint" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 14V0H14" stroke="#fff" opacity=".36" fill="none"/></pattern>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="210" cy="238" rx="148" ry="15" fill="#0d083b" opacity=".38"/>
  <g transform="translate(34 33) rotate(-7 180 110)">
   <path d="M44 40Q44 23 61 23H143L163 43H284Q299 43 299 60V190Q299 208 281 208H63Q44 208 44 190Z" fill="url(#fi-back)" stroke="#d8d3ff" stroke-width="2"/>
   <g class="fi-sheets">
   <g transform="translate(88 17) rotate(-8)"><rect width="139" height="159" rx="9" fill="#ddf9ff"/><rect x="8" y="9" width="123" height="137" rx="4" fill="#3396dd"/><rect x="8" y="9" width="123" height="137" fill="url(#fi-blueprint)"/><path d="M29 46l41-21 39 21-39 22zM70 68v31M29 46v33l41 20 39-20V46" fill="none" stroke="#fff" stroke-width="2"/></g>
   <g transform="translate(188 8) rotate(12)"><rect width="110" height="143" rx="10" fill="#f6f4ff"/><rect x="11" y="11" width="88" height="62" rx="6" fill="#232240"/><path d="M25 30h25m-15 10h33m-26 10h28" stroke="#8ce6d0" stroke-width="5"/><path d="M58 30h16M78 50h8" stroke="#ffba55" stroke-width="5"/></g></g>
   <path d="M49 197L75 91Q78 80 92 80H322Q339 80 335 95L308 197Q305 213 283 213H69Q48 213 49 197Z" fill="#4f36b3"/>
   <path d="M49 192L75 86Q78 75 92 75H322Q339 75 335 90L308 192Q305 208 283 208H69Q48 208 49 192Z" fill="url(#fi-cover)" stroke="#c4b9ff" stroke-width="2"/>
   <path d="M51 187L75 86Q78 75 92 75H322Q339 75 335 90L320 142Z" fill="url(#fi-sheen)"/>
   <path d="M171 138h52m-26-26v52" transform="skewX(-12) translate(27)" stroke="#fff" stroke-width="9"/>
   <path d="M79 191h38" stroke="#cdbfff" stroke-width="4"/>
  </g>
  <path d="M48 74q0 20 19 20-19 0-19 20 0-20-19-20 19 0 19-20M366 32q0 16 16 16-16 0-16 16 0-16-16-16 16 0 16-16" fill="#f6ca7a"/>
  </g></svg>`;
  function bookmark(x){
    return `<button class="fi-bookmark" data-save-file="${x.id}" aria-label="Save ${escape(x.title)}" aria-pressed="${saved.has(x.id)}">${icon('save')}</button>`;
  }
  const art=(x,slot)=>`<div class="fi-art fi-g${groups.indexOf(x.category)}">${fileArt(x,slot)}</div>`;
  const labels=x=>x.formats.map(s=>'<span>'+escape(s)+'</span>').join('');
  function card(x){
    return `<article class="fi-card">
      ${art(x,'list')}${bookmark(x)}
      <div class="fi-body">
        <div class="fi-credit">${escape(x.provider)}</div>
        <h3><button data-open-file="${x.id}">${escape(x.title)}</button></h3>
        <p>${escape(x.summary)}</p>
        <div class="fi-bottom"><div class="fi-labels">${labels(x)}</div>${icon('arrow')}</div>
      </div>
    </article>`;
  }
  function refresh(){
    const tokens=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const hits=index.filter(({x,text})=>(filter==='All'||filter===x.category)&&(!onlySaved||saved.has(x.id))&&tokens.every(t=>text.includes(t))).map(({x})=>x);
    if(sort==='name')hits.sort((a,b)=>a.title.localeCompare(b.title));
    if(sort==='level'){
      const levels=['Beginner','Intermediate','Advanced'];
      hits.sort((a,b)=>levels.indexOf(a.skill)-levels.indexOf(b.skill));
    }
    $('#fi-total').textContent=hits.length+' '+(hits.length===1?'source':'sources');
    $('#fi-clear').hidden=!query;
    $('#fi-saved').setAttribute('aria-pressed',String(onlySaved));
    $('#fi-count').textContent=saved.size;
    content.querySelectorAll('[data-fi-group]').forEach(b=>b.setAttribute('aria-pressed',String(groups[b.dataset.fiGroup]===filter)));
    $('#fi-grid').innerHTML=hits.length?hits.map(card).join(''):`<div class="fi-none"><h3>${onlySaved&&!saved.size?'Your saved list is empty':'No matching sources'}</h3><p>${onlySaved&&!saved.size?'Use the bookmark on a card to keep it here.':'Try fewer words or clear the filters.'}</p><button id="fi-reset">Browse all sources</button></div>`;
  }
  function open(){
    content.innerHTML=`<div class="fi-wrap">
      <section class="fi-hero">${hero}<div class="fi-copy">
        <h1>Files &amp; Ideas</h1>
        <p>Find code, datasets and design files for your next project.</p>
        <div class="fi-search">${icon('search')}<input type="search" aria-label="Search files and ideas" id="file-search" value="${escape(query)}" placeholder="Search CAD, maps, code…" autocomplete="off"><button id="fi-clear" aria-label="Clear search" hidden>${icon('close')}</button></div>
      </div></section>
      <div class="fi-toolbar"><div class="fi-groups" role="group" aria-label="Source category">${groups.map((g,i)=>`<button data-fi-group="${i}">${escape(g)}</button>`).join('')}</div>
        <button id="fi-saved">${icon('save')} Saved <span id="fi-count"></span></button></div>
      <div class="fi-row"><strong id="fi-total" aria-live="polite"></strong>
        <label>${icon('filter')}<select id="fi-sort" aria-label="Sort sources"><option value="featured">Featured</option><option value="name">Name A–Z</option><option value="level">Easiest first</option></select></label>
      </div><div id="fi-grid"></div>
      <p class="fi-note">Bookmarks stay on this device. Source pages and downloads require an internet connection.</p>
    </div>`;
    $('#fi-sort').value=sort;
    $('#fi-sort').onchange=e=>{sort=e.target.value;refresh()};
    $('#file-search').oninput=e=>{query=e.target.value;refresh()};
    refresh();
  }
  function show(x){
    const host=new URL(x.url).hostname.replace(/^www\./,'');
    detail.classList.add('fi-dialog');
    detail.setAttribute('aria-labelledby','fi-title');
    $('#detailContent').innerHTML=`<div class="fi-detail">
      <div class="fi-closebar"><button class="fi-close close" aria-label="Close source details" autofocus>${icon('close')}</button></div>${art(x,'detail')}
      <div class="fi-info"><div class="fi-credit">${escape(x.category)} · ${escape(x.provider)}</div>
      <h2 id="fi-title">${escape(x.title)}</h2>
      <div class="fi-labels">${labels(x)}<span>${escape(x.skill)}</span></div>
      <h3>Where to start</h3><p>${escape(x.what)}</p>
      <div class="fi-example"><h3>Project idea</h3><p>${escape(x.project)}</p></div>
      <h3>Access</h3><p>${escape(x.access)}</p>
      <h3>Reuse</h3><p>${escape(x.terms)}</p></div>
      <div class="fi-actions">${bookmark(x)}<a href="${escape(x.url)}" target="_blank" rel="noopener noreferrer">Open ${escape(host)} ${icon('out')}</a></div>
    </div>`;
    detail.showModal();
    detail.scrollTop=0;
    document.body.classList.add('fi-locked');
    detail.addEventListener('close',()=>{
      document.body.classList.remove('fi-locked');
      detail.classList.remove('fi-dialog');
      detail.removeAttribute('aria-labelledby');
    },{once:true});
  }
  function toggle(id){
    if(saved.has(id))saved.delete(id);else saved.add(id);
    write(storageKey,[...saved]);
    const persisted=read(storageKey,null);
    if(!Array.isArray(persisted)||persisted.includes(id)!==saved.has(id))toast('Change kept for this session only');
    document.querySelectorAll('[data-save-file="'+id+'"]').forEach(b=>b.setAttribute('aria-pressed',String(saved.has(id))));
    $('#fi-count').textContent=saved.size;
    if(onlySaved){
      if(detail.open)detail.addEventListener('close',refresh,{once:true});
      else refresh();
    }
  }
  document.addEventListener('click',e=>{
    const menu=$('#fi-menu');
    if(menu){
      const expand=e.target.closest('#fi-menu')&&menu.getAttribute('aria-expanded')!=='true';
      menu.setAttribute('aria-expanded',String(Boolean(expand)));
      $('#nav').classList.toggle('fi-expanded',Boolean(expand));
    }
    if(view!=='files')return;
    if(e.target===detail){
      const r=detail.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)detail.close();
    }
    const b=e.target.closest('button');
    if(!b)return;
    if(b.dataset.openFile)show(fileSources.find(x=>x.id===b.dataset.openFile));
    if(b.dataset.saveFile)toggle(b.dataset.saveFile);
    if(b.dataset.fiGroup!==undefined){filter=groups[b.dataset.fiGroup];refresh()}
    if(b.id==='fi-saved'){onlySaved=!onlySaved;refresh()}
    if(b.id==='fi-clear'||b.id==='fi-reset'){
      if(b.id==='fi-reset'){filter='All';onlySaved=false}
      $('#file-search').value=query='';refresh();$('#file-search').focus();
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&$('#fi-menu')?.getAttribute('aria-expanded')==='true'){
      $('#fi-menu').click();
      $('#fi-menu').focus();
    }
  });
  return {open};
})();
