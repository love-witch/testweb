{const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),won=n=>n.toLocaleString('ko-KR')+'원';
const LINK='https://love-witch.github.io/testweb/casein/',DAYS=['일','월','화','수','목','금','토'],still=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:860px)');
const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const IC={way:'M4 11l16-7-7 16-2-7z',call:'M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z',save:'M12 20S4 15 4 9a4 4 0 0 1 8-1.500a4 4 0 0 1 8 1.500c0 6-8 11-8 11z',share:'M12 15V4M8 8l4-4 4 4M5 13v6h14v-6',
 pin:'M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21zM12 7.200a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',clock:'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 7.500V12l3 2',size:'M4 4h16v16H4zM8 4v3M12 4v4M16 4v3M4 8h3M4 12h4M4 16h3',info:'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 11v5M12 8v.1',card:'M3 6h18v12H3zM3 10h18M6 15h4',
 train:'M7 4h10a2 2 0 0 1 2 2v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2zM5 11h14M9 14v.1M15 14v.1M8 17l-2 3M16 17l2 3',
 cube:'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',find:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.200 16.200L20.500 20.500',x:'M6 6l12 12M18 6L6 18',right:'M9 5l7 7-7 7',down:'M7 10l5 5 5-5',ok:'M5 12.500l5 5L19.500 7',chat:'M4 5h16v11H10l-4 4v-4H4z',food:'M7 3v7a2 2 0 0 0 4 0V3M9 12v9M17 3c-2 1-3 4-3 7h3M17 3v18'};
// 편의시설 그림
const FI={'와이파이':'M3 9.500a13 13 0 0 1 18 0M6.500 13a8 8 0 0 1 11 0M9.700 16.300a3.500 3.500 0 0 1 4.600 0M12 19.500v.1','콘센트':'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4','포장':'M5 8h14l-1 13H6zM9 11V6a3 3 0 0 1 6 0v5','화장실':'M7.500 3.500v.1M16.500 3.500v.1M5 8h5v6H9v7H6v-7H5zM16.500 8l3 7h-1.500v6h-3v-6h-1.500z','주차':'M4 4h16v16H4zM10 17V7.500h3a3 3 0 0 1 0 6h-3','반려동물':'M7 9.500v.1M10.500 6v.1M14.500 6v.1M18 9.500v.1M12.500 11c-2.500 0-5 3.500-5 5.500s2 2.500 3 2.500 1-.5 2-.5 1.500.5 2.500.5 2.500-.5 2.500-2.500-2.500-5.500-5-5.500z','반려동물 동반':'','휠체어 이용':'M10 3.500v.1M10 7v7h5l3 5M10 10h5M8 11.500a5 5 0 1 0 6 6.500','단체석':'M8.500 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 19c0-3 2.500-5 5.500-5s5.500 2 5.500 5M16 5.500a3 3 0 0 1 0 5.500M17 14.300c2.300.5 4 2.300 4 4.700','유아 의자':'M8 3v11h8M8 9h8v5M8 14l-2 7M16 14l2 7M7 18h10','교환':'M4 9h14l-4-4M20 15H6l4 4','선물 포장':'M4 9h16v4H4zM6 13v8h12v-8M12 9v12M12 9C9 9 7 7.500 7.500 5.500S11 4 12 9c1-5 4-5.500 4.500-3.500S15 9 12 9','입어 보는 곳':'M12 8V7a2 2 0 1 0-2-2M12 8l9 7H3zM6 15v6h12v-6','회의실':'M4 5h16v10H4zM12 15v5M8 20h8M8 11l3-3 2 2 3-3'};FI['반려동물 동반']=FI['반려동물'];
let stores=[],inMap=[],from=null,inApp=false,query='',by='near',sort='new',shots=[],shotKind='전체',menuKind='전체',tab='home',pg={},mode='3d',cat='',spotName='',real=Places.real;const cond=new Set();

// 이 휴대폰에만 남는 것: 저장한 매장, 내가 써 본 리뷰, 쓰다 만 리뷰, 최근 검색어
const keep=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('casein-'+k))||{};localStorage.setItem('casein-'+k,JSON.stringify(v));return v}catch{return v||{}}};
let saved=keep('saved'),mine=keep('reviews'),drafts=keep('drafts'),recent=[].concat(keep('recent').q||[]);

const thumb=s=>'thumbs/'+s.id+'.webp',pic=(s,m)=>`menu/${s.id}-${m.img}.webp`;
// 샘플 리뷰에 붙이는 지어낸 별명
const NICK=['망고젤리','오후네시','고양이발','산책러','두부한모','민트초코','느린우체통','라떼좋아','연두','밤산책','초코송이','구름빵','주말엔밖','감자전','소소한날','물빛','단골예약','책갈피'];
const all=s=>[...(mine[s.id]?[{...mine[s.id],me:true,who:'나'}]:[]),...s.reviews.map((r,i)=>({who:NICK[(i*5+s.id.length*3)%NICK.length],...r}))],score=s=>{const a=all(s);return a.length?(a.reduce((n,r)=>n+r.score,0)/a.length).toFixed(1):'-'};
const stars=n=>`<span class="star" role="img" aria-label="5점 만점에 ${n}점">${'★'.repeat(n)+'☆'.repeat(5-n)}</span>`,day=d=>{const[y,m,x]=d.split('-');return`${y===seoul().date.slice(0,4)?'':y+'년 '}${+m}월 ${+x}일`};
// 영업 상태는 한국 시각으로 본다
const seoul=(add=0)=>{const d=new Date(Date.now()+9*36e5+add*864e5);return{date:d.toISOString().slice(0,10),dow:d.getUTCDay(),t:d.toISOString().slice(11,16)}};
const shut=(s,d)=>s.off.includes(d.date)||s.closed.includes(d.dow);
function state(s){const n=seoul(),h=s.hours,b=h.break;if(!shut(s,n)){if(n.t<h.open)return{on:false,l:'영업 전',x:`오늘 ${h.open}에 열어요`};if(n.t<h.close)return b&&n.t>=b[0]&&n.t<b[1]?{on:false,l:'쉬는 시간',x:`${b[1]}에 다시 열어요`}:{on:true,l:'영업 중',x:`${h.close}까지`+(h.last?`, 마지막 주문 ${h.last}`:'')}}
 for(let i=1;i<15;i++){const d=seoul(i);if(!shut(s,d))return{on:false,l:shut(s,n)?'오늘 휴무':'영업 종료',x:`${i===1?'내일':day(d.date)+' '+DAYS[d.dow]+'요일'} ${h.open}에 열어요`}}return{on:false,l:'휴무',x:''}}
const stateHTML=s=>{const a=state(s);return`<span class="${a.on?'on1':'off1'}">${a.l}</span>${a.x?`<span class="dot">${esc(a.x)}</span>`:''}`};
// 면적: 1평은 약 3.3058㎡, 주차 한 칸은 2.5m x 5m
const py=s=>'약 '+Math.round(s.size/3.3058)+'평';
const size=s=>{const n=s.size/12.5;return`<div class="size"><b>${py(s)}</b><span class="sub">${s.size}㎡</span><p class="sub">${esc(s.sizeNote)}</p><div class="lots" role="img" aria-label="주차 칸 약 ${Math.round(n)}개 넓이">${Array.from({length:Math.ceil(n)},(_,i)=>`<i style="--w:${Math.min(1,n-i)*100}%"></i>`).join('')}</div><p class="sub">자동차 주차 칸 약 ${Math.round(n)}개를 붙인 넓이예요.</p></div>`};
const gap=(a,b)=>Math.hypot((a.pos[0]-b.pos[0])*88250,(a.pos[1]-b.pos[1])*111000),away=(a,b)=>{const m=gap(a,b);return m<1000?Math.round(m/10)*10+'m':(m/1000).toFixed(1)+'km'};
let hideToast;function toast(t){$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(hideToast);hideToast=setTimeout(()=>$('toast').classList.remove('on'),2800)}

// 쪽 나누기: 한 쪽에 PER개씩. pg에는 목록마다 지금 몇 쪽인지 남긴다
const PER={list:10,real:20,menu:8,photo:9,news:4,review:5};
const paged=(k,a)=>{const n=Math.max(1,Math.ceil(a.length/PER[k])),p=pg[k]=Math.min(n,Math.max(1,pg[k]||1));return{n,p,from:(p-1)*PER[k],a:a.slice((p-1)*PER[k],p*PER[k]),all:a.length}};
function pager(k,g,what){if(g.n<2)return'';const{n,p}=g,at=n<=5?Array.from({length:n},(_,i)=>i+1):p<=3?[1,2,3,0,n]:p>=n-2?[1,0,n-2,n-1,n]:[1,0,p,0,n],b=(i,l,x='')=>`<button data-page="${k}" data-p="${i}" ${x}>${l}</button>`;
 return`<div class="pager" role="navigation" aria-label="${esc(what)} 쪽 나누기"><div>${b(p-1,icon('M15 5l-7 7 7 7'),`aria-label="이전 쪽"${p===1?' disabled':''}`)}${at.map(i=>i?b(i,i,`aria-label="${i}쪽"${i===p?' aria-current="page"':''}`):'<span aria-hidden="true">…</span>').join('')}${b(p+1,icon('M9 5l7 7-7 7'),`aria-label="다음 쪽"${p===n?' disabled':''}`)}</div><small>${g.all}개 중 ${g.from+1}~${g.from+g.a.length}번째</small></div>`}
// 끌어 올리는 목록: peek 살짝, half 반, full 전부
const sheet=$('list'),app=$('app');let at='half';
const tall=()=>sheet.clientHeight,vis=k=>k==='full'?tall():k==='half'?Math.max(vis('peek'),Math.min(Math.round(app.clientHeight*.46),app.clientHeight-310)):$('grip').offsetHeight+8;
function snap(k){at=k;if(wide.matches){sheet.style.removeProperty('--y');sheet.classList.add('up');app.classList.remove('listing');$('tomap').hidden=true;CaseMap.inset(0,0);return}
 const v=vis(k);sheet.style.setProperty('--y',tall()-v+'px');sheet.classList.toggle('up',k==='full');app.classList.toggle('listing',k==='full');$('tomap').hidden=k!=='full';$('knob').setAttribute('aria-label',k==='full'?'목록 내리기':'목록 펼치기');$('knob').setAttribute('aria-expanded',k==='full');if(k!=='full'){$('scroll').scrollTop=0;app.style.setProperty('--v',v+'px');CaseMap.inset($('top').offsetHeight,v)}}
{let g=null,ate=false;const y0=()=>tall()-vis(at),
 start=(x,y)=>{g={x,y,on:false,base:y0(),t:performance.now()}},
 move=(x,y)=>{const d=y-g.y;if(!g.on){if(Math.abs(d)<6&&Math.abs(x-g.x)<6)return false;if(Math.abs(d)<Math.abs(x-g.x)){g=null;return false}g.on=true;sheet.classList.add('drag')}g.d=d;sheet.style.setProperty('--y',Math.max(0,Math.min(tall()-vis('peek'),g.base+d))+'px');return true},
 end=()=>{const h=g;g=null;if(!h?.on)return;ate=true;setTimeout(()=>ate=false,60);sheet.classList.remove('drag');const v=h.d/(performance.now()-h.t||1),K=['full','half','peek'],i=K.indexOf(at),to=h.base+h.d;
  if(Math.abs(v)>.45&&Math.abs(h.d)>24)snap(K[Math.min(2,Math.max(0,i+Math.sign(h.d)))]);else snap(K.reduce((a,k)=>Math.abs(tall()-vis(k)-to)<Math.abs(tall()-vis(a)-to)?k:a))};
 sheet.addEventListener('pointerdown',e=>{if(wide.matches||e.button||at==='full'&&!e.target.closest('#grip'))return;start(e.clientX,e.clientY);g.id=e.pointerId});
 sheet.addEventListener('pointermove',e=>{if(g?.id!==e.pointerId)return;const was=g.on;if(move(e.clientX,e.clientY)&&!was)sheet.setPointerCapture(e.pointerId)});
 for(const n of['pointerup','pointercancel'])sheet.addEventListener(n,e=>{if(g?.id===e.pointerId)end()});
 sheet.addEventListener('click',e=>{if(ate){e.stopPropagation();e.preventDefault()}},true);
 // 다 펼친 목록의 맨 위에서 아래로 당기면 목록이 내려간다
 const sc=$('scroll');sc.addEventListener('touchstart',e=>{if(!wide.matches&&at==='full'&&sc.scrollTop<=0&&e.touches.length===1)start(e.touches[0].clientX,e.touches[0].clientY)},{passive:true});
 sc.addEventListener('touchmove',e=>{if(!g||g.id!==undefined)return;const p=e.touches[0];if(!g.on&&p.clientY<g.y){g=null;return}if(move(p.clientX,p.clientY)&&e.cancelable)e.preventDefault()},{passive:false});
 for(const n of['touchend','touchcancel'])sc.addEventListener(n,()=>{if(g&&g.id===undefined)end()});
 sheet.addEventListener('wheel',e=>{if(!wide.matches&&at!=='full'&&e.deltaY>0)snap('full')},{passive:true});
 $('knob').onclick=()=>snap(at==='full'?'half':'full');$('tomap').onclick=()=>{snap('half');$('count').focus({preventScroll:true})};
 new ResizeObserver(()=>snap(at)).observe(app)}

// 목록: 지도 안에 있고, 검색어와 조건에 맞는 매장
const CONDS={'영업 중':[IC.clock,s=>state(s).on],'저장':[IC.save,s=>saved[s.id]],'주차':[FI['주차'],s=>s.fac.includes('주차')],'포장':[FI['포장'],s=>s.fac.includes('포장')],'반려동물':[FI['반려동물'],s=>s.fac.includes('반려동물 동반')]};
const BY={near:['가까운순','지도 가운데에서 가까운순',(a,b)=>CaseMap.far(a.pos)-CaseMap.far(b.pos)],score:['별점순','별점 높은순',(a,b)=>(+score(b)||0)-(+score(a)||0)],many:['리뷰순','리뷰 많은순',(a,b)=>all(b).length-all(a).length]};
const words=s=>[s.name,s.kind,s.area,s.intro,s.menuTitle,s.station[0]+'역',...s.fac,...s.menu.flatMap(g=>[g.group,...g.items.map(i=>i.name)])].join(' ').toLowerCase();
const split=q=>q.trim().toLowerCase().split(/\s+/).filter(Boolean),found=q=>{const w=split(q);return stores.filter(s=>w.every(x=>words(s).includes(x)))};
const match=()=>found(query).filter(s=>[...cond].every(c=>CONDS[c][1](s)));
const heart=(s,c)=>`<button class="${c}" data-do="save" data-id="${esc(s.id)}" aria-pressed="${!!saved[s.id]}" aria-label="${esc(s.name)} 저장">${icon(IC.save)}</button>`;
const card=s=>{const a=album(s).slice(1,6);return`<li class="card"><div class="strip"><button data-go="${esc(s.id)}" aria-label="${esc(s.name)} 3D로 보기"><img src="${esc(thumb(s))}" alt=""><span class="d3">${icon(IC.cube)}3D</span></button>${a.map(p=>`<button data-go="${esc(s.id)}/photo" aria-label="${esc(s.name)} 사진: ${esc(p.t)}"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join('')}</div>
<button class="go" data-go="${esc(s.id)}"><strong>${esc(s.name)}</strong><span class="k">${esc(s.kind)}</span> <span class="sm">샘플</span><p>${stateHTML(s)}</p><p><span class="star">★ ${score(s)}</span><span class="dot">리뷰 ${all(s).length}</span><span class="dot">${esc(s.area)}</span><span class="dot">${py(s)}</span></p><p class="int">${esc(s.intro)}</p></button>${heart(s,'heart')}</li>`};
// 공공데이터의 실제 가게: [이름, 갈래, 업종, 주소, 층, 경도, 위도]. 이 밖의 정보는 지어내지 않는다
const CATS={'음식점':IC.food,'카페':'M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9.500h1.500a2.500 2.500 0 0 1 0 5H17M8 3v2M12 3v2','빵과 간식':'M4 11a4 4 0 0 1 4-5h8a4 4 0 0 1 4 5c0 1-.6 1.700-1.500 2V19h-13v-6C4.600 12.700 4 12 4 11zM9.500 10v3M14.500 10v3','술집':'M6 7h9v13H6zM15 10h3v6h-3M9 11v5M12 11v5M6 7c0-3 3-3.500 4.500-2.500C12 3.500 15 4 15 7','가게':'M4 10l1.500-6h13L20 10M4 10h16M5 10v10h14V10M10 20v-6h4v6'};
const okItem=(r,w)=>(!cat||r[1]===cat)&&w.every(x=>(r[0]+' '+r[1]+' '+r[2]+' '+r[3]).toLowerCase().includes(x));
const shop=i=>{const r=real[i];return`<button class="shop" data-real="${i}">${icon(CATS[r[1]])}<span><b>${esc(r[0])}</b><small>${esc(r[2])}</small><small>${esc(r[3])}${r[4]?', '+esc(r[4]):''}</small></span></button>`};
const SRC=()=>`자료: 소상공인시장진흥공단 상가(상권)정보, ${Places.asof.replace(/^(\d+)-0?(\d+)$/,'$1년 $2월')} 기준`;
function place(ids){const one=ids.length===1,r=real[ids[0]];$('ph').textContent=one?r[0]:`이 자리의 가게 ${ids.length}곳`;
 $('pb').innerHTML=one?`<ul class="rows">${row(CATS[r[1]],`${esc(r[2])} <span class="sm">실제 가게</span>`)}${row(IC.pin,`<p>${esc(r[3])}${r[4]?', '+esc(r[4]):''}<button class="cp" data-do="copy" data-t="${esc(r[3])}">복사</button></p>`)}</ul><div class="acts"><a href="https://map.kakao.com/link/to/${encodeURIComponent(r[0])},${r[6]},${r[5]}" target="_blank" rel="noopener">${icon(IC.way)}길찾기</a><a href="https://map.kakao.com/link/search/${encodeURIComponent(r[3].split(' ').slice(0,2).join(' ')+' '+r[0])}" target="_blank" rel="noopener">${icon(IC.find)}카카오맵에서 찾기</a></div><p class="note">카세인에 가입한 매장이 아니라서 3D와 메뉴, 리뷰가 없어요. 문을 닫았거나 옮긴 가게가 섞여 있을 수 있어요.<br>${SRC()}</p>`:ids.map(shop).join('')+`<p class="note">${SRC()}</p>`;if(!$('dp').open)$('dp').showModal();$('dp').scrollTop=0}
function bars(){$('conds').innerHTML=mode==='real'?Object.keys(CATS).map(c=>`<button data-cat="${c}" aria-pressed="${c===cat}">${icon(CATS[c])}${c}</button>`).join(''):Object.keys(CONDS).map(c=>`<button data-c="${c}" aria-pressed="${cond.has(c)}">${icon(CONDS[c][0])}${c}</button>`).join('')}
function turnTo(m){mode=m;for(const b of $('mode').children)b.setAttribute('aria-pressed',b.dataset.m===m);$('areas').hidden=m==='real';bars();$('src').textContent=m==='real'?SRC()+'. 이름, 업종, 주소, 위치만 있는 실제 가게예요.':'3D 매장의 이름, 가격, 리뷰는 모두 지어낸 샘플이에요.';pg.real=1;scan.key='';if(m!=='real'){scanNo++;busy=false;CaseMap.hide(false);CaseMap.put('dots',[]);CaseMap.put('lumps',[])}snap(at)}
// 동네 가게: 멀리서는 지역마다 가게 수를, 가까이에서는 가게를 하나씩 보여 준다
const NEAR=13.8,cats=()=>cat?[Places.cats.indexOf(cat)]:[0,1,2,3,4],many=p=>cats().reduce((n,i)=>n+p.cat[i],0),num=n=>n.toLocaleString('ko-KR');
let seen=[],busy=false,fail=false,scanNo=0;scan.near=false;
async function scan(){if(mode!=='real')return;const me=++scanNo,b=CaseMap.view(),z=CaseMap.level(),near=z>=NEAR,c=CaseMap.mid();
 CaseMap.hide(!near);try{busy=true;fail=false;if(!Places.list.length||near)listReal();if(near)await Places.ensure(b);else await Places.load()}catch{if(me===scanNo){busy=false;fail=true;seen=[];listReal()}return}
 if(me!==scanNo||mode!=='real')return;busy=false;$('src').textContent=SRC()+'. 이름, 업종, 주소, 위치만 있는 실제 가게예요.';const inside=(x,y)=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3],w=split(query);
 if(near){seen=[];real.forEach((r,i)=>{if(inside(r[5],r[6])&&okItem(r,w))seen.push([i,CaseMap.far([r[5],r[6]],c)])});seen=seen.sort((x,y)=>x[1]-y[1]).map(x=>x[0]);CaseMap.put('dots',seen.map(i=>CaseMap.pt(real[i][5],real[i][6],{i,n:real[i][0]})));CaseMap.put('lumps',[])}
 else{const l=z<8.4?1:z<11?2:3,a=Places.list.filter(p=>p.l===l&&p.show&&many(p));if(scan.key!==l+cat){scan.key=l+cat;CaseMap.put('lumps',a.map(p=>CaseMap.pt(...p.at,{i:p.i,n:p.n,c:num(many(p)),o:-many(p)})))}CaseMap.put('dots',[]);seen=a.filter(p=>inside(...p.at)).sort((x,y)=>many(y)-many(x))}
 if(near)scan.key='';scan.near=near;listReal()}
const zone=p=>`<button class="shop" data-zone="${p.i}">${icon(IC.pin)}<span><b>${esc(p.n)}</b><small>${esc(p.up)}</small><small>${cat?esc(cat):'실제 가게'} ${num(many(p))}곳</small></span>${icon(IC.right)}</button>`;
// 지역으로 옮긴다. 그곳에 3D 매장이 없으면 동네 가게를 보여 준다
function visit(p,say){const Z={1:[8.6,9.4],2:[11.2,13],3:[14,15.4],4:[15.4,15.4]}[p.l];if(say){spotName=p.n;$('q').value=p.n;$('qx').hidden=false;query='';cond.clear();cat='';CaseMap.only(stores.map(s=>s.id));bars()}
 if(p.l===1&&say&&p.box[1][0]-p.box[0][0]<.5)CaseMap.bound(p.box,10,{maxZoom:Z[1]});else if(p.l===1)CaseMap.go(p.at,Z[0]);else if(p.l===2&&say&&p.box[1][0]-p.box[0][0]<.2&&p.box[1][1]-p.box[0][1]<.2)CaseMap.bound(p.box,10,{maxZoom:Z[1]});else CaseMap.go(p.at,Z[0]+(p.l===2?.2:.4));
 if(say){area('');const m=.006,[[w,s],[e,n]]=p.box,has=stores.some(x=>x.pos[0]>=w-m&&x.pos[0]<=e+m&&x.pos[1]>=s-m&&x.pos[1]<=n+m);if(mode==='3d'&&!has)turnTo('real');if(at!=='half')snap('half')}}
function listReal(){$('by').hidden=true;const near=busy?CaseMap.level()>=NEAR:!!scan.near,w=split(query),g=paged('real',seen);
 if(busy&&near||!Places.list.length&&!fail){$('count').textContent='가게를 불러오는 중';if(!seen.length||!Places.list.length){$('items').innerHTML=lastList='<li class="sk2"><i></i><i></i><i></i></li>';$('lp').innerHTML=''}return}
 $('count').innerHTML=fail?'가게를 불러오지 못했어요':near?(seen.length?`이 지도 안의 실제 가게 <b>${num(seen.length)}</b>곳, 가까운순`:'맞는 가게가 없어요'):w.length?'조금 더 확대해 주세요':`이 지도 안의 지역 <b>${seen.length}</b>곳, 가게 많은순`;
 const h=fail?`<li class="none">${icon(IC.info)}<b>연결을 확인해 주세요</b>인터넷이 끊겼을 수 있어요.<br><button data-do="rescan">다시 불러오기</button></li>`:!near&&w.length?`<li class="none">${icon(IC.find)}<b>가게 이름은 동네 안에서 찾아요</b>지도를 확대하면 "${esc(query)}"에 맞는 가게가 나와요.<br><button data-do="closer">가운데로 확대하기</button></li>`:g.a.map(i=>`<li>${near?shop(i):zone(i)}</li>`).join('')||`<li class="none">${icon(IC.pin)}${w.length||cat?'<b>이 지도 안에는 없어요</b>지도를 옮기거나 검색을 지워 보세요.<br><button data-do="clear">검색과 갈래 지우기</button>':'<b>이 자리에는 가게가 없어요</b>지도를 옮기거나 줄여 보세요.'}</li>`;if(h!==lastList)$('items').innerHTML=lastList=h;$('lp').innerHTML=pager('real',g,near?'가게':'지역')}
let lastList='';
function list(){if(mode==='real')return listReal();const ok=match(),a=ok.filter(s=>inMap.includes(s.id)).sort(BY[by][2]),some=cond.size||query,g=paged('list',a);
 $('count').innerHTML=a.length?`이 지도 안의 매장 <b>${a.length}</b>곳`:some?(ok.length?'이 지도 안에는 맞는 3D 매장이 없어요':'맞는 매장이 없어요'):'이 지도 안에는 3D 매장이 없어요';$('by').hidden=!a.length;$('by').firstChild.textContent=BY[by][0];
 const h=g.a.map(card).join('')||`<li class="none">${icon(ok.length?IC.pin:IC.find)}${ok.length?'<b>3D 매장은 아직 서울에만 있어요</b>이 지역의 실제 가게는 동네 가게에서 볼 수 있어요.<br><button data-do="town">동네 가게 보기</button> <button data-do="all">3D 매장으로 가기</button>':cond.has('저장')&&!stores.some(s=>saved[s.id])?'<b>아직 저장한 매장이 없어요</b>매장 옆의 하트를 누르면 여기에 모여요.<br><button data-do="clear">모든 매장 보기</button>':'<b>찾는 매장이 없어요</b>검색어나 조건을 바꿔 보세요.<br><button data-do="clear">검색과 조건 지우기</button>'}</li>`;if(h!==lastList)$('items').innerHTML=lastList=h;$('lp').innerHTML=pager('list',g,'매장')}
const onMap=ids=>{inMap=ids;pg.list=1;list()};onMap.moved=()=>{area('');if(spotName&&$('q').value===spotName&&!finding()){$('q').value=spotName='';$('qx').hidden=true}};onMap.still=()=>{if(mode==='real'){pg.real=1;scan()}else if(by==='near')list()};
const area=a=>{for(const b of $('areas').children)b.setAttribute('aria-pressed',b.dataset.a===a)};
function pick(a){const ok=match().filter(s=>a==='전체'||s.area===a);area(a);CaseMap.fit((ok.length?ok:stores.filter(s=>a==='전체'||s.area===a)).map(s=>s.id))}
function filter(move){const ok=match();CaseMap.only(ok.map(s=>s.id));bars();if(mode==='real'){pg.real=1;scan();$('scroll').scrollTop=0;return}if(move&&ok.length){area(ok.length===stores.length?'전체':'');CaseMap.fit(ok.map(s=>s.id))}pg.list=1;list();$('scroll').scrollTop=0}
function clear(){query=spotName=$('q').value='';$('qx').hidden=true;cond.clear();cat='';filter(true)}

// 검색 화면
const HOT=['성수동','부산 해운대구','제주시','강남역','크림라떼','비빔밥','콘센트'];
const way=({p})=>`<button class="hit" data-zone="${p.i}" data-say="1">${icon(p.l===4?IC.train:IC.pin)}<span>${mark(p.n,split($('q').value))}<small>${p.l===4?'':p.l===1?'시도 · ':''}${esc(p.up||'전체')}${p.l<4?` · 실제 가게 ${num(p.sum)}곳`:''}</small></span></button>`;
const mark=(t,w)=>{const l=t.toLowerCase(),x=w.find(x=>l.includes(x));if(!x)return esc(t);const i=l.indexOf(x);return esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+x.length))+'</mark>'+esc(t.slice(i+x.length))};
function find(){const v=$('q').value,w=split(v);$('qx').hidden=!v;
 if(!w.length){$('find').innerHTML=(recent.length?`<h3>최근 검색<button data-do="forget">모두 지우기</button></h3>${recent.map((q,i)=>`<div class="rec"><button class="hit" data-q="${esc(q)}">${icon(IC.clock)}<span>${esc(q)}</span></button><button data-do="drop" data-i="${i}" aria-label="${esc(q)} 지우기">${icon(IC.x)}</button></div>`).join('')}`:'')+`<h3>이런 검색은 어때요?</h3><div class="chips" role="group" aria-label="추천 검색어">${HOT.map(q=>`<button data-q="${q}">${q}</button>`).join('')}</div>`;return}
 const m=stores.flatMap(s=>s.menu.flatMap(g=>g.items).filter(i=>w.every(x=>i.name.toLowerCase().includes(x))).map(i=>[s,i])),s=found(v).filter(s=>w.some(x=>s.name.toLowerCase().includes(x))||!m.some(([y])=>y===s)),ar=Places.find(v,6),rl=[];for(let i=0;i<real.length&&rl.length<400;i++)if(w.every(x=>real[i][0].toLowerCase().includes(x)))rl.push(i);
 $('find').innerHTML=ar.map(way).join('')+s.slice(0,8).map(s=>`<button class="hit" data-go="${esc(s.id)}"><img src="${esc(thumb(s))}" alt=""><span>${mark(s.name,w)}<small>${esc(s.kind)} · ${esc(s.area)}</small></span></button>`).join('')+m.slice(0,10).map(([s,i])=>`<button class="hit" data-go="${esc(s.id)}/menu">${i.img==null?icon(IC.food):`<img src="${esc(pic(s,i))}" alt="">`}<span>${mark(i.name,w)}<small>${esc(s.name)} · ${won(i.price)}</small></span></button>`).join('')+(rl.length?`<h3>둘러본 동네의 실제 가게<span class="sub">${rl.length}곳</span></h3>`+rl.slice(0,10).map(i=>`<button class="hit" data-real="${i}">${icon(CATS[real[i][1]])}<span>${mark(real[i][0],w)}<small>${esc(real[i][2])} · ${esc(real[i][3])}</small></span></button>`).join('')+(rl.length>10?`<button class="more" data-do="rest">모두 보기${icon(IC.right)}</button>`:''):'')||`<div class="none">${icon(IC.find)}<b>검색 결과가 없어요</b>지역, 역, 매장, 메뉴 이름으로 찾아보세요.</div>`}
const finding=()=>app.classList.contains('finding');
function look(on){if(on===finding())return;app.classList.toggle('finding',on);$('find').hidden=!on;if(on){find();Places.load().then(()=>{if(finding())find()}).catch(()=>{})}else{$('q').value=query||spotName;$('qx').hidden=!$('q').value;$('q').blur()}}
function done1(q){recent=[q,...recent.filter(x=>x!==q)].slice(0,8);keep('recent',{q:recent})}
const shutFind=()=>{if(finding()||location.hash==='#search')location.replace('#map');$('q').blur()};
// 지역이나 역 이름이면 그곳으로 가고, 매장이나 메뉴 이름이면 매장을 고른다
async function search(q){q=q.trim();if(!q){query=spotName='';shutFind();$('q').value='';$('qx').hidden=true;filter(true);return}
 done1(q);$('q').value=q;let hit=null;try{await Places.load();hit=Places.find(q,1)[0]}catch{}
 const w=split(q),own=found(q).filter(s=>w.every(x=>[s.name,...s.menu.flatMap(g=>g.items.map(i=>i.name))].join(' ').toLowerCase().includes(x))).length||(hit?0:found(q).length);if(hit&&(hit.s===0||hit.s===2&&!own)){done1(q);shutFind();visit(hit.p,true);return}
 spotName='';query=q;cat='';shutFind();$('q').value=q;$('qx').hidden=false;if(own)turnTo('3d');else if(mode!=='real')turnTo('real');filter(true);if(at==='peek')snap('half')}
function pickZone(i,say){const p=Places.list[i];if(!p)return;if(say){done1(Places.label(p));shutFind()}visit(p,say)}

const album=s=>[...s.photos.map(([i,t])=>({k:'매장',src:`photos/${s.id}-${i}.webp`,t})),...s.menu.flatMap(g=>g.items).filter(m=>m.img!=null).map(m=>({k:s.menuTitle,src:pic(s,m),t:`${m.name} ${won(m.price)}`}))];
const chips=(k,a,on,what)=>a.length>2?`<div class="chips" role="group" aria-label="${esc(what)}">${a.map(x=>`<button data-${k}="${esc(x)}" aria-pressed="${x===on}">${esc(x)}</button>`).join('')}</div>`:'';
const more=(t,l)=>`<button class="more" data-tab="${t}">${l}${icon(IC.right)}</button>`;
const row=(ic,h)=>`<li>${icon(ic)}<div>${h}</div></li>`,station=s=>`<span class="stn" style="background:${s.station[0]==='한강진'?'#a5500a':'#00813a'}">${s.station[0]==='한강진'?'6':'2'}</span>${esc(s.station[0])}역에서 직선으로 약 ${s.station[1]}m`;
const dish=(s,m)=>`<li><div>${m.best?'<span class="best">대표</span>':''}<b>${esc(m.name)}</b>${m.desc?`<small>${esc(m.desc)}</small>`:''}<em>${won(m.price)}</em></div>${m.img==null?'':`<button data-shot="${esc(pic(s,m))}" aria-label="${esc(m.name)} 사진 크게 보기"><img src="${esc(pic(s,m))}" alt="" loading="lazy"></button>`}</li>`;
const say=(s,r)=>`<li><div class="who"><i aria-hidden="true">${esc(r.who[0])}</i><div>${esc(r.who)}<small>${stars(r.score)} ${day(r.date)}</small></div>${r.me?'<button class="ed" data-do="write">고치기</button>':''}</div>${r.text?`<p class="tx cut">${esc(r.text)}</p>`:''}${r.tags.length?`<ul class="did">${r.tags.map(i=>`<li>${esc(s.tags[i]||'')}</li>`).join('')}</ul>`:''}${r.reply?`<div class="reply"><b>사장님 답글</b>${esc(r.reply)}</div>`:''}</li>`;
const post=x=>`<li><span class="best">${esc(x.tag)}</span><b>${esc(x.title)}</b><p>${esc(x.text)}</p><small>${day(x.date)}</small></li>`,newest=(x,y)=>(y.date>x.date)-(y.date<x.date);
const total=(s,a)=>`<div class="score"><div><b>${score(s)}</b>${stars(Math.round(+score(s)))}</div><div class="bars">${[5,4,3,2,1].map(k=>{const c=a.filter(r=>r.score===k).length;return`<div><span>${k}점</span><i style="--w:${c/a.length*100}%"></i><span>${c}</span></div>`}).join('')}</div></div>`;
const likes=(s,a,n)=>{const t=s.tags.map((t,i)=>[t,a.filter(r=>r.tags.includes(i)).length]).filter(t=>t[1]).sort((x,y)=>y[1]-x[1]).slice(0,n),top=t[0]?.[1];return t.length?`<ul class="tags">${t.map(([t,c])=>`<li style="--w:${c/top*100}%"><span>${esc(t)}</span><b>${c}</b></li>`).join('')}</ul>`:''};
const serve=s=>`<ul class="lines">${s.services.map(([a,b])=>`<li><b>${esc(a)}</b><small>${esc(b)}</small></li>`).join('')}</ul>`;
const sec=(h,b)=>`<section>${h?`<h3>${h}</h3>`:''}${b}</section>`;
// 탭마다 보여 줄 내용. 고른 탭 하나만 그린다
const TABS={
home(s){const h=s.hours,now=seoul(),a=all(s),al=album(s),dishes=s.menu.flatMap(g=>g.items),show=[...dishes].sort((x,y)=>(y.best?2:0)+(y.img!=null)-(x.best?2:0)-(x.img!=null)).slice(0,3),near=stores.filter(x=>x!==s).sort((x,y)=>gap(s,x)-gap(s,y)).slice(0,6),news=[...s.news].sort(newest)[0];
return sec('',`<ul class="rows">${row(IC.pin,`<p>${esc(s.address)}<button class="cp" data-do="copy" data-t="${esc(s.address)}">복사</button></p><p>${station(s)}</p><p class="sub">${esc(s.way)}</p>`)}
${row(IC.clock,`<details><summary><span>${stateHTML(s)}</span>${icon(IC.down)}</summary><ul class="week">${[1,2,3,4,5,6,0].map(d=>`<li${d===now.dow?' class="t"':''}><span>${DAYS[d]}</span><span>${s.closed.includes(d)?'정기 휴무':`${h.open} ~ ${h.close}`}</span></li>`).join('')}</ul></details>${h.break?`<p class="sub">쉬는 시간 ${h.break.join(' ~ ')}</p>`:''}${h.last&&!state(s).on?`<p class="sub">마지막 주문 ${h.last}</p>`:''}<p class="sub">${esc(s.holiday)}</p>`)}
${row(IC.call,`${esc(s.phone)} <span class="sub">샘플 번호</span>`)}${row(IC.size,`${py(s)} <span class="sub">${s.size}㎡, ${esc(s.sizeNote)}</span>`)}${s.fac.length?row(IC.info,esc(s.fac.join(', '))):''}</ul>
<a id="mini" href="https://map.kakao.com/link/map/${spot(s)}" target="_blank" rel="noopener" aria-label="카카오맵에서 위치 보기"><i></i><span>카카오맵에서 보기</span></a>`)
+(s.services.length?sec('제공 서비스',serve(s)+more('info','편의시설과 매장 정보 보기')):'')
+(show.length?sec(`${esc(s.menuTitle)} <em>${dishes.length}</em>`,`<ul class="menu">${show.map(m=>dish(s,m)).join('')}</ul>${more('menu',esc(s.menuTitle)+' 모두 보기')}`):'')
+(al.length?sec(`사진 <em>${al.length}</em>`,`<div class="shots mos">${al.slice(0,5).map((p,i)=>`<button ${i===4&&al.length>5?'data-tab="photo" aria-label="사진 모두 보기"':`data-shot="${esc(p.src)}" aria-label="${esc(p.t)} 크게 보기"`}><img src="${esc(p.src)}" alt="" loading="lazy">${i===4&&al.length>5?`<u>+${al.length-5}</u>`:''}</button>`).join('')}</div>`):'')
+sec(`리뷰 <em>${a.length}</em>`,a.length?total(s,a)+likes(s,a,3)+`<ul class="rv">${[...a].sort((x,y)=>(y.me?1:0)-(x.me?1:0)||newest(x,y)).slice(0,2).map(r=>say(s,r)).join('')}</ul>`+more('review','리뷰 모두 보기'):'<p class="empty">아직 리뷰가 없어요.</p>'+more('review','첫 리뷰 쓰기'))
+(news?sec('새 소식',`<ul class="nw">${post(news)}</ul>${more('news','소식 모두 보기')}`):'')
+(near.length?sec('가까운 다른 매장',`<div class="strip near">${near.map(x=>`<button data-go="${esc(x.id)}"><img src="${esc(thumb(x))}" alt="" loading="lazy">${esc(x.name)}<small>${esc(x.kind)} · ${away(s,x)}</small></button>`).join('')}</div>`):'')},
menu(s){const a=s.menu.flatMap(g=>g.items.map(m=>({...m,g:g.group}))).filter(m=>menuKind==='전체'||m.g===menuKind),g=paged('menu',a);let was='';
return sec(`${esc(s.menuTitle)} <em>${a.length}</em>`,`${chips('menu',['전체',...s.menu.map(g=>g.group)],menuKind,s.menuTitle+' 종류')}${a.length?`<ul class="menu" data-top>${g.a.map(m=>`${m.g!==was&&menuKind==='전체'?(was=m.g,`<li class="gr">${esc(m.g)}</li>`):''}${dish(s,m)}`).join('')}</ul>${pager('menu',g,s.menuTitle)}`:'<p class="empty">아직 등록된 내용이 없어요.</p>'}
<p class="note">${s.options?esc(s.options)+'<br>':''}가격은 안내용이에요. 카세인에서는 예약이나 주문을 받지 않아요.</p>`)},
review(s){const a=all(s),n=a.length,btn=`<button class="more" data-do="write">${icon('M4 20l1-4L16 5l3 3L8 19z')} ${mine[s.id]?'내 리뷰 고치기':'리뷰 쓰기'}</button>`;
 if(!n)return sec('리뷰',`<p class="empty">아직 리뷰가 없어요.<br>첫 리뷰를 남겨 보세요.</p>${btn}`);
 // 내 리뷰는 정렬과 상관없이 맨 앞에 둔다
 const o=[...a].sort((x,y)=>(y.me?1:0)-(x.me?1:0)||(sort==='high'?y.score-x.score:sort==='low'?x.score-y.score:0)||newest(x,y)),g=paged('review',o),l=likes(s,a,9);
 return sec(`리뷰 <em>${n}</em>`,total(s,a)+btn)+(l?sec('이런 점이 좋았어요',l):'')+sec('',`<div class="sorts" data-top role="group" aria-label="리뷰 정렬">${[['new','최신순'],['high','별점 높은순'],['low','별점 낮은순']].map(([v,l])=>`<button data-sort="${v}" aria-pressed="${v===sort}">${l}</button>`).join('')}</div><ul class="rv">${g.a.map(r=>say(s,r)).join('')}</ul>${pager('review',g,'리뷰')}<p class="note">화면 확인용으로 지어낸 샘플 리뷰예요.</p>`)},
photo(s){const a=album(s),f=a.filter(p=>shotKind==='전체'||p.k===shotKind),g=paged('photo',f),kinds=[...new Set(a.map(p=>p.k))];
return sec(`사진 <em>${f.length}</em>`,`${chips('kind',['전체',...kinds],shotKind,'사진 종류')}${f.length?`<div class="shots" data-top>${g.a.map(p=>`<button data-shot="${esc(p.src)}" aria-label="${esc(p.t)} 크게 보기"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join('')}</div>${pager('photo',g,'사진')}`:'<p class="empty">아직 사진이 없어요.</p>'}`)},
news(s){const g=paged('news',[...s.news].sort(newest));
return sec(`소식 <em>${g.all||''}</em>`,g.all?`<ul class="rv nw" data-top>${g.a.map(post).join('')}</ul>${pager('news',g,'소식')}`:'<p class="empty">아직 소식이 없어요.</p>')},
info:s=>sec('소개',`<p>${esc(s.intro)}</p>`)+(s.services.length?sec('제공 서비스',serve(s)):'')
+sec('편의시설',`<ul class="fac">${s.fac.map(f=>`<li>${icon(FI[f]||IC.ok)}${esc(f)}</li>`).join('')}${s.nofac.map(f=>`<li class="x">${icon(FI[f]||IC.x)}<span>${esc(f)}<br>없음</span></li>`).join('')}</ul>`)
+sec('매장 넓이',size(s))+sec('주차와 결제',`<ul class="rows">${row(FI['주차'],esc(s.parking))}${row(IC.card,esc(s.pay.join(', ')))}</ul>`)};
const names=s=>[['home','홈'],['menu',s.menuTitle],['review','리뷰'],['photo','사진'],['news','소식'],['info','정보']];
const spot=s=>`${encodeURIComponent(s.name+' (샘플)')},${s.pos[1]},${s.pos[0]}`;
const rate=s=>`<span class="star">★ ${score(s)}</span><span class="dot"><button class="lk" data-tab="review">리뷰 ${all(s).length}</button></span><span class="dot">${esc(s.area)}</span><span class="dot">${py(s)}</span>`;
const info=s=>`<div class="head"><h2 tabindex="-1">${esc(s.name)}</h2><span class="k">${esc(s.kind)}</span> <span class="sm">샘플</span><p id="rate">${rate(s)}</p><p id="open">${stateHTML(s)}</p><p class="int">${esc(s.intro)}</p></div>
<div class="acts"><button data-do="call">${icon(IC.call)}전화</button><button data-do="save" data-id="${esc(s.id)}" aria-pressed="${!!saved[s.id]}">${icon(IC.save)}저장</button><a href="https://map.kakao.com/link/to/${spot(s)}" target="_blank" rel="noopener">${icon(IC.way)}길찾기</a><button data-do="share">${icon(IC.share)}공유</button></div>
<div id="tabtop"></div><div id="tabs" role="tablist" aria-label="매장 상세 항목">${names(s).map(([k,l])=>`<button role="tab" id="tab-${k}" data-tab="${k}" aria-controls="panel">${esc(l)}</button>`).join('')}</div>
<div id="panel" role="tabpanel" tabindex="-1"></div>`;
// 탭과 쪽은 주소에도 적어 둔다. 새로고침하거나 링크로 열어도 같은 곳이 보이고, 뒤로 가기는 한 번에 목록으로 간다
function draw(){const s=cur();$('panel').innerHTML=TABS[tab](s);$('panel').setAttribute('aria-labelledby','tab-'+tab);for(const b of $('tabs').children){const on=b.dataset.tab===tab;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1}
 if(!$('detail').hidden)fill();
 const p=pg[tab]||1,h='#'+s.id+(tab!=='home'||p>1?'/'+tab:'')+(p>1?'/'+p:'');if(location.hash!==h)history.replaceState(history.state,'',h)}
// 화면에 놓인 뒤에야 할 수 있는 일: 작은 지도 그리기, 긴 글에 더보기 붙이기
function fill(){const m=$('mini');if(m)CaseMap.shot(m,cur().pos);for(const p of $('panel').querySelectorAll('.tx.cut'))if(p.scrollHeight>p.clientHeight+2)p.insertAdjacentHTML('afterend','<button class="un" data-do="open">더보기</button>');else p.classList.remove('cut')}
const under=()=>$('tabtop').getBoundingClientRect().top-$('detail').getBoundingClientRect().top+$('detail').scrollTop-41;
function show(t,focus){if(!TABS[t])return;tab=t;draw();const d=$('detail'),y=under();
 // 내용이 화면 아래에 거의 가려져 있으면 탭을 위로 올려 바로 보이게 한다
 if(d.scrollTop>y||focus&&$('tabs').getBoundingClientRect().bottom>d.getBoundingClientRect().bottom-240)d.scrollTop=y;if(focus)$('tab-'+t).focus({preventScroll:true})}
// 탭 줄 바로 아래에 새 쪽의 첫 줄이 오게 한다
function turn(k,p){pg[k]=p;if(k==='list'||k==='real'){list();$('scroll').scrollTop=0;$('count').focus({preventScroll:true});return}draw();const d=$('detail'),e=$('panel').querySelector('[data-top]')||$('panel');d.scrollTop+=e.getBoundingClientRect().top-$('tabs').getBoundingClientRect().bottom-10;$('panel').focus({preventScroll:true})}
const TITLE=document.title,cur=()=>stores.find(s=>s.id===from);
const solid=()=>app.classList.toggle('solid',$('detail').scrollTop>$('stage').offsetHeight-68);$('detail').addEventListener('scroll',solid,{passive:true});
function route(){let[id,t,n]=location.hash.slice(1).split('/');if(t==='service')t='info';const s=stores.find(s=>s.id===id),d=$('detail'),to=TABS[t]?t:'home';look(id==='search');
 if(s&&s.id===from&&!d.hidden){if(PER[to]&&n)pg[to]=+n||1;show(to);return}
 for(const x of stores)x.pin.classList.toggle('on',x===s);for(const x of document.querySelectorAll('dialog[open]'))x.close();
 if(!s){document.title=TITLE;if(!d.hidden){d.hidden=true;Tour.close();list();(id==='search'?$('home'):document.querySelector(`#items .go[data-go="${from}"]`)||$('mc').querySelector('canvas')||$('home')).focus({preventScroll:true})}return}
 document.title=s.name+' | case:in';from=s.id;sort='new';shotKind=menuKind='전체';tab=to;pg={list:pg.list};if(PER[to])pg[to]=+n||1;$('dname').textContent=s.name;$('dsave').outerHTML=heart(s,'').replace('<button','<button id="dsave"');$('info').innerHTML=info(s);d.hidden=false;draw();d.scrollTop=to==='home'?0:under();solid();Tour.open(s.tour,thumb(s),s.name+' 실내');$('info').querySelector('h2').focus({preventScroll:true});if(wide.matches){area(s.area);CaseMap.fit([s.id])}}
const go=id=>{inApp=true;location.hash=id};
function leave(){if(!inApp){location.hash='map';return}inApp=false;const h=location.hash;history.back();setTimeout(()=>{if(location.hash===h)location.hash='map';else inApp=location.hash!=='#map'&&location.hash!==''},350)}

// 사진 크게 보기
function view(src){const s=cur(),a=album(s);shots=tab==='menu'?a.filter(p=>p.k===s.menuTitle):a.filter(p=>tab!=='photo'||shotKind==='전체'||p.k===shotKind);const i=Math.max(0,shots.findIndex(p=>p.src===src)),roll=$('roll');roll.innerHTML=shots.map(p=>`<figure><img src="${esc(p.src)}" alt="${esc(p.t)}" loading="lazy"></figure>`).join('');$('dv').showModal();roll.scrollTo({left:i*roll.clientWidth,behavior:'instant'});caption()}
// 넘겨 보다가 닫으면, 마지막에 본 사진이 있는 쪽을 보여 준다
$('dv').addEventListener('close',()=>{const p=shots[last];if(!p||$('detail').hidden)return;if(tab==='photo'){const n=Math.floor(last/PER.photo)+1;if(n!==pg.photo){pg.photo=n;draw()}}[...$('panel').querySelectorAll('[data-shot]')].find(b=>b.dataset.shot===p.src)?.focus({preventScroll:true})});
let last=0;
const here=()=>Math.round($('roll').scrollLeft/($('roll').clientWidth||1));
function caption(){const i=here(),p=shots[i];if(p){last=i;$('cap').textContent=p.t;$('num').textContent=`${i+1} / ${shots.length}`}$('pv').disabled=!i;$('nx').disabled=i>=shots.length-1}
const flip=d=>$('roll').scrollTo({left:(here()+d)*$('roll').clientWidth,behavior:still?'instant':'smooth'});
$('roll').addEventListener('scroll',caption,{passive:true});$('pv').onclick=()=>flip(-1);$('nx').onclick=()=>flip(1);$('dv').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();flip(d)}});

// 리뷰 쓰기: 시제품이라 이 휴대폰에만 저장한다
const form=$('rf'),draft=()=>({score:+(form.elements.score.value||0),tags:[...form.querySelectorAll('[name=tag]:checked')].map(e=>+e.value),text:$('rt').value});
function write(){const s=cur(),v=drafts[s.id]||mine[s.id]||{score:0,tags:[],text:''};$('rh').textContent=mine[s.id]?'리뷰 고치기':'리뷰 쓰기';
 $('rs').innerHTML=[1,2,3,4,5].map(k=>`<label><input type="radio" name="score" id="score-${k}" value="${k}"${v.score===k?' checked':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/></svg><b class="vh">${k}점</b></label>`).join('');
 $('rk').innerHTML=s.tags.map((t,i)=>`<label><input type="checkbox" name="tag" id="tag-${i}" value="${i}"${v.tags.includes(i)?' checked':''}><span>${esc(t)}</span></label>`).join('');$('rt').value=v.text;$('re').textContent='';$('rd').hidden=!mine[s.id];paint();count();$('dr').showModal()}
const count=()=>{$('rn').textContent=$('rt').value.length+'/500'};
function paint(){const n=draft().score;[...$('rs').children].forEach((l,i)=>l.classList.toggle('on',i<n))}
form.addEventListener('input',()=>{paint();$('re').textContent='';drafts[from]=draft();count();keep('drafts',drafts)});
form.addEventListener('submit',e=>{e.preventDefault();const v=draft();if(!v.score){$('re').textContent='별점을 먼저 골라 주세요.';$('score-1').focus();return}mine[from]={...v,text:v.text.trim(),date:mine[from]?.date||seoul().date};keep('reviews',mine);done('리뷰를 이 기기에 저장했어요')});
function done(t){delete drafts[from];keep('drafts',drafts);form.reset();$('dr').close();$('rate').innerHTML=rate(cur());sort='new';list();tab='review';turn('review',1);toast(t)}
$('rd').onclick=()=>{delete mine[from];keep('reviews',mine);done('내 리뷰를 지웠어요')};

const copy=async(t,ok)=>{try{await navigator.clipboard.writeText(t);toast(ok)}catch{toast('복사하지 못했어요. '+t)}};
const DO={town:()=>{turnTo('real');scan()},rescan:()=>scan(),closer:()=>CaseMap.go(CaseMap.mid(),14.4),rest:()=>{const q=$('q').value.trim();spotName='';query=q;shutFind();turnTo('real');$('q').value=q;filter(true)},all:()=>pick('전체'),clear,write,call:()=>toast('샘플 번호라서 전화를 걸 수 없어요'),copy:b=>copy(b.dataset.t,'주소를 복사했어요'),
 open:b=>{b.previousElementSibling.classList.remove('cut');b.remove()},
 forget:()=>{recent=[];keep('recent',{q:recent});find()},drop:b=>{recent.splice(+b.dataset.i,1);keep('recent',{q:recent});find()},
 save:b=>{const id=b.dataset.id;if(saved[id])delete saved[id];else saved[id]=1;keep('saved',saved);for(const e of document.querySelectorAll('[data-do=save]'))e.setAttribute('aria-pressed',!!saved[e.dataset.id]);if(cond.has('저장'))filter(false);lastList='';toast(saved[id]?'저장했어요. 지도의 저장 단추로 모아 볼 수 있어요':'저장을 풀었어요')},
 share:async()=>{const u=LINK+'#'+from;if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{await navigator.share({title:cur().name+' | case:in',url:u});return}catch(e){if(e.name==='AbortError')return}
  copy(u,'매장 링크를 복사했어요')}};
function tap(e){const t=e.target.closest('[data-do],[data-tab],[data-page],[data-shot],[data-kind],[data-menu],[data-sort],[data-go],[data-q],[data-real],[data-zone]');if(!t)return;const d=t.dataset;
 if(d.do)DO[d.do](t);else if(d.tab)show(d.tab,true);else if(d.page)turn(d.page,+d.p);else if(d.shot)view(d.shot);else if(d.real)place([+d.real]);else if(d.zone)pickZone(+d.zone,!!d.say);else if(d.q)search(d.q);else if(d.go)go(d.go);else{const k=d.kind?'kind':d.menu?'menu':'sort',v=d[k];if(k==='kind'){shotKind=v;pg.photo=1}else if(k==='menu'){menuKind=v;pg.menu=1}else{sort=v;pg.review=1}const x=t.parentNode.scrollLeft;draw();const b=[...$('panel').querySelectorAll(`[data-${k}]`)].find(b=>b.dataset[k]===v);if(b){b.parentNode.scrollLeft=x;b.focus({preventScroll:true})}}}
$('items').onclick=$('lp').onclick=$('info').onclick=$('dbar').onclick=$('find').onclick=$('pb').onclick=tap;$('info').addEventListener('keydown',e=>{if(e.target.getAttribute('role')!=='tab')return;const k=names(cur()).map(n=>n[0]),i=k.indexOf(tab),n={ArrowRight:(i+1)%k.length,ArrowLeft:(i+k.length-1)%k.length,Home:0,End:k.length-1}[e.key];if(n===undefined)return;e.preventDefault();show(k[n],true)});
$('dshare').innerHTML=icon(IC.share);$('back').onclick=()=>Tour.isBig()?Tour.big(false):leave();
$('home').onclick=()=>{if(stores.length){if(mode==='real')turnTo('3d');clear();snap('half');pick('전체')}};
$('zi').onclick=()=>CaseMap.zoom(1.7);$('zo').onclick=()=>CaseMap.zoom(1/1.7);$('about2').onclick=()=>$('dlg').showModal();
$('by').onclick=()=>{$('opts').innerHTML=Object.entries(BY).map(([k,b])=>`<button data-by="${k}" aria-pressed="${k===by}">${b[1]}${icon(IC.ok)}</button>`).join('');$('ds').showModal()};
$('opts').onclick=e=>{const k=e.target.closest('[data-by]')?.dataset.by;if(!k)return;by=k;pg.list=1;list();$('scroll').scrollTop=0;$('ds').close()};
for(const d of document.querySelectorAll('dialog')){d.addEventListener('click',e=>{if(e.target===d)d.close()});d.querySelector('[data-x]').onclick=()=>d.close()}
const quit=()=>{if(inApp)leave();else location.replace('#map')};
$('q').addEventListener('focus',()=>{if(stores.length&&!finding())go('search')});$('q').addEventListener('input',()=>{if(finding())find()});
$('qx').onclick=()=>{if(finding()){$('q').value='';find();$('q').focus()}else{query=spotName=$('q').value='';$('qx').hidden=true;filter(true)}};$('unfind').onclick=quit;
$('sf').addEventListener('submit',e=>{e.preventDefault();if(stores.length)search($('q').value)});
addEventListener('keydown',e=>{if(e.key!=='Escape'||document.querySelector('dialog[open]'))return;if(finding())quit();else if(!$('detail').hidden)$('back').click()});
addEventListener('hashchange',route);
const boot=async()=>{try{const r=await fetch('stores.json',{cache:'no-cache'});if(!r.ok)throw 0;stores=await r.json();
 for(const s of stores){s.name=s.name.replace(/^샘플 /,'');const b=document.createElement('button');b.className='pin';b.setAttribute('aria-label',s.name+' 보기');b.innerHTML='<span></span><b></b>';b.firstChild.style.backgroundImage=`url("${thumb(s)}"),var(--grad)`;b.lastChild.textContent=s.name;b.addEventListener('click',()=>{if(CaseMap.split(s.id))area('');else go(s.id)});s.pin=b}
 $('areas').innerHTML=['전체',...new Set(stores.map(s=>s.area))].map((a,i)=>`<button data-a="${esc(a)}" aria-pressed="${!i}">${esc(a)}</button>`).join('');$('areas').onclick=e=>{if(e.target.dataset.a){pick(e.target.dataset.a);if(at==='peek')snap('half')}};
 bars();$('conds').onclick=e=>{const k=e.target.closest('[data-cat]')?.dataset.cat;if(k){cat=cat===k?'':k;const x=$('conds').scrollLeft;pg.real=1;filter(false);$('conds').scrollLeft=x;return}const c=e.target.closest('[data-c]')?.dataset.c;if(!c)return;cond.has(c)?cond.delete(c):cond.add(c);filter(false)};
 inMap=stores.map(s=>s.id);snap(at);$('mode').onclick=e=>{const m=e.target.closest('[data-m]')?.dataset.m;if(!m||m===mode)return;if(m==='3d'&&query&&!found(query).length)query=$('q').value='';turnTo(m);if(m==='3d'){CaseMap.only(match().map(s=>s.id));list()}else scan();$('scroll').scrollTop=0;if(at==='peek')snap('half')};CaseMap.tap({dot:place,lump:i=>pickZone(i)});
 try{await CaseMap.init($('mc'),$('pins'),stores,onMap)}catch(e){console.error(e);$('map').classList.add('off')}list();route();setInterval(()=>{if($('detail').hidden)list();else $('open').innerHTML=stateHTML(cur())},60000)}
 catch(e){console.error(e);if(stores.length){try{list()}catch{}route()}else{$('count').textContent='매장을 불러오지 못했어요';$('items').innerHTML=`<li class="none">${icon(IC.info)}<b>연결을 확인해 주세요</b>인터넷이 끊겼을 수 있어요.<br><button id="again">다시 불러오기</button></li>`;$('again').onclick=()=>location.reload()}}};boot()}
