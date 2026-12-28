const modal=$('#reader')
let release=()=>{}
function openItem(i){
 release()
 const a=items[i],u=link(a),key='page-'+a.key
 visit(i)
 modal.innerHTML=`<div class="bar"><button onclick="modal.close()">‹ 返回</button><a download href="${u}">下载原件 ↓</a></div><h2>${esc(a.t)}</h2><p>${esc(a.c)} · ${a.e.toUpperCase()} · ${size(a)}</p><div id="content"></div><p><a target="_blank" rel="noopener" href="https://github.com/memorykiller/UPC-Study/blob/main/${u.slice(6)}">在资料仓库查看原件 ↗</a></p>`
 const box=$('#content')
 const source=modal.querySelector('p a')
 source.textContent='GitHub 原件 ↗'
 source.parentElement.className='links'
 const share=document.createElement('button')
 share.textContent='复制分享链接'
 source.after(share)
 share.onclick=async()=>{
   try{
     await navigator.clipboard.writeText(source.href)
     share.textContent='已复制原件链接'
   }catch{prompt('复制这条 GitHub 原件链接',source.href)}
 }
 if(a.n){
 box.innerHTML=`<div class="tools"><button id="prev">上一页</button><input aria-label="页码" type="number" min="1" max="${a.n}"> / ${a.n}<button id="next">下一页</button><button id="zoom">放大</button></div><div class="paper"><img alt="资料预览"></div><small>点页码跳转，阅读位置自动保存。</small>`
 let n=Number(load(key))||1
 const field=$('.tools input'),img=$('.paper img')
 const status=document.createElement('p')
 status.setAttribute('role','status')
 img.before(status)
 const pdfUrl=a.e==='pdf'?u:a.key+'.pdf'
 const hint=box.querySelector('small')
 let seq=0,closed=false,timer,objectUrl
 const pending=new Map()
 const cache=Promise.resolve().then(()=>caches.open('upc-slides-v1')).catch(()=>null)
 function request(page){
   if(pending.has(page))return pending.get(page)
   const url=new URL('slides/v1/'+a.key+'/'+page+'.webp',location.href).href
   const task=(async()=>{
     const storage=await cache
     const hit=await storage?.match(url).catch(()=>null)
     if(hit)return {blob:await hit.blob(),saved:true}
     const resp=await fetch(url)
     if(!resp.ok||!resp.headers.get('content-type')?.includes('image/webp'))throw Error('page')
     const blob=await resp.blob()
     return {blob,saved:false,storage,url}
   })()
   pending.set(page,task)
   task.catch(()=>pending.delete(page))
   return task
 }
 async function prepare(page){
   const item=await request(page)
   if(!item.image){
     item.image=(async()=>{
       const pic=new Image()
       const src=URL.createObjectURL(item.blob)
       try{pic.src=src;await pic.decode()}finally{URL.revokeObjectURL(src)}
       if(item.storage){
         const db=item.storage
         db.put(item.url,new Response(item.blob)).then(async()=>{
           const keys=await db.keys()
           if(keys.length>350)await Promise.all(keys.slice(0,keys.length-330).map(k=>db.delete(k)))
         }).catch(()=>{})
       }
     })()
   }
   try{await item.image}catch(e){pending.delete(page);throw e}
   return item
 }
 release=()=>{
   closed=true;seq++;clearTimeout(timer)
   if(objectUrl)URL.revokeObjectURL(objectUrl)
   pending.clear()
   release=()=>{}
 }
 async function show(v){
   n=Math.max(1,Math.min(Math.trunc(v)||1,a.n))
   const page=n,id=++seq
   clearTimeout(timer)
   for(const k of pending.keys())if(k<page-2||k>page+2)pending.delete(k)
   field.value=n
   $('#prev').disabled=n===1
   $('#next').disabled=n===a.n
   img.style.display='none'
   status.textContent='正在加载第 '+n+' 页…'
   hint.textContent='分页速览 · 点页码跳转'
   try{
     const item=await prepare(page)
     if(closed||seq!==id)return
     if(objectUrl)URL.revokeObjectURL(objectUrl)
     objectUrl=URL.createObjectURL(item.blob)
     img.src=objectUrl
     img.alt='第 '+page+' 页'
     img.style.display='block'
     status.textContent=''
     $('.paper').scrollTo(0,0)
     persist(key,page)
     hint.textContent='分页速览 · '+(item.saved?'已从本机缓存读取':'阅读位置已保存')+' · 点页码跳转'
     if(!navigator.connection?.saveData)timer=setTimeout(()=>{
       for(let k=page+1;k<=Math.min(page+2,a.n);k++) prepare(k).catch(()=>{})
     },120)
   }catch{
     if(seq!==id)return
     status.innerHTML='本页暂时无法加载。 <button>重试</button> · <a target="_blank" rel="noopener" href="'+pdfUrl+'">打开完整 PDF ↗</a>'
     status.querySelector('button').onclick=()=>show(page)
   }
 }
 field.onchange=()=>show(field.value)
 field.onkeydown=e=>{if(e.key==='Enter')field.blur()}
 $('#next').onclick=()=>show(n+1)
 $('#prev').onclick=()=>show(n-1)
 $('#zoom').onclick=e=>e.target.textContent=img.classList.toggle('big')?'还原':'放大'
 show(n)
 }else if(a.e==='html'){
 box.innerHTML=`<p>${a.t.includes('收藏版')?'支持标记考点和导出收藏。':a.t.includes('基础版')?'适合顺序复习，两个版本的进度各自保存。':'点击打开即可使用。离线使用请下载原件，在浏览器中打开。'}</p><a class="start" target="_blank" rel="noopener" href="${u}">打开学习网页 ↗</a>`
 }else if(a.e==='mp4'){
 box.innerHTML=`<video controls playsinline preload="metadata" src="${u}"></video><div class="tools">${[0.75,1,1.25,1.5,2].map(v=>`<button onclick="this.closest('#content').querySelector('video').playbackRate=${v}">${v}×</button>`).join('')}</div>`
 }else if(a.entries){
 box.innerHTML=a.entries.map(name=>a.code[name]&&typeof a.code[name]==='string'?`<details><summary>${esc(name)}</summary><pre>${esc(a.code[name])}</pre></details>`:`<p>${esc(name)}</p>`).join('')
 }else box.textContent='暂时没有预览，请下载原件。'
 modal.showModal()
 modal.scrollTop=0
}
modal.onclose=()=>{release();$('#content').replaceChildren()}
