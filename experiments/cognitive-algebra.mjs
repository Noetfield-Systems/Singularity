// Browser and Node compatible. All definitions are finite, deterministic and public.
function cognitiveAlgebra(){
 const sizes={World:8,Observation:4,Bit:2,Memory:4,Symbol:2,Model:16,Query:64,Intervention:8,ModelPair:256,Genome:4,Learner:64};
 const range=n=>Array.from({length:n},(_,i)=>i), bit=(v,i)=>(v>>i)&1, swap=x=>((x&1)<<1)|(x>>1), parity=x=>bit(x,0)^bit(x,1);
 const op=(id,name,family,from,to,description,fn)=>({id,name,family,from,to,description,table:range(sizes[from]).map(fn)});
 const templates=[0,6,8,14];
 const elements=[
 op('Ob','Observation','Perception','World','Observation','Read the two low bits; the third bit remains hidden.',x=>x&3),
 op('Di','Distinction','Perception','Observation','Bit','Return whether the two observed bits differ.',parity),
 op('Re','Relation','Perception','Observation','Observation','Encode the first bit and the XOR relation between both bits.',x=>bit(x,0)|(parity(x)<<1)),
 op('Pa','Pattern','Perception','Observation','Bit','Detect the joint presence of both observed bits.',x=>bit(x,0)&bit(x,1)),
 op('Me','Memory','Representation','Observation','Memory','Write the observed pair into a finite memory record.',x=>x),
 op('As','Association','Representation','Memory','Observation','Retrieve the stored pair with its cues exchanged.',swap),
 op('Ab','Abstraction','Representation','Observation','Bit','Project onto the first observed bit; discard the second.',x=>bit(x,0)),
 op('Sy','Symbolization','Representation','Bit','Symbol','Encode false and true as distinct symbols.',x=>1-x),
 op('Pr','Prediction','Inference','Query','Bit','Predict an output from a supplied truth-table model and input.',x=>bit(x>>2,x&3)),
 op('In','Inference','Inference','Observation','Bit','Apply the finite disjunction inference rule.',x=>bit(x,0)|bit(x,1)),
 op('Ca','Causation','Inference','Intervention','Bit','Evaluate Y=X XOR U after an explicit do(X=a); input encodes U, old X, and a.',x=>bit(x,0)^bit(x,2)),
 op('Si','Simulation','Inference','Query','Bit','Evaluate a single deterministic transition of the supplied model.',x=>bit(x>>2,x&3)),
 op('Co','Composition','Discovery','ModelPair','Model','Combine two four-entry Boolean models pointwise with AND.',x=>(x&15)&(x>>4)),
 op('Tr','Transformation','Discovery','Observation','Observation','Exchange the two observed coordinates.',swap),
 op('Ge','Generalization','Discovery','Memory','Model','Choose the first affine model consistent with endpoint labels 00 and 11.',x=>range(16).find(m=>bit(m,0)===bit(x,0)&&bit(m,3)===bit(x,1)&&(bit(m,0)^bit(m,1)^bit(m,2)^bit(m,3))===0)),
 op('Cr','Creation','Discovery','Genome','Model','Instantiate a Boolean model from a declared four-template genotype.',x=>templates[x]),
 op('Ev','Evaluation','Evolution','Model','Bit','Check the complete truth table against the fixed XOR target.',x=>Number(x===6)),
 op('Ad','Adaptation','Evolution','Model','Model','Correct the first differing truth-table entry against the fixed target 6.',x=>{const diff=x^6;return diff?x^(diff&-diff):x}),
 op('Md','Meta-discovery','Evolution','Model','Genome','Select the closest template by Hamming distance with fixed tie-breaking.',x=>templates.map((m,i)=>({i,d:range(4).reduce((s,j)=>s+bit(m^x,j),0)})).sort((a,b)=>a.d-b.d||a.i-b.i)[0].i),
 op('Gn','Genesis','Evolution','Genome','Learner','Instantiate a learner record containing genotype and initial model.',x=>16*x+templates[x])
 ];
 function validate(m){if(!m||!(m.from in sizes)||!(m.to in sizes)||!Array.isArray(m.table)||m.table.length!==sizes[m.from]||m.table.some(x=>!Number.isInteger(x)||x<0||x>=sizes[m.to]))throw Error('Invalid typed finite map');return m}
 elements.forEach(validate);
 const identity=type=>validate({from:type,to:type,table:range(sizes[type]),path:[],cost:0});
 const atom=o=>({...validate(o),path:o.path??[o.id],cost:o.cost??1});
 function compose(a,b){validate(a);validate(b);if(a.to!==b.from)throw Error('Type mismatch: '+a.to+' → '+b.from);return {from:a.from,to:b.to,table:a.table.map(x=>b.table[x]),path:[...(a.path??[a.id]),...(b.path??[b.id])],cost:(a.cost??1)+(b.cost??1)}}
 const key=m=>m.from+'>'+m.to+':'+m.table.join(',');
 function compare(a,b){validate(a);validate(b);if(a.from!==b.from||a.to!==b.to)return{comparable:false,equal:false,witness:null};const i=a.table.findIndex((x,i)=>x!==b.table[i]);return{comparable:true,equal:i===-1,witness:i===-1?null:{input:i,left:a.table[i],right:b.table[i]}}}
 function inverse(m){validate(m);if(sizes[m.from]!==sizes[m.to]||new Set(m.table).size!==sizes[m.to])return null;return{from:m.to,to:m.from,table:range(sizes[m.to]).map(i=>m.table.indexOf(i)),path:['inverse certificate'],cost:0}}
 function closure({from=null,bound=4,exclude=[],library=elements}={}){if(!Number.isInteger(bound)||bound<0||bound>6)throw Error('Bound must be 0–6');const ops=library.filter(o=>!exclude.includes(o.id)).map(atom);const seen=new Map(),queue=[];let checks=0;for(const type of (from?[from]:Object.keys(sizes))){const m=identity(type);seen.set(key(m),m);queue.push(m)}for(let k=0;k<queue.length;k++){const m=queue[k];if(m.cost>=bound)continue;for(const o of ops){if(m.to!==o.from||m.cost+o.cost>bound)continue;checks++;const n=compose(m,o),id=key(n);if(!seen.has(id)){seen.set(id,n);queue.push(n)}}}return{maps:[...seen.values()],checks}}
 // Unit-cost base operators and macro calls, shortest paths under BFS; cost is encoded calls, not runtime.
 function synthesize({from,to,examples,bound=4,library=elements}){if(!(from in sizes)||!(to in sizes)||!Array.isArray(examples)||!examples.length||examples.some(([x,y])=>!Number.isInteger(x)||x<0||x>=sizes[from]||!Number.isInteger(y)||y<0||y>=sizes[to]))throw Error('Invalid synthesis examples');const c=closure({from,bound,library});const eligible=c.maps.filter(m=>m.to===to),matches=eligible.filter(m=>examples.every(([x,y])=>m.table[x]===y));return{checks:c.checks,eligible:eligible.length,matches,selected:matches[0]??null}}
 const get=id=>{const e=elements.find(o=>o.id===id);if(!e)throw Error('Unknown operation '+id);return atom(e)};
 function chain(from,ids,library=elements){return ids.reduce((a,id)=>{const b=library.find(e=>e.id===id);if(!b)throw Error('Unknown operation '+id);return compose(a,atom(b))},identity(from))}
 function registerMacro(id,m,library=elements){validate(m);if(!/^M[1-9][0-9]*$/.test(id)||library.some(o=>o.id===id))throw Error('Invalid or duplicate macro ID');if(!m.path?.length)throw Error('Cannot register identity');const certificate=chain(m.from,m.path,library);if(!compare(certificate,m).equal)throw Error('Macro certificate failed');return{id,name:'Discovered composite '+id,from:m.from,to:m.to,table:[...m.table],definition:[...m.path],path:[id],cost:1,expandedCost:certificate.cost}}
 function study(){const bound=4,all=closure({bound}),ablation=elements.map(e=>{const reduced=closure({from:e.from,bound,exclude:[e.id]}),match=reduced.maps.find(m=>compare(m,e).equal),inv=inverse(e);return{id:e.id,from:e.from,to:e.to,table:e.table,replacement:match?.path??null,replacementCost:match?.cost??null,alternativeChecks:reduced.checks,invertible:!!inv,inverseTable:inv?.table??null,generatedInverse:inv?all.maps.find(m=>compare(m,inv).equal)?.path??null:null}});
 const eq=[],order=[];for(let i=0;i<elements.length;i++)for(let j=i+1;j<elements.length;j++){const a=get(elements[i].id),b=get(elements[j].id);const c=compare(a,b);if(c.comparable)eq.push({a:a.id,b:b.id,...c});if(a.from===a.to&&b.from===b.to&&a.from===b.from)order.push({a:a.id,b:b.id,...compare(compose(a,b),compose(b,a))})}
 const targets=[{id:'xor',table:[0,1,1,0]},{id:'second',table:[0,0,1,1]},{id:'not-first',table:[1,0,1,0]},{id:'nor',table:[1,0,0,0]}];
 const synthesis=targets.flatMap(t=>[[0,3],[0,1,2,3]].map(train=>{const s=synthesize({from:'Observation',to:'Bit',examples:train.map(x=>[x,t.table[x]]),bound});const held=range(4).filter(x=>!train.includes(x));return{id:t.id,train,target:t.table,checks:s.checks,eligible:s.eligible,matches:s.matches.map(m=>({path:m.path,table:m.table})),selected:s.selected,heldOut:held.map(x=>({input:x,expected:t.table[x],actual:s.selected?.table[x]??null})),exact:!!s.selected&&s.selected.table.every((v,i)=>v===t.table[i])}}));
 const task=synthesis.find(r=>r.id==='second'&&r.train.length===4),macro=registerMacro('M1',task.selected);const reuse=closure({from:'Observation',bound:1,library:[...elements,macro]});const base=closure({from:'Observation',bound:1});const reach=range(5).map(bound=>{const c=closure({bound});return{bound,maps:c.maps.length,checks:c.checks}});
 return{version:'1.0.0',scope:'Exact finite typed transformation system; supplied operational definitions, not universal cognitive primitives.',sizes,elements,ablation,equivalence:eq,order,reach,synthesis,macro:{...macro,baseOneCall:base.maps.length,extendedOneCall:reuse.maps.length,baseClosure:all.maps.length},summary:{elements:elements.length,typedMaps:all.maps.length,generatedChecks:all.checks,derivable:ablation.filter(r=>r.replacement!==null).length,invertible:ablation.filter(r=>r.invertible).length,nonCommuting:order.filter(r=>!r.equal).length,synthesisExact:synthesis.filter(r=>r.exact).length,synthesisTrials:synthesis.length}};
 }
 return{sizes,elements,identity,compose,compare,inverse,closure,synthesize,chain,registerMacro,study,get};
}
export const algebra=cognitiveAlgebra();

function exactAlgebra(api){
 const key=m=>m.from+'>'+m.to+':'+m.table.join(',');
 function saturation({exclude=[],library=api.elements}={}){
  const ops=library.filter(e=>!exclude.includes(e.id));const seen=new Map(),queue=[];let checks=0;
  for(const type of Object.keys(api.sizes)){const m=api.identity(type);seen.set(key(m),m);queue.push(m)}
  for(let i=0;i<queue.length;i++){const m=queue[i];for(const o of ops){if(m.to!==o.from)continue;checks++;const n=api.compose(m,o);if(!seen.has(key(n))){seen.set(key(n),n);queue.push(n)}}if(queue.length>100000)throw Error('Saturation safety limit exceeded; no exact conclusion')}
  return{maps:queue,checks,diameter:Math.max(...queue.map(m=>m.path.length))}
 }
 function basisStudy(){
  const full=saturation(),fullKeys=new Set(full.maps.map(key));
  const ablations=api.elements.map(e=>{const sub=saturation({exclude:[e.id]}),match=sub.maps.find(m=>key(m)===key(e));return{id:e.id,maps:sub.maps.length,loss:full.maps.length-sub.maps.length,checks:sub.checks,replacement:match?.path??null}});
  const mandatory=ablations.filter(e=>e.loss>0).map(e=>e.id),optional=ablations.filter(e=>e.loss===0).map(e=>e.id),trials=[];
  for(let mask=0;mask<2**optional.length;mask++){const included=optional.filter((_,i)=>(mask>>i)&1),selected=[...mandatory,...included],sub=saturation({library:api.elements.filter(e=>selected.includes(e.id))});trials.push({included,selected,operators:selected.length,maps:sub.maps.length,checks:sub.checks,complete:sub.maps.length===full.maps.length&&sub.maps.every(m=>fullKeys.has(key(m)))})}
  const minimum=Math.min(...trials.filter(t=>t.complete).map(t=>t.operators)),bases=trials.filter(t=>t.complete&&t.operators===minimum).map(t=>t.selected);
  return{scope:'Exact saturation of this declared finite unary typed-map grammar, not all cognition or arbitrary higher-order compositions.',full:{maps:full.maps.length,checks:full.checks,diameter:full.diameter},ablations,mandatory,optional,minimum,bases,trials}
 }
 return{saturation,basisStudy}
}
export const exact=exactAlgebra(algebra);
