let inGarage=false,garageScene,showroom=1,garageTarget={x:0,z:0},garageAction='Pátio',worldView,garagePick=[]
function garageText(text,x,y,z){
 const c=document.createElement('canvas');c.width=512;c.height=96
 const ctx=c.getContext('2d');ctx.fillStyle='#183d4b';ctx.fillRect(0,0,512,96)
 ctx.fillStyle='#eff9fa';ctx.font='bold 32px system-ui';ctx.textAlign='center';ctx.fillText(text,256,61)
 const tex=new T.CanvasTexture(c),m=new T.Mesh(new T.PlaneGeometry(10,1.9),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}))
 m.position.set(x,y,z);garageScene.add(m);return m
}
function garageBox(x,y,z,w,h,d,color){
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.68}))
 m.position.set(x,y+h/2,z);m.receiveShadow=true;garageScene.add(m);return m
}
function garageZone(name,x,z,action){
 garageBox(x,.01,z,19,.08,19,0x54676e)
 const m=garageText(name,x,1,z-8)
 m.userData.action=action;garagePick.push(m)
 const floor=new T.Mesh(new T.BoxGeometry(18,.2,18),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0}))
 floor.position.set(x,.2,z);floor.userData.action=action;garagePick.push(floor);garageScene.add(floor)
}
function office(tab=0){
 if(state.company.lot===null)return choose(6)
 if(!inGarage){
  worldView={cx,cz,radius,yaw,tilt};inGarage=true
  cx=0;cz=0;radius=85;yaw=.5;tilt=.85
 }
 $('tags').style.display=$('sites').style.display='none'
 $('tools').style.display='none'
 rebuildGarage()
 garagePage(tab)
}
function rebuildGarage(){
 if(garageScene)garageScene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}})
 displayBus=null
 garageScene=new T.Scene();garageScene.background=new T.Color(0xb8cdd1);garagePick=[]
 garageScene.add(new T.HemisphereLight(0xe5f6ff,0x6c665e,2.3))
 const light=new T.DirectionalLight(0xffe6bf,3);light.position.set(-30,70,40);garageScene.add(light)
 garageBox(0,-.5,0,95,.5,78,0x9a9e99)
 garageBox(0,0,-34,94,7,.4,0xd9e2df)
 garageBox(-47,0,0,.5,7,68,0xd9e2df)
 for(let i=-4;i<=4;i++){
  garageBox(i*10,0,-32,.3,7,.3,0x415c67)
  garageBox(i*10,6.4,-18,.22,.3,28,0x415c67)
  garageBox(i*10,6.2,-19,3,.1,.6,0xf3f0df)
 }
 for(let i=-3;i<=3;i++)garageBox(0,.01,i*10,94,.015,.04,0x7f898a)
 for(let i=-4;i<=4;i++)garageBox(i*10,.015,12,.13,.04,25,0xf2dc9b)
 garageZone('SHOWROOM',-30,-19,()=>garagePage(1))
 garageZone('OFICINA',-9,-19,()=>garagePage(4))
 garageZone('MOTORISTAS',12,-19,()=>garagePage(2))
 garageZone('ABASTECIMENTO',33,-19,()=>garagePage(5))
 garageZone('PÁTIO',0,13,()=>garagePage(0))
 for(let i=0;i<state.company.drivers;i++){
  const p=personModel(0x2b6982);p.position.set(8+(i%5)*1.1,0,-17+Math.floor(i/5)*1.5);garageScene.add(p)
 }
 if(state.company.facilities.fuel)for(const x of [29,34,39]){
  garageBox(x,0,-20,1.4,2.3,1.1,0xe4ece9)
  garageBox(x,1.2,-19.4,1, .5,.1,0x153342)
  const hose=new T.Mesh(new T.TorusGeometry(.5,.055,6,16,Math.PI*1.65),new T.MeshStandardMaterial({color:0x1d2529}))
  hose.position.set(x+.7,1.3,-19.9);garageScene.add(hose)
 }
 if(state.company.facilities.workshop)for(const x of [-14,-5]){
  garageBox(x,0,-17,.5,4,.6,0xd49c2b)
  garageBox(x,3.4,-17,6,.2,.5,0x24444f)
 }
 state.company.parked.forEach((v,i)=>{
  const m=busModel(v.type);m.position.set(-20+i%6*8,.05,12+Math.floor(i/6)*16)
  m.userData.action=()=>garageBus(v.serial);garagePick.push(m);garageScene.add(m)
 })
 if(state.company.room){
  garageBox(12,.05,-26,16,1,4,0x7a6554)
  for(let i=0;i<5;i++)garageBox(7+i*2.5,0,-23,1,.7,1,0x345c70)
 }
}
let displayBus
function showroomBus(){
 if(displayBus){garageScene.remove(displayBus);displayBus.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()})}
 displayBus=busModel(showroom);displayBus.position.set(-30,.4,-19);garageScene.add(displayBus)
}
function garagePage(tab){
 officeTab=tab
 const c=state.company
 let body=''
 if(tab===1){
  showroomBus();cx=-30;cz=-19;radius=25;tilt=.45
  const m=catalog[showroom]
  body='<h3>'+m.name+'</h3><p>'+m.capacity+' lugares · '+cash(m.price)+'<br>$ '+m.cost+'/km</p><button onclick="showroom=(showroom+catalog.length-1)%catalog.length;garagePage(1)">‹ Modelo</button><button onclick="showroom=(showroom+1)%catalog.length;garagePage(1)">Modelo ›</button><button class="go" '+(state.money<m.price?'disabled':'')+' onclick="purchase(showroom);save();rebuildGarage();garagePage(1)">Comprar ônibus</button><button onclick="garagePage(3)">Personalizar</button>'
 }else if(tab===2){
  cx=12;cz=-19;radius=30
  body='<h3>Motoristas</h3><p>'+c.drivers+' contratados · '+(c.drivers-activeBuses().length)+' livres<br>Salário diário $ 180 por pessoa</p><button '+(c.drivers>=(c.room?20:2)||state.money<2000?'disabled':'')+' onclick="employ();refreshOffice(2)">Contratar · $ 2.000</button>'
  if(!c.room)body+='<button onclick="if(charge(80000))state.company.room=true;refreshOffice(2)">Construir sala · $ 80.000</button>'
 }else if(tab===3){
  body='<h3>Personalizar modelo</h3><label>Nome<input id="busName" maxlength="28" style="width:170px"></label><label>Base<select id="baseBus">'+catalog.slice(0,3).map((m,i)=>'<option value="'+i+'">'+m.name+'</option>').join('')+'</select></label><label>Pintura<input id="paint" type="color" value="#008e8a"></label><label><input id="larger" type="checkbox">5 lugares extras · $ 40 mil</label><button onclick="saveModel()">Salvar modelo</button><small id="modelError"></small>'
 }else{
  if(tab===4){cx=-9;cz=-19;radius=35}
  else if(tab===5){cx=33;cz=-19;radius=35}
  else {cx=0;cz=7;radius=82;tilt=.8}
  body='<h3>'+({4:'Oficina',5:'Abastecimento'}[tab]||'Pátio da garagem')+'</h3><p>'+c.parked.length+' ônibus no pátio · '+activeBuses().length+' em operação</p>'
  if(tab===4||tab===5){
   const key=tab===4?'workshop':'fuel',price=tab===4?180000:120000
   if(!c.facilities[key])body+='<p>Espaço disponível para instalação.</p><button '+(state.money<price?'disabled':'')+' onclick="installGarage('+tab+')">Instalar · '+cash(price)+'</button>'
  }
  body+=c.parked.map(v=>'<button onclick="garageBus('+v.serial+')">Ônibus '+v.serial+' · '+catalog[v.type].name+'</button>').join('')
  body+=activeBuses().map(v=>'<button onclick="vRecall('+v.serial+')">Recolher ônibus '+v.serial+'</button>').join('')
  body+='<button onclick="garagePage(1)">Showroom</button><button onclick="garagePage(2)">Motoristas</button><button class="go" '+(!readyBus()?'disabled':'')+' onclick="closeOffice();resetView();choose(0)">Planejar linha</button><button onclick="closeOffice();choose(6)">Construir rodoviária</button>'
 }
 panel('Garagem • '+cash(state.money),'<small>Arraste para girar · roda para zoom · Shift para mover<br>Clique nas áreas para entrar</small>'+body+'<button onclick="garagePage(4)">Oficina</button><button onclick="garagePage(5)">Abastecimento</button><button onclick="closeOffice()">Voltar à cidade</button>')
}
function installGarage(tab){
 const key=tab===4?'workshop':'fuel',price=tab===4?180000:120000
 if(!state.company.facilities[key]&&charge(price))state.company.facilities[key]=true
 refreshOffice(tab)
}
function garageBus(serial){
 const v=state.company.parked.find(v=>v.serial===serial)
 if(!v)return
 const index=state.company.parked.indexOf(v)
 cx=-20+index%6*8;cz=12+Math.floor(index/6)*16;radius=23;tilt=.45
 panel('Ônibus '+serial,'<p>'+catalog[v.type].name+' · '+catalog[v.type].capacity+' lugares<br>'+v.km.toFixed(1)+' km<br>Combustível '+Math.floor(v.fuel)+'% · Condição '+Math.floor(v.health)+'%</p>'+['fuel','health'].map((key,i)=>{
  const cost=Math.ceil((100-v[key])*(i?90:12))
  const ready=state.company.facilities[i?'workshop':'fuel']
  return '<button '+(!cost||state.money<cost||!ready?'disabled':'')+' onclick="serviceBus(state.company.parked.find(v=>v.serial==='+serial+'),\''+key+'\');save();garageBus('+serial+')">'+(i?'Revisar':'Abastecer')+' · '+cash(cost)+'</button>'
 }).join('')+'<p>Serviços exigem oficina e posto instalados.</p><button onclick="prioritize('+serial+')">Usar primeiro</button><button onclick="garagePage(0)">Pátio</button><button onclick="closeOffice()">Voltar à cidade</button>')
}
function vRecall(serial){activeBuses().find(v=>v.serial===serial).recall=true;refreshOffice(0)}
function refreshOffice(tab=officeTab){save();redraw();rebuildGarage();garagePage(tab)}
function closeOffice(){
 displayBus=null
 inGarage=false;$('tags').style.display=$('sites').style.display=$('tools').style.display=''
 if(worldView)({cx,cz,radius,yaw,tilt}=worldView)
 choose(-1)
}
function garageHit(e){
 const ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera)
 const hits=ray.intersectObjects(garagePick,true)
 if(hits.length){
  let o=hits[0].object
  while(o&&!o.userData.action)o=o.parent
  o?.userData.action?.()
 }
}
