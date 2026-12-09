// D01: deterministic mathematical demonstrator; Node.js 20+, no dependencies.
export function horizon(){
  const targets=[["constant",[1]],["identity",[0,1]],["shift",[1,1]],["square",[0,0,1]],["cube",[0,0,0,1]],["fourth",[0,0,0,0,1]],["fifth",[0,0,0,0,0,1]],["square-plus-one",[1,0,1]],["square-minus-x",[0,-1,1]],["cube-plus-square",[0,0,1,1]],["square-plus-cube-plus-one",[1,0,1,1]],["absolute-value",null]];
  const primitiveSets={baseline:[["0",[0]],["1",[1]],["x",[0,1]]],augmented:[["0",[0]],["1",[1]],["x",[0,1]],["q",[0,0,1]]],replacement:[["0",[0]],["1",[1]],["q",[0,0,1]]]};
  const normalize=p=>{while(p.length>1&&p.at(-1)===0)p.pop();return p};
  function op(a,b,k){const c=Array(k==="*"?a.length+b.length-1:Math.max(a.length,b.length)).fill(0);if(k==="*"){for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j]}else for(let i=0;i<c.length;i++)c[i]=(a[i]||0)+(k==="+"?1:-1)*(b[i]||0);return normalize(c)}
  function enumerate(leaves,budget){const levels=Array.from({length:budget+1},()=>[]);const seen=new Map();let generated=0;
    function add(poly,expr,n){generated++;const key=poly.join(",");if(!seen.has(key)){const obj={poly,expr,n};seen.set(key,obj);levels[n].push(obj)}}
    for(const [expr,p] of leaves)add(p,expr,1);
    for(let n=3;n<=budget;n+=2)for(let i=1;i<n-1;i+=2)for(const a of levels[i])for(const b of levels[n-1-i])for(const k of ["+","-","*"])add(op(a.poly,b.poly,k),"("+a.expr+k+b.expr+")",n);
    return {seen,generated};
  }
  const rows=[];
  for(const budget of [3,5,7])for(const [representation,leaves] of Object.entries(primitiveSets)){
    const {seen,generated}=enumerate(leaves,budget);
    const tasks=targets.map(([id,p])=>{const hit=p&&seen.get(p.join(","));return {id,reachable:!!hit,witness:hit?.expr??null,encoded_nodes:hit?.n??null}});
    rows.push({budget,representation,unique_polynomials:seen.size,generated_candidates:generated,solved:tasks.filter(t=>t.reachable).length,total:tasks.length,tasks});
  }
  const changes=[3,5,7].flatMap(budget=>{const a=rows.find(r=>r.budget===budget&&r.representation==="baseline");return ["augmented","replacement"].map(representation=>{const b=rows.find(r=>r.budget===budget&&r.representation===representation);return {budget,representation,gained:b.tasks.filter((t,i)=>t.reachable&&!a.tasks[i].reachable).map(t=>t.id),lost:a.tasks.filter((t,i)=>t.reachable&&!b.tasks[i].reachable).map(t=>t.id)}})});
  return {experiment:"D01",scope:"exact polynomial reachability under encoded-expression size bound",synthetic:true,primitive_macro:"q=x*x; stipulated, not learned",targets:targets.map(([id,coefficients])=>({id,coefficients})),rows,changes,limitations:"Finite hand-selected tasks, exact integer polynomial semantics, encoded nodes not equal computational resources. Absolute value on all real x is outside grammar; no physical information transfer or intelligence claim."};
}
if (typeof process !== 'undefined' && process.argv[1]?.endsWith('horizon.mjs')) console.log(JSON.stringify(horizon(),null,2));
