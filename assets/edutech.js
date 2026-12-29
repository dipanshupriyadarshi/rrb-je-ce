/* RRB dashboard; original question index, reading store and session engine stay authoritative. */
(() => {
  // PDF.js uses these newer Map methods; keep older Chromium/WebViews functional.
  for (const Type of [Map, WeakMap]) {
    if (!Type.prototype.getOrInsertComputed) Object.defineProperty(Type.prototype,'getOrInsertComputed',{configurable:true,writable:true,value:function(k,callback){if(this.has(k))return this.get(k);const v=callback(k);this.set(k,v);return v}});
    if (!Type.prototype.getOrInsert) Object.defineProperty(Type.prototype,'getOrInsert',{configurable:true,writable:true,value:function(k,v){if(this.has(k))return this.get(k);this.set(k,v);return v}});
  }
  const nav=document.querySelector('#peHeader .peNav');
  const num=n=>Number(n).toLocaleString('en-IN');
  const metric=(label,value)=>'<div class="pe-rrb-metric"><b>'+value+'</b><small>'+label+'</small></div>';
  const button=(title,action,style='')=>btn(title,action,style);
  function readiness(){
    const d=document.createElement('dialog');d.className='pe-rrb-settings';d.style.cssText='width:min(94vw,690px);max-height:86dvh;overflow:auto';
    const add=(tag,t)=>{const x=document.createElement(tag);x.textContent=t;d.append(x);return x};
    add('button','Close').onclick=()=>d.close();add('h2','My Exam Readiness');
    const booksOnly=books.slice(1),total=booksOnly.reduce((s,b)=>s+b.toc.length,0),completed=booksOnly.reduce((s,b,i)=>s+readCount(i+1),0);
    const records=flat.filter(q=>q.j!==2&&q.k).map(q=>db.mastery?.[q.id]?.outcome??db.history['r'+q.id]??db.history['p'+q.id]);
    const correct=records.filter(x=>x===1).length,answered=correct+records.filter(x=>x===-1).length;
    add('p','RRB JE Civil · '+completed+'/'+total+' chapters · '+answered+'/'+records.length+' graded PYQs · '+(answered?Math.round(100*correct/answered)+'%':'—')+' accuracy. Cancelled shift excluded.');
    add('button','Smart revision').onclick=()=>{d.close();window.peRRBRevision()};
    add('button','Study planner').onclick=()=>{d.close();advancedPage()};
    add('h3','Study coverage');
    booksOnly.forEach((b,i)=>{const n=readCount(i+1);add('p',b.title+' · '+n+'/'+b.toc.length);const p=add('progress','');p.max=b.toc.length;p.value=n;p.style.width='100%';p.setAttribute('aria-label',b.title)});
    add('h3','Recent sessions');const logs=db.performanceLog||[];if(!logs.length)add('p','Finish a practice session or test to see your results here.');
    for(const x of logs.slice(-7).reverse()){let [c,w]=x.counts;add('p',new Date(x.date).toLocaleDateString()+' · '+(x.test?'Test':'Practice')+' · '+c+' correct · '+w+' wrong · '+(c+w?Math.round(100*c/(c+w))+'%':'—'))}
    window.peSummaryTools?.(d,'RRB JE',{completed,total,correct,answered});
    for(const button of d.querySelectorAll('button'))button.style.margin='4px';
    document.body.append(d);d.onclose=()=>d.remove();d.showModal()
  }
  window.peRRBReadiness=readiness;
  window.civilCards=async(i,c,pyq=false)=>{
    const fc=await import('./flashcards.js?v=2');
    const chapter=(b,h)=>h<0?'Cover & contents':(h+1)+'. '+b.toc[h][0];
    function pdfCards(){
      const cards=[];
      books.forEach((b,id)=>b.pages.forEach((text,k)=>{
        const p=k+1,h=ch(id,p),part=chapter(b,h),go=()=>readAt(id,p);
        const item={part,group:b.title,go,label:'PDF p. '+p};
        const main=text.split(/(?:\d+\.\d+\s+)?Questions from previous examinations|(?:^|\n)(?:Q\s*\d+[.)]|\([A-D]\)|Ans:)/i)[0];
        const lines=[];
        for(const raw of main.split('\n')){
          const s=fc.clean(raw);
          if(!s||s===b.title||s===b.toc[h]?.[0]||/^(?:\d+\.\d+\s+[A-Z]|Syllabus:|Weight:|Fig\. |Written in the pattern|RRB JE|CIVILIAN|(?:[A-Z] ){4}|\d{1,2}$)/i.test(s))continue;
          const prev=lines.at(-1);
          if(prev&&!/[.!?]$/.test(prev)&&(/^[0-9]/.test(s)&&/height$/.test(prev)||/^[a-z]/.test(s)&&prev.length>65||/\b(?:at|the|a|to|or|of|is|with|its|and|can|in|for|by|their|an|on|from|be|as|that|but|cannot|this)$/i.test(prev))){
            lines[lines.length-1]+=' '+s;
          }else if(s.length>=20&&(s.includes(' = ')||s.split(' ').length>=5))lines.push(s)
        }
        if(lines.length)lines.forEach((s,j)=>cards.push({...item,id:id+'-'+p+'-'+j,get:()=>fc.recall(s)}));
        else cards.push({...item,id:id+'-'+p+'-scan',get:()=>({
          front:'Recall the main idea, diagram or exercise on this page.',answer:'Check the original page',
          image:async host=>{host.textContent='Loading page…';try{const canvas=await drawPDF(id,p,1.6);if(host.isConnected)host.replaceChildren(canvas)}catch{host.textContent='Page unavailable. Open the source when online.'}}
        })})
      }));
      return cards.sort((a,b)=>Number(a.id.endsWith('-scan'))-Number(b.id.endsWith('-scan')))
    }
    const collections={'Study notes':pdfCards,'All PYQs':()=>flat.map(q=>({
      group:S[q.s],part:dates[q.j],id:q.id,label:'Revision prompt · Q'+q.n+(q.p?' · p. '+q.p:''),
      get:()=>{
        const [front,answer,,detail]=drill[q.j][q.i];
        return {front,answer:answer||'Key unavailable',detail:detail||'',reference:q.j===2||!q.k,
          warning:q.j===2?'Cancelled shift · revision material only. No official key.':!q.k?'Unkeyed source':''}
      },go:()=>window.open(source(q),'_blank','noopener')
    })),'Book exercises':()=>noteIds.map(id=>{
      const q=index[id],b=books[q.i];
      return {id,group:b.title,part:chapter(b,q.c),label:q.n+' · PDF p. '+q.p,go:()=>readAt(q.i,q.p),
       get:()=>({...fc.indexed(q.t,q.o,q.k,q.e),reference:!q.o[q.k]})}
    }),'Extra drills':()=>more.map(([s,t,o,e],j)=>({group:S[s],part:'Extra drills',id:'extra'+j,get:()=>({front:t,answer:o[0],detail:e})}))};
    fc.open({name:'RRB Civil',collections,initial:pyq?'All PYQs':'Study notes',subject:pyq?S[db.subject]:books[i]?.title,chapter:books[i]?chapter(books[i],c):null})
  };

  let toolsPromise;
  async function studyTools(){
    if(!toolsPromise)toolsPromise=import('./study4.js?v=4').catch(e=>{toolsPromise=null;alert('Study tools could not load. Reconnect and retry.');throw e});
    await toolsPromise;return window.PEStudy4
  }
  function civilQuestions(){
    const now=Date.now();
    const items=[];
    for(const q of Object.values(index)){
      const pyq=q.j<8;
      if(pyq&&(q.j===2||!q.k||!drill[q.j]?.[q.i]?.[0]))continue;
      if(q.j===9&&!(q.k>=0&&q.k<q.o.length))continue;
      const id=q.id,m=db.review4?.[id],last=m?.last??db.history['r'+id]??db.history['p'+id];
      const subject=q.j===9?books[q.i].title:S[q.s];
      items.push({id,subject,title:pyq?subject:subject+' · '+(q.j===9?books[q.i].toc[q.c][0]:'Extra drill'),
        text:pyq?drill[q.j][q.i][0]:q.t,exam:dates[q.j],pyq,graded:last===1||last===-1,wrong:last===-1,
        lucky:last===1&&m?.confidence==='Guess',sureWrong:last===-1&&m?.confidence==='Sure',
        reason:last===-1?m?.reason:null,repeat:m?.errors>=2,due:!!m?.due&&m.due<=now})
    }
    return items
  }
  function civilEntries(){
    const result=[],keys=new Set([...Object.keys(mem.stars),...Object.keys(mem.memos)]);
    for(let j=0;j<localStorage.length;j++){
      const k=localStorage.key(j);if(/^PErrbInk\d+-\d+$/.test(k))keys.add(k.slice(8))
    }
    for(const k of keys){
      const [i,p]=k.split('-').map(Number);if(!books[i]||!p)continue;
      const title=books[i].title+' · p. '+p,go=()=>readAt(i,p);
      if(mem.memos[k]?.trim())result.push({title,go,text:mem.memos[k],type:'Page note'});
      if(mem.stars[k])result.push({title,go,text:'Saved PDF page',type:'Saved page'});
      const marks=loadInk(k);
      if(marks.length)result.push({title,go,type:'Annotated page',text:[marks.length+' drawing actions · View ink on original page',...marks.filter(x=>x.t==='Text').map(x=>x.text)].join('\n')})
    }
    if(db.labNotes?.trim())result.push({title:'Study Lab',text:db.labNotes,type:'Notebook'});
    for(const q of civilQuestions())if(db.star[q.id])result.push({...q,type:'Bookmark'});
    return result
  }
  window.civilStudy4=async mode=>(await studyTools()).open({
    label:'RRB Civil',hint:'Subject share of keyed PYQs across indexed shifts, excluding the cancelled shift. Practice uses revision questions. Accuracy uses recorded answers.',
    questions:civilQuestions,entries:civilEntries,reason:(id,v)=>{
      const m=(db.review4??={})[id]??={errors:1,step:0};m.reason=v==='Unclassified'?'':v;save();
      try{return JSON.parse(localStorage.getItem(key)).review4[id].reason===m.reason}catch{return false}
    },start:(d,ids)=>{
      if(db.session&&!db.session.done&&!confirm('Replace the unfinished session? Saved results remain.'))return;
      d.close();document.body.classList.remove('focus');begin(ids,false,false)
    }
  },mode);
  window.civilPad4=async()=> (await studyTools()).workspace;
  const baseDraw4=draw,baseRecord4=recordPerformance;
  draw=function(...args){
    const r=baseDraw4.apply(this,args);
    if(!run||run.done)return r;
    const i=run.pos,anchor=document.querySelector('#app .q,#app #transcript');
    if(!anchor)return r;
    const row=document.createElement('div');row.className='line';row.textContent='Confidence';
    for(const label of ['Sure','Doubtful','Guess']){
      const b=document.createElement('button');b.textContent=label;
      const chosen=run.confidence4?.[i]===label;
      b.setAttribute('aria-pressed',String(chosen));b.classList.toggle('sel',chosen);
      b.disabled=!run.test&&run.answers[i]!=null;
      b.onclick=()=>{
       const next=run.confidence4?.[i]===label?'':label;
       (run.confidence4??={})[i]=next;save();
       for(const btn of row.children){const selected=btn.textContent===next;btn.setAttribute('aria-pressed',String(selected));btn.classList.toggle('sel',selected)}
      };
      row.append(b)
    }
    anchor.after(row);return r
  };
  recordPerformance=function(r){
    if(!r.logged){
      const now=Date.now();
      r.ids.forEach((id,i)=>{
        const v=status(r,i);if(v!==1&&v!==-1)return;
        const m=(db.review4??={})[id]??={errors:0,step:0};
        m.last=v;m.confidence=r.confidence4?.[i]||'Unrated';
        if(v===-1)m.errors++;
        if(v===-1||['Guess','Doubtful'].includes(m.confidence))m.step=0;
        else if(m.due&&m.due<=now)m.step++;
        else return;
        const interval=[1,3,7,15,30][m.step];m.due=interval?now+interval*86400000:null
      })
    }
    return baseRecord4(r)
  };

  const planModule=()=>import('./studyPlan.js?v=2');
  try{if(localStorage.getItem('pe.v5.RRB Civil.theme'))planModule().then(m=>m.palette('RRB Civil'))}catch{}
  async function downloads(h){
    const text=document.createElement('p');h.append(text);
    if(!navigator.serviceWorker||!window.caches){text.textContent='Offline storage unavailable.';return}
    const updater=document.createElement('button');updater.textContent='Check for reader updates';h.append(updater)
    updater.onclick=async()=>{
     try{
      const reg=await navigator.serviceWorker.getRegistration('./')
      if(!reg||!reg.active?.scriptURL.endsWith('/civil-offline.js')){text.textContent='Save a book first to enable offline access.';return}
      await reg.update()
      text.textContent=reg.waiting||reg.installing?'Reader update found. Close all Civil tabs and reopen after download.':'No pending reader update.'
     }catch{text.textContent='Reconnect to check for updates.'}
    }
    const picker=document.createElement('select');picker.setAttribute('aria-label','Offline book');
    books.forEach((b,i)=>picker.add(new Option(b.title,i)));h.append(picker);
    const saveBook=document.createElement('button'),remove=document.createElement('button');
    saveBook.textContent='Save offline';remove.textContent='Remove offline PDF';h.append(saveBook,remove);
    let cache;
    async function refresh(){
      const available=!!await cache.match(pdfdata[+picker.value]);
      saveBook.disabled=available;remove.disabled=!available;
      text.textContent=(await cache.keys()).filter(r=>!r.url.includes('partial=v6')).length+' books saved · '+(available?'Available offline':'Save this book with the reader for offline use.')
    }
    try{
      cache=await caches.open('pe-rrb-books-v1');await refresh();
      picker.onchange=refresh;
      remove.onclick=async()=>{if(confirm('Remove this downloaded PDF? Notes will stay on this device.')){await cache.delete(pdfdata[+picker.value]);refresh()}};
      saveBook.onclick=async()=>{
        picker.disabled=saveBook.disabled=remove.disabled=true;
        try{
          text.textContent='Preparing reader…';
          const reg=await navigator.serviceWorker.register('./civil-offline.js',{scope:'./'});
          const worker=reg.installing;
          if(worker)await new Promise((resolve,reject)=>{
            function changed(){if(['activated','installed'].includes(worker.state))resolve();if(worker.state==='redundant')reject(Error())}
            worker.addEventListener('statechange',changed);changed()
          });
          await navigator.serviceWorker.ready;
          const path=pdfdata[+picker.value];text.textContent='Downloading PDF…';
          const {savePDF}=await import('./savePDF.js')
          await savePDF(path,cache,msg=>text.textContent=msg);await refresh()
        }catch{saveBook.disabled=false;text.textContent='Download incomplete. Retry to resume if supported. Check storage and connection.'}
        finally{picker.disabled=false}
      }
    }catch{text.textContent='Browser storage unavailable.';saveBook.disabled=remove.disabled=true}
  }
  window.civilPlan=async()=>{const m=await planModule();const activity={}
   for(const t of db.performanceLog||[]){
    const dt=new Date(t.date),key=[dt.getFullYear(),String(dt.getMonth()+1).padStart(2,'0'),String(dt.getDate()).padStart(2,'0')].join('-')
    const v=activity[key]??={right:0,n:0};v.right+=t.counts[0];v.n+=t.counts[0]+t.counts[1]
   }
   m.plan({name:'RRB Civil',activity,questions:civilQuestions(),
   chapters:books.slice(1).reduce((t,x)=>t+x.toc.length,0),completed:books.slice(1).reduce((t,x,i)=>t+readCount(i+1),0),
   tests:(db.performanceLog||[]).filter(t=>t.test).map(t=>({date:new Date(t.date).toLocaleDateString(),r:t.counts[0],w:t.counts[1],skip:t.counts[2]})),
   start:(d,items)=>{if(db.session&&!db.session.done&&!confirm('Replace your unfinished session?'))return;d.close();begin(items.map(q=>q.id),false,false)},
   cards:()=>window.civilCards(),download:downloads})};

  function dashboard(){
    document.body.classList.remove('focus');run=null;job++;
    const pyq=flat.filter(q=>q.j!==2),keyed=pyq.filter(q=>q.k).length,chapters=books.slice(1).reduce((n,b)=>n+b.toc.length,0),
      done=books.slice(1).reduce((n,b,i)=>n+readCount(i+1),0),notes=noteIds.length,
      graded=new Set();
    for(const [k,v] of Object.entries(db.history||{})){const id=k.slice(1);if(index[id]&&(v===1||v===-1))graded.add(id)}
    for(const [id,m] of Object.entries(db.mastery||{})){if(index[id]&&(m.outcome===1||m.outcome===-1||m.correct>0))graded.add(id)}
    const latest=db.performanceLog?.at(-1)?.counts||[],correct=Number(latest[0])||0,wrong=Number(latest[1])||0,
      accuracy=correct+wrong?Math.round(100*correct/(correct+wrong))+'%':'—',logs=(db.performanceLog||[]).length,
      due=Object.entries(db.mastery||{}).filter(([id,m])=>index[id]&&Number.isFinite(m.last)&&Date.now()-m.last>=86400000*[1,3,7,15,30][Math.min(4,Math.max(0,(m.streak||0)-1))]).length,
      pos=Array.isArray(mem.pos)&&books[mem.pos[0]]?mem.pos:[1,2],resume=books[pos[0]].title;
    show('<div class="pe-rrb-home">'+
      '<div class="hero pe-rrb-hero"><div><div class="eyebrow">RRB JE CBT-2 · CIVIL &amp; ALLIED ENGINEERING</div><h1>Practice smarter. Test with confidence.</h1><p>'+num(pyq.length)+' indexed PYQs · '+num(keyed)+' with keys · '+num(notes)+' book exercises · 11 study subjects</p></div>'+button('Explore PYQs','home()','gold')+'</div>'+
      '<section class="pe-rrb-arena"><div><div class="eyebrow">PRIYADARSHI EDUTECH · EXAM MISSION ARENA</div><h2>Mission RRB JE</h2><p>'+num(gameXP())+' XP · Subject-wise missions, revision rounds and boss tests</p></div>'+button('Enter Exam Mission Arena →','gamePage()','gold')+'</section>'+
      '<section class="pe-rrb-study"><h2>Your study dashboard</h2><p>Activity recorded on this device. Existing reading and test records are preserved.</p><div class="pe-rrb-metrics">'+metric('Chapters completed',done+'/'+chapters)+metric('Unique questions graded',num(graded.size))+metric('Latest session accuracy',accuracy)+metric('Revision due',num(due))+'</div><div class="line">'+button('Flashcards','civilCards()','primary')+button('Exam strategy','civilPlan()')+button('My Exam Readiness','peRRBReadiness()','primary')+button('Continue reading','readAt(...mem.pos)')+button('Smart revision','peRRBRevision()')+button('Revision book','civilStudy4()')+button('Mistake notebook',"civilStudy4('Mistake notebook')")+button('PYQ trends',"civilStudy4('PYQ trends')")+button('Performance','performancePage()')+button('Study planner','advancedPage()')+'</div></section>'+
      '<section class="panel"><h2>Preparation centre</h2><p class="muted">Your Civil Engineering study library, PYQ practice and learning tools.</p><div class="pe-rrb-metrics">'+metric('Study subjects',books.length-1)+metric('Book exercise entries',num(notes))+metric('Extra drill entries',num(more.length))+metric('Completed sessions',num(logs))+'</div><div class="line">'+button('Study notes','goNotes()','primary')+button('PYQ analysis','home()')+button('Custom mock & practice','advancedPage()')+button('Search notes','peRRBSearch()')+button('Saved pages','savedPages()')+(db.session?button(db.session.done?'Last result':'Resume session','resume()'):'')+'</div></section>'+
      '<section class="panel"><h2>Study subjects</h2><p class="muted">Continue '+esc(resume)+' or pick a subject. Completion is from your existing chapter records.</p><div class="pe-rrb-chapters">'+books.slice(1).map((b,i)=>{let n=i+1,c=readCount(n);return '<article class="pe-rrb-subject"><h3>'+esc(b.title)+'</h3><div class="line"><small>'+c+' / '+b.toc.length+' chapters</small><small>'+num(qty(n))+' exercises</small></div><div class="track" style="margin:9px 0"><div class="fill" style="width:'+100*c/b.toc.length+'%"></div></div><div class="line">'+button('Read notes','readAt('+n+')','primary')+button('Practice','noteSetup('+n+',-1)')+'</div></article>'}).join('')+'</div></section></div>');
    const hero=document.querySelector('.pe-rrb-home > .hero');
    import('./dashboard8.js').then(({mount})=>{
      const actions=[['Read '+resume+' · p. '+pos[1],()=>readAt(...pos)]];
      if(db.session&&!db.session.done)actions.unshift(['Resume PYQs →',()=>window.resume()]);
      actions.push(['Personal library',async()=>{
       try{
        const {library}=await import('./library9.js');
        library('RRB Civil',()=>noteIds.map(id=>index[id]).filter(q=>q.o?.[q.k]).map(q=>({
         group:books[q.i].title,label:'Book exercise · p. '+q.p,text:q.t,options:q.o,answer:Number(q.k),detail:q.e
        })),()=>engine())
       }catch(e){alert('Library unavailable. Reconnect and reload.')}
      }]);
      mount(hero,{portal:'civil',actions,subjects:books.slice(1).map((b,i)=>({title:b.title,open:()=>readAt(i+1)})),
       nav:[['Notes',()=>goNotes()],['PYQs',()=>home()],['Cards',()=>window.civilCards()],['Results',()=>performancePage()]]})
    }).catch(e=>console.warn('Dashboard preferences unavailable',e))
  }
  window.peRRBDashboard=dashboard;
  window.peRRBRevision=()=>{advancedPage();const filter=document.getElementById('labFilter');if(filter){filter.value='due';labCount();filter.focus()}};
  window.peRRBSearch=()=>{goNotes();document.getElementById('query')?.focus()};
  const dash=document.createElement('button');dash.textContent='Dashboard';dash.setAttribute('onclick','peRRBDashboard()');nav.prepend(dash);
  const current=()=>{
    const holder=app.querySelector('#detail')||app.querySelector('#query')?.parentElement;
    if(holder&&!holder.querySelector('.fc-link')){
      const link=document.createElement('button');link.className='fc-link';link.textContent='Flashcards';
      link.onclick=()=>window.civilCards(undefined,undefined,holder.id==='detail');
      holder.append(link)
    }
    const h=document.querySelector('#app h1')?.textContent||'';const targets={'Practice smarter. Test with confidence.':'Dashboard','Civil Engineering Notes':'Notes','RRB JE · Civil Engineering':'PYQs','Performance Dashboard':'Performance','Smart Study Lab':'Study Lab','Mission RRB JE':'Mission Arena'};[...nav.querySelectorAll('button')].forEach(b=>{if(b.textContent===targets[h])b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})};
  new MutationObserver(current).observe(app,{childList:true}); 
  const warmthKey='peRRB:screenWarmth';
  const layer=document.createElement('div');layer.className='pe-rrb-warm';layer.setAttribute('aria-hidden','true');document.body.append(layer);
  const warmBtn=document.createElement('button');warmBtn.textContent='☀ Blue light filter';nav.append(warmBtn);
  const dialog=document.createElement('dialog');dialog.className='pe-rrb-settings';dialog.innerHTML='<h2>Blue light filter</h2><label for="rrb-warm">Screen warmth: <output></output></label><input id="rrb-warm" type="range" min="0" max="100" step="5"><div class="line"><button type="button" data-off>Turn off</button><button type="button" data-close>Done</button></div>';document.body.append(dialog);
  const range=dialog.querySelector('input');let initial=0;try{initial=Number(localStorage.getItem(warmthKey))||0}catch{}
  function warmth(v){v=Math.max(0,Math.min(100,v));range.value=v;dialog.querySelector('output').textContent=v+'%';layer.style.setProperty('--rrb-warm',v*.0045);warmBtn.setAttribute('aria-pressed',String(v>0));try{localStorage.setItem(warmthKey,String(v))}catch{}}
  warmth(initial);range.addEventListener('input',()=>warmth(+range.value));dialog.querySelector('[data-off]').onclick=()=>warmth(0);dialog.querySelector('[data-close]').onclick=()=>dialog.close();warmBtn.onclick=()=>dialog.showModal();
  dashboard();
})();
