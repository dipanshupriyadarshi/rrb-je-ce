// Store only validated partial transfers. Servers without byte ranges restart cleanly.
export async function savePDF(path,cache,progress){
 const url=new URL(path,document.baseURI)
 if(url.origin!==location.origin)throw Error('Unexpected origin')
 const partial=new URL(url);partial.searchParams.set('partial','v6')
 const previous=await cache.match(partial.href)
 let prefix=previous?await previous.blob():new Blob(),tag=previous?.headers.get('X-Version')
 const headers={}
 if(prefix.size&&tag){headers.Range='bytes='+prefix.size+'-';headers['If-Range']=tag}
 let response=await fetch(url,{headers,cache:'no-store'})
 const version=r=>{const e=r.headers.get('etag');return e&&!e.startsWith('W/')?e:r.headers.get('last-modified')}
 const range=/^bytes (\d+)-(\d+)\/(\d+)$/.exec(response.headers.get('content-range')||'')
 if(response.status===416||response.status===206&&(!range||Number(range[1])!==prefix.size||version(response)!==tag)){
  await cache.delete(partial.href);response=await fetch(url,{cache:'no-store'})
 }
 if(response.status===200){prefix=new Blob();await cache.delete(partial.href)}
 else if(response.status!==206||!range)throw Error('Incomplete download')
 tag=version(response)
 const bytes=response.status===206?Number(range[3]):response.headers.has('content-encoding')?0:Number(response.headers.get('content-length'))
 const reader=response.body.getReader()
 let chunks=[prefix],received=prefix.size,checkpoint=received
 async function persist(){
  if(!tag||!bytes||received>=bytes||!received)return
  const blob=new Blob(chunks);chunks=[blob];checkpoint=received
  await cache.put(partial.href,new Response(blob,{headers:{'X-Version':tag}}))
 }
 try{
  while(true){
   const {done,value}=await reader.read();if(done)break
   received+=value.length;chunks.push(value)
   progress((prefix.size?'Resuming ':'Saving ')+(bytes?Math.round(received*100/bytes)+'%':Math.round(received/1024)+' KB'))
   if(received-checkpoint>=2097152)await persist()
  }
  if(bytes&&received!==bytes)throw Error('Incomplete')
 }catch(e){await persist();throw e}
 const file=new Blob(chunks,{type:'application/pdf'})
 if(await file.slice(0,5).text()!=='%PDF-'||!(await file.slice(-4096).text()).includes('%%EOF')){
  await cache.delete(partial.href);throw Error('Invalid PDF')
 }
 await cache.put(url.href,new Response(file,{headers:{'Content-Type':'application/pdf','Content-Length':String(received)}}))
 await cache.delete(partial.href)
}
