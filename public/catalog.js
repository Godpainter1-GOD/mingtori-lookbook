const viewer=document.getElementById('viewer'),fullImage=document.getElementById('full-image');
let catalog=[],limit=12;const state={style:'all',kind:'all',collection:'all',look:'all',query:''};
const grid=document.getElementById('catalog-grid');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const names={emotions:'표정 컬렉션',hanbok:'한복',poses:'포즈 컬렉션',seer:'자연과 교감',sheet:'캐릭터 시트',turnaround:'턴어라운드',identity:'아이덴티티',clinic:'클리닉',street:'가을 산책',stage:'스테이지',blush:'블러시 룩',gestures:'제스처',lookbook:'시즌3 AI 패션'};
const styleLabel=s=>s==='real'?'실사':'웹툰';
const kindLabel=k=>({lookbook:'룩북',clothing:'의상',bag:'가방',shoes:'신발',accessory:'액세서리'}[k]);
function titleOf(i){if(i.title)return i.title.replace(/ · (웹툰|실사) /g,' · ');let title=Object.entries(names).filter(([k])=>i.name.includes(k)).at(-1)?.[1]||'밍토리 룩북';const range=i.name.match(/blush_(\d+_\d+)/);if(range)title+=' '+range[1].replace('_','–');const ver=i.name.match(/_v(\d+)$/);if(ver&&ver[1]!=='1')title+=' v'+ver[1];return title;}
function render(){
 const rows=catalog.filter(i=>(state.style==='all'||i.style===state.style)&&(state.kind==='all'||i.kind===state.kind)&&(state.collection==='all'||i.collection===state.collection)&&(state.look==='all'||i.look===state.look||i.looks?.includes(state.look))&&(!state.query||[titleOf(i),i.collection,styleLabel(i.style),kindLabel(i.kind)].join(' ').toLowerCase().includes(state.query)));
 document.getElementById('catalog-count').textContent=`${rows.length}개의 이미지`;
 grid.innerHTML=rows.slice(0,limit).map(i=>`<article><button class="archive-poster ${i.kind!=='lookbook'?'product-poster':''}" data-item="${i.key}" aria-label="${esc(titleOf(i))} ${styleLabel(i.style)} 크게 보기"><img src="${esc(i.file)}" alt="${esc(titleOf(i))} ${styleLabel(i.style)}" loading="lazy"><span class="badge">${styleLabel(i.style)}${i.is4k?' · 4K':''}</span></button><div class="card-title"><h3>${esc(titleOf(i))}</h3></div><p>${esc(i.collection)} · ${kindLabel(i.kind)}</p><div class="archive-pair"><button data-item="${i.key}">확대 보기 ↗</button><a href="${esc(i.file)}" download>${i.is4k?'4K ':''}다운로드 ↓</a></div></article>`).join('');
 grid.querySelectorAll('[data-item]').forEach(b=>b.addEventListener('click',()=>openItem(b.dataset.item)));
 document.getElementById('catalog-more').hidden=rows.length<=limit;document.getElementById('catalog-empty').hidden=Boolean(rows.length);
}
function openItem(key){const i=catalog.find(i=>i.key===key);if(!i)return;fullImage.src=i.file;fullImage.alt=titleOf(i);document.getElementById('viewer-title').textContent=titleOf(i)+' / '+styleLabel(i.style);viewer.showModal();window.dispatchEvent(new CustomEvent('lookbook-open',{detail:i}));document.body.style.overflow='hidden';viewer.querySelector('.viewer-scroll').scrollTop=0;}
document.getElementById('close').addEventListener('click',()=>viewer.close());viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});viewer.addEventListener('close',()=>document.body.style.overflow='');
document.querySelectorAll('[data-media]').forEach(b=>b.addEventListener('click',()=>{state.style=b.dataset.media;document.querySelectorAll('[data-media]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});limit=12;render()}));
function setKind(kind){state.kind=kind;document.querySelectorAll('[data-category]').forEach(x=>{const active=x.dataset.category===kind;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});limit=12;render();}
document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>setKind(b.dataset.category)));
document.querySelectorAll('[data-closet]').forEach(a=>a.addEventListener('click',()=>setKind(a.dataset.closet)));
document.getElementById('catalog-look').addEventListener('change',e=>{state.look=e.target.value;if(state.look!=='all'){state.collection='WINTER COLLECTION';document.getElementById('catalog-collection').value=state.collection;}limit=12;render()});
document.getElementById('catalog-collection').addEventListener('change',e=>{state.collection=e.target.value;state.look='all';document.getElementById('catalog-look').value='all';limit=12;render()});document.getElementById('catalog-search').addEventListener('input',e=>{state.query=e.target.value.toLowerCase().trim();limit=12;render()});document.getElementById('catalog-more').addEventListener('click',()=>{limit+=12;render()});
Promise.all(['archive.json','conversions.json','wardrobe.json'].map(file=>fetch(file).then(r=>{if(!r.ok)throw Error('Unable to load '+file);return r.json()}))).then(([originals,conversions,wardrobe])=>{
 const allowed=i=>![31,32].includes(i.id)&&!/rescue_armor|구조 아머/i.test(i.name+' '+i.collection);
 originals=originals.filter(allowed).sort((a,b)=>Number(Boolean(b.revised))-Number(Boolean(a.revised))||b.id-a.id);
 const main=['real','webtoon'].map(style=>({key:'main-'+style,title:'SOFT BLUE · 최신 룩북',file:'assets/MINGTORI_LOOKBOOK_'+(style==='real'?'REAL':'WEBTOON')+'_4K.png',style,kind:'lookbook',collection:'SOFT BLUE',is4k:true}));
 catalog=[...main,...originals.flatMap(i=>{const c=conversions.find(c=>c.id===i.id);const style=i.style||(c?.style==='real'?'webtoon':'real');return[{...i,key:'o'+i.id,style,kind:'lookbook'},...(c?[{...i,...c,key:'c'+i.id,kind:'lookbook'}]:[])]}),...wardrobe];
 catalog.sort((a,b)=>Number(b.collection==='WINTER COLLECTION')-Number(a.collection==='WINTER COLLECTION')||Number(b.collection.startsWith('CHARCOAL MUSE')&&b.kind==='lookbook')-Number(a.collection.startsWith('CHARCOAL MUSE')&&a.kind==='lookbook'));const named=['CHARCOAL MUSE','SOFT BLUE','SOFT GRAY','BLACK ROMANCE','IVORY BREEZE','CHARCOAL DAYS'];catalog=catalog.map(i=>({...i,collection:named.find(n=>titleOf(i).startsWith(n)||i.collection.startsWith(n))||i.collection})); const select=document.getElementById('catalog-collection');[...new Set(catalog.map(i=>i.collection))].forEach(c=>select.add(new Option(c,c)));window.mingtoriCatalog=catalog;window.dispatchEvent(new Event('catalog-ready'));render();
}).catch(()=>{document.getElementById('catalog-count').textContent='이미지를 불러오지 못했습니다. 페이지를 새로고침해주세요.'});

