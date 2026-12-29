import {createCard} from './flashcards.js?v=2';
function el(host,t,text=''){const n=document.createElement(t);n.textContent=text;host.append(n);return n}
function button(host,label,fn){const b=el(host,'button',label);b.type='button';b.onclick=fn;return b}
const css=el(document.head,'style',`
.pe-readplus,.pe-readmodal{background:#112744;color:#f5f9ff;border:1px solid #4e6583;border-radius:13px;box-sizing:border-box;font:14px/1.5 system-ui;box-shadow:0 8px 26px #061d3b45}
.pe-readplus{position:fixed;bottom:10px;z-index:2002;max-height:46dvh;overflow:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap;width:min(920px,96vw);left:50%;transform:translateX(-50%);padding:9px}
.pe-readplus>*{min-width:0}
.pe-readmodal{max-height:96dvh;width:min(1250px,97vw);padding:10px;overflow:auto}
.pe-readmodal::backdrop{background:#09192bd9}
.pe-readmodal .pe-tools{display:flex;position:sticky;top:-10px;background:#112744;flex-wrap:wrap;gap:6px;padding:7px 0;align-items:center;z-index:2}
:is(.pe-readplus,.pe-readmodal) :is(button,select,input){min-height:39px;font:600 13px system-ui;color:white;border:1px solid #57708f;border-radius:8px;background:#203e63;cursor:pointer;padding:7px 10px;max-width:100%}
.pe-readplus input[type=search]{width:160px;flex:auto;background:white;color:#10233c}
.pe-readplus input[type=range]{width:86px;padding:0}
.pe-readplus button[aria-pressed=true]{background:#a0f1d9;color:#122842}
.pe-readplus .pe-message{flex-basis:100%;color:#c9e5ff;overflow-wrap:anywhere}
.pe-readplus .pe-message:empty{display:none}
.pe-readmodal canvas{display:block;width:100%;height:auto}
.pe-readmodal .pe-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.pe-readmodal .pe-crop{width:min(100%,760px);margin:auto;position:relative;touch-action:none;cursor:crosshair}
.pe-crop div{position:absolute;pointer-events:none;background:#4288ff29;outline:2px solid #287bff}
.pe-ruler{position:fixed;z-index:2000;pointer-events:none;background:#fbd04533;border-block:2px solid #e3a31195;height:36px}
@media(min-width:960px){.pe-readplus{width:200px;left:auto;right:14px;bottom:76px;transform:none;max-height:70dvh}.pe-readplus button:not(.fold6){flex:1 1 100%}}
.pe-readplus.compact{width:auto;flex-wrap:nowrap}
.pe-readplus.compact>:not(.fold6){display:none}
@media(max-width:600px){.pe-readplus{gap:4px;padding:6px}.pe-readplus :is(button,select){font-size:12px;padding-inline:7px}}
`);
let current;
function modal(){
 const d=el(document.body,'dialog');d.className='pe-readmodal';const header=el(d,'div');header.className='pe-tools';button(header,'Close',()=>d.close());d.onclose=()=>d.remove();d.showModal();return [d,header]
}
export function reader(o){
 if(current){const same=current.host===o.host;current.close();if(same)return}
 const target=o.sheet||document.scrollingElement,host=o.host;
 const bar=el(o.container||document.body,'div');bar.className='pe-readplus';
 const rule=el(o.container||document.body,'div');rule.className='pe-ruler';rule.hidden=true;
 let frame=0,voice=0;
 const tell=t=>msg.textContent=t;
 const stop=()=>{cancelAnimationFrame(frame);frame=0;auto.textContent='Auto scroll';auto.setAttribute('aria-pressed','false')};
 function close(){
  stop();if(voice)window.speechSynthesis?.cancel();voice=0;ac.abort();mo.disconnect();rule.remove();bar.remove();current=null
 }
 current={host,close};
 const ac=new AbortController(),signal=ac.signal;
 const mo=new MutationObserver(()=>{if(!host.isConnected)close()});mo.observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
 button(bar,'Close ×',close);
 if(o.container)o.container.addEventListener('close',close,{once:true,signal});
 const fold=button(bar,'Collapse',()=>{const mini=bar.classList.toggle('compact');fold.textContent=mini?'Tools':'Collapse'});fold.className='fold6'
 function end(){return o.sheet?target.scrollHeight-target.clientHeight:Math.min(target.scrollHeight-innerHeight,target.scrollTop+host.getBoundingClientRect().bottom-innerHeight+bar.offsetHeight)}
 const auto=button(bar,'Auto scroll',()=>{
  if(frame)return stop();
  if(!o.sheet&&host.getBoundingClientRect().top>120)host.scrollIntoView();
  let last=performance.now(),remain=0;
  function tick(now){
   if(!host.isConnected||document.hidden||[...document.querySelectorAll('dialog[open]')].some(d=>d!==o.container)||target.scrollTop>=end()-1)return stop();
   remain+=Math.min(now-last,100)*Number(speed.value)/1000;last=now;
   if(remain>=1){target.scrollTop+=Math.floor(remain);remain%=1}
   frame=requestAnimationFrame(tick)
  }
  auto.textContent='Pause';auto.setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick)
 });
 const speed=el(bar,'input');speed.type='range';speed.min=8;speed.max=120;speed.value=35;speed.setAttribute('aria-label','Scrolling speed');
 for(const t of ['wheel','pointerdown'])target.addEventListener(t,e=>{if(!bar.contains(e.target))stop()},{passive:true,signal});
 function position(){
  if(rule.hidden)return;
  const r=host.getBoundingClientRect();
  rule.style.left=Math.max(r.left,0)+'px';rule.style.width=r.width+'px';rule.style.top=Math.round(innerHeight*Number(level.value)/100)+'px'
 }
 const ruler=button(bar,'Ruler',()=>{rule.hidden=!rule.hidden;level.hidden=rule.hidden;ruler.setAttribute('aria-pressed',String(!rule.hidden));position()});
 const level=el(bar,'input');level.type='range';level.min=10;level.max=85;level.value=40;level.hidden=true;level.oninput=position;level.setAttribute('aria-label','Ruler position');
 window.addEventListener('resize',position,{signal});
 if(document.fullscreenEnabled)button(bar,'Full screen',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{tell('Full screen unavailable.')}});
 if(o.text&&window.speechSynthesis){
  const lang=el(bar,'select');lang.setAttribute('aria-label','Speech language');
  lang.add(new Option('English','en-IN'));lang.add(new Option('हिंदी','hi-IN'));
  const speak=button(bar,'Read aloud',()=>{
   const synth=window.speechSynthesis;
   if(voice){voice=0;synth.cancel();speak.textContent='Read aloud';return}
   const text=o.text().trim();if(!text)return tell('No readable text on this page.');
   const chunks=text.match(/[\s\S]{1,180}(?:\s|$)|\S{180}/g)||[];
   const token=voice=performance.now();speak.textContent='Stop voice';
   function next(){
    if(token!==voice)return;
    if(!chunks.length){voice=0;speak.textContent='Read aloud';return}
    const u=new SpeechSynthesisUtterance(chunks.shift());u.lang=lang.value;
    u.onend=next;u.onerror=()=>{if(token===voice){tell('Voice unavailable. Check device speech settings.');voice=0;speak.textContent='Read aloud'}};
    synth.speak(u)
   }
   next()
  })
 }
 if(o.annotations)button(bar,'Annotations',()=>{
  stop();const [d,h]=modal();el(h,'strong','Marked pages · '+o.title)
  const items=o.annotations()
  if(!items.length)el(d,'p','Use the pen or highlighter to mark a page first.')
  for(const item of items)button(d,'Page '+item.page+' · '+item.count+' marks',()=>{d.close();o.go(item.page)}).style.margin='4px'
 })
 if(o.indexPage){
  let seq=0,index=0
  const input=el(bar,'input');input.type='search';input.placeholder='Find in this book';input.setAttribute('aria-label',input.placeholder)
  input.oninput=()=>{index=0;seq++}
  const find=async()=>{
   const term=input.value.trim().toLowerCase();if(!term)return
   const ticket=++seq;stop()
   try{
    for(let i=0;i<o.count;i++){
     const p=(index+i)%o.count+1
     if(ticket!==seq||signal.aborted)return
     tell('Searching page '+p+' of '+o.count)
     const text=await o.indexPage(p)
     if(ticket!==seq||signal.aborted)return
     const at=text.toLowerCase().indexOf(term)
     if(at>=0){index=p;o.go(p);return tell('Page '+p+' · …'+text.slice(Math.max(0,at-25),at+term.length+40)+'…')}
    }
    tell('No match in searchable text.')
   }catch{tell('Search interrupted. Try again.')}
  }
  button(bar,'Find next',find);input.onkeydown=e=>{if(e.key==='Enter')find()}
 }
 if(o.pages){
  const search=el(bar,'input');search.type='search';search.placeholder='Find in this book';search.setAttribute('aria-label','Find in this book');
  let cursor=-1;search.oninput=()=>cursor=-1;
  function find(){
   const term=search.value.trim().toLowerCase();if(!term)return;
   const hits=o.pages.flatMap((s,i)=>s.replace(/\s+/g,' ').toLowerCase().includes(term)?[i+1]:[]);
   if(!hits.length)return tell('No match in the indexed text.');
   cursor=(cursor+1)%hits.length;const page=hits[cursor];o.go(page);const t=o.pages[page-1].replace(/\s+/g,' '),i=t.toLowerCase().indexOf(term);
   tell((cursor+1)+' / '+hits.length+' · p. '+page+' · …'+t.slice(Math.max(0,i-30),i+term.length+46)+'…')
  }
  button(bar,'Find next',find);search.onkeydown=e=>{if(e.key==='Enter')find()};
 }
 if(o.page){
  button(bar,'Two pages',()=>{
   stop();const [d,head]=modal(),pair=el(d,'div');pair.className='pe-pair';
   let p=Math.min(o.current(),Math.max(1,o.count-1)),generation=0;
   const prev=button(head,'← Previous pair',()=>{p=Math.max(1,p-2);draw()});
   const label=el(head,'b');
   const next=button(head,'Next pair →',()=>{p=Math.min(o.count,p+2);draw()});
   button(head,'Read here',()=>{d.close();o.go(p)});
   function draw(){
    const g=++generation;pair.replaceChildren();prev.disabled=p<=1;next.disabled=p+1>=o.count;
    label.textContent=p+' – '+Math.min(o.count,p+1)+' / '+o.count;
    for(const n of [p,p+1])if(n<=o.count){
     const side=el(pair,'div','Loading…');
     o.page(n).then(cv=>{if(g===generation&&d.open)side.replaceChildren(cv)}).catch(()=>side.textContent='Page unavailable')
    }
   }
   draw()
  });
  button(bar,'Clip page',async()=>{
   stop();const [d,head]=modal(),p=o.current(),desc=el(head,'span','Drag across the page to select an area.');
   const save=button(head,'Save PNG',()=>clip.toBlob(blob=>{const a=el(d,'a');a.href=URL.createObjectURL(blob);a.download='page-'+p+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}));
   const card=button(head,'Make card',()=>{
    const small=document.createElement('canvas'),scale=Math.min(1,900/Math.max(clip.width,clip.height));
    small.width=Math.max(1,clip.width*scale);small.height=Math.max(1,clip.height*scale);small.getContext('2d').drawImage(clip,0,0,small.width,small.height);
    createCard(o.name,{group:o.title,part:'Page '+p,answer:'See the selected area on page '+p,picture:small.toDataURL('image/jpeg',.84)},()=>{d.close();tell('Saved in Flashcards → My cards')})
   });
   save.disabled=card.disabled=true;
   const area=el(d,'section');area.className='pe-crop';
   let cv;try{cv=await o.page(p)}catch{return desc.textContent='Cannot open this page.'}
   area.append(cv);const rect=el(area,'div'),clip=document.createElement('canvas');
   let origin;
   function point(e){const r=cv.getBoundingClientRect();return [Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))]}
   area.onpointerdown=e=>{area.setPointerCapture(e.pointerId);origin=point(e);save.disabled=card.disabled=true};
   area.onpointercancel=()=>origin=null;
   area.onpointermove=area.onpointerup=e=>{
    if(!origin)return;
    const [x,y]=point(e),l=Math.min(origin[0],x),t=Math.min(origin[1],y),w=Math.abs(origin[0]-x),h=Math.abs(origin[1]-y);
    rect.style.cssText='left:'+l*100+'%;top:'+t*100+'%;width:'+w*100+'%;height:'+h*100+'%';
    if(e.type==='pointerup'){
     origin=null;if(w*cv.width<8||h*cv.height<8)return;
     clip.width=w*cv.width;clip.height=h*cv.height;clip.getContext('2d').drawImage(cv,l*cv.width,t*cv.height,clip.width,clip.height,0,0,clip.width,clip.height);
     save.disabled=card.disabled=false
    }
   }
  })
 }
 const msg=el(bar,'div');msg.className='pe-message';msg.role='status';
 bar.addEventListener('keydown',e=>e.stopPropagation());
}
