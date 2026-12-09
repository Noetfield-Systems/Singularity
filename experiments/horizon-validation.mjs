export function study(){
 const mask=65535, xs=Array.from({length:16},(_,i)=>i), feats=Array.from({length:4},(_,k)=>xs.reduce((m,x)=>m|(((x>>k)&1)<<x),0)), pairs=[];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push(feats[i]&feats[j]);
 const affine=Array.from({length:32},(_,n)=>feats.reduce((v,f,i)=>v^((n>>(i+1))&1?f:0),n&1?mask:0));
 const bit=(m,x)=>(m>>x)&1, pop=m=>{let n=0;for(;m;m&=m-1)n++;return n};
 const seedlist=[17,42,73,101,314,997], rows=[], training=[], nav=[];
 function sample(seed,n){let s=seed>>>0,a=xs.slice();for(let i=15;i>0;i--){s=(Math.imul(s,1664525)+1013904223)>>>0;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,n).sort((a,b)=>a-b)}
 function enumFit(candidates,obs,y,cap=4096){let work=0,best=null,err=Infinity;for(const f of candidates){if(work+obs.length>cap)break;let e=0;for(const x of obs)e+=bit(f^y,x);work+=obs.length;if(e<err){best=f;err=e}if(!e)break;}return{pred:best,work,trainErrors:err};}
 function treeFit(obs,y,cap=4096){let work=0;function majority(a){let s=0;for(const x of a){s+=bit(y,x);work++}return s*2>a.length?1:0}
 function grow(a,features,depth){const v=majority(a);if(!a.length||!depth||!features.length||a.every(x=>bit(y,x)===v))return {v};let best=null,score=Infinity;for(const k of features){let n=[0,0],z=[0,0];for(const x of a){let b=(x>>k)&1;n[b]++;z[b]+=bit(y,x);work++}let e=n.reduce((t,c,i)=>t+Math.min(z[i],c-z[i]),0);if(e<score){score=e;best=k}}const left=a.filter(x=>!(x>>best&1)),right=a.filter(x=>x>>best&1);if(!left.length||!right.length)return{v};const rest=features.filter(x=>x!==best);return{k:best,l:grow(left,rest,depth-1),r:grow(right,rest,depth-1)}}
 const t=grow(obs,[0,1,2,3],3);function predict(x,t){return t.v!==undefined?t.v:predict(x,(x>>t.k)&1?t.r:t.l)}const pred=xs.reduce((m,x)=>m|(predict(x,t)<<x),0);return{pred,work,trainErrors:obs.reduce((n,x)=>n+bit(pred^y,x),0)}}
 function nearest(obs,y){let work=0,pred=0;for(const x of xs){let d=Infinity,b=0;for(const z of obs){work++;const e=pop(x^z);if(e<d){d=e;b=bit(y,z)}}pred|=b<<x}return{pred,work,trainErrors:obs.reduce((n,x)=>n+bit(pred^y,x),0)}}
 const target=(seed,k,feature)=>affine[(seed+k*7)%32]^(feature===null?0:pairs[feature]);
 const makeCandidates=ids=>[...affine,...ids.flatMap(i=>affine.map(a=>a^pairs[i]))];
 for(const seed of seedlist){
  const hidden=seed%6, trainTargets=Array.from({length:8},(_,k)=>target(seed,k,hidden));
  const costs=pairs.map((_,id)=>{let errors=0,work=0;for(let k=0;k<trainTargets.length;k++){const y=trainTargets[k],obs=sample(seed*31+k,10),a=enumFit(makeCandidates([id]),obs,y);work+=a.work;errors+=xs.filter(x=>!obs.includes(x)).reduce((n,x)=>n+bit(a.pred^y,x),0)}return{id,errors,work}});
  costs.sort((a,b)=>a.errors-b.errors||a.id-b.id);const learned=costs[0].id,acquisition=costs.reduce((s,c)=>s+c.work,0);training.push({seed,hidden,learned,acquisition,costs,trainingTargets:trainTargets});
  for(const family of ["shared","shift","affine","nonquadratic"]){for(let k=0;k<8;k++){
   const y=family==="nonquadratic"?target(seed+13,k,null)^(feats[0]&feats[1]&feats[2]):target(seed+13,k,family==="shared"?hidden:family==="shift"?(hidden+1)%6:null);
   const obs=sample(seed*101+k+9000,10),hold=xs.filter(x=>!obs.includes(x));
   for(const [method,ids] of [["fixed-affine",[]],["fixed-all-pairs",[0,1,2,3,4,5]],["learned-pair",[learned]],["mismatched-pair",[(hidden+3)%6]]]){
    const out=enumFit(makeCandidates(ids),obs,y);rows.push({seed,family,k,method,target:y,observed:obs,pred:out.pred,work:out.work,holdoutErrors:hold.reduce((n,x)=>n+bit(out.pred^y,x),0),exact:out.pred===y});
   }
   for(const method of ["symbolic-affine-pair","greedy-tree","nearest-neighbor"]){const out=method==="symbolic-affine-pair"?enumFit(makeCandidates([0,1,2,3,4,5]),obs,y):method==="greedy-tree"?treeFit(obs,y):nearest(obs,y);nav.push({seed,family,k,method,target:y,observed:obs,pred:out.pred,work:out.work,holdoutErrors:hold.reduce((n,x)=>n+bit(out.pred^y,x),0),exact:out.pred===y})}
  }}
 }
 const summarize=(a)=>[...new Set(a.map(r=>r.method))].map(method=>({method,byFamily:[...new Set(a.map(r=>r.family))].map(family=>{const r=a.filter(x=>x.method===method&&x.family===family);return{family,n:r.length,exact:r.filter(x=>x.exact).length,errors:r.reduce((s,x)=>s+x.holdoutErrors,0),work:r.reduce((s,x)=>s+x.work,0)}})}));
 // Independent full-table identification via signatures, replacing tautological HL04 check.
 const full=Array.from({length:16},(_,truth)=>{const observations=[0,1,2,3].map(x=>bit(truth,x));const candidates=Array.from({length:16},(_,i)=>i).filter(m=>observations.every((v,x)=>bit(m,x)===v));return{truth,observations,candidates,recovered:candidates.length===1&&candidates[0]===truth}});
 // Direct known-law baseline plus unknown-law learning across all 32 affine targets on 4 bits.
 const access=[];for(const width of [3,4])for(const y of affine){const obs=xs.filter(x=>x<(1<<width)),groups=new Map();for(const x of xs){let key=x&((1<<width)-1);if(!groups.has(key))groups.set(key,[0,0]);groups.get(key)[bit(y,x)]++}const fit=enumFit(affine,obs,y);access.push({width,target:y,knownLawMaxCorrect:[...groups.values()].reduce((s,g)=>s+Math.max(...g),0),learnedCorrect:16-pop(fit.pred^y),pred:fit.pred,work:fit.work,observed:obs})}
 return {id:"Horizon-Validation-v1",scope:"Exploratory finite synthetic study; four input bits; no general intelligence or physical claim. All model families supplied. Pair selection learns a feature from support tasks, not a novel primitive. Shared observation set per task, label comparison and distance-evaluation proxies differ across methods; no equal runtime claim. Held-out input points and held-out task coefficients; possible coincident targets across tasks. Mismatched comparator deliberately selects a different pair using the generator index, a negative control, not a blind randomized baseline. Acquisition costs separate. No preregistration or independent external replication.",training,rows,nav,full,access,summary:summarize(rows),navigation:summarize(nav)};
}
if(process.argv[1]?.endsWith('/horizon-validation.mjs'))console.log(JSON.stringify(study(),null,2));
