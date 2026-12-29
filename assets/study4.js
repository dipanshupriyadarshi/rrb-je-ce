// Loaded only when the learner opens a study tool.
(()=>{
'use strict';
function add(h,t,text='',cls=''){
 const x=document.createElement(t);x.textContent=text;x.className=cls;h.append(x);return x
}
function button(h,label,action,cls=''){
 const b=add(h,'button',label,cls);b.type='button';b.onclick=action;return b
}
const line=h=>add(h,'div','','s4line');
const style=add(document.head,'style');
style.textContent=`
.s4dialog,.s4pad{color:var(--ink,#17243b);background:var(--paper,#fff);border:1px solid var(--line,#d5deeb);border-radius:16px;padding:16px;box-sizing:border-box;overflow-wrap:anywhere}
.s4dialog{width:min(860px,96vw);max-height:90dvh;padding:0 18px 18px;box-shadow:0 20px 70px #0003}
.s4dialog::backdrop{background:#05172b99}
.s4dialog .s4head{position:sticky;top:0;z-index:2;padding:14px 0 10px;background:inherit;justify-content:space-between}
.s4dialog h2,.s4pad h3{margin:0;font-size:1.23rem}
.s4line{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin:5px 0}
.s4line>*{min-width:0;max-width:100%}
.s4dialog :is(input,select),.s4pad textarea,.s4pad input{background:var(--bg,#f2f5fa);color:inherit;border:1px solid var(--line,#ced7e2);border-radius:8px;padding:10px;font:inherit;box-sizing:border-box}
.s4dialog input{flex:1 1 180px}
.s4dialog button,.s4pad button{min-height:40px;font-size:14px}
.s4dialog .s4active,.s4pad .s4active{background:#1551c4;color:white;border-color:#1551c4}
.s4entry{border-top:1px solid var(--line,#cad5e4);padding:13px 0;display:grid;gap:5px}
.s4entry p{white-space:pre-wrap;margin:0;line-height:1.55}
.s4entry small,.s4pad small,.s4dialog small{color:inherit;opacity:.85}
.s4bar{height:6px;border-radius:6px;background:#8395b329;overflow:hidden}
.s4bar i{background:#128477;height:100%;display:block}
.s4dual{display:grid!important;grid-template-columns:minmax(0,1fr) var(--padwidth,31%);gap:10px;align-items:start}
.s4dual>*{min-width:0}
.s4pad{position:sticky;top:8px;max-height:92dvh;overflow:auto;padding:12px}
.s4pad textarea{width:100%;min-height:32dvh;resize:vertical;margin:10px 0 4px;font-size:16px}
.s4pad input[type=range]{width:100%;padding:2px}
.s4pad canvas{background:white;border:1px solid #aabacf;width:100%;touch-action:none;display:block;border-radius:8px;margin-block:6px}
.s4pad summary{cursor:pointer;padding:10px 0;font-weight:700}
.s4pad .s4calc{width:100%;font-size:16px}
body.dark .s4dialog,body.dark .s4pad,body[data-theme=dark] :is(.s4dialog,.s4pad){background:#14233a;color:#edf4ff;--bg:#0c1a30}
@media(max-width:940px){
 .s4dual{display:flex!important;flex-direction:column;align-items:stretch}
 .s4dual .s4pad{order:-1;position:static;max-height:46dvh}
 .s4pad textarea{min-height:100px}
 .s4pad input[type=range]{display:none}
}
@media print{.s4pad{display:none}.s4dual{display:block!important}}
`;
function workspace(target,opt){
 if(target.closest('.s4dual'))return;
 const wrap=document.createElement('div');wrap.className='s4dual';target.before(wrap);wrap.append(target);
 const pad=add(wrap,'aside','','s4pad'),top=line(pad);
 add(top,'h3','Study workspace');
 button(top,'Close',()=>{wrap.before(target);wrap.remove();opt.close?.()});
 const name=add(pad,'small',opt.name),width=add(pad,'input');width.type='range';width.min=25;width.max=55;width.value=33;
 width.setAttribute('aria-label','Notebook width');width.oninput=()=>wrap.style.setProperty('--padwidth',width.value+'%');
 const text=add(pad,'textarea');text.setAttribute('aria-label','Workspace notes');text.placeholder='Key idea, formula or a question to revisit…';text.value=opt.value;
 const status=add(pad,'small','Notes save on this device');status.role='status';
 text.oninput=()=>status.textContent=opt.save(text.value)?'Saved on this device':'Not saved. Copy your notes before leaving.';
 const row=line(pad);
 button(row,'Revision book',opt.book,'s4active');
 if(opt.practice)button(row,'Practice chapter',opt.practice);
 const calc=add(pad,'details');add(calc,'summary','Calculator');
 const field=add(calc,'input','','s4calc');field.placeholder='e.g. (24 + 6) × 3';field.setAttribute('aria-label','Calculation');
 const out=add(calc,'output');
 function calculate(){
  const s=field.value.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').trim();
  let i=0;
  const peek=()=>{while(/\s/.test(s[i]||''))i++;return s[i]};
  function atom(){
   const op=peek();
   if(op==='-'||op==='+'){i++;return (op==='-'?-1:1)*atom()}
   if(op==='('){i++;const v=sum();if(peek()!==')')throw Error();i++;return v}
   const n=s.slice(i).match(/^(?:\d+\.?\d*|\.\d+)/);if(!n)throw Error();i+=n[0].length;return +n[0]
  }
  function product(){let x=atom();while(['*','/'].includes(peek())){const op=s[i++],y=atom();x=op==='*'?x*y:x/y}return x}
  function sum(){let x=product();while(['+','-'].includes(peek())){const op=s[i++],y=product();x=op==='+'?x+y:x-y}return x}
  try{if(s.length>160)throw Error();const v=sum();if(peek()||!Number.isFinite(v))throw Error();out.textContent=' = '+Number(v.toPrecision(12))}catch{out.textContent=' Check expression or divisor'}
 }
 button(calc,'Calculate',calculate);field.onkeydown=e=>{if(e.key==='Enter')calculate()};
 const rough=add(pad,'details');add(rough,'summary','Rough sheet · temporary');
 const cv=add(rough,'canvas');cv.width=700;cv.height=500;const ctx=cv.getContext('2d');ctx.strokeStyle='#16459d';ctx.lineWidth=4;ctx.lineCap='round';
 function point(e){const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...point(e))};
 cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId)){ctx.lineTo(...point(e));ctx.stroke()}};
 button(rough,'Clear rough sheet',()=>ctx.clearRect(0,0,700,500));
 wrap.scrollIntoView({block:'start'});
 return (title,value)=>{name.textContent=title;text.value=value;status.textContent='Notes save on this device'}
}
function printBook(entries){
 const w=window.open('','_blank');if(!w){alert('Allow a print window to save your revision book.');return}
 w.opener=null;const doc=w.document;doc.title='Priyadarshi Edutech · Revision book';
 add(doc.head,'style','body{font:16px/1.6 system-ui;max-width:780px;margin:auto}p{white-space:pre-wrap;overflow-wrap:anywhere}h3{break-after:avoid;color:#194993;border-top:1px solid #ccc;padding-top:12px}');
 add(doc.body,'h1',doc.title);
 for(const e of entries){add(doc.body,'h3',e.type+' · '+e.title);add(doc.body,'p',e.text)}
 w.focus();(window.peWatermark?.printMark(w.document),w.print())
}
function open(opt,mode='Revision book'){
 const d=add(document.body,'dialog','','s4dialog'),head=add(d,'div','','s4line s4head');
 add(head,'h2',opt.label+' · Study tools');button(head,'Close',()=>d.close());
 const nav=line(d),body=add(d,'section');
 d.onclose=()=>d.remove();d.showModal();
 const tabs=['Revision book','Mistake notebook','PYQ trends'];
 const practice=items=>opt.start(d,items.map(q=>q.id));
 let cache;
 function draw(tab){
  mode=tab;body.replaceChildren();d.scrollTop=0;
  for(const b of nav.children)b.className=b.textContent===mode?'s4active':'';
  const book=mode===tabs[0],trend=mode===tabs[2];
  add(body,'p',book?'Personal notes, saved items and bookmarks on this device. Print the filtered text or save it as a PDF.':trend?opt.hint:'Review incorrect answers and correct guesses. Repeat means at least two recorded errors. A guess counts only when marked.');
  const data=book?opt.entries():(cache??=opt.questions());
  const tools=line(body),search=add(tools,'input');search.type='search';search.placeholder='Search…';search.setAttribute('aria-label','Search study tools');
  function select(label,choices){
   const s=add(tools,'select');s.setAttribute('aria-label',label);
   for(const v of choices)s.add(new Option(v,v));s.onchange=refresh;return s
  }
  const filter=select('Filter',book?['All types',...new Set(data.map(x=>x.type))]:trend?['Most frequent','Most errors','Lowest accuracy']:['All to review','Incorrect','Correct guesses','Repeated errors','Due today','Confident errors']);
  const subject=!book&&select('Subject',['All subjects',...new Set(data.filter(x=>!trend||x.pyq).map(x=>x.subject).sort())]);
  const info=line(body),results=add(body,'div');
  function refresh(){
   const word=search.value.toLowerCase().trim(),f=filter.value;
   info.replaceChildren();results.replaceChildren();
   let items=data.filter(x=>(book?(!filter.selectedIndex||x.type===f):(!subject.selectedIndex||x.subject===subject.value))&&(!word||(x.title+' '+x.text+' '+(x.reason||'')).toLowerCase().includes(word)));
   if(trend){
    const groups=new Map();
    for(const q of items.filter(x=>x.pyq)){if(!groups.has(q.title))groups.set(q.title,[]);groups.get(q.title).push(q)}
    const total=[...groups.values()].reduce((n,a)=>n+a.length,0);
    items=[...groups].map(([title,qs])=>{
     const wrong=qs.filter(q=>q.wrong).length,n=qs.filter(q=>q.graded).length;
     const accuracy=n?Math.round(100*(1-wrong/n)):null;
     return {title,qs,n,wrong,accuracy,text:qs.length+' PYQs · '+(100*qs.length/total).toFixed(1)+'% of selection · '+new Set(qs.map(q=>q.exam)).size+' exam labels · '+n+' graded · '+wrong+' wrong · '+(n?accuracy+'% accuracy':'no attempts')}
    }).sort((a,b)=>(f==='Most errors'?b.wrong-a.wrong:f==='Lowest accuracy'?(a.accuracy??101)-(b.accuracy??101):0)||b.qs.length-a.qs.length);
    add(info,'strong',total+' PYQs · '+items.length+' groups')
   }else if(!book){
    items=items.filter(q=>[q.wrong||q.lucky||q.due,q.wrong,q.lucky,q.repeat,q.due,q.sureWrong][filter.selectedIndex]);
    add(info,'strong',items.length+' questions');
    if(items.length)button(info,'Practice first '+Math.min(20,items.length),()=>practice(items.slice(0,20)),'s4active')
   }else{
    add(info,'strong',items.length+' entries');
    if(items.length)button(info,'Print / Save PDF',()=>printBook(items),'s4active')
   }
   if(!items.length)add(results,'p',book?'No entries here yet. Write a note or bookmark a question.':'No matching questions. Try another filter.');
   const largest=trend?Math.max(1,...items.map(g=>g.qs.length)):1;
   let offset=0;
   function more(){
    for(const e of items.slice(offset,offset+20)){
     const entry=add(results,'article','','s4entry');
     add(entry,'strong',(book?e.type+' · ':'')+e.title);
     if(!book&&!trend)add(entry,'small',[e.wrong?'Incorrect':'',e.lucky?'Correct guess':'',e.repeat?'Repeated error':'',e.due?'Due':'',e.reason].filter(Boolean).join(' · '));
     add(entry,'p',e.text);
     if(trend){const bar=add(entry,'div','','s4bar');add(bar,'i').style.width=100*e.qs.length/largest+'%'}
     const actions=line(entry);
     if(!book&&!trend&&e.wrong&&opt.reason){
      const type=add(actions,'select');type.setAttribute('aria-label','Reason for mistake');
      for(const label of ['Unclassified','Conceptual mistake','Careless error','Elimination mistake','Two close options','Missing fact','Incorrect guess'])type.add(new Option(label,label));
      type.value=e.reason||'Unclassified';
      type.onchange=()=>{if(opt.reason(e.id,type.value)){e.reason=type.value==='Unclassified'?'':type.value;refresh()}else alert('Could not save the reason on this device.')}
     }
     if(e.go)button(actions,'Open source',()=>{d.close();e.go()});
     if(!book||e.id!=null)button(actions,trend?'Practice up to 15':'Practice',()=>practice(trend?e.qs.slice(0,15):[e]))
    }
    offset+=20;if(offset<items.length)button(results,'Show more',e=>{e.currentTarget.remove();more()})
   }
   more()
  }
  search.oninput=refresh;refresh()
 }
 for(const tab of tabs)button(nav,tab,()=>draw(tab));
 draw(mode)
}
window.PEStudy4={open,workspace};
})();
