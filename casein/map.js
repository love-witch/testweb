// 전국 지도. 지도 조각은 OpenFreeMap(OpenStreetMap 자료)에서 받고, 색과 글자는 여기서 정한다. 나중에 카카오맵으로 바꿀 자리
const CaseMap=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LOOK={light:{land:'#f3f3f1',park:'#d6edcb',green:'#e2efd9',water:'#b4dbf4',edge:'#dcdee3',road:'#ffffff',high:'#d6d0f5',highEdge:'#aca1e4',rail:'#b9bbc6',build:'#e9e9e7',text:'#4b4d59',soft:'#767885',halo:'#ffffff',river:'#2f79a8',st:'#5a2be0',dot:'#7a6fa3',name:'#3b3653',pill:'#ffffff',line:'#bdb4de'},
 dark:{land:'#1d1e27',park:'#23352b',green:'#20302a',water:'#173a55',edge:'#14141b',road:'#343644',high:'#54498f',highEdge:'#14141b',rail:'#5c5e6e',build:'#252631',text:'#cfd0da',soft:'#9fa1af',halo:'#15151c',river:'#8fc3e8',st:'#b39bff',dot:'#a79ccf',name:'#ddd8f0',pill:'#262338',line:'#5d5393'}};
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const NONE={type:'FeatureCollection',features:[]};
let map=null,box,pins=[],on=()=>{},T=0,B=0,data={dots:NONE,lumps:NONE},taps={},mini=null,hid=false;
function style(){const k=dark()?LOOK.dark:LOOK.light,src={source:'osm'},nm=['coalesce',['get','name:ko'],['get','name']],w=(...a)=>['interpolate',['exponential',1.5],['zoom'],...a],cls=(...a)=>['match',['get','class'],a,true,false],
 road=(id,f,min,edge,fill,thick)=>[{id:id+'-e',type:'line',...src,'source-layer':'transportation',minzoom:min,filter:f,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':edge,'line-width':w(...thick.map((v,i)=>i%2?v+(v>2?1.6:.6):v))}},{id,type:'line',...src,'source-layer':'transportation',minzoom:min,filter:f,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':fill,'line-width':w(...thick)}}],
 text=(id,layer,f,size,color,min,max,more={})=>({id,type:'symbol',...src,'source-layer':layer,minzoom:min,maxzoom:max,filter:f,layout:{'text-field':nm,'text-font':['Pretendard'],'text-size':size,'text-max-width':8,'text-padding':4,...more},paint:{'text-color':color,'text-halo-color':k.halo,'text-halo-width':1.4}});
 const R=[['r-min',cls('minor','service'),12.5,k.edge,k.road,[12,.4,15,4,18,15]],['r-ter',cls('tertiary'),10.5,k.edge,k.road,[10,.5,14,4,18,20]],['r-sec',cls('secondary','primary'),8,k.edge,k.road,[8,.5,12,2.4,15,7,18,24]],['r-high',cls('motorway','trunk'),5,k.highEdge,k.high,[5,.6,9,1.6,13,4.5,18,26]]].map(a=>road(...a));
 return{version:8,sources:{osm:{type:'vector',url:'https://tiles.openfreemap.org/planet'},dots:{type:'geojson',data:data.dots},lumps:{type:'geojson',data:data.lumps}},layers:[
 {id:'land',type:'background',paint:{'background-color':k.land}},
 {id:'green',type:'fill',...src,'source-layer':'landcover',filter:cls('wood','grass'),paint:{'fill-color':k.green,'fill-opacity':.7}},
 {id:'park',type:'fill',...src,'source-layer':'park',minzoom:9,paint:{'fill-color':k.green,'fill-opacity':.5}},
 {id:'lawn',type:'fill',...src,'source-layer':'landcover',minzoom:11,filter:['==',['get','subclass'],'park'],paint:{'fill-color':k.park}},
 {id:'water',type:'fill',...src,'source-layer':'water',paint:{'fill-color':k.water}},
 {id:'stream',type:'line',...src,'source-layer':'waterway',minzoom:10,paint:{'line-color':k.water,'line-width':w(10,.6,16,4)}},
 {id:'build',type:'fill',...src,'source-layer':'building',minzoom:14.5,paint:{'fill-color':k.build}},
 {id:'sido',type:'line',...src,'source-layer':'boundary',maxzoom:12,filter:['all',['<=',['get','admin_level'],4],['!=',['get','maritime'],1]],paint:{'line-color':k.highEdge,'line-width':.8,'line-dasharray':[3,2],'line-opacity':.7}},
 ...R.map(r=>r[0]),...R.map(r=>r[1]),
 {id:'rail',type:'line',...src,'source-layer':'transportation',minzoom:9.5,filter:cls('rail','transit'),paint:{'line-color':k.rail,'line-width':1.3,'line-dasharray':[4,3]}},
 text('t-water','water_name',['!=',['geometry-type'],'LineString'],13,k.river,6,24),text('t-river','waterway',['has','name'],12,k.river,12,24,{'symbol-placement':'line'}),
 text('t-road','transportation_name',cls('primary','secondary','tertiary','trunk'),11,k.soft,14.5,24,{'symbol-placement':'line','symbol-spacing':320}),
 text('t-hood','place',cls('quarter','neighbourhood'),12,k.text,13,17),text('t-sub','place',cls('suburb','borough'),13,k.text,10.5,16),text('t-town','place',cls('town','village'),12.5,k.text,9.5,15),
 text('t-st','poi',['all',['==',['get','class'],'railway'],['in',['get','subclass'],['literal',['station','subway','halt']]]],12,k.st,12.5,24,{'text-padding':8}),text('t-air','aerodrome_label',['has','name'],12,k.st,9,15),
 text('t-city','place',cls('city'),['interpolate',['linear'],['zoom'],5,12.5,10,16],k.text,4,12.5),text('t-prov','place',cls('state','province'),13,k.soft,5,7),
 {id:'dots',type:'circle',source:'dots',paint:{'circle-color':k.dot,'circle-radius':['interpolate',['linear'],['zoom'],14,3,17,5.5],'circle-stroke-color':k.halo,'circle-stroke-width':1}},
 {id:'names',type:'symbol',source:'dots',minzoom:16,layout:{'text-field':['get','n'],'text-font':['Pretendard'],'text-size':12,'text-anchor':'top','text-offset':[0,.55],'text-max-width':9,'text-padding':3},paint:{'text-color':k.name,'text-halo-color':k.halo,'text-halo-width':1.5}},
 {id:'lumps',type:'symbol',source:'lumps',layout:{'text-field':['format',['get','n'],{'text-color':k.name},'\n',{},['get','c'],{'font-scale':.86,'text-color':k.st}],'text-font':['Pretendard'],'text-size':13,'text-line-height':1.25,'icon-image':'pill','icon-text-fit':'both','icon-text-fit-padding':[5,11,5,11],'symbol-sort-key':['get','o'],'text-padding':5,'icon-padding':5}}]}}
// 지역 이름과 가게 수를 담는 흰 상자. 글자 길이에 맞게 늘어난다
function pill(){const k=dark()?LOOK.dark:LOOK.light,c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.beginPath();if(x.roundRect)x.roundRect(3,3,58,58,24);else x.rect(3,3,58,58);x.fillStyle=k.pill;x.fill();x.lineWidth=2.4;x.strokeStyle=k.line;x.stroke();const d=x.getImageData(0,0,64,64);return[d,{pixelRatio:2,stretchX:[[28,36]],stretchY:[[28,36]],content:[6,6,58,58]}]}
const px=p=>{const q=map.project(p);return[q.x,q.y]},H=()=>box.clientHeight,W=()=>box.clientWidth;
// 겹치는 매장은 하나로 묶고 몇 곳이 더 있는지 숫자로 보여 준다
function place(){const w=W(),h=H(),z=map.getZoom(),seen=[];for(const p of[...pins].sort((a,b)=>b.el.classList.contains('on')-a.el.classList.contains('on'))){const[x,y]=px(p.pos),o=!p.no&&!hid&&x>-50&&x<w+50&&y>-10&&y<h+90,c=o&&z<17&&seen.find(c=>Math.abs(c.x-x)<54&&Math.abs(c.y-y)<66);p.more=[];if(c)c.p.more.push(p.id);else if(o)seen.push({p,x,y});p.el.style.visibility=o&&!c?'':'hidden';p.el.style.transform=`translate(${x}px,${y}px) translate(-50%,-63px)`}
 for(const{p}of seen){const n=p.more.length?'+'+p.more.length:'';if((p.el.dataset.n||'')!==n){p.el.dataset.n=n;p.el.setAttribute('aria-label',p.el.lastChild.textContent+(n?` 외 ${p.more.length}곳, 확대해서 보기`:' 보기'))}}}
let last='',rest=0;function tell(){const a=pins.filter(p=>!p.no).filter(p=>{const[x,y]=px(p.pos);return x>=0&&x<=W()&&y>=T*.6&&y<=H()-B}).map(p=>p.id),k=a.join();if(k!==last){last=k;on(a)}clearTimeout(rest);rest=setTimeout(()=>on.still?.(),120)}
function bound(b,top=20,o={}){if(!map)return;const h=H()-T-B,t=Math.min(top,h*.4),s=Math.min(60,W()*.16);map.fitBounds(b,{padding:{top:t,bottom:Math.min(24,h*.15),left:s,right:s},duration:still?0:900,...o})}
const around=a=>{const X=a.map(p=>p[0]),Y=a.map(p=>p[1]);return[[Math.min(...X),Math.min(...Y)],[Math.max(...X),Math.max(...Y)]]};
function fit(ids,ms){const a=pins.filter(p=>ids.includes(p.id)).map(p=>p.pos);if(a.length)bound(around(a),76,{maxZoom:14,...(ms===undefined?{}:{duration:ms})})}
// 묶인 곳이면 갈라질 만큼 확대하고 true를 돌려준다
function split(id){const p=pins.find(p=>p.id===id);if(!p?.more?.length)return false;bound(around([p,...pins.filter(q=>p.more.includes(q.id))].map(q=>q.pos)),80,{maxZoom:17.2});return true}
async function init(holder,pinBox,stores,change){box=holder;on=change;
 pins=stores.map(s=>({id:s.id,pos:s.pos,el:s.pin}));
 map=new maplibregl.Map({container:holder,style:style(),center:[126.99,37.55],zoom:10.5,minZoom:5.4,maxZoom:18.5,maxBounds:[[117,28],[139,44]],renderWorldCopies:false,dragRotate:false,pitchWithRotate:false,touchPitch:false,attributionControl:false,localIdeographFontFamily:'Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',fadeDuration:still?0:200,locale:{'Map.Title':'지도'}});
 map.touchZoomRotate.disableRotation();map.keyboard.disableRotation?.();map.on('error',e=>console.warn('map',e.error?.message));
 map.on('styleimagemissing',e=>{if(e.id==='pill'&&!map.hasImage('pill'))map.addImage('pill',...pill())});
 pinBox.append(...pins.map(p=>p.el));map.setPadding({top:T,bottom:B});fit(pins.map(p=>p.id),0);
 map.on('move',place);map.on('moveend',()=>{place();tell()});map.on('resize',()=>{place();tell()});for(const n of['dragstart','zoomstart'])map.on(n,e=>{if(e.originalEvent)on.moved?.()});
 map.on('click',e=>{const{x,y}=e.point,hit=(l,r)=>map.getLayer(l)?map.queryRenderedFeatures([[x-r,y-r],[x+r,y+r]],{layers:[l]}):[];const l=hit('lumps',2)[0];if(l){taps.lump?.(l.properties.i);return}
  const a=hit('dots',15).map(f=>{const[m,n]=px(f.geometry.coordinates);return[f.properties.i,Math.hypot(m-x,n-y),m,n]}).sort((a,b)=>a[1]-b[1]);if(a.length)taps.dot?.([...new Set(a.filter(q=>Math.hypot(q[2]-a[0][2],q[3]-a[0][3])<6).map(q=>q[0]))])});
 const theme=()=>{map.setStyle(style(),{diff:false});if(mini)mini.map.setStyle(style(),{diff:false})};matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 place();tell()}
// 조건에 맞는 매장의 핀만 보인다
function only(ids){for(const p of pins)p.no=!ids.includes(p.id);last='-';if(map){place();tell()}}
// 위아래로 가려지는 높이: 검색 줄과 목록. 지도의 가운데를 그 사이로 잡는다
function inset(t,b){T=t;B=b;last='-';if(map){map.setPadding({top:t,bottom:b});place();tell()}}
function put(k,f){data[k]={type:'FeatureCollection',features:f};const s=map?.getSource(k);if(s)s.setData(data[k]);else map?.once('styledata',()=>map.getSource(k)?.setData(data[k]))}
const pt=(x,y,p)=>({type:'Feature',properties:p,geometry:{type:'Point',coordinates:[x,y]}});
// 지금 가려지지 않은 범위 [서,남,동,북]
function view(){if(!map)return[126.8,37.45,127.1,37.65];const a=map.unproject([0,T]),b=map.unproject([W(),H()-B]);return[a.lng,b.lat,b.lng,a.lat]}
const mid=()=>{const c=map?map.getCenter():{lng:126.99,lat:37.55};return[c.lng,c.lat]},far=(p,c=mid())=>Math.hypot((p[0]-c[0])*.8,p[1]-c[1]);
// 매장 상세에 넣는 작은 지도. 하나를 만들어 두고 옮겨 쓴다
function shot(el,pos){if(!map)return;if(!mini){const d=document.createElement('div');d.className='mm';el.prepend(d);mini={d,map:new maplibregl.Map({container:d,style:style(),center:pos,zoom:15,interactive:false,attributionControl:false,localIdeographFontFamily:'Pretendard,sans-serif'})};mini.map.on('styleimagemissing',()=>{});mini.map.on('error',()=>{})}else{el.prepend(mini.d);mini.map.resize();mini.map.jumpTo({center:pos})}}
return{hide:h=>{if(hid!==h){hid=h;if(map)place()}},init,fit,only,split,inset,view,mid,far,shot,pt,put,bound,tap:t=>taps=t,level:()=>map?map.getZoom():10,go:(c,z)=>map?.[still?'jumpTo':'flyTo']({center:c,zoom:z,maxDuration:1600}),zoom:k=>map?.easeTo({zoom:map.getZoom()+Math.log2(k),duration:still?0:250})}})();
