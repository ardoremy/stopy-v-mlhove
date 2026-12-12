const ink='#263c42', cream='#fff2cd', red='#dc644c', blue='#467f9a', gold='#f5b940', green='#549583'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const rect=(x,y,w,h,c,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const path=(d,c='none')=>`<path d="${d}" fill="${c}"/>`
const group=(x,y,s,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${s}</g>`
const label=(x,y,s)=>`<text x="${x}" y="${y}" fill="${ink}" stroke="none" text-anchor="middle" font-family="Georgia" font-weight="bold" font-size="17" letter-spacing="2">${s}</text>`
const shadow=(w)=>`<ellipse cx="4" cy="0" rx="${w}" ry="6" fill="#264849" opacity=".23" stroke="none"/>`
function tree(x,y,i){
 const c=['#80b16e','#a6c468','#569c77'][i%3]
 return group(x,y,shadow(26)+rect(-5,-52,10,52,'#a77950')+
 path('M-25 -45Q-38 -62 -22 -74Q-20 -98 0 -95Q22 -96 23 -73Q40 -54 24 -41Q6 -29 -10 -35Q-20 -34 -25 -45Z',c)+
 path('M0 -20V-64M0 -42L-14 -56M0 -50L12 -63')+
 '<g stroke="#ffed9a" stroke-width="4">'+path('M-15 -68Q-14 -79 -6 -81')+'</g>',.78+i%4*.09)
}
function shop(x,y,name,wall,roof){
 const windowPane=rect(0,0,35,42,'#94c9cc')+path('M17 0V42M0 16H35')+rect(-4,41,43,5,cream)
 return group(x,y, path('M0 0H280L312 -22V-143H0Z','#ad8664')+
 rect(0,-137,280,137,wall)+
 path('M-8 -134L21 -192H265L287 -134Z',roof)+
 repeat(5,i=>path(`M${18-i*5} ${-182+i*10}h${250+i*9}`))+
 repeat(3,i=>group(42+i*80,-174,path('M-6 10L18 -10L42 10V36H-6Z',cream)+rect(7,9,21,24,blue)))+
 rect(191,-213,24,39,red)+rect(188,-216,30,7,cream)+
 repeat(5,i=>group(15+i*53,-125,windowPane))+
 rect(0,-15,280,15,'#c79872')+rect(118,-55,44,55,'#735849')+rect(126,-47,28,30,'#a7d6d3')+
 repeat(4,i=>group([14,60,185,231][i],-54,windowPane))+
 repeat(16,i=>rect(4+i*17,-72,17,20,i%2?cream:roof,5))+
 rect(49,-85,182,28,cream,6)+label(140,-65,name)+
 repeat(2,i=>group(14+i*251,0,rect(-9,-16,18,16,red)+dot(0,-21,12,green))))
}
function car(x,y,c){
 return group(x,y,shadow(53)+rect(-47,-31,94,27,c,9)+path('M-32 -31L-20 -51H15L29 -31Z','#bee2d9')+
 path('M0 -50V-31M-5 -23H3')+dot(39,-20,5,cream)+[-29,26].map(a=>dot(a,-8,10,ink)+dot(a,-8,4,cream)).join(''))
}
function bike(x,y){
 return group(x,y,dot(-21,-13,13,'none')+dot(21,-13,13,'none')+path('M-21 -13L-7 -32L2 -13H-21M2 -13L14 -33H-7M21 -13L11 -39H19M-7 -32V-37H-15'))
}
function bench(x,y){
 return group(x,y,path('M-31 0V-30M31 0V-30')+repeat(3,i=>rect(-37,-31+i*9,74,7,'#c18552')))
}
function scenery(){
 let s=rect(-2000,-2000,5000,3500,'#83c1be')+rect(-1200,-800,3500,1470,'#c4b8a4')
 for(const y of [291,595]){
  s+=`<path d="M-500 ${y}h2300" stroke="#fff1cd" stroke-width="4" stroke-dasharray="27 23"/>`
  for(const x of [345,735])s+=repeat(7,i=>rect(x,y-38+i*12,56,6,cream,0))
 }
 for(const x of [-330,60,450,840,1230]){
  for(const y of [-60,335])s+=rect(x,y,350,y<0?300:211,'#efe0bd',24)
 }
 s+=rect(-600,635,2500,35,'#f2d6a2')+repeat(49,i=>rect(-600+i*50,663,50,14,'#ac8c75'))
 s+='<g stroke="#bce2ce" stroke-width="3">'+repeat(110,i=>path(`M${i*113%2000-400} ${690+i*47%290}q9 5 18 0t18 0`))+'</g>'
 for(const x of [360,1040]){
  s+=rect(x,637,107,500,'#e1c59a')+repeat(2,i=>group(x+i*107,640,rect(-5,0,10,400,'#806859')+repeat(10,j=>dot(0,j*45,8,cream))))
 }
 s+=shop(80,216,'PEKÁRNA','#f7c37a',red)+shop(470,216,'HUDEBNINY','#91c9b9',blue)+shop(860,216,'HOTEL','#eda787',red)
 s+=shop(80,518,'KAVÁRNA','#f3ab89',green)+shop(860,518,'POŠTA','#f7ce79',blue)
 s+=rect(460,349,329,185,'#a9c77d',35)+rect(592,350,55,184,'#ead5a9')+rect(461,431,327,43,'#ead5a9')
 s+=group(620,452,'<ellipse rx="60" ry="25" fill="#fff1c8"/><ellipse rx="53" ry="19" fill="#6fbdbf"/>'+rect(-7,-44,14,46,cream)+path('M-30 -48Q0 -16 30 -48Z',cream)+'<g stroke="#428ca7" stroke-width="4">'+path('M0 -50Q-12 -97 -27 -59M0 -50Q10 -95 27 -59M0 -49V-84')+'</g>')
 s+=bench(526,422)+bench(718,509)+bike(313,235)+bike(917,538)
 for(const x of [-260,1250])s+=shop(x,216,'KINO',cream,green)+shop(x,518,'BANKA',cream,red)
 ;[[62,215],[415,200],[800,221],[1135,223],[65,498],[410,524],[493,419],[753,404],[473,536],[826,512],[1155,524],[185,652],[915,654],[1177,649]].forEach(([x,y],i)=>s+=tree(x,y,i))
 s+=car(245,311,blue)+car(874,285,gold)+car(95,607,red)+car(774,608,green)
 for(const x of [115,535,965])s+=bench(x,653)
 for(const x of [90,700,1240])s+=group(x,764,path('M-74 -19H77L52 7H-51Z',red)+rect(-40,-47,73,28,cream)+rect(-44,-53,82,6,blue)+repeat(3,i=>dot(-26+i*23,-34,7,blue))+path('M-8 -54V-95L27 -82L-8 -72',gold))
 return s
}
const base=scenery()
const violin=rect(-9,-32,18,33,'#794991',8)+rect(-6,-46,12,23,'#794991',5)+dot(0,-16,3,gold)
const bag=rect(-12,-19,25,20,'#9b6446',4)+path('M-6 -19V-24H6V-19')+path('M0 -16L6 -9L0 -3L-6 -9Z',gold)
function person(coat,hat='',item='',skin='#ffcca1'){
 let s=shadow(16)+path('M-5 -18L-8 -2H-13M5 -17L8 -2H13')+
 path('M-11 -35Q0 -43 11 -35L14 -13H-14Z',coat)+path('M-10 -33L-17 -20M11 -33L17 -20')+
 dot(0,-47,13,skin)+dot(-4,-46,1,ink)+dot(5,-46,1,ink)+
 path('M-13 -45Q-19 -66 4 -61Q15 -60 14 -47L7 -54Q0 -49 -13 -50Z','#64493e')
 if(hat==='cap')s+=path('M-15 -54Q-12 -75 11 -62L15 -54H21V-51H-15Z',red)
 if(hat==='bow')s+=path('M-5 -59L-17 -66V-54L-5 -59L5 -54V-66Z',gold)
 if(hat==='top')s+=rect(-11,-73,22,20,ink)+rect(-18,-56,36,5,ink)
 if(hat==='scarf')s+=path('M-12 -39H13V-32H5L9 -16H0L-3 -32H-12Z',red)
 if(hat==='stripe')s+=rect(-12,-31,24,6,cream)+rect(-13,-21,26,6,cream)
 return s+group(20,-1,item)
}
const musician=person(blue,'bow')
const suspect=person(gold,'cap')
const victim=person(green,'top',bag)
const courier=person(blue,'scarf')
const crowd=[[121,243],[367,332],[687,241],[1030,245],[1120,334],[154,544],[374,568],[554,523],[709,431],[845,558],[1140,570],[312,651],[677,657],[1098,747],[413,800],[945,329],[503,332],[54,338],[1154,609],[771,331]]
function scene(t){
 const colors=[red,green,gold,blue,'#b17baa',cream]
 let s=base
 crowd.forEach(([x,y],i)=>{
  s+=group(x+((i%3)-1)*t*18,y,person(i===8?green:colors[i%6],['stripe','bow','','cap','top'][i%5],'',i%3?'#ffd3ac':'#b57650'))
 })
 const scenes=[
  [[570,247,musician],[611,245,violin],[746,259,suspect],[1060,543,victim],[970,550,courier],[235,543,person(red,'stripe')]],
  [[566,241,musician],[519,488,person(gold,'cap',violin)],[310,546,person(gold,'stripe')],[470,658,victim],[515,658,courier],[576,646,person(red,'stripe')]],
  [[652,319,musician],[214,556,suspect],[129,643,violin],[476,648,'<g transform="rotate(90)">'+person(green,'top')+'</g>'],[1089,251,person(blue,'scarf',bag)],[567,648,person(red,'stripe')]]
 ]
 for(const [x,y,art] of scenes[t])s+=group(x,y,art)
 return '<g stroke="#263c42" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+s+'</g>'
}

