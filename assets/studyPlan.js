// Shared device-only planning tools. Read existing outcomes without changing grades.
const add=(h,t,text='',cl='')=>{const x=document.createElement(t);x.textContent=text;x.className=cl;h.append(x);return x};
const row=h=>add(h,'div','','planRow');
function btn(h,t,callback){const b=add(h,'button',t);b.type='button';b.onclick=callback;return b}
function read(key,defaultValue){try{return JSON.parse(localStorage.getItem(key))??defaultValue}catch{return defaultValue}}
function save(key,v){try{localStorage.setItem(key,JSON.stringify(v));return true}catch{alert('Device storage unavailable. Export a copy before closing.');return false}}
const day=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const pct=(a,b)=>b?Math.round(a/b*100)+'%':'—';
add(document.head,'style',`
.plan5{background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:16px;padding:18px;box-sizing:border-box;width:min(850px,95vw);max-height:92dvh;overflow:auto;overscroll-behavior:contain;font:15px/1.55 system-ui}
.plan5::backdrop{background:#06182dbb}
.plan5 .planRow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}
.plan5 .planRow>*{min-width:0;max-width:100%}
.plan5 :is(button,textarea,input,select){min-height:42px;padding:9px;font-size:14px;max-width:100%;background:var(--bg);color:var(--ink);border-radius:9px;border:1px solid var(--line)}
.plan5 button[aria-pressed=true]{color:white;background:#2056bd}
.plan5 h2,.plan5 h3{margin:0 0 8px}
.plan5 section{background:var(--bg);border:1px solid var(--line);border-radius:12px;margin:10px 0;padding:14px;overflow-wrap:anywhere}
.plan5 textarea{width:100%;min-height:95px;font:16px system-ui}
.plan5 .planMetric{flex:1 1 130px;padding:12px 10px;margin:0}
.plan5 strong{display:block;font-size:21px}
.plan5 canvas{background:white;touch-action:none;width:100%;border:1px solid #a2b3cc;border-radius:8px}
.plan5 img{display:block;max-width:100%;max-height:60vh}
.plan5 progress{width:100%;accent-color:#098571}
`);
function metric(r,title,value){const item=add(r,'section','','planMetric');add(item,'strong',value);add(item,'small',title)}
function notebook(h,ns){
 const key=ns+'journal',data=read(key,[]);
 const form=add(h,'section'),header=row(form),type=add(header,'select');type.setAttribute('aria-label','Note category');
 for(const n of ['Formula','Fact','Reminder','Diagram'])type.add(new Option(n,n));
 const title=add(header,'input');title.placeholder='Topic';
 const note=add(form,'textarea');note.placeholder='Write your note…';
 const draw=add(form,'details');add(draw,'summary','Draw or import an image');
 const cv=add(draw,'canvas');cv.width=1000;cv.height=500;
 const ctx=cv.getContext('2d');let dirty=false;
 function clear(){ctx.fillStyle='white';ctx.fillRect(0,0,1000,500);dirty=false}
 clear();
 const point=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1000/r.width,(e.clientY-r.top)*500/r.height]};
 const controls=row(draw),ink=add(controls,'input');ink.type='color';ink.value='#174bbb';ink.setAttribute('aria-label','Pen colour');
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);ctx.beginPath();ctx.strokeStyle=ink.value;ctx.lineWidth=4;ctx.lineCap='round';ctx.moveTo(...point(e))};
 cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId)){ctx.lineTo(...point(e));ctx.stroke();dirty=true}};
 const file=add(controls,'input');file.type='file';file.accept='image/png,image/jpeg,image/webp';
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  try{
   const img=await createImageBitmap(f),ratio=Math.min(1000/img.width,500/img.height);clear();
   ctx.drawImage(img,0,0,img.width*ratio,img.height*ratio);img.close();dirty=true
  }catch{alert('Choose a readable PNG, JPEG or WebP image.')}
 };
 btn(controls,'Clear drawing',()=>{file.value='';clear()});
 const actions=row(form),search=add(row(h),'input');search.placeholder='Search personal notes';const list=add(h,'div');
 function refresh(){
  list.replaceChildren();
  for(const n of data){
   if(![n.type,n.title,n.body].join(' ').toLowerCase().includes(search.value.toLowerCase()))continue;
   const card=add(list,'section');add(card,'small',n.type+' · '+n.date);add(card,'h3',n.title);add(card,'p',n.body).style.whiteSpace='pre-wrap';
   if(n.picture)add(card,'img').src=n.picture;
   btn(card,'Remove note',()=>{if(!confirm('Delete this note and its drawing?'))return;const next=data.filter(x=>x!==n);if(save(key,next)){data.splice(data.indexOf(n),1);refresh()}})
  }
 }
 btn(actions,'Save entry',()=>{
  if(!note.value.trim()&&!dirty)return alert('Write something or add a diagram.');
  const entry={title:title.value.trim(),body:note.value,type:type.value,date:day(),picture:dirty?cv.toDataURL('image/jpeg',.83):''};
  if(save(key,[entry,...data])){data.unshift(entry);clear();title.value=note.value=file.value=search.value='';refresh()}
 });
 btn(actions,'Print notebook',()=>{
  if(!data.length)return alert('Save a note first.');
  const w=window.open('','_blank');if(!w)return alert('Allow a print window to continue.');
  w.opener=null;w.document.title='Study notebook';add(w.document.head,'style','section{break-inside:avoid;white-space:pre-wrap;border-bottom:1px solid #aaa}img{max-width:100%}');
  const loads=[];for(const n of data){const card=add(w.document.body,'section');add(card,'h3',n.type+' · '+n.title);add(card,'p',n.body);if(n.picture){const img=add(card,'img');img.src=n.picture;loads.push(img.decode())}}
  Promise.allSettled(loads).then(()=>(window.peWatermark?.printMark(w.document),w.print()))
 });
 add(form,'small','Save before switching tabs. Entries and drawings use this browser’s limited storage.');search.oninput=refresh;refresh()
}
export function plan(opt){
 const d=add(document.body,'dialog','','plan5'),header=row(d),ns='pe.v5.'+opt.name+'.';
 add(header,'h2',opt.name+' · Study plan');btn(header,'Close',()=>d.close()).style.marginLeft='auto';
 const tabs=row(d),h=add(d,'div');d.onclose=()=>d.remove();d.showModal();
 const graded=opt.questions.filter(q=>q.graded),wrong=graded.filter(q=>q.wrong),due=opt.questions.filter(q=>q.due);
 const grouped=new Map();
 for(const q of opt.questions.filter(q=>q.pyq)){
  const v=grouped.get(q.title)||{title:q.title,n:0,w:0,seen:0,items:[]};
  v.n++;v.seen+=Number(q.graded);v.w+=Number(q.wrong);v.items.push(q);grouped.set(q.title,v)
 }
 const order=[...grouped.values()].sort((a,b)=>b.w-a.w||b.n-a.n);
 const start=items=>opt.start(d,items);
 function strategy(){
  const box=add(h,'section'),r=row(box),date=add(r,'input');date.type='date';date.setAttribute('aria-label','Exam date');date.value=read(ns+'exam',opt.date||'');
  const quick=add(r,'select');quick.setAttribute('aria-label','Revision window');
  for(const n of [90,60,30,15,7,1])quick.add(new Option(n===1?'Last 24 hours':n+' days',n));
  quick.value=read(ns+'window','30');
  const result=add(box,'div');
  function show(){
   result.replaceChildren();
   const left=date.value?Math.round((Date.parse(date.value)-Date.parse(day()))/86400000):null;
   if(left!==null&&left<0){add(result,'p','Exam date has passed. Update the date to plan your next exam.');return}
   const n=Math.min(+quick.value,left===null?Infinity:Math.max(1,left)),pending=opt.chapters-opt.completed;
   add(result,'h3',(left===null?'Revision window':left===0?'Exam today':left+' days to exam')+' · '+n+'-day plan');
   const metrics=row(result);
   metric(metrics,'Due now',due.length);metric(metrics,'Latest errors',wrong.length);metric(metrics,'Chapters left',pending);
   const unseen=opt.questions.filter(x=>x.pyq&&!x.graded);
   const chunk=Math.min(50,Math.ceil(unseen.length/n));
   add(result,'p',n===1?'Revise saved facts and recent errors. Finish with a short recall round.':'Daily pace for remaining chapters: '+Math.ceil(pending/n)+'. Start with due reviews, then try up to '+chunk+' unseen PYQs. Practice is capped at 50 per round.');
   const buttons=row(result);
   if(due.length)btn(buttons,'Review due',()=>start(due.slice(0,15)));
   if(wrong.length)btn(buttons,'Retry mistakes',()=>start(wrong.slice(0,15)));
   if(n>1&&chunk)btn(buttons,'Unseen PYQs',()=>start(unseen.slice(0,chunk)));
   btn(buttons,'Flashcards',()=>{d.close();opt.cards()});
   add(result,'h3','Priorities by errors, then frequency');
   for(const g of order.slice(0,4)){
    const line=row(result);add(line,'span',g.title+' · '+g.w+' wrong / '+g.seen+' graded · '+g.n+' PYQs');
    btn(line,'Practise',()=>start([...g.items].sort((a,b)=>Number(b.wrong)-Number(a.wrong)).slice(0,10)))
   }
  }
  date.onchange=()=>{save(ns+'exam',date.value);show()};quick.onchange=()=>{save(ns+'window',quick.value);show()};show()
 }
 function revision(){
  add(h,'h3','Today’s revision · '+day())
  const repeat=wrong.filter(x=>x.repeat),queue=[...new Set([...repeat,...due,...wrong])]
  const r=row(h);metric(r,'Due',due.length);metric(r,'Repeated misses',repeat.length);metric(r,'Unique questions',queue.length)
  add(h,'p','Review intervals are 1, 3, 7, 15 and 30 days. A missed answer restarts the sequence. Rapid review prioritises repeated mistakes, due questions and other errors.')
  const buttons=row(h)
  for(const [label,items] of [['Rapid review · up to 10',queue.slice(0,10)],['Retry repeated errors',repeat.slice(0,25)],['Review due',due.slice(0,25)]])btn(buttons,label,()=>start(items)).disabled=!items.length
  if(!queue.length)add(h,'p','No pending question reviews. Practise a chapter to build your queue.')
  add(h,'h3','Flashcards to revisit')
  const prefix='pe.v4.cards.'+opt.name+'.'
  let found=0
  for(const k of Object.keys(localStorage).filter(k=>k.startsWith(prefix))){
   const deck=k.slice(prefix.length),cards=Object.values(read(k,{})),count=cards.filter(c=>c.due&&c.due<=day()).length
   const again=cards.filter(c=>c.grade==='again').length
   if(!again&&!count)continue
   found++
   const line=row(h);add(line,'strong',deck)
   if(['Daily notes','Economy','Economy practice'].includes(deck)){add(line,'span',count+' due · '+again+' again · Open from the source chapter');continue}
   for(const [title,n] of [['Due',count],['Again',again]])if(n)btn(line,title+' · '+n,async()=>{
    d.close();await opt.cards()
    const s=document.querySelector('.fc5 [aria-label="Collection"]'),f=document.querySelector('.fc5 [aria-label="Review status"]')
    if(!s||![...s.options].some(o=>o.value===deck))return
    s.value=deck;s.onchange();f.value=title;f.onchange()
   })
  }
  if(!found)add(h,'p','No due or forgotten cards in this portal.')
  btn(h,'Open flashcards',()=>{d.close();opt.cards()})
 }
 function report(){
  const history=opt.activity||{},days=[]
  for(let i=364;i>=0;i--){
   const date=new Date();date.setDate(date.getDate()-i)
   const key=[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
   days.push({key,...history[key]})
  }
  const week=days.slice(-7),total=k=>week.reduce((a,v)=>a+(v[k]||0),0)
  add(h,'h3','Last 7 days · '+week[0].key+' – '+day())
  const r=row(h);metric(r,'Graded attempts',total('n'));metric(r,'Accuracy',pct(total('right'),total('n')))
  if(opt.name==='BPSC')metric(r,'Study minutes',Math.floor(total('sec')/60))
  add(h,'h3','365-day activity')
  const daily=add(h,'details');add(daily,'summary','Weekly breakdown')
  for(const v of week)add(daily,'p',v.key+' · '+(v.n||0)+' graded · '+pct(v.right||0,v.n)+' accuracy')
  
  const grid=add(h,'div');grid.style.cssText='display:grid;grid-template-columns:repeat(53,1fr);grid-template-rows:repeat(7,1fr);grid-auto-flow:column;gap:2px'
  const details=add(h,'p','Select a day. Darker cells indicate more attempts. Empty cells indicate no recorded activity.')
  days.forEach(v=>{
   const n=v.n||0,description=v.key+' · '+n+' graded · '+pct(v.right||0,n)+' accuracy'+(v.sec?' · '+Math.floor(v.sec/60)+' min':'')
   const dot=btn(grid,'',()=>details.textContent=description);dot.title=description;dot.setAttribute('aria-label',description)
   dot.style.cssText='padding:0;min-width:0;min-height:0;width:100%;aspect-ratio:1;border:0;border-radius:2px;background:'+(n>=40?'#06594c':n>=15?'#0b927e':n?'#46bfaa':v.sec?'#99e5d6':'var(--line)')
  })
  add(h,'h3','Subject accuracy · latest graded answers')
  const subjects=new Map()
  for(const q of graded){
   const g=subjects.get(q.subject)||{n:0,right:0,seconds:0,timed:0};g.n++;g.seconds+=q.seconds||0;g.timed+=q.timed||0;if(!q.wrong)g.right++;subjects.set(q.subject,g)
  }
  if(!subjects.size)add(h,'p','Complete practice questions to see your strengths.')
  for(const [s,g] of [...subjects].sort((a,b)=>a[1].right/a[1].n-b[1].right/b[1].n)){
   const x=add(h,'section');add(x,'b',s+' · '+pct(g.right,g.n)+' ('+g.right+'/'+g.n+')')
   if(g.timed)add(x,'div',Math.round(g.seconds/g.timed)+' s average · '+g.timed+' timed responses');const bar=add(x,'progress');bar.max=g.n;bar.value=g.right
  }
  add(h,'h3','Timed test accuracy · latest 10')
  const chart=row(h);chart.style.cssText='display:flex;align-items:end;gap:4px;flex-wrap:nowrap'
  for(const v of opt.tests.slice(-10)){
   const n=v.r+v.w,x=add(chart,'div');x.style.cssText='flex:1;min-width:0;text-align:center;font-size:11px'
   x.title=v.date;add(x,'span',pct(v.r,n));add(x,'div').style.cssText='background:#158777;border-radius:5px 5px 0 0;height:'+Math.max(2,n?100*v.r/n:0)+'px'
  }
  add(h,'p',opt.tests.length?'Oldest to newest. Accuracy excludes skipped questions.':'No timed results recorded.')
 }
 function analytics(){
  report();
  const r=row(h);metric(r,'Latest accuracy',pct(graded.length-wrong.length,graded.length));metric(r,'Correct guesses',graded.filter(q=>q.lucky).length);
  metric(r,'Repeated errors',opt.questions.filter(q=>q.repeat).length);metric(r,'Confident errors',graded.filter(q=>q.sureWrong).length);
  add(h,'h3','Most recent timed tests');
  if(!opt.tests.length)add(h,'p','Submit a timed test to start comparing scores.');
  for(const t of opt.tests.slice(-10).reverse()){
   const item=add(h,'section'),total=t.r+t.w;
   add(item,'b',t.date+' · '+pct(t.r,total)+' attempted accuracy');
   add(item,'div',t.r+' correct · '+t.w+' wrong · '+t.skip+' skipped'+(Number.isFinite(t.loss)?' · '+t.loss.toFixed(2)+' marks lost to penalties':''));
   const bar=add(item,'progress');bar.max=Math.max(1,total);bar.value=t.r
  }
 }
 function milestones(){
  add(h,'p','These milestones reflect saved work on this device.');
  for(const [title,n,target] of [['First chapter',opt.completed,1],['Ten chapters',opt.completed,10],['100 graded questions',graded.length,100],['500 correct answers in latest results',graded.length-wrong.length,500],['Five timed tests',opt.tests.length,5]]){
   const item=add(h,'section');add(item,'b',(n>=target?'✓ ':'')+title+' · '+n+' / '+target);const bar=add(item,'progress');bar.max=target;bar.value=Math.min(n,target)
  }
 }
 function preferences(){
  add(h,'h3','Reading palette');const r=row(h);
  for(const theme of ['Standard','Sepia','AMOLED'])btn(r,theme,()=>{if(save(ns+'theme',theme))palette(opt.name)});
  add(h,'p','Themes change the page around your notes. PDF colours are controlled separately.');
  add(h,'h3','Browser storage');
  const status=add(h,'p','Storage estimate unavailable.');
  navigator.storage?.estimate?.().then(v=>status.textContent=(v.usage/1048576).toFixed(1)+' MB used on this site · '+Math.floor(v.quota/1048576)+' MB browser quota').catch(()=>{});
  if(opt.offline)btn(h,'Offline manager',()=>{d.close();opt.offline()});
  if(opt.download)opt.download(h)
 }
 function draft(){
  add(h,'h3','Live classes · setup required');
  add(h,'p','Google sign-in, approved batches and cloud sync are not connected. Plan a class on this device or save a calendar draft. No invitations are sent and nothing is published.');
  const form=add(h,'form'),topic=add(form,'input');topic.placeholder='Class topic';topic.required=true;topic.maxLength=120;
  const r=row(form),start=add(r,'input'),duration=add(r,'input');
  start.type='datetime-local';start.required=true;start.setAttribute('aria-label','Start in IST');
  duration.type='number';duration.min=1;duration.max=480;duration.value=40;duration.required=true;duration.setAttribute('aria-label','Duration in minutes');
  add(r,'span','IST · minutes');
  add(form,'button','Save local draft').type='submit';
  const list=add(h,'div'),key=ns+'classDrafts';
  function download(entry){
   const utc=ms=>new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
   const title=entry.topic.replace(/[\r\n]/g,' ').replace(/[\\,;]/g,x=>'\\'+x);
   const file=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Priyadarshi Edutech//Class planner//EN','BEGIN:VEVENT','UID:'+entry.id+'@priyadarshi-edutech','DTSTAMP:'+utc(Date.now()),'DTSTART:'+utc(entry.start),'DTEND:'+utc(entry.end),'STATUS:TENTATIVE','SUMMARY:'+opt.name+' draft - '+title,'END:VEVENT','END:VCALENDAR',''].join('\r\n');
   const a=document.createElement('a');a.download='class-draft.ics';a.href=URL.createObjectURL(new Blob([file],{type:'text/calendar;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
  }
  function draw(){
   list.replaceChildren();
   for(const item of read(key,[]).sort((a,b)=>a.start-b.start)){
    const card=add(list,'section');add(card,'b',item.topic);add(card,'p',new Date(item.start).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' IST · '+(item.end-item.start)/60000+' min · draft');
    const bar=row(card);btn(bar,'Calendar file',()=>download(item));
    btn(bar,'Remove draft',()=>{if(confirm('Remove this local draft?')&&save(key,read(key,[]).filter(x=>x.id!==item.id)))draw()})
   }
  }
  form.onsubmit=e=>{
   e.preventDefault();
   const t=Date.parse(start.value+'+05:30'),end=t+60000*duration.valueAsNumber,items=read(key,[]);
   if(!Number.isFinite(end)||!topic.value.trim()||/https?:\/\//i.test(topic.value))return alert('Enter a topic without a meeting link and a valid start time.');
   if(items.some(x=>t<x.end&&x.start<end))return alert('This time overlaps another draft.');
   if(save(key,[...items,{id:crypto.randomUUID(),topic:topic.value.trim(),start:t,end}])){form.reset();draw()}
  };
  draw()
 }

 function tab(label,fn){
  const b=btn(tabs,label,()=>{for(const x of tabs.children)x.setAttribute('aria-pressed',String(x===b));h.replaceChildren();fn();d.scrollTop=0});return b
 }
 const first=tab('Strategy',strategy);tab('Smart revision',revision);tab('Analytics',analytics);tab('My notebook',()=>notebook(h,ns));tab('Milestones',milestones);tab('Theme & storage',preferences);tab('Live classes',draft);first.click()
}
export function palette(name){
 let style=document.getElementById('studyPalette');
 if(!style){style=add(document.head,'style');style.id='studyPalette'}
 const mode=read('pe.v5.'+name+'.theme','Standard');
 style.textContent=mode==='Standard'?'':'html body,html body.dark{'+(mode==='Sepia'?'--bg:#f4ead6;--paper:#fff8e8;--ink:#402c1a;--muted:#765635;--line:#d8c5a2;--blue:#27549c;color-scheme:light':'--bg:#000;--paper:#080b10;--ink:#f2f6ff;--muted:#c1cee0;--line:#34435b;--blue:#70b4ff;color-scheme:dark')+';background:var(--bg);color:var(--ink)}'
}
