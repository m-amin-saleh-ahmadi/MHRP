(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.MHRPSingular=factory();})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,Number(x)));
const sum=a=>a.reduce((s,x)=>s+x,0);
const normalize=a=>{const s=sum(a.map(Number));if(!a.length||!Number.isFinite(s)||s<=0)throw new Error("Probabilities/weights must have a positive finite sum.");return a.map(x=>Number(x)/s);};
const quantile=(a,q)=>{if(!a.length) return null;const x=[...a].sort((u,v)=>u-v),p=clamp(q,0,1)*(x.length-1),i=Math.floor(p),f=p-i;return x[i]*(1-f)+x[Math.min(i+1,x.length-1)]*f;};
function rng(seed){let s=(Number(seed)||1)>>>0;return()=>{s+=0x6D2B79F5;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function normal(random){const u=Math.max(1e-12,random()),v=random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
function updateScenarioProbabilities(priors,likelihoods){if(priors.length!==likelihoods.length)throw new Error("Prior and likelihood arrays must have equal lengths.");const p=normalize(priors),w=p.map((v,i)=>v*Math.max(0,Number(likelihoods[i])));return normalize(w);}
function noisyOr(probabilities){return 1-probabilities.reduce((p,x)=>p*(1-clamp(x)),1);}
function cascadeRisk(nodes,edges,seedProbability){const ids=new Set(nodes.map(n=>n.id));const incoming=new Map(nodes.map(n=>[n.id,[]]));edges.forEach(e=>{if(!ids.has(e.from)||!ids.has(e.to))throw new Error("Cascade edge references an unknown node.");incoming.get(e.to).push(e);});const out={},pending=new Set(nodes.map(n=>n.id));for(let pass=0;pending.size&&pass<nodes.length;pass++){let changed=false;for(const n of [...pending]){const es=incoming.get(n.id);if(es.some(e=>pending.has(e.from)))continue;const triggered=es.map(e=>out[e.from]*clamp(e.conditionalProbability));const p=1-(1-clamp(seedProbability[n.id]||0))*(1-noisyOr(triggered));out[n.id]=clamp(p);pending.delete(n.id);changed=true;}if(!changed)throw new Error("Cascade graph contains a directed cycle; resolve or explicitly model feedback loops.");}return out;}
function physicsResiduals(s){const continuity=Number(s.dHdt||0)+Number(s.dQdx||0)-Number(s.rainfall||0)+Number(s.infiltration||0);const momentum=Number(s.dQdt||0)+Number(s.dFluxdx||0)+Number(s.gravityTerm||0);return {continuity,momentum,combined:Math.sqrt(continuity**2+momentum**2)};}
function physicsConstrainedAssimilation(input){const p=Number(input.physicsPrediction),m=Number(input.mlPrediction),vp=Number(input.physicsVariance),vm=Number(input.mlVariance);if(![p,m,vp,vm].every(Number.isFinite)||vp<=0||vm<=0)throw new Error("Predictions and positive variances are required.");const fused=(p/vp+m/vm)/(1/vp+1/vm),lo=Number.isFinite(input.lowerBound)?input.lowerBound:-Infinity,hi=Number.isFinite(input.upperBound)?input.upperBound:Infinity;return {physicsPrediction:p,mlPrediction:m,unconstrained:fused,prediction:clamp(fused,lo,hi),physicsWeight:(1/vp)/(1/vp+1/vm),mlWeight:(1/vm)/(1/vp+1/vm),constraintApplied:fused<lo||fused>hi,method:"inverse-variance physics/ML assimilation with hard physical bounds"};}
function paretoFront(rows,objectives){const dir=objectives.map(o=>o.direction||"max");return rows.map((r,i)=>({...r,pareto:!rows.some((q,j)=>j!==i&&objectives.every((o,k)=>{const a=Number(q[o.key]),b=Number(r[o.key]);return dir[k]==="min"?a<=b:a>=b;})&&objectives.some((o,k)=>{const a=Number(q[o.key]),b=Number(r[o.key]);return dir[k]==="min"?a<b:a>b;}))}));}
function topsis(rows,criteria,weights){const w=normalize(weights);const ranges=criteria.map(c=>{const v=rows.map(r=>Number(r[c.key]));return {min:Math.min(...v),max:Math.max(...v)};});const norm=rows.map(r=>criteria.map((c,j)=>{const v=Number(r[c.key]),range=ranges[j].max-ranges[j].min;if(range===0)return 0;return (c.direction==="min"?ranges[j].max-v:v-ranges[j].min)/range*w[j];}));const ideal=criteria.map((_,j)=>Math.max(...norm.map(r=>r[j]))),anti=criteria.map((_,j)=>Math.min(...norm.map(r=>r[j])));return rows.map((r,i)=>{const d1=Math.sqrt(sum(norm[i].map((v,j)=>(v-ideal[j])**2))),d0=Math.sqrt(sum(norm[i].map((v,j)=>(v-anti[j])**2)));return {...r,topsisScore:d0/(d0+d1||1)};}).sort((a,b)=>b.topsisScore-a.topsisScore);}
function simulate(input){
 const hazards=input.hazards||[],scenarios=input.scenarios||[],options=input.interventions||[];
 if(!hazards.length||!scenarios.length||!options.length)throw new Error("At least one hazard, scenario and intervention are required.");
 if(options.length>12)throw new Error("The exhaustive portfolio demonstrator supports at most 12 intervention options.");
 const probs=normalize(scenarios.map(s=>s.probability));
 hazards.forEach(h=>{if(!Number.isFinite(h.annualProbability)||h.annualProbability<0||h.annualProbability>1||!Number.isFinite(h.annualLoss)||h.annualLoss<0)throw new Error("Hazard probabilities must be 0–1 and annual losses non-negative.");});
 const budget=Number(input.budget);if(!Number.isFinite(budget)||budget<0)throw new Error("Budget must be a non-negative number.");
 const iterations=Math.max(500,Math.min(50000,Math.floor(input.iterations||5000))),random=rng(input.seed||20261229);
 const scenarioMultiplier=s=>Number(s.lossMultiplier??1);
 const scenarioHazard=(s,h)=>Number(h.exposureMultiplier??1)*Number(s.hazardMultipliers?.[h.id]??1);
 const candidates=[];
 for(let mask=0;mask<(1<<options.length);mask++){
  const chosen=options.filter((_,i)=>mask&(1<<i)),cost=sum(chosen.map(o=>Number(o.cost)||0));
  if(cost>budget)continue;
  const hazardReduction={};hazards.forEach(h=>{const residual=chosen.reduce((r,o)=>r*(1-clamp(Number(o.effects?.[h.id]||0))),1);hazardReduction[h.id]=1-residual;});
  const scenarioLoss=scenarios.map((s,si)=>sum(hazards.map(h=>h.annualLoss*h.annualProbability*scenarioMultiplier(s)*scenarioHazard(s,h)))* (1-sum(hazards.map(h=>h.annualLoss*h.annualProbability*scenarioMultiplier(s)*scenarioHazard(s,h)*hazardReduction[h.id]))/Math.max(1e-12,sum(hazards.map(h=>h.annualLoss*h.annualProbability*scenarioMultiplier(s)*scenarioHazard(s,h))))));
  const baselineByScenario=scenarios.map(s=>sum(hazards.map(h=>h.annualLoss*h.annualProbability*scenarioMultiplier(s)*scenarioHazard(s,h))));
  const residualByScenario=scenarioLoss;
  const expectedBaseline=sum(baselineByScenario.map((v,i)=>v*probs[i]));
  const expectedResidual=sum(residualByScenario.map((v,i)=>v*probs[i]));
  const avoided=Math.max(0,expectedBaseline-expectedResidual);
  const reduction=expectedBaseline>0?100*avoided/expectedBaseline:0;
  const equity=chosen.length?sum(chosen.map(o=>Number(o.equity||50)))/chosen.length:40;
  const ecosystem=chosen.length?sum(chosen.map(o=>Number(o.ecosystem||50)))/chosen.length:40;
  const feasibility=chosen.length?sum(chosen.map(o=>Number(o.feasibility||50)))/chosen.length:100;
  const costEfficiency=cost>0?Math.min(100,avoided/cost*100):0;
  const worstReduction=Math.min(...scenarios.map((s,i)=>baselineByScenario[i]>0?100*(baselineByScenario[i]-residualByScenario[i])/baselineByScenario[i]:0));
  const scenarioReductionPct=Object.fromEntries(scenarios.map((s,i)=>[s.id,baselineByScenario[i]>0?100*(baselineByScenario[i]-residualByScenario[i])/baselineByScenario[i]:0]));
  const logSigma=Number(input.lossUncertainty||0.25),effectSigma=Number(input.effectUncertainty||0.12),draws=[];
  for(let k=0;k<iterations;k++){const lossFactor=Math.exp(logSigma*normal(random)-0.5*logSigma*logSigma);const efficacyFactor=Math.max(0,Math.min(1.5,1+effectSigma*normal(random)));draws.push(Math.max(0,expectedResidual+(expectedBaseline-expectedResidual)*(1-efficacyFactor)+expectedResidual*(lossFactor-1)));}
  const cvar=(()=>{const tail=draws.slice().sort((a,b)=>b-a).slice(0,Math.max(1,Math.ceil(iterations*0.05)));return sum(tail)/tail.length;})();
  candidates.push({id:chosen.map(o=>o.id).join("+")||"baseline",interventions:chosen.map(o=>o.name),count:chosen.length,cost,expectedBaselineAAL:expectedBaseline,expectedResidualAAL:expectedResidual,expectedAvoidedAAL:avoided,riskReductionPct:reduction,worstScenarioReductionPct:worstReduction,scenarioReductionPct,uncertainty:{p05:quantile(draws,.05),p50:quantile(draws,.5),p95:quantile(draws,.95),cvar95:cvar},equity,ecosystem,feasibility,costEfficiency,scenarioResidualAAL:Object.fromEntries(scenarios.map((s,i)=>[s.id,residualByScenario[i]]))});
 }
 const scenarioBest=Object.fromEntries(scenarios.map((s,i)=>[s.id,Math.max(...candidates.map(c=>c.scenarioReductionPct[s.id]))]));
 candidates.forEach(c=>{c.expectedRegret=sum(scenarios.map((s,i)=>probs[i]*Math.max(0,scenarioBest[s.id]-c.scenarioReductionPct[s.id])));});
 const objectives=[{key:"expectedAvoidedAAL",direction:"max"},{key:"expectedResidualAAL",direction:"min"},{key:"equity",direction:"max"},{key:"ecosystem",direction:"max"},{key:"feasibility",direction:"max"},{key:"cost",direction:"min"},{key:"worstScenarioReductionPct",direction:"max"},{key:"expectedRegret",direction:"min"}];
 const front=paretoFront(candidates,objectives);
 const criteria=[{key:"riskReductionPct",direction:"max"},{key:"equity",direction:"max"},{key:"ecosystem",direction:"max"},{key:"feasibility",direction:"max"},{key:"cost",direction:"min"},{key:"worstScenarioReductionPct",direction:"max"},{key:"expectedRegret",direction:"min"}];
 const weights=input.criteriaWeights||[.30,.13,.10,.10,.10,.12,.15];
 const ranked=topsis(front,criteria,weights);
 const posterior=scenarios.map((s,i)=>({id:s.id,name:s.name,probability:probs[i]}));
 return {engine:"MHRP Singular Risk Engine",version:"1.0.0",methodStatus:"screening-demonstrator",seed:Number(input.seed||20261229),iterations,scenarioPosterior:posterior,baselineExpectedAAL:sum(scenarios.map((s,i)=>sum(hazards.map(h=>h.annualLoss*h.annualProbability*scenarioMultiplier(s)*scenarioHazard(s,h)))*probs[i])),feasiblePortfolioCount:candidates.length,paretoCount:front.filter(x=>x.pareto).length,rankedPortfolios:ranked.sort((a,b)=>b.topsisScore-a.topsisScore),paretoPortfolios:front.filter(x=>x.pareto).sort((a,b)=>b.expectedAvoidedAAL-a.expectedAvoidedAAL),hazardCount:hazards.length,scenarioCount:scenarios.length,assumptions:{probabilities:"Scenario probabilities are normalized inputs; Bayesian update requires explicit likelihood evidence.",risk:"AAL screening uses supplied annual event probabilities and loss estimates; no event-set or spatial hazard simulation is implied.",dependence:"Hazard interactions must be represented explicitly in scenario multipliers or a validated cascade graph.",uncertainty:"Lognormal baseline-loss and bounded efficacy perturbations are illustrative unless calibrated to project data.",PINN:"Physics-informed assimilation and residual diagnostics are exposed as companion functions; this JS engine does not train a neural network."}};
}
return {normalize,quantile,updateScenarioProbabilities,noisyOr,cascadeRisk,physicsResiduals,physicsConstrainedAssimilation,paretoFront,topsis,simulate};
});
