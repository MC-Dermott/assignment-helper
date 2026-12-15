/* Hover (or tap, or tab to) a key word to see a working definition and an example. Words are found in the page text (not in the example answers students are asked to judge, so they do not hint at the mark) after each
   screen is drawn; the first time a word appears in each box it gets a dotted underline. Examples avoid the experiments students
   are offered for their own assignments. */
const GLOSSARY=[
 {t:'factor',re:'a factors?|factors?|factor that',d:'Something about the experiment that could change your results, apart from the thing you are testing. A good factor is specific to your experiment, and you can say what it did to your results.',e:'A trolley rolls on a carpet: the carpet is a factor, because its roughness changes the friction and so the stopping distance. “Human error” is not a factor.'},
 {t:'reliability',re:'reliab(?:le|ility)',d:'How close repeated measurements are to each other. Results are reliable if you get nearly the same value each time you repeat.',e:'Three drops of a ball give bounce heights of 41 cm, 42 cm and 41 cm: reliable. 30 cm, 41 cm and 52 cm: not reliable.'},
 {t:'accuracy',re:'accura(?:te|cy)',d:'How close a measurement is to the true (or accepted) value.',e:'Water boils at 100 °C. A thermometer that reads 96 °C is not accurate, even if it always reads 96.'},
 {t:'precision',re:'precis(?:e|ion)',d:'How finely an instrument can measure: more decimal places, or smaller divisions, mean more precision.',e:'A stopwatch reading 2.37 s is more precise than a clock reading 2 s.'},
 {t:'independent variable',re:'independent variables?',d:'The quantity you choose and change on purpose. It usually goes on the x-axis.',e:'Releasing a trolley from different heights: the height is the independent variable.'},
 {t:'dependent variable',re:'dependent variables?',d:'The quantity you measure because it changes when you change the independent variable. It usually goes on the y-axis.',e:'Releasing a trolley from different heights: the speed at the bottom is the dependent variable.'},
 {t:'control variable',re:'control variables?|controlled variables?',d:'A quantity you keep the same, so that it cannot affect the result.',e:'Using the same ramp, the same trolley and the same release method every time.'},
 {t:'raw data',re:'raw (?:data|readings?|results?)',d:'The readings exactly as you read them from the instrument, before any calculation.',e:'The time on the stopwatch for each run is raw data. The mean of three runs is not.'},
 {t:'mean',re:'mean values?|the mean|mean of|averages?|the means',d:'The sum of the readings divided by how many readings there are.',e:'3.1 s, 3.0 s and 3.2 s: (3.1 + 3.0 + 3.2) ÷ 3 = 3.1 s.'},
 {t:'derived value',re:'derived (?:values?|quantit(?:y|ies))',d:'A value you work out from your measurements, for example to make a straight-line graph.',e:'Measuring the distance d and plotting 1 ÷ d: the 1 ÷ d column is a derived value.'},
 {t:'repeat',re:'repeats?|repeated|repeating',d:'Doing the whole measurement again, not just reading the same thing twice. Repeats let you spot a rogue result and find a mean.',e:'Releasing the ball three separate times from 40 cm and measuring each bounce.'},
 {t:'anomalous result',re:'anomal(?:y|ous)(?: results?| values?| readings?)?|outliers?|rogue (?:results?|values?|readings?)',d:'A result that does not fit the pattern of the others, often because of a mistake.',e:'Bounce heights of 41, 42 and 63 cm: the 63 cm is anomalous.'},
 {t:'scatter graph',re:'scatter graphs?',d:'A graph where each pair of values is plotted as a small cross, and the points are not joined up. A line of best fit is drawn through them.',e:'Plotting stopping distance against release height as separate small crosses.'},
 {t:'line of best fit',re:'lines? of best fit|best[- ]fit lines?',d:'A smooth line (straight if the points look straight) that follows the trend of the points, with about as many points above it as below. It does not join the dots.',e:'Six points rising steadily: lay a ruler so that three are above the ruler and three below, and draw along it.'},
 {t:'gradient',re:'gradients?',d:'How steep a line is: the rise divided by the run, measured with a large triangle on the line of best fit (not using points from your table).',e:'A line rising 6.0 cm over a run of 2.0 N has a gradient of 3.0 cm per N.'},
 {t:'directly proportional',re:'directly proportional|direct proportion',d:'When one quantity doubles the other doubles. The graph is a straight line through the origin.',e:'A spring that stretches 2 cm for 1 N and 4 cm for 2 N.'},
 {t:'inversely proportional',re:'inversely proportional|inverse proportion',d:'When one quantity doubles the other halves. A graph of one against 1 ÷ the other is a straight line through the origin.',e:'Doubling the speed halves the time to cover the same distance.'},
 {t:'linear relationship',re:'linear relationships?',d:'The graph is a straight line, but it need not pass through the origin.',e:'A graph of length against temperature that is straight but starts above zero.'},
 {t:'scale reading uncertainty',re:'scale reading uncertaint(?:y|ies)|reading uncertaint(?:y|ies)',d:'How much a single reading could be out because of the instrument’s scale. For an analogue scale it is half the smallest division. For a digital display it is the smallest digit.',e:'A metre stick marked in mm: reading uncertainty ± 0.5 mm. A digital timer showing 0.01 s: ± 0.01 s.'},
 {t:'random uncertainty',re:'random uncertaint(?:y|ies)',d:'The spread in repeated readings: (maximum − minimum) ÷ number of readings.',e:'Readings of 10, 12 and 11 cm: (12 − 10) ÷ 3 = 0.67 cm.'},
 {t:'absolute uncertainty',re:'absolute uncertaint(?:y|ies)',d:'The uncertainty written with the same unit as the quantity, with ± in front.',e:'A length of 25.0 ± 0.5 cm: the absolute uncertainty is 0.5 cm.'},
 {t:'percentage uncertainty',re:'percentage uncertaint(?:y|ies)',d:'The uncertainty as a percentage of the value: (uncertainty ÷ value) × 100.',e:'0.5 cm in 25.0 cm is (0.5 ÷ 25.0) × 100 = 2 %.'},
 {t:'systematic error',re:'systematic (?:errors?|offsets?)|zero errors?|offsets?',d:'A mistake that pushes every reading the same way, so repeating does not remove it.',e:'A balance that reads 5 g with nothing on it makes every mass 5 g too big.'},
 {t:'uncertainty',re:'uncertaint(?:y|ies)',not:/(?:random|reading|absolute|percentage|largest|final)\s+$/i,d:'How much a measured value could differ from the true value. It is written after the value with ±.',e:'A length of 25.0 ± 0.5 cm means the true length is probably between 24.5 cm and 25.5 cm.'},
 {t:'analogue scale',re:'analogue(?: scales?| instruments?| meters?| readings?)?',d:'An instrument with a pointer or a marked scale that you read against. Its scale reading uncertainty is half the smallest division.',e:'A metre stick marked every 1 mm: reading uncertainty ± 0.5 mm.'},
 {t:'digital display',re:'digital(?: displays?| instruments?| meters?| readings?)?',d:'An instrument that shows the reading as numbers. Its scale reading uncertainty is one in the last digit that it shows.',e:'A timer showing 2.37 s: reading uncertainty ± 0.01 s.'},
 {t:'smallest division',re:'smallest (?:scale )?divisions?',d:'The distance between the two closest marks on a scale. Half of it is the scale reading uncertainty for an analogue instrument.',e:'A ruler marked every 1 mm has a smallest division of 1 mm, so the reading uncertainty is 0.5 mm.'},
 {t:'largest percentage uncertainty',re:'largest percentage uncertaint(?:y|ies)|(?:final|overall) (?:percentage )?uncertaint(?:y|ies)|uncertainty in (?:the|your) final (?:answer|value)',d:'When a result is worked out from several measurements, its percentage uncertainty is the largest of their percentage uncertainties. The absolute uncertainty in the final value is that percentage of the value.',e:'Length 2 %, time 6 %: the final value has a 6 % uncertainty. For a final value of 50 m s⁻¹ that is ± 3 m s⁻¹.'},
 {t:'significant figures',re:'significant figures?|sig\\.? figs?',d:'The digits of a number that carry meaning, counted from the first non-zero digit. Give a final answer to the same number of significant figures as the least precise quantity you used.',e:'0.00456 and 2.30 each have three significant figures.'},
 {t:'range',re:'range of (?:values|readings|the independent variable|your values)|wide range',d:'The spread from the smallest to the largest value of the independent variable that you test. A wide range shows the pattern more clearly.',e:'Testing release heights from 10 cm to 60 cm.'},
 {t:'quantity',re:'quantit(?:y|ies)',d:'Something you can measure or calculate, which has a unit.',e:'Mass, speed and time are quantities. 5 kg is one value of the quantity mass.'},
 {t:'relationship',re:'relationships?|equations?',d:'A rule written with symbols that links quantities. In your underlying physics, say what each symbol stands for and give its unit.',e:'p = mv links momentum p (kg m s⁻¹), mass m (kg) and velocity v (m s⁻¹).'},
 {t:'symbol',re:'symbols?',d:'The letter that stands for a quantity in an equation.',e:'In E = ½mv², E is kinetic energy, m is mass and v is speed.'},
 {t:'good understanding',re:'(?:good|reasonable|limited) understanding',d:'How the underlying physics is marked, as a whole: limited (1 mark) means you show a little understanding, reasonable (2) means most of it, good (3) means you explain the physics relevant to your aim clearly. It does not have to be perfect or complete.',e:'Limited: lists an equation. Reasonable: also says what the symbols mean. Good: also explains why the pattern happens and what the graph should look like.'},
 {t:'Higher level',re:'higher[- ]level|at higher',d:'Physics that uses the ideas and relationships of the Higher course, not just N5 or general knowledge.',e:'Using path difference = mλ to explain where the bright fringes are, rather than just saying the waves “spread out”.'},
 {t:'diffraction',re:'diffract(?:ion|s|ed|ing)?',d:'Waves spreading out as they pass through a gap or round an obstacle. It is most noticeable when the gap is about the same size as the wavelength.',e:'Light passing through a slit 0.1 mm wide spreads out and makes a pattern on a screen.'},
 {t:'interference',re:'interference|interfere[sd]?',d:'What happens when waves from two sources meet and add together. The result depends on whether they arrive in step.',e:'Sound from two loudspeakers is loud in some places and quiet in others.'},
 {t:'constructive interference',re:'constructive(?: interference)?',d:'Waves arrive in phase (crest meets crest), so they add to give a bigger amplitude: a maximum.',e:'A bright fringe, or a loud spot between two loudspeakers.'},
 {t:'destructive interference',re:'destructive(?: interference)?',d:'Waves arrive out of phase (crest meets trough), so they cancel to give a minimum.',e:'A dark fringe, or a quiet spot between two loudspeakers.'},
 {t:'path difference',re:'path differences?',d:'How much further one wave has travelled than the other to reach the same point. A maximum occurs when it is a whole number of wavelengths (mλ).',e:'A point 3.0 m from one loudspeaker and 3.5 m from the other has a path difference of 0.5 m.'},
 {t:'coherent',re:'coheren(?:t|ce)',d:'Sources are coherent if their waves have the same frequency and a constant phase difference, so a steady interference pattern forms.',e:'Two slits lit by the same laser act as coherent sources.'},
 {t:'in phase',re:'in phase|out of phase',d:'Waves are in phase if their crests and troughs line up. Out of phase, a crest lines up with a trough.',e:'Two identical loudspeakers driven by one signal are in phase.'},
 {t:'wavelength',re:'wavelengths?',d:'The distance between one point on a wave and the next identical point, for example crest to crest. Its symbol is λ and its unit is metres.',e:'Red laser light has a wavelength of about 650 nm.'},
 {t:'frequency',re:'frequenc(?:y|ies)',d:'The number of waves passing a point each second, in hertz (Hz).',e:'A note of 440 Hz makes 440 waves every second.'},
 {t:'photon',re:'photons?',d:'A packet of light energy. Its energy is E = hf, so higher frequency light has more energy per photon.',e:'A blue LED emits photons with more energy than a red LED.'},
 {t:'momentum',re:'momentum',d:'Mass × velocity (p = mv). It is a vector, so it has a direction, and it is measured in kg m s⁻¹.',e:'A 2 kg trolley moving at 3 m s⁻¹ has a momentum of 6 kg m s⁻¹.'},
 {t:'impulse',re:'impulse',d:'The force multiplied by the time it acts (Ft), which equals the change in momentum.',e:'A force of 20 N for 0.5 s gives an impulse of 10 N s.'},
 {t:'conservation of momentum',re:'conservation of momentum|momentum is conserved|conserved',d:'In a collision with no external forces, the total momentum before equals the total momentum after.',e:'A trolley of 1 kg at 2 m s⁻¹ hits a stationary 1 kg trolley and they stick: together they move at 1 m s⁻¹.'},
 {t:'kinetic energy',re:'kinetic energy',d:'The energy an object has because it is moving: Ek = ½mv².',e:'A 2 kg trolley at 3 m s⁻¹ has 9 J of kinetic energy.'},
 {t:'work done',re:'work done|work is done',d:'The energy transferred by a force moving an object: Ew = Fd.',e:'A 10 N force moves a trolley 2 m: 20 J of work is done.'},
 {t:'unbalanced force',re:'unbalanced forces?|resultant forces?',d:'The overall force left when the forces on an object do not cancel. It makes the object accelerate: F = ma.',e:'A 12 N pull and 4 N of friction leave an unbalanced force of 8 N.'},
 {t:'underlying physics',re:'underlying physics',d:'The physics ideas, relationships and explanations that lie behind your experiment, in your own words.',e:'For a spring: Hooke’s law, what the symbols mean, why the extension is proportional to the force, and what the graph should look like.'},
 {t:'evaluative statement',re:'evaluative statements?',d:'A statement that judges your investigation: what affected your results and why, backed by evidence.',e:'“The ruler was read from above, so the heights were too large. Reading at eye level would stop this.”'},
 {t:'justification',re:'justif(?:y|ied|ication)',d:'The reason that backs up a statement, using evidence from your own results or method.',e:'“…because the three repeats at 40 cm differed by 6 cm.”'},
 {t:'citation',re:'cit(?:e|ation|ations|ed)',d:'A mark in the text, such as [1], that shows where a fact or a piece of data came from.',e:'“The accepted value is 3.0 × 10⁸ m s⁻¹ [1].”'},
 {t:'reference',re:'references?',d:'The full details of a source, listed at the end, so that someone else can find it. A website needs the full page address and the date accessed.',e:'[1] https://www.example.org/physics/page (accessed 14 January 2027).'},
 {t:'source',re:'(?:second|internet|literature) sources?|sources? data',d:'A book, journal or web page that gives data or information for your investigation.',e:'A data table from a textbook that you can compare with your own results.'},
 {t:'aim',re:'aims?',d:'A statement of the purpose of your investigation: what you are trying to find out.',e:'“To determine the relationship between the release height of a trolley and its stopping distance.”'},
 {t:'conclusion',re:'conclusions?',d:'What you found out, answering your aim, and supported by all the data in your report.',e:'“The graph is a straight line through the origin, so stopping distance is directly proportional to release height.”'},
 {t:'scale (graph)',re:'(?:suitable |graph )scales?|scales? (?:on|for) the (?:axes|axis)',d:'The numbers marked along each axis. It should be even, easy to read and use most of the paper.',e:'Points up to 47 cm: use an axis up to 50 cm in steps of 5 cm, not 0 to 100.'},
 {t:'anomalous',re:'zzz-never-matches',d:'',e:''}
].filter(g=>g.d);
const GL_RE=GLOSSARY.map((g,i)=>({i,re:new RegExp('\\b(?:'+g.re+')\\b','i')}));
function glossify(root){
 const SKIP='button,textarea,input,select,svg,script,style,.gl,.opt,a,[contenteditable],h1,h2,.badge,.pill,.mk,.marks,#gltip,summary,.sortrow';
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
  if(!n.nodeValue.trim()||n.parentElement.closest(SKIP))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 const used=new WeakMap();
 const blockOf=n=>n.parentElement.closest('.step,.card,details.markcard,.tile')||root;
 nodes.forEach(n=>{
  const blk=blockOf(n);let set=used.get(blk);if(!set){set=new Set([...blk.querySelectorAll('.gl')].map(x=>+x.dataset.g));used.set(blk,set)}
  let txt=n.nodeValue;
  while(true){
   let best=null;
   for(const g of GL_RE){if(set.has(g.i))continue;let m=g.re.exec(txt);const nt=GLOSSARY[g.i].not;if(m&&nt){const gr=new RegExp(g.re.source,'ig');m=null;let x;while((x=gr.exec(txt))){if(!nt.test(txt.slice(0,x.index))){m=x;break}if(x[0].length===0)gr.lastIndex++}}if(m&&(!best||m.index<best.m.index||m.index===best.m.index&&m[0].length>best.m[0].length))best={g,m}}
   if(!best)break;
   const {g,m}=best;set.add(g.i);
   const before=txt.slice(0,m.index),after=txt.slice(m.index+m[0].length);
   const span=document.createElement('span');span.className='gl';span.tabIndex=0;span.dataset.g=g.i;span.textContent=m[0];
   const par=n.parentNode;par.insertBefore(document.createTextNode(before),n);par.insertBefore(span,n);
   n.nodeValue=after;txt=after;
  }
 });
}
function initGlossary(){
 const view=document.getElementById('view');let tip=document.getElementById('gltip');
 if(!tip){tip=document.createElement('div');tip.id='gltip';tip.setAttribute('role','tooltip');tip.hidden=true;document.body.append(tip)}
 const show=el=>{const g=GLOSSARY[+el.dataset.g];tip.innerHTML='';
  const b=document.createElement('b');b.textContent=g.t;const d=document.createElement('p');d.textContent=g.d;const e=document.createElement('p');e.className='ex';
  const l=document.createElement('span');l.textContent='Example: ';l.className='exl';e.append(l,document.createTextNode(g.e));tip.append(b,d,e);
  tip.hidden=false;const r=el.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;
  let x=Math.min(Math.max(8,r.left),window.innerWidth-tw-8),y=r.bottom+6;if(y+th>window.innerHeight-8)y=Math.max(8,r.top-th-6);
  tip.style.left=x+'px';tip.style.top=y+'px';tip.dataset.for=el.dataset.g;el.setAttribute('aria-describedby','gltip')};
 const hide=()=>{tip.hidden=true;document.querySelectorAll('.gl[aria-describedby]').forEach(x=>x.removeAttribute('aria-describedby'))};
 document.addEventListener('mouseover',ev=>{const el=ev.target.closest&&ev.target.closest('.gl');if(el)show(el);else if(!ev.target.closest('#gltip')&&!tip.hidden&&document.activeElement.className!=='gl')hide()});
 document.addEventListener('focusin',ev=>{const el=ev.target.closest&&ev.target.closest('.gl');if(el)show(el)});
 document.addEventListener('focusout',ev=>{if(ev.target.closest&&ev.target.closest('.gl'))hide()});
 document.addEventListener('click',ev=>{const el=ev.target.closest&&ev.target.closest('.gl');if(el){ev.preventDefault();tip.hidden&&tip.dataset.for===el.dataset.g?show(el):show(el)}else if(!ev.target.closest('#gltip'))hide()});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape')hide()});
 window.addEventListener('scroll',hide,{passive:true});
 let busy=false,timer=null;
 const run=()=>{busy=true;try{glossify(view)}finally{busy=false}};
 new MutationObserver(()=>{if(busy)return;clearTimeout(timer);timer=setTimeout(run,60)}).observe(view,{childList:true,subtree:true,characterData:false});
 run();
}
