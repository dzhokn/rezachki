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
  art+=dot(t<.5?127:177,136,13,orange)+label(t<.5?127:177,141,t<.5?'1':'2','white',16)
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
  if(t<.5)art+=path('M122 114l-8 12 13 -2 -8 16','none',blue,4)
  else art+=path('M110 119l19 17M129 119l-19 17','none',red,3)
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
 const p=range(t,.24,.8)
 let art=path('M10 166H330','none',ink,3)
 art+=repeat(3,k=>box([35,128,280][k],107,28,58,wood))
 const section=w=>box(0,63,w,44,wood,5)+repeat(3,k=>path('M9 '+(74+k*10)+'h'+(w-20),'none','#a76435',1))
 art+=group('translate(15 0)',section(152))
 art+=group('rotate('+(-21*p)+' 290 107) translate(174 0)',section(150))
 art+=label(88,40,'две опори')+label(248,40,'една опора')+arrow(211,43,211,61+30*p)
 return [art,'Лявата част остава върху две опори. Само десният отрязък губи опора при среза.']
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

const scenes=new Map()
for(const [ids,draw,seconds] of [
 [[7,38,70],plug,5],[[16],kickback,4],[[53],log,5],[[49,50],hinge,4],
 [[1,9,56,62],engine,5],[[8,41],mix,9],[[14],fill,7],[[11,42,63],chain,6],
 [[6,57],ignition,4],[[4,65],machine,5],[[28,40,52,66],trees,5],
 [[37,45],timber,5],[[35,58],filing,4],[[54],timeSheet,6],[[67],glove,3],[[69],documents,4]
])for(const id of ids)scenes.set(id,{draw,seconds})

let serial=0
class LessonFilm extends HTMLElement {
 connectedCallback(){
  const id=Number(this.dataset.id),{draw,seconds}=scenes.get(id)
  const prefix='film'+(++serial)+'-'
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  this.innerHTML=`<svg viewBox="0 0 340 200" role="img" aria-label="${lessons[id].slice(0,3).join(' · ')}"><defs>${defs.replaceAll('id="','id="'+prefix)}</defs><g></g></svg>
   <div class="filmCaption"></div><div class="filmControls"><button type="button"></button><input type="range" min="0" max="1000" aria-label="Момент от анимацията"><small></small></div>`
  const canvas=this.querySelector('g'), caption=this.querySelector('.filmCaption')
  const button=this.querySelector('button'), slider=this.querySelector('input'), clock=this.querySelector('small')
  let t=reduced.matches?1:0, playing=!reduced.matches, visible=false, last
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
    t=Math.min(1,t+Math.min(now-last,100)/(seconds*1000))
    last=now
    render()
    if(t===1){playing=false;sync();return}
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
  this.observer=new IntersectionObserver(entries=>{
   if(!this.isConnected)return
   visible=entries.at(-1).intersectionRatio>=.45
   sync()
  },{threshold:.45})
  this.observer.observe(this)
  render()
  sync()
 }
 disconnectedCallback(){this.observer.disconnect();cancelAnimationFrame(this.frame)}
}
customElements.define('lesson-film',LessonFilm)
return id=>scenes.has(id)?`<lesson-film data-id="${id}"></lesson-film>`:''
})()
