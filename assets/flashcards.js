// Cards are projections of the source records. Only review state is persisted.
const add=(host,tag,text='',cls='')=>{
 const node=document.createElement(tag);node.className=cls;node.textContent=text;host.append(node);return node
};
function button(host,text,fn,cls=''){
 const b=add(host,'button',text,cls);b.type='button';b.onclick=fn;return b
}
function select(host,label,values,initial){
 const s=add(host,'select');s.setAttribute('aria-label',label);s.title=label;
 values.forEach(v=>s.add(new Option(v,v)));s.value=initial;return s
}
const style=add(document.head,'style');
style.textContent=`
dialog.fc5{--fc-bg:#f3f6fc;--fc-paper:#fff;--fc-ink:#14294a;--fc-muted:#536785;--fc-edge:#d5deec;--fc-accent:#1857c9;width:min(780px,96vw);padding:clamp(12px,2vw,24px);max-height:94dvh;box-sizing:border-box;border:1px solid var(--fc-edge);background:var(--fc-bg);color:var(--fc-ink);border-radius:20px;box-shadow:0 18px 80px #001a3940;font:16px/1.5 system-ui,sans-serif;text-align:left;overflow-wrap:anywhere;overscroll-behavior:contain}
.fc5::backdrop{background:#051735aa}
body.dark .fc5,html.dark .fc5,[data-theme=dark] .fc5,.fc5.fc-dark{--fc-bg:#101d33;--fc-paper:#192c47;--fc-ink:#f2f6ff;--fc-muted:#bbcee7;--fc-edge:#395371;--fc-accent:#8bc2ff;color-scheme:dark}
.fc5 .fc-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.fc5 .fc-row>*{min-width:0;max-width:100%}
.fc5 .fc-push{margin-left:auto}
.fc5 h2{font:bold 22px/1.3 system-ui;margin:0;color:inherit}
.fc5 :is(button,select,input){position:static;display:block;box-sizing:border-box;min-height:42px;padding:8px 12px;font:600 14px/1.4 system-ui;background:var(--fc-paper);color:var(--fc-ink);border-radius:10px;border:1px solid var(--fc-edge);width:auto;cursor:pointer}
.fc5 button:disabled{opacity:.5;cursor:default}
.fc5 button:not(:disabled):hover{border-color:var(--fc-accent)}
.fc5 :is(input,select){flex:1 1 155px}
.fc5 input{font-size:16px;cursor:text}
.fc5 .fc-card{background:var(--fc-paper);border:1px solid var(--fc-edge);padding:clamp(14px,3vw,26px);border-radius:15px;margin-bottom:12px}
.fc5 .fc-tag{font:700 12px/1.5 system-ui;color:var(--fc-accent);letter-spacing:.04em}
.fc5 .fc-q{font:650 clamp(18px,2.3vw,23px)/1.5 system-ui;margin:14px 0;white-space:pre-wrap;color:inherit}
.fc5 .fc-options{margin:10px 0;display:grid;gap:5px}
.fc5 .fc-options div{padding:7px 10px;border-radius:8px;background:var(--fc-bg);white-space:pre-wrap}
.fc5 .fc-answer{border-top:1px solid var(--fc-edge);padding-top:16px;margin-top:16px;white-space:pre-wrap}
.fc5 .fc-answer strong{color:var(--fc-accent);display:block;font-size:18px;margin-bottom:6px}
.fc5 .fc-answer :is(img,canvas){width:100%;height:auto}
.fc5 .fc-main{background:#1857c9;border-color:#1857c9;color:white;flex:1}
.fc5 .fc-again{background:#ffead3;color:#743600;border-color:#f8c79f}
.fc5 .fc-known{background:#08745b;color:white;border-color:#08745b}
.fc5 .fc-foot{font-size:13px;color:var(--fc-muted);margin:6px 0}
.fc5 .fc-bar{height:5px;background:var(--fc-edge);margin:6px 0 14px;border-radius:6px;overflow:hidden}
.fc5 .fc-bar i{height:100%;display:block;background:#14ad90}
@media(max-width:580px){.fc5 :is(input,select){flex:1 1 42%;width:45%;padding:7px}.fc5 button{font-size:13px;padding:8px}.fc5 .fc-row{gap:5px}.fc5 .fc-actions button{flex:1}}
`;
const row=h=>add(h,'div','','fc-row');
export function clean(s){return String(s??'').replace(/^\s*(?:[•◦▪]|o(?=\s))\s*/,'').replace(/\s+/g,' ').trim()}
// Prefer term/definition or formula pairs; otherwise ask for a missing source phrase.
export function recall(line){
 const text=clean(line),m=text.match(/^(.{2,90}?)(?:\s*:\s+|\s+[—–=]\s+)(.{2,})$/u);
 if(m&&!/^(?:\d+|answer|note|example|remember|exam tip|exam distinction|solution|important|definition|key point|when .*)$/i.test(m[1]))return {front:m[1],answer:m[2]};
 const words=text.split(' ');
 if(words.length<3)return {front:'Recall the missing term · '+text.slice(0,1)+'…',answer:text};
 const fact=words.findIndex((w,i)=>i>0&&/\d/.test(w));
 const start=fact>=0?fact:Math.max(1,Math.floor(words.length*.6));
 const missing=words.splice(start,fact>=0?1:Math.min(4,Math.ceil(words.length/3)),'_____');
 return {front:words.join(' '),answer:missing.join(' '),detail:text}
}
export function mcq(q,options,answer,detail,warning=''){
 const opts=Object.entries(options),found=opts.find(([k])=>k===String(answer));
 return {front:q,options:opts.map(([k,v])=>k+'. '+v),answer:found?found[0]+'. '+found[1]:'No confirmed single answer',detail,warning}
}
export function indexed(q,o,k,e){
 return mcq(q,Object.fromEntries(o.map((v,i)=>['ABCDE'[i],v])),'ABCDE'[k],e)
}
function date(n=0){
 const d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
const intervals=[1,3,7,15,30];
const readLocal=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
function saveLocal(key,value){
 try{localStorage.setItem(key,JSON.stringify(value));return true}
 catch{alert('Storage unavailable. Copy your text before leaving.');return false}
}
function panel(title){
 const box=add(document.body,'dialog','','fc5 fc-extra');box.addEventListener('keydown',e=>e.stopPropagation());
 const bar=row(box);add(bar,'h2',title);button(bar,'Close',()=>box.close(),'fc-push');
 box.onclose=()=>box.remove();box.showModal();return box
}
function input(host,label,value,tag='input'){
 const labelEl=add(host,'label',label,'fc-foot');labelEl.style.display='block';
 const el=add(labelEl,tag);el.value=value;el.setAttribute('aria-label',label);return el
}
const personalKey=name=>'pe.v4.cards.mine.'+name;
export function createCard(name,initial={},after){
 const storage=personalKey(name),box=panel(initial.id?'Edit flashcard':'New flashcard');
 const group=input(box,'Subject',initial.group||'My notes');
 const front=input(box,'Question',initial.front||'','textarea');
 const back=input(box,'Answer',initial.answer||'','textarea');
 const note=add(box,'p','Stored in My cards on this device.','fc-foot');
 const buttons=row(box);
 button(buttons,'Save card',()=>{
  if(!group.value.trim()||!front.value.trim()||!back.value.trim()){note.textContent='Fill in the subject, question and answer.';return}
  const cards=readLocal(storage,[]),card={id:initial.id||crypto.randomUUID(),group:group.value.trim(),front:front.value.trim(),answer:back.value.trim(),part:initial.part||'Personal',picture:initial.picture};
  const i=cards.findIndex(x=>x.id===card.id);
  if(i<0)cards.unshift(card);else cards[i]=card;
  if(saveLocal(storage,cards)){box.close();after?.(card)}
 },'fc-main');
 if(initial.id)button(buttons,'Delete',()=>{
  if(confirm('Delete this personal card?')&&saveLocal(storage,readLocal(storage,[]).filter(x=>x.id!==initial.id))){box.close();after?.()}
 });
 front.focus()
}
function quiz(cards){
 const box=panel('Quick test'),queue=[];
 const indices=cards.map((_,j)=>j);
 while(indices.length&&queue.length<10){
  const j=Math.floor(Math.random()*indices.length),x=cards[indices[j]];
  indices[j]=indices.at(-1);indices.pop();const v=x.get();
  if(!v.reference&&!v.image&&v.front&&v.answer)queue.push({...v,title:x.group+' · '+x.part})
 }
 if(!queue.length){add(box,'p','No eligible text cards here. Select another collection or clear filters.');return}
 const main=add(box,'div'),missed=[];
 let i=0;
 function step(){
  main.replaceChildren();
  if(i===queue.length){
   add(main,'h2',(i-missed.length)+' / '+i+' correct');
   add(main,'p','Practice only. Flashcard ratings and exam scores are unchanged.');
   for(const q of missed){const r=add(main,'div','','fc-card');add(r,'strong',q.front);add(r,'p',q.answer)}
   return
  }
  const q=queue[i],card=add(main,'div','','fc-card');
  add(card,'small',(i+1)+' / '+queue.length+' · '+q.title,'fc-tag');add(card,'p',q.front,'fc-q');
  const area=add(card,'div');
  function check(choice){
   area.replaceChildren();
   add(area,'strong',q.answer,'fc-answer');if(q.detail)add(area,'p',q.detail);
   function score(correct){if(!correct)missed.push(q);i++;step()}
   const bar=row(area);
   if(choice===null){button(bar,'Missed',()=>score(false),'fc-again');button(bar,'I knew it',()=>score(true),'fc-known')}
   else{
    const ok=choice===q.answer;
    add(bar,'b',ok?'Correct':'Incorrect');button(bar,i===queue.length-1?'Results':'Next',()=>score(ok),'fc-main')
   }
  }
  if(q.options?.includes(q.answer)){for(const opt of q.options)button(area,opt,()=>check(opt),'fc-choice')}
  else{input(area,'Your answer (self-check)','','textarea');button(area,'Check answer',()=>check(null),'fc-main')}
 }
 step()
}
function printCards(deck){
 const dlg=panel('Print / Save PDF');
 add(dlg,'p','Print a range of up to 200 filtered cards at a time. Image-only pages use their page reference.');
 const from=input(dlg,'First card','1'),to=input(dlg,'Last card',String(Math.min(200,deck.length)));
 for(const x of [from,to]){x.type='number';x.min=1;x.max=deck.length}
 const message=add(dlg,'p','','fc-foot');
 button(dlg,'Open print view',()=>{
  const a=from.valueAsNumber,b=to.valueAsNumber;
  if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<a||b>deck.length||b-a>=200){message.textContent='Choose an inclusive range within 1–'+deck.length+' (maximum 200).';return}
  const win=window.open('','_blank');if(!win){message.textContent='Allow a print window to continue.';return}
  win.opener=null;
  const doc=win.document;doc.title='Priyadarshi Edutech · Flashcards';
  add(doc.head,'style','body{font:15px/1.55 system-ui;color:#162e4a}article{break-inside:avoid;border:1px solid #cbd7e6;border-radius:10px;padding:12px;margin-bottom:10px;white-space:pre-wrap;overflow-wrap:anywhere}strong{display:block;color:#015e54;border-top:1px dashed #aabbcc;padding-top:9px}');
  add(doc.body,'h2',doc.title);
  deck.slice(a-1,b).forEach((x,k)=>{
   const v=x.get(),card=add(doc.body,'article');
   add(card,'small',[a+k,x.group,x.part,x.label,v.warning].filter(Boolean).join(' · '));
   add(card,'p',v.front);if(v.options)add(card,'p',v.options.join('\n'));
   add(card,'strong',v.answer);if(v.detail)add(card,'div',v.detail)
  });
  dlg.close();win.focus();(window.peWatermark?.printMark(win.document),win.print())
 },'fc-main')
}
style.textContent+=`
.fc5 .fc-tools{margin:6px 0 12px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.fc5 .fc-tools button{font-size:13px;padding:6px 9px;min-height:38px}
.fc5 .fc-progress{background:var(--fc-paper);padding:9px 12px;border-radius:10px;margin-bottom:8px;display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:600;color:var(--fc-accent)}
.fc5 .fc-card{touch-action:pan-y pinch-zoom;cursor:pointer}
.fc5 .fc-choice{display:block;text-align:left;width:100%;margin:6px 0;white-space:pre-wrap}
.fc5.fc-extra label>:is(textarea,input){display:block;width:100%;margin:5px 0 12px;box-sizing:border-box;border-radius:9px;color:inherit;background:var(--fc-paper);border:1px solid var(--fc-edge);font:16px/1.45 system-ui;padding:10px}
.fc5.fc-extra textarea{min-height:90px;resize:vertical}
.fc5.fc-extra .fc-card{cursor:auto}
.fc5 .fc-answer strong{overflow-wrap:anywhere}
@media(prefers-reduced-motion:no-preference){.fc5 .fc-turn{animation:fcTurn .28s ease-out}@keyframes fcTurn{from{transform:perspective(850px) rotateY(-78deg);opacity:.25}to{transform:perspective(850px) rotateY(0);opacity:1}}}
`;

export function open({name,collections,initial,subject,chapter}){
 if(document.querySelector('dialog.fc5'))return;
 const d=add(document.body,'dialog','','fc5');
 d.setAttribute('aria-label','Flashcards');d.onclose=()=>d.remove();
 const top=row(d);add(top,'h2','Flashcards');add(top,'small',name,'fc-foot');button(top,'Close',()=>d.close(),'fc-push');
 collections={...collections,'My cards':()=>readLocal(personalKey(name),[]).map(c=>({...c,personal:c,get:()=>({...c,image:c.picture?host=>{const img=add(host,'img');img.alt='Clipped source';img.src=c.picture}:null})}))};
 const fields=row(d),source=select(fields,'Collection',Object.keys(collections),initial||Object.keys(collections)[0]);
 const group=select(fields,'Subject',[],''),part=select(fields,'Chapter or topic',[],'');
 const find=row(d),search=add(find,'input');search.type='search';search.placeholder='Search this deck';search.setAttribute('aria-label','Search flashcards');
 const filter=select(find,'Review status',['All cards','New','Due','Again','Known','Starred','Difficult'],'All cards');
 const shuffle=button(find,'Shuffle',()=>{for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}pos=0;render()});
 const tools=add(d,'div','','fc-tools'),progress=add(d,'div','','fc-progress');
 const goalKey='pe.v4.cards.goal.'+name,logKey='pe.v4.cards.day.'+name;
 let goal=readLocal(goalKey,20);
 function openPersonal(){
  source.value='My cards';source.onchange()
 }
 button(tools,'+ New card',()=>createCard(name,{group:group.value||'My notes',part:part.value||'Personal'},openPersonal));
 const test=button(tools,'Quick test',()=>quiz(deck));
 const print=button(tools,'Print / PDF',()=>printCards(deck));
 button(tools,'Daily goal',()=>{
  const box=panel('Daily goal'),num=input(box,'Distinct cards per day',goal);num.type='number';num.min=1;num.max=5000;
  button(box,'Save goal',()=>{if(!num.value||!num.reportValidity())return;if(saveLocal(goalKey,num.valueAsNumber)){goal=num.valueAsNumber;box.close();render()}},'fc-main')
 });
 button(tools,'Mastery',()=>{
  const box=panel('Subject mastery'),groups=new Map();
  add(box,'p','Known cards as a share of rateable cards in '+source.value+'. Reference cards are excluded.','fc-foot');
  for(const x of all){
   if(x.get().reference)continue;
   const g=groups.get(x.group)||[0,0];g[0]++;if(saved(x).grade==='known')g[1]++;groups.set(x.group,g)
  }
  for(const [s,[n,k]] of groups){
   const percent=Math.round(100*k/n);
   add(box,'strong',s+' · '+k+' / '+n+' · '+percent+'%');add(add(box,'div','','fc-bar'),'i').style.width=percent+'%'
  }
 });
 function daily(id){
  let log=readLocal(logKey,{});if(log.day!==date())log={day:date(),ids:{}};
  if(id!=null){log.ids[JSON.stringify([source.value,id])]=1;saveLocal(logKey,log)}
  return Object.keys(log.ids).length
 }

 const info=add(d,'div','','fc-foot'),bar=add(add(d,'div','','fc-bar'),'i'),stage=add(d,'section'),msg=add(d,'div','','fc-foot');
 msg.setAttribute('role','status');
 add(d,'div','Tap to flip · After reveal, swipe left for Again or right for Known. Difficult = marked Again twice. Saved on this device.','fc-foot');
 let all=[],deck=[],pos=0,ratings={},storage='',timer,show=false;
 const saved=x=>ratings[x.id]||{};
 function store(){
  try{localStorage.setItem(storage,JSON.stringify(ratings));return true}catch{msg.textContent='Storage unavailable. Changes are temporary.';return false}
 }
 function fill(s,first,values,choice){
  s.replaceChildren(new Option(first,''));for(const v of new Set(values))if(v)s.add(new Option(v,v));
  s.value=choice||'';if(s.selectedIndex<0)s.selectedIndex=0
 }
 function load(){
  storage='pe.v4.cards.'+name+'.'+source.value;
  try{ratings=JSON.parse(localStorage.getItem(storage))||{}}catch{ratings={}}
  all=collections[source.value]();
  fill(group,'All subjects',all.map(x=>x.group),subject);subject=null;topics()
 }
 function topics(){
  fill(part,'All chapters / topics',all.filter(x=>!group.value||group.value===x.group).map(x=>x.part),chapter);
  chapter=null;refresh()
 }
 function refresh(){
  clearTimeout(timer);
  const dayNow=date(),term=search.value.toLowerCase().trim();
  deck=all.filter(x=>{
   if(group.value&&group.value!==x.group||part.value&&part.value!==x.part)return false;
   const r=saved(x);if(![true,!r.grade,r.due&&r.due<=dayNow,r.grade==='again',r.grade==='known',r.star,r.lapses>=2][filter.selectedIndex])return false;
   if(!term)return true;
   const v=x.get();return [x.group,x.part,x.label,v.front,v.answer,v.detail,...(v.options||[])].join(' ').toLowerCase().includes(term)
  });
  pos=0;msg.textContent='';render()
 }
 function advance(n){if(pos+n>=0&&pos+n<deck.length){pos+=n;render()}}
 function render(){
  if(d.open&&document.activeElement!==search)d.focus({preventScroll:true});
  show=false;stage.replaceChildren();shuffle.disabled=deck.length<2;
  const now=date(),x=deck[pos],length=deck.length,reviewed=deck.reduce((n,c)=>n+Number(!!saved(c).grade),0);
  info.textContent=(x?(pos+1)+' / ':'')+length+' cards · '+reviewed+' reviewed · '+deck.filter(c=>saved(c).due<=now).length+' due';
  bar.style.width=(length?100*reviewed/length:0)+'%';
  progress.replaceChildren();add(progress,'span','Today · '+daily()+' / '+goal);add(progress,'span','Known · '+deck.filter(c=>saved(c).grade==='known').length+' / '+length);
  test.disabled=print.disabled=!length;
  if(!x){add(stage,'p','No cards match these filters.');button(stage,'Show all cards',()=>{search.value='';filter.selectedIndex=0;group.selectedIndex=0;topics()});return}
  const v=x.get(),r=saved(x),card=add(stage,'article','','fc-card'),title=row(card);
  add(title,'span',x.group+' · '+x.part,'fc-tag');
  const star=button(title,r.star?'★ Saved':'☆ Save',()=>{r.star=!r.star;ratings[x.id]=r;store();star.textContent=r.star?'★ Saved':'☆ Save';star.setAttribute('aria-pressed',String(!!r.star));if(filter.value==='Starred'&&!r.star)refresh()},'fc-push');
  star.setAttribute('aria-pressed',String(!!r.star));
  add(card,'div',[x.label,r.grade&&r.grade==='known'?'Known':r.grade==='again'?'Again':'',r.due?'Review '+r.due:''].filter(Boolean).join(' · '),'fc-foot');
  if(v.warning)add(card,'div',v.warning,'fc-foot');
  add(card,'div',v.front,'fc-q');
  if(v.options){const list=add(card,'div','','fc-options');for(const o of v.options)add(list,'div',o)}
  const actions=add(stage,'div','','fc-row fc-actions');
  button(actions,'← Prev',()=>advance(-1)).disabled=!pos;
  const flip=button(actions,'Reveal answer',()=>{
   if(show){render();return}
   card.classList.add('fc-turn');show=true;flip.textContent='Hide answer';
   const back=add(card,'div','','fc-answer');back.setAttribute('aria-live','polite');
   add(back,'strong',v.answer);if(v.detail&&v.detail!==v.answer)add(back,'div',v.detail);
   if(v.image)v.image(back);
   const rate=row(stage);
   if(!v.reference){
    button(rate,'Again · 1d',()=>grade(false),'fc-again');
    button(rate,'Known · '+intervals[Math.min((r.step??-1)+1,4)]+'d',()=>grade(true),'fc-known')
   }else add(rate,'small','Reference only · no rating');
   if(x.go)button(rate,'Open source',()=>{d.close();x.go()});
   if(rate.getBoundingClientRect().bottom>d.getBoundingClientRect().bottom)back.scrollIntoView({block:'start'})
  },'fc-main');
  button(actions,'Next →',()=>advance(1)).disabled=pos===length-1;
  let startTouch,suppress=0;
  card.addEventListener('touchstart',e=>{
   const p=e.touches[0];startTouch=e.touches.length===1&&!e.target.closest('button')?[p.clientX,p.clientY]:null
  },{passive:true});
  card.addEventListener('touchend',e=>{
   if(!startTouch)return;
   const p=e.changedTouches[0],dx=p.clientX-startTouch[0],dy=p.clientY-startTouch[1];startTouch=null;
   if(Math.abs(dx)<65||Math.abs(dx)<Math.abs(dy)*1.7)return;
   suppress=Date.now()+450;
   if(!show){flip.click();return}
   if(!v.reference)grade(dx>0)
  },{passive:true});
  card.onclick=e=>{
   if(Date.now()<suppress||e.target.closest('button,a,input')||getSelection()?.toString().trim())return;
   flip.click()
  };
  if(x.personal)button(title,'Edit',()=>createCard(name,x.personal,openPersonal));
  function grade(known){
   if(!card.isConnected||v.reference||!show)return;
   if(!known)r.lapses=(r.lapses||0)+1;
   daily(x.id);
   r.grade=known?'known':'again';r.step=known?Math.min((r.step??-1)+1,4):-1;
   r.due=date(known?intervals[r.step]:1);ratings[x.id]=r;
   const last=pos===deck.length-1;
   const ok=store();
   if(['New','Due','Known','Again'].includes(filter.value)){
    const old=pos;refresh();pos=Math.min(old,Math.max(deck.length-1,0))
   }else if(!last)pos++;
   msg.textContent=ok?(last?'End of deck · ':'')+'Review on '+r.due:'Storage unavailable. Changes are temporary.';
   render()
  }
  if(d.scrollTop) d.scrollTop=0
 }
 source.onchange=()=>{search.value='';filter.selectedIndex=0;load()};group.onchange=topics;part.onchange=filter.onchange=refresh;
 search.oninput=()=>{clearTimeout(timer);timer=setTimeout(refresh,160)};
 d.addEventListener('keydown',e=>{
  e.stopPropagation();if(e.target.matches('input,select,textarea')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();advance(e.key==='ArrowRight'?1:-1)}
  if(e.code==='Space'&&(!e.target.matches('button')||e.target.matches('.fc-main'))){e.preventDefault();stage.querySelector('.fc-main')?.click()}
 });
 d.addEventListener('close',()=>clearTimeout(timer));d.showModal();load();d.tabIndex=-1;d.focus()
}
