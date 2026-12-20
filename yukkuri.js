// Two transparent canvas layers. Each has its own artwork and transform settings.
const mascotArt = new Image();
mascotArt.src = 'yukkuri-sprites.png';
const mascotFrames = [
  [11, 62, 603, 512],
  [639, 62, 602, 512],
  [0, 645, 627, 593],
  [627, 645, 627, 593]
];
const mascots = [
 {id:'yukkuri-reimu',center:139,bottom:230,height:49,frames:[0,1],delay:0},
 {id:'yukkuri-marisa',center:308,bottom:230,height:56,frames:[2,3],delay:140},
].map(m=>({...m,context:document.getElementById(m.id).getContext('2d')}));
let mascotPhase='',mascotChange=0;
function drawYukkuri(t,phase,mood,reduced){
 if(!mascotArt.complete||!mascotArt.naturalWidth||mascotFrames.length!==4)return;
 if(phase!==mascotPhase){mascotPhase=phase;mascotChange=t;}
 const elapsed=t-mascotChange;
 for(const m of mascots){
   const c=m.context; c.clearRect(0,0,384,236);c.imageSmoothingEnabled=false;
   const reacted=phase==='give'&&(reduced||elapsed>=m.delay);
   const [sx,sy,sw,sh]=mascotFrames[m.frames[reacted?1:0]];
   const dw=Math.round(sw*m.height/sh),dh=m.height;
   const e=elapsed-m.delay;
   const bounce=!reduced&&reacted&&e>=0&&e<460?Math.round(Math.sin(Math.PI*e/460)*7):0;
   const bob=!reduced&&phase==='idle'?(Math.floor((t+m.delay)/700)%2):0;
   const left=Math.round(m.center-dw/2),top=m.bottom-dh-bounce-bob;
   c.fillStyle='#55505244';c.fillRect(Math.round(m.center-dw*.35),m.bottom-3,Math.round(dw*.7),3);
   c.drawImage(mascotArt,sx,sy,sw,sh,left,top,dw,dh);
 }
}
