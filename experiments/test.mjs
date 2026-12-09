import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {demo} from './s001.mjs';const r=demo();assert.deepEqual(r,JSON.parse(await readFile(new URL('./s001-results.json',import.meta.url),'utf8')));assert.deepEqual(r.rows.map(x=>x.remainingWorldEntropyBits),[3,2,2,1,0]);assert.deepEqual(r.rows.map(x=>Object.values(x.exactTargets)),[[false,false,false],[false,false,false],[false,false,false],[true,false,false],[true,true,true]]);console.log('PASS S001 exact reproduction and observational limits');
import {experiment as diversity} from './s007.mjs';const s007=diversity();assert.deepEqual(s007,JSON.parse(await readFile(new URL('./S007-results.json',import.meta.url),'utf8')));assert.equal(s007.rows.length,648);console.log('PASS S007 exact diversity enumeration');

await import('../tests/reproduce.mjs');

const {horizonLab}=await import('./horizon-lab.mjs');const h=horizonLab();
assert.deepEqual(h,JSON.parse(await readFile(new URL('./horizon-lab-results.json',import.meta.url),'utf8')));
assert.deepEqual(h.access.map(x=>x.correct),[128,128,128,128,136,160,256,256]);
assert(h.access.every(x=>x.correct<=x.maxCorrect&&x.checks<=256*x.budget));
assert.deepEqual(h.reach.map(x=>x.solved),[6,7,7,8,6,8,10,15,6,8,13,16]);
assert.equal(h.collective.find(x=>x.budgetPerMember===3&&x.team==='diverse').reachable.length,10);
assert.equal(h.collective.find(x=>x.budgetPerMember===7&&x.team==='diverse').reachable.length,15);
assert.equal(h.convergence.length,6);assert.equal(h.genesis.length,12);
assert(h.genesis.every(x=>x.fullEvidenceRecovered&&x.candidates.length===4));
assert(h.rules[1].trainingCost<h.rules[1].baselineTrainingCost&&h.rules[1].shiftCost>h.rules[1].baselineShiftCost);
console.log('PASS Horizon Lab exact reproduction, information bounds, convergence, lineage controls and negative transfer');

await import('./CA01-test.mjs');


const {study}=await import('./horizon-validation.mjs');const hv=study();assert.deepEqual(hv,JSON.parse(await readFile(new URL('./horizon-validation-results.json',import.meta.url),'utf8')));assert.equal(hv.rows.length,768);assert.equal(hv.nav.length,576);assert(hv.full.every(x=>x.recovered&&x.candidates.length===1&&x.candidates[0]===x.truth));assert(hv.training.every(x=>x.hidden===x.learned));assert.equal(hv.summary.find(x=>x.method==='learned-pair').byFamily.find(x=>x.family==='shift').exact,0);console.log('PASS Horizon Validation exact reproduction and full-information control');

const {synergy}=await import('./s004-p1.mjs');const s004p1=synergy();assert.deepEqual(s004p1,JSON.parse(await readFile(new URL('./S004-P1-results.json',import.meta.url),'utf8')));assert.equal(s004p1.rows.length,12);assert.deepEqual(s004p1.rows.filter(r=>r.architecture==='complementary').map(r=>r.reachable.length),[4,16,16,256]);assert.equal(s004p1.rows.find(r=>r.architecture==='complementary'&&r.communicationBits===2).synergy.length,248);assert(s004p1.rows.filter(r=>r.architecture==='uniform').every(r=>r.synergy.length===0));assert.equal(s004p1.regimes.length,6);console.log('PASS S004-P1 exact synergy');
const {ecology}=await import('./ce01.mjs');const ce=ecology();assert.deepEqual(ce,JSON.parse(await readFile(new URL('./CE01-results.json',import.meta.url),'utf8')));assert.equal(ce.rows.length,180);const ex=(c,t,b)=>ce.rows.find(x=>x.condition===c&&x.topology===t&&x.budget===b);assert.equal(ex('intact','relay',2).receiverReach,16);assert.equal(ex('intact','relay',3).receiverReach,256);assert.equal(ex('A-cloned-B','full',4).pooledReach,16);assert.equal(ex('A-restored','full',4).pooledReach,256);console.log('PASS CE01 ecology, routing, extinction and recovery');

const {nextHorizons}=await import('./S009-S010.mjs');assert.deepEqual(nextHorizons(),JSON.parse(await readFile(new URL('./S009-S010-results.json',import.meta.url),'utf8')));console.log('PASS S009–S010 complete raw replay');


const corrected=nextHorizons();assert(corrected.access.every(r=>r.truth>=0&&r.truth<256&&r.predicted>=0&&r.predicted<256));assert(corrected.collective.every(r=>r.truth>=0&&r.truth<256));


const {run:runS011}=await import('./S011-model-expansion.mjs');const s011=runS011(),s011ref=JSON.parse(await readFile(new URL('./S011-results.json',import.meta.url),'utf8'));function s011cmp(a,b,p='root'){if(typeof a==='number'&&typeof b==='number'){assert.ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(b)),p);return}if(a&&b&&typeof a==='object'&&typeof b==='object'){assert.deepEqual(Object.keys(a),Object.keys(b),p);for(const k of Object.keys(a))s011cmp(a[k],b[k],p+'.'+k);return}assert.equal(a,b,p)}s011cmp(s011,s011ref);assert(s011.rows.every(r=>r.obs.length===r.budget&&r.held===16-r.budget&&r.target>=0&&r.target<65536));console.log('PASS S011 raw replay and query budgets');

