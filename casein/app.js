{const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),won=n=>n.toLocaleString('ko-KR')+'원';
const LINK='https://love-witch.github.io/testweb/casein/',DAYS=['일','월','화','수','목','금','토'],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const IC={way:'M4 11l16-7-7 16-2-7z',call:'M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z',save:'M12 20S4 15 4 9a4 4 0 0 1 8-1.500a4 4 0 0 1 8 1.500c0 6-8 11-8 11z',share:'M12 15V4M8 8l4-4 4 4M5 13v6h14v-6'};
let stores=[],inMap=[],from=null,inApp=false,sort='new',shots=[],shotKind='전체',menuKind='전체',tab='info',pg={};const cond=new Set();

// 이 휴대폰에만 남는 것: 저장한 매장, 내가 써 본 리뷰, 쓰다 만 리뷰
const keep=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('casein-'+k))||{};localStorage.setItem('casein-'+k,JSON.stringify(v));return v}catch{return v||{}}};
let saved=keep('saved'),mine=keep('reviews'),drafts=keep('drafts');

const thumb=s=>'thumbs/'+s.id+'.webp',pic=(s,m)=>`menu/${s.id}-${m.img}.webp`;
const all=s=>[...(mine[s.id]?[{...mine[s.id],me:true}]:[]),...s.reviews],score=s=>{const a=all(s);return a.length?(a.reduce((n,r)=>n+r.score,0)/a.length).toFixed(1):'-'};
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n),day=d=>{const[y,m,x]=d.split('-');return`${y===seoul().date.slice(0,4)?'':y+'년 '}${+m}월 ${+x}일`};
// 영업 상태는 한국 시각으로 본다
const seoul=(add=0)=>{const d=new Date(Date.now()+9*36e5+add*864e5);return{date:d.toISOString().slice(0,10),dow:d.getUTCDay(),t:d.toISOString().slice(11,16)}};
const shut=(s,d)=>s.off.includes(d.date)||s.closed.includes(d.dow);
function state(s){const n=seoul(),h=s.hours,b=h.break;if(!shut(s,n)){if(n.t<h.open)return{on:false,l:'영업 전',x:`오늘 ${h.open}에 열어요`};if(n.t<h.close)return b&&n.t>=b[0]&&n.t<b[1]?{on:false,l:'쉬는 시간',x:`${b[1]}에 다시 열어요`}:{on:true,l:'영업 중',x:`${h.close}까지`+(h.last?`, 마지막 주문 ${h.last}`:'')}}
 for(let i=1;i<15;i++){const d=seoul(i);if(!shut(s,d))return{on:false,l:shut(s,n)?'오늘 휴무':'영업 종료',x:`${i===1?'내일':day(d.date)+' '+DAYS[d.dow]+'요일'} ${h.open}에 열어요`}}return{on:false,l:'휴무',x:''}}
const stateHTML=s=>{const a=state(s);return`<span class="${a.on?'now':'shut'}">${a.l}</span> ${esc(a.x)}`};
// 면적: 1평은 약 3.3058㎡, 주차 한 칸은 2.5m x 5m
const py=s=>Math.round(s.size/3.3058)+'평';
const size=s=>{const n=s.size/12.5,k=Math.ceil(n);return`<div class="size"><b>약 ${py(s)}</b><p>${esc(s.sizeNote)}</p><small>매장 면적 ${s.size}㎡</small><div class="lots" role="img" aria-label="주차 칸 약 ${Math.round(n)}개 넓이">${Array.from({length:k},(_,i)=>`<i style="--w:${Math.min(1,n-i)*100}%"></i>`).join('')}</div><p style="grid-column:1/-1">자동차 주차 칸 약 ${Math.round(n)}개를 붙인 넓이예요.</p></div>`};
const gap=(a,b)=>Math.hypot((a.pos[0]-b.pos[0])*88250,(a.pos[1]-b.pos[1])*111000),away=(a,b)=>{const m=gap(a,b);return m<1000?Math.round(m/10)*10+'m':(m/1000).toFixed(1)+'km'};
let hideToast;function toast(t){$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(hideToast);hideToast=setTimeout(()=>$('toast').classList.remove('on'),3200)}

// 쪽 나누기: 한 쪽에 PER개씩. pg에는 목록마다 지금 몇 쪽인지 남긴다
const PER={list:10,menu:8,photo:9,news:4,review:5};
const paged=(k,a)=>{const n=Math.max(1,Math.ceil(a.length/PER[k])),p=pg[k]=Math.min(n,Math.max(1,pg[k]||1));return{n,p,from:(p-1)*PER[k],a:a.slice((p-1)*PER[k],p*PER[k]),all:a.length}};
function pager(k,g,what){if(g.n<2)return'';const{n,p}=g,at=n<=5?Array.from({length:n},(_,i)=>i+1):p<=3?[1,2,3,0,n]:p>=n-2?[1,0,n-2,n-1,n]:[1,0,p,0,n],b=(i,l,x='')=>`<button data-page="${k}" data-p="${i}" ${x}>${l}</button>`;
 return`<div class="pager" role="navigation" aria-label="${esc(what)} 쪽 나누기"><div>${b(p-1,icon('M15 5l-7 7 7 7'),`aria-label="이전 쪽"${p===1?' disabled':''}`)}${at.map(i=>i?b(i,i,`aria-label="${i}쪽"${i===p?' aria-current="page"':''}`):'<span aria-hidden="true">…</span>').join('')}${b(p+1,icon('M9 5l7 7-7 7'),`aria-label="다음 쪽"${p===n?' disabled':''}`)}</div><small>${g.all}개 중 ${g.from+1}~${g.from+g.a.length}번째</small></div>`}
// 목록: 지도 안에 있고, 검색어와 조건에 맞는 매장
const CONDS={'영업 중':s=>state(s).on,'저장':s=>saved[s.id],'주차':s=>s.fac.includes('주차'),'포장':s=>s.fac.includes('포장'),'반려동물':s=>s.fac.includes('반려동물 동반')};
const words=s=>[s.name,s.kind,s.area,s.intro,s.menuTitle,s.station[0]+'역',...s.fac,...s.menu.flatMap(g=>[g.group,...g.items.map(i=>i.name)])].join(' ').toLowerCase();
const match=()=>{const q=$('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);return stores.filter(s=>q.every(w=>words(s).includes(w))&&[...cond].every(c=>CONDS[c](s)))};
function list(){const ok=match(),a=ok.filter(s=>inMap.includes(s.id)),some=cond.size||$('q').value.trim(),g=paged('list',a);
 $('count').textContent=a.length?`이 지도 안의 매장 ${a.length}곳`:some?(ok.length?'이 지도 안에는 맞는 매장이 없어요':'조건에 맞는 매장이 없어요'):'이 지도 안에는 등록된 매장이 없어요';
 $('items').innerHTML=g.a.map(s=>`<li><button class="row" data-id="${esc(s.id)}"><img src="${esc(thumb(s))}" alt="" width="124" height="92"><span><strong>${esc(s.name)}</strong><small>${esc(s.kind)}, ${esc(s.area)}, 약 ${py(s)}</small><small><span class="star">★ ${score(s)}</span> 리뷰 ${all(s).length}개${saved[s.id]?', <b class="kept">저장함</b>':''}</small><small>${stateHTML(s)}</small></span></button></li>`).join('')||`<li class="none">${ok.length?'지도를 옮기거나 모든 매장을 한눈에 보세요.<br><button data-do="all">모든 매장 보기</button>':'검색어나 조건을 지우면 다시 볼 수 있어요.<br><button data-do="clear">검색과 조건 지우기</button>'}</li>`;$('lp').innerHTML=pager('list',g,'매장')}
const onMap=ids=>{inMap=ids;pg.list=1;list()};onMap.moved=()=>area('');
const area=a=>{for(const b of $('areas').children)b.setAttribute('aria-pressed',b.dataset.a===a)};
function pick(a){const ok=match().filter(s=>a==='전체'||s.area===a);area(a);CaseMap.fit((ok.length?ok:stores.filter(s=>a==='전체'||s.area===a)).map(s=>s.id))}
function filter(move){const ok=match();CaseMap.only(ok.map(s=>s.id));for(const b of $('conds').children)b.setAttribute('aria-pressed',cond.has(b.dataset.c));if(move&&ok.length){area(ok.length===stores.length?'전체':'');CaseMap.fit(ok.map(s=>s.id))}pg.list=1;list()}
function clear(){$('q').value='';cond.clear();filter(true)}

function reviews(s){const a=all(s),n=a.length,tags=s.tags.map((t,i)=>[t,a.filter(r=>r.tags.includes(i)).length]).filter(t=>t[1]).sort((x,y)=>y[1]-x[1]),
 // 내 리뷰는 정렬과 상관없이 맨 앞에 둔다
 o=[...a].sort((x,y)=>(y.me?1:0)-(x.me?1:0)||(sort==='high'?y.score-x.score:sort==='low'?x.score-y.score:0)||(y.date>x.date)-(y.date<x.date)),g=paged('review',o),btn=`<button class="cta" data-do="write">${mine[s.id]?'내 리뷰 고치기':'리뷰 쓰기'}</button>`;
 if(!n)return`<h3>리뷰</h3><p class="empty">아직 리뷰가 없어요. 첫 리뷰를 남겨 보세요.</p>${btn}`;
 return`<h3>리뷰 ${n}개</h3><div class="score"><b>${score(s)}</b><div class="bars">${[5,4,3,2,1].map(k=>{const c=a.filter(r=>r.score===k).length;return`<div>${k}점<i style="--w:${c/n*100}%"></i>${c}개</div>`}).join('')}</div></div>
${tags.length?`<h4>이런 점이 좋았어요</h4><ul class="tags">${tags.map(([t,c])=>`<li style="--w:${c/n*100}%"><span>${esc(t)}</span><b>${c}</b></li>`).join('')}</ul>`:''}
<div class="rvtop" data-top>${btn}<label>정렬<select id="sort">${[['new','최신순'],['high','별점 높은순'],['low','별점 낮은순']].map(([v,l])=>`<option value="${v}"${v===sort?' selected':''}>${l}</option>`).join('')}</select></label></div>
<p class="note">화면 확인용으로 지어낸 샘플 리뷰예요.</p><ul class="rv">${g.a.map(r=>`<li><span class="star" role="img" aria-label="5점 만점에 ${r.score}점">${stars(r.score)}</span><small>${day(r.date)}</small>${r.me?'<span class="tag me">내 리뷰</span>':''}${r.text?`<p>${esc(r.text)}</p>`:''}${r.tags.length?`<p class="did">${r.tags.map(i=>esc(s.tags[i]||'')).join(', ')}</p>`:''}${r.reply?`<div class="reply"><b>사장님 답글</b><p>${esc(r.reply)}</p></div>`:''}</li>`).join('')}</ul>${pager('review',g,'리뷰')}`}
const album=s=>[...s.photos.map(([i,t])=>({k:'매장',src:`photos/${s.id}-${i}.webp`,t})),...s.menu.flatMap(g=>g.items).filter(m=>m.img!=null).map(m=>({k:s.menuTitle,src:pic(s,m),t:`${m.name} ${won(m.price)}`}))];
const chips=(k,a,on,what)=>a.length>2?`<div class="kinds" role="group" aria-label="${esc(what)}">${a.map(x=>`<button data-${k}="${esc(x)}" aria-pressed="${x===on}">${esc(x)}</button>`).join('')}</div>`:'';
// 탭마다 보여 줄 내용. 고른 탭 하나만 그린다
const TABS={
info(s){const h=s.hours,now=seoul(),week=[1,2,3,4,5,6,0],near=stores.filter(x=>x!==s).sort((a,b)=>gap(s,a)-gap(s,b)).slice(0,3);
return`<h3>매장 정보</h3><p>${esc(s.intro)}</p><dl><dt>주소</dt><dd>${esc(s.address)}</dd><dt>찾아오는 길</dt><dd>${esc(s.station[0])}역에서 직선으로 약 ${s.station[1]}m<br><span class="sub">${esc(s.way)}</span></dd>
<dt>영업시간</dt><dd><details><summary>오늘 ${shut(s,now)?'휴무':`${h.open}~${h.close}`}</summary><ul class="week">${week.map(d=>`<li${d===now.dow?' class="today"':''}><span>${DAYS[d]}요일</span><span>${s.closed.includes(d)?'정기 휴무':`${h.open}~${h.close}`}</span></li>`).join('')}</ul></details>${h.break?`쉬는 시간 ${h.break.join('~')}<br>`:''}${h.last?`마지막 주문 ${h.last}<br>`:''}<span class="sub">${esc(s.holiday)}</span></dd>
<dt>전화번호</dt><dd>${esc(s.phone)} (샘플 번호)</dd><dt>주차</dt><dd>${esc(s.parking)}</dd><dt>결제</dt><dd>${esc(s.pay.join(', '))}</dd></dl>${size(s)}
${near.length?`<h4>가까운 다른 매장</h4><ul class="more">${near.map(x=>`<li><button class="row" data-id="${esc(x.id)}"><img src="${esc(thumb(x))}" alt="" width="124" height="92" loading="lazy"><span><strong>${esc(x.name)}</strong><small>${esc(x.kind)}, ${esc(x.area)}</small><small>여기서 직선으로 약 ${away(s,x)}</small></span></button></li>`).join('')}</ul>`:''}`},
service:s=>`<h3>제공 서비스</h3>${s.services.length?`<ul class="lines">${s.services.map(([a,b])=>`<li><b>${esc(a)}</b><small>${esc(b)}</small></li>`).join('')}</ul>`:'<p class="empty">등록된 서비스가 없어요.</p>'}<h4>편의시설</h4><dl>${s.fac.length?`<dt>있어요</dt><dd>${esc(s.fac.join(', '))}</dd>`:''}${s.nofac.length?`<dt>없어요</dt><dd>${esc(s.nofac.join(', '))}</dd>`:''}</dl>`,
menu(s){const a=s.menu.flatMap(g=>g.items.map(m=>({...m,g:g.group}))).filter(m=>menuKind==='전체'||m.g===menuKind),g=paged('menu',a);let was='';
return`<h3>${esc(s.menuTitle)} ${a.length}개</h3>${chips('menu',['전체',...s.menu.map(g=>g.group)],menuKind,s.menuTitle+' 종류')}${a.length?`<ul class="menu" data-top>${g.a.map(m=>`${m.g!==was?(was=m.g,`<li class="gr"><h4>${esc(m.g)}</h4></li>`):''}<li${m.img==null?' class="np"':''}>${m.img==null?'':`<button data-shot="${esc(pic(s,m))}" aria-label="${esc(m.name)} 사진 크게 보기"><img src="${esc(pic(s,m))}" alt="" loading="lazy" width="92" height="69"></button>`}<div><b>${esc(m.name)}</b>${m.best?'<span class="best">대표</span>':''}${m.desc?`<small>${esc(m.desc)}</small>`:''}<em>${won(m.price)}</em></div></li>`).join('')}</ul>${pager('menu',g,s.menuTitle)}`:'<p class="empty">아직 등록된 내용이 없어요.</p>'}
${s.options?`<p class="note">${esc(s.options)}</p>`:''}<p class="note">가격은 안내용이에요. 카세인에서는 예약이나 주문을 받지 않아요.</p>`},
photo(s){const a=album(s),f=a.filter(p=>shotKind==='전체'||p.k===shotKind),g=paged('photo',f),kinds=[...new Set(a.map(p=>p.k))];
return`<h3>사진 ${f.length}장</h3>${chips('kind',['전체',...kinds],shotKind,'사진 종류')}${f.length?`<div class="shots" data-top>${g.a.map(p=>`<button data-shot="${esc(p.src)}" aria-label="${esc(p.t)} 크게 보기"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join('')}</div>${pager('photo',g,'사진')}`:'<p class="empty">아직 사진이 없어요.</p>'}`},
news(s){const g=paged('news',[...s.news].sort((x,y)=>(y.date>x.date)-(y.date<x.date)));
return`<h3>소식${g.all?` ${g.all}개`:''}</h3>${g.all?`<ul class="rv" data-top>${g.a.map(x=>`<li><span class="tag">${esc(x.tag)}</span><small>${day(x.date)}</small><p><b>${esc(x.title)}</b></p><p class="sub">${esc(x.text)}</p></li>`).join('')}</ul>${pager('news',g,'소식')}`:'<p class="empty">아직 소식이 없어요.</p>'}`},
review:reviews};
const names=s=>[['info','정보'],['service','서비스'],['menu',s.menuTitle],['photo','사진'],['news','소식'],['review','리뷰']];
const rate=s=>`<span class="star">★ ${score(s)}</span> <button class="lk" data-tab="review">리뷰 ${all(s).length}개</button>`;
const info=s=>`<span class="tag">샘플 매장</span><h2 tabindex="-1">${esc(s.name)}</h2><p class="sub">${esc(s.kind)}, ${esc(s.area)}, 약 ${py(s)}</p><p id="rate">${rate(s)}</p><p id="open">${stateHTML(s)}</p>
<div class="acts"><a href="https://map.kakao.com/link/to/${encodeURIComponent(s.name)},${s.pos[1]},${s.pos[0]}" target="_blank" rel="noopener">${icon(IC.way)}길찾기</a><button data-do="call">${icon(IC.call)}전화</button><button data-do="save" aria-pressed="${!!saved[s.id]}">${icon(IC.save)}<span>${saved[s.id]?'저장함':'저장'}</span></button><button data-do="share">${icon(IC.share)}공유</button></div>
<div id="tabtop"></div><div id="tabs" role="tablist" aria-label="매장 상세 항목">${names(s).map(([k,l])=>`<button role="tab" id="tab-${k}" data-tab="${k}" aria-controls="panel">${esc(l)}</button>`).join('')}</div>
<section id="panel" role="tabpanel" tabindex="-1"></section>`;
// 탭과 쪽은 주소에도 적어 둔다. 새로고침하거나 링크로 열어도 같은 곳이 보이고, 뒤로 가기는 한 번에 목록으로 간다
function draw(){const s=cur();$('panel').innerHTML=TABS[tab](s);$('panel').setAttribute('aria-labelledby','tab-'+tab);for(const b of $('tabs').children){const on=b.dataset.tab===tab;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1}
 const p=pg[tab]||1,h='#'+s.id+(tab!=='info'||p>1?'/'+tab:'')+(p>1?'/'+p:'');if(location.hash!==h)history.replaceState(history.state,'',h)}
const under=()=>$('tabtop').getBoundingClientRect().top-$('detail').getBoundingClientRect().top+$('detail').scrollTop;
function show(t,focus){if(!TABS[t])return;tab=t;draw();const d=$('detail'),y=under();
 // 내용이 화면 아래에 거의 가려져 있으면 탭을 위로 올려 바로 보이게 한다
 if(d.scrollTop>y||focus&&$('tabs').getBoundingClientRect().bottom>d.getBoundingClientRect().bottom-240)d.scrollTop=y;if(focus)$('tab-'+t).focus({preventScroll:true})}
// 탭 줄 바로 아래에 새 쪽의 첫 줄이 오게 한다
function turn(k,p){pg[k]=p;if(k==='list'){list();$('list').scrollTop=0;$('count').focus({preventScroll:true});return}draw();const d=$('detail'),e=$('panel').querySelector('[data-top]')||$('panel');d.scrollTop+=e.getBoundingClientRect().top-$('tabs').getBoundingClientRect().bottom-10;$('panel').focus({preventScroll:true})}
const TITLE=document.title,cur=()=>stores.find(s=>s.id===from);
function route(){const[id,t,n]=location.hash.slice(1).split('/'),s=stores.find(s=>s.id===id),d=$('detail'),to=TABS[t]?t:'info';
 if(s&&s.id===from&&!d.hidden){if(PER[to]&&n)pg[to]=+n||1;show(to);return}
 for(const x of stores)x.pin.classList.toggle('on',x===s);for(const x of document.querySelectorAll('dialog[open]'))x.close();
 if(!s){document.title=TITLE;if(!d.hidden){d.hidden=true;Tour.close();list();(document.querySelector(`#items .row[data-id="${from}"]`)||$('mc')).focus({preventScroll:true})}return}
 document.title=s.name+' | case:in';from=s.id;sort='new';shotKind=menuKind='전체';tab=to;pg={list:pg.list};if(PER[to])pg[to]=+n||1;$('info').innerHTML=info(s);draw();d.hidden=false;d.scrollTop=0;Tour.open(s.tour,thumb(s),s.name+' 실내');$('info').querySelector('h2').focus({preventScroll:true});if(matchMedia('(min-width:860px)').matches){area(s.area);CaseMap.fit([s.id])}}
const go=id=>{inApp=true;location.hash=id};
function leave(){if(!inApp){location.hash='map';return}inApp=false;const h=location.hash;history.back();setTimeout(()=>{if(location.hash===h)location.hash='map'},350)}

// 사진 크게 보기
function view(src){const s=cur(),a=album(s);shots=tab==='menu'?a.filter(p=>p.k===s.menuTitle):a.filter(p=>shotKind==='전체'||p.k===shotKind);const i=Math.max(0,shots.findIndex(p=>p.src===src)),roll=$('roll');roll.innerHTML=shots.map(p=>`<figure><img src="${esc(p.src)}" alt="${esc(p.t)}" loading="lazy"></figure>`).join('');$('dv').showModal();roll.scrollTo({left:i*roll.clientWidth,behavior:'instant'});caption()}
// 넘겨 보다가 닫으면, 마지막에 본 사진이 있는 쪽을 보여 준다
$('dv').addEventListener('close',()=>{const p=shots[last];if(!p||$('detail').hidden)return;if(tab==='photo'){const n=Math.floor(last/PER.photo)+1;if(n!==pg.photo){pg.photo=n;draw()}}[...$('panel').querySelectorAll('[data-shot]')].find(b=>b.dataset.shot===p.src)?.focus({preventScroll:true})});
let last=0;
const at=()=>Math.round($('roll').scrollLeft/($('roll').clientWidth||1));
function caption(){const i=at(),p=shots[i];if(p)last=i,$('cap').textContent=`${p.t} (${i+1}/${shots.length})`;$('pv').disabled=!i;$('nx').disabled=i>=shots.length-1}
const flip=d=>$('roll').scrollTo({left:(at()+d)*$('roll').clientWidth,behavior:still?'instant':'smooth'});
$('roll').addEventListener('scroll',caption,{passive:true});$('pv').onclick=()=>flip(-1);$('nx').onclick=()=>flip(1);$('dv').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();flip(d)}});

// 리뷰 쓰기: 시제품이라 이 휴대폰에만 저장한다
const form=$('rf'),draft=()=>({score:+(form.elements.score.value||0),tags:[...form.querySelectorAll('[name=tag]:checked')].map(e=>+e.value),text:$('rt').value});
function write(){const s=cur(),v=drafts[s.id]||mine[s.id]||{score:0,tags:[],text:''};$('rh').textContent=s.name+' 리뷰';
 $('rs').innerHTML=[1,2,3,4,5].map(k=>`<label><input type="radio" name="score" id="score-${k}" value="${k}"${v.score===k?' checked':''}><span aria-hidden="true">★</span><b class="vh">${k}점</b></label>`).join('');
 $('rk').innerHTML=s.tags.map((t,i)=>`<label><input type="checkbox" name="tag" id="tag-${i}" value="${i}"${v.tags.includes(i)?' checked':''}><span>${esc(t)}</span></label>`).join('');$('rt').value=v.text;$('re').textContent='';$('rd').hidden=!mine[s.id];paint();$('dr').showModal()}
function paint(){const n=draft().score;[...$('rs').children].forEach((l,i)=>l.classList.toggle('on',i<n))}
form.addEventListener('input',()=>{paint();$('re').textContent='';drafts[from]=draft();keep('drafts',drafts)});
form.addEventListener('submit',e=>{e.preventDefault();const v=draft();if(!v.score){$('re').textContent='별점을 먼저 골라 주세요.';$('score-1').focus();return}mine[from]={...v,text:v.text.trim(),date:mine[from]?.date||seoul().date};keep('reviews',mine);done('리뷰를 이 기기에 저장했어요')});
function done(t){delete drafts[from];keep('drafts',drafts);form.reset();$('dr').close();$('rate').innerHTML=rate(cur());sort='new';list();tab='review';turn('review',1);toast(t)}
$('rd').onclick=()=>{delete mine[from];keep('reviews',mine);done('내 리뷰를 지웠어요')};

const DO={all:()=>pick('전체'),clear,write,call:()=>toast('샘플 번호라서 전화를 걸 수 없어요'),
 save:b=>{const s=cur();if(saved[s.id])delete saved[s.id];else saved[s.id]=1;keep('saved',saved);b.setAttribute('aria-pressed',!!saved[s.id]);b.querySelector('span').textContent=saved[s.id]?'저장함':'저장';list();toast(saved[s.id]?'저장했어요. 목록의 저장 조건에서 모아 볼 수 있어요':'저장을 풀었어요')},
 share:async()=>{const u=LINK+'#'+from;if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{await navigator.share({title:cur().name+' | case:in',url:u});return}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(u);toast('매장 링크를 복사했어요')}catch{toast('복사하지 못했어요. '+u)}}};
function tap(e){const t=e.target.closest('[data-do],[data-tab],[data-page],[data-shot],[data-kind],[data-menu],.row');if(!t)return;const d=t.dataset;
 if(d.do)DO[d.do](t);else if(d.tab)show(d.tab,true);else if(d.page)turn(d.page,+d.p);else if(d.shot)view(d.shot);else if(d.kind||d.menu){const k=d.kind?'kind':'menu',v=d[k];if(d.kind){shotKind=v;pg.photo=1}else{menuKind=v;pg.menu=1}draw();[...$('panel').querySelectorAll(`[data-${k}]`)].find(b=>b.dataset[k]===v)?.focus({preventScroll:true})}else go(d.id)}
$('items').onclick=$('lp').onclick=$('info').onclick=tap;$('info').addEventListener('keydown',e=>{if(e.target.getAttribute('role')!=='tab')return;const k=Object.keys(TABS),i=k.indexOf(tab),n={ArrowRight:(i+1)%k.length,ArrowLeft:(i+k.length-1)%k.length,Home:0,End:k.length-1}[e.key];if(n===undefined)return;e.preventDefault();show(k[n],true)});$('info').addEventListener('change',e=>{if(e.target.id==='sort'){sort=e.target.value;pg.review=1;draw();$('sort').focus({preventScroll:true})}});
$('back').onclick=()=>Tour.isBig()?Tour.big(false):leave();
$('home').onclick=()=>{if(!$('detail').hidden)location.hash='map';if(stores.length)clear()};
$('zi').onclick=()=>CaseMap.zoom(1.7);$('zo').onclick=()=>CaseMap.zoom(1/1.7);
$('about').onclick=$('about2').onclick=()=>$('dlg').showModal();
for(const d of document.querySelectorAll('dialog')){d.addEventListener('click',e=>{if(e.target===d)d.close()});d.querySelector('[data-x]').onclick=()=>d.close()}
let typing;$('q').addEventListener('input',()=>{clearTimeout(typing);typing=setTimeout(()=>{if(!stores.length)return;if(!$('detail').hidden)location.hash='map';filter(true)},200)});
$('sf').addEventListener('submit',e=>{e.preventDefault();$('q').blur()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&!$('detail').hidden)$('back').click()});
addEventListener('hashchange',route);
(async()=>{try{const r=await fetch('stores.json',{cache:'no-cache'});if(!r.ok)throw 0;stores=await r.json();
 for(const s of stores){const b=document.createElement('button');b.className='pin';b.setAttribute('aria-label',s.name+' 보기');b.innerHTML='<span></span><b></b>';b.firstChild.style.backgroundImage=`url("${thumb(s)}"),var(--grad)`;b.lastChild.textContent=s.name.replace('샘플 ','');b.addEventListener('click',()=>{if(CaseMap.split(s.id))area('');else go(s.id)});s.pin=b}
 $('areas').innerHTML=['전체',...new Set(stores.map(s=>s.area))].map((a,i)=>`<button data-a="${esc(a)}" aria-pressed="${!i}">${esc(a)}</button>`).join('');$('areas').onclick=e=>{if(e.target.dataset.a)pick(e.target.dataset.a)};
 $('conds').innerHTML=Object.keys(CONDS).map(c=>`<button data-c="${c}" aria-pressed="false">${c}</button>`).join('');$('conds').onclick=e=>{const c=e.target.dataset.c;if(!c)return;cond.has(c)?cond.delete(c):cond.add(c);filter(false)};
 onMap(stores.map(s=>s.id));await CaseMap.init($('mc'),$('pins'),stores,onMap);route();setInterval(()=>{if($('detail').hidden)list();else $('open').innerHTML=stateHTML(cur())},60000)}
 catch(e){console.error(e);if(stores.length)route();else $('count').textContent='매장을 불러오지 못했어요. 페이지를 새로 열어 주세요.'}})()}
