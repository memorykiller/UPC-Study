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
 let job,seq=0,closed=false
 const doc=import('./pdf.js').then(pdf=>{
   if(closed)return
   pdf.GlobalWorkerOptions.workerSrc='./pdf.worker.js'
   job=pdf.getDocument({url:pdfUrl,isEvalSupported:false,useSystemFonts:true})
   return job.promise
 })
 release=()=>{closed=true;seq++;job?.destroy();release=()=>{}}
 async function show(v){
 n=Math.max(1,Math.min(Math.trunc(v)||1,a.n))
 field.value=n
 $('#prev').disabled=n===1
 $('#next').disabled=n===a.n
 const id=++seq
 img.hidden=true
 img.style.display='none'
 status.textContent='正在加载第 '+n+' 页…'
 img.alt='第 '+n+' 页'
 $('.paper').scrollTo(0,0)
 persist(key,n)
 try{
   const file=await doc
   if(seq!==id)return
   const page=await file.getPage(n)
   if(seq!==id)return
   const viewport=page.getViewport({scale:1280/page.getViewport({scale:1}).width})
   const canvas=document.createElement('canvas')
   canvas.width=viewport.width
   canvas.height=viewport.height
   await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise
   if(seq!==id)return
   img.src=canvas.toDataURL('image/jpeg',0.92)
   img.hidden=false
   img.style.display='block'
   status.textContent=''
   page.cleanup()
 }catch(err){
   if(seq===id)status.innerHTML='<a href="'+pdfUrl+'" target="_blank" rel="noopener">此浏览器未能加载预览，点此打开 PDF ↗</a>'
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
