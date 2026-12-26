const models=[
 {name:'Ônibus',price:600000,stop:10000,capacity:80,speed:45,cost:4},
 {name:'Trem',price:10000000,stop:1500000,capacity:420,speed:95,cost:24},...services.map(s=>({...s,stop:0}))
]
function campaign(){return {version:1,time:420,money:35000000,lines:[],revenue:0,expense:0,served:0}}
function plan(mode,ids){
 let route=[ids[0]],length=0
 for(let i=1;i<ids.length;i++)route.push(...path(ids[i-1],ids[i],mode).slice(1))
 for(let i=1;i<route.length;i++)length+=dist(nodes[route[i-1]],nodes[route[i]])
 return {mode,ids:[...ids],route,length,price:(mode?models[mode].price:0)+ids.length*models[mode].stop}
}
function buy(line){
 if(!line.mode)return dispatch(line)
 const m=models[line.mode]
 if(state.money<m.price)return
 state.money-=m.price
 line.fleet.push({index:0,dir:1,t:0,wait:line.fleet.length?line.interval:0,load:0})
}
function start(p,fare,interval){
 if((!p.mode&&!readyBus())||p.ids.length<2||p.price>state.money)return
 const line={...p,fare,interval,fleet:[],queues:p.ids.map(()=>0),served:0}
 state.money-=p.price-(p.mode?models[p.mode].price:0)
 buy(line)
 state.lines.push(line)
}
function demand(id){
 const h=state.time%1440/60
 return Math.round(population[nodes[id].area]/24*(h<5?.12:h<9||h>=16&&h<19?1:.45))
}
function tick(dt){
 const before=Math.floor(state.time/360)
 state.time+=dt
 const wages=state.company.drivers*dt*180/1440
 state.money-=wages;state.expense+=wages
 if(Math.floor(state.time/360)>before)growCity()
 if(Math.floor(state.time/60)>Math.floor((state.time-dt)/60)){
  for(const id of [rail[5],lots[7].id,...state.company.terminals.map(i=>lots[i].id)]){
   const targets=state.lines.filter(l=>!l.closing&&l.ids.includes(id))
   for(const l of targets)l.queues[l.ids.indexOf(id)]+=60/targets.length
  }
 }
 for(const l of state.lines){

  if(!l.closing)l.ids.forEach((id,i)=>l.queues[i]+=dt*demand(id)/60)
  for(const v of [...l.fleet]){
   const m=l.mode?models[l.mode]:catalog[v.type]
   if(v.trip){reposition(l,v,dt,m);continue}
   if(v.wait>0){v.wait-=dt;continue}
   const distance=dist(nodes[l.route[v.index]],nodes[l.route[v.index+v.dir]])
   if(!v.t){
    const k=l.ids.indexOf(l.route[v.index])
    if(k>=0){
     const out=k===0||k===l.ids.length-1?v.load:Math.floor(v.load*.4)
     v.load-=out;transfer(l,l.route[v.index],out)
     if(v.recall&&!v.load&&state.company.lot!==null){returnHome(l,v);continue}
     const n=v.recall?0:Math.min(Math.floor(l.queues[k]),m.capacity-v.load)
     v.load+=n;l.queues[k]-=n
     state.served+=n;l.served+=n;state.money+=n*l.fare;state.revenue+=n*l.fare
    }
   }
   const step=Math.min(1-v.t,dt*m.speed/distance)
   travel(v,m,step*distance)
   v.t+=step
   if(v.t>=1){
    v.t=0;v.index+=v.dir
    if(!v.index||v.index===l.route.length-1)v.dir*=-1
    if(l.ids.includes(l.route[v.index]))v.wait=v.index===0?l.interval:.4
   }
  }
 }
 state.lines=state.lines.filter(l=>!l.closing||l.fleet.length)
}
