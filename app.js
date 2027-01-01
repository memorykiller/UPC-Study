
const $=s=>document.querySelector(s)
const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM14 14H20V20H14Z','M6 3H18V21L12 17L6 21Z','M12 3A9 9 0 1 1 11.99 3M12 7V12L16 14','M17 17L22 22M10 2A8 8 0 1 1 9.99 2']
const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[i]+'"/></svg>'
$('#lens').innerHTML=icon(4)
const cats=['离散数学','C++','计算机导论','军事理论','通用英语','高等数学','培养方案','编程工具']
const colors=['#e2f4ee;color:#087668','#e4edff;color:#365db0','#eeeaff;color:#6752a5','#fff0de;color:#ae6012','#ffe8df;color:#aa4a35','#dfedf5;color:#286387','#edf3dc;color:#48712d','#dfedf5;color:#286387']
const tabs=['首页','全部资料','收藏','最近']
const input=$('input'), esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const load=k=>{try{return JSON.parse(localStorage.getItem('upc-'+k))||[]}catch{return []}}
let saved=load('fav'),recent=load('recent'),filter='',page=0
function persist(k,v){try{localStorage.setItem('upc-'+k,JSON.stringify(v))}catch{alert('浏览器无法保存记录，本次打开期间仍可使用。')}}
$('#stats').textContent=new Set(items.filter(a=>a.u.startsWith('files/学校课程复习资料/')).map(a=>a.c)).size+' 门课程 · '+items.length+' 份资料'
function go(p,c=''){input.value='';filter=c;group=fmt='';page=p;render();window.scrollTo(0,0)}
function mark(i){let u=items[i].u;saved=saved.includes(u)?saved.filter(x=>x!==u):[u,...saved];persist('fav',saved);render()}
function visit(i){let u=items[i].u;recent=[u,...recent.filter(x=>x!==u)].slice(0,30);persist('recent',recent);setTimeout(render,150)}
const byKeys=keys=>keys.map(u=>items.find(a=>a.u===u)).filter(Boolean)
let group='',fmt=''
const aliases=['离散 ls sx lssx lisanshuxue discrete','cpp cplusplus 程序设计','计导 jd jsjdl jisuanjidaolun','军理 jl jsll junshililun','英语 大英 ty yy tyy y tongyuyingyu english','高数 高数2-1 高数上 期末考试 历年真题 第一学期 gs gdsx gaoshu','培养 pyfa','vscode dev codeblocks 编程']
const link=a=>a.u.split('/').map(encodeURIComponent).join('/')
const size=a=>(a.s||'&lt;0.1')+' MB'
const type=a=>({pptx:'PPT',docx:'Word',doc:'Word',mp4:'视频',html:'网页'})[a.e]||a.e.toUpperCase()
const words=()=>input.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
function matches(a){
 const ch=a.t.match(/(?:CH|第)(\d+)/)
 let tags=ch?'第'+ch[1]+'章 第'+'零一二三四五六七八九'[ch[1]]+'章 ch'+ch[1]:''
 return words().every(w=>[a.u,a.t,a.g,type(a),aliases[cats.indexOf(a.c)],tags].join(' ').toLowerCase().includes(w))
}
function highlight(s){
 const keys=words().filter(w=>s.toLowerCase().includes(w)).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
 return keys.length?s.split(new RegExp('('+keys.join('|')+')','ig')).map((v,i)=>i%2?'<mark>'+esc(v)+'</mark>':esc(v)).join(''):esc(s)
}
function list(data,msg){
 return '<article>'+(data.length?data.map(a=>{
 const i=items.indexOf(a),on=saved.includes(a.u)
 return `<div class="row"><button class="line" onclick="openItem(${i})"><i style="background:${colors[cats.indexOf(a.c)]||colors[0]}">${a.e.toUpperCase()}</i><span><b>${highlight(a.t)}</b><small>${highlight(filter?a.g:a.c)} · ${a.n?a.n+' 页 · ':''}${size(a)}</small></span></button><button class="pin ${on?'saved':''}" aria-label="${on?'取消收藏':'收藏'}" onclick="mark(${i})">${icon(2)}</button></div>`
 }).join(''):'<p class="empty">'+msg+'</p>')+'</article>'
}
function chips(values,current,kind){
 return '<div class="chips">'+['',...values].map((v,i)=>`<button class="${v===current?'active':''}" data-kind="${kind}" data-value="${esc(v).replaceAll('"','&quot;')}">${esc(v||'全部')}${kind==='group'&&v?' · '+items.filter(a=>a.c===filter&&a.g===v).length:''}</button>`).join('')+'</div>'
}
$('#view').addEventListener('click',e=>{
 const d=e.target.closest('[data-kind]')?.dataset
 if(!d)return
 if(d.kind==='course'){filter=d.value;group=fmt=''}
 if(d.kind==='group'){group=d.value;fmt=''}
 if(d.kind==='fmt')fmt=d.value
 render()
})
function render(){
 const q=words().length,p=q?1:page
 let h=''
 $('aside').style.display=p?'none':'flex'
 input.placeholder=filter?'在'+filter+'中搜索':'搜课程、章节或资料名'
 $('nav').innerHTML=tabs.map((v,i)=>`<button class="${p===i?'active':''}" onclick="go(${i})">${icon(i)+v}</button>`).join('')
 if(!p){
 h='<section><h2>按课程查找</h2><button onclick="go(1)">查看全部 ›</button></section><div class="grid">'+cats.slice(0,6).map((c,i)=>`<button onclick="go(1,cats[${i}])"><i style="background:${colors[i]}">${['∩','C⁺⁺','01','☆','Aa','∫'][i]}</i><b>${c}<small>${items.filter(a=>a.c===c).length} 份资料</small></b></button>`).join('')+'</div>'
 if(byKeys(recent).length)h+='<section><h2>继续学习</h2><button onclick="go(3)">最近打开 ›</button></section>'+list(byKeys(recent).slice(0,1))
 h+='<section><h2>期末复习</h2><small>精选资料</small></section>'+list(['discrete-review-bookmarks.html','CPP-Review.pdf','military-review.html','27道简答题.docx','口语话题.docx'].map(t=>items.find(a=>a.u.endsWith(t))).filter(Boolean))
 h+='<section><h2>学院与工具</h2></section><article class="links" style="flex-wrap:wrap"><button onclick="go(1,cats[7])">编程工具 ›</button><button onclick="go(1,cats[6])">培养方案 ›</button><a href="https://docs.qq.com/sheet/DYktueUFnY3dpcURC" target="_blank" rel="noopener">2027 核心竞赛 ↗</a></article>'
 }else{
 let data=p===2?byKeys(saved):p===3?byKeys(recent):items.filter(a=>!filter||a.c===filter)
 let controls=''
 if(p===1){
 if(filter){
 h='<button class="back" data-kind="course" data-value="">‹ 全部资料</button>'
 const order=['教师课件','习题答案','期末复习','期末试题','参考答案','含答案试卷']
 const groups=[...new Set(data.map(a=>a.g))].sort((a,b)=>order.indexOf(a)-order.indexOf(b))
 if(filter!=='高等数学')data.sort((a,b)=>groups.indexOf(a.g)-groups.indexOf(b.g))
 if(filter==='高等数学') controls+='<p>高数 2-1 · 第一学期期末真题。输入学年查卷，如 2023-2024。2016 年有两版，请按同名版本核对答案。</p>'
 if(groups.length>1)controls+=chips(groups,group,'group')
 data=data.filter(a=>!group||a.g===group)
 }else controls+=chips([...new Set(items.map(a=>a.c))],'','course')
 const types=[...new Set(data.map(type))]
 if(types.length>1)controls+=chips(types,fmt,'fmt')
 data=data.filter(a=>(!fmt||type(a)===fmt)&&matches(a))
 }
 h+='<section><h2>'+esc(filter||(q?'搜索结果':tabs[p]))+'</h2><small>'+data.length+' 份资料</small></section>'+controls
 h+=list(data,p===2?'轻点资料右侧的书签即可收藏。':p===3?'这里会显示最近打开的资料。':'没有匹配项。<button class="back" onclick="go(1)">清除搜索与筛选</button>')
 }
 $('#view').innerHTML=h
 document.querySelectorAll('.chips .active').forEach(el=>el.parentElement.scrollLeft=el.offsetLeft-el.parentElement.offsetLeft-65)
}
input.oninput=render
if(location.hash==="#gaoshu"){page=1;filter="高等数学"}
window.addEventListener("hashchange",()=>location.hash==="#gaoshu"?go(1,"高等数学"):go(0))
render()
if(location.protocol!=='file:'){
 document.head.insertAdjacentHTML('beforeend','<link rel="manifest" href="manifest.webmanifest">')
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
}
