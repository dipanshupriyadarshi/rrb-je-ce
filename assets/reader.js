// Keep the original book, annotation and export APIs. Only the visible page owns #ink.
(()=>{
'use strict';
const single=readAt, originalPick=pickTool, originalFocus=focusMode;
let reader;
const connected=()=>reader?.sheet.isConnected;
readAt=function(i,p){
 if(connected()&&reader.id===i&&Number.isFinite(p))return reader.jump(p);
 return single(i,p);
};
scaleBy=function(step){if(connected())reader.scale(step)};
pickTool=function(t){originalPick(t);if(connected())reader.tools()};
focusMode=function(){
 originalFocus();
 if(connected())reader.focus();
};
document.addEventListener('keydown',e=>{
 if(!connected())return;
 if(e.key==='Escape')reader.focus();
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='g'){
  e.preventDefault();reader.prompt();
 }
});
// Called by the existing readAt after it creates the chapter list and controls.
paintPDF=function(id,start){
 const sheet=$('sheet'),layout=sheet.closest('.noteslayout'),bar=layout.querySelector('.readerbar'),
 chapters=layout.querySelector('.chap'),rail=layout.querySelector('.rail'),book=books[id],
 total=book.pages.length,chapter=$('chapterJump'),pages=$('jump'),state=$('loadState'),
 memo=layout.querySelector('textarea'),memoLabel=memo.parentElement.querySelector('b'),
 top=bar.querySelector('.line'),actions=bar.querySelector('.line:last-child'),
 [prev,next,minus,plus,focus,night,star]=top.querySelectorAll('button');
 const side=document.createElement('div');
 side.className='sidebook';layout.classList.add('continuous');layout.prepend(side);side.append(bar,chapters);
 const tab=document.createElement('button');tab.className='page-tab';tab.title='Pages and tools';
 tab.setAttribute('aria-label','Pages and tools');rail.prepend(tab);
 bar.insertAdjacentHTML('afterbegin','<div class="tag">Reading tools</div><button class="hide-side">Close tools ×</button><form class="jumpform"><label for="pageNumber">Page</label><input id="pageNumber" type="number" inputmode="numeric" min="1" max="'+total+'" required><span>/ '+total+'</span><button class="primary">Go</button></form>');
 const input=$('pageNumber'),compact=()=>matchMedia('(max-width:960px)').matches||document.body.classList.contains('focus');
 const toggle=open=>{
  layout.classList.toggle('open-side',open&&compact());
  tab.setAttribute('aria-expanded',String(layout.classList.contains('open-side')));
 };
 tab.onclick=()=>toggle(!layout.classList.contains('open-side'));
 bar.querySelector('.hide-side').onclick=()=>toggle(false);
 sheet.addEventListener('pointerdown',()=>toggle(false));
 sheet.tabIndex=0;sheet.setAttribute('aria-label',book.title+' · scroll pages');
 bar.querySelector('form').onsubmit=e=>{e.preventDefault();jump(input.valueAsNumber)};
 input.onfocus=()=>input.select();
 prev.onclick=()=>jump(pageN-1);next.onclick=()=>jump(pageN+1);
 prev.setAttribute('aria-label','Previous page');next.setAttribute('aria-label','Next page');
 star.setAttribute('aria-label','Bookmark page');
 const bottom=memo.parentElement.querySelector('.end');
 bottom.onclick=()=>jump(pageN+1);
 for(const button of [...actions.querySelectorAll('button')]){
  if(/noteSetup|completeChapter/.test(button.getAttribute('onclick')))button.remove();
 }
 const action=(name,fn,cls='')=>{
  const el=document.createElement('button');el.textContent=name;el.onclick=fn;el.className=cls;actions.insertBefore(el,state);return el;
 };
 const practice=action('Practice',()=>noteSetup(id,ch(id,pageN)),'primary'),
 test=action('Test',()=>noteSetup(id,ch(id,pageN),true)),
 done=action('Mark complete',()=>completeChapter(done));
 const intro=layout.previousElementSibling;
 let downloadChapter=intro.querySelector('button[onclick="exportNotes(true)"]');
 if(!downloadChapter){
  downloadChapter=document.createElement('button');downloadChapter.textContent='Chapter PDF ↓';
  downloadChapter.onclick=()=>exportNotes(true);intro.append(downloadChapter);
 }
 let updateWorkspace;
 const title=()=>book.title+' · p. '+pageN;
 action('Reader tools',async()=>{
  toggle(false);
  const page=async p=>{
   const cv=await drawPDF(id,p,2),overlay=document.createElement('canvas');
   overlay.width=cv.width;overlay.height=cv.height;plot(overlay,loadInk(id+'-'+p));cv.getContext('2d').drawImage(overlay,0,0);
   return cv
  };
  const mod=await import('./readerPlus.js?v=3');
  if(sheet.isConnected)mod.reader({annotations:()=>slots.map((_,i)=>({page:i+1,count:loadInk(id+"-"+(i+1)).length})).filter(x=>x.count),sheet,host:sheet,count:total,page,current:()=>pageN,go:jump,pages:book.pages,text:()=>book.pages[pageN-1],name:'RRB Civil',title:book.title})
 });
 action('Flashcards',()=>{toggle(false);window.civilCards(id,ch(id,pageN))},'primary');
 action('Study workspace',async()=>{
  const workspace=await window.civilPad4();if(!sheet.isConnected||updateWorkspace)return;
  toggle(false);
  updateWorkspace=workspace(layout.querySelector('.stage'),{
   name:title(),value:memo.value,book:()=>window.civilStudy4(),
   save:value=>{memo.value=value;memo.dispatchEvent(new Event('input'));try{return JSON.parse(localStorage.getItem(memoKey)).memos[pk]===value}catch{return false}},
   close:()=>{updateWorkspace=null}
  })
 });
 memo.addEventListener('input',()=>{if(updateWorkspace)layout.querySelector('.s4pad textarea').value=memo.value});
 const links=[...chapters.querySelectorAll('button')];
 const slots=Array.from({length:total},(_,k)=>{
  const slot=document.createElement('div');slot.className='paper';slot.dataset.page=k+1;
  slot.setAttribute('aria-label','Page '+(k+1));slot.setAttribute('role','group');
  slot.innerHTML='<small>Page '+(k+1)+'</small>';
  return slot;
 });
 sheet.replaceChildren(...slots);
 const mounted=new Set();
 let busy=false,frame=0,ratio=0,oldStep=0;
 const step=()=>total>1?slots[1].getBoundingClientRect().top-slots[0].getBoundingClientRect().top:slots[0].offsetHeight+14;
 const center=()=>Math.min(total,Math.max(1,Math.floor((sheet.scrollTop+Math.min(sheet.clientHeight*.36,step()*.45))/step())+1));
 function status(){
  state.textContent='Page '+pageN+' of '+total+(slots[pageN-1].querySelector('.pdf-image')?'':' · Loading…');
 }
 function sync(){
  const c=ch(id,pageN),available=id>0&&c>=0;
  pages.value=pageN;input.value=pageN;chapter.selectedIndex=c+1;
  prev.disabled=pageN===1;next.disabled=bottom.disabled=pageN===total;
  tab.innerText='☰ Tools\n'+pageN+' / '+total;
  star.textContent=mem.stars[pk]?'★':'☆';
  for(const el of [practice,test,done,downloadChapter])el.hidden=!available;
  if(available){
   practice.textContent='Practice · '+book.qs[c].length;
   done.textContent=mem.done[id+'-'+c]?'✓ Completed':'Mark complete';
  }
  links.forEach((el,k)=>el.classList.toggle('sel',k===c+1));
  const link=links[c+1];
  if(link&&chapters.clientHeight){
   const y=link.getBoundingClientRect().top-chapters.getBoundingClientRect().top;
   if(y<0||y+link.offsetHeight>chapters.clientHeight)chapters.scrollTop+=y-12;
  }
  memoLabel.textContent='My notes · page '+pageN;memo.value=mem.memos[pk]||'';updateWorkspace?.(title(),memo.value);
  status();
 }
 function tools(){
  for(const slot of mounted){
   const cv=slot.querySelector('.drawing');
   cv.style.touchAction=tool==='Pan'?'auto':'none';
   cv.style.pointerEvents=tool==='Pan'?'none':'auto';
   cv.style.cursor=tool==='Pan'?'auto':'crosshair';
  }
 }
 function mount(p){
  const slot=slots[p-1];
  if(mounted.has(slot))return;
  mounted.add(slot);
  const cv=document.createElement('canvas');cv.className='drawing';
  cv.width=780;cv.height=1103;plot(cv,loadInk(id+'-'+p));slot.append(cv);
  cv.addEventListener('pointerdown',e=>{
   if(e.isPrimary&&!cur&&p!==pageN&&tool!=='Pan')activate(p);
  },true);
  tools();
 }
 function activate(p){
  if(cur)return;
  mount(p);
  const prior=sheet.querySelector('#ink');
  if(prior&&p===pageN)return;
  if(prior){
   prior.removeAttribute('id');
   prior.onpointerdown=prior.onpointermove=prior.onpointerup=prior.onpointercancel=null;
   prior.width=780;prior.height=1103;plot(prior,ink);
  }
  pk=id+'-'+p;pageN=p;ink=loadInk(pk);redo=[];
  mem.last[id]=p;mem.pos=[id,p];persist();
  const slot=slots[p-1];slot.id='sheetInner';
  sheet.querySelectorAll('[id="sheetInner"]').forEach(x=>{if(x!==slot)x.removeAttribute('id')});
  slot.querySelector('.drawing').id='ink';bindInk();sync();
 }
 async function renderNearby(){
  if(busy)return;
  busy=true;
  try{
   while(sheet.isConnected){
    const slot=[...mounted].filter(x=>!x.querySelector('.pdf-image')&&!x.dataset.failed)
     .sort((a,b)=>Math.abs(a.dataset.page-pageN-.4)-Math.abs(b.dataset.page-pageN-.4))[0];
    if(!slot)break;
    const p=Number(slot.dataset.page);
    try{
     const narrow=matchMedia('(max-width:700px)').matches;
     const quality=narrow?1.8:Math.min(2.8,Math.max(2.2,sheet.clientWidth*devicePixelRatio/595));
     const canvas=await drawPDF(id,p,quality);
     if(!sheet.isConnected||!mounted.has(slot)){canvas.width=canvas.height=0;continue}
     canvas.className='pdf-image';slot.prepend(canvas);slot.querySelector('small').hidden=true;
     status();
    }catch{
     if(!sheet.isConnected||!mounted.has(slot))continue;
     slot.dataset.failed='1';
     const msg=slot.querySelector('small');msg.textContent='Page unavailable · ';
     const a=document.createElement('a');a.href=pdfdata[id]+'#page='+p;a.target='_blank';a.rel='noopener';
     a.textContent='Open original PDF';msg.append(a);msg.style.zIndex=2;
     if(p===pageN)state.textContent='Page '+p+' unavailable';
    }
   }
  }finally{busy=false}
 }
 function update(){
  frame=0;if(!sheet.isConnected||cur)return;
  const size=step();
  const gap=Math.max(0,sheet.clientHeight-size+15)+'px';
  if(slots[total-1].style.marginBottom!==gap)slots[total-1].style.marginBottom=gap;
  if(oldStep&&Math.abs(oldStep-size)>.5)sheet.scrollTop=ratio*size;
  ratio=sheet.scrollTop/size;oldStep=size;
  const lo=Math.max(1,Math.floor(ratio)),hi=Math.min(total,Math.ceil((sheet.scrollTop+sheet.clientHeight)/size)+1);
  activate(center());
  for(const slot of mounted){
   if(+slot.dataset.page>=lo&&+slot.dataset.page<=hi)continue;
   for(const cv of slot.querySelectorAll('canvas')){cv.width=cv.height=0;cv.remove()}
   slot.querySelector('small').hidden=false;mounted.delete(slot);
  }
  for(let p=lo;p<=hi;p++)mount(p);
  renderNearby();
 }
 function jump(p){
  if(!Number.isInteger(p)||p<1||p>total||cur)return;
  toggle(false);input.blur();
  oldStep=step();sheet.scrollTop=slots[p-1].offsetTop;sheet.scrollLeft=0;
  update();activate(p);sync();
  sheet.focus({preventScroll:true});
 }
 function scale(delta){
  const at=sheet.scrollTop/step();
  zoom=Math.max(.75,Math.min(3,zoom+delta));
  for(const x of slots)x.style.width=zoom*100+'%';
  $('scale').textContent=Math.round(zoom*100)+'%';
  oldStep=step();sheet.scrollTop=at*oldStep;update();
 }
 function focusUI(){
  toggle(false);focus.textContent=document.body.classList.contains('focus')?'Exit focus':'Focus';
  layout.scrollIntoView({block:'start'});
 }
 reader={id,sheet,jump,scale,tools,focus:focusUI,prompt(){toggle(true);input.focus();input.select()}};
 sheet.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(update)},{passive:true});
 const resize=new ResizeObserver(()=>{
  if(!sheet.isConnected)return;
  if(!compact())toggle(false);

  update();
 });
 resize.observe(sheet);
 const watcher=new MutationObserver(()=>{
  if(!sheet.isConnected){watcher.disconnect();resize.disconnect();if(reader?.sheet===sheet)reader=null}
 });
 watcher.observe(app,{childList:true});
 slots[total-1].style.marginBottom=Math.max(0,sheet.clientHeight-step()+15)+'px';
 const positionKey='pe.reader.position.'+id;
 let previous;try{previous=JSON.parse(localStorage.getItem(positionKey))}catch{}
 jump(start);focusUI();
 if(previous?.page===start&&Number.isFinite(previous.offset)&&Math.abs(previous.offset)<1){
  sheet.scrollTop=slots[start-1].offsetTop+previous.offset*step();update()
 }
 let persistTimer;
 function remember(){
  if(!sheet.isConnected)return;
  try{localStorage.setItem(positionKey,JSON.stringify({page:pageN,offset:sheet.scrollTop/step()-pageN+1}))}catch{}
 }
 sheet.addEventListener('scroll',()=>{clearTimeout(persistTimer);persistTimer=setTimeout(remember,200)},{passive:true});
 sheet.addEventListener('pointerleave',remember);

};
})();
