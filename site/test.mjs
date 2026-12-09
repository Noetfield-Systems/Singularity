import assert from 'node:assert/strict';import {readFile,access} from 'node:fs/promises';import {execFileSync} from 'node:child_process';execFileSync(process.execPath,['site/build.mjs'],{stdio:'inherit'});const index=JSON.parse(await readFile('docs/research-index.json','utf8'));assert.equal(index.research.length,10);assert.equal(index.registration.doi,null);for(const r of index.research){await access(r.file);const html=await readFile('dist/research/'+r.id+'/index.html','utf8');assert(html.includes('<h1>'));assert(html.includes('Canonical source'))}for(const route of ['','research/','hypotheses/','lab/','arguments/','community/','registration/','contribute/','publications/','publications/p001/','publications/p002/','provenance/','publications/d001/','forecasts/','editorial/','cite/','dialogue/','programs/','programs/horizons/','programs/cognitive-algebra/','programs/genome/','observatory/','dimensions/','method/','lab/d01/','publications/p003/'])await access('dist/'+route+'index.html');for(const f of ['horizon.svg','ocean.svg','evolution.svg'])await access('dist/assets/'+f);console.log('PASS research portal routes and assets');

assert.equal(index.dimensions.length,4);assert.equal(new Set(index.dimensions.flatMap(d=>d.ids)).size,10);for(const n of ['D01-results.json','D01.mjs','S001-results.json','S001.mjs'])await access('dist/'+n);const d=JSON.parse(await readFile('dist/D01-results.json','utf8'));assert.equal(d.rows.reduce((s,r)=>s+r.tasks.length,0),108);

const diversity=JSON.parse(await readFile('dist/S007-results.json','utf8'));assert.equal(diversity.rows.length,648);await access('dist/S007.mjs');

await access('dist/claim-provenance.json');assert.equal(index.version,'0.4.0');

for(const route of ['programs/detail/','cognitive-algebra/','genome/','observatory/evidence/','method/experiments/','lab/results/','lab/explore/'])await access('dist/'+route+'index.html');for(const f of ['horizon-lab-results.json','horizon-lab.mjs','observatory.json','horizon-lab.js'])await access('dist/'+f);

for(const route of ['architecture/','lab/s008/'])await access('dist/'+route+'index.html');await access('dist/architecture-evidence.json');await access('dist/S008-results.json');


await access('dist/cognitive-table/index.html');await access('dist/lab/ca01/index.html');await access('dist/cognitive-algebra.js');await access('dist/cognitive-algebra.mjs');const ca=JSON.parse(await readFile('dist/CA01-results.json','utf8'));assert.equal(ca.elements.length,20);assert.equal(ca.summary.typedMaps,190);const basis=JSON.parse(await readFile('dist/CA01-saturation.json','utf8'));assert.equal(basis.full.maps,572);assert.equal(basis.trials.length,64);
