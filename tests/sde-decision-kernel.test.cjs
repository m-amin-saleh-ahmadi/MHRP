'use strict';
const assert=require('node:assert/strict');
const S=require('../public/sde/assets/js/sde-decision-kernel.js');
const cs=[{id:'benefit',direction:'benefit',weight:.6},{id:'cost',direction:'cost',weight:.4}];
const rows=[{id:'a',feasible:true,values:[9,3]},{id:'b',feasible:true,values:[7,5]},{id:'c',feasible:true,values:[5,8]}];
for(const method of ['wpm','topsis','vikor','promethee','electre','waspas','moora','copras']){
 const r=S.evaluate(rows,cs,method);
 assert.equal(r.ranked.length,3,method);
 assert.ok(r.ranked.every(x=>Number.isFinite(x.score)),method);
}
assert.throws(()=>S.normalWeights(cs,[-1,2]),/non-negative/);
assert.throws(()=>S.normalWeights(cs,[0,0]),/positive/);
assert.throws(()=>S.evaluate(rows,[{direction:'up'},{direction:'cost'}],'topsis'),/direction/);
assert.throws(()=>S.evaluate([{id:'bad',feasible:true,values:[1]}],cs,'topsis'),/one finite value/);
assert.throws(()=>S.evaluate(rows,cs,'vikor',null,{v:NaN}),/between 0 and 1/);
assert.throws(()=>S.ahpWeights([[1,2],[.4,1]]),/reciprocal/);
assert.throws(()=>S.ahpWeights([[1,10],[.1,1]]),/1\/9–9/);
assert.throws(()=>S.ahpWeights([[1.1,2],[.5,1]]),/diagonal/);
const a=S.ahpWeights([[1,2,.5],[.5,1,.25],[2,4,1]]);
assert.ok(Math.abs(a.weights.reduce((x,y)=>x+y,0)-1)<1e-12);
assert.ok(a.CR<1e-10);
const constantCost=[{id:'a',feasible:true,values:[1,0]},{id:'b',feasible:true,values:[2,0]}];
assert.throws(()=>S.evaluate(constantCost,cs,'copras'),/positive aggregate cost/);
const p=S.pareto(rows,cs,['benefit','cost']);
assert.ok(p.includes('a'));
console.log('SDE decision-kernel MCDA regressions passed for eight methods, AHP and Pareto.');
