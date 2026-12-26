function busModel(type=1){
 const spec=catalog[type],base=spec.base??type,L=[7.4,11.8,17.5][base],g=new T.Group()
 const painted=new T.MeshStandardMaterial({color:spec.color,metalness:.38,roughness:.28})
 const white=new T.MeshStandardMaterial({color:0xe9efed,metalness:.28,roughness:.36})
 const glass=new T.MeshStandardMaterial({color:0x143445,metalness:.65,roughness:.16,transparent:true,opacity:.83})
 const dark=new T.MeshStandardMaterial({color:0x17232d,roughness:.85})
 const silver=new T.MeshStandardMaterial({color:0xaebac0,metalness:.85,roughness:.24})
 function box(x,y,z,w,h,d,mat){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d,2,2,2),mat)
  m.position.set(x,y,z);m.castShadow=true;g.add(m);return m
 }
 // +Z é a frente do ônibus, compartilhada com lookAt do movimento.
 function shell(y,w,h,length,mat){
  const profile=new T.Shape(),r=.13,x=-w/2,z=-h/2
  profile.moveTo(x+r,z);profile.lineTo(x+w-r,z);profile.quadraticCurveTo(x+w,z,x+w,z+r)
  profile.lineTo(x+w,z+h-r);profile.quadraticCurveTo(x+w,z+h,x+w-r,z+h)
  profile.lineTo(x+r,z+h);profile.quadraticCurveTo(x,z+h,x,z+h-r)
  profile.lineTo(x,z+r);profile.quadraticCurveTo(x,z,x+r,z)
  const geo=new T.ExtrudeGeometry(profile,{depth:length-.24,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.08,bevelThickness:.12,curveSegments:5})
  const mesh=new T.Mesh(geo,mat);mesh.position.set(0,y,-length/2+.12);g.add(mesh)
 }
 shell(1.32,2.45,1.3,L,painted)
 shell(2.39,2.37,1.34,L-.15,white)
 shell(3.1,2.3,.22,L-.45,white)
 box(0,.68,0,2.2,.26,L-.5,dark)
 const windshield=box(0,2.32,L/2-.05,2.1,1.25,.09,glass)
 windshield.rotation.x=-.08
 for(const s of [-1,1]){
  const wiper=box(s*.47,1.98,L/2+.035,.025,.42,.025,dark)
  wiper.rotation.z=s*.55
 }
 box(0,2.25,-L/2+.04,2,.95,.08,glass)
 for(const side of [-1,1]){
  for(let z=-L/2+1.2;z<L/2-1.1;z+=1.15){
   box(side*1.245,2.35,z,.045,1.04,.98,glass)
   box(side*1.27,1.62,z,.025,.08,1.1,silver)
   box(side*.64,1.28,z,.44,.64,.57,new T.MeshStandardMaterial({color:0x325b72}))
  }
  for(const z of [-L*.29,L*.29,...(base===2?[-L*.06]:[])]){
   const wheel=new T.Mesh(new T.CylinderGeometry(.49,.49,.24,20),dark)
   wheel.rotation.z=Math.PI/2;wheel.position.set(side*1.23,.62,z);g.add(wheel)
   const rim=new T.Mesh(new T.CylinderGeometry(.28,.28,.25,16),silver)
   rim.rotation.z=Math.PI/2;rim.position.copy(wheel.position);rim.position.x+=side*.03;g.add(rim)
  }
  box(side*1.46,2.6,L/2-.4,.4,.09,.12,dark)
  box(side*1.64,2.43,L/2-.35,.15,.37,.25,glass)
  for(const z of [-L/2+.03,L/2-.03]){
   const lamp=new T.MeshStandardMaterial({color:z>0?0xfff4cc:0xdc3428,emissive:z>0?0xffe7ab:0x8e120a,emissiveIntensity:.45})
   box(side*.88,1.13,z,.35,.19,.09,lamp)
  }
 }
 for(const z of [L*.3,-L*.16]){
  box(-1.27,1.75,z,.045,1.93,.85,dark)
  box(-1.3,2.01,z,.035,1.14,.73,glass)
  box(-1.32,1.7,z,.025,1.9,.035,silver)
 }
 box(0,2.94,L/2+.01,1.8,.24,.05,dark)
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=48
 const ctx=canvas.getContext('2d');ctx.fillStyle='#101a1d';ctx.fillRect(0,0,256,48)
 ctx.fillStyle='#fbc568';ctx.font='bold 23px monospace';ctx.textAlign='center';ctx.fillText('MOVMUNDO',128,33)
 const label=new T.Mesh(new T.PlaneGeometry(1.7,.25),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas)}))
 label.position.set(0,2.94,L/2+.05);g.add(label)
 box(0,3.32,-.9,1.7,.32,2.5,white)
 box(0,.95,L/2+.06,2.15,.18,.13,silver)
 box(0,1.04,L/2+.14,.45,.13,.02,white)
 for(let i=0;i<3;i++)box(0,1.5,-L/2-.02,1.5,.04,.05,dark)
 if(base===2){
  for(let i=0;i<9;i++)box(0,1.98,-1.65+i*.16,2.55,2.2,.085,dark)
 }
 const driver=personModel(0x32619b)
 driver.scale.setScalar(.75);driver.position.set(.7,1.15,L/2-1.15);g.add(driver)
 g.userData.bus=true;return g
}
function personModel(color=0x387cab){
 const g=new T.Group(),skin=new T.MeshLambertMaterial({color:0xc29171}),cloth=new T.MeshLambertMaterial({color}),pants=new T.MeshLambertMaterial({color:0x253440})
 function part(geo,mat,x,y,z){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);g.add(o)}
 part(new T.SphereGeometry(.17,8,6),skin,0,1.58,0)
 part(new T.CylinderGeometry(.21,.16,.66,8),cloth,0,1.1,0)
 for(const s of [-1,1]){
  part(new T.CylinderGeometry(.07,.08,.72,6),pants,s*.1,.43,0)
  part(new T.CylinderGeometry(.055,.065,.63,6),cloth,s*.26,1.05,0)
 }
 return g
}
