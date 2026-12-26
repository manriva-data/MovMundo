function distanceSegment(p,a,b){
 const dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz)))
 return Math.hypot(p.x-a.x-dx*t,p.z-a.z-dz*t)
}
const footprints=[]
function fitsBuilding(x,z,w,d,angle,extra=1){
 const ca=Math.cos(angle),sa=Math.sin(angle)
 const corners=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([a,b])=>({x:x+ca*a-sa*b,z:z+sa*a+ca*b}))
 // Amostrar também o interior evita cruzar uma avenida que passe entre os vértices.
 const radius=Math.hypot(w,d)/2+extra+9
 for(const r of roads){
  if(distanceSegment({x,z},r.a,r.b)>radius)continue
  // Interseção conservadora entre segmento da via e retângulo expandido.
  const local=p=>({x:ca*(p.x-x)+sa*(p.z-z),z:-sa*(p.x-x)+ca*(p.z-z)})
  const a=local(r.a),b=local(r.b),pad=r.w/2+2+extra
  let lo=0,hi=1
  for(const [axis,half] of [['x',w/2+pad],['z',d/2+pad]]){
   const delta=b[axis]-a[axis]
   if(Math.abs(delta)<1e-9){if(Math.abs(a[axis])>half){lo=2;break}}
   else{
    const first=(-half-a[axis])/delta,last=(half-a[axis])/delta
    lo=Math.max(lo,Math.min(first,last));hi=Math.min(hi,Math.max(first,last))
   }
  }
  if(lo<=hi)return false
  for(let u=0;u<=4;u++)for(let v=0;v<=4;v++){
   const a=(u/4-.5)*w,b=(v/4-.5)*d,p={x:x+ca*a-sa*b,z:z+sa*a+ca*b}
   if(distanceSegment(p,r.a,r.b)<r.w/2+2+extra)return false
  }
 }
 return corners.every(p=>Math.abs(p.x-river(p.z))>27)
}
