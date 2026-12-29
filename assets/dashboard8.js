const css=`
body:has(.d8-home>pe-inspiration) #peHeader .peInspiration{display:none}
.d8-home>.hero.d8{order:-3}
.d8-home>.mb-home,.d8-home>.pe-rrb-arena{order:-2}
.d8-home{display:flex!important;flex-direction:column;gap:16px!important}
.d8-home>section,.d8-home>.hero,.d8-home>.cards{margin-block:0!important;min-width:0}
.d8-home>[hidden]{display:none!important}
.d8-home>.hero.d8{display:block;padding:clamp(16px,2vw,30px);border-radius:18px;color:white;background:radial-gradient(circle at 84% -115px,transparent 145px,#ffffff10 146px,transparent 148px,transparent 190px,#ffffff10 191px,transparent 193px),linear-gradient(116deg,#102442,#173d69 62%,#095b60);box-shadow:0 6px 18px #12244314}
.d8 .d8-head,.d8-row,.d8-edit,.d8-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.d8 .d8-head{justify-content:space-between;gap:12px}
.d8-head>div:first-child{flex:1 1 340px}
.d8 .d8-head h1{font-size:clamp(21px,2.1vw,34px);letter-spacing:-.025em;color:white;margin:6px 0}
.d8 .d8-head p{font-size:14px;color:#dfebf9;margin:0}
.d8-head small,.d8-head .eyebrow,.d8-row strong{color:#a4f5e2!important;letter-spacing:.09em;text-transform:uppercase;font-weight:700;font-size:11px}
.d8-row{border-top:1px solid #ffffff33;margin-top:18px;padding-top:14px}
.d8-row strong{margin-right:5px}
.d8 button.d8-btn,.d8-dialog button,.d8-bar button{font:inherit;font-weight:600;font-size:14px;cursor:pointer;border-radius:10px;padding:9px 13px;min-height:42px;line-height:1.35;white-space:normal;overflow-wrap:anywhere;background:#ffffff12;border:1px solid #ffffff45;color:white}
.d8 button.d8-btn:hover,.d8-bar button:hover{background:#ffffff28}
.d8 button.d8-main,.d8-dialog button.d8-main{background:#9cf4dc;color:#082f36;border-color:transparent}
.d8 button.d8-main:hover,.d8-dialog button.d8-main:hover{background:#c0ffec}
.d8 button.d8-custom{margin-left:auto}
.d8-dialog{position:fixed;inset:0;margin:auto;box-sizing:border-box;border:none;background:#132943;color:white;padding:0;border-radius:18px;width:min(540px,94vw);max-height:88dvh;overflow:auto;box-shadow:0 18px 80px #0005}
.d8-dialog::backdrop{background:#071527a6}
.d8-edit{padding:18px;align-items:stretch}
.d8-edit h2,.d8-edit h3,.d8-edit p{width:100%;margin:0;color:white}
.d8-edit p{font-size:14px;color:#c6d6ea}
.d8-edit h3{margin:10px 0 2px;font-size:16px}
.d8-edit label{display:flex;align-items:center;flex:1;gap:9px;cursor:pointer;color:white;font-size:14px}
.d8-edit input{width:18px;height:18px;accent-color:#84f2d3}
.d8-edit button[aria-pressed=true]{background:#c5f9eb;color:#10354d}
.d8-edit button:disabled{opacity:.36;cursor:default}
.d8-edit .d8-actions{width:100%}
.d8-head .d8-actions{max-width:100%}
@media(max-width:760px){
body:has(.d8-home) .v3-dock{background:#102442;color:white}
body:has(.d8-home) .v3-dock button{background:#ffffff12;color:white;border-color:#ffffff45;border-radius:10px}
}
.d8-foot{position:sticky;bottom:0;padding:12px 18px;background:#0d2139;display:flex;gap:7px;justify-content:flex-end}
.d8-foot button:first-child{margin-right:auto}
.d8-bar{display:none}
@media(max-width:760px){
.d8-home{gap:12px!important}
.d8 .d8-head>div,.d8 .d8-head>button,.d8-row strong{flex-basis:100%}
.d8 button.d8-custom{margin-left:0}
.d8 .d8-actions button{flex:auto}
.d8-bar{position:fixed;z-index:80;inset:auto 0 0;background:#102442;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:6px 6px calc(6px + env(safe-area-inset-bottom))}
.d8-bar button{font-size:13px;padding:6px 1px;min-height:44px}
.d8-home:has(>.d8-bar){padding-bottom:calc(66px + env(safe-area-inset-bottom))}
}
@media print{.d8-bar,.d8-row,.d8-actions,.d8-dialog{display:none!important}}
`;
function node(tag,cls,text){
 const el=document.createElement(tag);el.className=cls;if(text)el.textContent=text;return el
}
function button(text,action,cls=''){
 const el=node('button','d8-btn '+cls,text);el.type='button';el.onclick=action;return el
}
export function mount(hero,{portal,subjects,actions,nav}){
 if(!hero?.isConnected||hero.classList.contains('d8'))return;
 if(!document.getElementById('dashboard8-style')){
  const style=node('style','',css);style.id='dashboard8-style';document.head.append(style)
 }
 const host=hero.parentElement,key='pe.v8.'+portal;
 const sections=new Map();
 for(const el of host.children){
  if(!el.matches('.v2-dashboard,.p21-overview,.panel,.cards,.pe-rrb-study'))continue;
  const title=el.matches('.cards')?'PYQ subjects':el.querySelector('h2,h3')?.textContent.trim();
  if(title)sections.set(title,el)
 }
 let prefs;
 try{prefs=JSON.parse(localStorage.getItem(key))}catch{}
 function clean(input){
  const list=(a,allowed)=>[...new Set(Array.isArray(a)?a:[])].filter(x=>allowed.includes(x));
  const titles=[...sections.keys()];
  return {pins:list(input?.pins,subjects.map(s=>s.title)),hidden:list(input?.hidden,titles),
   order:[...new Set([...list(input?.order,titles),...titles])]}
 }
 prefs=clean(prefs);
 const head=node('div','d8-head'),main=node('div','d8-actions'),row=node('div','d8-row');
 if(nav)head.append(...hero.childNodes);
 else{const intro=node('div','');intro.append(...hero.childNodes);head.append(intro)}
 actions.forEach(([label,open],i)=>main.append(button(label,open,i?'':'d8-main')));
 head.append(main);hero.append(head,row);hero.classList.add('d8');host.classList.add('d8-home');
 import('./inspiration.js').then(()=>{
  if(hero.isConnected&&hero.parentElement===host&&!host.querySelector(':scope > pe-inspiration')){
   const arena=host.querySelector(':scope > .mb-home,:scope > .pe-rrb-arena');
   (arena||hero).after(document.createElement('pe-inspiration'))
  }
 }).catch(e=>console.warn('Daily inspiration unavailable',e));
 // The BPSC app reuses its root for notes, tests and results.
 function reveal(event){
  const jump=event.target.closest('#edJumpList [data-jump]');
  const title=jump?['','Study notes','Notes Based on BPSC PYQ','Start a session','Revision library','28 Days BPSC Prelims Revision','PYQ Analysis Centre','Annotation Backup & Restore'][jump.dataset.jump]:
    event.target.closest('.cards')?'Start a session':null;
  const el=sections.get(title);if(el)el.hidden=false
 }
 if(!nav)document.addEventListener('click',reveal,true);
 const observer=new MutationObserver(()=>{
  if(hero.parentElement!==host){observer.disconnect();document.removeEventListener("click",reveal,true);if(!host.querySelector(':scope > .hero.d8'))host.classList.remove('d8-home')}
 });
 observer.observe(host,{childList:true});
 if(nav){
  const bar=node('nav','d8-bar');bar.setAttribute('aria-label','Civil shortcuts');
  nav.forEach(([name,open])=>bar.append(button(name,open)));host.append(bar)
 }
 function draw(){
  row.replaceChildren(node('strong','','★ Favourites'));
  for(const title of prefs.pins)row.append(button(title,subjects.find(s=>s.title===title).open));
  if(!prefs.pins.length)row.append(button('+ Pin subjects',()=>edit(false)));
  row.append(button('Customise dashboard',()=>edit(true),'d8-custom'));
  prefs.order.forEach((title,i)=>{
   const el=sections.get(title);el.style.order=i+1;el.hidden=prefs.hidden.includes(title)
  })
 }
 function edit(layout){
  let draft=clean(prefs);
  const dialog=node('dialog','d8-dialog'),body=node('div','d8-edit'),foot=node('div','d8-foot');
  dialog.setAttribute('aria-label','Customise dashboard');
  function render(){
   body.replaceChildren(node('h2','','Customise dashboard'),node('p','','Saved in this browser. Your study records stay unchanged.'),node('h3','','Favourite subjects'));
   for(const {title} of subjects){
    const pin=button(title,()=>{
     if(draft.pins.includes(title))draft.pins=draft.pins.filter(x=>x!==title);else draft.pins.push(title);
     pin.setAttribute('aria-pressed',draft.pins.includes(title))
    });pin.setAttribute('aria-pressed',draft.pins.includes(title));body.append(pin)
   }
   body.append(node('h3','','Dashboard sections'),node('p','','Untick to hide. Use the arrows to change the order below the arena.'));
   draft.order.forEach((title,i)=>{
    const line=node('div','d8-actions'),label=node('label','',title),input=node('input','');
    input.type='checkbox';input.checked=!draft.hidden.includes(title);
    input.onchange=()=>{if(input.checked)draft.hidden=draft.hidden.filter(x=>x!==title);else draft.hidden.push(title)};
    label.prepend(input);line.append(label);
    for(const step of [-1,1]){
     const j=i+step,move=button(step<0?'↑':'↓',()=>{
      [draft.order[i],draft.order[j]]=[draft.order[j],draft.order[i]];render();
      body.querySelectorAll('input')[j].focus()
     });
     move.disabled=j<0||j>=draft.order.length;move.setAttribute('aria-label','Move '+title+(step<0?' up':' down'));line.append(move)
    }
    body.append(line)
   })
  }
  render();foot.append(button('Defaults',()=>{draft=clean();render()}),button('Cancel',()=>dialog.close()),button('Save',()=>{
   prefs=draft;draw();
   try{localStorage.setItem(key,JSON.stringify(prefs))}catch{row.append(node('span','','Changes only apply until reload.'))}
   dialog.close();row.querySelector('.d8-custom').focus()
  },'d8-main'));
  dialog.append(body,foot);hero.append(dialog);dialog.onclose=()=>dialog.remove();dialog.showModal();
  if(layout)body.querySelector('input')?.focus()
 }
 draw()
}
