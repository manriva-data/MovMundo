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
function office(tab=0){
 if(state.company.lot===null)return choose(6)
 officeTab=tab
 const c=state.company
 const d=$('office')
 focusNode(lots[c.lot].id);radius=125
 if(!d.open)d.showModal()
 let body=''
 if(tab===0){
  body='<p>Compre o ônibus, contrate um motorista e defina as paradas no mapa. Cada linha usa o primeiro ônibus pronto do pátio.</p>'
  for(const v of c.parked){
   const model=catalog[v.type]
   body+='<article>'+icons[0].replace('#ffba48','#'+model.color.toString(16).padStart(6,'0'))+' <b>Ônibus '+v.serial+' · '+model.name+'</b> · '+model.capacity+' lugares <small>'+v.km.toFixed(1)+' km · Combustível '+Math.floor(v.fuel)+'% · Condição '+Math.floor(v.health)+'%</small>'
   for(const [key,name,rate] of [['fuel','Abastecer',12],['health','Revisar',90]]){
    const cost=Math.ceil((100-v[key])*rate)
    body+='<button '+(!cost||state.money<cost?'disabled':'')+' onclick="serviceBus(state.company.parked.find(v=>v.serial==='+v.serial+'),\''+key+'\');refreshOffice()">'+name+' · '+cash(cost)+'</button>'
   }
   body+='<button onclick="prioritize('+v.serial+')">Usar primeiro</button></article>'
  }
  for(const l of state.lines.filter(l=>!l.mode))for(const v of l.fleet){
   body+='<article><b>Ônibus '+v.serial+' · Linha '+(state.lines.indexOf(l)+1)+'</b><small>'+(v.returning?'Voltando à garagem':v.recall?'Aguardando desembarque':v.trip?'Saindo da garagem':'Em serviço')+' · '+Math.floor(v.fuel)+'% de combustível · '+Math.floor(v.health)+'% de condição</small><button '+(v.recall?'disabled':'')+' onclick="activeBuses().find(v=>v.serial==='+v.serial+').recall=true;refreshOffice()">Recolher</button></article>'
  }
  if(!c.serial)body+='<button class="go" onclick="office(1)">Comprar primeiro ônibus</button>'
  else if(!c.drivers)body+='<button class="go" onclick="office(2)">Contratar motorista</button>'
  else body+='<button class="go" '+(!readyBus()?'disabled':'')+' onclick="closeOffice();resetView();choose(0)">Planejar linha</button>'
  body+='<button onclick="closeOffice();choose(6)">Construir rodoviária</button>'
 }else if(tab===1){
  body=catalog.map((m,i)=>'<article>'+icons[0].replace('#ffba48','#'+m.color.toString(16).padStart(6,'0'))+' <b>'+m.name+'</b> · '+m.capacity+' lugares · $ '+m.cost+'/km <button class="go" '+(state.money<m.price?'disabled':'')+' onclick="purchase('+i+');refreshOffice(0)">Comprar · '+cash(m.price)+'</button></article>').join('')
  body+='<button onclick="office(3)">Criar modelo</button>'
 }else if(tab===3){
  body='<article><label>Nome<input id="busName" maxlength="28" style="width:180px"></label> <label>Carroceria<select id="baseBus">'+catalog.slice(0,3).map((m,i)=>'<option value="'+i+'">'+m.name+'</option>').join('')+'</select></label> <label>Pintura<input type="color" id="paint" value="#00a689"></label><p><label><input type="checkbox" id="larger">Adicionar 5 lugares por $ 40.000 e $ 0,40/km</label></p><button class="go" onclick="saveModel()">Salvar modelo</button><small id="modelError"></small></article>'
 }else{
  body='<article><b>'+c.drivers+' de '+(c.room?20:2)+' vagas ocupadas</b><p>Cada motorista opera um ônibus. Salário diário de $ 180 por pessoa.</p><button class="go" '+(c.drivers>=(c.room?20:2)||state.money<2000?'disabled':'')+' onclick="employ();refreshOffice()">Contratar · $ 2.000</button></article>'
  if(!c.room)body+='<article>Amplie a sede para 20 motoristas. <button '+(state.money<80000?'disabled':'')+' onclick="if(charge(80000))state.company.room=true;refreshOffice()">Construir sala · $ 80.000</button></article>'
 }
 d.innerHTML='<button style="float:right" onclick="closeOffice()">Voltar ao mapa</button><small>ESCRITÓRIO · '+siteName(c.lot).toUpperCase()+'</small><h2>Garagem de ônibus</h2><p>'+cash(state.money)+' · '+c.parked.length+' no pátio · '+(c.drivers-activeBuses().length)+' motoristas livres</p>'+['Frota e oficina','Comprar ônibus','Motoristas'].map((s,i)=>'<button class="'+(i===tab?'active':'')+'" onclick="office('+i+')">'+s+'</button>').join('')+body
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
function closeOffice(){$('office').close();choose(-1)}
function refreshOffice(tab=officeTab){save();redraw();office(tab)}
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
  pin.textContent=depot?'▣ Minha garagem':terminal?'▣ Rodoviária · '+siteName(i):'＋ '+siteName(i)
  $('sites').append(pin)
  if(!depot&&!terminal)return
  function part(x,y,z,w,h,d,color){
   const obj=new T.Mesh(cube,new T.MeshLambertMaterial({color}))
   obj.scale.set(w,h,d);obj.position.set(p.x+x,p.y+y+h/2,p.z+z)
   lotGroup.add(obj)
  }
  part(0,-2,0,29,3,28,0x536069)
  part(0,1,-8,26,6,9,0xe9e4d5)
  part(0,3,-3.4,25,2,.25,0x275060)
  part(0,7,-8,27,.8,10,depot?0xe99a26:0x198b99)
  if(depot&&c.room)part(-6,8,-8,12,4,8,0xcae2e3)
  for(let j=-2;j<=2;j++){
   part(j*5,1,5,.16,.1,13,0xecd49a)
   if(depot&&j<2&&c.parked[j+2]){
    part(j*5+2.5,1,5,3,3,10,catalog[c.parked[j+2].type].color)
    part(j*5+2.5,2.4,5,3.1,1,10.1,0x203646)
   }
   if(terminal)part(j*5,1,5,.5,5,1,0xa4b4bd)
  }
  if(terminal)part(0,6,5,24,.6,9,0xd4dedd)
 })
}
function positionPins(){
 const c=state.company
 lots.forEach((lot,i)=>{
  const p=project(lot,10),el=$('sites').children[i]
  const show=mode===6?c.lot!==i&&!c.terminals.includes(i):mode!==0&&mode!==1&&(c.lot===i||c.terminals.includes(i))
  el.style.display=show&&p.z<1?'block':'none'
  el.style.left=p.x+'px';el.style.top=p.y+'px'
 })
}
