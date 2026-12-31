// 임시 지도: 실제 서울 지도 자료(map.json)를 캔버스에 그린다. 나중에 카카오맵으로 바꿀 자리
const CaseMap=(()=>{
const K=1/Math.cos(37.545*Math.PI/180),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LOOK={light:{land:'#f1eff7',park:'#d8ecc4',water:'#a9cdf2',edge:'#d9d4e8',minor:'#fff',mid:'#fff',main:'#fff',high:'#d3c6f7',highEdge:'#a996e6',rail:'#aaa3bd',text:'#4a4460',halo:'#fffc',river:'#1f5f9e',st:'#4a1fd6'},
 dark:{land:'#1b1531',park:'#26382a',water:'#163a63',edge:'#120d24',minor:'#2c2448',mid:'#382f59',main:'#443a69',high:'#6549b8',highEdge:'#120d24',rail:'#665c86',text:'#d6cfea',halo:'#120d24d9',river:'#8fc0f0',st:'#c8ff00'}};
let cv,cx,box,data,L={},v={x:0,y:0,z:.03},pins=[],on=()=>{},dirty=true,anim=null,look=LOOK.light,W=1,H=1;
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const at=(lon,lat)=>[(lon-data.o[0])*1e5,(data.span[1]-(lat-data.o[1])*1e5)*K];
// 숫자 목록(앞 점과의 차이)을 선으로 푼다
function path(list,close){const p=new Path2D();for(const c of list){let x=c[0],y=c[1];const Y=()=>(data.span[1]-y)*K;p.moveTo(x,Y());for(let i=2;i<c.length;i+=2){x+=c[i];y+=c[i+1];p.lineTo(x,Y())}if(close)p.closePath()}return p}
const minZ=()=>Math.max(W/data.span[0],H/(data.span[1]*K));
function clamp(){v.z=Math.min(.9,Math.max(minZ(),v.z));const a=W/2/v.z,b=H/2/v.z;v.x=Math.min(data.span[0]-a,Math.max(a,v.x));v.y=Math.min(data.span[1]*K-b,Math.max(b,v.y));dirty=true}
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
 for(const p of shown()){const[x,y]=px(...p.p);used.push([x-62,y-68,x+62,y+26])}used.push([0,0,W,58],[W-104,H-120,W,H]);
 const label=(t,x,y,size,col,wt,dot)=>{const[a,b]=px(x,y);if(a<-20||a>W+20||b<-10||b>H+10)return;c.font=`${wt} ${size}px Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif`;const m=c.measureText(t).width/2+5,yy=dot?b+13:b,q=[a-m,(dot?b-5:yy-size*.7),a+m,yy+size*.7];
  if(used.some(u=>q[0]<u[2]&&q[2]>u[0]&&q[1]<u[3]&&q[3]>u[1]))return;used.push(q);if(dot){c.fillStyle=col;c.beginPath();c.arc(a,b,4,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(a,b,1.7,0,7);c.fill()}
  c.strokeStyle=look.halo;c.lineWidth=3.5;c.strokeText(t,a,yy);c.fillStyle=col;c.fillText(t,a,yy)};
 for(const[lon,lat]of[[126.945,37.5265],[127.018,37.5325],[127.0605,37.528],[126.9905,37.5125]])label('한강',...at(lon,lat),14,look.river,500);
 const y=q=>(data.span[1]-q)*K;
 for(const n of['성수동','연남동','한남동']){const d=data.dong.find(d=>d[0]===n);if(d&&z>.045)label(n,d[1],y(d[2]),15,look.text,500)}
 if(z<.075)for(const d of data.gu)label(d[0],d[1],y(d[2]),14,look.text,500);
 if(z>.075)for(const d of data.st)label(d[0],d[1],y(d[2]),13,look.st,500,true);
 if(z>.075)for(const d of data.dong)label(d[0],d[1],y(d[2]),13,look.text,500);
 // 겹치는 매장은 하나로 묶고 몇 곳이 더 있는지 숫자로 보여 준다. 누르면 갈라질 만큼 확대한다
 const seen=[];for(const p of[...pins].sort((a,b)=>b.el.classList.contains('on')-a.el.classList.contains('on'))){const[x,y]=px(...p.p),o=!p.no&&x>-50&&x<W+50&&y>-10&&y<H+90,c=o&&v.z<.85&&seen.find(c=>Math.abs(c.x-x)<54&&Math.abs(c.y-y)<66);p.more=[];if(c)c.p.more.push(p.id);else if(o)seen.push({p,x,y});p.el.style.visibility=o&&!c?'':'hidden';p.el.style.transform=`translate(${x}px,${y}px) translate(-50%,-63px)`}
 for(const{p}of seen){const n=p.more.length?'+'+p.more.length:'';if((p.el.dataset.n||'')!==n){p.el.dataset.n=n;p.el.setAttribute('aria-label',p.el.lastChild.textContent+(n?` 외 ${p.more.length}곳, 확대해서 보기`:' 보기'))}}}
// 묶인 곳이면 확대하고 true를 돌려준다
function split(id){const p=pins.find(p=>p.id===id);if(!p?.more?.length)return false;const g=[p,...pins.filter(q=>p.more.includes(q.id))];let k=99;for(const q of g.slice(1)){const dx=Math.abs(q.p[0]-p.p[0]),dy=Math.abs(q.p[1]-p.p[1]);k=Math.min(k,Math.min(66/(dx||1e-6),78/(dy||1e-6)))}
 fly(g.reduce((n,q)=>n+q.p[0],0)/g.length,g.reduce((n,q)=>n+q.p[1],0)/g.length-24/Math.min(.9,k),Math.max(k,v.z*1.2));return true}
let last='';function tell(){const a=shown().filter(p=>{const[x,y]=px(...p.p);return x>=0&&x<=W&&y>=0&&y<=H}).map(p=>p.id),k=a.join();if(k!==last){last=k;on(a)}}
function frame(t){if(anim)anim(t);if(dirty){dirty=false;draw();if(!anim)tell()}requestAnimationFrame(frame)}
const zoomAt=(k,x=W/2,y=H/2)=>{const a=(x-W/2)/v.z+v.x,b=(y-H/2)/v.z+v.y;v.z=Math.min(.9,Math.max(minZ(),v.z*k));v.x=a-(x-W/2)/v.z;v.y=b-(y-H/2)/v.z;clamp()};
function fly(x,y,z,ms=650){z=Math.min(.9,Math.max(minZ(),z));const a={...v},t0=performance.now();if(still||!ms){Object.assign(v,{x,y,z});clamp();return}
 anim=t=>{const k=Math.min(1,Math.max(0,(t-t0)/ms)),e=k*k*(3-2*k);v.z=a.z*(z/a.z)**e;v.x=a.x+(x-a.x)*e;v.y=a.y+(y-a.y)*e;if(k===1)anim=null;clamp()}}
// 고른 매장이 모두 보이게 맞춘다
function fit(ids,ms){const p=pins.filter(p=>ids.includes(p.id)).map(p=>p.p),X=p.map(a=>a[0]),Y=p.map(a=>a[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);
 if(p.length===1){fly(X[0],Y[0]-20/.14,.14,ms);return}const z=Math.min((W-130)/(x1-x0),(H-190)/(y1-y0||1),.14);fly((x0+x1)/2,(y0+y1)/2-(24/z),z,ms)}
async function init(canvas,holder,stores,change){cv=canvas;box=holder;cx=cv.getContext('2d');on=change;const r=await fetch('map.json');if(!r.ok)throw Error('map');data=await r.json();
 L.water=path(data.water.flat(),true);L.park=path(data.park.flat(),true);for(const k of['r1','r2','r3','r4','r5','rail'])L[k]=path(data[k]);
 pins=stores.map(s=>({id:s.id,p:at(...s.pos),el:s.pin}));holder.append(...pins.map(p=>p.el));
 const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const first=W===1;W=w;H=h;if(first)fit(pins.map(p=>p.id),0);else clamp()};size();new ResizeObserver(size).observe(cv);
 const theme=()=>{look=dark()?LOOK.dark:LOOK.light;dirty=true};theme();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);document.fonts?.addEventListener?.('loadingdone',()=>{dirty=true});new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});document.fonts?.ready.then(()=>{dirty=true});
 const pts=new Map(),mid=()=>{const a=[...pts.values()];return a.length>1?{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2,d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}:{...a[0],d:0}};let m0=null;
 const pos=e=>{const b=cv.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}};
 const drag=(el,self)=>{let far=0;el.addEventListener('pointerdown',e=>{far=0;anim=null;el.setPointerCapture(e.pointerId);pts.set(e.pointerId,pos(e));m0=mid()});
  el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,pos(e));const m=mid();far+=Math.hypot(m.x-m0.x,m.y-m0.y);if(self&&far<8)return;v.x-=(m.x-m0.x)/v.z;v.y-=(m.y-m0.y)/v.z;if(m.d&&m0.d)zoomAt(m.d/m0.d,m.x,m.y);m0=m;clamp();change.moved?.()});
  const up=e=>{pts.delete(e.pointerId);m0=pts.size?mid():null};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);if(self)el.addEventListener('click',e=>{if(far>=8){e.stopImmediatePropagation();e.preventDefault()}far=0},true)};
 drag(cv);for(const p of pins)drag(p.el,true);
 cv.addEventListener('wheel',e=>{e.preventDefault();anim=null;const p=pos(e);zoomAt(Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.004),p.x,p.y);change.moved?.()},{passive:false});
 cv.addEventListener('dblclick',e=>{const p=pos(e);zoomAt(1.8,p.x,p.y)});
 cv.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){v.x+=d[0]*60/v.z;v.y+=d[1]*60/v.z;clamp()}else if(e.key==='+'||e.key==='=')zoomAt(1.5);else if(e.key==='-')zoomAt(1/1.5);else return;e.preventDefault();change.moved?.()});
 requestAnimationFrame(frame)}
// 조건에 맞는 매장의 핀만 보인다
function only(ids){for(const p of pins)p.no=!ids.includes(p.id);last='-';dirty=true}
return{init,fit,only,split,zoom:k=>{const z=v.z*k;fly(v.x,v.y,z,250)}}})();
