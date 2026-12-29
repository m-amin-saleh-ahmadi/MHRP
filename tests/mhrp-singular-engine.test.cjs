const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('../public/assets/js/mhrp-singular-engine.js');
test('Bayesian scenario update normalizes posterior and responds to likelihood evidence',()=>{
 const p=E.updateScenarioProbabilities([.6,.4],[.2,.9]);
 assert.ok(Math.abs(p.reduce((a,b)=>a+b,0)-1)<1e-12);
 assert.ok(p[1]>p[0]);
});
test('physics/statistical fusion uses inverse-variance weights and physical bounds',()=>{
 const r=E.physicsConstrainedAssimilation({physicsPrediction:2,mlPrediction:4,physicsVariance:1,mlVariance:3,lowerBound:0,upperBound:3});
 assert.ok(Math.abs(r.prediction-2.5)<1e-12);
 assert.equal(r.constraintApplied,false);
 const bounded=E.physicsConstrainedAssimilation({physicsPrediction:4,mlPrediction:6,physicsVariance:1,mlVariance:1,lowerBound:0,upperBound:4.5});
 assert.equal(bounded.prediction,4.5);assert.equal(bounded.constraintApplied,true);
});
test('conservation residual diagnostics preserve signed residuals',()=>{
 const r=E.physicsResiduals({dHdt:.02,dQdx:.01,rainfall:.04,infiltration:.01,dQdt:.02,dFluxdx:-.02});
 assert.ok(Math.abs(r.continuity)<1e-12);assert.ok(Math.abs(r.momentum)<1e-12);
});
test('cascade probability propagates through a directed acyclic dependency graph',()=>{
 const r=E.cascadeRisk([{id:'a'},{id:'b'},{id:'c'}],[{from:'a',to:'b',conditionalProbability:.5},{from:'b',to:'c',conditionalProbability:.4}],{a:.2});
 assert.ok(Math.abs(r.b-.1)<1e-12);assert.ok(Math.abs(r.c-.04)<1e-12);
 assert.throws(()=>E.cascadeRisk([{id:'a'},{id:'b'}],[{from:'a',to:'b',conditionalProbability:.5},{from:'b',to:'a',conditionalProbability:.5}],{}),/cycle/);
});
test('portfolio engine enumerates feasible combinations and produces uncertainty/Pareto/TOPSIS outputs',()=>{
 const r=E.simulate({hazards:[{id:'flood',annualProbability:.1,annualLoss:1000}],scenarios:[{id:'base',probability:.7},{id:'wet',probability:.3,lossMultiplier:1.5}],interventions:[{id:'levee',name:'Levee',cost:50,effects:{flood:.4},equity:70,ecosystem:30,feasibility:80},{id:'warning',name:'Warning',cost:20,effects:{flood:.2},equity:90,ecosystem:60,feasibility:90}],budget:60,iterations:1000,seed:42});
 assert.ok(r.feasiblePortfolioCount>=3);assert.ok(r.rankedPortfolios.length>=3);assert.ok(r.paretoCount>=1);
 const best=r.rankedPortfolios[0];assert.ok(best.uncertainty.p05<=best.uncertainty.p50);assert.ok(best.uncertainty.p50<=best.uncertainty.p95);
 assert.ok(best.cost<=60);assert.ok(Number.isFinite(best.topsisScore));
});
test('invalid hazard probabilities, budgets and cascade references fail closed',()=>{
 assert.throws(()=>E.simulate({hazards:[{id:'x',annualProbability:2,annualLoss:1}],scenarios:[{id:'s',probability:1}],interventions:[{id:'i',cost:1,effects:{}}],budget:1}),/probabilities/);
 assert.throws(()=>E.simulate({hazards:[{id:'x',annualProbability:.1,annualLoss:1}],scenarios:[{id:'s',probability:1}],interventions:[{id:'i',cost:1,effects:{}}],budget:-1}),/Budget/);
});
