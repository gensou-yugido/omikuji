'use strict';
const $=id=>document.getElementById(id),cv=$('scene'),g=cv.getContext('2d');g.imageSmoothingEnabled=false;
const month=new Date().getMonth()+1, winter=month===12||month<=2,spring=month>=3&&month<=5,autumn=month>=9&&month<=11; $('season').textContent=winter?'冬':spring?'春':autumn?'秋':'夏';
let seed=973;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
function poly(p,c){g.fillStyle=c;g.beginPath();g.moveTo(p[0][0],p[0][1]);for(const a of p.slice(1))g.lineTo(a[0],a[1]);g.closePath();g.fill()}
function tree(x,y,s){const cols=winter?['#304952','#486560','#79918a','#b7c6b7']:spring?['#56565a','#b47787','#db9ea8','#f2c3bd']:autumn?['#624b4d','#ab694b','#d39355','#e9b76f']:['#314b43','#4f7150','#79915d','#a6b47b'];rect(x-3*s,y-31*s,6*s,43*s,'#53433e');for(let i=0;i<34;i++){let xx=x+Math.floor((rand()-.5)*30*s),yy=y-28*s+Math.floor((rand()-.5)*28*s);let z=(5+Math.floor(rand()*8))*s;rect(xx,yy,z,z*.75,cols[Math.floor(rand()*4)])}}
const bg=document.createElement('canvas');bg.width=384;bg.height=236;const original=g;
function drawBackground(){seed=973;rect(0,0,384,236,winter?'#b5cad0':'#a9c8c1');for(let i=0;i<8;i++){rect(0,i*10,384,10,['#a6bac8','#afc3ce','#b7cbd2','#c0d1d4','#c8d7d8','#d1dcdc','#d9dedb','#dce2dd'][i])}
rect(295,18,32,26,'#fbf1c9');rect(299,14,24,34,'#fbf1c9');poly([[0,85],[47,40],[83,72],[130,26],[174,72],[223,53],[271,88],[330,39],[384,87],[384,128],[0,128]],'#819e9c');poly([[0,103],[54,69],[88,93],[126,55],[185,106],[237,76],[305,105],[350,66],[384,95],[384,136],[0,136]],'#5c8179');
rect(0,111,384,125,winter?'#b6c4bc':autumn?'#907b60':'#829779');for(let i=0;i<85;i++){let x=rand()*384,y=110+rand()*126;rect(x,y,2+rand()*8,1,winter?'#d5dbd2':'#a5ae80')}
for(let x=0;x<384;x+=35)tree(x+7,113,1.1);
poly([[164,126],[227,126],[330,236],[55,236]],winter?'#d5d5c8':'#bcb39b');for(let i=0;i<7;i++){const y=134+i*i*2.2;let spread=31+(y-126)*1.1;rect(195-spread,y,spread*2,1,'#8e9187');rect(195+(i%2?14:-17),y,1,10,'#969a8e')}
 // shrine
rect(96,74,194,64,'#4b3736');rect(104,79,178,48,'#b37453');rect(112,81,162,44,'#8b5c4b');for(let x=118;x<275;x+=25){rect(x,82,20,33,'#e2d0a4');for(let s=0;s<20;s+=6)rect(x+s,82,2,33,'#774f41');rect(x,96,20,2,'#774f41')}
rect(168,80,48,49,'#463438');rect(173,84,18,38,'#6c4e46');rect(194,84,18,38,'#6c4e46');rect(186,101,3,5,'#d8b479');rect(196,101,3,5,'#d8b479');for(const x of [104,157,220,275]){rect(x,69,7,65,'#9c4842');rect(x+1,69,2,65,'#ce7659')}
rect(90,126,206,6,'#4d3d3b');rect(86,132,214,5,'#79635a');rect(82,137,222,5,'#a28d77');rect(78,142,230,4,'#726a5e');
poly([[73,78],[102,61],[136,31],[248,31],[281,61],[311,78],[311,83],[73,83]],'#35484c');poly([[85,73],[111,56],[142,36],[243,36],[273,56],[299,73]],'#5e7778');for(let i=0;i<7;i++){let y=40+i*5;rect(137-i*8,y,110+i*16,2,'#3d555a')}
poly([[78,76],[113,53],[135,34],[249,34],[274,53],[309,76],[294,76],[268,57],[243,40],[142,40],[117,57],[94,76]],winter?'#e1e5dd':'#839e96');rect(133,28,118,5,'#37494c');rect(120,30,144,3,'#37494c');rect(76,80,234,4,'#242f38');rect(166,69,52,4,'#bca16e');for(let i=0;i<7;i++){let x=169+i*7;rect(x,72+Math.abs(i-3),7,2,'#c8aa71');rect(x+2,75+Math.abs(i-3),2,6,'#f2e7ca')}
rect(186,111,14,5,'#c7a16b');rect(181,116,24,12,'#825940');for(let i=0;i<5;i++)rect(183+i*4,115,2,5,'#3f3436');
 // lanterns and foreground trunks
for(const x of [49,335]){rect(x,119,5,40,'#625b56');rect(x-7,156,19,4,'#6f7169');rect(x-7,109,19,13,'#827a6b');rect(x-3,111,11,8,'#e1bd7d');poly([[x-10,109],[x+2,100],[x+14,109]],'#52635d');rect(x-11,109,26,3,'#3f504c')}
tree(12,169,1.6);tree(371,166,1.6);
 // red torii left
rect(30,119,8,77,'#7d3c42');rect(32,119,4,73,'#b75b4d');rect(76,119,8,63,'#7d3c42');rect(78,119,4,60,'#b75b4d');rect(24,131,66,5,'#a64743');rect(21,115,72,6,'#c3624d');rect(18,111,78,5,'#38454a');rect(26,194,15,5,'#4b4546');rect(73,180,15,5,'#4b4546');
 // foreground grass / snow
for(let i=0;i<80;i++){let x=rand()*384,y=174+rand()*62;if(x<75||x>318){rect(x,y,2,2,winter?'#edf0e4':'#c9ab75');rect(x+2,y+2,3,1,winter?'#8ca4a0':'#6c775b')}}
}
drawBackground();bg.getContext('2d').drawImage(cv,0,0);
let phase='idle',start=0,mood='normal';const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function legacySprite(t){let bob=reduce?0:Math.floor(t/550)%2;let x=225,y=135+bob;g.save();g.translate(x,y);g.scale(2,2);
 const P=(x,y,w,h,c)=>rect(x,y,w,h,c),L='#352634',R='#b7384e',RH='#e15b65',RD='#7c2940',W='#f1e6d1',WS='#cfc4b8',H='#44303b',HH='#684454',SK='#f6d0ac';
 // hair and large bow
 poly([[-13,4],[-15,-6],[-12,-17],[-6,-22],[5,-22],[12,-18],[15,-7],[14,9],[9,13],[-12,12]],L);P(-11,-17,23,23,H);P(-9,-20,18,4,HH);
 poly([[-3,-21],[-17,-30],[-19,-18],[-15,-12],[-3,-16]],L);poly([[3,-21],[17,-30],[19,-18],[15,-12],[3,-16]],L);
 poly([[-4,-22],[-16,-27],[-16,-16],[-5,-18]],R);poly([[4,-22],[16,-27],[16,-16],[5,-18]],R);P(-15,-25,2,8,RH);P(13,-25,2,8,RH);P(-5,-21,10,7,RH);P(-3,-20,6,4,R);
 // face
 P(-10,-12,20,16,SK);P(-8,4,16,3,SK);P(-11,-13,3,13,H);P(8,-13,3,13,H);P(-10,-15,20,4,H);P(-7,-12,3,3,H);P(3,-12,3,3,H);P(-11,-4,3,5,HH);P(8,-4,3,5,HH);P(-9,1,3,1,'#eaa08e');P(6,1,3,1,'#eaa08e');
 const blink=!reduce&&t%3400>3260;
 if(blink||mood==='happy'){P(-6,-5,4,1,L);P(3,-5,4,1,L);if(mood==='happy'){P(-6,-6,1,1,L);P(6,-6,1,1,L)}}else{P(-6,-7,4,5,'#533340');P(3,-7,4,5,'#533340');P(-6,-7,1,2,'#fff5df');P(3,-7,1,2,'#fff5df')};P(-1,1,3,1,'#a65457');if(mood==='happy')P(0,2,2,1,'#a65457');
 // clothes
 P(-4,6,8,4,SK);poly([[-7,8],[7,8],[10,23],[-10,23]],L);P(-6,9,12,14,R);P(-5,9,11,3,W);poly([[-4,10],[0,15],[4,10],[2,19],[-2,19]],'#e8bb64');P(-6,20,12,3,RD);
 poly([[-9,21],[9,21],[16,40],[-16,40]],L);poly([[-8,22],[8,22],[14,38],[-14,38]],R);poly([[-6,23],[-2,23],[-6,38],[-10,38]],RH);poly([[5,23],[8,23],[12,38],[8,38]],RD);P(-14,37,28,3,W);for(let i=-14;i<14;i+=4)P(i,36,2,2,W);P(-10,41,7,5,W);P(3,41,7,5,W);P(-12,45,11,3,L);P(2,45,11,3,L);
 // sleeves and arms, move into handover pose
 let a=phase==='shake'?(Math.floor(t/110)%2?2:-2):phase==='give'? -5:0;
 poly([[-8,10],[-14,11+a],[-20,24+a],[-11,29+a],[-7,20]],L);poly([[-9,12],[-13,13+a],[-18,24+a],[-12,26+a],[-8,19]],W);P(-17,23+a,6,2,R);P(-13,14+a,3,6,WS);
 poly([[8,10],[14,10+a],[21,23+a],[12,29+a],[7,20]],L);poly([[9,12],[13,12+a],[19,23+a],[13,26+a],[8,19]],W);P(13,23+a,6,2,R);P(12,14+a,3,6,WS);P(-12,26+a,4,3,SK);P(9,26+a,4,3,SK);
 if(phase==='shake'){P(-7,15+a,15,14,'#583b37');P(-6,16+a,13,12,'#ac7750');P(-5,17+a,11,2,'#e7b47b');P(-4,19+a,9,7,'#c8915b');P(-1,14+a,3,4,'#f6e6be')}
 if(phase==='give'){P(11,13,9,14,'#8c4c48');P(12,14,7,12,'#fff0cd');P(14,16,3,2,R);P(14,20,3,1,'#7b574b');P(14,22,3,1,'#7b574b')}
 g.restore()}
// Original four-pose sprite sheet, with separate transparent cells.
const reimuArt=new Image();
reimuArt.src='reimu-sprites-v6.png';
// Source rectangles include padding around each silhouette; shared scale preserves consistent proportions.
const reimuFrames=[[136,1,403,614],[709,5,412,610],[116,633,416,611],[687,634,453,610]];
function sprite(t){
 if(!reimuArt.complete||!reimuArt.naturalWidth){legacySprite(t);return}
 const pose=phase==='shake'?1:phase==='give'?(mood==='happy'?3:2):0;
 const [sx,sy,sw,sh]=reimuFrames[pose],scale=163/Math.max(...reimuFrames.map(f=>f[3])),dw=Math.round(sw*scale),dh=Math.round(sh*scale);
 const beat=reduce?0:Math.floor(t/115)%2, sway=phase==='shake'?(beat?2:-2):0;
 const bob=reduce?0:phase==='shake'?(beat?2:0):Math.floor(t/600)%2;
 g.imageSmoothingEnabled=false;
 g.drawImage(reimuArt,sx,sy,sw,sh,Math.round(225-dw/2)+sway,231-dh+bob,dw,dh);
}
function frame(t){g.drawImage(bg,0,0);g.fillStyle='#55505255';g.fillRect(191,226,67,5);sprite(t);for(let i=0;i<18;i++){let x=(i*53+(reduce?0:Math.floor(t/(58+i))))%384,y=(i*31+(reduce?0:Math.floor(t/(42+i*2))))%236;rect(x,y,2,2,winter?'#f7f3e4':spring?'#f3c4cd':'#e7cc8e')}if(phase==='give'){for(let i=0;i<5;i++){let x=182+Math.floor(Math.sin(t/330+i)*12),y=154+i*7;rect(x,y,1,5,'#fff4bc');rect(x-2,y+2,5,1,'#fff4bc')}}drawYukkuri(t,phase,mood,reduce);requestAnimationFrame(frame)}requestAnimationFrame(frame);
const fortunes=[
['大吉',16,'あら、大吉！　今日はいいことがありそうね。','思い切って一歩を踏み出すと吉。','叶いやすい','新しい挑戦が吉'],
['中吉',25,'中吉ね。焦らず進めば、きっといい日になるわ。','落ち着いた心が幸運を運びます。','ゆっくり叶う','丁寧な準備を'],
['小吉',20,'小吉。小さな幸せも大切にしなさいよ。','身近なものに喜びを見つけよう。','近くに兆し','小さな積み重ね'],
['吉',21,'吉ね。悪くないわ。いつも通りが一番よ。','普段の営みに福が宿ります。','自然に進む','ペースを守る'],
['末吉',10,'末吉か。まあ、これから良くなるんじゃない？','待つことも大事な一歩です。','時間をかけて','見直しが吉'],
['凶',7,'あらら。今日は無理しないで、お茶でも飲んだら？','焦らず休み、明日に備えましょう。','急がずに','確認を忘れず'],
['大凶',1,'……大凶ね。厄払いはどう？　でも、気にしすぎないこと。','悪い結果は神社に置いて、気楽に。','後日に期待','無理は禁物']
];const colors=['朱色','若草色','藤色','山吹色','空色','白','紺色','桜色'],items=['温かいお茶','小さな鈴','お気に入りの本','手ぬぐい','お守り','筆記用具','和菓子','古い硬貨'];
const key='hakurei-omikuji-v1';let records=[];try{const x=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(x))records=x}catch{};const stampDay=()=>new Date().toLocaleDateString('ja-JP',{timeZone:'Asia/Tokyo'});function count(){ $('count').textContent='本日の参拝 '+records.filter(r=>r.day===stampDay()).length+' 回'}count();
let sound=false,ac;function tone(notes){if(!sound)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();notes.forEach((f,i)=>{let o=ac.createOscillator(),v=ac.createGain(),at=ac.currentTime+i*.095;o.type='square';o.frequency.value=f;v.gain.setValueAtTime(.025,at);v.gain.exponentialRampToValueAtTime(.001,at+.15);o.connect(v);v.connect(ac.destination);o.start(at);o.stop(at+.16)})}catch{}}$('sound').onclick=()=>{sound=!sound;$('sound').textContent='音：'+(sound?'ON':'OFF');$('sound').setAttribute('aria-pressed',sound);tone([440,660])};
function choose(){let n=Math.random()*100;return fortunes.find(f=>(n-=f[1])<0)||fortunes[6]}const pick=a=>a[Math.floor(Math.random()*a.length)];
let busy=false;$('draw').onclick=()=>{if(busy)return;busy=true;$('draw').disabled=true;$('draw').textContent='おみくじを準備中…';$('line').textContent='さて、どんな運勢かしら……';$('stamp').textContent='おみくじを準備中';$('result').textContent='…';$('hint').textContent='かしゃ、かしゃ……';$('details').hidden=true;phase='shake';mood='normal';tone([262,330,262,392]);
setTimeout(()=>{const f=choose(),c=pick(colors),it=pick(items);phase='give';mood=f[0]==='大吉'||f[0]==='中吉'?'happy':'normal';$('line').textContent=f[2];$('stamp').textContent='御神籤';$('result').textContent=f[0];$('hint').textContent=f[3];$('wish').textContent=f[4];$('work').textContent=f[5];$('color').textContent=c;$('item').textContent=it;$('details').hidden=false;$('paper').classList.remove('pop');void $('paper').offsetWidth;$('paper').classList.add('pop');records.unshift({day:stampDay(),fortune:f[0],color:c,item:it});records=records.slice(0,200);try{localStorage.setItem(key,JSON.stringify(records))}catch{}count();tone(f[0]==='大吉'?[523,659,784,1047]:[392,523,659]);$('draw').textContent='もう一度引く';$('draw').disabled=false;busy=false},reduce?100:1150)};
$('history').onclick=()=>{let list=$('records');list.replaceChildren();if(!records.length){let li=document.createElement('li');li.textContent='まだ記録がありません。';list.append(li)}else for(let r of records){let li=document.createElement('li');li.textContent=r.day+'　'+r.fortune+'　'+r.color+'・'+r.item;list.append(li)}$('historyDialog').showModal()};$('close').onclick=()=>$('historyDialog').close();
