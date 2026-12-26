const districts=['Norte','Centro','Oeste','Nova Esperança','Leste','Sul','Vila Industrial','Parque das Águas']
const population=[18000,12000,10000,8000,14000,15000,5000,3000]
let seed=493
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const river=z=>44*Math.sin(z/125)+z*.18
const height=(x,z)=> {
 const d=Math.abs(x-river(z))
 return Math.min(1,Math.max(0,(d-22)/12))*(3+(.5+.5*Math.sin(x/95)*Math.cos(z/125))*(Math.min(16,d*.06)+Math.max(0,Math.hypot(x,z)-540)*.24))
}
const nodes=[], roads=[], blocks=[], grid={}, rail=[]
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t})
function connect(a,b,w){
 const length=dist(a,b)
 roads.push({a,b,w})
 for(const [u,v] of [[a,b],[b,a]])u.edges.push({id:v.id,length})
}
for(const side of [-1,1]){
 for(let j=0;j<=16;j++){
  const end=10-Math.floor(Math.pow((j-8)/4.5,2))-(j===3||j===14?1:0)
  for(let i=0;i<=end;i++){
   const z=(j-8)*51+Math.sin(i*.62+side)*i*2.4+rand()*6
   const x=river(z)+side*(42+i*(side===1?53:49)+i*6*Math.sin(j*.49+side)+rand()*6)
   const area=side<0?(j<5?0:j>11?3:i>5?2:1):(j<5?7:j>11?5:i>5?6:4)
   const p={x,z,y:height(x,z),area,id:nodes.length,edges:[]}
   nodes.push(p)
   const at=(i,j)=>grid[[side,i,j]]
   grid[[side,i,j]]=p
   const a=at(i-1,j),b=at(i,j-1),c=at(i-1,j-1)
   if(a)connect(a,p,[5,11].includes(j)?11:j%4===0?7:area===3?3:4.5)
   if(b)connect(b,p,i===4?10:i%3===0?6:4)
   if(a&&b&&c)blocks.push([c,b,p,a])
   if(i===0&&side===1&&[5,11].includes(j))connect(grid[[-1,0,j]],p,11)
   if(i===4&&side===-1)rail.push(p.id)
  }
 }
}
function path(a,b,train){
 if(train){
  const i=rail.indexOf(a),j=rail.indexOf(b)
  return i<j?rail.slice(i,j+1):rail.slice(j,i+1).reverse()
 }
 const costs=nodes.map(()=>Infinity),prev=[],open=new Set([a])
 costs[a]=0
 while(open.size){
  let u=[...open].reduce((l,r)=>costs[l]<costs[r]?l:r)
  if(u===b)break
  open.delete(u)
  for(const e of nodes[u].edges){
   const d=costs[u]+e.length
   if(d<costs[e.id]){costs[e.id]=d;prev[e.id]=u;open.add(e.id)}
  }
 }
 if(!isFinite(costs[b]))throw Error('Via desconectada')
 const route=[b]
 while(b!==a)route.unshift(b=prev[b])
 return route
}
