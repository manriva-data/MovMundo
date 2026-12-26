const fs=require('node:fs')
const vm=require('node:vm')
const assert=require('node:assert/strict')
const code=['city.js','sim.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')
vm.runInNewContext(code+`
assert.equal(population.reduce((a,b)=>a+b),85000)
for(const n of nodes)assert.equal(path(0,n.id,0).at(-1),n.id)
assert.equal(roads.filter(({a,b})=>(a.x-river(a.z))*(b.x-river(b.z))<0).length,2)
assert.deepEqual(path(rail.at(-1),rail[0],1),rail.slice().reverse())
let state=campaign()
const p=plan(0,[grid[[-1,4,5]].id,grid[[1,4,5]].id])
start(p,4,2)
assert.equal(state.money,34380000)
demand=()=>800
function run(minutes){
 for(let t=0;t<minutes*50;t++)tick(.02)
 const line=state.lines[0]
 const waiting=line.queues.reduce((a,b)=>a+b)
 assert.ok(Math.abs(waiting+state.served-1600*(state.time-420)/60)<.01)
 assert.ok(line.fleet.every(v=>v.load<=80))
 return waiting
}
const queue=run(60)
assert.ok(queue>500)
const snapshot=JSON.stringify(state)
run(60)
const baseline=state
state=JSON.parse(snapshot)
for(let i=0;i<10;i++)buy(state.lines[0])
const after=run(60)
assert.ok(after<queue)
assert.ok(state.revenue>baseline.revenue&&state.expense>baseline.expense)
console.log({queue,after,served:state.served,baseline:baseline.served})
`,{assert,console})
