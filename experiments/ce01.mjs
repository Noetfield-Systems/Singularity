import {pathToFileURL} from 'node:url';
export function ecology(){
 const targets=Array.from({length:256},(_,i)=>i);
 const reach=Array.from({length:8},(_,mask)=>targets.filter(f=>{const seen=new Map();for(let w=0;w<8;w++){const obs=w&mask,v=(f>>w)&1;if(seen.has(obs)&&seen.get(obs)!==v)return false;seen.set(obs,v)}return true}));
 const topologies={none:[],direct:[[0,1],[2,1]],relay:[[0,2],[2,1]],full:[[0,1],[1,0],[0,2],[2,0],[1,2],[2,1]]};
 const conditions={intact:[0,1,2],redundant:[0,1,0],uniform:[1,1,1],"A-lost":[null,1,2],"A-cloned-B":[1,1,2],"A-restored":[0,1,2],"C-lost":[0,1,null],"C-cloned-B":[0,1,1],"C-restored":[0,1,2]};
 const rows=[];
 for(const [condition,assignment] of Object.entries(conditions))for(const [topology,edges] of Object.entries(topologies)){
   const initial=assignment.map(x=>x===null?0:1<<x);
   const solo=[...new Set(initial.flatMap((mask,i)=>assignment[i]===null?[]:reach[mask]))].sort((a,b)=>a-b);
   const pool=initial.reduce((a,b)=>a|b,0),possible=reach[pool];
   const levels=[[{m:initial,path:[]}]],seen=new Set([initial.join(",")]);
   for(let depth=1;depth<=4;depth++){
    const next=[];
    for(const s of levels[depth-1])for(const [a,b] of edges)if(assignment[a]!==null&&assignment[b]!==null)for(let bit=0;bit<3;bit++){
     if(!(s.m[a]&(1<<bit))||(s.m[b]&(1<<bit)))continue;
     const m=s.m.slice();m[b]|=1<<bit;const key=m.join(",");if(seen.has(key))continue;
     seen.add(key);next.push({m,path:[...s.path,{from:a,to:b,bit}]});
    }levels.push(next);
   }
   for(let budget=0;budget<=4;budget++){
    const all=levels.slice(0,budget+1).flat();
    all.sort((a,b)=>reach[b.m[1]].length-reach[a.m[1]].length||a.path.length-b.path.length||a.m.join(",").localeCompare(b.m.join(",")));
    const best=all[0],receiver=reach[best.m[1]];
    rows.push({condition,assignment,topology,budget,used:best.path.length,receiverMask:best.m[1],poolMask:pool,receiverReach:receiver.length,pooledReach:possible.length,soloUnion:solo.length,synergy:receiver.filter(x=>!solo.includes(x)).length,lostSolo:solo.filter(x=>!receiver.includes(x)).length,unreachableFromPool:256-possible.length,routingGap:possible.length-receiver.length,parity:receiver.includes(150),schedule:best.path});
   }
 }
 return {id:"CE01",synthetic:true,targetCount:256,rows,limits:["All eight three-bit worlds and all 256 Boolean functions; exact target identifiability, not discovery by trained models.","A transmission sends one already-known raw bit along a specified directed edge. Bit identity and schedule are preagreed from observation masks and topology, not world values. Each forwarded bit costs one payload bit-hop.","Fixed live receiver B. No timing channels, coding, uncertainty, packet failures, compute or communication metadata costs. Clone and restore are stipulated counterfactual observation assignments, not real biological or AI populations.","The breadth-first planner searches a finite state graph; budget counts execution payload only, not planner cost."]}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(ecology(),null,2));
