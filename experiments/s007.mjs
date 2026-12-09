import {pathToFileURL} from 'node:url';
export function experiment(){
 const types=['A','B','C'],weights={uniform:[1/3,1/3,1/3],skewed:[.9,.05,.05],single:[1,0,0]},costs=[0,.05,.15,.3],rows=[];
 for(const a of types)for(const b of types)for(const c of types){
 const team=[a,b,c],distinct=new Set(team).size;
 for(const [environment,w] of Object.entries(weights))for(const dependence of ['independent','shared-threshold']){
 const taskSuccess=types.map(t=>{const p=team.map(x=>x===t?.9:.1);return dependence==='independent'?1-p.reduce((v,q)=>v*(1-q),1):Math.max(...p)});
 const coverage=w.reduce((v,q,i)=>v+q*taskSuccess[i],0);
 for(const cost of costs)rows.push({team:team.join(''),distinct,environment,dependence,cost,taskSuccess,coverage,utility:coverage-cost*(distinct-1)});
 }}
 const summary=[];for(const environment of Object.keys(weights))for(const dependence of ['independent','shared-threshold'])for(const cost of costs){
 const r=rows.filter(x=>x.environment===environment&&x.dependence===dependence&&x.cost===cost).sort((a,b)=>b.utility-a.utility||a.team.localeCompare(b.team));summary.push({environment,dependence,cost,best:r[0],homogeneous:r.find(x=>x.team==='AAA'),diverse:r.find(x=>x.team==='ABC')});}
 return {id:'S007',synthetic:true,protocol:'Exact enumeration of 27 ordered three-member teams, three task mixtures, two dependence models and four diversity coordination penalties; probabilities supplied, not estimated. Shared threshold means a single common U~Uniform(0,1) for each task. Independent means independent success conditional on task. Utility uses an assumed penalty per additional type. No actual AI models, runtime, or empirical population.',rows,summary};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) console.log(JSON.stringify(experiment(),null,2));
