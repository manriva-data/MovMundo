const catalog=[
 {name:'Micro-ônibus',price:320000,capacity:32,speed:48,cost:2,color:0x4dc9af},
 {name:'Convencional',price:600000,capacity:80,speed:45,cost:4,color:0xffae35},
 {name:'Articulado',price:1350000,capacity:145,speed:38,cost:6,color:0xdb5950}
]
const lots=[[-1,7,7],[1,7,8],[-1,3,13],[1,3,4],[-1,6,3],[1,6,13],[-1,2,8],[1,2,9]].map(([side,i,j])=>{
 const p=grid[[side,i,j]],q=grid[[side,i-1,j-1]]
 const {x,z}=mix(p,q,.5)
 const gate=nodes.length
 nodes.push({x,z:z+6,y:height(x,z)+.5,id:gate,area:p.area,edges:[]})
 return {x,z,y:height(x,z),id:p.id,area:p.area,gate}
})
function setupCompany(){
 state.company??={lot:null,terminals:[],drivers:0,room:false,parked:[],serial:0}
 const c=state.company
 if(c.lot===7){c.lot=[0,1,2,3,4,5,6].find(i=>!c.terminals.includes(i))??0}
 c.terminals=c.terminals.filter(i=>i!==7)
 c.custom??=[]
 c.facilities??={workshop:false,fuel:false}
 catalog.splice(3,catalog.length-3,...c.custom)
 for(const l of state.lines.filter(l=>!l.mode))for(const v of l.fleet){
  if(v.serial)continue
  Object.assign(v,{serial:++c.serial,type:1,fuel:100,health:100,km:0})
  c.drivers++
 }
 if(c.drivers>2)c.room=true
}
function charge(amount){
 if(state.money<amount)return false
 state.money-=amount;state.expense+=amount;return true
}
function construct(i,terminal){
 const c=state.company
 if(i===7||!lots[i]||c.lot===i||c.terminals.includes(i)||(!terminal&&c.lot!==null))return false
 if(!charge(terminal?5000000:3000000))return false
 if(terminal)c.terminals.push(i)
 else c.lot=i
 return true
}
function purchase(type){
 const c=state.company
 if(c.lot===null||!charge(catalog[type].price))return
 c.parked.push({type,serial:++c.serial,fuel:100,health:100,km:0})
}
function employ(){
 const c=state.company
 if(c.lot!==null&&c.drivers<(c.room?20:2)&&charge(2000))c.drivers++
}
function activeBuses(){return state.lines.filter(l=>!l.mode).flatMap(l=>l.fleet)}
function readyBus(){
 const c=state.company
 if(c.lot===null||activeBuses().length>=c.drivers)return
 return c.parked.find(v=>v.fuel>=25&&v.health>=30)
}
function serviceBus(v,key){
 if(!state.company.parked.includes(v)||!['fuel','health'].includes(key))return
 if(!state.company.facilities[key==='fuel'?'fuel':'workshop'])return
 if(charge(Math.ceil((100-v[key])*(key==='fuel'?12:90))))v[key]=100
}
function dispatch(l){
 const v=readyBus()
 if(!v)return false
 const c=state.company
 c.parked.splice(c.parked.indexOf(v),1)
 const route=[lots[c.lot].gate,...path(lots[c.lot].id,l.ids[0],false)]
 Object.assign(v,{index:0,dir:1,t:0,wait:0,load:0,recall:false,trip:route.length>1?route:null,returning:false})
 l.fleet.push(v)
 return true
}
function travel(v,m,d){
 const cost=d*m.cost/100
 state.money-=cost;state.expense+=cost
 if(v.serial){
  v.km+=d/100
  v.fuel=Math.max(0,v.fuel-d/300)
  v.health=Math.max(0,v.health-d/1600)
  if(v.fuel<20||v.health<30)v.recall=true
 }
}
function reposition(l,v,dt,m){
 const a=nodes[v.trip[v.index]],b=nodes[v.trip[v.index+1]],length=dist(a,b)
 const step=Math.min(1-v.t,dt*m.speed/length)
 travel(v,m,length*step);v.t+=step
 if(v.t<1)return
 v.t=0;v.index++
 if(v.index===v.trip.length-1){
  v.index=0;v.trip=null
  if(v.returning)park(l,v)
 }
}
function park(l,v){
 l.fleet.splice(l.fleet.indexOf(v),1)
 v.returning=false;v.recall=false;v.trip=null;v.t=0
 state.company.parked.push(v)
}
function returnHome(l,v){
 const site=lots[state.company.lot]
 v.trip=[...path(l.route[v.index],site.id,false),site.gate]
 v.index=0;v.returning=true;v.t=0
 if(v.trip.length===1)park(l,v)
}
