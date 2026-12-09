import{readFileSync}from'node:fs';import{pathToFileURL}from'node:url';
function horizon(g){
 if(g.schema!=="logos.discovery.v1"||g.synthetic!==true||g.lawRows.length!==240)throw Error("Unexpected source");
 // A diagnostic is a second observation batch outside the shared calibration support.
 // Development labels tune a threshold; no held-out labels used for the threshold.
 const train=g.lawRows.filter(r=>r.seed<=12),test=g.lawRows.filter(r=>r.seed>12);
 const cuts=[.0001,.0005,.001,.002,.004,.008,.016,.032,.064,.128,.256,1];
 function classify(rows,cut,policy){return rows.map(r=>{let query=policy==="full"||policy==="selective"&&r.accept;let accept=policy==="calibration"?r.accept:query&&(r.transferMSE<=cut);return {seed:r.seed,family:r.family,target:r.target,noise:r.noise,same:r.same,accept,query,observations:8+(query?32:0)}})}
 function metrics(rows){return {n:rows.length,tp:rows.filter(r=>r.same&&r.accept).length,tn:rows.filter(r=>!r.same&&!r.accept).length,fp:rows.filter(r=>!r.same&&r.accept).length,fn:rows.filter(r=>r.same&&!r.accept).length,observations:rows.reduce((s,r)=>s+r.observations,0),aliasAccepted:rows.filter(r=>r.target==="alias"&&r.accept).length}}
 const trials=cuts.map(c=>({cut:c,...metrics(classify(train,c,"selective"))})).sort((a,b)=>(b.tp+b.tn)-(a.tp+a.tn)||a.cut-b.cut);
 const cut=trials[0].cut,rows=["calibration","full","selective"].flatMap(policy=>classify(test,cut,policy).map(r=>({policy,...r})));
 return {schema:"singularity.access-transfer.v1",sourceId:"G09",sourceRows:g.lawRows.length,developmentSeeds:[1,12],heldOutSeeds:[13,24],cut,trials,rows,summary:["calibration","full","selective"].map(policy=>({policy,...metrics(rows.filter(r=>r.policy===policy))})),limits:["Secondary analysis of LOGOS synthetic G09, not independently collected data; G09 labels available to evaluator only, threshold fit on first 12 seeds.","Diagnostic consumes 32 supplied test observations, so these are verification outcomes rather than further untouched predictive holdouts. Costs count target observations, not search/runtime; source acquisition excluded.","No general identifiability guarantee; finite hypotheses, specific diagnostic support, synthetic noise. No cosmic or consciousness inference."]};
}
export{horizon};if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){if(!process.argv[2])throw Error('Supply pinned G09 results path');console.log(JSON.stringify(horizon(JSON.parse(readFileSync(process.argv[2],'utf8'))),null,2));}

