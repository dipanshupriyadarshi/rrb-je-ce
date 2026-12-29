/* Priyadarshi Edutech · print and local PDF export. Never write to source blobs or caches. */
(()=>{
 if(window.peWatermark)return;
 const base=document.currentScript.src;
 const brand='Priyadarshi Edutech';
 const icon='<rect x="2" y="2" width="60" height="60" rx="15" fill="#0E2037"/><path d="M29 23c-4-4-9-5-15-5v25c6 0 11 1 15 5z" fill="#F5FBFF"/><path d="M35 23c4-4 9-5 15-5v25c-6 0-11 1-15 5z" fill="#45DBC5"/>';
 const ns='http://www.w3.org/2000/svg';
 function printMark(doc){
  if(!doc.body||doc.getElementById('pe-print-emblem'))return;
  const svg=doc.createElementNS(ns,'svg'),style=doc.createElement('style');
  svg.id='pe-print-emblem';svg.setAttribute('viewBox','0 0 590 80');svg.setAttribute('aria-hidden','true');
  svg.innerHTML='<g transform="translate(4 8)">'+icon+'</g><text x="84" y="57" fill="#123961" style="font:700 46px Arial,sans-serif">Priyadarshi Edutech</text>';
  style.textContent='#pe-print-emblem{display:none!important}@media print{body:has(#print:not(:empty)) #app.d8-home{display:none!important}html body > svg#pe-print-emblem{display:block!important;visibility:visible!important;position:fixed!important;top:50%!important;left:50%!important;width:66%!important;height:auto!important;transform:translate(-50%,-50%) rotate(-29deg)!important;opacity:.085!important;pointer-events:none;z-index:2147483647!important;print-color-adjust:exact;-webkit-print-color-adjust:exact}}';
  doc.head.append(style);doc.body.append(svg)
 }
 window.addEventListener('beforeprint',()=>printMark(document));
 let loader,png;
 async function resources(){
  if(!globalThis.PDFLib){
   loader??=new Promise((ok,no)=>{
    const s=document.createElement('script');s.src=new URL('history/export.js',base);
    s.onload=ok;s.onerror=()=>{loader=null;no(Error('Export library unavailable'))};document.head.append(s)
   });
   await loader
  }
  if(!png){
   const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="'+ns+'" width="128" height="128" viewBox="0 0 64 64">'+icon+'</svg>');
   await img.decode();const c=document.createElement('canvas');c.width=c.height=128;c.getContext('2d').drawImage(img,0,0);png=c.toDataURL()
  }
 }
 async function mark(blob){
  await resources();
  const {PDFDocument,StandardFonts,degrees,rgb}=globalThis.PDFLib;
  const doc=await PDFDocument.load(await blob.arrayBuffer(),{updateMetadata:false});
  if(doc.getKeywords()?.includes('pe-watermark-v9'))return blob;
  const font=await doc.embedFont(StandardFonts.HelveticaBold),logo=await doc.embedPng(png);
  for(const page of doc.getPages()){
   const {x,y,width,height}=page.getCropBox(),angle=29+page.getRotation().angle,a=angle*Math.PI/180;
   const w=.74*Math.min(width,height),size=w/(font.widthOfTextAtSize(brand,1)+1.75);
   function at(u,v){return {x:x+width/2+u*Math.cos(a)-v*Math.sin(a),y:y+height/2+u*Math.sin(a)+v*Math.cos(a),rotate:degrees(angle)}}
   page.drawImage(logo,{...at(-w/2,-.69*size),width:size*1.38,height:size*1.38,opacity:.12});
   page.drawText(brand,{...at(-w/2+1.75*size,-.35*size),font,size,color:rgb(.07,.22,.38),opacity:.085})
  }
  doc.setKeywords([doc.getKeywords()||'','pe-watermark-v9']);
  return new Blob([await doc.save({updateFieldAppearances:false})],{type:'application/pdf'})
 }
 const ready=new WeakSet();
 async function deliver(source,name,preview=false){
  const win=preview?window.open('','_blank'):null;
  if(win){win.opener=null;win.document.body.textContent='Preparing PDF…'}
  const tip=document.createElement('div');tip.setAttribute('role','status');tip.textContent='Preparing PDF…';
  tip.style.cssText='position:fixed;bottom:12px;left:12px;z-index:2147483646;color:white;background:#122947;border-radius:10px;padding:12px;font:15px system-ui';
  (document.querySelector('dialog[open]')||document.body).append(tip);
  try{
   let blob=await source;
   if(typeof source==='string'){
    const res=await fetch(source);if(!res.ok)throw Error('PDF unavailable');blob=await res.blob()
   }
   const url=URL.createObjectURL(await mark(blob));
   if(win&&!win.closed)win.location.replace(url);
   else{
    const link=document.createElement('a');link.href=url;link.download=name;ready.add(link);
    document.body.append(link);link.click();link.remove()
   }
   setTimeout(()=>URL.revokeObjectURL(url),preview?600000:120000)
  }catch(e){
   win?.close();console.warn('PDF export failed',e);
   alert('PDF export failed. Check the connection and make sure this PDF is unlocked.')
  }finally{tip.remove()}
 }
 function handle(e){
  const link=e.target.closest?.('a[href]');if(!link||ready.has(link)||e.defaultPrevented)return;
  const url=new URL(link.href);
  if(url.origin!==location.origin||!['http:','https:','blob:'].includes(url.protocol))return;
  if(!/\.pdf$/i.test(link.download)&&!/\.pdf$/i.test(url.pathname))return;
  e.preventDefault();deliver(link.href,link.download||url.pathname.split('/').pop(),!link.hasAttribute('download'))
 }
 document.addEventListener('click',handle,true);
 window.peWatermark={deliver,mark,printMark};
 // Existing timed tests use an embedded local PDF, with a browser-owned download button.
 if(typeof window.testStart==='function'){
  const start=window.testStart;
  window.testStart=function(...args){
   const result=start.apply(this,args),frame=document.getElementById('inlineTestPaper');
   if(frame?.src.startsWith('blob:')){
    const original=frame.src;frame.src='about:blank';
    fetch(original).then(r=>r.blob()).then(mark).then(blob=>{
     if(!frame.isConnected||frame.src!=='about:blank')return;
     const url=URL.createObjectURL(blob);frame.src=url;URL.revokeObjectURL(original);
     const watch=new MutationObserver(()=>{if(!frame.isConnected){URL.revokeObjectURL(url);watch.disconnect()}});
     watch.observe(document.getElementById('app'),{childList:true})
    }).catch(e=>{if(frame.isConnected)frame.src=original;console.warn('Paper preview unavailable for branding',e)})
   }
   return result
  }
 }
 if(typeof window.worldSource==='function')window.worldSource=()=>deliver('edutech-assets/item128.pdf','World Geography source.pdf')
})();
