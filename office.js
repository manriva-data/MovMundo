let building=false,officeTab=0
const lotGroup=new THREE.Group()
function siteName(i){return districts[lots[i].area]}
function buildMenu(terminal=false){
 building=terminal
 resetView()
 panel(terminal?'Nova rodoviária':'Sua primeira garagem',
 '<p>Escolha um terreno destacado no mapa. '+(terminal?'Cada terminal recebe 60 passageiros por hora quando conectado a uma linha.':'Construa a sede para comprar ônibus e contratar motoristas.')+'</p><strong>'+cash(terminal?5000000:3000000)+'</strong>')
}
function siteClick(i){
 const c=state.company
 if(i===7)return locateCentral()
 if(c.lot===i)return office()
 if(c.terminals.includes(i)){
  focusNode(lots[i].id);radius=145
  const count=state.lines.filter(l=>!l.mode&&l.ids.includes(lots[i].id)).length
  return panel('Rodoviária · '+siteName(i),'<p>'+count+' linhas de ônibus · 60 passageiros/h com serviço local</p><button onclick="terminalLine('+i+')">Iniciar linha aqui</button>')
 }
 if(mode!==6)return
 const terminal=building
 panel(siteName(i),'<p>'+(terminal?'Rodoviária':'Garagem com escritório, oficina e posto')+' · '+cash(terminal?5000000:3000000)+'</p><button onclick="buildMenu('+terminal+')">Voltar</button><button class="go" onclick="confirmLot('+i+','+terminal+')">Construir</button>')
}
function terminalLine(i){
 choose(0)
 if(mode===0){ids=[lots[i].id];resetView();preview()}
}
function confirmLot(i,terminal){
 if(!construct(i,terminal))return toast('Saldo insuficiente ou lote indisponível')
 save();choose(-1);siteClick(i)
}
function saveModel(){
 const name=$('busName').value.trim()
 if(!/^[\p{L}\p{N} ._-]+$/u.test(name)||catalog.some(m=>m.name===name)){
  $('modelError').textContent='Use um nome novo com letras, números, espaços, ponto, hífen ou sublinhado.'
  return
 }
 const base=+$('baseBus').value,m=catalog[base],extra=$('larger').checked?5:0
 const model={...m,base,name,color:parseInt($('paint').value.slice(1),16),capacity:m.capacity+extra,price:m.price+extra*8000,cost:m.cost+extra*.08}
 state.company.custom.push(model);catalog.push(model);refreshOffice(1)
}
function prioritize(serial){
 const pool=state.company.parked
 pool.unshift(pool.splice(pool.findIndex(v=>v.serial===serial),1)[0]);refreshOffice()
}
function drawLots(){
 const c=state.company
 lotGroup.traverse(o=>{if(o.material)o.material.dispose()})
 lotGroup.clear()
 $('sites').innerHTML=''
 lots.forEach((p,i)=>{
  const depot=i===c.lot,terminal=c.terminals.includes(i)
  const pin=document.createElement('button')
  pin.className='pin';pin.onclick=()=>siteClick(i)
  pin.textContent=depot?'▣':i===7?'Rodoviária Central':terminal?'▣ Rodoviária':'＋ '+siteName(i)
  pin.title=depot?'Entrar na garagem':pin.textContent
  $('sites').append(pin)
  if(i===7)return
  if(!depot&&!terminal)return
  function part(x,y,z,w,h,d,color){
   const obj=new T.Mesh(cube,new T.MeshLambertMaterial({color}))
   obj.scale.set(w,h,d);obj.position.set(p.x+x,p.y+y+h/2,p.z+z)
   lotGroup.add(obj)
  }
  lotGroup.userData.action=()=>office()
  part(0,-2,0,29,3,28,0x536069)
  part(0,1,-8,26,6,9,0xe9e4d5)
  part(0,3,-3.4,25,2,.25,0x275060)
  part(0,7,-8,27,.8,10,depot?0xe99a26:0x198b99)
  if(depot&&c.room)part(-6,8,-8,12,4,8,0xcae2e3)
  for(let j=-2;j<=2;j++){
   part(j*5,1,5,.16,.1,13,0xecd49a)
   if(depot&&j<2&&c.parked[j+2]){
    const bus=busModel(c.parked[j+2].type)
    bus.position.set(p.x+j*5+2.5,p.y+1,p.z+5);lotGroup.add(bus)
   }
   if(terminal)part(j*5,1,5,.5,5,1,0xa4b4bd)
  }
  if(terminal)part(0,6,5,24,.6,9,0xd4dedd)
 })
 centralVisual()
}
function positionPins(){
 const c=state.company
 lots.forEach((lot,i)=>{
  const p=project(lot,10),el=$('sites').children[i]
  const show=mode===6?i!==7&&c.lot!==i&&!c.terminals.includes(i):mode!==0&&mode!==1&&(c.lot===i||c.terminals.includes(i)||i===7)
  el.style.display=show&&p.z<1?'block':'none'
  el.style.left=p.x+'px';el.style.top=p.y+'px'
 })
}
