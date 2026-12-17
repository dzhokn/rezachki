// Offline, time-based cutaways. Each frame is also a seekable still.
const films = (() => {
const ink='#193d3b', blue='#09679a', red='#ad351d', gold='#ffb51c', pale='#e6f4f4'
const metal='url(#steel)', rubber='url(#rubber)', orange='url(#paint)', oil='url(#oil)', fuel='url(#fuel)', wood='url(#wood)'
const gradients={steel:['#788b93','#eff6fa','#a8bec6','#526771'],rubber:['#122226','#526269','#27373d','#101e23'],paint:['#ffbb63','#ff7928','#d74b0e'],oil:['#ffda48','#ee8b05'],fuel:['#59d6ee','#0586b6'],wood:['#975530','#f4be78','#a66739']}
const defs=Object.entries(gradients).map(([id,colors])=>`<linearGradient id="${id}" ${['oil','fuel','paint'].includes(id)?'x2="0" y2="1"':''}>${colors.map((c,j)=>`<stop offset="${j/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`).join('')
const path=(d,f='none',s=ink,w=1.6,extra='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${extra}/>`
const box=(x,y,w,h,f,r=3,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}"/>`
const dot=(x,y,r,f,s=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}"/>`
const group=(transform,body)=>`<g transform="${transform}">${body}</g>`
const label=(x,y,t,c=ink,size=14)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle" font-weight="700">${t}</text>`
const repeat=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
const range=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)))
const flow=(d,t,c=blue,w=3)=>path(d,'none',c,w,`stroke-dasharray="9 9" stroke-dashoffset="${-180*t}"`)
const arrow=(x,y,X,Y,c=red)=>path(`M${x} ${y}L${X} ${Y}`,'none',c,2.5)+group(`translate(${X} ${Y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})`,path('M0 0L-8 -4V4Z',c,c))
const tau=Math.PI*2
const bolt=(x,y,r=5)=>dot(x,y,r,metal)+path(`M${x-r/2} ${y+2}l${r} -4`)
const wheel=(x,y,r,t)=>group(`translate(${x} ${y}) rotate(${360*t})`,dot(0,0,r,rubber)+repeat(10,k=>group('rotate('+36*k+')',path(`M0 -5L-5 ${5-r}l7 -1L4 -5Z`,metal)))+bolt(0,0,6))

function engine(t,i){
 const a=t*tau, dx=21*Math.sin(a), crank=151+21*Math.cos(a)
 const pin=crank-Math.sqrt(68**2-dx**2), top=pin-14
 const hot=t>.49&&t<.84
 let art=dot(174,151,35,metal)+dot(174,151,30,rubber)
 art+=repeat(8,k=>box(119,29+10*k,110,6,metal))
 art+=box(136,23,76,114,metal,7)+box(144,31,60,101,'#304448')
 art+=box(145,32,58,top-32,hot?orange:fuel,0)
 art+=box(167,5,14,24,'white')+repeat(3,k=>box(165,7+5*k,18,3,'white'))+box(163,22,22,9,metal)
 art+=dot(174,151,24,metal)+dot(174,151,8,rubber)
 let rod=`M174 ${pin}L${174+dx} ${crank}`
 art+=path(rod,'none',ink,15)+path(rod,'none','#d5dfe2',11)+bolt(174+dx,crank,7)
 art+=box(145,top,58,30,metal)+repeat(2,k=>box(145,top+4+k*5,58,2,rubber))+bolt(174,pin,6)
 art+=wheel(54,69,32,t*2)+repeat(4,k=>flow(`M83 ${42+k*17}Q102 ${38+k*20} 133 ${37+k*20}`,t))
 art+=label(53,121,'вентилатор',blue)+label(52,142,'въздух →',blue)
 art+=label(55,23,'цилиндър')+path('M94 20L139 29')
 if(Math.abs(t-.5)<.055)art+=path('M173 31l-6 10 10 -3 -5 9','none','#ffef75',3)
 art+=label(285,26,'ребра')+path('M256 30L226 42')+label(291,78,'бутало')+arrow(250,74,201,pin)
 art+=label(283,151,'колянов')+label(283,168,'вал')+path('M249 155H207')
 if(i===9)art+=path('M145 145l-9 5 6 6-10 5','none',red,5)+flow(t<.5?'M52 165L147 153':'M147 153L52 165',t,red,5)+label(81,188,'пропуск',red)
 else art+=arrow(221,t<.5?120:75,221,t<.5?75:120)
 return [art,i===9?(t<.5?'При ход нагоре през пропуска влиза въздух.':'При ход надолу картерът губи налягане.'):i===62?'Вентилаторът насочва въздух между ребрата на цилиндъра.':t<.49?'1 · Буталото се изкачва и сгъстява сместа.':t<.58?'Искрата запалва сгъстената смес.':'2 · Газовете тласкат буталото надолу. Валът завършва един оборот.']
}

function pour(x,y,c,side=1){
 return group(`translate(${x} ${y}) scale(${side} 1)`,path('M0 0L18 -8H36L48 -21H83Q89 -21 89 -15V-2Q89 4 83 4H51L41 6H21L3 7Z',c)+box(2,-2,7,10,rubber)+box(58,-18,23,6,'#ffffff88',2,'none')+repeat(5,k=>path('M'+(54+6*k)+' -1v4')))
}
function mix(t){
 const step=[.22,.39,.53,.78].filter(n=>t>=n).length
 const shaking=step===2||step===4
 const h=35*range(t,0,.22)+2*range(t,.22,.39)+35*range(t,.53,.78)
 let can=path('M125 83V67H156V81H204L233 105V176Q233 184 225 184H117Q109 184 109 176V101Z','#d4e5e9',ink,2)
 can+=path('M170 81V66Q170 61 176 61H206L226 85','none',ink,7)
 can+=box(113,180-h,116,h,step<2?oil:fuel,3,'none')
 if(step===1)can+=box(114,180-h,114,2,'#be3a23',1,'none')
 can+=repeat(5,k=>path(`M114 ${108+17*k}h12`))+box(134,117,79,31,'#f8faf2',5)+label(173,139,'50 : 1',ink,21)
 can+=path('M119 107V97L127 87H153M119 174H219','none','#ffffffbb',3)
 if(shaking)can+=box(121,63,39,12,rubber)
 else can+=path(`M140 50V${179-h}`,'none',step===1?'#bd432d':'#ed9a16',step===1?4:7)+(step===1?
   group('translate(140 49) rotate(-23)',path('M0 0L9 -12H53V12H12Z','#f4fafa')+box(11,-9,40*(1-range(t,.22,.39)),18,'#c3432d',1,'none')+repeat(5,k=>path('M'+(12+k*9)+' -12v6'))):
   pour(144,51,oil,-1))
 const art=label(73,19,'1 л бензин',ink,16)+label(260,19,'20 мл масло 2Т',red,16)+group(`rotate(${shaking?7*Math.sin(t*tau*12):0} 170 127)`,can)+label(285,123,'смес за')+label(289,141,'двигателя')
 return [art,['В чист съд за гориво налей половината бензин (500 мл).','Добави всичките 20 мл двутактово масло.','Затвори съда и разклати.','Долей останалите 500 мл бензин.','Затвори и разклати отново. Този пример е за съотношение 50 към 1.'][step]]
}

function tank(x,y,w,h,p,c){
 return box(x+w/2-11,y-10,22,13,metal)+box(x,y,w,h,'#eef6ee',8)+box(x+3,y+3+(h-6)*(1-p),w-6,(h-6)*p,c,5,'none')+box(x+7,y+6,4,h-13,'#ffffff88',2,'none')
}
function fill(t){
 let art=path('M74 98L131 59H182L195 88Z',rubber)+path('M180 94L201 62H211L213 93Z',rubber)+path('M103 89L56 98L49 111H81Z',orange)+path('M102 95H33L12 150Q10 164 30 164H100','none',rubber,14)+box(77,82,179,93,orange,16)+box(248,112,89,37,metal,18)+path('M259 110H315Q339 110 339 131T315 151H259','none',rubber,5,'stroke-dasharray="5 3"')
 art+=box(143,76,43,96,rubber,9)+bolt(84,166,4)+bolt(249,164,4)+path('M94 169H136M194 169H239','none','#ffac54',2)+repeat(7,k=>box(148,85+k*10,33,5,metal))+bolt(165,161)
 const second=t>=.5
 for(const [x,p,c,active] of [[218,range(t,0,.41),oil,!second],[110,range(t,.5,.91),fuel,second]]){
  art+=tank(x-27,89,54,76,p,c)
  if(active&&p<1){
   // A vertical stroke has no bounding-box width for an SVG gradient.
   const stream='M'+x+' 53V'+(164-p*70)
   art+=path(stream,'none',second?'#129fc6':'#eda10b',7)+flow(stream,t,'#ffffffaa',2)
   art+=pour(x+(second?4:-4),51,c,second?-1:1)
  }
  else art+=box(x-16,73,32,12,rubber)
 }
 art+=label(94,21,'② Горивна смес',blue)+label(253,21,'① Верижно масло')+label(295,135,'шина')+label(168,195,'Схематичен разрез · спрян и охладен трион',ink,13)
 return [art,second?'2 · Налей готовата горивна смес в другия резервоар и затвори капачката.':'1 · Напълни отделния резервоар за верижно масло и го затвори.']
}

function chain(t,i){
 const phase=t<.5?t:t-.5
 const brake=i===63, stop=brake&&phase>.22
 const time=brake?Math.min(phase,.22):t
 const loop='M136 83H290a28 28 0 0 1 0 56H136a28 28 0 0 1 0-56Z'
 let art=box(8,68,158,99,orange,18)+box(108,83,210,56,metal,28)+dot(290,111,21,metal)+bolt(290,111,7)+wheel(136,111,27,time*2)
 art+=path(loop,'none',ink,11)+path(loop,'none','#c1cccd',8,`stroke-dasharray="12 3.125" stroke-dashoffset="${-363*time}"`)+path(loop,'none',ink,3,`stroke-dasharray="1 14.125" stroke-dashoffset="${-363*time}"`)
 art+=repeat(8,k=>{
  const offset=(k*38+363*time)%304
  const upper=offset<152
  return group(`translate(${upper?136+offset:440-offset} ${upper?78:144}) rotate(${upper?0:180})`,path('M-7 0L-3 -6H7L5 0Z',metal))
 })
 if(brake){
  art+=group('rotate('+(22*range(phase,.12,.22))+' 109 72)',path('M109 72L85 15H110L121 72Z',rubber))+bolt(110,72)
  art+=dot(136,111,stop?26:33,'none',stop?red:ink)+label(223,117,stop?'СТОП':'движение',stop?red:ink,15)+arrow(128,26,164,26)+label(247,31,t<.5?'ръчно':'по инерция')
  return [art,t<.22?'Ръчно задействане · предпазителят се измества напред.':t<.5?'Лентата стяга барабана и веригата спира.':'Инерцията също може да задейства спирачката при откат.']
 }
 art+=tank(15,86,52,71,.94-.35*t,oil)+label(45,48,'масло')+arrow(45,54,45,79)
 const route='M44 145H85V100Q85 63 125 63H169V90H290a21 21 0 0 1 0 42H174'
 art+=path(route,'none',ink,9)+path(route,'none',gold,6)+flow(route,t,'#fffada',3)+wheel(85,145,16,t*3)
 art+=dot(169,90,5,gold)+label(95,189,'помпа')+path('M92 174L86 161')+label(185,30,'отвор')+arrow(186,36,170,82)+label(246,117,'канал')+arrow(243,104,243,92)+arrow(208,58,293,58,blue)+label(265,45,'верига',blue)
 return [art,i===42?'За работа избери одобрено масло за шина и верига. То остава по звената.':t<.4?'При рязане помпата черпи масло от отделния резервоар.':'Маслото преминава през отвора. Движещите се звена го разнасят по шината.']
}

function ignition(t,i){
 let art=wheel(65,108,49,t)+group('rotate('+360*t+' 65 108)',box(53,61,24,12,orange))
 art+=box(120,74,40,70,rubber)+repeat(9,k=>box(116,83+6*k,48,4,orange))
 let wire='M140 80V52Q140 34 162 34H256V60'
 art+=path(wire,'none',ink,9)+flow(wire,t,gold)
 art+=box(241,45,30,27,rubber)+box(245,71,22,44,'white')+repeat(5,k=>box(241,74+k*6,30,4,'white'))+box(236,111,40,15,metal)+box(244,126,24,22,metal)+box(253,148,6,9,metal)+path('M266 147V168H253','none',ink,5)
 if(t>.18&&t<.33)art+=path('M256 155l-6 7 11 -2 -6 6','none',blue,3)
 art+=label(77,184,'маховик')+label(144,162,'модул')+label(194,21,'кабел')+label(300,94,'свещ')+label(211,185,'искра',blue)+arrow(220,173,246,161,blue)
 return [art,i===6?'Магнитът минава край модула. Електрониката определя момента на искрата.':'Магнетът създава високо напрежение. Кабелът го отвежда до свещта.']
}
function machine(t,i){
 let p=range(t,.08,.75), warm=i===4
 let shake=Math.sin(t*tau*6)
 let y=warm?0:shake*6
 let art=group('translate(0 '+y+')',box(55,87,177,89,orange,14)+wheel(107,130,38,t*2)+repeat(6,k=>box(157,100+k*11,58,6,rubber)))
 if(warm){
  art+=box(269,33,20,121,'white',10)+box(274,134-80*p,10,20+80*p,p<.6?blue:red)+dot(279,155,17,p<.6?blue:red)+repeat(6,k=>path('M291 '+(44+17*k)+'h12'))
  art+=label(141,40,p<1?'загряване':'работна температура',p<1?blue:red,16)+label(140,67,p<1?'студен старт':'стабилна работа')
  return [art,p<1?'При студен старт двигателят има нужда от по-богата смес.':'В сервиза оценяват карбуратора след загряване.']
 }
 art+=group('translate(0 '+shake+')',path('M25 129V42Q25 30 39 30H241Q257 30 257 48V115','none',rubber,16)+label(141,16,'ръкохватка'))
 art+=box(73,39,34,48+y,rubber,7)+repeat(3,k=>box(68,44+k*(16+y/3),44,6,rubber))
 art+=path('M200 38'+repeat(6,()=>`l-26 ${(49+y)/12} 26 ${(49+y)/12}`),'none',ink,4)
 art+=label(300,58,'пружина')+path('M265 60H205')+label(294,157,'тампон')+path('M265 146L240 79H110')
 return [art,'Моторът трепти повече от ръкохватката. Гумата и пружината поемат част от движението.']
}

function trees(t,i){
 const tree=(x,y,a,w)=>group(`translate(${x} ${y}) rotate(${a})`,path(`M${-w} 0L-4 -139H4L${w} 0Z`,wood)+repeat(3,k=>path(`M0 ${-171+22*k}l${-26-6*k} 48h${52+12*k}Z`,['#407c5b','#276949','#185745'][k])))
 let art=path('M0 173Q173 164 340 173V200H0Z','#c6dcc1','none')
 if(i===28){
  art+=tree(161,174,17,20)+tree(149,173,-19,10)+path('M125 179Q143 151 161 164L194 179',wood)
  art+=label(46,114,'по-тънко')+arrow(77,119,125,124)+label(265,110,'по-дебело')+arrow(245,118,187,130)
  const focus=ease(t,.35,.64)
  art+=path('M145 169L114 79M163 169L191 79','none','#ffda4880',6,`stroke-dasharray="96" stroke-dashoffset="${96*(1-ease(t,0,.33))}"`)
  art+=move(127+50*focus,136+21*Math.sin(Math.PI*focus),dot(0,0,13,orange)+label(0,5,t<.5?'1':'2','white',16))
  return [art,t<.5?'По ключа първо е по-тънкото или загнило стъбло.':'Общата основа свързва двете стъбла. Рискът се оценява от специалист.']
 }
 if(i===66){
  art+=box(122,40,25,135,wood)+path('M122 44l9 -21 4 20 8 -17 5 18 42 73 -15 7 -39 -81',wood)+path('M181 118l-18 25 25 -4 23 -19 -23 -25Z','#306748')
  art+=label(64,20,'пречупване')+arrow(91,26,125,36)+label(251,77,'висящ връх')+arrow(226,85,180,99)
 }else{
  art+=tree(230,173,0,13)+tree(98,175,48,13)+label(89,25,'задържана корона')+arrow(137,32,193,65)
 }
 const zone=range(t,.12,.65)
 art+=path(`M${119-79*zone} 166H${239+61*zone}L240 124H116Z`,'#ce411b33',red,2,'stroke-dasharray="6 4"')
 art+=dot(65,133,18+3*Math.sin(t*tau),red)+box(53,130,24,6,'white',1,'none')+label(170,192,'Не влизай под короната',red)
 return [art,i===52?'Не режи стъблото на части и не премахвай опората. Изолирай зоната.':i===66?'Върхът все още е свързан със стъблото. Само специализиран екип може да се намеси.':'Спри работа веднага. Дръж хората настрана и уведоми ръководителя.']
}

function timber(t,i){
 let p=range(t,0,.7)
 if(i===37){
  let x=43+73*p
  let art=dot(115,100,86,wood)+repeat(6,k=>dot(115,100,10+k*13,'none','#935325'))+dot(115,100,24,'#ffec92aa',red)
  art+=box(12,95,x-12,10,metal)+arrow(18,76,x,76,blue)+label(258,86,'централна',red)+label(258,104,'зона',red)+arrow(213,101,139,101)
  return [art,'Поглед отгоре · учебният ключ посочва момента, когато прорезът навлезе в централната зона.']
 }
 let art=repeat(2,k=>group('translate('+(82+169*k)+' 154) skewX('+(k?-14:0)+')',path(`M-43 0V-133H43V${-61-20*k*p}L${20-20*k*p} -38H43V0Z`,wood)+arrow(42,-25,20-20*k*p,-25)))
 art+=label(82,181,'отвесно')+label(251,181,'с наклон')+path('M289 116V72','none',red,1,'stroke-dasharray="4 4"')
 return [art,'Сравни дълбочините по учебния ключ. Наклонено дърво може да се разцепи и изисква специалист.']
}

function filing(t,i){
 const disk=i===58
 let art=disk?dot(101,107,70,metal)+repeat(16,k=>group('rotate('+22.5*k+' 101 107)',path('M83 40l18 -15 8 15Z',metal)))+dot(101,107,16,pale):path('M28 148L147 67H273L170 151Z',metal)+path('M28 148L147 67H180L61 148Z',orange)
 if(disk){
  art+=path('M101 25H313M101 25L313 81','none',blue,2)+path('M240 25A139 139 0 0 1 235 61','none',red,3)+label(292,113,'15°',red,18)+arrow(286,96,244,54)
  art+=group('rotate('+15*range(t,.1,.7)+' 101 25)',path('M101 25H307','none',red,3))+label(246,128,'циркулярен')+label(246,147,'трион')
 }else{
  art+=group('translate('+(109+17*Math.sin(t*tau))+' '+(106-11*Math.sin(t*tau))+') rotate(-34)',box(-69,-19,150,18,metal)+repeat(26,k=>path('M'+(-65+5*k)+' -17l6 14','none','#496067',1))+box(81,-15,17,10,metal)+box(96,-21,38,22,rubber,9))
  art+=label(70,35,'плоска пила')+arrow(67,41,95,84)+label(238,180,'секторен нож')+arrow(219,164,188,139)
 }
 return [art,disk?'15° е отговорът за диска в теста. За заточване следвай ръководството на диска.':'Широката страна на пилата ляга по плоската фаска на ножа.']
}
function timeSheet(t){
 let minutes=60*t, angle=t*tau
 let art=dot(98,100,81,'white')+path('M98 100V24A76 76 0 1 1 22 100Z','#a8e1cd')+path('M98 100H22A76 76 0 0 1 98 24Z','#ffd68a')
 art+=repeat(12,k=>group('rotate('+30*k+' 98 100)',path('M98 26v8')))+arrow(98,100,98+60*Math.sin(angle),100-60*Math.cos(angle))+dot(98,100,5,ink)
 art+=label(252,53,'45 мин работа',ink,16)+label(251,89,'15 мин почивка','#8e4600',16)+label(251,138,'с машината')+label(251,164,'3½–4 ч на ден',ink,17)
 return [art,minutes<45?'Пример от курса · броят се минутите работа с машината.':'Почивката е извън времето за работа с триона.']
}

function glove(t){
 let art=group('translate(0 '+(12*(1-range(t,0,.6)))+')',path('M112 173L96 124L58 87Q48 62 70 68L99 89L89 33Q91 13 109 26L122 74L119 18Q128 1 141 17L147 71L152 21Q165 6 174 24L172 78L183 41Q198 28 204 47L197 126L181 174Z',wood)+path('M112 104Q132 76 185 92L174 143H121Z','#784e34','#ffdf9a',2,'stroke-dasharray="4 4"')+box(104,151,87,31,rubber)+box(111,157,58,16,orange))
 art+=label(263,48,'кожа')+arrow(242,54,204,62)+label(269,122,'подсилена')+label(269,140,'длан')+arrow(223,115,171,111)
 return [art,'Защитната кожа помага за захвата и предпазва от ожулвания. Пази ръцете далеч от веригата.']
}
function documents(t){
 let art=repeat(2,k=>group('translate(22 '+(13+k*93)+')',box(0,0,58,76,'white')+repeat(4,j=>box(9,11+j*8,40,3,'#9cb7b3',1,'none'))+dot(40,56,12,t>k*.43?'#167150':pale)+(t>k*.43?path('M33 55l5 6 9 -10','none','white',3):'')+label(144,32,k?'подготвителен':'основно')+label(144,50,k?'курс':'образование')+path('M207 38h21v'+(k?-46:47),'none',t>k*.43?ink:'#9cb7b3',3)))
 art+=arrow(251,98,275,98,ink)+dot(304,98,30,t>.7?'#157357':pale)+label(304,103,'изпит',t>.7?'white':ink)
 return [art,'За този тест са нужни и двете условия. Учебният център потвърждава актуалните изисквания.']
}

function plug(t,i){
 let art=box(64,8,105,56,metal,4)+repeat(6,k=>box(58,9+9*k,117,6,metal))
 art+=box(99,64,42,29,'white',4)+box(109,93,22,22,metal)
 art+=path('M74 65V125Q74 147 91 147H142','none',ink,18)+path('M74 65V125Q74 147 91 147H142','none','#acbfc6',13)
 art+=label(250,44,'свещ')+path('M220 39L174 33')+label(245,91,'електроди')+path('M203 89L132 104M203 93L144 147')
 if(i===70){
  if(t<.5){
   const arc=7*Math.sin(t*tau*9)
   art+=dot(120,127,18+arc,'#ffd44a66','none')+path(`M122 114L${112+arc} 125L${128-arc} 124L119 140`,'none',blue,3)
  }else art+=path('M110 119l19 17M129 119l-19 17','none',red,3,`stroke-dasharray="26" stroke-dashoffset="${26*(1-ease(t,.5,.75))}"`)
  art+=label(233,167,t<.5?'има искра':'няма искра',t<.5?blue:red,17)
  return [art,t<.5?'Искрата между електродите запалва сместа.':'При повредена свещ искрата липсва. Двигателят не пали.']
 }
 const x=164-61*range(t,.08,.72)
 art+=box(x,117,173,20,metal)+bolt(x+147,127)+label(215,176,i===7?'0,5 мм по ключа':'месечна проверка',blue,16)
 return [art,i===7?'Пластината с известна дебелина показва разстоянието между електродите.':'При проверката в сервиза се следят чистотата и разстоянието между електродите.']
}

function kickback(t){
 let p=range(t,.35,.72)
 let art=dot(294,118,36,wood)+dot(294,118,24,'none','#935325')+dot(294,118,12,'none','#935325')
 art+=group('translate('+(-43+43*range(t,0,.35))+' 0) rotate('+(-30*p)+' 62 148)',
 box(20,120,244,56,metal,28)+path('M45 120H236a28 28 0 0 1 0 56H45','none',rubber,8,'stroke-dasharray="7 2"')+path('M236 120a28 28 0 0 1 28 28','none',red,9)+bolt(236,148,9)+box(7,106,72,81,orange,12))
 art+=label(94,24,'откат нагоре и назад',red)+path('M181 98Q176 66 138 53','none',red,3)+arrow(141,54,130,50)
 return [art,'Докосването на клон с червения сектор може да завърти шината рязко нагоре и назад.']
}

function log(t){
 const p=ease(t,.24,.68)
 let art=path('M10 159H330','none',ink,3)
 art+=repeat(3,k=>box([26,125,285][k],92,23,66,wood))
 const section=w=>box(0,43,w,49,wood,3)+repeat(4,k=>path('M7 '+(52+k*10)+'h'+(w-14),'none','#a76435',1))
 art+=move(12,0,section(151))
 art+=rotate(285,92,-22*p,move(165+20*p,0,section(148)))
 art+=label(73,24,'две опори')+label(245,24,'един отрязък пада')+arrow(211,28,211,41+29*p)
 if(p>.05){
  art+=path(`M163 43V92L${165+20*p} ${92+42*p}L${165+10*p} ${43+47*p}Z`,'#ffb34277','none')
  art+=path(`M163 94V43L${165+20*p} ${92+42*p}`,'none',red,2.6)
  art+=label(105,119,'V',red,18)+arrow(118,116,166,86,red)
 }
 art+=label(169,184,'Отваряне откъм опъна',red)
 if(t>.72){
  art=label(170,21,'Два профила на ряза по чл. 140')+
   box(12,62,149,67,wood)+box(180,62,149,67,wood)+
   path('M70 62L104 129M244 62V95H266V129','none',blue,5)+
   label(86,158,'кос')+label(254,158,'стъпаловиден')
 }
 return [art,t<.25?'Лявата част ще остане на две опори. След разделянето десният край при прореза ще падне.':t<.72?'Разтеглените долни влакна се раздалечават. Червеното V показва отвора при движение.':'Синьото показва формата на ряза. V-образният отвор от предишния кадър е следствие от движението.']
}

function hinge(t,i){
 let wedge=i===49
 let art=dot(115,106,78,wood)+repeat(5,k=>dot(115,106,12+k*13,'none','#9c6238'))
 art+=path('M40 95H190V112L40 '+(112+(wedge?14*range(t,0,.7):0))+'Z',blue)
 art+=arrow(115,90,115,54-45*range(t,0,.7),ink)+label(71,20,'цел')
 if(wedge)art+=arrow(132,82,208,27)+label(265,30,'наклон',red)
 art+=label(264,107,wedge?'по-широка':'еднаква',blue)+label(262,126,wedge?'вляво':'ширина',blue)
 art+=path('M211 130L158 157H77L58 132','none',blue)
 return [art,wedge?'При наклон надясно учебната схема показва повече запазени влакна вляво.':'Без страничен наклон ивицата има еднаква ширина от двата края.']
}

// Smooth travel between two keyframes, with a hold at each end.
function ease(t,a,b){
 const p=range(t,a,b)
 return p*p*(3-2*p)
}
const rotate=(x,y,a,body)=>group(`rotate(${a} ${x} ${y})`,body)
const move=(x,y,body)=>group(`translate(${x} ${y})`,body)
const dash=(d,c=blue)=>path(d,'none',c,1.5,'stroke-dasharray="4 4"')
const marker=(x,y,n,c=ink)=>dot(x,y,11,c,'white')+label(x,y+5,n,'white',13)

function carburetor(t,i){
 const cold=i===5, opening=cold?0:ease(t,.32,.61), high=opening>.5
 const closed=cold?ease(t,.15,.45):0
 const throat='M12 61H99Q134 61 155 79H190Q213 61 250 61H328V133H250Q213 133 190 115H155Q134 133 99 133H12Z'
 let art=box(26,44,288,107,metal,12)+throatBolts()+path(throat,'#d7f4ff')
 function throatBolts(){return [35,304].map(x=>bolt(x,52)+bolt(x,142)).join('')}
 // The air stream narrows around the choke. Fuel enters at the venturi.
 const air=cold?1-closed*.8:.42+.58*opening
 art+=repeat(5,k=>{
  const y=69+14*k
  let d=`M5 ${y}H72`
  if(k===0||k===4||air>.65)d+=`H100Q130 ${y} 155 ${83+k*7}H190Q219 ${y} 250 ${y}H334`
  return flow(d,t*(1+air),blue,2.4)
 })
 const valve=(x,angle,color)=>rotate(x,97,angle,box(x-34,93,68,8,color,3)+bolt(x,97,7))
 art+=valve(81,-90*closed,cold?orange:metal)+valve(258,-61+56*opening,cold?metal:orange)
 // Keep both passages in place as their relative contributions change.
 for(const [jet,strength] of cold?[[172,1]]:[[172,opening],[281,1-.87*opening]]){
  art+=box(jet-7,109,14,39,metal)+box(jet-4,109,8,39,oil)
  art+=`<g opacity="${strength}">`+flow(`M${jet} 145V111`,t,'white',2)+repeat(jet===172?13:7,k=>{
   const f=(t*3+k/(jet===172?13:7))%1
   return dot(jet+(318-jet)*f,109-13*Math.sin(f*3.1)+Math.sin(k*17+f*7)*f*17,1.9+closed*1.3,'#cd6400','none')
  })+'</g>'
 }
 art+=label(80,20,'смукач',cold?red:ink,16)+path('M81 25V53')+label(258,20,'дросел')+path('M258 25V53')
 if(cold){
  art+=label(80,176,closed===1?'затворен':closed?'затваря се':'отворен',red,16)+label(233,176,'гориво',ink)+arrow(204,171,173,149)
  return [art,t<.22?'Въздухът влиза отляво. Оранжевата клапа е смукачът.':t<.58?'При студен старт смукачът се затваря и ограничава въздуха.':'В сместа има по-голям дял гориво. Така студеният двигател пали по-лесно.']
 }
 const x=high?172:281
 art+=box(157,148,139,20,oil)
 art+=marker(172,181,'H',high?red:ink)+marker(281,181,'L',high?ink:red)
 art+=arrow(x+(high?-45:45),181,x+(high?-14:14),181)
 art+=label(70,174,high?'високи':'ниски',blue)+label(70,190,'обороти',blue)
 return [art,t<.32?'L · При малко отворен дросел горивото влиза край ръба му.':t<.61?'Спусъкът отваря оранжевия дросел. Към двигателя преминава повече смес.':'H · При силен поток главният канал е водещ. Двата канала имат и общ работен диапазон.']
}

function membranes(t){
 const pulse=Math.sin(t*tau*3), lift=ease(t,.28,.54)-ease(t,.72,.92)
 let art=box(34,26,272,149,metal,14)+box(64,39,139,49,pale)+box(97,115,171,48,oil)
 art+=path(`M64 65Q133 ${65+27*pulse} 203 65V88H64Z`,oil)
 art+=path(`M64 65Q133 ${65+27*pulse} 203 65`,'none',blue,5)
 art+=path('M10 78H64M204 78H247V118','none',ink,10)+flow('M10 78H64M204 78H247V118',t,gold,6)
 art+=path(`M97 160Q185 ${160-30*lift} 268 160`,'none',red,5)
 art+=rotate(215,138,20*lift,path('M181 156L215 138H247','none',ink,5))+bolt(215,138)
 art+=box(241,114+10*lift,12,24,metal)+marker(49,51,4,blue)+marker(78,154,13,red)
 art+=label(133,18,'помпена мембрана',blue)+label(183,194,'дозираща мембрана',red)+label(278,100,'игла')+arrow(272,105,254,119)
 return [art,t<.4?'№4 се огъва при промяна на налягането и изпомпва горивото.':t<.73?'№13 повдига лостчето. Иглата отваря път за още гориво.':'При напълване иглата затваря входа. Двете мембрани имат различни задачи.']
}

function clutch(t,i){
 const failed=i===12, bearing=i===55
 const engaged=bearing?0:failed?1:ease(t,.25,.49)
 const turn=360*(t+2*Math.max(0,t-.49))
 const drum=bearing?0:failed?t*360:Math.max(0,t-.49)*1080
 let art=dot(99,99,82,rubber)+dot(99,99,73,metal)+dot(99,99,63,'#e1ecea')
 art+=rotate(99,99,drum,repeat(8,k=>rotate(99,99,45*k,bolt(99,22,4)))+box(92,17,14,17,gold))
 if(bearing){
  art+=dot(99,99,58,rubber)+dot(99,99,32,metal)+rotate(99,99,turn,bolt(99,99,16))
  art+=rotate(99,99,110*t,repeat(14,k=>rotate(99,99,360*k/14,dot(99,54,10,metal)+dot(99,51,2,'white'))))
  art+=label(251,45,'ролки')+arrow(218,48,142,71)+label(248,99,'вал')+arrow(215,96,123,96)+label(249,152,'барабан')+arrow(206,147,166,135)
  return [art,t<.5?'Ролките позволяват на вала да се върти при неподвижен барабан.':'В теста лагерът се смазва с грес веднъж седмично. Провери ръководството на модела.']
 }
 const r=43+19*engaged
 let parts=dot(99,99,25,metal)+bolt(99,99,13)
 parts+=repeat(2,k=>rotate(99,99,k*180,path(`M${99-r*.91} ${99-r*.405}A${r} ${r} 0 0 1 ${99+r*.91} ${99-r*.405}L123 86Q99 59 75 86Z`,orange)))
 parts+=repeat(2,k=>move(65+k*68,99,failed&&!k?path('M0 -21V-9L7 -7M-6 7L0 9V21','none',red,4):path('M0 -20'+repeat(5,()=> 'l-4 2 8 4 -4 2'),'none',ink,3)))
 art+=rotate(99,99,turn,parts)
 art+=label(257,42,failed?'скъсана пружина':'челюсти',failed?red:ink)
 if(failed)art+=rotate(99,99,turn,dot(65,99,12,'none',red))
 else art+=arrow(210,48,147,75)
 art+=label(257,98,failed?'опасност':engaged===1?'включен':'изключен',failed?red:blue,16)
 art+=label(258,143,'барабан')+arrow(211,140,165,136)+label(252,177,engaged===1?'върти се':'стои',ink,16)
 if(failed)return [art,'Скъсаната пружина може да остави челюстта в контакт. При пълзяща верига спри двигателя.']
 return [art,t<.4?'Валът се върти. Челюстите са прибрани и жълтият белег на барабана стои.':i===13?'Включване при 30–40% от номиналните обороти според теста. Стойността зависи от модела.':i===71?'Челюстите притискат барабана автоматично. Контактът е сух, без масло.':'При повишаване на оборотите челюстите се разтварят и завъртат барабана.']
}

function rail(t,i){
 const idle=i===18
 let art=''
 for(let k=0;k<2;k++){
  const y=49+92*k
  const sag=!idle&&k?25*ease(t,.15,.7):0
  const d=`M65 ${y-17}H281a17 17 0 0 1 0 34Q173 ${y+17+2*sag} 65 ${y+17}a17 17 0 0 1 0 -34Z`
  art+=box(48,y-17,250,34,metal,17)+bolt(280,y,9)+path(d,'none',rubber,8)
  const offset=idle&&k?-85*t:0
  art+=path(d,'none','#c4d2d7',6,`stroke-dasharray="10 3" stroke-dashoffset="${offset}"`)
  art+=box(13,y-25,63,52,orange,9)+repeat(4,n=>box(23,y-17+n*9,28,5,rubber))+bolt(64,y,6)
  if(idle)art+=box(102-offset,y-21,11,8,gold)+path(`M101 ${y-31}h13l-6 8Z`,blue)
  art+=label(177,y+5,k?(idle?'опасно пълзене':'провисване'):(idle?'неподвижна':'без провисване'),k?red:ink)
  if(!idle&&k)art+=dash('M79 158H275',red)
 }
 return [art,idle?'Сравни жълтото звено със синята стрелка. На празен ход то трябва да стои неподвижно.':'Долу веригата увисва под шината. Провери опъна при изключен и обезопасен трион според ръководството.']
}

function cutter(t,i){
 const p=ease(t,.1,.76)
 const x=i===61?145+93*p:145
 const y=49+(x-145)*.0875
 const gauge=i===21||i===22
 let art=path(`M23 144V70H59L75 119H${x-25}Q${x+24} 116 ${x} ${y}L289 62V144Z`,metal)
 art+=box(23,130,266,25,metal,12)+bolt(55,142,10)+bolt(259,142,10)
 art+=label(65,180,'ограничител')+label(243,180,'режещ зъб')
 if(i===19||i===46){
  const cx=126,cy=73
  art+=dot(cx,cy,40,'#b3d3de',blue)+repeat(10,k=>rotate(cx,cy,36*k+80*p,path('M126 37V44','none',blue,2)))
  art+=label(cx,78,'пила',blue)+dash('M72 49H185',red)
  if(i===46)art+=path('M68 33H126M68 33V49H95','none',red,2)+label(81,22,'⅕ от диаметъра',red)
  else art+=path('M146 50Q170 110 126 119','none',red,4)+arrow(220,28,155,56)+label(240,20,'предна стена',red)
  return [art,i===46?'Над горната стена остава една пета от диаметъра. При 5 мм това е 1 мм.':'Облата пила следва извивката на предната стена и възстановява режещия ръб.']
 }
 if(gauge){
  art+=dash('M20 49H145')+dash('M22 70H115')
  if(i===22){
   art+=move(0,-38*(1-p),path('M12 41H282V61L145 49H68V70H17Z',orange))
   art+=label(207,26,'шаблон')+arrow(170,28,159,44)
  }else{
   art+=arrow(98,49,98,50+20*p)+label(96,30,'0,65 мм по ключа',red)
  }
  return [art,i===22?'Шаблонът сравнява височината на ограничителя с режещия ръб. Избира се за точната верига.':'Ограничителят е по-нисък от ръба. Разликата определя колко дълбоко захапва зъбът.']
 }
 if(i===20){
  art+=dash('M145 49H314')+rotate(145,49,5*p,path('M145 49H303','none',red,3))+label(231,28,'наклон 5°',red)
  return [art,'Страничен изглед · горната стена се спуска назад от режещия ръб.']
 }
 art+=path('M238 56L235 88','none',red,4)+label(234,25,'отметка',red)+arrow(235,31,238,53)+dash('M145 49L145 118')
 art+=label(87,27,'износване')+arrow(114,34,x,43,blue)
 return [art,'При заточване зъбът се скъсява до отметката. При достигането ѝ веригата е за смяна.']
}

function pitch(t){
 const p=ease(t,.05,.5), half=ease(t,.52,.8)
 let art=box(19,77,302,52,rubber,25)
 art+=repeat(2,k=>move(60+110*k,102,path('M0 -21Q55 -12 110 -21A21 21 0 0 1 110 21Q55 13 0 21A21 21 0 0 1 0 -21Z',metal)))
 art+=repeat(3,k=>{
  const x=60+k*110
  return dot(x,102,13,metal)+dot(x,102,3,red)+dash(`M${x} 44V153`)+label(x,73,k+1)
 })
 art+=path('M60 43H'+(60+220*p),'none',blue,4)+label(170,28,'между първия и третия нит',blue)
 art+=path('M60 153H'+(60+110*half),'none',red,4)+label(115,178,'една стъпка',red)
 return [art,t<.5?'Три последователни нита очертават два интервала.':'Раздели разстоянието на две. При 19,05 мм една стъпка е 9,525 мм.']
}

function notch(t,i){
 const p=ease(t,.08,.72)
 const bark=path('M60 9H260V54L210 104H260V176H60V83H188V78H60Z',wood)
 let art=bark+repeat(8,k=>path(`M${69+19*k} 12l-3 27 4 22M${68+19*k} 116l5 56`,'none','#864c265e',2))
 art+=path('M260 54L210 104H260','none',ink,3)+path('M60 80H188','none',blue,4)
 art+=label(117,67,'основен ряз',ink)+label(291,92,'засек')
 const captions={
  17:'При 40 см диаметър ¼ е 10 см по ключа. Горната граница ⅓ е около 13,3 см.',

  27:'Засекът е отпред. Между него и основния ряз остава непрерязана ивица.',
  39:'Влакната на ивицата се огъват. Те направляват и забавят движението.',


 }
 if(i===17){
  art+=path('M60 139V151M60 145H260M260 139V151','none',ink,2)+label(160,168,'D = 40 см')
  art+=repeat(4,k=>box(60+k*50,118,50,12,k===3?orange:pale,0))
  art+=path('M260 112H'+(260-50*p),'none',red,4)+label(158,112,'¼ D = 10 см')

 }else{
  art+=box(188,78,22,27,'#b93422',1)+label(169,30,'ивица')+arrow(184,36,199,75)
  if(i===39){
   art+=box(98,112,127,81,'#fff6df',14)
   art+=repeat(8,k=>path(`M${115+6*k} 181q0 -32 ${45*p} -58`,'none','#884323',3))
   art+=path('M199 105L184 112')
  }else{
   art+=path('M260 54L210 104H260','none',red,4,`stroke-dasharray="121" stroke-dashoffset="${121*(1-ease(t,0,.4))}"`)
   art+=path('M60 80H'+(60+128*ease(t,.35,.72)),'none',blue,7)
   art+=arrow(188,127,209,127)+label(156,152,'непрерязана дървесина')
  }
 }
 return [art,captions[i]]
}

function escapeMap(t,i){
 let art=dot(170,93,76,'#d7e8d2','none')+dot(170,93,27,wood)+repeat(3,k=>dot(170,93,6+6*k,'none','#865130'))
 const clean=ease(t,.05,.44)
 if(i===25)art+=repeat(8,k=>rotate(170,93,k*45,move(0,clean*42,path('M170 125l-8 17m3 -7l9 5','none','#865130',3*(1-clean)))))
 art+=arrow(170,62,170,9,ink)+label(223,22,'падане')+dash('M170 121V195',red)+label(171,176,'×',red,28)
 const p=ease(t,i===25?.38:.1,.8)
 art+=repeat(2,k=>{
  const dir=k?1:-1
  const x=170+dir*25
  return arrow(x,118,x+dir*(2+59*p),120+59*p,blue)+label(170+dir*119,151,'изход',blue)
 })
 return [art,i===25&&t<.42?'Провери клоните над теб и освободи мястото около стъблото.':'Подготви свободни пътища косо назад, встрани от червената ос.']
}

function slope(t,i){
 const p=ease(t,.1,.8)
 if(i===23){
  let art=repeat(7,k=>path('M10 '+(31+23*k)+'q100 -24 177 0t145 0','none','#8fb69e',2))
  art+=dot(94,41,20,wood)+arrow(94,65,94,172)+label(50,130,'надолу',red)
  art+=arrow(111,55,120+152*p,61+94*p,blue)+label(244,81,'косо',blue,17)
  return [art,'Червеното сочи най-стръмния път надолу. Синята посока пресича склона косо.']
 }
 const x=48+201*p*p
 let art=path('M5 46L253 168H339V199H5Z','#b4cda7')+path('M10 46L253 166H337','none',red,5)
 art+=rotate(x,21+x*.49,620*p*p,dot(x,21+x*.49,23,wood)+dot(x,21+x*.49,14,'none','#7c492c')+path('M'+x+' '+(21+x*.49)+'l13 -13'))
 art+=label(211,37,'плъзгане и търкаляне')+arrow(126,49,241,106)+label(241,190,'край на склона')
 return [art,'Трупът може да продължи да се движи. Опасната зона в задачата стига до края на стръмния склон.']
}

// Side views use a common ground line. Only the arrows on the right of
// the broken tree are seen from above.
function grove(){
 let art=path('M0 129Q80 82 178 122T340 89V200H0Z','#d4e5d6','none')
 art+=repeat(10,k=>move(4+k*37,160,group('scale('+(0.5+.25*Math.cos(k*11))+')',
  path('M-3 0V-29H-36L-16 -57H-28L-9 -90H-17L0 -135L23 -87H13L32 -55H19L37 -29H4V0Z','#afcbbd','none'))))
 return art+path('M0 164Q42 150 102 161T234 160T340 155V200H0Z','#9fbc83','none')+
  repeat(22,k=>path(`M${k*16} 169l-3 -7 5 5 3 -8`,'none','#52714a',1.3))
}
function bough(x,y,angle,length){
 const branch=path('M0 0L'+length+' -5','none','#674629',2.4)+repeat(7,k=>{
  const u=(k+1)/7
  return move(length*u,-5*u,group('rotate('+(k%2?34:-48)+')',
   path('M-2 0Q5 -9 15 0Q7 7 -2 0Z',['#245a3e','#53833e','#729d4a'][k%3],'#315c38',.7)))
 })
 return move(x,y,group('rotate('+angle+')',branch))
}
function sapling(t){
 const tree=path('M136 167Q144 140 144 25H149Q150 145 159 167Z',wood)+
  repeat(7,k=>bough(146,32+9*k,k%2?207: -26,18+k*5))
 const progress=ease(t,.18,.64)
 const art=grove()+tree+dash('M147 20V167',blue)+label(60,106,'ос на стъблото',blue)+
  arrow(84,111,143,111,blue)+path('M96 133H'+(96+108*progress),'none',red,4)+
  path('M147 116h17v17','none',red,2)+label(190,122,'90°',red,17)+
  label(263,49,'напречен ряз')+arrow(250,58,203,132)+label(168,191,'Изправено дръвче')
 return [art,t<.4?'Синята линия минава по средата на стъблото от корена към върха.':'Червеният ряз пресича оста под 90°. Двата края на среза са на една височина.']
}

function brokenTop(t){
 const stage=Math.min(2,Math.floor(t*3)), phase=t*3-stage
 const art=grove()+path('M40 166Q53 139 54 34L60 23L63 40L70 30L71 120Q71 148 83 166Z',wood)+
  path('M54 33L67 17L72 33L83 30L86 46L135 113L129 119L68 44L66 34Z',wood)+
  path('M60 26L64 42L70 28L73 41L80 34','none','#f8db94',2)+
  repeat(7,k=>bough(90+7*k,63+9*k,k%2?78:13,29-2*k))+
  bough(56,91,207,29)+bough(58,62,197,22)+
  label(125,17,'пречупване',red,12)+arrow(109,21,76,31)+
  label(84,188,'Върхът виси',red)+
  box(175,8,161,184,'#f8fcf5',12,'#b3cdbf')+label(255,29,'Поглед отгоре')+
  dash('M185 102H326','#877557')+path('M250 102H308','none','#946239',9)+
  repeat(5,k=>path(`M${276+k*7} 102l9 -12m-9 12l9 12`,'none','#48815a',3))+
  dot(250,102,12,wood)+dot(250,102,5,'none','#965e38')+
  repeat(3,k=>{
   const dx=[-1,1,0][k],dy=k===2?-1:0, length=stage===k?23+33*ease(phase,0,.4):56
   return arrow(250+dx*14,102+dy*14,250+dx*length,102+dy*length,stage===k?(k===2?blue:red):'#a6b8af')
  })+path('M250 82h20v20','none',blue,2)+label(291,74,'90°',blue)+
  label(255,148,['А · обратно','Б · по върха','В · напречно'][stage],stage===2?blue:red,15)+
  label(255,172,['180°','0°','90°'][stage],stage===2?blue:red,16)
 return [art,['А · Назад по същата линия. Пречупеният връх все още е свързан със ствола.','Б · Напред по линията на надвисналия връх. И двете посоки са в равнината на пречупване.','В · Напречно на тази линия под 90° според правилата. Само за специализиран екип.'][stage]]
}

function recoil(t){
 // Without a retaining step, a collision can throw the butt over the stump.
 const angle=79*ease(t,.09,.55)
 const back=ease(t,.56,.78), impact=Math.sin(Math.PI*back)
 const trunk=path('M-14 0L-6 -127L5 -127L14 0Z',wood)+
  path('M-7 -4L-4 -97M5 -12L2 -71','none','#78421b',1.5)+
  repeat(7,k=>bough(0,-82-7*k,k%2?201:-27,27-2*k))
 let art=grove()+path('M225 162L242 121L273 111L300 142L309 163Z','#889994')+
  path('M242 121L273 111L262 151Z','#b7c4c0','none')+
  path('M102 164L110 141H138L147 164Z',wood)+
  path('M8 145H97V170H8Z','#aa321b40','none')+
  dash('M12 141H126',red)+label(60,188,'задна ос',red)+label(252,186,'препятствие')+
  move(124-57*back,140-15*impact,group('rotate('+angle+')',trunk))
 if(t<.55)art+=label(237,25,'падане напред')+arrow(190,38,289,38,blue)
 else art+=label(174,24,'Основата отскача назад',red,16)+arrow(134,93,126-86*back,93,red)+
  dash('M124 112V145',red)+label(52,68,'основа')+arrow(52,73,125-56*back,125-12*impact)
 if(t>.5&&t<.68)art+=repeat(5,k=>rotate(253,120,k*35-70,path('M253 109v-12','none',red,3)))
 art+=label(239,53,'без стъпало',red)
 return [art,t<.54?'Рисков пример без стъпало. Короната пада напред и среща препятствие.':'Дебелият край прескача пъна назад. Човек зад стъблото би бил на пътя му.']
}

function opening(t){
 const tilt=52*ease(t,.07,.87)
 let art=''
 for(const [x,a] of [[67,30],[222,45]]){
  const turn=Math.min(a,tilt),closed=tilt>=a
  const side=58*Math.tan(a*Math.PI/180)
  art+=move(x,145,box(-38,0,96,23,wood)+rotate(0,0,turn,
   path(`M-38 0V-98H58V${-side}L0 0Z`,wood)+
   path(`M0 0L58 ${-side}`,'none',red,3))+
   path('M0 0H58','none',blue,4)+dot(0,0,4,gold))
  art+=label(x,20,a+'°',ink,18)+label(x,188,closed?'затворен':'отворен',closed?red:blue)
 }
 return [art,tilt<30?'Двете стъбла се накланят еднакво. Следи разстоянието между червената и синята линия.':tilt<45?'При 30° левият отвор вече се затвори. Вдясно има още място за движение.':'При 45° се затваря и десният. След допира ивицата може да се разкъса и да загуби контрол над посоката.']
}

function dimensions(t){
 const p=ease(t,.1,.7)
 const art=path('M58 10H259V60L208 111H259V174H58V84H184V78H58Z',wood)+
  path('M58 81H184','none',blue,5)+path('M208 111H259','none',ink,3)+
  box(184,78,24,33,'#b33c21',1)+dash('M83 111H208',blue)+
  label(119,49,'основен ряз')+arrow(116,54,116,76,blue)+
  path('M125 111V'+(111-30*p),'none',blue,4)+label(89,101,'3–4 см',blue,16)+
  path('M184 116v22m24 -22v22M184 132h'+(24*p),'none',red,3)+
  label(195,156,'2–3 см',red,16)+label(295,107,'засек')+label(169,193,'Здраво право дърво · без мащаб',ink,13)
 return [art,t<.5?'По височина · от дъното на засека до нивото на основния ряз има 3–4 см.':'По ширина · между краищата на рязовете остават 2–3 см здрави влакна според чл. 126.']
}

function limbs(t,i){
 const p=ease(t,.1,.78)
 let art=box(10,78,320,43,wood,18)+repeat(4,k=>path('M28 '+(85+k*9)+'q87 -4 142 1t139 0','none','#864c2666',2))
 if(i===29){
  art+=repeat(3,k=>{
   const x=70+k*95
   const c=Math.min(2,Math.floor(t*3))===k?red:ink
   return path(`M${x} 93l-20 -50m20 50l17 -44m-17 58l-20 50m20 -50l17 44`,'none',c,6)+dot(x,100,10,wood,c)+marker(x,26,k+1,c)
  })
  art+=label(170,186,'повтарящи се групи клони')
  return [art,'Клоните от един прешлен излизат на една височина. Проследи трите симетрични групи.']
 }
 art+=move(119*p,0,box(55,43,123,24,metal,12)+box(33,34,48,42,orange,7)+bolt(163,55)+path('M46 69L32 121M67 70L82 121','none',rubber,9)+box(21,128,73,30,rubber,15)+dot(57,141,21,orange))
 art+=label(165,21,'шина · спряна верига',blue)+label(165,188,'оператор')
 return [art,'При преместване стъблото остава между краката и шината. Веригата е спряна и спирачката е включена.']
}

function compression(t){
 const wrong=t<.5, phase=wrong?t*2:2*t-1
 const first=ease(phase,.07,.29),second=ease(phase,.42,.76)
 const shut=wrong?ease(phase,.58,.82):0
 const bend=4*first+6*second
 const top=50+bend, bottom=110+bend
 const lower=wrong?first:second,upper=wrong?second:first
 const gap=9-5*shut
 let art=label(170,19,wrong?'Риск · първо откъм опъна':'Първо плитко откъм натиска',wrong?red:blue,16)
 art+=box(28,108,33,49,wood)+box(279,108,33,49,wood)
 art+=path(`M12 50Q170 ${50+2*bend} 328 50V110Q170 ${110+2*bend} 12 110Z`,wood)
 art+=repeat(3,k=>path(`M15 ${64+17*k}q155 ${2*bend} 310 0`,'none','#a56832',1))
 const depth=upper*(wrong?39:19)
 art+=path(`M${170-gap} ${top}L170 ${top+depth}L${170+gap} ${top}`,ink,1,pale)
 art+=path(`M${170-14*lower} ${bottom}L170 ${bottom-lower*(wrong?20:42)}L${170+14*lower} ${bottom}`,ink,1,pale)
 const fromTop=wrong?phase>=.38:phase<.38
 const travel=fromTop?depth:lower*(wrong?20:42)
 const retreat=phase<.38?1-ease(phase,.29,.38):1
 const tip=fromTop?top+travel*retreat:bottom-travel*retreat
 if(retreat>.02){
  const length=travel*retreat+12
  art+=box(166,fromTop?tip-length:tip,8,length,metal,4)
  art+=box(160,fromTop?top-20:bottom+8,20,10,orange)
 }
 art+=label(95,42,'натиск',red)+arrow(113,44,154,44,red)+arrow(227,44,186,44,red)
 art+=label(89,148,'опън',blue)+arrow(155,146,119,146,blue)+arrow(185,146,221,146,blue)
 if(shut>.4)art+=arrow(135,top+9,164,top+9)+arrow(205,top+9,176,top+9)
 art+=label(170,184,wrong?(shut>.4?'Шината е притисната':'Отваряне отдолу'):(phase<.38?'Ограничен първи ряз':'Прорезът се отваря'),wrong?red:blue)
 return [art,wrong?(phase<.38?'Рисков ред · долният прорез се отваря, но горните влакна още са под натиск.':'При довършване отгоре натискът може да затвори прореза около шината.'):(phase<.38?'При две крайни опори първият ряз в средата е плитък отгоре.':'Довършването е откъм опъна. Долните краища се отдалечават от шината.')]
}

function helmet(t){
 const shell=1-ease(t,0,.24),ear=1-ease(t,.24,.53),shield=1-ease(t,.52,.79)
 let art=path('M132 177L135 145Q86 80 136 50Q196 18 215 81L226 113L214 116L211 144H184V177Z','#cae2db')
 art+=move(0,-29*shell,path('M94 78Q99 21 155 21Q209 20 224 66L247 75V84H91Z',orange)+path('M119 56Q138 23 184 36','none','#ffcb82',6))
 art+=move(-48*ear,0,box(117,74,13,39,rubber)+box(104,92,42,57,rubber,15)+box(109,96,31,48,orange,12))
 art+=rotate(207,77,-31*shield,path('M195 81H247L239 157L199 153Z','#84cce6ab',blue,2)+bolt(208,82))
 art+=label(51,26,'каска')+arrow(75,30,106,52)+label(55,174,'антифони')+arrow(76,157,101,135)+label(293,122,'щит')+arrow(273,125,244,131)
 return [art,t<.3?'Каската предпазва главата от удар.':t<.58?'Антифоните намаляват шума около ушите.':'Щитът пази лицето от стружки. Нужна е и защита за очите.']
}

function heads(t,i){
 if(i===34&&t>=.5)return kickback((t-.5)*2)
 const disk=i===34||i===68, cord=i===59
 let part=cord?path('M-76 6Q-34 -8 0 0T76 -6','none',blue,5)+dot(0,0,31,rubber):
  disk?dot(0,0,56,metal)+repeat(24,k=>group('rotate('+15*k+')',path('M-8 -55L4 -67L9 -55Z',metal))):
  repeat(3,k=>group('rotate('+120*k+')',path('M-17 8L-11 -67H20L11 7Z',metal)+path('M-11 -65L-16 -4','none',blue,3)))
 part+=dot(0,0,15,orange)+bolt(0,0,8)
 let art=move(105,100,group('rotate('+360*t+')',part))
 if(i===34){
  const a=ease(t,.03,.24)*Math.PI/2
  art+=path(`M105 100V32A68 68 0 0 1 ${105+68*Math.sin(a)} ${100-68*Math.cos(a)}Z`,'#e53a1a99',red)
  art+=label(105,23,'12')+label(188,105,'3')+label(105,187,'6')+label(22,105,'9')+label(261,77,'опасен сектор',red)+label(261,104,'12 → 3',red,20)+arrow(225,66,156,62)
  art+=arrow(212,147,225+75*ease(t,.25,.42),147,red)
  return [art,'Между 12 и 3 часа дискът може да захапе препятствие и да отскочи встрани. Сравни с шината на триона.']
 }
 art+=label(257,80,cord?'тример':disk?'храсторез':'моторна коса',ink,16)+label(257,122,cord?'гъвкава корда':disk?'диск със зъби':'секторен нож',blue)
 art+=arrow(219,102,181,102,blue)
 return [art,cord?'Двата свободни края на кордата косят тревата при въртене.':disk?'По целия външен ръб на диска има много малки режещи зъби.':'Разпознай секторния нож по няколкото широки режещи лопатки.']
}

function radius(t){
 const r=28+55*ease(t,.1,.65)
 let art=dot(112,98,r,'#ffd7bc88',red)+box(90,85,44,26,rubber,10)+dot(112,96,14,orange)
 art+=rotate(112,98,60*Math.sin(t*tau),path('M111 104L111 148','none',ink,5)+dot(111,148,11,metal))
 art+=arrow(112,96,112+r,96)+label(158,82,'10 м',red)+label(264,86,'радиус')+label(264,108,'по ключа')
 return [art,'Радиусът се измерва от работещия във всички посоки. За работа следвай по-голямата необходима дистанция.']
}


const scenes=new Map()
for(const [ids,draw,seconds] of [
 [[2],membranes,8],[[3,15],carburetor,11],[[5],carburetor,8],[[10,12,13,55,71],clutch,7],
 [[18,72],rail,6],[[19,20,21,22,46,61],cutter,6],[[47],pitch,7],
 [[17,27,39],notch,7],[[24],dimensions,7],[[43],recoil,8],[[44],opening,9],[[25,26],escapeMap,6],[[23,48],slope,6],
 [[36],sapling,6],[[51],brokenTop,12],[[29,30],limbs,7],[[31],compression,12],[[32],helmet,7],
 [[33,59,68],heads,6],[[34],heads,10],[[60],radius,6],
 [[7,38,70],plug,5],[[16],kickback,4],[[53],log,11],[[49,50],hinge,4],
 [[1,9,56,62],engine,5],[[8,41],mix,9],[[14],fill,7],[[11,42,63],chain,6],
 [[6,57],ignition,4],[[4,65],machine,5],[[28,40,52,66],trees,5],
 [[37,45],timber,5],[[35,58],filing,4],[[54],timeSheet,6],[[67],glove,3],[[69],documents,4]
])for(const id of ids)scenes.set(id,{draw,seconds})

let serial=0
class LessonFilm extends HTMLElement {
 connectedCallback(){
  const id=Number(this.dataset.id)
  const {draw,seconds,alt}=this.hasAttribute('data-compare')?window.comparison.scenes[id]:scenes.get(id)
  const prefix='film'+(++serial)+'-'
  this.innerHTML=`<svg viewBox="0 0 340 200" role="img" aria-label="${alt||lessons[id].slice(0,3).join(' · ')}"><defs>${defs.replaceAll('id="','id="'+prefix)}</defs><g></g></svg>
   <div class="filmCaption"></div><div class="filmControls"><button type="button"></button><input type="range" min="0" max="1000" aria-label="Момент от анимацията"><small></small><button type="button" class="expandFilm" aria-label="Увеличи" aria-pressed="false">⛶</button></div>`
  const canvas=this.querySelector('g'), caption=this.querySelector('.filmCaption')
  const button=this.querySelector('button'), slider=this.querySelector('input'), clock=this.querySelector('small')
  let t=0, playing=true, visible=false, last
  const render=()=>{
   const [body,text]=draw(t,id)
   canvas.innerHTML=body.replaceAll('url(#','url(#'+prefix)
   if(caption.textContent!==text)caption.textContent=text
   slider.value=Math.round(t*1000)
   slider.setAttribute('aria-valuetext',Math.round(t*seconds)+' от '+seconds+' секунди')
   clock.textContent=Math.floor(t*seconds)+' / '+seconds+' с'
  }
  const tick=now=>{
   if(last===undefined)last=now
   if(now-last>=33){
    t=t===1?0:Math.min(1,t+Math.min(now-last,100)/(seconds*1000))
    last=now
    render()
   }
   this.frame=requestAnimationFrame(tick)
  }
  const sync=()=>{
   cancelAnimationFrame(this.frame)
   last=undefined
   button.textContent=playing?'Ⅱ Пауза':t===1?'↻ Отново':'▶ Пусни'
   if(visible&&playing)this.frame=requestAnimationFrame(tick)
  }
  button.onclick=()=>{if(t===1)t=0; playing=!playing; render();sync()}
  slider.oninput=()=>{playing=false;t=slider.value/1000;render();sync()}
  const expand=this.querySelector('.expandFilm')
  expand.onclick=()=>{
   const big=this.classList.toggle('enlarged')
   expand.setAttribute('aria-pressed',String(big))
   expand.setAttribute('aria-label',big?'Намали':'Увеличи')
   expand.textContent=big?'×':'⛶'
  }
  this.onkeydown=e=>{
   if(e.key==='Escape'&&this.classList.contains('enlarged'))expand.click()
  }
  this.observer=new IntersectionObserver(entries=>{
   if(!this.isConnected)return
   visible=entries.at(-1).isIntersecting
   if(!visible&&playing){t=0;render()}
   sync()
  })
  this.observer.observe(this.querySelector('svg'))
  render()
  sync()
 }
 disconnectedCallback(){this.observer.disconnect();cancelAnimationFrame(this.frame)}
}
customElements.define('lesson-film',LessonFilm)
return id=>scenes.has(id)?`<lesson-film data-id="${id}"></lesson-film>`:''
})()
