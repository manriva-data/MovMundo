const T=THREE,scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,1,5000)
const renderer=new T.WebGLRenderer({antialias:true})
document.body.prepend(renderer.domElement)
scene.background=new T.Color(0xc9e4ea)
scene.fog=new T.FogExp2(0xd5e8e6,.00061)
const sun=new T.DirectionalLight(0xfff1d9,2.2)
sun.position.set(-360,680,300)
scene.add(new T.HemisphereLight(0xf2faff,0xd3c5bb,1.85),sun)
renderer.shadowMap.enabled=true
renderer.shadowMap.autoUpdate=false
renderer.shadowMap.needsUpdate=true
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-680,right:680,top:680,bottom:-680,far:1800})
sun.shadow.mapSize.set(2048,2048)
sun.shadow.bias=-.00025
const material=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
const coords=[],colors=[]
function quad(a,b,c,d,color){
 const col=new T.Color(color)
 for(const v of [a,b,c,a,c,d]){
  coords.push(v.x,v.y,v.z)
  colors.push(col.r,col.g,col.b)
 }
}
function ground(x,z,dy=0){return {x,z,y:height(x,z)+dy}}
for(let j=-2200;j<2200;j+=10){
 const point=(i,z)=>ground(i+river(z),z)
 for(let i=-2300;i<2300;){
  const step=i< -700||i>=700?80:10
  const a=point(i,j),b=point(i+step,j),c=point(i+step,j+10),d=point(i,j+10)
  const shade=.97+.04*Math.sin(i/42)*Math.cos(j/30)
  quad(a,b,c,d,new T.Color(Math.abs(i+5)<21?0x44a8b4:Math.abs(i+5)<31?0xd3cc99:a.y>100?0x769575:0x9dbd76).multiplyScalar(shade))
  i+=step
 }
}
const batches=[[],[],[],[]],dummy=new T.Object3D()
function shape(x,y,z,w,h,d,angle,color,kind=0){
 dummy.position.set(x,y+h/2,z)
 dummy.scale.set(w,h,d)
 dummy.rotation.set(0,-angle,0)
 dummy.updateMatrix()
 batches[kind].push([dummy.matrix.clone(),color])
}
function strip(a,b,width,color,dy=0,offset=0){
 const l=dist(a,b),u=(b.z-a.z)/l,v=(a.x-b.x)/l
 const edge=(p,t)=>({x:p.x+u*t,z:p.z+v*t,y:p.y+dy})
 quad(edge(a,offset-width/2),edge(a,offset+width/2),edge(b,offset+width/2),edge(b,offset-width/2),color)
}
function road(a,b,w){
 strip(a,b,w+2,0xc7c8b9,.39)
 strip(a,b,w,w>8?0x58636a:0x757e80,.47)
 if(w>=6){
  strip(a,b,.24,0xffe6a1,.53)
  if(w>8)for(let i=0;i<10;i+=2){
   const part=t=>({...mix(a,b,t),y:a.y+(b.y-a.y)*t})
   for(const s of [-2.6,2.6])strip(part(i/10),part((i+1)/10),.16,0xfaf6e9,.56,s)
  }
 }
}
for(const {a,b,w} of roads){
 road(a,b,w)
 if(w>=10&&Math.sign(a.x-river(a.z))!==Math.sign(b.x-river(b.z))){
  for(const t of [.28,.72]){
   const p=mix(a,b,t)
   shape(p.x,0,p.z,2,4,10,0,0xc9ccc6)
  }
 }
}
for(const side of [-1,1])for(const j of [5,11]){
 let a=grid[[side,10,j]]
 for(let i=0;i<85;i++){
  const b=ground(a.x+side*15,a.z+Math.sin(i/6+j)*5)
  road(a,b,10);a=b
 }
}
for(let i=1;i<rail.length;i++){
 const a=nodes[rail[i-1]],b=nodes[rail[i]]
 strip(a,b,5,0x9b998d,6)
 for(const s of [-1,1])strip(a,b,.42,0x404854,6.1,s)
 shape(a.x,a.y,a.z,3,6,3,0,0x959997)
}
function tree(x,z){
 const y=height(x,z),r=1.4+rand()*2.1
 shape(x,y,z,.6,3,.6,0,0x70593d)
 shape(x,y+1,z,r,r*1.6,r,0,[0x397e56,0x588e48,0x78a447,0x286b50][Math.floor(rand()*4)],rand()<.4?1:2)
}
for(let i=0;i<11500;i++){
 const x=rand()*2400-1200,z=rand()*2000-1000
 if((Math.abs(x-river(z))>620||Math.abs(z)>460)&&Math.abs(x-river(z))>33)tree(x,z)
}
const places=[]
for(const [a,b,c,d] of blocks){
 const area=c.area,park=rand()<(area===7?.37:.075)
 const n=area===6?2:area===3?4:3
 const at=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v)
 if(!park){
  const corners=[[.15,.15],[.85,.15],[.85,.85],[.15,.85]].map(t=>{const p=at(...t);return ground(p.x,p.z,.24)})
  quad(...corners,0xcecbaf)
 }
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const u=.09+.82*(i+.5)/n,v=.09+.82*(j+.5)/n,p=at(u,v),q=at(u+.1,v)
  const angle=Math.atan2(q.z-p.z,q.x-p.x),{x,z}=p,y=height(x,z)
  if(park||rand()<.16||i===1&&j===1&&n===3){
   for(let k=0;k<5;k++)tree(x+rand()*6-3,z+rand()*6-3)
   continue
  }
  const w=Math.min(dist(a,b),dist(c,d))/n*.52,D=Math.min(dist(a,d),dist(b,c))/n*.5
  const h=area===1?12+rand()**2*54:area===4?7+rand()*19:area===6?7:3+Math.floor(rand()*(area===3?2:4))*2
  const shop=h<9&&rand()<.21
  const type=area===6?'Galpão industrial':shop?(rand()<.4?'Padaria':'Comércio'):h>24?'Torre comercial':h>9?'Condomínio':'Casa'
  places.push({x,z,y:y+h,type,area})
  const color=[0xe8dfc8,0xe3c7a3,0xf5efe4,0xc3d5db,0xf3d5b7][Math.floor(rand()*5)]
  shape(x,y-2,z,w,h+2,D,angle,h>24?0x87acbc:color)
  if(h<9&&!shop&&area!==6){
   shape(x,y+h,z,w*.78,3,D*.78,angle+Math.PI/4,rand()<.65?0xbd6244:0x657884,3)
  }else{
   shape(x,y+h,z,w*1.05,.6,D*1.05,angle,area===6?0x7898ab:0xe5e6df)
   shape(x,y+h+.6,z,w*.42,1.3,D*.5,angle,0xa5b1b6)
  }
  for(let k=2;k<h;k+=3.5)shape(x,y+k,z,w+.1,shop?1.25:1.05,D+.1,angle,shop?(type==='Padaria'?0xffad36:0xd7463a):0x486379)
  if(area===6&&rand()<.3)shape(x+2,y+7,z,2,12,2,0,0xab6045)
 }
}
const surface=new T.BufferGeometry()
surface.setAttribute('position',new T.Float32BufferAttribute(coords,3))
surface.setAttribute('color',new T.Float32BufferAttribute(colors,3))
surface.computeVertexNormals()
const land=new T.Mesh(surface,material)
land.receiveShadow=true
scene.add(land)
coords.length=colors.length=0
const cube=new T.BoxGeometry()
;[cube,new T.ConeGeometry(1,1,7),new T.DodecahedronGeometry(1),new T.ConeGeometry(1,1,4)].forEach((geometry,i)=>{
 const batch=batches[i],mesh=new T.InstancedMesh(geometry,new T.MeshLambertMaterial(),batch.length)
 batch.forEach(([matrix,color],j)=>{mesh.setMatrixAt(j,matrix);mesh.setColorAt(j,new T.Color(color))})
 mesh.castShadow=mesh.receiveShadow=true
 scene.add(mesh)
 batch.length=0
})
