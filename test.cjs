const fs=require('node:fs')
const vm=require('node:vm')
const assert=require('node:assert/strict')
const code=['city.js','network.js','depot.js','geometry.js','sim.js','interactions.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')
vm.runInNewContext(code+`
assert.equal(population.reduce((a,b)=>a+b),85000)
for(const n of nodes.filter(n=>n.edges.length))assert.equal(path(0,n.id,0).at(-1),n.id)
assert.equal(roads.filter(({a,b})=>(a.x-river(a.z))*(b.x-river(b.z))<0).length,2)
assert.deepEqual(path(rail.at(-1),rail[0],1),rail.slice().reverse())
let state=campaign()
setupCompany()
const p=plan(0,[grid[[-1,4,11]].id,grid[[1,4,11]].id])
start(p,4,2)
assert.equal(state.lines.length,0)
assert.ok(construct(0,false))
assert.ok(!construct(0,true))
purchase(1)
assert.ok(!readyBus())
employ()
start(p,4,2)
assert.equal(state.money,31378000)
assert.equal(state.lines[0].fleet[0].trip[0],lots[0].gate)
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
state.company.room=true
for(let i=0;i<10;i++){purchase(1);employ();buy(state.lines[0])}
const after=run(60)
assert.ok(after<queue)
assert.ok(state.revenue>baseline.revenue&&state.expense>baseline.expense)
const reinforced=state.served
const bus=state.lines[0].fleet[0]
bus.recall=true
run(60)
assert.ok(state.company.parked.includes(bus))
assert.ok(bus.fuel<100&&bus.health<100)
state.company.facilities={workshop:true,fuel:true}
serviceBus(bus,'fuel');state.company.facilities={workshop:true,fuel:true}
serviceBus(bus,'health')
assert.equal(bus.health+bus.fuel,200)
assert.ok(construct(1,true))
const remaining=state.lines[0]
const waitingBefore=remaining.queues.reduce((a,b)=>a+b,0)
removeLine(0)
assert.ok(remaining.closing)
assert.ok(state.unserved>=Math.floor(waitingBefore)-2)
for(let i=0;i<10000;i++)tick(.02)
assert.equal(state.lines.length,0)
assert.equal(activeBuses().length,0)
state=campaign()
setupCompany()
for(let i=0;i<16;i++)growCity()
assert.equal(built.join(), '4,4')
for(const n of nodes.filter(n=>n.stage))assert.equal(path(0,n.id,0).at(-1),n.id)
for(let i=0;i<3;i++)start({...services[i],mode:i+2},4,2)
for(let i=0;i<4000;i++)tick(.02)
assert.ok(state.transfers>0)
console.log({queue,after,served:reinforced,baseline:baseline.served})
`,{assert,console})
