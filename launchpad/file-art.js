// Scalable miniatures for the resource cards. Keep gradient IDs local to each instance.
function fileArt(item, slot='grid'){
  const key=item.id, uid='fa-'+slot+'-'+key;
  const hue={'Field work':215,'App ideas':30,'Code':255,'Data & maps':170,'Books & art':349}[item.category];
  const c=(l,s=74,o=0)=>'hsl('+((hue+o)%360)+' '+s+'% '+l+'%)';
  const white='#fff', light=c(90), mid=c(62), dark=c(32), ink='#202943', sun='#ffbb53';
  const gradient=(name,start,end,radial=false)=>radial?
    '<radialGradient id="'+uid+name+'" cx=".32" cy=".22" r=".79"><stop stop-color="'+start+'"/><stop offset="1" stop-color="'+end+'"/></radialGradient>':
    '<linearGradient id="'+uid+name+'" x2=".4" y2="1"><stop stop-color="'+start+'"/><stop offset="1" stop-color="'+end+'"/></linearGradient>';
  const paint=n=>'url(#'+uid+n+')',front=paint('front'),paper=paint('paper'),side=paint('side');
  const path=(d,fill='none',stroke='none',width=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
  const rect=(x,y,w,h,r,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
  const oval=(x,y,w,h,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'"/>';
  const group=(t,s)=>'<g transform="'+t+'">'+s+'</g>';
  const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const stroke=(d,f=ink,w=3)=>path(d,'none',f,w);
  const box=(x,y,w,h,d,top=paper,left=front,right=side)=>group('translate('+x+' '+y+')',
    path('M0 0l-'+w+' -'+w*.48+'v'+d+'l'+w+' '+w*.48+'z',left)+
    path('M0 0l'+h+' -'+h*.48+'v'+d+'l-'+h+' '+h*.48+'z',right)+
    path('M0 0l-'+w+' -'+w*.48+' '+h+' -'+h*.48+' '+w+' '+w*.48+'z',top));
  const plate=(y)=>box(160,y,104,104,8);
  const code=loop(5,i=>rect(0,i*11,[48,67,37,57,22][i],5,2,i%2?light:sun));
  const windows=(x,y,n)=>loop(n,i=>rect(x+i*17,y,12,17,1,ink)+rect(x+i*17+1,y+1,10,7,1,light));
  const sheet=rect(0,0,75,94,6,paper)+rect(10,12,35,8,3,mid)+loop(5,i=>rect(10,31+i*10,i===4?30:53,4,2,c(75)));
  const star=(x,y)=>group('translate('+x+' '+y+')',path('M0 -12 Q0 0 10 0Q0 0 0 12Q0 0 -10 0Q0 0 0 -12',white));
  const screen=rect(3,5,132,97,9,dark)+rect(0,0,132,97,9,ink)+rect(4,5,124,13,4,c(39,42))+loop(3,i=>oval(13+8*i,11,2.3,2.3,[sun,light,mid][i]));
  let scene='';
  switch(key){
    case 'warehouse':
      scene=plate(147)+box(160,136,88,83,7,light)+box(160,86,85,78,46,white,paper,front)+
        group('matrix(1 .48 0 1 75 45)',rect(5,12,39,33,1,ink)+loop(5,i=>rect(7,14+6*i,35,4,0,c(70)))+windows(49,11,2)+rect(50,33,12,12,1,mid))+
        group('matrix(1 -.48 0 1 160 86)',windows(7,8,4)+loop(4,i=>rect(6+i*17,30,12,14,1,dark)))+
        box(160,83,91,84,6,front,side,ink)+group('matrix(1 .48 -1 .48 152 1)',loop(10,i=>rect(6+8*i,5,2,75,0,c(79))))+
        box(146,49,22,20,11,paper,light,side)+oval(145,39,9,4,dark)+box(113,132,18,16,12,'#ffda93',sun,'#cf7427')+box(200,137,21,16,10,white,mid,dark);break;
    case 'bulb':
      scene=group('translate(65 42) rotate(-13)',sheet)+group('translate(182 18) rotate(14)',sheet)+
        path('M139 115C138 94 113 89 113 59a47 47 0 0 1 94 0c0 30-25 35-26 56z',paint('orb'),'#fff5c2',2)+
        stroke('M155 115l-10-53 15 12 15-12-10 53',dark,3)+stroke('M127 53q2-18 19-24','#fff8d6',6)+rect(139,110,42,31,8,ink)+loop(3,i=>rect(137,112+8*i,46,5,3,c(80)))+rect(149,138,22,7,3,dark)+star(97,22)+star(224,94);break;
    case 'phone':
      scene=group('translate(61 37) skewY(10)',screen+group('translate(15 33)',code))+
        group('translate(171 19) skewY(-9)',rect(4,4,75,139,11,dark)+rect(0,0,75,139,11,ink)+rect(4,5,67,128,9,paper)+rect(25,8,26,5,3,ink)+rect(12,22,51,42,7,front)+stroke('M27 43l8 8 15-17',white,5)+loop(3,i=>rect(12,76+i*15,51-i*5,7,3,c(76)))+rect(27,126,21,3,2,ink));break;
    case 'library':case 'museum':
      scene=group('translate(160 0) skewY(-5) translate(-160 0)',rect(75,132,170,10,2,side)+rect(80,122,160,11,1,front)+rect(91,61,137,61,0,dark)+loop(key==='library'?6:4,i=>group('translate('+(89+i*(key==='library'?26:43))+' 61)',rect(-2,0,18,7,2,light)+rect(0,7,14,46,1,paper)+rect(9,7,3,46,1,c(82))+rect(-2,53,18,8,1,light)))+rect(78,52,164,10,2,front)+path('M71 52L160 9l88 43z',paper)+path('M98 45l62-28 61 28z',front)+oval(160,34,8,8,sun));
      if(key==='museum')scene+=group('translate(194 74) rotate(10)',rect(0,0,60,72,3,sun)+rect(5,5,50,62,1,ink)+oval(30,28,12,16,light)+oval(30,55,19,11,mid));break;
    case 'bolt':
      scene=group('rotate(35 160 83)',rect(142,47,36,91,7,side)+loop(11,i=>group('translate(0 '+(i*7)+')',path('M140 58l40-4v5l-40 4z',paper)))+path('M120 30h80v24l-19 12h-42l-19-12z',front)+path('M181 42l19-12v24l-19 12z',side)+path('M120 30l19-13h42l19 13-19 12h-42z',paper)+oval(160,30,15,6,ink))+
        path('M177 114l18-15h38l16 15v19l-18 14h-36l-18-14z',front)+path('M231 128l18-14v19l-18 14z',side)+path('M177 114l18-15h38l16 15-18 14h-36z',paper)+oval(213,114,20,9,dark)+oval(213,116,16,6,mid);break;
    case 'plate':case 'cube':
      scene=plate(141)+box(160,111,77,77,12,front,mid,side)+loop(4,i=>oval([160,106,160,214][i],[49,74,100,74][i],9,4,ink));
      if(key==='plate')scene+=oval(160,74,29,14,dark)+oval(160,79,23,8,light)+stroke('M61 71V21m0 13 46-22m-52 18 12 7m34-29 12 8',dark,2);
      else scene+=box(160,73,48,48,25)+box(160,46,29,29,13,front,side,ink);break;
    case 'map':case 'globe':
      scene=plate(146)+plate(128)+box(160,107,104,104,7,'#75dac6',front,side)+group('matrix(1 .48 -1 .48 160 7)',path('M0 0h104v48L70 30 39 42 0 25z','#dcf4b0')+path('M0 35l37 17 33-9 34 19v42H0z','#f0e8bd')+stroke('M32 0v104M0 75h104M77 0v104',white,3)+stroke('M3 91L53 63 89 85',dark,3));
      if(key==='map')scene+=oval(160,64,15,5,'#22405c55')+path('M160 65Q116 12 160 9Q204 12 160 65', '#fa6944')+oval(160,30,9,9,white);
      else scene+=oval(160,54,46,46,paint('orb'))+oval(160,54,22,46,'none').replace('fill="none"','stroke="white" stroke-width="2" fill="none"')+stroke('M115 54h90M122 31q38 10 76 0M122 77q38-10 76 0',white,2);break;
    case 'chart':case 'bars':
      scene=plate(146)+loop(4,i=>box(114+i*29,105+i*11-[33,66,51,95][i],22,28,[33,66,51,95][i],i===3?'#ffedb6':paper,i===3?sun:front,i===3?'#e78a26':side));
      if(key==='chart')scene+=stroke('M76 68L135 26l32 14 61-30m-18 0h18v17',dark,4);break;
    case 'steps':case 'books':case 'notebook':
      scene=loop(3,i=>group('translate('+(77+i*11)+' '+(80-i*31)+') rotate('+(i===1?5:-7)+' 70 30)',rect(0,4,144,55,8,dark)+rect(6,5,133,49,7,paper)+rect(0,-5,144,48,6,i===1?sun:front)+rect(11,-5,4,48,1,light)+rect(28,7,72,5,2,white)+rect(28,18,40,4,1,light)));
      if(key==='notebook')scene+=stroke('M188 103l50-60',sun,10)+stroke('M181 112l6-8',ink,6);
      if(key==='steps')scene+=oval(219,100,27,27,ink)+stroke('M207 100l9 9 16-19',white,5);break;
    case 'photo':case 'terminal':
      scene=group('translate(79 30) rotate(-6 66 49) scale(1.15)',screen+(key==='photo'?rect(8,21,116,67,5,front)+oval(96,38,10,10,sun)+path('M8 86l34-40 28 28 18-17 36 29z',light)+stroke('M69 22v65',white,2):stroke('M19 38l17 14-17 14M47 66h24',sun,6)))+group('translate(4 5)',box(192,143,45,78,5)+loop(4,i=>stroke('M'+(158+i*8)+' '+(122+i*4)+'l59-28',mid,2)));break;
    case 'flow':
      scene=stroke('M91 50h67v66h74M158 90h70V48',dark,5)+loop(4,i=>group('translate('+[61,131,201,201][i]+' '+[21,86,21,86][i]+')',rect(0,5,54,54,12,dark)+rect(0,0,54,54,12,i===1?front:paper)+oval(27,27,12,12,i===1?sun:mid)));break;
    case 'planet':case 'sphere':
      scene=oval(160,78,64,64,paint('orb'))+star(74,37)+star(238,112)+star(220,19);
      if(key==='planet')scene+=group('rotate(-22 160 78)',path('M100 67C-10 101 330 101 220 67C390 117 -70 117 100 67',sun)+stroke('M103 58q49 16 113 0M124 35h56','#fff5',6));
      else scene+=box(128,139,54,45,47,white,light,side)+group('translate(179 99)',oval(28,36,29,13,dark)+rect(-1,1,58,36,0,side)+oval(28,1,29,13,light));break;
    case 'server':case 'database':
      scene=loop(3,i=>key==='server'?box(160,129-i*37,91,67,22,paper,front,side)+oval(85,104-i*37,4,4,sun)+stroke('M101 '+(112-i*37)+'l35 17',light,4):group('translate(0 '+(98-i*34)+')',oval(160,28,65,22,dark)+rect(95,0,130,28,0,side)+oval(160,0,65,22,paper)+oval(112,24,4,4,sun)+rect(126,25,28,5,2,light)));break;
  }
  return '<svg aria-hidden="true" viewBox="0 -6 320 182" fill="none" stroke-linejoin="round" stroke-linecap="round"><defs>'+gradient('front',c(74),c(48))+gradient('paper',white,c(86))+gradient('side',c(50),c(25))+gradient('orb',c(95),c(46),true)+'</defs><ellipse cx="160" cy="146" rx="90" ry="11" fill="'+dark+'" opacity=".16"/><g class="fa-object">'+scene+'</g></svg>';
}
