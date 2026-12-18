const $=s=>document.querySelector(s), log=$('#log'),reply=$('#reply'),movie=$('video'),audio=$('audio'),music=$('#music'),wait=n=>new Promise(r=>setTimeout(r,n));
const ids=[66,15,27,20,13,68,67,26,44,12,25,28,29,55,23,56,4,22,3,14,38,2,54,7,6,36,31,32,37,33];
const photos=ids.map(i=>{const a=new Image();a.src='roll/'+i+'.jpg';return a});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
audio.volume=.29;
music.onclick=async()=>{if(audio.paused){try{await audio.play()}catch{}}else audio.pause();music.setAttribute('aria-pressed',!audio.paused);music.setAttribute('aria-label',audio.paused?'開啟背景音樂':'關閉背景音樂')};
function msg(text,mine=false,pic=false){
 const row=document.createElement('div');row.className='row'+(mine?' mine':'');
 if(!mine){const avatar=document.createElement('img');avatar.src=$('header .avatar').src;avatar.alt='';avatar.className='avatar';row.append(avatar)}
 const item=document.createElement(pic?'img':'div');
 if(pic){item.src='roll/'+text+'.jpg';item.alt='我們的合照';item.className='snap';
 if(text==='gaze'||text==='wish'){
   item.alt=text==='gaze'?'戴著口罩對望的我們':'十鼓的約定，2022 年 4 月 16 日的許願木牌';
   item.classList.add('answer-photo');item.width=text==='gaze'?1050:1200;item.height=text==='gaze'?1387:1600;
   item.tabIndex=0;item.setAttribute('role','button');item.setAttribute('aria-haspopup','dialog');
   item.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();item.click()}};
 }
 }
 else{item.className='bubble';if(text===null){item.classList.add('dots');item.setAttribute('aria-hidden','true');item.innerHTML='<b></b><b></b><b></b>'}else item.textContent=text}
 row.append(item);
 if(mine){const avatar=new Image();avatar.src='roll/her.jpg';avatar.alt='';avatar.className='avatar';row.append(avatar)}
 log.append(row);bottom();return row
}
function bottom(){log.scrollTop=log.scrollHeight}
new ResizeObserver(bottom).observe(log);
async function say(t,delay=650){const r=msg(null);await wait(delay);r.remove();return msg(t)}
const qs=['我們第一次約會是在哪裡！','距離我們在十鼓的約定，\n還有多久才完成？','我們的情侶衣，妳想到哪三件？'];
async function ask(i){
 await say(qs[i],i===0?1150:900);
 await wait(390);
 if(i===2)return blanks();
 const choices=i?['4 年','5 年','6 年']:['漁光島','麥當勞','電影院'];
 function options(){
 reply.innerHTML='<label>第 '+(i+1)+' 題 ／ 共 4 題　·　點一下回覆</label><div class="options"></div>';
 choices.forEach((v,j)=>{const b=document.createElement('button');b.textContent=v;$('.options').append(b);b.onclick=async()=>{
 reply.replaceChildren();msg(v,true);
 if(j!==i){await say(i?'再算算看，離那天還有多久？':'再想一下，那天有海風喔。');return options()}
 if(!i){await say('對！就是漁光島。');await wait(720);msg('gaze',false,true);await wait(920)}
 else{await say('嗯，還有五年。到時候要一起去喔。');await wait(720);msg('wish',false,true);await wait(950);await secret()}
 await ask(i+1)
 }});bottom()
 }options()
}
function blanks(){
 reply.innerHTML='<label>第 3 題 ／ 共 4 題　·　三格都填好就可以送出囉</label><form autocomplete="off"><input aria-label="第一件" placeholder="第一件" maxlength="36" required><input aria-label="第二件" placeholder="第二件" maxlength="36" required><input aria-label="第三件" placeholder="第三件" maxlength="36" required><button disabled>送出</button></form>';
 const f=$('#reply form'),values=()=>[...f.querySelectorAll('input')].map(x=>x.value.trim());f.oninput=()=>f.querySelector('button').disabled=!values().every(Boolean);
 f.onsubmit=async e=>{e.preventDefault();if(!values().every(Boolean))return;
 msg(values().join('、'),true);reply.replaceChildren();movie.preload='auto';movie.load();
 if(audio.paused&&music.getAttribute('aria-pressed')==='false'&&!music.dataset.off)audio.play().catch(()=>{});
 await wait(800);while(document.querySelector('dialog[open]'))await wait(150);surprise()};bottom()
}
music.addEventListener('click',()=>music.dataset.off='1');
async function surprise(){
 $('main').hidden=true;$('#stage').hidden=false;
 for(let k=0;k<ids.length;k+=reduce?5:1){
 if(!photos[k].naturalWidth)await Promise.race([photos[k].decode().catch(()=>{}),wait(400)]);
 if(!photos[k].naturalWidth)continue;
 $('#slide').src=photos[k].src;$('#slide').style.transform='rotate('+(reduce?0:[-2,1.5,0,2,-1][k%5])+'deg)';
 $('#year').textContent=k<2?'高中時光':k<4?'2022':k<5?'2023':k<16?'2024':k<20?'2025':'2026';
 await wait(reduce?1050: k===29?900:260)
 }
 $('#montage').hidden=true;$('#letter').hidden=false;
 for(const [line,ms] of [['我知道妳一定很順利就到這裡，',2000],['因為妳總是記得好多東西。',2250],['謝謝妳把好多重要的照片都放在心裡。',3050],['但我好怕我忘記，',1950],['所以妳看⋯⋯',1950]]){
 let p=document.createElement('p');p.textContent=line;$('#letter').append(p);await wait(ms)
 }
 for(let i=10;i>=0;i--){audio.volume=.029*i;await wait(65)}audio.pause();
 const letter=$('#letter');
 letter.innerHTML=`<div style="animation:enter .5s both;width:min(90vw,420px)">
 <small style="color:var(--rust)">最後一題</small>
 <p id="lastQ">我們最常講的三個字</p>
 <form autocomplete="off" style="margin:26px 0 0">
 <input aria-labelledby="lastQ" placeholder="寫在這裡" style="width:58%;padding:10px;border-radius:24px" enterkeyhint="send" required>
 <button type="submit">送出</button></form>
 <div role="status" style="min-height:42px;padding-top:16px;color:var(--rust)"></div></div>`;
 const input=letter.querySelector('input');
 letter.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  if(input.value.trim()!=='我愛你'){
   letter.querySelector('[role=status]').textContent='再想想看，我們常常說的那三個字。';
   input.focus();input.select();return
  }
   unlockSound();input.blur();letter.hidden=true;$('#cinema').hidden=false;play()
 }
}
async function play(){ $('#start').hidden=true;$('#end').hidden=true;try{await movie.play()}catch{$('#start').hidden=false}}
$('#start').onclick=play;movie.onplaying=()=>$('#start').hidden=true;
movie.onended=()=>$('#end').hidden=false;
$('#again').onclick=()=>{movie.currentTime=0;play()};$('#reset').onclick=()=>location.reload();
const welcomeRow=msg(13,false,true);
welcomeRow.hidden=true;
const firstPhoto=welcomeRow.querySelector('.snap');
firstPhoto.classList.add('welcome');
const narrow=matchMedia('(max-width:800px)');
function cover(){firstPhoto.src=narrow.matches?'roll/together.jpg':'roll/13.jpg';firstPhoto.alt=narrow.matches?'我們的手繪合照':'我們一起比愛心'}
cover();narrow.addEventListener?.('change',cover);
async function opening(){
 await say('老婆早安!今天也要一起加油哦',850);
 await wait(950);
 log.append(welcomeRow);welcomeRow.hidden=false;bottom();
 document.dispatchEvent(new Event('welcome-photo'));
 await wait(1380);
 await say('老婆我問妳哦',780);
 await wait(700);
 await ask(0);
}
opening();
const callBox=$('#call'),thanks=$('#thanks'),viewer=$('#viewer');let timer,idx=0;
$('#hang').innerHTML=$('#phone').innerHTML;
$('#phone').onclick=()=>{
 clearTimeout(timer);thanks.hidden=true;callBox.showModal();
 timer=setTimeout(()=>{thanks.hidden=false},1000)
};
$('#hang').onclick=()=>callBox.close();
callBox.onclose=()=>{clearTimeout(timer);thanks.hidden=true};
function photo(n){idx=(n+ids.length)%ids.length;$('#viewer img').src=photos[idx].src}
$('#album').onclick=()=>{photo(0);viewer.showModal()};
$('#close').onclick=()=>viewer.close();$('#next').onclick=()=>photo(idx+1);$('#prev').onclick=()=>photo(idx-1);
function sendLocal(t){if(!t)return;msg(t,true);const r=document.createElement('div');r.className='receipt';r.textContent='已讀';log.append(r);bottom()}
const css=document.createElement('style');
css.textContent=`
header .avatar,header small,#apple{cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
header .avatar{touch-action:none}
header small{padding:4px 0;min-width:90px}
header .avatar.hold{animation:ring 2s linear forwards}
@keyframes ring{to{box-shadow:0 0 0 6px #dc906880;transform:scale(.92)}}
.memory{padding:30px 24px 20px;color:#523626;max-height:87dvh;overflow:auto;background:#fff7e6;border-radius:9px;font-family:var(--serif)}
.memory[open]{animation:enter .36s both}
.memory button{border-bottom:1px solid #b87e60;color:#90452a;padding:9px 14px;margin-top:14px}
#note{background:linear-gradient(115deg,#f7e1ab66,#fff6d330 40%,#cd9e5333),#faedc8;box-shadow:inset 0 0 40px #aa712427,0 18px 52px #25131560}
#note article{background:repeating-linear-gradient(transparent 0 35px,#ad885e38 35px 36px);text-align:left;font:19px/36px 'Kaiti TC','BiauKai','DFKai-SB','KaiTi','STKaiti',var(--serif);letter-spacing:.03em}
#note article p{margin:0}#note em{display:block;text-align:right;font:italic 17px Georgia;color:#9b4935;margin-top:12px}
#clock h2{font-size:21px;margin:12px auto}#clock time{font:italic 15px Georgia;color:#995130}
#clock p{font-size:16px;line-height:1.95}
#elapsed{display:flex;align-items:baseline;justify-content:center;gap:5px;font-size:13px;margin:26px 0;white-space:nowrap}
#elapsed b{font:clamp(19px,5.6vw,28px) Georgia;color:#a44831;font-variant-numeric:tabular-nums}
.recalled{color:#76695e;font-size:14px;padding:9px 12px;font-style:italic;border:1px solid #cdbcac;border-radius:19px;margin:6px 0 6px 40px}
.fruit{position:fixed;pointer-events:none;font-size:29px;z-index:9;animation:rise 1.25s ease-out forwards}
@keyframes rise{0%{transform:scale(.7)}35%{opacity:1}100%{opacity:0;transform:translate(var(--drift),-240px) rotate(22deg) scale(1.3)}}
#night{position:fixed;inset:0;background:#000;color:#fff3de;z-index:10;display:grid;place-items:center;padding:22px;overflow:auto}
#night section{width:min(405px,100%);font-family:var(--serif)}
#night h2{font:16px sans-serif;letter-spacing:1px;color:#f1dcbf;margin:0 0 26px}
#night p{width:fit-content;line-height:1.8;white-space:pre-line;background:#292522;border-radius:18px 18px 18px 4px;padding:11px 17px;margin:9px 0;font-size:clamp(16px,4vw,19px)}
#night button{display:block;margin:24px auto 0;padding:13px 24px;border-radius:28px;background:#ffefda;color:#673821}
#night button.farewell{display:flex;align-items:flex-end;gap:9px;margin:9px auto 0 0;padding:0;background:transparent;color:inherit;text-align:left;font:inherit}
#night .farewell span:last-child{background:#292522;line-height:1.8;border-radius:18px 18px 18px 4px;padding:11px 17px;font-size:clamp(16px,4vw,19px)}
#night .farewell span:first-child{display:grid;place-items:center;background:#453932;width:32px;height:32px;border-radius:50%;font-size:20px}
#night .farewell:hover span:last-child,#night .farewell:focus-visible span:last-child{background:#47392f}
#night section>*{animation:enter .65s both}
@media(prefers-reduced-motion:reduce){.fruit{transform:translateY(-45px)}}
`;
document.head.append(css);
function popup(id,title,html){
 const box=document.createElement('dialog');box.className='memory';box.id=id;box.setAttribute('aria-label',title);
 box.innerHTML=html+'<button>回到聊天</button>';document.body.append(box);
 box.querySelector('button').onclick=()=>box.close();return box
}
const note=popup('note','那些沒說出口的話',`<article><p>居然被你發現了，</p><p>第六年的我們一起出國、畢業，慢慢接近我們未來的想像，我很喜歡人生規劃或是在想像未來的時候，都是以我們為單位，第七年、第八年、越來越老的我們一定會越來越接近我們喜歡的樣子!</p></article><em>2026.12.18　♡</em>`);
const clock=popup('clock','一起走過的時間',`<time>2020.12.18　20:30</time><h2>我們已經一起走過</h2><div id="elapsed" role="timer"></div><p>這些時間裡，有些事情我已經記不清楚了。<br>可是我有越來越愛你哦!</p>`);
const since=Date.parse('2020-12-18T20:30:00+08:00');
function tick(){
 const t=Math.max(0,Math.floor((Date.now()-since)/1000));
 const units=[Math.floor(t/86400).toLocaleString('en-US'),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60];
 $('#elapsed').innerHTML=units.map((v,i)=>'<b>'+String(v).padStart(2,'0')+'</b>'+['天','小時','分','秒'][i]).join('')
}
const face=$('header .avatar'),statusLine=$('header small');
let interval,press;
for(const [el,label] of [[face,'長按兩秒打開紙條'],[statusLine,'一起走過的時間']]){
 el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',label);
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)el===face?note.showModal():el.click()}}
}
face.draggable=false;face.oncontextmenu=e=>e.preventDefault();
function stopHold(){clearTimeout(press);face.classList.remove('hold')}
face.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 stopHold();face.setPointerCapture(e.pointerId);face.classList.add('hold');
 press=setTimeout(()=>{stopHold();note.showModal()},2000)
};
for(const name of ['pointerup','pointercancel','lostpointercapture'])face.addEventListener(name,stopHold);
window.addEventListener('blur',stopHold);
statusLine.onclick=()=>{clearInterval(interval);tick();clock.showModal();interval=setInterval(tick,1000)};
clock.onclose=()=>clearInterval(interval);
async function secret(){
 const original=await say('其實我有一件事一直沒有告訴妳。',450);
 const recall=document.createElement('button');recall.className='recalled';recall.textContent='👶 已收回一則訊息';
 await wait(1050);original.replaceWith(recall);bottom();
 recall.onclick=()=>{
 original.querySelector('.bubble').textContent='以前的我常常想像，\n未來的自己會變成什麼樣子。\n\n不知道從什麼時候開始，\n我想像的每一個樣子都有妳!';
 recall.replaceWith(original);original.scrollIntoView({block:'nearest',behavior:reduce?'instant':'smooth'})
 };
 await wait(550)
}
const responses=new Map([['老公我愛你','老婆我也愛你'],['我愛你','我也愛你'],['你在幹嘛','現在的話我應該在你旁邊'],['早安','老婆早安！今天也要一起加油哦'],['晚安','老婆晚安，老婆我愛你'],['十鼓','我還記得我們的約定哦']]);
const prizes={1:'🍎',3:'老婆妳很搞笑欸',6:'六週年了耶！',10:'老婆我在!',15:'完蛋了你按這麼多次一定是我不見了!',20:'我又回來啦!老婆我愛你'};
let count=0;
$('#apple').onclick=e=>{
 const r=e.currentTarget.getBoundingClientRect(),a=document.createElement('span');
 a.className='fruit';a.textContent='🍎';a.setAttribute('aria-hidden','true');a.style.left=r.left+5+'px';a.style.top=r.top+'px';
 a.style.setProperty('--drift',(-Math.random()*95)+'px');document.body.append(a);setTimeout(()=>a.remove(),1300);
 const prize=prizes[++count];if(prize)msg(prize)
};
$('#compose').onsubmit=e=>{
 e.preventDefault();const el=$('#message'),v=el.value.trim();if(!v)return;el.value='';
 const answer=[...document.querySelectorAll('.options button')].find(b=>b.textContent.replace(/ /g,'')===v.replace(/ /g,''));
 if(answer)return answer.click();
 sendLocal(v);say(responses.get(v.replace(/[！!？?。~～\s]+$/g,''))||'真假!',460)
};
let sound;
function unlockSound(){
 try{sound??=new (window.AudioContext||window.webkitAudioContext)();sound.resume().catch(()=>{})}catch{}
}
function chime(){
 if(!sound)return;
 try{
 sound.resume().catch(()=>{});
 for(const [at,hz] of [[0,740],[.105,1108.73],[.135,1479.98]]){
 const o=sound.createOscillator(),g=sound.createGain(),t=sound.currentTime+at;
 o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(hz>1400?.024:.12,t+.012);
 g.gain.exponentialRampToValueAtTime(.0001,t+.75);o.connect(g).connect(sound.destination);o.start(t);o.stop(t+.8)
 }
 }catch{}
}
const night=document.createElement('div');night.id='night';night.hidden=true;night.setAttribute('aria-live','polite');document.body.append(night);
let generation=0;
async function ending(){
 const token=++generation;
 if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});
 if(movie.webkitDisplayingFullscreen)movie.webkitExitFullscreen?.();
 const end=$('#end');end.hidden=false;end.querySelector('h1').textContent='老婆我愛你，老婆晚安！';
 $('#again').hidden=true;$('#reset').hidden=true;
 await wait(2550);if(token!==generation)return;
 night.innerHTML='<section></section>';night.hidden=false;
 if(!reduce)await night.animate([{opacity:0},{opacity:1}],{duration:1850}).finished;
 await wait(5000);if(token!==generation)return;
 chime();const panel=night.querySelector('section');
 for(const [text,ms] of [['👶 傳送了一則新訊息',1150],['等等，老婆。',1400],['還有一件事。',1500],['明天早上醒來的時候，\n我還是會再跟妳說一次早安。',2600],['就像以前一樣。',1300]]){
 if(token!==generation)return;
 const el=document.createElement(panel.children.length?'p':'h2');el.textContent=text;panel.append(el);await wait(ms)
 }
 const back=document.createElement('button');back.className='farewell';back.innerHTML='<span aria-hidden="true">👶</span><span>老婆晚安。</span>';back.onclick=()=>location.reload();panel.append(back);
 const replay=$('#again');replay.hidden=false;replay.style.cssText='background:transparent;color:#e7cbb5;font-size:14px;margin-top:4px';panel.append(replay);
 replay.onclick=()=>{generation++;night.hidden=true;end.append(replay);movie.currentTime=0;unlockSound();play()}
}
movie.onended=ending;
