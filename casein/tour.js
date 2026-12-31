// 매장 실내 둘러보기. 파노라마(원통)와 벽 사진(방 크기 상자) 두 방식을 매장마다 하나씩 쓴다
// yaw는 왼쪽이 +, pitch는 위가 + (라디안). 언제나 사진을 찍은 자리에서만 본다
const Tour=(()=>{
const $=i=>document.getElementById(i),RAD=Math.PI/180,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const WALLS=['front','right','back','left','floor','ceiling'];
let ren,cam,scene,strip,walls={},lib,t=null,spot=null,at='',yaw=0,pitch=0,fov=62,dirty=false,busy=false,turnNo=0,touched=false;
const stage=$('stage'),cv=$('vc'),box=$('spots');
const libs=()=>lib||(lib=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js';s.onload=ok;s.onerror=()=>{lib=null;s.remove();no(Error('three'))};document.head.append(s)}));
const jobs={};let got=0;
const pic=(n,say)=>jobs[n]||(jobs[n]=(async()=>{const r=await fetch('rooms/'+n+'.webp');if(!r.ok)throw Error(n);const rd=r.body.getReader(),a=[];for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);got+=value.length;say(got)}
 const u=URL.createObjectURL(new Blob(a,{type:'image/webp'})),i=new Image();try{await new Promise((ok,no)=>{i.onload=ok;i.onerror=no;i.src=u})}finally{URL.revokeObjectURL(u)}
 const x=new THREE.Texture(i);x.colorSpace=THREE.SRGBColorSpace;x.generateMipmaps=false;x.minFilter=THREE.LinearFilter;x.needsUpdate=true;return x})().catch(e=>{delete jobs[n];throw e}));
const files=(o,s)=>o.type==='wall'?WALLS.map(w=>s.img+'-'+w):[s.img];
function build(){ren=new THREE.WebGLRenderer({canvas:cv,antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio||1,2));cam=new THREE.PerspectiveCamera(60,1,.02,60);cam.rotation.order='YXZ';scene=new THREE.Scene();
 strip=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));scene.add(strip);for(const n of WALLS)scene.add(walls[n]=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial()));requestAnimationFrame(frame)}
function bend(arc,ratio){const N=128,A=arc*RAD,h=A/ratio/2,p=[],u=[],ix=[];for(let i=0;i<=N;i++){const a=(i/N-.5)*A,x=Math.sin(a),z=-Math.cos(a);p.push(x,h,z,x,-h,z);u.push(i/N,1,i/N,0);if(i<N){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);strip.geometry.dispose();strip.geometry=g;strip.userData={arc,ratio}}
function room([w,d,h],[ex,ez,ey]){const Q=Math.PI/2,put=(n,x,y,z,rx,ry,a,b)=>{const m=walls[n];m.position.set(x-w*ex,y-ey,z-d*ez);m.rotation.set(rx,ry,0);m.scale.set(a,b,1)};
 put('front',w/2,h/2,0,0,0,w,h);put('back',w/2,h/2,d,0,Math.PI,w,h);put('left',0,h/2,d/2,0,Q,d,h);put('right',w,h/2,d/2,0,-Q,d,h);put('floor',w/2,0,d/2,-Q,0,w,d);put('ceiling',w/2,h,d/2,Q,0,w,d)}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),dir=(y,p)=>new THREE.Vector3(-Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p));
// 파노라마는 위아래로 볼 여유가 남게 조금 좁게(50도) 시작한다
// 너무 넓게 보면 가장자리가 늘어난다. 세로 62도, 가로 80도까지만
const cap=()=>Math.min(62,Math.atan(Math.tan(40*RAD)*stage.clientHeight/stage.clientWidth)*2/RAD);
// 파노라마 바깥의 빈 곳이 보이지 않게 한다
function keepIn(){const{arc,ratio}=strip.userData,A=arc*RAD,asp=stage.clientWidth/stage.clientHeight,V=Math.atan(A/ratio/2),c=strip.rotation.y;let half=Math.min(fov*RAD/2,V*.97);if(arc<360)half=Math.min(half,Math.atan(Math.tan(Math.min(A/2*.97,1.4))/asp));
 const edge=Math.atan(Math.tan(V)*Math.cos(Math.min(Math.atan(Math.tan(half)*asp),1.4)));half=Math.min(half,Math.max(edge,.1));const lim=Math.max(0,edge-half);pitch=Math.min(lim,Math.max(-lim,pitch));
 if(arc<360){const m=Math.max(0,A/2-Math.atan(Math.tan(half)*asp));yaw=c+Math.min(m,Math.max(-m,wrap(yaw-c)))}return half*2/RAD}
function draw(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;ren.setSize(w,h,false);cam.aspect=w/h;const f=Math.min(fov,cap());cam.fov=t.type==='pano'?keepIn():f;pitch=Math.min(1.45,Math.max(-1.45,pitch));cam.rotation.set(pitch,yaw,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();ren.render(scene,cam);
 const see=cam.getWorldDirection(new THREE.Vector3());[...box.children].forEach((e,i)=>{const[,,y,p]=spot.links[i],d=dir(y,p),front=d.dot(see)>.05;d.project(cam);const on=front&&Math.abs(d.x)<1.1&&Math.abs(d.y)<1.1;e.style.visibility=on?'':'hidden';if(on)e.style.transform=`translate(${(d.x+1)/2*w}px,${(1-d.y)/2*h}px) translate(-50%,-23px)`})}
function frame(){if(dirty&&t&&spot){dirty=false;draw()}requestAnimationFrame(frame)}
const wait=ms=>new Promise(r=>setTimeout(r,still?0:ms));
function show(id,tex){const s=t.spots[id];at=id;spot=s;const pano=t.type==='pano';strip.visible=pano;for(const n of WALLS)walls[n].visible=!pano;
 const paint=(m,x)=>{m.material.map=x;m.material.needsUpdate=true};
 if(pano){paint(strip,tex[0]);bend(s.arc,tex[0].image.naturalWidth/tex[0].image.naturalHeight);strip.rotation.y=s.turn}else{WALLS.forEach((n,i)=>paint(walls[n],tex[i]));room(t.room,s.eye)}
 yaw=s.yaw;pitch=s.pitch;fov=pano?50:62;$('where').textContent=s.name;$('move').textContent=s.next[1];
 box.replaceChildren(...s.links.map(([to,l])=>{const b=document.createElement('button');b.className='spot';b.innerHTML='<i><svg viewBox="0 0 24 24"><path d="M3 20h5v-5h5v-5h5V5h3"/></svg></i><span></span>';b.lastChild.textContent=l;b.onclick=()=>go(to);return b}));dirty=true}
async function go(id){if(busy||!t)return;busy=true;const me=turnNo;$('fade').classList.add('on');
 try{const[tex]=await Promise.all([Promise.all(files(t,t.spots[id]).map(n=>pic(n,()=>{}))),wait(230)]);if(me===turnNo)show(id,tex)}catch{if(me===turnNo){$('hint').textContent='사진을 불러오지 못했어요. 다시 눌러 주세요.'}}
 if(me===turnNo){busy=false;await wait(50);$('fade').classList.remove('on')}}
async function open(tour,poster,alt){const me=++turnNo;close(true);turnNo=me;t=tour;busy=true;touched=false;got=0;$('poster').src=poster;$('poster').alt=alt;const say=n=>{if(me===turnNo)$('hint').textContent=`3D 불러오는 중 ${(n/1e6).toFixed(1)}MB`};$('hint').textContent='3D 불러오는 중';
 try{await libs();if(!ren)try{build()}catch(e){ren=null;throw Error('webgl')}
  const tex=await Promise.all(files(tour,tour.spots[tour.start]).map(n=>pic(n,say)));if(me!==turnNo)return;show(tour.start,tex);cv.classList.add('on');busy=false;$('hint').textContent='사진을 밀어서 둘러보세요';
  for(const k in tour.spots)if(me===turnNo&&k!==tour.start)await Promise.all(files(tour,tour.spots[k]).map(n=>pic(n,()=>{}))).catch(()=>{})}
 catch(e){if(me===turnNo){busy=false;$('hint').textContent=e.message==='webgl'?'이 브라우저에서는 3D를 열 수 없어요':'3D를 불러오지 못했어요. 인터넷을 확인해 주세요'}}}
function close(){turnNo++;t=spot=null;busy=false;big(false);cv.classList.remove('on');$('fade').classList.remove('on');box.replaceChildren();for(const i of['where','move','hint'])$(i).textContent=''}
function big(on){stage.classList.toggle('big',on);$('fi').setAttribute('d',on?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5');$('full').setAttribute('aria-label',on?'3D 화면 작게 보기':'3D 화면 크게 보기');dirty=true}
const pts=new Map();let pinch=0;const gap=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)},zoom=k=>{fov=Math.min(cap(),Math.max(25,Math.min(fov,cap())*k));dirty=true},hush=()=>{if(!touched&&spot){touched=true;$('hint').textContent=''}};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2)pinch=gap()});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;if(busy||!spot)return;hush();if(pts.size===2){const g=gap();if(pinch&&g)zoom(pinch/g);pinch=g;return}if(pts.size>2)return;const k=cam.fov*RAD/stage.clientHeight;yaw+=dx*k;pitch+=dy*k;dirty=true});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{pts.delete(e.pointerId);pinch=0});
cv.addEventListener('wheel',e=>{if(!stage.classList.contains('big')&&!e.ctrlKey)return;e.preventDefault();if(spot)zoom(e.deltaY>0?1.06:.94)},{passive:false});
cv.addEventListener('keydown',e=>{const d={ArrowLeft:[.08,0],ArrowRight:[-.08,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];if(!d||!spot)return;e.preventDefault();hush();yaw+=d[0];pitch+=d[1];dirty=true});
$('move').onclick=()=>{if(spot)go(spot.next[0])};$('full').onclick=()=>big(!stage.classList.contains('big'));
new ResizeObserver(()=>{dirty=true}).observe(stage);
return{open,close,big,isBig:()=>stage.classList.contains('big')}})();
