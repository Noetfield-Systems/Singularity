import assert from 'node:assert/strict';import{readFile}from'node:fs/promises';import{algebra as a}from'./cognitive-algebra.mjs';
const r=a.study();assert.deepEqual(r,JSON.parse(await readFile(new URL('./CA01-results.json',import.meta.url),'utf8')));assert.equal(r.elements.length,20);assert.equal(new Set(r.elements.map(e=>e.id)).size,20);
for(const e of r.elements){const m=a.get(e.id);assert(a.compare(a.compose(a.identity(m.from),m),m).equal);assert(a.compare(a.compose(m,a.identity(m.to)),m).equal);const inv=a.inverse(m);if(inv){assert(a.compare(a.compose(m,inv),a.identity(m.from)).equal);assert(a.compare(a.compose(inv,m),a.identity(m.to)).equal)}}
assert.throws(()=>a.chain('World',['Tr']),/Type mismatch/);assert.equal(a.inverse(a.get('Ob')),null);assert(a.compare(a.get('Pr'),a.get('Si')).equal);assert(!a.compare(a.chain('Observation',['Re','Tr']),a.chain('Observation',['Tr','Re'])).equal);
let triples=0;for(const x of r.elements)for(const y of r.elements)for(const z of r.elements)if(x.to===y.from&&y.to===z.from){assert(a.compare(a.compose(a.compose(a.get(x.id),a.get(y.id)),a.get(z.id)),a.compose(a.get(x.id),a.compose(a.get(y.id),a.get(z.id)))).equal);triples++}
for(const e of r.ablation)if(e.replacement!==null){assert(!e.replacement.includes(e.id));assert(a.compare(a.chain(e.from,e.replacement),a.get(e.id)).equal)}
assert(r.synthesis.some(x=>!x.exact));assert(r.macro.extendedOneCall>r.macro.baseOneCall);assert(a.compare(a.chain('Observation',r.macro.definition),r.macro).equal);
assert.throws(()=>a.registerMacro('M2',{...r.macro,table:[1,1,1,1],path:r.macro.definition}),/certificate/);
console.log('PASS CA01: all 20 maps, identity, '+triples+' compatible associative triples, inverses, type errors, ablations, synthesis and macro certificates');
