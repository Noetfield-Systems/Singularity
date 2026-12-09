import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {demo} from './s001.mjs';const r=demo();assert.deepEqual(r,JSON.parse(await readFile(new URL('./s001-results.json',import.meta.url),'utf8')));assert.deepEqual(r.rows.map(x=>x.remainingWorldEntropyBits),[3,2,2,1,0]);assert.deepEqual(r.rows.map(x=>Object.values(x.exactTargets)),[[false,false,false],[false,false,false],[false,false,false],[true,false,false],[true,true,true]]);console.log('PASS S001 exact reproduction and observational limits');

await import('../tests/reproduce.mjs');
