// Small floating card with the useful facts about one tool and a button that opens it.
const toolCard=document.createElement('dialog');toolCard.id='toolcard';toolCard.setAttribute('aria-labelledby','tc-name');document.body.append(toolCard);
const runsOn=m=>/setup/i.test(m)?'Installs on your own computer. Some setup needed.':/download|desktop/i.test(m)?'A program you download and install.':/phone|app/i.test(m)?'An app for your phone.':'Runs in your web browser.';
function similarTools(k){const n={};taskLookup[k].forEach(x=>x.tools.forEach(o=>{if(o!==k)n[o]=(n[o]||0)+1}));return Object.keys(n).sort((a,b)=>n[b]-n[a]).slice(0,4)}
function showToolCard(k){const t=tools[k],g=guides[k];if(!t||!g)return;const p=priceFor(k),jobs=taskLookup[k],on=favorites.includes(k),same=similarTools(k),get=/download|setup|phone app/i.test(t.mode);
toolCard.innerHTML='<div class="tc-head">'+appIcon(k)+'<div><h2 id="tc-name">'+escape(t.name)+'</h2>'+priceBadge(k)+'</div><button class="tc-close" aria-label="Close">×</button></div>'
+'<div class="tc-body"><p class="tc-desc">'+escape(t.description)+'</p>'
+'<dl><div><dt>You give it</dt><dd>'+escape(g.input)+'</dd></div><div><dt>You get</dt><dd>'+escape(g.output)+'</dd></div><div><dt>Where it runs</dt><dd>'+runsOn(t.mode)+'</dd></div><div><dt>Cost</dt><dd>'+escape(p.note)+' <a href="'+escape(p.source)+'" target="_blank" rel="noopener noreferrer">Check price</a></dd></div></dl>'
+'<p class="tc-tip"><strong>Try this first</strong>'+escape(g.try)+'</p><p class="tc-tip tc-warn"><strong>Good to know</strong>'+escape(g.caution)+'</p>'
+'<h3>Good for</h3><div class="tc-chips">'+jobs.slice(0,5).map(x=>'<button data-card-task="'+x.id+'">'+escape(x.title)+'</button>').join('')+'</div>'
+(same.length?'<h3>Similar tools</h3><div class="tc-same">'+same.map(o=>'<button class="mini-tool" data-tool-card="'+o+'">'+appIcon(o)+'<span>'+escape(tools[o].name)+'</span></button>').join('')+'</div>':'')
+'<button class="tc-more" data-card-guide="'+k+'">Full guide and examples</button></div>'
+'<div class="tc-foot"><button class="star '+(on?'on':'')+'" data-pin="'+k+'" aria-label="Pin '+escape(t.name)+'" aria-pressed="'+on+'">'+(on?'★':'☆')+'</button><a class="guide-primary" href="'+escape(t.url)+'" target="_blank" rel="noopener noreferrer">'+(get?'Get ':'Open ')+escape(t.name)+' ↗</a></div>';
if(!toolCard.open)toolCard.showModal();toolCard.querySelector('.tc-body').scrollTop=0;toolCard.querySelector('.guide-primary').focus({preventScroll:true})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tool-card],[data-card-guide],[data-card-task],.tc-close');
if(e.target===toolCard||b?.classList.contains('tc-close'))toolCard.close();
else if(b?.dataset.toolCard)showToolCard(b.dataset.toolCard);
else if(b?.dataset.cardGuide){toolCard.close();showToolGuide(b.dataset.cardGuide)}
else if(b?.dataset.cardTask){toolCard.close();if(detail.open)detail.close();showTask(b.dataset.cardTask)}});
