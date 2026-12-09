// Public deterministic finite models. Node.js 20+, no dependencies.
export function horizonLab(){
 const worlds=Array.from({length:256},(_,i)=>i);
 const target=w=>(w^(w>>1)^(w>>7))&1;
 const access=[];
 for(const [channel,mask] of [["A",127],["B",255]]){
  const groups=new Map();
  for(const w of worlds){const k=w&mask;if(!groups.has(k))groups.set(k,[0,0]);groups.get(k)[target(w)]++}
  const maxCorrect=[...groups.values()].reduce((s,g)=>s+Math.max(...g),0);
  const entropy=[...groups.values()].reduce((s,g)=>{const n=g[0]+g[1];return s+n/256*g.reduce((h,c)=>c?h-c/n*Math.log2(c/n):h,0)},0);
  for(const budget of [16,64,256,1024]){
   let correct=0,checks=0,matched=0;
   for(const w of worlds){let counts=[0,0];for(const candidate of worlds.slice(0,budget)){checks++;if((candidate&mask)===(w&mask))counts[target(candidate)]++}
   if(counts[0]+counts[1])matched++;
   correct+=Number(Number(counts[1]>counts[0])===target(w));}
   access.push({channel,budget,correct,total:256,checks,matched,maxCorrect,conditionalEntropyBits:entropy});
  }
 }
 const lineages=[
 {id:"monotone",unary:[],binary:["AND","OR"]},
 {id:"affine",unary:["NOT"],binary:["XOR"]},
 {id:"nand",unary:[],binary:["NAND"]},
 {id:"mixed",unary:["NOT"],binary:["AND","XOR"]}
 ];
 const prim=[{mask:0,expr:"0"},{mask:15,expr:"1"},{mask:12,expr:"x"},{mask:10,expr:"y"}];
 function enumerate(l,budget){
  const levels=Array.from({length:budget+1},()=>[]),seen=new Map();let generated=0;
  const add=(mask,expr,n)=>{generated++;mask&=15;if(!seen.has(mask)){const r={mask,expr,n};levels[n].push(r);seen.set(mask,r)}};
  for(const p of prim)add(p.mask,p.expr,1);
  for(let n=2;n<=budget;n++){
   for(const a of levels[n-1])for(const k of l.unary)if(k==="NOT")add(~a.mask,"NOT("+a.expr+")",n);
   for(let i=1;i<n-1;i++)for(const a of levels[i])for(const b of levels[n-1-i])for(const k of l.binary){
    const m=k==="AND"?a.mask&b.mask:k==="OR"?a.mask|b.mask:k==="XOR"?a.mask^b.mask:~(a.mask&b.mask);
    add(m,k+"("+a.expr+","+b.expr+")",n);
   }
  }
  return {id:l.id,budget,generated,solved:seen.size,functions:[...seen.values()].sort((a,b)=>a.mask-b.mask)};
 }
 const reach=[3,5,7].flatMap(b=>lineages.map(l=>enumerate(l,b)));
 const collective=[3,5,7].flatMap(b=>{
  const rs=reach.filter(r=>r.budget===b);
  const variants=[["homogeneous-monotone",["monotone","monotone","monotone"]],["homogeneous-affine",["affine","affine","affine"]],["homogeneous-nand",["nand","nand","nand"]],["homogeneous-mixed",["mixed","mixed","mixed"]],["diverse",["monotone","affine","nand"]]];
  return variants.map(([team,ids])=>{const selected=ids.map(id=>rs.find(r=>r.id===id));const union=[...new Set(selected.flatMap(r=>r.functions.map(f=>f.mask)))].sort((a,b)=>a-b);return {budgetPerMember:b,team,ids,reachable:union,total:16,generated:selected.reduce((s,r)=>s+r.generated,0)}});
 });
 const convergence=reach.filter(r=>r.budget===7).flatMap((a,i,arr)=>arr.slice(i+1).map(b=>{const same=a.functions.filter(f=>b.functions.some(g=>g.mask===f.mask));return {a:a.id,b:b.id,shared:same.map(f=>({mask:f.mask,left:f.expr,right:b.functions.find(g=>g.mask===f.mask).expr})),union:new Set([...a.functions,...b.functions].map(f=>f.mask)).size}}));
 // Genesis: same two training labels, different deterministic inherited completion rules.
 const genesis=[];
 for(const pattern of [[0,0],[0,1],[1,0],[1,1]])for(const order of ["ascending","descending","affine-first"]){
  const candidates=Array.from({length:16},(_,i)=>i).filter(m=>(m&1)===pattern[0]&&((m>>3)&1)===pattern[1]);
  const isAffine=m=>((m&1)^((m>>1)&1)^((m>>2)&1)^((m>>3)&1))===0;
  const ranked=candidates.slice().sort((a,b)=>order==="ascending"?a-b:order==="descending"?b-a:Number(isAffine(b))-Number(isAffine(a))||a-b);
  const chosen=ranked[0];
  genesis.push({observed:pattern,policy:order,candidates,chosen,unseen:[(chosen>>1)&1,(chosen>>2)&1],fullEvidenceRecovered:candidates.every(truth=>candidates.filter(m=>m===truth).length===1)});
 }
 // Query-policy evolution: choose which of two diagnostic observations to request first.
 // Worlds are two disjoint pairs, initially indistinguishable. Objective is exact identification, not classification.
 // Candidate order is evaluated on all training worlds with disclosed frequency weights.
 const rules=[];
 for(const distribution of [[8,8,1,1],[1,1,8,8],[1,1,1,1]]){
  const codewords=[[0,0,0],[0,1,0],[1,0,0],[1,0,1]];
  // first observation identifies pair; within pair diagnostic query is 1 or 2.
  function cost(world,order){let possible=[0,1,2,3],count=0;for(const q of order){count++;possible=possible.filter(w=>codewords[w][q]===codewords[world][q]);if(possible.length===1)return count;}throw Error("not identified")}
  const orders=[[0,1,2],[0,2,1],[1,2,0],[2,1,0],[1,0,2],[2,0,1]];
  const score=(o,weights)=>weights.reduce((sum,w,i)=>sum+w*cost(i,o),0);
  const scored=orders.map((o,i)=>({o,i,trainingCost:score(o,distribution)})).sort((a,b)=>a.trainingCost-b.trainingCost||a.i-b.i);
  const best=scored[0],shift=distribution.slice().reverse();
  rules.push({trainingWeights:distribution,chosenOrder:best.o,trainingCost:best.trainingCost,baselineTrainingCost:score(orders[0],distribution),shiftWeights:shift,shiftCost:score(best.o,shift),baselineShiftCost:score(orders[0],shift),uniformCost:score(best.o,[1,1,1,1]),baselineUniformCost:score(orders[0],[1,1,1,1]),metaTrainingQueries:scored.reduce((s,r)=>s+r.trainingCost,0),allOrders:scored});
 }
 return {schema:"singularity.horizon-lab.v1",synthetic:true,access,reach,collective,convergence,genesis,rules,limits:["Finite exhaustive truth-table and observation models; no physical or cosmic inference.","AST node limits are not matched runtime, memory or energy. Collective union excludes communication costs and assumes exact known outputs.","Query policy selects a fixed sequence from six candidates; outer selection rule is predefined, not autonomous invention. Training weights are stipulated frequencies; no independent empirical holdout."]};
}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('horizon-lab.mjs')) console.log(JSON.stringify(horizonLab(),null,2));
