const regional=[]
function streetLife(){
 const lanes=roads.filter(r=>r.w<10)
 const units=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),lanes.length*8)
 units.frustumCulled=false
 overlay.add(units)
 const palette=[0xe84635,0x216bbb,0xf4b12b,0x164758,0xfbf5ee,0x714c7e]
 let n=0
 function part(x,y,z,w,h,d,color,angle){
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,-angle,0)
  dummy.updateMatrix();units.setMatrixAt(n,dummy.matrix)
  units.setColorAt(n++,new T.Color(color))
 }
 moving.push(()=>{
  n=0
  lanes.forEach(({a,b,w},i)=>{
   if(Math.abs(a.x-cx)>radius*.95+90||Math.abs(a.z-cz)>radius*.95+90)return
   const angle=Math.atan2(b.z-a.z,b.x-a.x)
   for(let j=0;j<3;j++){
    const pedestrian=j!==0
    if(pedestrian&&radius>680)continue
    const t=(state.time*(pedestrian?6:26)/dist(a,b)+i*.732+j*.47)%2
    const f=1-Math.abs(t-1),offset=(pedestrian?w/2+.52:w*.23)*(t<1?1:-1)
    const x=a.x+(b.x-a.x)*f-Math.sin(angle)*offset
    const z=a.z+(b.z-a.z)*f+Math.cos(angle)*offset
    const y=a.y+(b.y-a.y)*f+.51
    if(pedestrian){
     const step=.08*Math.sin(t*140)
     part(x,y+.39,z,.48,.8,.42,0x253446,angle)
     part(x,y+1.14+step,z,.6,.83,.65,palette[(i+j)%6],angle)
     part(x,y+1.78+step,z,.47,.5,.47,i%2?0xc48a62:0x79563e,angle)
    }else{
     part(x,y+.52,z,3.6,1,1.47,palette[i%6],angle)
     part(x,y+1.15,z,2.1,.62,1.36,0x233948,angle)
    }
   }
  })
  units.count=n;units.instanceMatrix.needsUpdate=true
  if(units.instanceColor)units.instanceColor.needsUpdate=true
 })
}
function buildRegion(){
 for(const s of services.slice(0,2)){
  for(let i=1;i<s.route.length;i++){
   const a=nodes[s.route[i-1]],b=nodes[s.route[i]]
   if(s===services[0]){
    strip(a,b,5,0x879299,12)
    shape(a.x+2,a.y,a.z,1.4,12,2,0,0x98a4aa)
   }else{
    shape(a.x,a.y,a.z+5,.23,6,.23,0,0x364348)
    strip(a,b,.14,0x493e37,6)
   }
   for(const side of [-1,1])strip(a,b,.32,0x313f48,s.up-.25,side)
  }
 }
 for(const [i,h] of stops.entries()){
  const p=nodes[h.id],y=p.y
  const level=[13,13,6,1,13,1][i]
  shape(p.x,y+level-.5,p.z,17,.55,9,0,0xb6bec0)
  for(const side of [-1,1]){
   shape(p.x+side*7,y+level,p.z+4,.6,5,.6,0,0xf7f5ef)
   shape(p.x+side*7,y+level,p.z-4,.6,5,.6,0,0xf7f5ef)
  }
  shape(p.x,y+level+5,p.z,18,.8,10,0,[0x2376ad,0xda8425,0xd55239,0x40586b,0x0a948f,0x0a948f][i])
  if(i===3){
   for(let k=0;k<3;k++){
    shape(p.x,y+6+k*3,p.z,17,.5,10,0,0xb7c2c3)
    for(let j=-2;j<=2;j++)shape(p.x+j*3,y+6.5+k*3,p.z,2,1.3,4,0,[0xb74e31,0xf8f2e3,0x344454][k])
   }
   for(const x of [-7,7])shape(p.x+x,y+6,p.z+4,1,7,1,0,0xb7c2c3)
  }
  if(i>=4){
   const dock=nodes[i===4?water[0]:water.at(-1)]
   strip(p,{...dock,y:1},4,0x986949,1)
   shape(dock.x,.8,dock.z,9,.8,5,0,0xb49771)
  }
 }
 const line=rail.slice(0,6).map(id=>nodes[id])
 for(let i=0;i<16;i++){
  const a=line[0],b=ground(a.x-16,a.z-36)
  strip(a,b,5,0x888f91,6)
  for(const sign of [-1,1])strip(a,b,.4,0x303b42,6.2,sign)
  shape(b.x,b.y,b.z,2,6,3,0,0xb7babe)
  line.unshift(b)
 }
 regional.push({line,train:true},{line:[...path(metro.at(-1),lots[7].id,false),lots[7].gate].map(id=>nodes[id])})
}
function renderBlock({previous,next,area}){
 function box(x,y,z,w,h,d,angle,color,mat){
  const mesh=new T.Mesh(cube,mat||new T.MeshLambertMaterial({color}))
  mesh.scale.set(w,h,d);mesh.rotation.y=-angle;mesh.position.set(x,y+h/2,z)
  mesh.castShadow=mesh.receiveShadow=true
  scene.add(mesh)
 }
 function street(a,b,w){
  const mesh=new T.Mesh(cube,new T.MeshLambertMaterial({color:0x62696c}))
  mesh.position.set((a.x+b.x)/2,(a.y+b.y)/2+.45,(a.z+b.z)/2)
  mesh.scale.set(w,.25,dist(a,b)+w/2)
  mesh.lookAt(b.x,b.y+.45,b.z);scene.add(mesh)
 }
 next.forEach((a,i)=>{
  street(previous[i],a,i===2?9:4)
  if(!i)return
  const b=next[i-1],angle=Math.atan2(a.z-b.z,a.x-b.x)
  street(a,b,5)
  for(const u of [.22,.5,.78])for(const v of [.25,.75]){
   const {x,z}=mix(mix(previous[i-1],previous[i],u),mix(b,a,u),v)
   if(!fitsBuilding(x,z,11,13,angle,1.5))continue
   footprints.push({x,z,w:11,d:13,angle})
   const y=height(x,z),h=area===8?5:9
   box(x,y-2,z,8,h+2,10,angle,0xf2ddba)
   box(x,y+h,z,9,.9,11,angle,area===8?0xaa583c:0x75838a)
   for(let j=2;j<h;j+=3)box(x,y+j,z,8.1,1,10.1,angle,0x446477)
   places.push({x,z,y:y+h,area,type:area===8?'Casa':'Condomínio'})
  }
 })
 renderer.shadowMap.needsUpdate=true
}
function regionalTraffic(){
 // Tráfego de cenário, com trajetos definidos pelas duas avenidas.
 const cars=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),144)
 cars.frustumCulled=false
 for(let i=0;i<72;i++){
  cars.setColorAt(i*2,new T.Color([0xe2e4e7,0x477296,0xbb4333,0x333942,0xd1b377][i%5]))
  cars.setColorAt(i*2+1,new T.Color(0x263647))
 }
 overlay.add(cars)
 moving.push(()=>{
  for(let i=0;i<72;i++){
   const route=i%2?metro:tram
   const f=(i*3.713+state.time*.62)%42
   const t=f<21?f:42-f,k=Math.min(20,Math.floor(t))
   const a=nodes[route[k]],b=nodes[route[k+1]],p=mix(a,b,t-k)
   const angle=Math.atan2(b.z-a.z,b.x-a.x),lane=f<21?3.7:-3.7
   dummy.position.set(p.x-Math.sin(angle)*lane,a.y+(b.y-a.y)*(t-k)+1,p.z+Math.cos(angle)*lane)
   dummy.rotation.set(0,-angle,0)
   dummy.scale.set(3.7,1,1.65);dummy.updateMatrix();cars.setMatrixAt(i*2,dummy.matrix)
   dummy.position.y+=.64;dummy.scale.set(2.2,.65,1.46);dummy.updateMatrix();cars.setMatrixAt(i*2+1,dummy.matrix)
  }
  cars.instanceMatrix.needsUpdate=true
 })
 for(const {line,train} of regional){
  const vehicle=train?new T.Group():busModel(1)
  for(const [width,h,length,y,color] of (train?[[3,3,train?22:10,1.5,train?0xe74837:0xffbd3b],[3.1,1.2,train?21:9,2,0x203543],[3,.4,train?22:10,3,0xeaecec]]:[])){
   const mesh=new T.Mesh(cube,new T.MeshLambertMaterial({color}))
   mesh.scale.set(width,h,length);mesh.position.y=y;vehicle.add(mesh)
  }
  moving.push(()=>{
   const f=Math.abs(state.time%60-30)/30
   const t=Math.min(line.length-1.0001,f*(line.length-1)),i=Math.floor(t)
   const a=line[i],b=line[i+1],p=mix(a,b,t-i)
   const up=train?6.3:.7
   vehicle.position.set(p.x,a.y+(b.y-a.y)*(t-i)+up,p.z)
   vehicle.lookAt(b.x,b.y+up,b.z)
  })
  overlay.add(vehicle)
 }
}
