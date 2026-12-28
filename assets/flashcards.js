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
export function open({name,collections,initial,subject,chapter}){
 if(document.querySelector('dialog.fc5'))return;
 const d=add(document.body,'dialog','','fc5');
 d.setAttribute('aria-label','Flashcards');d.onclose=()=>d.remove();
 const top=row(d);add(top,'h2','Flashcards');add(top,'small',name,'fc-foot');button(top,'Close',()=>d.close(),'fc-push');
 const fields=row(d),source=select(fields,'Collection',Object.keys(collections),initial||Object.keys(collections)[0]);
 const group=select(fields,'Subject',[],''),part=select(fields,'Chapter or topic',[],'');
 const find=row(d),search=add(find,'input');search.type='search';search.placeholder='Search this deck';search.setAttribute('aria-label','Search flashcards');
 const filter=select(find,'Review status',['All cards','New','Due','Again','Known','Starred'],'All cards');
 const shuffle=button(find,'Shuffle',()=>{for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}pos=0;render()});
 const info=add(d,'div','','fc-foot'),bar=add(add(d,'div','','fc-bar'),'i'),stage=add(d,'section'),msg=add(d,'div','','fc-foot');
 msg.setAttribute('role','status');
 add(d,'div','Space to reveal · ← / → to move · Ratings are for revision only. Progress stays on this device.','fc-foot');
 let all=[],deck=[],pos=0,ratings={},storage='',timer,show=false;
 const today=date(),saved=x=>ratings[x.id]||{};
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
  const term=search.value.toLowerCase().trim();
  deck=all.filter(x=>{
   if(group.value&&group.value!==x.group||part.value&&part.value!==x.part)return false;
   const r=saved(x);if(![true,!r.grade,r.due&&r.due<=today,r.grade==='again',r.grade==='known',r.star][filter.selectedIndex])return false;
   if(!term)return true;
   const v=x.get();return [x.group,x.part,x.label,v.front,v.answer,v.detail,...(v.options||[])].join(' ').toLowerCase().includes(term)
  });
  pos=0;msg.textContent='';render()
 }
 function advance(n){if(pos+n>=0&&pos+n<deck.length){pos+=n;render()}}
 function render(){
  if(d.open)d.focus({preventScroll:true});
  show=false;stage.replaceChildren();shuffle.disabled=deck.length<2;
  const x=deck[pos],length=deck.length,reviewed=deck.reduce((n,c)=>n+Number(!!saved(c).grade),0);
  info.textContent=(x?(pos+1)+' / ':'')+length+' cards · '+reviewed+' reviewed · '+deck.filter(c=>saved(c).due<=today).length+' due';
  bar.style.width=(length?100*reviewed/length:0)+'%';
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
   show=true;flip.textContent='Hide answer';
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
  function grade(known){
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
  e.stopPropagation();if(e.target.matches('input,select')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();advance(e.key==='ArrowRight'?1:-1)}
  if(e.code==='Space'&&(!e.target.matches('button')||e.target.matches('.fc-main'))){e.preventDefault();stage.querySelector('.fc-main')?.click()}
 });
 d.addEventListener('close',()=>clearTimeout(timer));d.showModal();load();d.tabIndex=-1;d.focus()
}
