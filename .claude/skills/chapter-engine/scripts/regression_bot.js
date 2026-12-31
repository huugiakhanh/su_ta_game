// Bot hồi quy: chạy cùng một chuỗi phím giả lập trên từng URL màn chơi, trả mã băm
// của vị trí/máu/điểm/quân/đạn + điểm ảnh lấy mẫu. Chạy trên bản cũ và bản mới rồi so.
// Đây là phép so sánh "có đổi hành vi không", KHÔNG phải thử độ khó.
// Dùng (trong trang của serve.py, cả hai cổng):
//   await new Promise(r=>{const s=document.createElement('script');s.src='/static/js/_regression_bot.js';s.onload=r;document.head.append(s)});
//   await runAll(['/gameplay/levels/trung-trac', '/gameplay/levels/ba-trieu?layout=engine'])
localStorage.setItem('suta.player.gender', 'male');   // hai cổng = hai localStorage; khác giới tính thì hình khác
window.runAll=async(urls)=>{const res={};for(const u of urls){try{res[u]=await one(u)}catch(e){res[u]='ERR '+e.message}}return res};
async function one(u){const f=document.createElement('iframe');f.style.cssText='width:1280px;height:720px;position:fixed;left:0;top:0;z-index:99999';f.src=u+(u.includes('?')?'&':'?')+'debug=1';document.body.appendChild(f);
 for(let k=0;k<300;k++){await new Promise(r=>setTimeout(r,50));const d=f.contentDocument;if(d&&d.URL!=='about:blank'&&d.readyState==='complete')break}const w=f.contentWindow;if(!f.contentDocument)throw Error('iframe bi chan');if(w.location.href==='about:blank')throw Error('van about:blank');const errs=[];w.addEventListener('error',e=>errs.push(e.message));w.addEventListener('unhandledrejection',e=>errs.push(String(e.reason)));
 const im=p=>w.eval(`import('${location.origin}/static/js/engine/${p}.js')`);
 const [S,F,I,R,D,A,CH]=await Promise.all(['state','level-flow','input','render/index','dialogue','assets','chapter'].map(im));
 const t0=Date.now();while(!(A.images.loaded&&S.state?.running)&&Date.now()-t0<25000)await new Promise(r=>setTimeout(r,100));
 if(!A.images.loaded){f.remove();return 'not loaded'}
 await new Promise(r=>setTimeout(r,150));w.requestAnimationFrame=()=>0;await new Promise(r=>setTimeout(r,60));
 let fr=0;w.Math.random=()=>{const v=Math.sin(fr*12.9898+78.233)*43758.5453;return v-Math.floor(v)};
 const layout=new URLSearchParams(u.split('?')[1]||'').get('layout');const L=CH.LEVEL;
 const rewards=Object.keys(CH.CHAPTER.rewards||{});
 D.closeDialogue();const s=S.setState(S.createLevelState({layout:layout&&L.testLayout===layout?layout:null,rewards,score:0,stakes:4}));s.running=true;I.clearInput();
 let h=2166136261;const mix=v=>{const t=String(v);for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}};const marks=[];
 const key=c=>w.dispatchEvent(new w.KeyboardEvent('keydown',{code:c,cancelable:true}));let quiz=0,ex=null,kills=0,endAt=null;const g=R.canvas.getContext('2d');
 try{for(let i=0;i<4200;i++){fr=i;const p=s.player;
  if(s.paused){key(i%3?'Digit'+(1+i%4):'Enter');quiz++;s.health=Math.max(s.health,3);if(i%3==0)key('Enter')}
  if(i%350===349&&!L.arena){const c=Math.floor(i/350)+1;if(c<L.chunks){p.x=c*768+60;p.y=60;p.vy=0}}
  I.keys.right=(i%240)<150;I.keys.left=(i%240)>=190;if(i%27===0)I.pressed.attack=true;if(i%61===0)I.pressed.jump=true;if(i%97===0)I.pressed.dash=true;if(i%173===0)I.pressed.skill1=true;if(i%211===0)I.pressed.skill2=true;I.keys.attack=(i%400)>340;
  s.health=Math.max(s.health,3);F.update(1/60);if(s.won){endAt=i;break}
  if(i%5===0){mix([p.x,p.y,p.vx,p.vy,s.health,s.score,s.cameraX,s.itemsCollected].join());s.enemies.forEach(e=>mix([e.x,e.y,e.hp,e.alive,e.anim?.name,e.facing].join()));s.hazards.forEach(e=>mix([e.x,e.y,e.hp,e.alive,e.harmful,e.anim?.name].join()));s.projectiles.forEach(e=>mix(e.x+','+e.y))}
  if(i%60===0){R.draw(i/60)}
  if(i%700===350){const d=g.getImageData(0,0,R.canvas.width,R.canvas.height).data;let q=0;for(let k=0;k<d.length;k+=97)q=(Math.imul(q,31)+d[k])|0;marks.push((h>>>0).toString(36)+':'+(q>>>0).toString(36))}
 }}catch(e){ex=e.message+' '+(e.stack||'').split('\n')[1]}
 f.remove();return JSON.stringify({h:(h>>>0).toString(36),marks,quiz,score:s.score,endAt,ex,errs,cv:R.canvas?.width})}

window.setupT=async()=>{const im=p=>import('/static/js/engine/'+p+'.js');
const [S,F,I,R,D,A,CH,G,P]=await Promise.all(['state','level-flow','input','render/index','dialogue','assets','chapter','geometry','progress'].map(im));
const cfg=await import('/static/js/levels/ly-cong-uan/config.js');
const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===(window.HERO||'Nam'));if(b&&!A.images.loaded)b.click();
for(let k=0;k<200&&!A.images.loaded;k++)await new Promise(r=>setTimeout(r,100));
await new Promise(r=>setTimeout(r,300));window.requestAnimationFrame=()=>0;await new Promise(r=>setTimeout(r,100));
const T=window.T={S,F,I,R,D,A,CH,G,P,cfg,msgs:[],
 fresh(x){D.closeDialogue();const s=S.setState(S.createLevelState({layout:T.layout||null,rewards:[],score:0}));s.running=true;I.clearInput();if(x!=null)T.put(x);T.msgs=[];return s},
 put(x){const p=S.state.player;p.x=x;p.y=G.groundYAt(x+p.w/2)-p.h;p.vx=p.vy=0;p.grounded=true;p.platform=null},
 step(n,fn){for(let i=0;i<n;i++){if(fn&&fn(i,S.state)===false)return i;F.update(1/60)}return n},
 hz(s){return S.state.hazards.filter(h=>h.sprite===s)},
 en(a){return S.state.enemies.filter(e=>(e.art||'guard')===a)},
 hold(k,v=true){I.keys[k]=v},tap(k){I.pressed[k]=true},
 shot(){R.draw(S.state.elapsed||1)}};
return A.images.loaded};

window.playL1=()=>{const T=window.T,S=T.S;const s=T.fresh(60);const Q=T.CH.CHAPTER.questions;const ev=[];let hp=s.health,quizN=0,maxDead=0,lastX=60,stuck=0,frames=0;
const key=c=>window.dispatchEvent(new KeyboardEvent('keydown',{code:c,cancelable:true}));
for(let i=0;i<60*600&&!s.won&&s.running;i++){frames=i;const p=s.player,c=p.x+p.w/2;
 if(T.D.dialogueOpen()){const op=[...document.querySelectorAll('dialog button,[role=dialog] button')].filter(b=>b.offsetParent);key('Digit'+(1+(i%4)));key('Enter');window.__hq=s.health;T.F.update(1/60);if(!T.D.dialogueOpen()){s.health=hp}continue}
 if(s.cutscene){T.hold('right',false);T.F.update(1/60);continue}
 let go=true,jump=false,atk=false,dash=false,back=false;
 const hz=s.hazards.filter(h=>h.alive);
 for(const h of hz){const hc=h.x+h.w/2,d=hc-c;
  if(h.sprite==='dummy'&&d>-10&&d<75){if(h.spinnerState==='stop'){if(d<46){go=false;atk=true}}else{go=false;if(d<55)back=true}}
  if(h.sprite==='tiger'&&d>-60&&Math.abs(d)<230){if(h.pounceState==='leap'){if(Math.abs(d)<60&&h.lift<45)dash=true}else if(Math.abs(d)<45){go=false;p.facing=Math.sign(d);atk=true}}
  if(h.sprite==='prisonGate'&&d>0&&d<42){go=false;atk=true}}
 for(const e of s.enemies){if(!e.alive||e.exposed===false)continue;const d=e.x+e.w/2-c;if(Math.abs(d)<44){go=false;if(Math.sign(d)!==0)p.facing=Math.sign(d);atk=true}}
 const hole=s.holes.find(h=>!h.water&&h.x-c>0&&h.x-c<14);if(hole)jump=true;
 const river=s.holes.find(h=>h.water),boat=T.hz('driftBoat')[0],wave=T.hz('wave')[0];
 if(p.platform){go=boat.docked>0;if(!wave.invisible&&wave.x>p.x&&wave.x-p.x<70)jump=true}
 else if(river&&!p.grounded&&p.x>river.x-60&&p.x<river.x+330){if(p.carryVx)go=false;else{go=c<boat.x+28;back=c>boat.x+36}}
 else if(river&&c<river.x&&c>river.x-40&&p.grounded){const ok=boat.sinking===null&&boat.x<river.x+18;go=ok;jump=ok&&c>river.x-16;if(!ok&&c>river.x-14)back=true}
 T.hold('right',go);T.hold('left',back&&!go);if(jump&&p.grounded)T.tap('jump');if(atk&&p.attackCooldown<=0)T.tap('attack');if(dash)T.tap('dash');
 T.F.update(1/60);
 if(s.health!==hp){ev.push(`${s.health>hp?'+':'-'}hp${s.health}@${Math.round(p.x)} ${document.querySelector('#message,.message,[data-message]')?.textContent||''}`);hp=s.health}
}
T.hold('right',false);T.hold('left',false);
return {won:s.won,giay:Math.round(frames/60),hp:s.health,x:Math.round(s.player.x),sach:s.itemsCollected,cuu:s.rescued,cau:s.quizzes.map(q=>q.stt),ev}};
