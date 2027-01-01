// 지역 이름 찾기와 전국 실제 가게. 자료: 소상공인시장진흥공단 상가(상권)정보(shops/ 조각), 역과 공항은 OpenStreetMap
const Places=(()=>{
const S=.02,FULL={서울:'서울특별시 서울시',부산:'부산광역시 부산시',대구:'대구광역시 대구시',인천:'인천광역시 인천시',광주:'광주광역시',대전:'대전광역시 대전시',울산:'울산광역시 울산시',세종:'세종특별자치시 세종시',경기:'경기도',강원:'강원특별자치도 강원도',충북:'충청북도',충남:'충청남도',전북:'전북특별자치도 전라북도',전남:'전라남도',경북:'경상북도',경남:'경상남도',제주:'제주특별자치도 제주도'};
let d=null,job=null;const real=[],cells=new Map();
// 지역 한 줄: [단계(1 시도, 2 시군구, 3 동, 4 역), 시도, 시군구, 이름, 경도, 위도, 서, 남, 동, 북, 갈래별 가게 수, 지도에 숫자로 보일지]
const load=()=>job||(job=(async()=>{const r=await fetch('places.json');if(!r.ok)throw Error('places');const j=await r.json();j.has=new Set(j.cells);j.list=j.places.map((p,i)=>{const[l,a,b,c]=p,n=l===1?a:l===2?b:c,own=l===1?[a,...(FULL[a]||'').split(' ').filter(Boolean)]:l===2?[...new Set([b,b.split(' ').pop()])]:[c];return{i,l,n,own:own.map(x=>x.replace(/\s/g,'')),path:[a,...(FULL[a]||'').split(' '),b,l>2?c:''].join(' '),at:[p[4],p[5]],box:[[p[6],p[7]],[p[8],p[9]]],cat:p[10],sum:p[10].reduce((x,y)=>x+y,0),show:p[11],up:l===1?'':l===2?a:(a+' '+b).trim()}});return d=j})().catch(e=>{job=null;throw e}));
const label=p=>(p.up+' '+p.n).trim();
// 점수가 낮을수록 잘 맞는다: 0 같은 이름, 2 앞부분이 같음, 3 가운데에 들어 있음
function find(q,max=6){const w=q.trim().split(/\s+/).filter(Boolean);if(!d||!w.length)return[];const tail=w[w.length-1],one=w.join(''),R=[];
 for(const p of d.list){let s=9;for(const o of p.own)for(const t of w.length>1?[tail,one]:[tail]){if(t.length<2&&o!==t)continue;s=Math.min(s,o===t||o.replace(/(특별시|광역시|[시군구읍면동역])$/,'')===t&&t.length>1?0:o.startsWith(t)?2:o.includes(t)&&t.length>1?3:9)}
  if(s<9&&w.length>1&&!p.own.includes(one)&&!w.slice(0,-1).every(x=>p.path.includes(x)))s=9;if(s<9)R.push([s,p])}
 R.sort((a,b)=>a[0]-b[0]||(a[1].l===1?0:1)-(b[1].l===1?0:1)||b[1].sum-a[1].sum);const seen=new Set();return R.filter(([,p])=>!seen.has(label(p))&&seen.add(label(p))).slice(0,max).map(([s,p])=>({s,p}))}
// 범위 안의 가게 조각을 받는다. 한 번 받은 조각은 다시 받지 않는다
async function ensure([w,s,e,n]){await load();const jobs=[];for(let x=Math.floor(w/S);x<=Math.floor(e/S);x++)for(let y=Math.floor(s/S);y<=Math.floor(n/S);y++){const k=x+'_'+y;if(!d.has.has(k))continue;if(!cells.has(k))cells.set(k,fetch(`shops/${k}.json`).then(r=>{if(!r.ok)throw Error(k);return r.json()}).then(j=>{for(const[n,c,t,r,a,f,lx,ly]of j.i)real.push([n,d.cats[c],d.kinds[t],(j.r[r]+' '+a).trim(),f,+(x*S+lx/1e5).toFixed(5),+(y*S+ly/1e5).toFixed(5)])}).catch(e=>{cells.delete(k);throw e}));jobs.push(cells.get(k))}
 await Promise.all(jobs)}
return{load,find,ensure,real,label,get asof(){return d?.asof||''},get cats(){return d?.cats||[]},get list(){return d?.list||[]}}})();
