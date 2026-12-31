// 임시 지도: 실제 서울 지도 자료(map.json)를 캔버스에 그린다. 나중에 카카오맵으로 바꿀 자리
const CaseMap=(()=>{
const K=1/Math.cos(37.545*Math.PI/180),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LOOK={light:{land:'#f3f3f1',park:'#d6edcb',water:'#b4dbf4',edge:'#dcdee3',minor:'#fff',mid:'#fff',main:'#fff',high:'#d6d0f5',highEdge:'#aca1e4',rail:'#b3b5c0',text:'#4b4d59',halo:'#fffd',river:'#2f79a8',st:'#5a2be0',dot:'#7a6fa3',name:'#3b3653'},
 dark:{land:'#1d1e27',park:'#23352b',water:'#173a55',edge:'#14141b',minor:'#2a2b37',mid:'#343644',main:'#404252',high:'#54498f',highEdge:'#14141b',rail:'#5c5e6e',text:'#cfd0da',halo:'#15151ce0',river:'#8fc3e8',st:'#b39bff',dot:'#a79ccf',name:'#ddd8f0'}};
let cv,cx,box,data,L={},v={x:0,y:0,z:.03},pins=[],on=()=>{},dirty=true,anim=null,look=LOOK.light,W=1,H=1,T=0,B=0,P=0,X=[],tapped=()=>{};const TOP=1.8;
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const at=(lon,lat)=>[(lon-data.o[0])*1e5,(data.span[1]-(lat-data.o[1])*1e5)*K];
// 숫자 목록(앞 점과의 차이)을 선으로 푼다
function path(list,close){const p=new Path2D();for(const c of list){let x=c[0],y=c[1];const Y=()=>(data.span[1]-y)*K;p.moveTo(x,Y());for(let i=2;i<c.length;i+=2){x+=c[i];y+=c[i+1];p.lineTo(x,Y())}if(close)p.closePath()}return p}
const minZ=()=>Math.max(W/data.span[0],(H-B)/(data.span[1]*K));
function clamp(){v.z=Math.min(TOP,Math.max(minZ(),v.z));const a=W/2/v.z,b=H/2/v.z,c=(H/2-B)/v.z;v.x=Math.min(data.span[0]-a,Math.max(a,v.x));v.y=Math.min(data.span[1]*K-c,Math.max(b,v.y));dirty=true}
const px=(x,y)=>[(x-v.x)*v.z+W/2,(y-v.y)*v.z+H/2];
const shown=()=>pins.filter(p=>!p.no);
function draw(){const r=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}
 const z=v.z,c=cx;c.setTransform(1,0,0,1,0,0);c.fillStyle=look.land;c.fillRect(0,0,cv.width,cv.height);c.setTransform(r*z,0,0,r*z,r*(W/2-v.x*z),r*(H/2-v.y*z));c.lineJoin=c.lineCap='round';
 c.fillStyle=look.park;c.fill(L.park,'evenodd');c.fillStyle=look.water;c.fill(L.water,'evenodd');
 const s=(p,col,w)=>{c.strokeStyle=col;c.lineWidth=w/z;c.stroke(p)},k=Math.min(1,Math.max(0,Math.log(z/.03)/Math.log(12))),w=(a,b)=>a+(b-a)*k;
 if(z>.11)s(L.r5,look.minor,w(.5,7));
 if(z>.05)s(L.r4,look.mid,w(.6,9));
 if(z>.07)s(L.r3,look.edge,w(1.4,13));s(L.r3,look.mid,w(.8,11));
 if(z>.04)s(L.r2,look.edge,w(2.2,17));s(L.r2,look.main,w(1.5,15));
 s(L.r1,look.highEdge,w(2.4,15));s(L.r1,look.high,w(1.6,12.5));
 c.setLineDash([5/z,4/z]);s(L.rail,look.rail,1.4);c.setLineDash([]);
 // 글자: 앞에 그린 것과 겹치면 건너뛴다
 c.setTransform(r,0,0,r,0,0);c.textAlign='center';c.textBaseline='middle';const used=[];
 for(const p of shown()){const[x,y]=px(...p.p);used.push([x-58,y-66,x+58,y+22])}used.push([0,0,W,T],[W-60,H-B-110,W,H-B],[0,H-B-4,W,H]);
 const label=(t,x,y,size,col,wt,dot)=>{const[a,b]=px(x,y);if(a<-20||a>W+20||b<-10||b>H+10)return;c.font=`${wt} ${size}px Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif`;const m=c.measureText(t).width/2+5,yy=dot?b+13:b,q=[a-m,(dot?b-5:yy-size*.7),a+m,yy+size*.7];
  if(used.some(u=>q[0]<u[2]&&q[2]>u[0]&&q[1]<u[3]&&q[3]>u[1]))return;used.push(q);if(dot){c.fillStyle=col;c.beginPath();c.arc(a,b,4,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(a,b,1.7,0,7);c.fill()}
  c.strokeStyle=look.halo;c.lineWidth=3.5;c.strokeText(t,a,yy);c.fillStyle=col;c.fillText(t,a,yy)};
 for(const[lon,lat]of[[126.945,37.5265],[127.018,37.5325],[127.0605,37.528],[126.9905,37.5125]])label('한강',...at(lon,lat),13,look.river,400);
 const y=q=>(data.span[1]-q)*K;
 for(const n of['성수동','연남동','한남동']){const d=data.dong.find(d=>d[0]===n);if(d&&z>.045)label(n,d[1],y(d[2]),15,look.text,500)}
 if(z<.075)for(const d of data.gu)label(d[0],d[1],y(d[2]),14,look.text,400);
 if(z>.075)for(const d of data.st)label(d[0],d[1],y(d[2]),12,look.st,500,true);
 if(z>.075)for(const d of data.dong)label(d[0],d[1],y(d[2]),12,look.text,400);
 real(label,used);
 // 겹치는 매장은 하나로 묶고 몇 곳이 더 있는지 숫자로 보여 준다. 누르면 갈라질 만큼 확대한다
 const seen=[];for(const p of[...pins].sort((a,b)=>b.el.classList.contains('on')-a.el.classList.contains('on'))){const[x,y]=px(...p.p),o=!p.no&&x>-50&&x<W+50&&y>-10&&y<H+90,c=o&&v.z<.85&&seen.find(c=>Math.abs(c.x-x)<54&&Math.abs(c.y-y)<66);p.more=[];if(c)c.p.more.push(p.id);else if(o)seen.push({p,x,y});p.el.style.visibility=o&&!c?'':'hidden';p.el.style.transform=`translate(${x}px,${y}px) translate(-50%,-63px)`}
 for(const{p}of seen){const n=p.more.length?'+'+p.more.length:'';if((p.el.dataset.n||'')!==n){p.el.dataset.n=n;p.el.setAttribute('aria-label',p.el.lastChild.textContent+(n?` 외 ${p.more.length}곳, 확대해서 보기`:' 보기'))}}}
// 공공데이터의 실제 가게: 멀리서는 한 덩어리로, 가까이에서는 점으로, 더 가까이에서는 이름까지
let lump=null;
function real(label,used){lump=null;const a=X.filter(q=>!q.no),c=cx,z=v.z;if(!a.length)return;
 if(z<.2){const n=a.length,[x,y]=px(a.reduce((s,q)=>s+q.p[0],0)/n,a.reduce((s,q)=>s+q.p[1],0)/n),t='동네 가게 '+n.toLocaleString('ko-KR');c.font='400 12px Pretendard,sans-serif';const w=c.measureText(t).width/2+11,at=[0,30,-30,58,-86,86].map(d=>y+d).find(b=>!used.some(u=>x-w<u[2]&&x+w>u[0]&&b-13<u[3]&&b+13>u[1]));if(at===undefined)return;
  c.beginPath();c.roundRect?c.roundRect(x-w,at-13,w*2,26,13):c.rect(x-w,at-13,w*2,26);c.fillStyle=look.land;c.fill();c.strokeStyle=look.dot;c.lineWidth=1;c.stroke();c.fillStyle=look.name;c.fillText(t,x,at+.5);used.push([x-w,at-13,x+w,at+13]);lump={x,y:at,w};return}
 const r=z<.4?3:z<.8?4:5;c.beginPath();const see=[];for(const q of a){const[x,y]=px(...q.p);if(x<-9||x>W+9||y<-9||y>H+9)continue;see.push([q,x,y]);c.moveTo(x+r,y);c.arc(x,y,r,0,7)}c.strokeStyle=look.halo;c.lineWidth=2.4;c.stroke();c.fillStyle=look.dot;c.fill();
 if(z>.55)for(const[q]of see)label(q.name,q.p[0],q.p[1]+12/z,12,look.name,400)}
// 누른 자리의 가게. 같은 건물처럼 겹쳐 있으면 모두 준다
function touch(x,y){if(lump&&Math.abs(x-lump.x)<lump.w&&Math.abs(y-lump.y)<20){spread();return}if(v.z<.2)return;let a=X.filter(q=>!q.no).map(q=>{const[m,n]=px(...q.p);return[q,Math.hypot(m-x,n-y),m,n]}).filter(e=>e[1]<22).sort((a,b)=>a[1]-b[1]);if(a.length)tapped(a.filter(e=>Math.hypot(e[2]-a[0][2],e[3]-a[0][3])<7).map(e=>e[0].i))}
// 보이는 실제 가게가 모두 담기게 맞춘다
function spread(){const a=X.filter(q=>!q.no).map(q=>q.p);if(!a.length)return;const x=a.map(p=>p[0]).sort((a,b)=>a-b),y=a.map(p=>p[1]).sort((a,b)=>a-b),x0=x[0],x1=x[x.length-1],y0=y[0],y1=y[y.length-1],z=Math.min(1,Math.max(.21,Math.min((W-50)/(x1-x0||1),(H-T-B-50)/(y1-y0||1))));fly((x0+x1)/2,(y0+y1)/2+(B-T)/2/z,z)}
// 묶인 곳이면 확대하고 true를 돌려준다
function split(id){const p=pins.find(p=>p.id===id);if(!p?.more?.length)return false;const g=[p,...pins.filter(q=>p.more.includes(q.id))];let k=99;for(const q of g.slice(1)){const dx=Math.abs(q.p[0]-p.p[0]),dy=Math.abs(q.p[1]-p.p[1]);k=Math.min(k,Math.min(66/(dx||1e-6),78/(dy||1e-6)))}
 const z=Math.min(TOP,Math.max(k,v.z*1.2));fly(g.reduce((n,q)=>n+q.p[0],0)/g.length,g.reduce((n,q)=>n+q.p[1],0)/g.length+mid(z),z);return true}
let last='',rest=0;function tell(){clearTimeout(rest);rest=setTimeout(()=>on.still?.(),180);const a=shown().filter(p=>{const[x,y]=px(...p.p);return x>=0&&x<=W&&y>=T*.6&&y<=H-P}).map(p=>p.id),k=a.join();if(k!==last){last=k;on(a)}}
function frame(t){if(anim)anim(t);if(dirty){dirty=false;draw();if(!anim)tell()}requestAnimationFrame(frame)}
const zoomAt=(k,x=W/2,y=H/2)=>{const a=(x-W/2)/v.z+v.x,b=(y-H/2)/v.z+v.y;v.z=Math.min(TOP,Math.max(minZ(),v.z*k));v.x=a-(x-W/2)/v.z;v.y=b-(y-H/2)/v.z;clamp()};
function fly(x,y,z,ms=650){z=Math.min(TOP,Math.max(minZ(),z));const a={...v},t0=performance.now();if(still||!ms){Object.assign(v,{x,y,z});clamp();return}
 anim=t=>{const k=Math.min(1,Math.max(0,(t-t0)/ms)),e=k*k*(3-2*k);v.z=a.z*(z/a.z)**e;v.x=a.x+(x-a.x)*e;v.y=a.y+(y-a.y)*e;if(k===1)anim=null;clamp()}}
// 검색 줄과 목록에 가리지 않는 자리의 가운데에 오게 하는 값
const mid=z=>((B-T)/2-22)/z;
// 고른 매장이 모두 보이게 맞춘다
function fit(ids,ms){const p=pins.filter(p=>ids.includes(p.id)).map(p=>p.p),X=p.map(a=>a[0]),Y=p.map(a=>a[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);
 if(p.length===1){fly(X[0],Y[0]+mid(.14),.14,ms);return}const z=Math.min((W-130)/(x1-x0),(H-T-B-120)/(y1-y0||1),.14),q=Math.max(minZ(),z);fly((x0+x1)/2,(y0+y1)/2+mid(q),q,ms)}
async function init(canvas,holder,stores,change){cv=canvas;box=holder;cx=cv.getContext('2d');on=change;const r=await fetch('map.json');if(!r.ok)throw Error('map');data=await r.json();
 L.water=path(data.water.flat(),true);L.park=path(data.park.flat(),true);for(const k of['r1','r2','r3','r4','r5','rail'])L[k]=path(data[k]);
 pins=stores.map(s=>({id:s.id,p:at(...s.pos),el:s.pin}));holder.append(...pins.map(p=>p.el));
 const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const first=W===1;W=w;H=h;if(first)fit(pins.map(p=>p.id),0);else clamp()};size();new ResizeObserver(size).observe(cv);
 const theme=()=>{look=dark()?LOOK.dark:LOOK.light;dirty=true};theme();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);document.fonts?.addEventListener?.('loadingdone',()=>{dirty=true});new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});document.fonts?.ready.then(()=>{dirty=true});
 const pts=new Map(),mid2=()=>{const a=[...pts.values()];return a.length>1?{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2,d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}:{...a[0],d:0}};let m0=null;
 const pos=e=>{const b=cv.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}};
 const drag=(el,self)=>{let far=0;el.addEventListener('pointerdown',e=>{far=0;anim=null;el.setPointerCapture(e.pointerId);pts.set(e.pointerId,pos(e));m0=mid2()});
  el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,pos(e));const m=mid2();far+=Math.hypot(m.x-m0.x,m.y-m0.y);if(self&&far<8)return;v.x-=(m.x-m0.x)/v.z;v.y-=(m.y-m0.y)/v.z;if(m.d&&m0.d)zoomAt(m.d/m0.d,m.x,m.y);m0=m;clamp();change.moved?.()});
  const up=e=>{pts.delete(e.pointerId);m0=pts.size?mid2():null};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);if(!self)el.addEventListener('click',e=>{if(far<8){const p=pos(e);touch(p.x,p.y)}});if(self)el.addEventListener('click',e=>{if(far>=8){e.stopImmediatePropagation();e.preventDefault()}far=0},true)};
 drag(cv);for(const p of pins)drag(p.el,true);
 cv.addEventListener('wheel',e=>{e.preventDefault();anim=null;const p=pos(e);zoomAt(Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.004),p.x,p.y);change.moved?.()},{passive:false});
 cv.addEventListener('dblclick',e=>{const p=pos(e);zoomAt(1.8,p.x,p.y)});
 cv.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){v.x+=d[0]*60/v.z;v.y+=d[1]*60/v.z;clamp()}else if(e.key==='+'||e.key==='=')zoomAt(1.5);else if(e.key==='-')zoomAt(1/1.5);else return;e.preventDefault();change.moved?.()});
 requestAnimationFrame(frame)}
// 조건에 맞는 매장의 핀만 보인다
function only(ids){for(const p of pins)p.no=!ids.includes(p.id);last='-';dirty=true}
// 위아래로 가려지는 높이: t 검색 줄, b 반쯤 편 목록, p 접은 목록
function inset(t,b,p){const m=B;T=t;B=b;P=p;if(data){v.y+=(b-m)/2/v.z;clamp()}last='-';dirty=true}
// 매장 상세에 넣는 작은 지도
function shot(el,pos){const w=el.clientWidth,h=el.clientHeight;if(!data||!w)return;const old=[cv,cx,W,H,{...v},pins,T,B,X];X=[];cv=el;cx=el.getContext('2d');W=w;H=h;T=B=0;pins=[];const[x,y]=at(...pos);v={x,y,z:.3};draw();[cv,cx,W,H,v,pins,T,B,X]=old}
const far=pos=>{if(!data)return 0;const[x,y]=at(...pos);return Math.hypot(x-v.x,y-(v.y-mid(v.z)))};
const extra=(a,tap)=>{X=a.map((q,i)=>({i,name:q[0],p:at(q[5],q[6])}));tapped=tap;dirty=true},
 keepReal=ok=>{for(const q of X)q.no=!ok[q.i];dirty=true},
 inView=()=>{const mx=v.x;return X.filter(q=>{if(q.no)return false;const[x,y]=px(...q.p);return x>=0&&x<=W&&y>=T&&y<=H-B}).map(q=>[q.i,Math.hypot(q.p[0]-mx,q.p[1]-(v.y-(B-T)/2/v.z))]).sort((a,b)=>a[1]-b[1]).map(q=>q[0])};
return{dots:()=>v.z>=.2,extra,keepReal,inView,spread,inset,shot,far,init,fit,only,split,zoom:k=>{const z=Math.min(TOP,Math.max(minZ(),v.z*k)),h=(B-T)/2;fly(v.x,v.y-h/v.z+h/z,z,250)}}})();
