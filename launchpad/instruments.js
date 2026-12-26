// Each category is drawn as a separate physical control on the launcher.
function instrument(id){
  const ink='#14202b', soft='#41505d', paper='#fff3da', silver='#b5C4bf', amber='#ffb638', red='#ef5327',mint='#60e0ca',blue='#6cb7e8';
  const rect=(x,y,w,h,f,r=3)=>`<rect x="${x}" y="${y}" height="${h}" width="${w}" rx="${r}" fill="${f}"/>`;
  const circle=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const path=(d,f='none',stroke='none',w=2)=>`<path d="${d}" fill="${f}" stroke="${stroke}" stroke-width="${w}"/>`;
  const group=(x,y,s,deg=0)=>`<g transform="translate(${x} ${y}) rotate(${deg})">${s}</g>`;
  const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const reel=(x,y)=>circle(x,y,17,soft)+circle(x,y-2,16,paper)+circle(x,y-2,12,ink)+times(5,i=>group(x,y-2,circle(0,-7,3,silver),72*i))+circle(x,y-2,2,silver);
  const screen=rect(14,18,75,50,ink,7)+rect(16,14,72,49,silver,6)+rect(20,17,64,41,ink,4);
  const paperStack=rect(26,10,52,62,soft)+rect(26,7,52,61,paper)+times(4,i=>rect(33,30+i*7,38-i*2,3,soft,1));
  const coil=times(4,i=>rect(33+i*12,4,4,10,ink));
  const knobs=times(3,i=>circle(26+i*11,54,3,[red,amber,mint][i]));
  const draw={
    video:rect(17,38,57,33,ink,5)+rect(17,34,57,32,red,5)+path('M76 42l15-7v30l-15-7z',ink)+rect(24,45,25,12,ink)+rect(27,47,15,3,amber)+circle(64,50,5,paper)+reel(29,24)+reel(62,22),
    image:group(15,11,rect(0,0,57,53,ink)+rect(1,-3,55,53,paper)+rect(6,2,45,37,blue),-8)+group(32,11,rect(0,3,56,56,ink)+rect(0,0,56,56,paper)+rect(5,5,46,39,amber)+circle(36,17,8,paper)+path('M5 37l15-19 14 17 6-8 11 10v7H5z',ink)+rect(6,48,14,2,red),9),
    voice:rect(30,68,44,6,ink)+rect(47,50,10,21,ink)+path('M28 29v9a24 22 0 0 0 48 0v-9','none',ink,6)+rect(34,6,36,47,ink,17)+rect(34,3,34,46,silver,16)+times(5,i=>rect(39,11+i*6,24,3,ink))+rect(48,8,6,34,amber)+circle(51,44,2,red),
    music:group(10,16,rect(0,4,84,56,ink,7)+rect(0,0,84,55,soft,6)+rect(4,5,76,27,ink)+times(8,i=>rect(9+i*9,10,4,16,silver,1)+rect(7+i*9,9+[4,11,1,6,0,10,3,5][i],8,5,i<4?amber:mint,1))+times(13,i=>rect(4+i*6,35,5,16,paper,1))+[1,2,4,5,6,8,9,11,12].map(i=>rect(1+i*6,34,5,10,ink,1)).join(''),-6),
    build:screen+path('M14 62h75l9 8q0 4-8 4H12Q5 74 5 70Z',soft)+rect(38,65,27,3,silver)+path('M38 29l-9 8 9 8m27-16 9 8-9 8M56 24L46 50','none',mint,4),
    research:group(14,20,rect(0,0,54,51,paper)+times(5,i=>rect(7,10+i*7,39,3,silver)), -9)+path('M64 44l22 23','none',ink,12)+path('M68 49l17 17','none',red,7)+circle(54,32,24,ink)+circle(54,31,20,silver)+circle(54,31,17,blue)+path('M42 32q1-10 12-12','none',paper,4),
    documents:group(50,9,rect(-25,0,48,60,red),-9)+paperStack+coil+rect(33,18,21,7,red)+rect(57,56,14,6,mint),
    '3d':path('M9 53l42-19 43 19-43 21z',ink)+path('M51 4l29 14-29 15-29-15Z',paper)+path('M22 18l29 15v30L22 48z',red)+path('M80 18L51 33v30l29-15z','#8f3426')+path('M10 40v-19l12-6m69 25v-19l-12-6M51 65v8','none',silver,2),
    automation:path('M20 22h64v34H20z','none',ink,4)+times(4,i=>group(8+(i%2)*56,7+(i>1?36:0),rect(0,3,30,28,ink,7)+rect(0,0,30,27,[red,silver,mint,amber][i],7)+circle(15,13,7,ink)+circle(15,13,3,paper))),
    phone:rect(30,3,46,75,ink,8)+rect(32,5,42,68,silver,7)+rect(34,8,38,62,ink,5)+rect(38,18,27,12,paper,4)+rect(45,34,23,10,mint,4)+path('M63 41l2 6-8-5z',mint)+times(3,i=>circle(43+i*6,24,1.6,soft))+rect(45,64,14,2,silver),
    local:rect(19,6,67,68,ink,7)+rect(19,5,63,65,silver,7)+times(3,i=>group(24,11+i*19,rect(0,0,53,15,ink)+circle(8,7,2,i===0?amber:mint)+rect(16,6,28,3,soft))),
    data:screen+times(5,i=>rect(28+i*10,51-[10,21,15,28,33][i],7,[10,21,15,28,33][i],i===4?amber:mint,1))+rect(47,62,10,8,ink)+rect(34,69,37,4,soft),
    maps:path('M9 27l24-13 36 13 25-13v46L69 73 33 60 9 73z',paper)+path('M33 14l36 13v46L33 60z',silver)+path('M11 61l21-19 38 16 21-27','none',blue,5)+path('M52 53Q19 7 52 5Q85 7 52 53',red)+circle(52,21,8,paper),
    writing:paperStack+group(77,5,rect(0,0,10,60,ink)+rect(0,0,8,60,amber)+rect(0,0,10,9,red)+path('M0 60h10L5 70z',ink),26),
    learn:path('M7 17h90v51L52 73 7 67z',ink)+path('M9 10q30-8 43 6 16-14 43-6v51q-30-7-43 6-15-12-43-6z',paper)+times(5,i=>path('M16 '+(18+8*i)+'q19-3 28 4m14 0q12-6 28-4','none',silver,2))+rect(49,14,6,58,red),
    business:rect(35,6,35,26,ink,6)+rect(40,11,25,14,paper)+rect(11,21,83,51,ink,7)+rect(11,18,83,48,amber,7)+rect(11,34,83,8,ink)+rect(40,31,25,15,soft)+rect(44,33,17,7,paper)
  };
  return `<svg aria-hidden="true" viewBox="0 0 104 80" stroke-linejoin="round" stroke-linecap="round"><g class="model">${draw[id]}</g></svg>`
}
