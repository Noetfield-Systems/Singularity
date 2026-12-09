import {pathToFileURL} from 'node:url';
export function synergy(){
 const worlds=Array.from({length:8},(_,w)=>w),targets=Array.from({length:256},(_,m)=>m);
 const bit=(w,i)=>(w>>i)&1, truth=(m,w)=>(m>>w)&1;
 function reach(indices){return targets.filter(m=>{const seen=new Map();for(const w of worlds){const k=indices.map(i=>bit(w,i)).join("");const t=truth(m,w);if(seen.has(k)&&seen.get(k)!==t)return false;seen.set(k,t)}return true})}
 const rows=[];
 for(const [architecture,obs] of [["complementary",[0,1,2]],["partially-redundant",[0,1,0]],["uniform",[1,1,1]]]){
  const solo=[...new Set(obs.flatMap(i=>reach([i])))].sort((a,b)=>a-b);
  for(const [routing,senders] of [["none",[]],["A-to-B",[0]],["C-to-B",[2]],["both-to-B",[0,2]]]){
   const accessible=[obs[1],...senders.map(i=>obs[i])];
   const reachable=reach(accessible),gain=reachable.filter(m=>!solo.includes(m)),loss=solo.filter(m=>!reachable.includes(m));
   rows.push({architecture,observations:obs,routing,communicationBits:senders.length,distinctBits:new Set(accessible).size,individualUnion:solo,reachable,synergy:gain,lostSolo:loss,globalParityReachable:reachable.includes(150)});
  }
 }
 // Same 3-agent independent-success model as S007, reparameterized continuously in coordination cost.
 const regimes=[];for(const [environment,w] of [["uniform",[1/3,1/3,1/3]],["skewed",[.9,.05,.05]],["single",[1,0,0]]])for(const dependence of ["independent","shared-threshold"]){
  const bestByK=[1,2,3].map(k=>{
   const candidates=[];
   for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){const team=[a,b,c];if(new Set(team).size!==k)continue;const coverage=w.reduce((s,p,t)=>{const ps=team.map(i=>i===t?.9:.1);return s+p*(dependence==="independent"?1-ps.reduce((z,q)=>z*(1-q),1):Math.max(...ps))},0);candidates.push({team:team.map(i=>"ABC"[i]).join(""),coverage})}
   candidates.sort((a,b)=>b.coverage-a.coverage||a.team.localeCompare(b.team));return {k,...candidates[0]};
  });
  const breakpoints=[0,1];for(const a of bestByK)for(const b of bestByK)if(a.k<b.k){const x=(b.coverage-a.coverage)/(b.k-a.k);if(x>0&&x<1)breakpoints.push(x)}
  const cuts=[...new Set(breakpoints.map(x=>Number(x.toFixed(12))))].sort((a,b)=>a-b),intervals=[];
  for(let i=0;i<cuts.length-1;i++){const lo=cuts[i],hi=cuts[i+1],mid=(lo+hi)/2;const best=bestByK.slice().sort((a,b)=>(b.coverage-mid*(b.k-1))-(a.coverage-mid*(a.k-1))||a.k-b.k)[0];const prev=intervals.at(-1);if(prev?.k===best.k)prev.to=hi;else intervals.push({from:lo,to:hi,k:best.k,team:best.team})}
  regimes.push({environment,dependence,bestByK,intervals});
 }
 return {id:"S004-P1",synthetic:true,rows,regimes,limitations:["Uniform eight-world truth-table domain; target-independent uncoded one-bit messages and fixed receiver B. No timing, metadata or feedback channels.","Communication counts payload bits only; local compute, verification, coordination and physical transmission are not measured.","Synergy means reachable functions outside the union of individual exact repertoires, not consciousness, independent trained agents or metaphysical evidence.","S007 continuation uses stipulated success probabilities and a linear coordination penalty; intervals are conditional, ties occur at boundaries; not empirical predictions."]};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(synergy(),null,2));
