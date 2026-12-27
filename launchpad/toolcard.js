// Floating card for one tool: what it is, when to pick it, a starter to paste, and how it compares.
const toolCard=document.createElement('dialog');toolCard.id='toolcard';toolCard.setAttribute('aria-labelledby','tc-name');document.body.append(toolCard);
let cardTrail=[],cardKey='',cardFrom=null,toolNotes=read('launchpad-notes',{});
if(!toolNotes||typeof toolNotes!=='object'||Array.isArray(toolNotes))toolNotes={};
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const LEVELS=['','Easy to start','Takes some learning','Technical setup'];
const runsOn=(k,m)=>(/local setup|web \/ setup/i.test(m)?'Your own computer. Expect some setup.':/app \/ setup|phone app/i.test(m)?'Your phone, as an app.':/download|desktop/i.test(m)?'Your computer, as a program you install.':'Your web browser.')+(PHONE_TOOLS.includes(k)&&!/phone app|app \/ setup/i.test(m)?' There is a phone app too.':'');
function similarTools(k){const n={};taskLookup[k].forEach(x=>x.tools.forEach(o=>{if(o!==k)n[o]=(n[o]||0)+1}));return Object.keys(n).sort((a,b)=>n[b]-n[a]).slice(0,4)}
const sentence=s=>s[0].toUpperCase()+s.slice(1)+'.';
function cardPills(k){const r=publicRatings[k];return priceBadge(k)+'<span class="tc-pill lv'+CARD_DETAILS[k][0]+'"><i></i>'+LEVELS[CARD_DETAILS[k][0]]+'</span>'+(PHONE_TOOLS.includes(k)?'<span class="tc-pill">Phone app</span>':'')+(DEVICE_TOOLS.includes(k)?'<span class="tc-pill">Works offline</span>':'')+(r?'<span class="tc-pill">★ '+r[0].toFixed(1)+' on G2</span>':'')}
function drawCard(k){const t=tools[k],g=guides[k],d=CARD_DETAILS[k],p=priceFor(k),jobs=taskLookup[k],on=favorites.includes(k),same=similarTools(k),get=/download|setup|phone app/i.test(t.mode),prev=cardTrail[cardTrail.length-1];
toolCard.innerHTML='<div class="tc-glow" aria-hidden="true">'+(window.LOGOS?.[k]&&!PLAIN_LOGOS.includes(k)?'<img src="'+escape(LOGOS[k])+'" alt="" referrerpolicy="no-referrer">':'')+'</div>'
+'<div class="tc-bar">'+(prev?'<button class="tc-back" data-card-back>‹ '+escape(tools[prev].name)+'</button>':'<span></span>')+'<button class="tc-close" aria-label="Close">×</button></div>'
+'<div class="tc-body"><div class="tc-head">'+appIcon(k)+'<div><h2 id="tc-name">'+escape(t.name)+'</h2><p class="tc-desc">'+escape(t.description)+'</p></div></div><div class="tc-pills">'+cardPills(k)+'</div>'
+'<div class="tc-fit"><p class="yes"><strong>Pick it when</strong>'+escape(sentence(d[1]))+'</p><p class="no"><strong>Skip it when</strong>'+escape(sentence(d[2]))+'</p></div>'
+(d[3]?'<section class="tc-start"><div><h3>Paste this to start</h3><button data-copy>Copy</button></div><blockquote>'+escape(d[3])+'</blockquote></section>':'<section class="tc-start"><h3>Try this first</h3><p>'+escape(g.try)+'</p></section>')
+(g.screenshot?'<figure class="tc-shot"><img src="'+escape(g.screenshot)+'" alt="'+escape(t.name)+' website" loading="lazy"><figcaption>Their website</figcaption></figure>':'')
+'<dl><div><dt>You give it</dt><dd>'+escape(g.input)+'</dd></div><div><dt>You get</dt><dd>'+escape(g.output)+'</dd></div><div><dt>Runs on</dt><dd>'+escape(runsOn(k,t.mode))+'</dd></div><div><dt>Cost</dt><dd>'+escape(p.note)+' <a href="'+escape(p.source)+'" target="_blank" rel="noopener noreferrer">Check price</a></dd></div><div><dt>Watch for</dt><dd>'+escape(g.caution)+'</dd></div></dl>'
+(same.length?'<h3>How it compares</h3><div class="tc-compare">'+same.map(o=>'<button data-card-next="'+o+'">'+appIcon(o)+'<span><strong>'+escape(tools[o].name)+'</strong><small>Better when '+escape(CARD_DETAILS[o][1])+'.</small></span><b aria-hidden="true">›</b></button>').join('')+'</div>':'')
+'<h3>Good for</h3><div class="tc-chips">'+jobs.slice(0,6).map(x=>'<button data-card-task="'+x.id+'">'+escape(x.title)+'</button>').join('')+'</div>'
+'<h3><label for="tc-note">Your notes</label></h3><textarea id="tc-note" rows="2" maxlength="600" placeholder="What worked, what it cost, which login you used. Never put passwords here.">'+escape(toolNotes[k]||'')+'</textarea><small class="tc-saved">Saved on this device only.</small>'
+'<button class="tc-more" data-card-guide="'+k+'">Full guide and examples</button></div>'
+'<div class="tc-foot"><button class="tc-fav '+(on?'on':'')+'" data-fav="'+k+'" aria-pressed="'+on+'">Favorite</button><a class="guide-primary" href="'+escape(t.url)+'" target="_blank" rel="noopener noreferrer">'+(get?'Get ':'Open ')+escape(t.name)+' ↗</a></div>';cardKey=k;
toolCard.querySelector('.guide-primary').focus({preventScroll:true})}
// The card grows out of whatever was tapped and shrinks back into it.
function fromTapped(){if(!cardFrom?.isConnected)return null;const a=cardFrom.getBoundingClientRect(),b=toolCard.getBoundingClientRect();if(!a.width||a.bottom<0||a.top>innerHeight)return null;return 'translate('+(a.left+a.width/2-b.left-b.width/2)+'px,'+(a.top+a.height/2-b.top-b.height/2)+'px) scale('+Math.max(.12,a.width/b.width)+','+Math.max(.08,a.height/b.height)+')'}
function showToolCard(k,from){if(!tools[k]||!guides[k])return;const fresh=!toolCard.open;if(fresh){cardTrail=[];cardFrom=from||null}drawCard(k);
if(fresh){toolCard.showModal();toolCard.querySelector('.guide-primary').focus({preventScroll:true});const f=fromTapped();if(!calm())toolCard.animate([{transform:f||'translateY(18px) scale(.95)',opacity:f?.3:0},{opacity:1,offset:.45},{transform:'none',opacity:1}],{duration:f?380:240,easing:'cubic-bezier(.2,.9,.25,1)'})}
else if(!calm())toolCard.querySelector('.tc-body').animate([{transform:'translateX(26px)',opacity:0},{transform:'none',opacity:1}],{duration:240,easing:'cubic-bezier(.2,.9,.25,1)'})}
function closeToolCard(){if(!toolCard.open||toolCard.dataset.closing)return;const f=fromTapped();if(calm()){toolCard.close();return}toolCard.dataset.closing='1';const a=toolCard.animate([{transform:'none',opacity:1},{transform:f||'translateY(14px) scale(.96)',opacity:0}],{duration:f?220:150,easing:'cubic-bezier(.5,0,.8,.4)',fill:'forwards'});a.onfinish=()=>{toolCard.close();a.cancel();delete toolCard.dataset.closing}}
toolCard.addEventListener('cancel',e=>{e.preventDefault();closeToolCard()});
toolCard.addEventListener('input',e=>{if(e.target.id!=='tc-note')return;const v=e.target.value;if(v.trim())toolNotes[cardKey]=v;else delete toolNotes[cardKey];write('launchpad-notes',toolNotes)});
async function copyStarter(b){const text=CARD_DETAILS[cardKey][3];let ok=true;try{await navigator.clipboard.writeText(text)}catch{const r=document.createRange();r.selectNodeContents(toolCard.querySelector('.tc-start blockquote'));const s=getSelection();s.removeAllRanges();s.addRange(r);ok=document.execCommand('copy')}b.textContent=ok?'Copied ✓':'Press and hold to copy';b.classList.toggle('done',ok);setTimeout(()=>{b.textContent='Copy';b.classList.remove('done')},2200)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tool-card],[data-card-next],[data-card-back],[data-copy],[data-card-guide],[data-card-task],.tc-close:not([data-fp-close])');
if(e.target===toolCard||b?.classList.contains('tc-close'))closeToolCard();
else if(!b)return;
else if(b.dataset.toolCard)showToolCard(b.dataset.toolCard,b);
else if(b.dataset.cardNext){cardTrail.push(cardKey);showToolCard(b.dataset.cardNext)}
else if(b.hasAttribute('data-card-back'))showToolCard(cardTrail.pop());
else if(b.hasAttribute('data-copy'))copyStarter(b);
else if(b.dataset.cardGuide){toolCard.close();showToolGuide(b.dataset.cardGuide)}
else if(b.dataset.cardTask){toolCard.close();if(detail.open)detail.close();showTask(b.dataset.cardTask)}});
