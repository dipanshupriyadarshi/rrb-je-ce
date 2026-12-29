// Local library. Keep file bytes separate from the small, frequently updated study records.
const styles=`
*{box-sizing:border-box}
dialog{--bg:#eff4fa;--paper:white;--ink:#162b45;--muted:#4c657c;--line:#d4dfeb;--accent:#195acb;width:100%;height:100dvh;max-height:none;max-width:none;padding:0;margin:0;background:var(--bg);color:var(--ink);border:0;font:15px/1.5 system-ui,sans-serif}
dialog.dark{--bg:#0e1b2e;--paper:#182b44;--ink:#f0f6ff;--muted:#b0c7de;--line:#40536b;--accent:#245fd2;color-scheme:dark}
dialog[open]{display:flex;flex-direction:column}
header,nav,.line,.tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
header{background:linear-gradient(115deg,#122745,#17416d 64%,#096460);color:white;padding:14px 3%;flex-wrap:nowrap}
header strong{flex:1;min-width:0;font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
button,input,select,textarea{font:inherit;color:var(--ink);padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:var(--paper);min-width:0;max-width:100%}
button{cursor:pointer;font-weight:600;font-size:14px}
button:hover,button:focus-visible{outline:2px solid #5995f0;outline-offset:-2px}
button:disabled{opacity:.6;cursor:default}
.primary{background:var(--accent);border-color:transparent;color:white}
header button,.mint{color:#09343c;background:#a2f5e2;border:0}
small,p{color:var(--muted)}h2,h3,p{margin:6px 0 12px}small{display:block}h3,article,p{overflow-wrap:anywhere}
main{overflow:auto;flex:1;padding:24px max(3%,(100vw - 1240px)/2)}
article,.tools{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:17px;margin-bottom:12px}
.tools input{flex:1 1 160px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(335px,100%),1fr));gap:14px}
.grid article{display:flex;flex-direction:column;margin:0}
.grid h3{flex:1}
progress{width:100%;height:8px;accent-color:#139881;margin:9px 0 16px}
nav{padding:8px 2%;background:var(--paper);border-bottom:1px solid var(--line)}
nav input{width:72px}nav input[type=search]{width:145px}
section{display:flex;flex:1;min-height:0}
.pages{overflow:auto;flex:1;overscroll-behavior:contain;position:relative;overflow-anchor:none;padding-bottom:25vh;scrollbar-gutter:stable}
figure{position:relative;margin:10px auto;background:white;color:#33455c;box-shadow:0 1px 7px #132b441a;overflow:hidden}
canvas{display:block;width:100%;height:100%}
.layer{position:absolute;inset:0;line-height:1;text-size-adjust:none;forced-color-adjust:none;--text-scale-factor:calc(var(--total-scale-factor) * var(--min-font-size));--min-font-size-inv:calc(1 / var(--min-font-size))}
.layer span,.layer br{position:absolute;color:transparent;white-space:pre;cursor:text;transform-origin:0 0;font-size:calc(var(--text-scale-factor) * var(--font-height));transform:rotate(var(--rotate,0deg)) scaleX(var(--scale-x,1)) scale(var(--min-font-size-inv))}
.layer ::selection{background:#509bea60}
.mark{position:absolute;background:#ffd42e80;mix-blend-mode:multiply;pointer-events:none}
aside{width:clamp(320px,32%,520px);padding:14px;overflow:auto;background:var(--paper);border-left:1px solid var(--line)}
aside textarea{width:100%;min-height:140px;resize:vertical}
aside button{margin:3px 1px}
aside article{margin-top:12px;white-space:pre-wrap;padding:12px}
aside .option{display:block;text-align:left;width:100%;font-weight:500}
aside .correct{color:#054331;background:#aff2da}aside .wrong{color:#731327;background:#ffdbe1}
output{padding:5px 2%;font-size:13px;background:var(--paper);color:var(--muted)}
[hidden],output:empty{display:none!important}
@media(max-width:760px){
header{padding:8px}header strong{font-size:15px}
nav{overflow-x:auto;flex-wrap:nowrap;white-space:nowrap;padding:6px}
nav>*{flex-shrink:0}button,input,select{min-height:42px;padding:8px}
section{flex-direction:column}aside{width:100%;height:42%;border-top:1px solid var(--line);padding:10px}
main{padding:14px}aside textarea{min-height:80px}
}
`;
function node(tag,text='',cls=''){
 const n=document.createElement(tag);n.className=cls;n.textContent=text;return n
}
function button(label,fn,cls=''){
 const b=node('button',label,cls);b.type='button';b.onclick=fn;return b
}
function field(name,type='text'){
 const n=node('input');n.type=type;n.placeholder=name;n.setAttribute('aria-label',name);return n
}
function select(name,values){
 const n=node('select');n.setAttribute('aria-label',name);
 for(const v of values)n.add(new Option(v,v));return n
}
function connect(name){
 return new Promise((ok,no)=>{
  const request=indexedDB.open('pe.library9.'+name,1);
  request.onupgradeneeded=()=>{for(const table of ['books','files'])request.result.createObjectStore(table)};
  request.onsuccess=()=>ok(request.result);request.onerror=()=>no(request.error)
 })
}
function tx(db,mode,run){
 return new Promise((ok,no)=>{
  const t=db.transaction(['books','files'],mode);
  const r=run(t.objectStore('books'),t.objectStore('files'));
  t.oncomplete=()=>ok(r?.result);t.onabort=()=>no(t.error)
 })
}
async function historyEngine(){
 for(const [file,key] of [['pdf','pdfjsLib'],['worker','pdfjsWorker']]){
  if(!globalThis[key])await new Promise((ok,no)=>{
   const script=node('script');script.src=new URL('./history/'+file+'.js',import.meta.url);
   script.onload=ok;script.onerror=no;document.head.append(script)
  })
 }
 return globalThis.pdfjsLib
}
export async function library(portal,questions,engine=historyEngine){
 const host=node('div'),root=host.attachShadow({mode:'open'}),d=node('dialog'),header=node('header'),status=node('output');
 document.body.append(host);root.append(node('style',styles),d);d.append(header,status);
 d.setAttribute('aria-label','Personal library');
 d.classList.toggle('dark',document.documentElement.matches('.dark,[data-theme=dark]')||document.body.matches('.dark,[data-theme=dark]'));
 d.addEventListener('keydown',e=>e.stopPropagation());d.showModal();
 let db,clean=()=>{},epoch=0,folder='',favourites=false,bank;
 function page(title,back){
  clean();clean=()=>{};epoch++;status.textContent='';d.replaceChildren(header,status);
  header.replaceChildren();
  if(back)header.append(button('← Library',()=>shelf()));
  header.append(node('strong',title),button('◐',()=>d.classList.toggle('dark')),button('Close',()=>d.close()));
  header.children[header.children.length-2].setAttribute('aria-label','Toggle reading theme')
 }
 d.onclose=()=>{epoch++;clean();db?.close();host.remove()};
 const report=msg=>status.textContent=msg;
 const failure=()=>report('Could not save. Check available browser storage and site permissions.');
 const save=b=>tx(db,'readwrite',s=>s.put(b,b.id)).catch(failure);
 async function load(file){
  const pdf=await engine();
  const task=pdf.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useSystemFonts:true,useWasm:false});
  try{return [pdf,await task.promise]}catch(e){task.destroy();throw e}
 }
 async function shelf(){
  page(portal+' · Personal library');const token=epoch;
  const main=node('main');d.append(main);
  const books=(await tx(db,'readonly',s=>s.getAll())).sort((a,b)=>b.time-a.time);
  if(epoch!==token)return;
  const tools=node('div','','tools'),grid=node('div','','grid'),add=field('Choose PDF','file'),subject=field('Subject folder'),filter=field('Find a book','search');
  add.accept='.pdf,application/pdf';add.hidden=true;
  const folders=[...new Set(books.map(b=>b.folder))].sort();
  const group=select('Subject folders',['All folders',...folders]);
  group.selectedIndex=folders.indexOf(folder)+1;
  const fav=button('',()=>{favourites=!favourites;draw()});
  const upload=button('+ Add PDF',()=>add.click(),'primary');
  tools.append(subject,add,upload);
  const controls=node('div','','line');controls.append(group,filter,fav);
  main.append(node('h2','Your reading shelf'),node('p','PDFs and notes stay in this browser on this site. Keep your originals. Clearing site data removes this library.'),tools,controls,node('h3','Recently opened'),grid);
  add.onchange=async()=>{
   const file=add.files[0];if(!file)return;
   upload.disabled=true;report('Checking PDF…');
   try{
    const [,doc]=await load(file),count=doc.numPages;await doc.destroy();
    if(epoch!==token)return;
    const id=crypto.randomUUID(),b={id,title:file.name.replace(/\.pdf$/i,''),folder:subject.value.trim()||'General',count,page:1,time:Date.now(),marks:[],notes:{},clips:[]};
    await tx(db,'readwrite',(s,f)=>{f.add(file,id);s.add(b,id)});
    folder='';favourites=false;if(epoch===token)shelf()
   }catch(e){if(e?.name==='QuotaExceededError')failure();else report('Could not open this PDF. Use an unlocked PDF and check your connection on first use.')}
   finally{upload.disabled=false;add.value=''}
  };
  filter.oninput=draw;group.onchange=()=>{folder=folders[group.selectedIndex-1]||'';draw()};
  function draw(){
   grid.replaceChildren();fav.textContent=favourites?'★ Favourites only':'☆ Favourites';fav.setAttribute('aria-pressed',favourites);
   for(const b of books){
    if((favourites&&!b.fav)||(group.selectedIndex&&b.folder!==folder)||!b.title.toLowerCase().includes(filter.value.toLowerCase()))continue;
    const card=node('article'),line=node('div','','line'),progress=node('progress');
    progress.max=b.count;progress.value=b.page;progress.setAttribute('aria-label','Reading position');
    card.append(node('small',b.folder),node('h3',b.title),node('small','Page '+b.page+' of '+b.count+' · '+Math.round(100*b.page/b.count)+'% · '+b.marks.length+' bookmarks'),progress,line);
    line.append(button('Read PDF',()=>reader(b),'primary'),button(b.fav?'★ Saved':'☆ Save',()=>{b.fav=!b.fav;save(b);draw()}),
     button('Move',()=>{const v=prompt('Subject folder',b.folder)?.trim();if(v){b.folder=v;folder=v;save(b);shelf()}}),
     button('Remove',async()=>{if(confirm('Remove “'+b.title+'” and its notes, bookmarks and cards from this browser?')){
      try{await tx(db,'readwrite',(s,f)=>{s.delete(b.id);f.delete(b.id)});shelf()}catch{failure()}
     }}));
    grid.append(card)
   }
   if(!grid.children.length)grid.append(node('p',books.length?'No matching books.':'Enter a subject and choose Add PDF to start reading.'))
  }
  draw()
 }
 async function reader(b){
  page(b.title,true);const token=epoch;report('Opening PDF…');
  let pdf,doc;
  try{[pdf,doc]=await load(await tx(db,'readonly',(s,f)=>f.get(b.id)))}catch{return report('PDF unavailable. Reconnect and try again.')}
  if(epoch!==token){doc.destroy();return}
  report('');b.time=Date.now();save(b);
  const nav=node('nav'),split=node('section'),pages=node('div','','pages'),side=node('aside'),num=field('Page','number'),query=field('Find text','search');
  pages.tabIndex=0;split.append(pages,side);d.append(nav,split);side.hidden=true;
  let current=b.page,zoom=1,tab='',slots=[],observer,frame,delay,speed=0,scrollFrame,searchId=0,last='',hit=0;
  const alive=()=>token===epoch&&d.open;
  const stop=()=>{cancelAnimationFrame(scrollFrame);speed=0;auto.textContent='Auto scroll'};
  clean=()=>{doc.destroy()};
  function paint(slot){
   slot.querySelectorAll('.mark').forEach(n=>n.remove());
   for(const c of b.clips.filter(c=>c.page===+slot.dataset.page))for(const [x,y,w,h] of c.rects){
    const mark=node('div','','mark');Object.assign(mark.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});slot.append(mark)
   }
  }
  async function render(slot){
   const job=slot.job={};
   try{
    const pg=await doc.getPage(+slot.dataset.page);if(slot.job!==job||!alive())return;
    const scale=slot.clientWidth/pg.getViewport({scale:1}).width,v=pg.getViewport({scale});
    const ratio=Math.min(devicePixelRatio||1.25,2,Math.sqrt(4200000/(v.width*v.height)));
    const canvas=node('canvas'),layer=node('div','','layer');
    canvas.width=Math.ceil(v.width*ratio);canvas.height=Math.ceil(v.height*ratio);
    job.task=pg.render({canvasContext:canvas.getContext('2d'),viewport:v,transform:[ratio,0,0,ratio,0,0]});
    await job.task.promise;if(slot.job!==job||!alive())return;
    const diff=v.height-slot.offsetHeight;slot.style.height=v.height+'px';
    if(+slot.dataset.page<current)pages.scrollTop+=diff;
    slot.replaceChildren(canvas,layer);paint(slot);
    layer.style.setProperty('--total-scale-factor',scale);
    await new pdf.TextLayer({container:layer,viewport:v,textContentSource:pg.streamTextContent()}).render()
   }catch(e){if(slot.job===job&&alive()&&!slot.querySelector('canvas'))slot.replaceChildren(button('Retry page',()=>render(slot)))}
  }
  function jump(p,offset=0){
   const i=Math.max(1,Math.min(b.count,Math.round(Number(p)||1)));
   const slot=slots[i-1];if(!slot)return;
   pages.scrollTop=slot.offsetTop+offset*slot.clientHeight;update(i)
  }
  function update(i){
   if(root.activeElement!==num)num.value=i;
   bookmark.textContent=b.marks.includes(i)?'★ Bookmarked':'☆ Bookmark';
   if(i===current)return;
   current=b.page=i;save(b);
   if(tab==='Notes'&&root.activeElement?.tagName!=='TEXTAREA')panel('Notes')
  }
  num.min=1;num.max=b.count;num.value=current;
  num.onchange=()=>{jump(num.value);num.value=current};num.onkeydown=e=>{if(e.key==='Enter')num.blur()};
  pages.onscroll=()=>{
   cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
    const top=pages.scrollTop+Math.min(90,pages.clientHeight*.22);
    let i=slots.findIndex(s=>s.offsetTop+s.offsetHeight>top);update(i<0?b.count:i+1)
   })
  };
  let first;
  try{first=(await doc.getPage(current)).getViewport({scale:1})}
  catch{if(alive())report('Cannot load this page. Return to the library and reopen the book.');return}
  if(!alive())return;
  let width=0,enteredFull=false;
  function layout(){
   if(!alive()||!pages.clientWidth)return;
   const w=Math.round(Math.min(1240,pages.clientWidth-16)*zoom);
   if(width===w)return;width=w;
   const old=slots[current-1],offset=old?Math.max(0,(pages.scrollTop-old.offsetTop)/old.offsetHeight):b.offset||0;
   observer?.disconnect();slots.forEach(s=>{s.job?.task?.cancel();s.job=null});
   observer=new IntersectionObserver(entries=>{
    for(const e of entries){
     const slot=e.target;if(slot.parentNode!==pages)continue;
     if(e.isIntersecting){if(!slot.job)render(slot)}
     else if(slot.job){slot.job.task?.cancel();slot.job=null;slot.replaceChildren()}
    }
   },{root:pages,rootMargin:'450px 0px'});
   slots=Array.from({length:b.count},(_,i)=>{
    const slot=node('figure');slot.dataset.page=i+1;slot.style.width=w+'px';slot.style.height=w*first.height/first.width+'px';observer.observe(slot);return slot
   });
   pages.replaceChildren(...slots);jump(current,offset)
  }
  const resize=new ResizeObserver(layout);resize.observe(pages);
  pages.addEventListener('scroll',()=>{
   clearTimeout(delay);delay=setTimeout(()=>{const s=slots[current-1];if(s&&alive()){b.offset=Math.max(0,(pages.scrollTop-s.offsetTop)/s.offsetHeight);save(b)}},250)
  });
  let group='',qIndex=0;
  function panel(name){
   tab=name;side.hidden=!name;side.replaceChildren();if(!name)return;
   const top=node('div','','line');top.append(node('h3',name),button('Hide',()=>panel('')));side.append(top);
   if(name==='Notes'){
    const p=current,n=node('textarea');n.placeholder='Write a note for page '+p;n.value=b.notes[p]||'';
    n.oninput=()=>{if(n.value)b.notes[p]=n.value;else delete b.notes[p];save(b)};
    side.append(node('small','Page '+p+' · Autosave on this device'),n,button('Use current page',()=>panel('Notes')));
    for(const k of Object.keys(b.notes))if(+k!==p)side.append(button('p. '+k+' · '+b.notes[k].slice(0,45),()=>{jump(k);panel('Notes')}));
    side.append(node('h3','Bookmarks'));
    for(const k of b.marks)side.append(button('Page '+k,()=>jump(k)))
   }
   if(name==='Cards'){
    side.append(node('p','Select text on a page and press Highlight. For scans, type a card below.'));
    const make=(text='',rects=[])=>{
     const front=prompt('Question for this card','');if(!front?.trim())return;
     const answer=text||prompt('Answer');if(!answer?.trim())return;
     b.clips.push({page:current,text:answer,front,rects});save(b);panel('Cards')
    };
    side.append(button('+ Write card',()=>make()));
    for(const c of b.clips){
     const card=node('article'),answer=node('p',c.text);answer.hidden=!!c.front;
     card.append(node('strong',c.front||'Highlight'),answer);
     if(c.front)card.append(button('Flip',()=>answer.hidden=!answer.hidden));
     else card.append(button('Make flashcard',()=>{const t=prompt('Question for this highlighted answer');if(t?.trim()){c.front=t;save(b);panel('Cards')}}));
     card.append(button('p. '+c.page,()=>jump(c.page)),button('Delete',()=>{
      if(!confirm('Delete this highlight and its card?'))return;
      b.clips=b.clips.filter(x=>x!==c);save(b);paint(slots[c.page-1]);panel('Cards')
     }));side.append(card)
    }
   }
   if(name==='Practice'){
    bank??=questions();if(!bank.length){side.append(node('p','No eligible exercises available.'));return}
    const subjects=[...new Set(bank.map(q=>q.group))],picker=select('Practice subject',subjects);
    group||=subjects.find(t=>t.toLowerCase()===b.folder.toLowerCase())||subjects[0];picker.value=group;
    picker.onchange=()=>{group=picker.value;qIndex=0;panel(name)};
    const set=bank.filter(q=>q.group===group),q=set[qIndex],card=node('article'),result=node('p');
    side.append(picker,node('small','Existing question bank · unscored practice'),card);
    card.append(node('small',q.label+' · '+(qIndex+1)+' / '+set.length),node('strong',q.text));
    q.options.forEach((opt,i)=>card.append(button(String.fromCharCode(65+i)+'. '+opt,e=>{
     const list=card.querySelectorAll('.option');list.forEach(btn=>btn.disabled=true);
     list[q.answer].classList.add('correct');if(i!==q.answer)e.currentTarget.classList.add('wrong');
     result.textContent=(i===q.answer?'Correct':'Correct answer · '+String.fromCharCode(65+q.answer))+'\n'+(q.detail||'')
    },'option')));
    card.append(result,button('Next question',()=>{qIndex=(qIndex+1)%set.length;panel(name)},'primary'))
   }
  }
  function highlight(){
   const sel=root.getSelection?.()||window.getSelection();
   const text=sel?.toString().trim();
   if(!text||!sel.rangeCount)return report('Select text on a single PDF page first. For scans use Cards → Write card.');
   const range=sel.getRangeAt(0),slot=slots.find(s=>s.contains(range.commonAncestorContainer));
   if(!slot)return report('Select text within one page.');
   const box=slot.getBoundingClientRect(),rects=[];
   for(const r of range.getClientRects())if(r.width&&r.height)rects.push([(r.left-box.left)*100/box.width,(r.top-box.top)*100/box.height,r.width*100/box.width,r.height*100/box.height]);
   sel.removeAllRanges();b.clips.push({text,rects,page:+slot.dataset.page});save(b);paint(slot);report('Highlight saved. Open Cards to make a flashcard.');
   if(tab==='Cards')panel('Cards')
  }
  const highlightBtn=button('Highlight',highlight);highlightBtn.onmousedown=e=>e.preventDefault();
  const bookmark=button('',()=>{
   b.marks=b.marks.includes(current)?b.marks.filter(x=>x!==current):[...b.marks,current].sort((a,b)=>a-b);
   save(b);update(current);panel('Notes')
  });
  async function find(){
   const term=query.value.trim().toLowerCase();if(!term)return;
   const id=++searchId;let start=term===last?hit%b.count:current-1;last=term;report('Searching…');
   try{
    for(let i=0;i<b.count;i++){
     const p=(start+i)%b.count+1;
     const pg=await doc.getPage(p),data=await pg.getTextContent();
     if(!alive()||id!==searchId)return;
     const text=data.items.map(o=>o.str).join(' ').replace(/\s+/g,' ').toLowerCase();
     if(text.includes(term)){hit=p;jump(p);report('Found on page '+p+' · Find again for the next matching page.');return}
    }
    report('No matches in searchable text. Image-only scans need OCR.')
   }catch{if(alive())report('Search interrupted.')}
  }
  query.onkeydown=e=>{if(e.key==='Enter')find()};
  const rate=select('Scroll speed',['Slow','Medium','Fast']);
  const auto=button('Auto scroll',()=>{
   if(speed)return stop();
   speed=1;auto.textContent='Pause';let prev=performance.now(),rest=0;
   function tick(t){
    rest+=Math.min(100,t-prev)*[.025,.055,.105][rate.selectedIndex];prev=t;
    pages.scrollTop+=Math.floor(rest);rest%=1;
    if(pages.scrollTop+pages.clientHeight>=pages.scrollHeight-1)return stop();
    scrollFrame=requestAnimationFrame(tick)
   }
   scrollFrame=requestAnimationFrame(tick)
  });
  for(const ev of ['pointerdown','wheel'])pages.addEventListener(ev,stop);
  const fit=button('Fit',()=>{zoom=1;layout();fit.textContent='Fit'});
  function scale(n){zoom=Math.max(.6,Math.min(3,zoom+n));fit.textContent=Math.round(zoom*100)+'%';layout()}
  const full=button('Full screen',async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else {await document.documentElement.requestFullscreen();enteredFull=true}}
   catch{report('Your browser does not allow full screen. The reader is using the full tab.')}
  });
  nav.append(num,node('span','/ '+b.count),button('Go',()=>jump(num.value)),button('−',()=>scale(-.2)),fit,button('+',()=>scale(.2)),
   ...['Notes','Practice','Cards'].map(t=>button(t,()=>panel(tab===t?'':t),t==='Notes'?'primary':'')),
   bookmark,highlightBtn,query,button('Find',find),auto,rate,full,
   button('Download PDF',()=>exportFile(false)),button('Print PDF',()=>exportFile(true)));
  async function exportFile(preview){
   if(!window.peWatermark)return report('Connect and reload to enable PDF export.');
   if(preview)report('Use Print in the PDF viewer. If a download starts, open that copy to print.');
   await window.peWatermark.deliver(tx(db,'readonly',(s,f)=>f.get(b.id)),b.title+'.pdf',preview)
  }
  if(innerWidth<=760)report('Swipe the toolbar for highlights, search and PDF export.');
  update(current);layout();
  clean=()=>{observer?.disconnect();resize.disconnect();cancelAnimationFrame(frame);stop();clearTimeout(delay);
   const s=slots[current-1];if(s?.offsetHeight)b.offset=Math.max(0,(pages.scrollTop-s.offsetTop)/s.offsetHeight);
   save(b);doc.destroy();if(enteredFull&&document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{})}
 }
 page('Personal library');
 try{db=await connect(portal);if(!d.open){db.close();return}await shelf()}catch{report('Local storage is unavailable. Allow browser site data to use this library.')}
}
