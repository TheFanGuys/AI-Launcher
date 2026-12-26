// Hand-built panorama. Deterministic geometry keeps the ridges fixed between visits.
function drawHorizon(){
 let seed=10951;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const n=x=>+x.toFixed(1);
 function ridge(anchors,roughness,fill,layer,trees=false){
   const pts=[];
   function edge(x,y,X,Y,r){
     if(X-x<4){pts.push([n(x),n(y)]);return}
     const a=(x+X)/2,b=(y+Y)/2+(random()-.5)*r;
     edge(x,y,a,b,r*.6);edge(a,b,X,Y,r*.6);
   }
   for(let i=0;i<anchors.length-1;i++)edge(...anchors[i],...anchors[i+1],roughness);
   return `<g class="ridge depth-${layer}" fill="${fill}"><path d="M-40 460L${pts.join(' ')}L1050 460Z"/>${trees?pts.map(([x,y])=>{
     const h=n(3+random()*random()*(layer===4?36:14));
     return `<path transform="translate(${x} ${y+3}) scale(${n(h/20)})" d="M0-23L-3-13H-1L-5-7H-3L-7 2H7L3-7H5L1-13H3Z"/>`
   }).join(''):''}</g>`;
 }
 const stars=many(183,i=>{
   const x=n(random()*1000), y=n(random()*246);
   return i%29?`<circle cx="${x}" cy="${y}" r="${n(.3+random()*1.1)}" opacity="${n(.28+random()*.64)}"/>`:`<path d="M${x} ${y}h9m-4.5-4.5v9" stroke="#fff7e0"/>`
 });
 const clouds=many(25,i=>{
   const x=n(100+random()*900),y=n(147+random()*114),w=n(22+random()*149);
   return `<path d="M${x} ${y}l${w} -3 -${n(w*.49)} 3 12 1Z" opacity="${n(.12+random()*.4)}"/>`
 });
 return `<svg viewBox="0 0 1000 420" class="sky-view" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
 <defs>
   <linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#09182b"/><stop offset=".28" stop-color="#1f4960"/><stop offset=".52" stop-color="#cd7362"/><stop offset=".7" stop-color="#ffb156"/><stop offset="1" stop-color="#77382a"/></linearGradient>
   <linearGradient id="sunLight" x2="0" y2="1"><stop stop-color="#fff6b9"/><stop offset=".52" stop-color="#ffcc74"/><stop offset="1" stop-color="#ff7641"/></linearGradient>
   <radialGradient id="after"><stop stop-color="#ffe29c"/><stop offset=".5" stop-color="#ff9a4e" stop-opacity=".72"/><stop offset="1" stop-color="#f97548" stop-opacity="0"/></radialGradient>
   <linearGradient id="burn" x2="0" y2="1"><stop stop-color="#fffef0"/><stop offset=".3" stop-color="#fff5bf"/><stop offset="1" stop-color="#ff7327" stop-opacity=".25"/></linearGradient>
   <pattern id="lines" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 3h6" stroke="#fd6e49" stroke-width="1"/></pattern>
   <clipPath id="sunCut"><circle cx="637" cy="195" r="117"/></clipPath>
 </defs>
 <rect width="1000" height="420" fill="url(#dusk)"/>
 <ellipse cx="631" cy="205" rx="372" ry="239" fill="url(#after)"/>
 <g fill="#fff9d8">${stars}</g>
 <g fill="none" stroke="#ffe6b7" opacity=".4">
 <circle cx="637" cy="195" r="133" stroke-dasharray="1 5" stroke-width="2"/>
 <circle cx="637" cy="195" r="151" stroke-width=".7"/>
 <path d="M306 338Q452 24 958 39M391 5Q822 38 1006 265" stroke-dasharray="7 6"/>
 <path d="M637 31v24m-162 140h27m268 0h30"/>
 </g>
 <circle cx="637" cy="195" r="117" fill="url(#sunLight)"/>
 <path d="M511 184h251v158H511z" fill="url(#lines)" opacity=".44" clip-path="url(#sunCut)"/>
 <g fill="#ffe198">${clouds}</g>
 ${ridge([[-40,227],[110,171],[229,239],[339,188],[437,233],[525,205],[601,259],[687,224],[731,240],[836,155],[945,231],[1050,167]],27,'#ac5143',1)}
 ${ridge([[-40,245],[242,206],[293,262],[409,228],[508,253],[557,238],[670,287],[731,257],[784,246],[870,192],[929,202],[1050,147]],32,'#66364a',2)}
 <g class="flight">
 <path d="M672 124Q545 184 486 366L386 363Q542 164 672 124" fill="url(#burn)"/>
 <path d="M671 124Q504 208 444 366M667 128Q550 195 516 325" fill="none" stroke="#fff6cf" stroke-width="2.5"/>
 <g transform="translate(707 103) rotate(59)">
 <path fill="#ff5e20" d="M-11 7Q-33 25-29 55L-8 39H8L29 55Q33 25 11 7Z"/>
 <path d="M-9 40h18l3 10h-24z" fill="#172232"/>
 <path d="M-11 41Q-25-15 0-57Q25-15 11 41Z" fill="#fff6d8"/>
 <path d="M0-57Q25-15 11 41H1Q15-14 0-57" fill="#a7acb6"/>
 <path d="M-11-29Q-7-45 0-57Q7-45 11-29Z" fill="#ed481b"/>
 <path d="M-13 30h26l-1 6h-24Z" fill="#e04a18"/>
 <circle cy="-6" r="10" fill="#df5d27"/><circle cy="-6" r="7.2" fill="#102134"/><path d="M-4-7q1-4 6-4" stroke="#fff" fill="none" stroke-width="1.5"/>
 <path d="M-8 51L0 88 8 51" fill="#fff6c2"/>
 </g></g>
 ${ridge([[-40,184],[124,247],[278,216],[393,280],[502,288],[546,310],[646,323],[706,299],[798,244],[875,260],[1050,188]],24,'#253047',3,true)}
 ${ridge([[-40,209],[97,300],[244,259],[331,292],[407,301],[518,347],[621,380],[748,338],[837,311],[958,266],[1050,296]],17,'#101e2b',4,true)}
 <g transform="translate(842 319)" fill="#0b1826" stroke="#0b1826">
 <path d="M-24 7L-6-35H4L22 7H12L0-14-13 7Z"/><path d="M-28-40L-8-68L12-32M-8-68L-3-36" stroke-width="2.8" fill="none"/>
 <g transform="translate(-4 -40) rotate(27)"><path d="M-43 0Q0 54 43 0Z"/><path d="M-41 0L0-36 41 0M0-36V0" fill="none" stroke-width="2"/><circle cy="-36" r="4"/></g>
 <path d="M46 3V-102M42-64h8M38-55h16M33-6l13-69L59-7" fill="none" stroke-width="2.8"/><circle cx="46" cy="-103" r="3" fill="#ff6934" stroke="none"/>
 </g>
 </svg>`;
}
