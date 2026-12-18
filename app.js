const $=s=>document.querySelector(s), log=$('#log'),reply=$('#reply'),movie=$('video'),audio=$('audio'),music=$('#music'),wait=n=>new Promise(r=>setTimeout(r,n));
const ids=[66,15,27,20,13,68,67,26,44,12,25,28,29,55,23,56,4,22,3,14,38,2,54,7,6,36,31,32,37,33];
const photos=ids.map(i=>{const a=new Image();a.src='roll/'+i+'.jpg';return a});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
audio.volume=.29;
music.onclick=async()=>{if(audio.paused){try{await audio.play()}catch{}}else audio.pause();music.setAttribute('aria-pressed',!audio.paused);music.setAttribute('aria-label',audio.paused?'開啟背景音樂':'關閉背景音樂')};
function msg(text,mine=false,pic=false){
 const row=document.createElement('div');row.className='row'+(mine?' mine':'');
 if(!mine)row.append($('.avatar').cloneNode());
 const item=document.createElement(pic?'img':'div');
 if(pic){item.src='roll/'+text+'.jpg';item.alt='我們的合照';item.className='snap'}
 else{item.className='bubble';if(text===null){item.classList.add('dots');item.innerHTML='<b></b><b></b><b></b>'}else item.textContent=text}
 row.append(item);log.append(row);bottom();return row
}
function bottom(){log.scrollTop=log.scrollHeight}
new ResizeObserver(bottom).observe(log);
async function say(t,delay=650){const r=msg(null);await wait(delay);r.remove();msg(t)}
const qs=['我們第一次約會是在哪裡！','距離我們在十鼓的約定，\n還有多久才完成？','我們的情侶衣，妳想到哪三件？'];
async function ask(i){
 await say(qs[i]);if(i===2)return blanks();
 const choices=i?['4 年','5 年','6 年']:['漁光島','麥當勞','電影院'];
 function options(){
 reply.innerHTML='<label>第 '+(i+1)+' 題 ／ 共 3 題　·　點一下回覆</label><div class="options"></div>';
 choices.forEach((v,j)=>{const b=document.createElement('button');b.textContent=v;$('.options').append(b);b.onclick=async()=>{
 reply.replaceChildren();msg(v,true);
 if(j!==i){await say(i?'再算算看，離那天還有多久？':'再想一下，那天有海風喔。');return options()}
 if(!i){await say('對！就是漁光島。');msg(37,false,true)}
 else{await say('嗯，還有五年。到時候要一起去喔。');msg(4,false,true)}
 await ask(i+1)
 }});bottom()
 }options()
}
function blanks(){
 reply.innerHTML='<label>最後一題　·　三格都填好就可以送出囉</label><form autocomplete="off"><input aria-label="第一件" placeholder="第一件" maxlength="36" required><input aria-label="第二件" placeholder="第二件" maxlength="36" required><input aria-label="第三件" placeholder="第三件" maxlength="36" required><button disabled>送出</button></form>';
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
 for(let i=10;i>=0;i--){audio.volume=.029*i;await wait(65)}audio.pause();$('#letter').hidden=true;$('#cinema').hidden=false;play()
}
async function play(){ $('#start').hidden=true;$('#end').hidden=true;try{await movie.play()}catch{$('#start').hidden=false}}
$('#start').onclick=play;movie.onplaying=()=>$('#start').hidden=true;
movie.onended=()=>$('#end').hidden=false;
$('#again').onclick=()=>{movie.currentTime=0;play()};$('#reset').onclick=()=>location.reload();
msg('六週年快樂，妳在嗎？');msg(13,false,true);
(async()=>{await say('有個小驚喜想給妳。\n先陪我回想三件事，好不好？',520);await ask(0)})();
const callBox=$('#call'),thanks=$('#thanks'),viewer=$('#viewer');let timer,idx=0;
$('#hang').innerHTML=$('#phone').innerHTML;
$('#phone').onclick=()=>{
 clearTimeout(timer);thanks.hidden=true;callBox.showModal();
 timer=setTimeout(()=>{thanks.hidden=false},1000)
};
$('#hang').onclick=()=>callBox.close();
callBox.onclose=()=>{clearTimeout(timer);thanks.hidden=true};
function photo(n){idx=(n+ids.length)%ids.length;$('#viewer img').src=photos[idx].src}
$('#album').onclick=$('#images').onclick=()=>{photo(0);viewer.showModal()};
$('#close').onclick=()=>viewer.close();$('#next').onclick=()=>photo(idx+1);$('#prev').onclick=()=>photo(idx-1);
function sendLocal(t){if(!t)return;msg(t,true);const r=document.createElement('div');r.className='receipt';r.textContent='已讀';log.append(r);bottom()}
$('#apple').onclick=()=>sendLocal('🍎');
$('#compose').onsubmit=e=>{e.preventDefault();const el=$('#message'),v=el.value.trim();if(!v)return;el.value='';const answer=[...document.querySelectorAll('.options button')].find(b=>b.textContent.replace(/ /g,'')===v.replace(/ /g,''));if(answer)answer.click();else{const blank=[...document.querySelectorAll('#reply input')].find(b=>!b.value.trim());if(blank){blank.value=v;blank.dispatchEvent(new Event('input',{bubbles:true}))}else sendLocal(v)}};
