const $=id=>document.getElementById(id),cash=n=>'$ '+Math.round(n).toLocaleString('pt-BR')
let state=campaign(),paused=false,mode=-1,ids=[],draft,selected=-1,timer
try{const old=JSON.parse(localStorage.getItem('mov1'));if(old?.version===1)state=old}catch{}
expand()
setupCompany()
scene.add(lotGroup)
function toast(s){$('tip').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('tip').textContent='',2800)}
function save(show=false){
 try{localStorage.setItem('mov1',JSON.stringify(state));if(show)toast('Partida salva neste navegador')}
 catch{toast('Falha ao salvar no navegador')}
}
setInterval(()=>save(),10000)
window.addEventListener('pagehide',()=>save())
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'▶':'Ⅱ'}
const icons=[
 '<path fill="#ffba48" d="M4 11Q4 7 10 7H49Q55 7 56 13L60 29H4Z"/><path fill="#254055" d="M8 11H19V20H8ZM22 11H33V20H22ZM36 11H44V27H36ZM47 11H53L56 20H47Z"/><path stroke="white" stroke-width="2" d="M5 23H35M48 23H58"/>',
 '<path fill="#e8faf9" d="M2 8H39Q48 8 62 25Q63 30 54 30H2Z"/><path fill="#246589" d="M5 12H16V20H5ZM19 12H31V20H19ZM35 12H43L54 21H35Z"/><path stroke="#e65146" stroke-width="4" d="M2 25H59"/>',
 '<path fill="currentColor" d="M16 2L51 23L35 25L43 39L36 42L28 28L17 38Z"/>',
 '<path stroke="currentColor" stroke-width="5" fill="none" d="M10 31H43Q58 31 52 18T25 9"/><g fill="#ffbd55"><circle cx="10" cy="31" r="7"/><circle cx="25" cy="9" r="7"/></g>',
 '<path stroke="currentColor" stroke-width="8" d="M16 36V23M32 36V6M48 36V15"/>'
].map((s,i)=>'<svg viewBox="0 0 64 44">'+s+(i<2?'<g stroke="#182832" stroke-width="4" fill="white"><circle cx="15" cy="30" r="4"/><circle cx="47" cy="30" r="4"/></g>':'')+'</svg>')
icons.push(icons[1].replace('#e65146','#3486ff'),icons[0].replace('#ffba48','#df6550').replace('<path','<path d="M18 7L28 1L40 7" fill="none" stroke="white"/><path'),'<svg viewBox="0 0 64 44"><path fill="#34cabb" d="M2 23H62L51 35H13Z"/><path fill="white" d="M13 21L19 9H45L52 21Z"/><path stroke="#163648" stroke-width="6" d="M21 16H44"/><path stroke="white" stroke-width="2" d="M4 40H60"/></svg>')
icons.push('<svg viewBox="0 0 64 44"><path stroke="currentColor" fill="none" stroke-width="4" d="M6 12H54L45 3M58 31H10L19 40"/><circle cx="12" cy="12" r="6" fill="#62e5c5"/><circle cx="52" cy="31" r="6" fill="#ffba48"/></svg>')
icons.push('<svg viewBox="0 0 64 44"><path fill="#ffbf50" d="M4 15L32 2L60 15V41H4Z"/><path fill="#143340" d="M13 19H51V41H13Z"/><path stroke="white" stroke-width="3" d="M16 24H48M16 30H48M16 36H48"/></svg>')
for(const i of [2,6,0,1,5,3,4]){
 const b=document.createElement('button')
 b.innerHTML=icons[i===6?9:i===5?8:i]+['Ônibus','Trem','Explorar','Linhas','Demanda','Conexões','Garagem'][i]
 b.onclick=()=>i===6?office():choose(i===2||i===mode?-1:i)
 $('tools').append(b)
}
const canvas=renderer.domElement
let cx,cz,yaw,radius,tilt,drag
function resetView(){cx=inGarage?0:-12;cz=inGarage?0:5;yaw=.32;radius=inGarage?85:1010;tilt=.91}
resetView()
function zoom(f){radius=T.MathUtils.clamp(radius*f,inGarage?9:24,inGarage?140:1780)}
function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight)
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
}
resize();window.onresize=resize
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onwheel=e=>zoom(Math.exp(e.deltaY*.001))
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,cx,cz,yaw,tilt,rotate:inGarage?!e.shiftKey:e.button===2||e.shiftKey}}
canvas.onpointermove=e=>{
 if(!drag)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(drag.rotate){
  yaw=drag.yaw-dx*.006;tilt=T.MathUtils.clamp(drag.tilt+dy*.005,.28,1.55)
 }else{
  const scale=radius*.73/innerHeight
  cx=T.MathUtils.clamp(drag.cx-scale*(dx*Math.cos(yaw)+dy*Math.sin(yaw)/Math.sin(tilt)),-650,650)
  cz=T.MathUtils.clamp(drag.cz-scale*(-dx*Math.sin(yaw)+dy*Math.cos(yaw)/Math.sin(tilt)),-520,520)
 }
}
function project(p,up=0){
 const v=new T.Vector3(p.x,p.y+up,p.z).project(camera)
 return {x:(1+v.x)*innerWidth/2,y:(1-v.y)*innerHeight/2,z:v.z}
}
canvas.onpointercancel=()=>drag=null
canvas.onpointerup=e=>{
 const d=drag;drag=null
 if(!d||Math.hypot(e.clientX-d.x,e.clientY-d.y)>5)return
 if(inGarage){garageHit(e);return}
 if(mode!==0&&mode!==1&&cityHit(e))return
 function nearest(list,up=0){
  let best=Infinity,hit
  for(const p of list){
   const v=project(p,up),r=Math.hypot(v.x-e.clientX,v.y-e.clientY)
   if(v.z<1&&r<best){best=r;hit=p}
  }
  return best<65?hit:null
 }
 if(mode===0||mode===1){
  const p=nearest(mode?rail.map(i=>nodes[i]):nodes.filter(n=>n.edges.length),mode?6:1)
  if(!p)return toast(mode?'Selecione um ponto na ferrovia':'Clique perto de um cruzamento')
  if(ids.includes(p.id))return toast('Parada já selecionada')
  if(mode&&ids.length>1&&(p.z-nodes[ids.at(-1)].z)*(nodes[ids.at(-1)].z-nodes[ids[0]].z)<0)return toast('Continue no mesmo sentido')
  ids.push(p.id);preview()
 }else{
  const p=nearest(places)
  if(p){choose(-1);panel(p.type,'<p>'+districts[p.area]+' · '+population[p.area].toLocaleString('pt-BR')+' habitantes no bairro</p><button onclick="neighborhood('+p.area+')">Conhecer bairro</button><button onclick="choose(0)">Criar linha de ônibus</button>')}
 }
}
const overlay=new T.Group()
scene.add(overlay)
function panel(title,body){
 $('info').innerHTML='<button style="float:right" onclick="choose(-1)">×</button><h3>'+title+'</h3>'+body
}
function choose(i){
 if(inGarage){closeOffice();if(i===-1)return}
 busSelection=null
 mode=i;ids=[];draft=null;selected=-1;$('info').innerHTML=''
 Array.from($('tools').children).forEach((b,k)=>b.classList.toggle('active',[-1,6,0,1,5,3,4][k]===i))
 if(i===6)buildMenu(state.company.lot!==null)
 else if(i===0&&!readyBus()){
  mode=-1
  panel('Operação de ônibus','<p>É preciso ter um ônibus pronto e um motorista livre.</p><button class="go" onclick="office()">Abrir garagem</button>')
 }else if(i===0||i===1){
  panel(models[i].name,icons[i]+'<p>'+(i?'Clique nos pontos da ferrovia elevada.':'Clique nos cruzamentos para definir as paradas.')+' Selecione pelo menos duas.</p><label>Tarifa ($)<input id="fare" type="number" min="1" max="30" value="4"></label><label>Pausa final (min)<input id="interval" type="number" min="1" max="60" value="2"></label><div id="quote"></div>')
  preview()
 }else if(i===5){
  connections()
 }else if(i===3){
  panel('Minhas linhas',state.lines.map((l,j)=>'<button onclick="details('+j+')">'+(j+1)+' · '+models[l.mode].name+' · '+l.ids.length+' paradas</button>').join('')||'<p>Crie sua primeira linha com a ferramenta Ônibus ou Trem.</p>')
 }else if(i===4)panel('Demanda por hora','<p>Estimativa por parada em cada bairro. Selecione um bairro para aproximar.</p><div id="rates"></div>')
 redraw()
}
function neighborhood(i){
 const descriptions=['Zona residencial mais populosa, próxima à entrada dos trens regionais.','Torres de escritórios, comércio e integração ferroviária na Aurora Central.','Casas e comércio de bairro junto ao terminal oeste do metrô.','Casas compactas e ruas estreitas ao sul da ferrovia.','Edifícios residenciais e rodoviária intermunicipal.','Área residencial ligada ao centro pela ponte sul.','Galpões e fábricas na saída leste da cidade.','Parques, bosques e residências de baixa densidade.','Expansão residencial de casas na margem oeste.','Novos condomínios na margem leste.']
 const lines=state.lines.filter(l=>l.ids.some(id=>nodes[id].area===i))
 panel(districts[i],'<p>'+descriptions[i]+'</p><p>'+population[i].toLocaleString('pt-BR')+' moradores · '+places.filter(p=>p.area===i).length+' edifícios<br>'+lines.length+' linhas com parada</p><button onclick="focusNode('+anchors[i].id+')">Aproximar</button><button onclick="choose(0)">Criar linha</button>')
}
function connections(){
 panel('Conexões','<button onclick="locateCentral()">Localizar Rodoviária Central</button><small>Corredores disponíveis</small>'+services.map((s,i)=>'<button onclick="corridor('+i+')">'+s.name+'</button>').join('')+'<p>Chegadas regionais a cada hora. Até 60 passageiros por terminal.</p>'+stops.map((s,i)=>'<button onclick="visit('+i+')">'+s.name+'</button>').join('')+'<p>Transferências acumuladas · '+(state.transfers||0)+'</p>')
}
function visit(i){
 const s=stops[i]
 focusNode(s.id);radius=165
 panel(s.name,'<p>'+s.uses+'</p><p>Linhas locais · '+(state.lines.map((l,k)=>l.ids.some(id=>hub(id)===s.id)?k+1:null).filter(Boolean).join(', ')||'nenhuma')+'</p><button onclick="connections()">Voltar</button>')
}
function corridor(i){
 const s=services[i]
 draft={...s,mode:i+2}
 resetView();redraw()
 panel(s.name,icons[i+5]+'<p>'+['Oeste até Leste via Aurora Central e Rodoviária','Nova Esperança até a margem leste via Garagem Sul','Cais do Centro até Cais das Águas pelo rio'][i]+'</p><p>'+s.ids.length+' paradas · '+s.capacity+' lugares<br>Tarifa $ 4 · '+cash(s.price)+'</p><button onclick="choose(5)">Voltar</button><button class="go" onclick="activate()" '+(s.price>state.money||state.lines.some(l=>l.mode===i+2)?'disabled':'')+'>Ativar linha</button>')
}
function activate(){
 if(!draft||state.money<draft.price)return
 start(draft,4,2);save();details(state.lines.length-1)
}
function preview(){
 draft=ids.length?plan(mode,ids):null
 $('quote').innerHTML='<p>'+ids.length+' paradas · '+(mode?models[mode]:catalog[readyBus().type]).capacity+' lugares<br>Investimento '+cash(draft?.price||0)+'</p><button onclick="ids.pop();preview()" '+(!ids.length?'disabled':'')+'>Desfazer</button><button class="go" onclick="launch()" '+(ids.length<2||draft.price>state.money?'disabled':'')+'>Criar linha</button>'
 redraw()
}
function launch(){
 if(!$('fare').reportValidity()||!$('interval').reportValidity()||!+$('fare').value||!+$('interval').value)return
 if(!mode&&!readyBus())return office()
 start(draft,+$('fare').value,+$('interval').value);save();details(state.lines.length-1)
 if(!state.lines.at(-1).mode)focusNode(lots[state.company.lot].id)
}
function details(j){
 choose(3);selected=j
 const l=state.lines[j]
 panel('Linha '+(j+1),icons[l.mode<2?l.mode:l.mode+3]+'<div id="metrics"></div><button onclick="if(!state.lines[selected].mode&&!readyBus())office();else{buy(state.lines[selected]);save();redraw()}">'+(l.mode?'Adicionar veículo · '+cash(models[l.mode].price):'Enviar ônibus da garagem')+'</button><button onclick="focusNode('+l.ids[0]+')">Ver origem</button><button onclick="deleteLine('+j+')">Excluir linha</button>')
}
function focusNode(i){cx=nodes[i].x;cz=nodes[i].z;radius=310}
const anchors=districts.map((_,i)=>{const group=nodes.filter(p=>p.area===i);return i>=8?group[2]:group[Math.floor(group.length/2)]})
for(const name of districts){const el=document.createElement('div');el.className='tag';el.textContent=name;$('tags').append(el)}
let moving=[]
function redraw(){
 overlay.traverse(o=>{if(o.geometry&&o.geometry!==cube)o.geometry.dispose();if(o.material)o.material.dispose()})
 overlay.clear();moving=[];vehicleMeshes=[];regionalTraffic();drawLots();streetLife();stopsVisual()
 function obj(geo,color){
  const m=new T.Mesh(geo,new T.MeshBasicMaterial({color,depthTest:false,transparent:true}))
  m.renderOrder=2;overlay.add(m);return m
 }
 if(mode===1)for(const id of rail){
  const p=nodes[id];obj(new T.SphereGeometry(3,8,6),0xffbe44).position.set(p.x,p.y+6,p.z)
 }
 for(const [j,l] of [...state.lines,draft].entries()){
  if(!l)continue
  const color=l===draft?0xffb42e:[0x00fada,0xff5866,0x925bff,0xffdd33][j%4],up=l.up??(l.mode?7:1)
  const points=l.route.map(id=>{const p=nodes[id];return new T.Vector3(p.x,p.y+up,p.z)})
  const markings=[]
  moving.push(()=>{for(const m of markings)m.visible=l===draft||radius>410})
  for(let k=1;k<points.length;k++){
   const a=points[k-1],b=points[k],mesh=obj(cube,color)
   markings.push(mesh)
   mesh.scale.set(2.6,.6,a.distanceTo(b));mesh.position.lerpVectors(a,b,.5);mesh.lookAt(b);mesh.renderOrder=1
  }
  for(const id of l.ids){
   const p=nodes[id]
   const marker=obj(new T.SphereGeometry(4,10,8),0xffffff)
   marker.position.set(p.x,p.y+up,p.z);markings.push(marker)
  }
  for(const v of l.fleet||[]){
   const body=l.mode?obj(cube,l.color??0xf6f6ee):busModel(v.type)
   if(!l.mode){overlay.add(body);body.userData.action=()=>vehicleInfo(v,l);vehicleMeshes.push(body)}
   const length=l.mode?21:[7,10,16][catalog[v.type].base??v.type]
   if(l.mode){body.scale.set(l.mode===4?8:4,3,length);body.renderOrder=3}
   const glass=l.mode?obj(cube,0x153549):new T.Object3D();glass.scale.set(4.1,1.3,length-2);glass.renderOrder=4
   moving.push(()=>{
    const pos=id=>{const p=nodes[id];return new T.Vector3(p.x,p.y+1,p.z)}
    const a=v.trip?pos(v.trip[v.index]):points[v.index],b=v.trip?pos(v.trip[v.index+1]):points[v.index+v.dir]
    body.position.lerpVectors(a,b,v.t);body.position.y+=l.mode?1.6:0;body.lookAt(b)
    glass.position.copy(body.position);glass.position.y+=.35;glass.rotation.copy(body.rotation)
   })
  }
 }
}
function hud(){
 updateVehicleInfo()
 if(selected>=state.lines.length){selected=-1;choose(3)}
 $('pop').textContent=population.reduce((a,b)=>a+b).toLocaleString('pt-BR')
 const t=Math.floor(state.time)
 $('clock').textContent='Dia '+(1+Math.floor(t/1440))+' · '+String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
 $('money').textContent=cash(state.money);$('served').textContent=state.served
 $('queue').textContent=state.lines.flatMap(l=>l.queues).reduce((a,b)=>a+Math.floor(b),0)
 if(selected>=0){
  const l=state.lines[selected],q=l.queues.map(Math.floor)
  $('metrics').innerHTML='<p>'+l.served+' embarques · '+l.fleet.length+' veículos<br>Ocupação por veículo '+l.fleet.map(v=>v.load+'/'+(l.mode?models[l.mode]:catalog[v.type]).capacity).join(', ')+'<br>Filas por parada '+q.join(' · ')+'<br>Receita '+cash(l.served*l.fare)+'</p>'+(Math.max(...q)>models[l.mode].capacity?'<em>Fila maior que a capacidade de um veículo</em>':'')
  $('metrics').nextSibling.disabled=l.mode!==0&&state.money<models[l.mode].price
 }
 if(mode===4)$('rates').innerHTML=anchors.map((a,i)=>!a.edges.length?'':'<button onclick="focusNode('+a.id+')">'+districts[i]+' · '+demand(a.id)+'/h</button>').join('')
}
choose(state.company.lot===null?6:-1);hud()
if(state.company.lot!==null)office()
let last=performance.now(),acc=0,refresh=0
function frame(now){
 if(!paused&&!inGarage)acc+=Math.min(1,(now-last)/1000)*parseInt($('speed').value)*.6
 last=now
 const parkedBefore=state.company.parked.length,lineCount=state.lines.length
 while(acc>=.02){tick(.02);acc-=.02}
 if(parkedBefore!==state.company.parked.length||lineCount!==state.lines.length)redraw()
 if(now>refresh){hud();refresh=now+300}
 const targetY=inGarage?1:10
 camera.position.set(cx+radius*Math.cos(tilt)*Math.sin(yaw),targetY+radius*Math.sin(tilt),cz+radius*Math.cos(tilt)*Math.cos(yaw))
 camera.lookAt(cx,targetY,cz);camera.updateMatrixWorld()
 anchors.forEach((a,i)=>{
  const p=project(a,30),el=$('tags').children[i]
  el.style.display=inGarage||!a.edges.length||radius<380||p.z>1?'none':'block'
  el.style.left=p.x+'px';el.style.top=p.y+'px'
 })
 if(!inGarage){positionPins();moving.forEach(fn=>fn())}renderer.render(inGarage?garageScene:scene,camera);requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
