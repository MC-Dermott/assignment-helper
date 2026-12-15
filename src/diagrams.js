/* Diagrams of each virtual experiment's set-up, so students can see exactly how each measurement is taken. */
const DG=(inner,w)=>'<svg viewBox="0 0 '+(w||640)+' 250" class="diag-svg" role="img" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="none" stroke="#333" stroke-width="1.6">'+inner+'</svg>';
const tx=(x,y,t,a)=>'<text x="'+x+'" y="'+y+'" fill="#222" stroke="none" text-anchor="'+(a||'middle')+'">'+t+'</text>';
const DIAGS={
 gas:()=>DG(
  '<rect x="60" y="120" width="300" height="100" fill="#dff0ff"/>'+tx(210,236,'water bath (heated)')+
  '<path d="M75 220 q15 -22 30 0 q15 -22 30 0" stroke="#c0392b"/>'+tx(105,242,'heater')+
  '<circle cx="165" cy="165" r="34" fill="#fff"/><rect x="157" y="95" width="16" height="35" fill="#fff"/>'+tx(165,170,'flask',"middle")+
  '<path d="M165 95 V60 H420"/>'+tx(240,52,'tube to the pressure sensor')+
  '<rect x="420" y="35" width="130" height="60" fill="#fff"/>'+tx(485,58,'pressure sensor')+tx(485,78,'reading: P kPa')+
  '<rect x="270" y="60" width="10" height="130" fill="#fff"/><circle cx="275" cy="195" r="9" fill="#e74c3c"/>'+tx(372,165,'thermometer in the water,','start')+tx(372,181,'beside the flask','start')+
  tx(165,255,''),640),
 lv:()=>DG(
  '<rect x="120" y="190" width="200" height="30" fill="#ddd"/>'+tx(220,210,'balance')+
  '<path d="M150 190 v-70 q0 -30 30 -30 h80 q30 0 30 30 v70 z" fill="#fff"/>'+tx(220,150,'kettle (2000 W), boiling')+
  '<path d="M185 80 q-10 -15 0 -30 M215 80 q-10 -15 0 -30 M245 80 q-10 -15 0 -30" stroke="#888"/>'+tx(300,55,'steam escapes','start')+
  '<rect x="370" y="150" width="120" height="50" fill="#fff"/>'+tx(430,170,'balance display')+tx(430,188,'mass lost: m (g)')+
  '<path d="M320 205 h50" /><circle cx="560" cy="170" r="32" fill="#fff"/><path d="M560 170 v-20 M560 170 l14 8"/>'+tx(560,222,'stopwatch (time t)')+
  tx(430,120,'Balance zeroed once the water boils steadily;','middle')+tx(430,136,'it then shows the mass lost as steam.'),640),
 hooke:()=>DG(
  '<rect x="60" y="215" width="140" height="12" fill="#bbb"/><rect x="120" y="30" width="10" height="190" fill="#bbb"/><rect x="120" y="30" width="120" height="10" fill="#bbb"/>'+
  '<path d="M240 40 v10 l-8 8 l16 8 l-16 8 l16 8 l-16 8 l16 8 l-16 8 l8 8 v8" /><rect x="228" y="140" width="24" height="8" fill="#fff"/>'+
  '<rect x="222" y="148" width="36" height="42" fill="#c8d6e5"/>'+tx(240,206,'slotted weights','middle')+
  '<rect x="330" y="40" width="14" height="170" fill="#fff"/>'+[0,1,2,3,4,5,6,7,8].map(i=>'<path d="M330 '+(48+i*20)+' h8"/>').join('')+tx(395,52,'metre stick','start')+
  '<path d="M258 142 H330" stroke="#c0392b" stroke-dasharray="4 3"/>'+tx(400,118,'pointer on the bottom of the spring:','start')+tx(400,134,'the length is read from the metre stick','start')+
  tx(400,170,'extension = new length − original length','start'),640),
 car:()=>DG(
  '<rect x="40" y="150" width="560" height="14" fill="#d9c9a8"/>'+tx(320,190,'long, straight table')+
  '<path d="M80 100 V150" stroke="#c0392b" stroke-width="3"/>'+tx(80,92,'start line')+
  '<rect x="195" y="124" width="60" height="26" rx="5" fill="#c8d6e5"/><circle cx="210" cy="152" r="6" fill="#444"/><circle cx="240" cy="152" r="6" fill="#444"/>'+tx(225,116,'toy car')+
  '<path d="M300 140 V158" stroke-width="3"/><path d="M380 140 V158" stroke-width="3"/><path d="M460 140 V158" stroke-width="3"/>'+tx(380,132,'tape marks: one at each time called out')+
  '<rect x="80" y="205" width="440" height="14" fill="#fff"/>'+[0,1,2,3,4,5,6,7,8].map(i=>'<path d="M'+(80+i*55)+' 205 v8"/>').join('')+tx(300,240,'metre stick along the table: distance from the start line to each tape mark')+
  tx(540,110,'stopwatch','middle')+'<circle cx="540" cy="140" r="20" fill="#fff"/><path d="M540 140 v-10 M540 140 l8 6"/>',640),
 bounce:()=>DG(
  '<rect x="60" y="215" width="400" height="12" fill="#bbb"/>'+tx(260,244,'hard, flat floor')+
  '<rect x="90" y="20" width="14" height="195" fill="#fff"/>'+[0,1,2,3,4,5,6,7,8,9].map(i=>'<path d="M90 '+(30+i*18)+' h8"/>').join('')+tx(75,18,'metre stick on the wall','start')+
  '<circle cx="210" cy="55" r="14" fill="#e74c3c"/>'+tx(235,52,'ball released from here','start')+tx(235,68,'(drop height h, measured from the floor to the bottom of the ball)','start')+
  '<path d="M210 75 V190" stroke-dasharray="4 3"/><circle cx="210" cy="201" r="14" fill="#e74c3c"/>'+
  '<path d="M260 201 q30 -60 60 -50" stroke-dasharray="4 3"/>'+tx(330,150,'bounce height b: read the highest point','start')+tx(330,166,'(from the floor to the bottom of the ball)','start'),640),
 slits:()=>DG(
  '<rect x="30" y="85" width="140" height="60" fill="#e8e8e8"/>'+tx(100,80,'laser and holder')+
  '<rect x="120" y="95" width="6" height="40" fill="#333"/>'+tx(122,162,'double slit slide','middle')+tx(122,176,'(slits 0.25 mm apart),','middle')+tx(122,190,'inside the holder','middle')+
  '<path d="M170 115 L500 115" stroke="#e74c3c" stroke-width="3"/><rect x="500" y="50" width="14" height="140" fill="#fff"/>'+tx(507,40,'screen')+
  [0,1,2,3,4].map(i=>'<rect x="502" y="'+(70+i*22)+'" width="10" height="7" fill="#e74c3c" stroke="none"/>').join('')+
  '<path d="M535 73 v22" stroke="#222"/><path d="M531 73 h8 M531 95 h8" stroke="#222"/>'+tx(548,80,'fringe spacing x','start')+tx(548,96,'(digital caliper)','start')+
  '<path d="M170 215 H500" stroke="#222"/><path d="M170 208 v14 M500 208 v14" stroke="#222"/>'+tx(335,236,'D: metre stick from the front of the laser holder to the screen')+tx(335,206,'distance D'),640),
 led:()=>DG(
  '<rect x="40" y="120" width="70" height="60" fill="#fff"/>'+tx(75,148,'variable')+tx(75,164,'supply')+
  '<path d="M110 135 H190"/><rect x="190" y="125" width="50" height="20" fill="#fff"/>'+tx(215,118,'resistor')+
  '<path d="M240 135 H320"/><path d="M320 120 v30 l26 -15 z" fill="#fff"/><path d="M346 120 v30"/><path d="M346 135 H420 V165 H110"/>'+
  '<path d="M340 118 l16 -20 M352 118 l16 -20" stroke="#27ae60"/>'+tx(335,92,'LED (glows when it starts to conduct)')+
  '<circle cx="395" cy="200" r="22" fill="#fff"/>'+tx(395,204,'V')+'<path d="M320 150 L385 188 M346 150 L405 188" stroke-dasharray="3 3"/>'+tx(395,240,'digital voltmeter across the LED')+
  '<rect x="480" y="70" width="130" height="50" fill="#fff"/>'+tx(545,92,'spectrometer')+tx(545,108,'(peak wavelength, nm)')+'<path d="M480 95 L372 100" stroke-dasharray="3 3"/>'+
  tx(545,170,'Darkened room.','middle')+tx(545,186,'Voltage raised slowly from 0','middle')+tx(545,202,'until the LED just glows.','middle'),640),
 power:()=>DG(
  '<rect x="40" y="95" width="80" height="70" fill="#fff"/>'+tx(80,125,'variable')+tx(80,141,'d.c. supply')+
  '<path d="M120 110 H190"/><circle cx="215" cy="110" r="25" fill="#fff"/>'+tx(215,114,'A')+tx(215,78,'ammeter')+
  '<path d="M240 110 H330"/><rect x="330" y="95" width="70" height="30" fill="#fff"/>'+tx(365,114,'resistor')+'<path d="M400 110 H440 V190 H80 V165"/>'+
  '<rect x="455" y="75" width="140" height="70" fill="#fff"/>'+tx(525,100,'wattmeter')+tx(525,120,'reading: P (W)')+'<path d="M455 110 H400" stroke-dasharray="3 3"/>'+
  tx(300,225,'The current is set on the ammeter; the wattmeter reads the power in the resistor.','middle'),640)
};
function diagEl(sc){const f=DIAGS[sc.id];return f?h('div',{class:'diag',html:f()}):null}
