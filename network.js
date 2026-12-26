// Os IDs originais permanecem estáveis para partidas da primeira versão.
const crossing=j=>[...Array.from({length:11},(_,i)=>grid[[-1,10-i,j]]),
 ...Array.from({length:11},(_,i)=>grid[[1,i,j]])].map(p=>p.id)
const metro=crossing(5),tram=crossing(11)
const stops=[
 {id:rail[5],name:'Aurora Central',uses:'Trem regional · Trem urbano · Metrô · Ônibus'},
 {id:metro[16],name:'Rodoviária Central',uses:'Ônibus intermunicipal · Metrô · Ônibus'},
 {id:rail[11],name:'Estação Esperança',uses:'Trem urbano · Bonde elétrico'},
 {id:tram[16],name:'Garagem Sul',uses:'Estacionamento de carros · Bonde elétrico'},
 {id:metro[10],name:'Cais do Centro',uses:'Balsa · Metrô'},
 {id:tram[11],name:'Cais das Águas',uses:'Balsa · Bonde elétrico'}
]
const water=[]
for(let j=5;j<=11;j++){
 const z=grid[[-1,0,j]].z+20-(j-5)*7
 water.push(nodes.length)
 nodes.push({id:nodes.length,x:river(z),z,y:0,area:j<8?1:4,edges:[],water:true})
}
const services=[
 {name:'Metrô',route:metro,ids:[metro[0],rail[5],metro[10],metro[16],metro[21]],up:13,price:8500000,capacity:580,speed:105,cost:22,color:0x296bda},
 {name:'Bonde elétrico',route:tram,ids:[tram[0],rail[11],tram[11],tram[16],tram[21]],up:1,price:1800000,capacity:135,speed:42,cost:7,color:0xc24e35},
 {name:'Balsa',route:water,ids:[water[0],water.at(-1)],up:.5,price:3000000,capacity:180,speed:32,cost:12,color:0x008e9c}
]
const hub=id=>id===water[0]?metro[10]:id===water.at(-1)?tram[11]:id
const suburbs=[]
for(const side of [-1,1]){
 const area=districts.length
 districts.push(side<0?'Jardim da Serra':'Vila das Flores')
 population.push(0)
 let previous=[2,3,4,5,6].map(i=>grid[[side,i,16]])
 for(let row=1;row<=4;row++){
  const next=previous.map((p,i)=>{
   const x=p.x+side*(row*4-10+i*2),z=p.z+48+Math.sin(i+row)*6
   const n={id:nodes.length,x,z,y:height(x,z),area,edges:[],stage:row}
   nodes.push(n)
   return n
  })
  suburbs.push({area,row,previous,next})
  previous=next
 }
}
const built=[0,0]
function expand(){
 state.growth??=[0,0]
 for(let i=0;i<2;i++){
  const area=8+i
  population[area]=Math.min(3200,Math.floor(state.growth[i]*800))
  while(built[i]<Math.floor(state.growth[i])){
   const block=suburbs[i*4+built[i]++]
   const {previous,next}=block
   next.forEach((p,k)=>{
    connect(previous[k],p,k===2?9:4)
    if(k)connect(next[k-1],p,5)
   })
   if(typeof renderBlock==='function')renderBlock(block)
  }
 }
}
function growCity(){
 state.growth??=[0,0]
 for(let i=0;i<2;i++){
  const gate=suburbs[i*4].previous[2]
  const served=state.lines.some(l=>l.ids.some(id=>dist(nodes[id],gate)<125||nodes[id].area===8+i))
  state.growth[i]=Math.min(4,state.growth[i]+(served?.5:.25))
 }
 expand()
}
function transfer(line,id,count){
 if(!count)return
 const other=state.lines.find(l=>!l.closing&&l!==line&&l.mode!==line.mode&&l.ids.some(n=>hub(n)===hub(id)))
 if(!other)return
 const amount=Math.floor(count*.25)
 other.queues[other.ids.findIndex(n=>hub(n)===hub(id))]+=amount
 state.transfers=(state.transfers||0)+amount
}
