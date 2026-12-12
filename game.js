const $=q=>document.querySelector(q)
const city=$('#city'), action=$('#action'), message=$('#message')
const files=[
 [
  ['Poslední koncert',musician,'Houslistka se žlutou mašlí hrála v 16:00 před obchodem. Na chvíli odložila fialové pouzdro.','Kde v 16:00 stálo pouzdro?','Hledej u hudebnin, vpravo od houslistky.',0,611,223,21],
  ['Svědek z parku',violin,'V pouzdře byly vzácné housle. Zmrzlinář zahlédl o hodinu později někoho s fialovým pouzdrem v parku.','Kdo ho v 17:00 nesl?','Podívej se vlevo dole od kašny.',1,527,464,31],
  ['Prázdné ruce',suspect,'V 18:00 stojí zloděj u kavárny. Pouzdro schoval u jedné z laviček cestou k řece.','Kde jsou v 18:00 housle?','Prohlédni si lavičku pod kavárnou.',2,129,621,23]
 ],
 [
  ['U mostu',person(green,'top'),'Policie vyšetřuje vraždu obchodníka v zeleném kabátě a cylindru. Kolemjdoucí ho našel v 18:00 na břehu.','Kde leží oběť?','Hledej u levého mostu na pravém okraji chodníku.',2,518,648,35],
  ['Ztracená aktovka',bag,'U těla chybí aktovka se zlatým kosočtvercem. V 16:00 obchodník odesílal dopis.','Kde byl obchodník v 16:00 i s aktovkou?','Prohlédni si lidi před poštou.',0,1064,514,31],
  ['Svědectví',person(red,'stripe'),'Svědek v pruhovaném tričku viděl vraha utéct s aktovkou. Tvrdí, že pachatel v 17:00 stál hned vedle oběti.','Kdo byl v 17:00 mezi svědkem a obětí?','U mostu hledej červenou šálu.',1,515,632,22],
  ['Usvědčení',courier,'Svědek poznal červenou šálu. Najdi stejnou osobu s obchodníkovou aktovkou, abys ověřil jeho výpověď.','Kdo má v 18:00 aktovku?','Hledej u hotelu vpravo nahoře.',2,1096,225,30]
 ]
]
let file=0, step=0, time=0, found=false, zoom=1, cx=600, cy=420
const frames=[0,1,2].map(scene)
function setTime(t){
 time=t
 city.innerHTML=frames[t]
 document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('active',i===t))
 if(!found)message.textContent=''
}
document.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>setTime(i))
function show(){
 found=false
 const [title,art,story,question]=files[file][step]
 $('#progress').textContent=`STOPA  ${step+1} / ${files[file].length}`
 $('#portrait').innerHTML=`<svg viewBox="-50 -84 100 100" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${art}</svg>`
 $('article h2').textContent=title
 $('#story').textContent=story
 $('#question').textContent=question
 action.textContent='Nápověda'
 message.textContent=''
}
function start(i){
 file=i
 $('#cases').selectedIndex=i
 step=0
 reset()
 setTime(0)
 show()
}
$('#cases').onchange=e=>start(e.target.selectedIndex)
$('#help').onclick=()=>$('dialog').showModal()
action.onclick=()=>{
 if(!found)message.textContent=files[file][step][4]
 else if(step+1<files[file].length){step++;show()}
 else start(1-file)
}
function inspect(x,y){
 if(found)return
 const [,,,,,t,a,b,r]=files[file][step]
 if(time!==t){message.textContent='Zkontroluj čas na spodní liště.';return}
 if(Math.hypot(x-a,y-b)>r+Math.max(0,10/city.getScreenCTM().a-18)){message.textContent='Tady stopa není. Zkus jiné místo.';return}
 found=true
 city.insertAdjacentHTML('beforeend',`<circle cx="${a}" cy="${b}" r="${r+5}" stroke="#177337" stroke-width="5" fill="none"/>`)
 const last=step+1===files[file].length
 message.textContent=last?(file?'Vyřešeno! Svědek poznal pachatele a policie u něj našla aktovku.':'Vyřešeno! Housle se vrátily houslistce a policie zadržela zloděje.'):'Správně! Máš další stopu.'
 action.textContent=last?(file?'Znovu od začátku':'Otevřít druhý případ'):'Další stopa →'
}
function view(){
 const ratio=city.clientWidth/city.clientHeight
 const w=Math.max(1200,815*ratio)/zoom,h=w/ratio
 cx=Math.max(Math.min(w/2,600),Math.min(cx,1200-Math.min(w/2,600)))
 cy=Math.max(Math.min(h/2,420),Math.min(cy,840-Math.min(h/2,420)))
 city.setAttribute('viewBox',`${cx-w/2} ${cy-h/2} ${w} ${h}`)
}
function reset(){zoom=1;cx=600;cy=420;view()}
function magnify(f,x=cx,y=cy){
 const old=zoom
 zoom=Math.max(1,Math.min(5,zoom*f))
 cx+=(x-cx)*(1-old/zoom)
 cy+=(y-cy)*(1-old/zoom)
 view()
}
const buttons=document.querySelectorAll('#zoom button')
buttons[0].onclick=()=>magnify(1.5)
buttons[1].onclick=()=>magnify(1/1.5)
buttons[2].onclick=reset
const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(city.getScreenCTM().inverse())
city.onwheel=e=>{
 e.preventDefault()
 const p=point(e)
 magnify(e.deltaY<0?1.2:1/1.2,p.x,p.y)
}
let drag
city.onpointerdown=e=>{
 city.setPointerCapture(e.pointerId)
 drag={x:e.clientX,y:e.clientY,cx,cy}
}
city.onpointermove=e=>{
 if(!drag)return
 const x=e.clientX-drag.x,y=e.clientY-drag.y
 if(Math.hypot(x,y)>5)drag.moved=true
 const scale=city.getScreenCTM().a
 cx=drag.cx-x/scale;cy=drag.cy-y/scale;view()
}
city.onpointercancel=()=>drag=null
city.onpointerup=e=>{
 const p=point(e)
 if(drag&&!drag.moved)inspect(p.x,p.y)
 drag=null
}
window.onresize=view
start(0)

