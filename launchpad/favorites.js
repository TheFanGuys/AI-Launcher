// Favorites: a star on every tool, plus a picker to browse, search and tap tools in or out.
const favPick=document.createElement('dialog');favPick.id='favpick';favPick.setAttribute('aria-labelledby','fp-title');document.body.append(favPick);
let fpCat='';
const isFav=k=>favorites.includes(k);
const favStar=k=>'<button class="fav-star '+(isFav(k)?'on':'')+'" data-fav="'+k+'" aria-pressed="'+isFav(k)+'" aria-label="Favorite '+escape(tools[k].name)+'"></button>';
function toggleFav(k){pin(k);document.querySelectorAll('[data-fav="'+k+'"]').forEach(b=>{b.classList.toggle('on',isFav(k));b.setAttribute('aria-pressed',String(isFav(k)))});if(favPick.open)favCount();else if(view==='favorites')render()}
function favCount(){favPick.querySelector('#fp-count').textContent=favorites.length===1?'1 favorite':favorites.length+' favorites'}
function favGrid(){const q=favPick.querySelector('#fp-search').value.trim().toLowerCase(),c=categories.find(c=>c.id===fpCat);
let ks=fpCat==='mine'?[...favorites]:c?categoryTools(c):Object.keys(tools).sort((a,b)=>tools[a].name.localeCompare(tools[b].name));
if(q)ks=Object.keys(tools).filter(k=>(tools[k].name+' '+tools[k].description).toLowerCase().includes(q)).sort((a,b)=>tools[b].name.toLowerCase().includes(q)-tools[a].name.toLowerCase().includes(q));
favPick.querySelectorAll('[data-fp-cat]').forEach(b=>{const on=!q&&b.dataset.fpCat===fpCat;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});
favPick.querySelector('#fp-grid').innerHTML=ks.map(k=>'<button class="fp-tile '+(isFav(k)?'on':'')+'" data-fav="'+k+'" aria-pressed="'+isFav(k)+'">'+appIcon(k)+'<span>'+escape(tools[k].name)+'</span></button>').join('')||'<p class="fp-empty">'+(q?'No tools match that search.':'No favorites yet. Pick a category and tap a tool.')+'</p>'}
manage=function(){fpCat='';favPick.innerHTML='<div class="fp-head"><div><h2 id="fp-title">Choose your favorites</h2><p>Tap to add. Tap again to remove.</p></div><button class="tc-close" data-fp-close aria-label="Close">×</button></div><div class="fp-tools"><input id="fp-search" type="search" placeholder="Search '+Object.keys(tools).length+' tools" aria-label="Search tools"><div class="fp-cats">'+[['','All'],['mine','★ Mine'],...categories.map(c=>[c.id,c.name])].map(([id,n])=>'<button data-fp-cat="'+id+'">'+escape(n)+'</button>').join('')+'</div></div><div id="fp-grid"></div><div class="fp-foot"><strong id="fp-count" role="status"></strong><button class="guide-primary" data-fp-close>Done</button></div>';favGrid();favCount();favPick.showModal();favPick.querySelector('[data-fp-close]').focus({preventScroll:true})};
favPick.addEventListener('input',e=>{if(e.target.id==='fp-search'){favGrid();favPick.querySelector('#fp-grid').scrollTop=0}});
favPick.addEventListener('close',()=>{if(view!=='directory')render()});
document.addEventListener('click',e=>{if(e.target===favPick){favPick.close();return}const b=e.target.closest('[data-fav],[data-fp-cat],[data-fp-close],[data-fav-add]');if(!b)return;
if(b.dataset.fav)toggleFav(b.dataset.fav);else if(b.dataset.fpCat!==undefined){fpCat=b.dataset.fpCat;favPick.querySelector('#fp-search').value='';favGrid();favPick.querySelector('#fp-grid').scrollTop=0}else if(b.hasAttribute('data-fav-add'))manage();else favPick.close()});
render();
