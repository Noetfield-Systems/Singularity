import assert from 'node:assert/strict';import {readFile,access} from 'node:fs/promises';import {execFileSync} from 'node:child_process';execFileSync(process.execPath,['site/build.mjs'],{stdio:'inherit'});const index=JSON.parse(await readFile('docs/research-index.json','utf8'));assert.equal(index.research.length,10);assert(index.registration.doi===null||typeof index.registration.doi==='string');for(const r of index.research){await access(r.file);const html=await readFile('dist/research/'+r.id+'/index.html','utf8');assert(html.includes('<h1>'));assert(html.includes('Canonical source'))}for(const route of ['','research/','hypotheses/','lab/','arguments/','community/','registration/','contribute/','publications/','publications/p001/','publications/p002/','provenance/','publications/d001/','forecasts/','editorial/','cite/','dialogue/','programs/','programs/horizons/','programs/cognitive-algebra/','programs/genome/','observatory/','dimensions/','method/','lab/d01/','publications/p003/'])await access('dist/'+route+'index.html');for(const f of ['horizon.svg','ocean.svg','evolution.svg'])await access('dist/assets/'+f);console.log('PASS research portal routes and assets');

assert.equal(index.dimensions.length,4);assert.equal(new Set(index.dimensions.flatMap(d=>d.ids)).size,10);for(const n of ['D01-results.json','D01.mjs','S001-results.json','S001.mjs'])await access('dist/'+n);const d=JSON.parse(await readFile('dist/D01-results.json','utf8'));assert.equal(d.rows.reduce((s,r)=>s+r.tasks.length,0),108);

const diversity=JSON.parse(await readFile('dist/S007-results.json','utf8'));assert.equal(diversity.rows.length,648);await access('dist/S007.mjs');

await access('dist/claim-provenance.json');assert.equal(index.version,'0.5.0');

for(const route of ['programs/detail/','cognitive-algebra/','genome/','observatory/evidence/','method/experiments/','lab/results/','lab/explore/'])await access('dist/'+route+'index.html');for(const f of ['horizon-lab-results.json','horizon-lab.mjs','observatory.json','horizon-lab.js'])await access('dist/'+f);

for(const route of ['architecture/','lab/s008/'])await access('dist/'+route+'index.html');await access('dist/architecture-evidence.json');await access('dist/S008-results.json');


await access('dist/cognitive-table/index.html');await access('dist/lab/ca01/index.html');await access('dist/cognitive-algebra.js');await access('dist/cognitive-algebra.mjs');const ca=JSON.parse(await readFile('dist/CA01-results.json','utf8'));assert.equal(ca.elements.length,20);assert.equal(ca.summary.typedMaps,190);const basis=JSON.parse(await readFile('dist/CA01-saturation.json','utf8'));assert.equal(basis.full.maps,572);assert.equal(basis.trials.length,64);

for(const route of ['horizons/','ontology/','lab/validation/','lab/protocol-hv/','lab/compare/','publications/p004/','claims/','observatory/records/'])await access('dist/'+route+'index.html');for(const n of ['horizon-validation-results.json','horizon-validation.mjs','verify-horizon.py','validation.js','sitemap.xml'])await access('dist/'+n);const graph=JSON.parse(await readFile('dist/claim-provenance.json','utf8'));for(const n of graph.nodes)await access(n.file);assert(graph.edges.every(e=>graph.nodes.some(n=>n.id===e.from)&&graph.nodes.some(n=>n.id===e.to)));const hv=JSON.parse(await readFile('dist/horizon-validation-results.json','utf8'));assert.equal(hv.rows.length,768);assert.equal(hv.nav.length,576);console.log('PASS scientific portal, canonical provenance nodes and validation data');

for(const route of ['lab/collective/','lab/synergy/','lab/ecology/'])await access('dist/'+route+'index.html');for(const n of ['CE01-results.json','S004-P1-results.json','ce01.mjs','s004-p1.mjs','verify-ecology.py','collective.js'])await access('dist/'+n);assert.equal(JSON.parse(await readFile('dist/CE01-results.json','utf8')).rows.length,180);execFileSync('python3',['experiments/verify-ecology.py'],{stdio:'inherit'});console.log('PASS collective routes, data and separate checker');

for(const route of ['studio/','experiments/','datasets/'])await access('dist/'+route+'index.html');for(const f of ['workspace.css','workspace.js','workspace-search.json','assets/research-wave.svg'])await access('dist/'+f);for(const p of new Set(index.experiments.flatMap(e=>[e.data,e.source]).filter(Boolean)))await access('dist/artifacts/'+p.split('/').pop());const ws=JSON.parse(await readFile('dist/workspace-search.json','utf8'));assert(ws.some(r=>r.path==='/cognitive-table/#element-Ob'));assert((await readFile('dist/cognitive-table/index.html','utf8')).includes('Singularity Lab'));console.log('PASS workspace routes and actual artifact registry');

await access('dist/lab/active-ecology/index.html');await access('dist/S009-S010-results.json');

await access('dist/lab/model-expansion/index.html');await access('dist/S011-results.json');



for(const n of ['editorial.css','editorial.js','assets/editorial-horizon.svg','assets/editorial-ocean.svg','assets/editorial-lab.svg'])await access('dist/'+n);const lib=await readFile('dist/publications/index.html','utf8');assert.equal((lib.match(/class="ed-paper-card"/g)||[]).length,6);assert(lib.includes('id="ed-paper-search"'));assert((await readFile('dist/index.html','utf8')).includes('ed-hero'));console.log('PASS editorial templates and publication records');
