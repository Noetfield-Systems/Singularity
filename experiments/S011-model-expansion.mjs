import{pathToFileURL}from'node:url';
function run(){
 const rng=seed=>{let s=seed>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}},mean=a=>a.reduce((s,v)=>s+v,0)/a.length,bit=(m,x)=>(m>>>x)&1,parity=x=>((x&1)^((x>>1)&1)^((x>>2)&1)^((x>>3)&1)),mask=f=>Array.from({length:16},(_,x)=>Number(!!f(x))<<x).reduce((s,v)=>s|v,0),aff=Array.from({length:32},(_,a)=>mask(x=>parity((a&15)&x)^((a>>4)&1))),pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push(mask(x=>Boolean(x&(1<<i))&&Boolean(x&(1<<j))));
 const wide=[...new Set([...aff,...aff.flatMap(m=>pairs.map(p=>m^p))])].sort((a,b)=>a-b),narrow=new Set(aff),wideSet=new Set(wide),rows=[];
 const H=p=>p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
 for(let seed=1;seed<=24;seed++)for(const family of ["affine","pair","outside"]){let r=rng(seed+73019),target=family==="affine"?aff[Math.floor(r()*aff.length)]:family==="pair"?wide.filter(x=>!narrow.has(x))[Math.floor(r()*(wide.length-aff.length))]:Math.floor(r()*65536);while(family==="outside"&&wideSet.has(target))target=Math.floor(r()*65536);const u=Array.from({length:16},()=>r());
 for(const noise of [.05,.2])for(const budget of [4,8,12])for(const mode of ["random-wide","active-narrow","active-wide","adaptive"]){
 let pool=mode==="active-narrow"||mode==="adaptive"?aff:wide,w=pool.map(()=>1/pool.length),obs=[],remain=Array.from({length:16},(_,i)=>i),work=0,expanded=false,rr=rng(seed+944);
 const update=(p,prior,x,y)=>{let a=prior.map((v,j)=>v*(bit(p[j],x)===y?1-noise:noise));let z=a.reduce((s,v)=>s+v,0);work+=p.length;return[a.map(v=>v/z),z]};
 let logPred=0;const narrowSurprise=-Math.log(.25);
 for(let q=0;q<budget;q++){
 let x;if(mode==="random-wide")x=remain[Math.floor(rr()*remain.length)];else{let scores=remain.map(x=>{work+=pool.length;let p=pool.reduce((s,m,j)=>s+w[j]*bit(m,x),0);return H(noise+(1-2*noise)*p)});x=remain[scores.indexOf(Math.max(...scores))]}
 remain=remain.filter(z=>z!==x);const y=bit(target,x)^Number(u[x]<noise);obs.push([x,y]);let [nw,z]=update(pool,w,x,y);w=nw;logPred+=-Math.log(z);
 // Expansion after accumulated excess surprise, not based on target labels outside observations.
 if(mode==="adaptive"&&!expanded&&obs.length>=4&&logPred-obs.length*Math.log(2)>narrowSurprise){pool=wide;w=pool.map(()=>1/pool.length);for(const [a,b] of obs)[w]=update(pool,w,a,b);expanded=true}
 }
 let predicted=0,conf=[];for(let x=0;x<16;x++){work+=pool.length;let p=pool.reduce((s,m,j)=>s+w[j]*bit(m,x),0);predicted|=Number(p>=.5)<<x;conf.push(Math.max(p,1-p))}
 let heldCorrect=remain.filter(x=>bit(predicted,x)===bit(target,x)).length,accepted=mean(remain.map(x=>conf[x]))>=.8;
 rows.push({seed,family,target,noise,budget,mode,obs,predicted,held:remain.length,heldCorrect,exact:predicted===target,accepted,expanded,work,confidence:mean(remain.map(x=>conf[x]))})
 }}
 let summary=["affine","pair","outside"].flatMap(family=>[.05,.2].flatMap(noise=>[4,8,12].map(budget=>({family,noise,budget,modes:["random-wide","active-narrow","active-wide","adaptive"].map(mode=>{let a=rows.filter(r=>r.family===family&&r.noise===noise&&r.budget===budget&&r.mode===mode),b=a.filter(r=>r.accepted);return{mode,n:a.length,accuracy:mean(a.map(r=>r.heldCorrect/r.held)),exact:a.filter(r=>r.exact).length,accepted:b.length,acceptedAccuracy:b.length?mean(b.map(r=>r.heldCorrect/r.held)):null,expansions:a.filter(r=>r.expanded).length,meanWork:mean(a.map(r=>r.work))}})}))));
 return{schema:"singularity.model-expansion.v1",dictionary:{narrow:aff.length,wide:wide.length},rows,summary,limits:["Finite 4-bit truth-table tasks, same-author generated target distribution. Candidate grammar, expansion trigger, confidence threshold and true noise level supplied. No discovery of new primitives.","Accuracy on unqueried points is policy-dependent; full-mask exact recovery included. Posterior confidence under misspecified grammar is not calibrated probability.","No physical or metaphysical conclusion. Work counts candidate visits; no equal physical compute."]}
}
export{run};if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(run()));

