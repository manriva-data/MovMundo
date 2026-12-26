let vehicleMeshes=[],busSelection,waitingViews=[]
function deleteLine(j){
 const l=state.lines[j]
 if(!l)return
 panel('Excluir linha '+(j+1),'<p>Encerrar novas partidas e recolher os veículos após o desembarque? As filas serão transferidas para outras linhas na mesma parada, quando disponíveis.</p><button onclick="details('+j+')">Cancelar</button><button onclick="removeLine('+j+');save();choose(3)">Excluir linha</button>')
}
function removeLine(j){
 const l=state.lines[j]
 if(!l||l.closing)return
 l.closing=true
 l.queues.forEach((q,k)=>{
  const other=state.lines.find(o=>o!==l&&!o.closing&&o.ids.includes(l.ids[k]))
  if(other)other.queues[other.ids.indexOf(l.ids[k])]+=q
  else state.unserved=(state.unserved||0)+Math.floor(q)
 })
 l.queues=l.ids.map(()=>0)
 if(!l.mode&&state.company.lot!==null)l.fleet.forEach(v=>v.recall=true)
 else {state.company.retired??=[];state.company.retired.push(...l.fleet.map(v=>({...v,mode:l.mode})));l.fleet=[]}
 state.lines=state.lines.filter(o=>o!==l||o.fleet.length)
}
function vehicleInfo(v,l){
 busSelection={v,l}
 panel('Ônibus '+v.serial,'<div id="vehicleStats"></div><button onclick="vRecall('+v.serial+');choose(-1)">Recolher à garagem</button>')
 updateVehicleInfo()
}
function updateVehicleInfo(){
 if(!busSelection||!$('vehicleStats'))return
 const {v,l}=busSelection
 const next=v.trip?v.trip[Math.min(v.index+1,v.trip.length-1)]:l.route[v.index+v.dir]
 $('vehicleStats').innerHTML='<p>'+catalog[v.type].name+'<br>Linha '+(state.lines.indexOf(l)+1)+' · '+v.load+' / '+catalog[v.type].capacity+' passageiros<br>Próximo trecho · '+districts[nodes[next].area]+'<br>'+Math.floor(v.fuel)+'% combustível · '+Math.floor(v.health)+'% condição<br>'+v.km.toFixed(1)+' km</p>'
}
function cityHit(e){
 const ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera)
 const hits=ray.intersectObjects([...vehicleMeshes,lotGroup],true)
 if(!hits.length)return false
 let o=hits[0].object
 while(o&&!o.userData.action)o=o.parent
 if(o){o.userData.action();return true}
 return false
}
function stopsVisual(){
 const all=new Map()
 for(const l of state.lines.filter(l=>!l.closing&&!l.mode))l.ids.forEach((id,k)=>{
  if(!all.has(id))all.set(id,[])
  all.get(id).push([l,k])
 })
 for(const [id,links]of all){
  const p=nodes[id],road=roads.find(r=>r.a.id===id||r.b.id===id)
  const other=road.a.id===id?road.b:road.a
  const angle=Math.atan2(other.z-p.z,other.x-p.x),offset=road.w/2+1.4
  const pos={x:p.x+Math.cos(angle)*7-Math.sin(angle)*offset,z:p.z+Math.sin(angle)*7+Math.cos(angle)*offset}
  const group=new T.Group();group.position.set(pos.x,height(pos.x,pos.z)+.5,pos.z);group.rotation.y=-angle
  const roof=new T.Mesh(cube,new T.MeshLambertMaterial({color:0x288d98}))
  roof.scale.set(4,.15,1.6);roof.position.y=2.6;group.add(roof)
  for(const x of [-1.7,1.7]){
   const pole=new T.Mesh(cube,new T.MeshLambertMaterial({color:0xa8bbc4}))
   pole.scale.set(.09,2.6,.09);pole.position.set(x,1.3,.65);group.add(pole)
  }
  const queue=[]
  for(let i=0;i<24;i++){
   const person=personModel([0xbd553d,0x2b749b,0xcab059][i%3])
   person.position.set((i%6)*.75-2,0,1.6+Math.floor(i/6)*.7);group.add(person);queue.push(person)
  }
  overlay.add(group)
  moving.push(()=>{
   const n=links.reduce((sum,[l,k])=>sum+l.queues[k],0)
   queue.forEach((p,i)=>p.visible=i<Math.min(24,Math.floor(n)))
   group.visible=radius<700
  })
 }
}
function centralVisual(){
 const p=lots[7],g=new T.Group()
 g.position.set(p.x,p.y,p.z);g.userData.action=()=>locateCentral()
 function box(x,y,z,w,h,d,color){
  const m=new T.Mesh(cube,new T.MeshLambertMaterial({color}))
  m.scale.set(w,h,d);m.position.set(x,y+h/2,z);g.add(m)
 }
 box(0,-1,0,28,2,29,0x69747b)
 box(0,0,-9,26,6,8,0xe5e3d8)
 box(0,2,-4.9,24,2,.15,0x215269)
 box(0,6,-9,28,.5,10,0x236d82)
 for(const x of [-9,-3,3,9]){
  box(x,0,4,.25,4,.25,0xb4bfc2)
  box(x,4,4,5,.3,16,0xdbe5e2)
  const bus=busModel(1);bus.position.set(x,0,4);g.add(bus)
 }
 const can=document.createElement('canvas');can.width=512;can.height=64
 const ctx=can.getContext('2d');ctx.fillStyle='#193b4c';ctx.fillRect(0,0,512,64);ctx.fillStyle='white';ctx.font='bold 34px system-ui';ctx.textAlign='center';ctx.fillText('RODOVIÁRIA CENTRAL',256,46)
 const tex=new T.CanvasTexture(can),sign=new T.Mesh(new T.PlaneGeometry(22,2.7),new T.MeshBasicMaterial({map:tex}))
 sign.position.set(0,5,-4.7);g.add(sign);lotGroup.add(g)
}
function locateCentral(){
 if(inGarage)closeOffice()
 focusNode(lots[7].id);radius=125
 panel('Rodoviária Central','<p>Equipamento público existente. Recebe ônibus regionais e 60 passageiros por hora quando conectado à sua rede.</p><button onclick="terminalLine(7)">Criar linha até a rodoviária</button>')
}
