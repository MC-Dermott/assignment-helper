/* ===== HIGHER: practice sections (each is a sequence of scaffolded steps) ===== */
H_SCEN.slits.ana={grad:'2.6 mm per m',eg:'λ = gradient × d'};
H_SCEN.led.ana={grad:'1.24 V μm (that is, 1.24 × 10⁻⁶ V m)',eg:'h = gradient × e ÷ c'};
H_SCEN.power.ana={grad:'4.9 W per A²',eg:'R = gradient'};
const HS=['slits','led','power'];
const hasNum=(tx,n)=>new RegExp('(^|[^0-9.])'+String(n).replace('.','\\.')+'(?![0-9])').test(tx);

const H_SECTIONS=[
{id:'title',name:'Title',icon:'🏷️',marks:'1 mark (report structure)',blurb:'Write a title that says what the investigation is about, in as few words as possible. Never just "Higher assignment".',
 steps:[
 {t:'mcq',q:"A student lets a trolley collide with a stationary trolley and measures the total momentum before and after. Which is the best title?",opts:["Collisions","Higher Physics assignment","An investigation to verify that momentum is conserved in a collision between two trolleys","Trolley experiment (2026)"],ans:2,why:"It says what was done, to what, and what was being tested. The other titles are labels: a reader cannot tell what the investigation found out."},
 {t:'mcq',q:"Which title tells you the most about an experiment where a microphone is moved in front of two loudspeakers and the places where the sound is loud are found?",opts:["Sound","An investigation to determine the wavelength of sound using two loudspeakers","Speaker experiment","Interference"],ans:1,why:"It names the quantity being found (the wavelength), the kind of wave and what was used. 'Interference' is the topic, but it does not say what was investigated."},
 {t:'write',q:"Write a title for this experiment.",scen:HS,boxes:[["Your title","e.g. An investigation to determine…"]],
  hint:(sc,tx)=>[{ok:sc.titleKw.every(g=>g.some(w=>tx.toLowerCase().includes(w))),m:'Names the quantities or the value from the experiment'},{ok:tx.trim().split(/\s+/).length>=5&&tx.trim().split(/\s+/).length<=25,m:'Short but informative (about 5 to 25 words)'},{ok:!/^\s*(higher|physics|assignment|experiment|my)\b/i.test(tx),m:"Not a vague label like 'Higher assignment'"}],
  checks:["Would a stranger know what was investigated?","Does it name the quantities or the value, not just the topic?","Is it short (a shorter version of the aim)?"]}
 ]},
{id:'aim',name:'Aim',icon:'🎯',marks:'1 mark',blurb:'Write an aim that says clearly what you will determine or verify: a value or a relationship, not a yes/no question, and not too easy.',
 steps:[
 {t:'sort',q:"Would this aim score the mark? Decide, then read why.",labels:['Would score','Would not score'],items:[
  {txt:"To determine the wavelength of sound from two loudspeakers using the positions of the loud places.",a:0,why:"A value is being determined, the quantity is named and the method is clear."},
  {txt:"To find out if momentum is conserved.",a:1,why:"Can be answered with a plain yes or no. At Higher an aim should say what you will determine or verify, and between which quantities."},
  {txt:"To verify that the work done on a trolley is equal to its gain in kinetic energy.",a:0,why:"'Verify' is the right word for testing a law, and the two quantities are named."},
  {txt:"To investigate momentum.",a:1,why:"Far too vague: it does not say which quantities, or whether you will find a value or test a relationship."},
  {txt:"To determine the density of water.",a:1,why:"Density is covered before Higher. The physics would not be at Higher level, so it is hard to show Higher understanding."},
  {txt:"To investigate how the Earth's atmosphere affects light.",a:1,why:"Too broad and not something you could investigate with data. The aim must match an experiment that you can actually do."},
  {txt:"To verify that the impulse on a ball is equal to its change in momentum.",a:0,why:"Names both quantities and says what is being tested."}]},
 {t:'mcq',q:"Which word should an aim use if you are testing whether a law or an equation is correct?",opts:["Determine","Verify","Show","Prove it works"],ans:1,why:"'Verify' is for testing a law or relationship. 'Determine' means find out, a value or a relationship. 'Show' and 'prove it works' are not precise enough."},
 {t:'write',q:"Write an aim for this experiment. Your teacher would not write it for you, so do your own thinking.",scen:HS,boxes:[["Your aim","To determine…"]],
  hint:(sc,tx)=>{const t=tx.toLowerCase();return [{ok:sc.aimKw.slice(1).every(g=>g.some(w=>t.includes(w))),m:'Names the quantities or value from the experiment'},{ok:/determin|verify/.test(t),m:"Uses 'determine' or 'verify'"},{ok:!/^\s*to\s+(find out|see|check|test)\s+(if|whether)/.test(t),m:'Not a yes/no question'}]},
  checks:["Does it say what I will determine or verify?","Could it be answered with a plain 'yes' or 'no'?","Does it match the experiment I actually did?"]}
 ]},
{id:'physics',name:'Underlying physics',icon:'⚛️',marks:'3 marks',blurb:'Show Higher-level understanding: define the quantities, give the equations with every symbol and unit, and explain why. Start by being the examiner, then write it yourself bit by bit through four levels.',
 steps:[
 {t:'physMark',q:'Start here, be the examiner: how much understanding does each answer show?'},
 {t:'physL1',q:'Level 1: choose the correct statement for each part of the underlying physics.',need:3},
 {t:'physL2',q:'Level 2: choose the rule, then write one other part yourself and mark it.',need:3},
 {t:'physL3',q:'Level 3: write all three parts yourself, one at a time, and mark them.',need:2},
 {t:'write',q:"Level 4: write the underlying physics for one of the virtual experiments. Write in your own words: do not write anything you do not understand.",scen:HS,useBoxes:true,
  checksFrom:'phys',
  checks:["Every symbol in my equations is named and has a unit.","What I wrote is about this experiment, not general background.","I explained WHY the pattern happens, not only what it is.","The physics is at Higher level and I understand every sentence."]}
 ]},
{id:'approach',name:'Summary of the approach',icon:'🔧',marks:'1 mark (3a)',blurb:'Summarise how you collected the data in 3 to 4 sentences, naming the measuring instrument for each quantity. A summary, not a method.',
 steps:[
 {t:'sort',q:"Would this summary of an approach score the mark? The experiment: wavelength of a laser using a diffraction grating.",labels:['Would score','Would not score'],items:[
  {txt:"A laser was shone through a diffraction grating onto a screen 2.00 m away. The distance from the central bright spot to each other bright spot was measured with a metre stick, and the order of each spot was counted. This was repeated three times for each spot.",a:0,why:"A brief summary with the equipment and the instrument used for each measurement."},
  {txt:"First I set up the laser on the bench. Then I switched it on and put the grating in front of it. Then I moved the screen until it was 2 m away. Then I looked for the bright spots. Then I measured the first one. Then I measured the second one and so on.",a:1,why:"This is a step-by-step method, not a summary. A reader only needs to picture what was done."},
  {txt:"I used a laser and a grating to find the wavelength.",a:1,why:"Too brief: it does not say what was measured or which instruments were used."},
  {txt:"A laser was shone through a grating. The distances between the bright spots were measured. This was done for each spot.",a:1,why:"The measuring instrument is missing: how were the distances measured?"}]},
 {t:'mcq',q:"Which of these MUST be in your summary of the approach?",opts:["The measuring instrument used for each quantity","Every reading you took","A list of the safety precautions","The reason for choosing the experiment"],ans:0,why:"The marker looks for the key equipment and the measuring instruments for every measured quantity. Your readings go in your table, not here."},
 {t:'write',q:"Summarise the approach in 3 to 4 sentences, using the three boxes as a guide.",scen:HS,useProc:true,
  hint:(sc,tx)=>{const n=tx.split(/[.!?]+/).filter(s=>s.trim().length>8).length;const lc=tx.toLowerCase();return [{ok:n>=3&&n<=6,m:'About 3 to 4 sentences in total ('+n+' found)'},{ok:/(metre stick|ruler|caliper|voltmeter|ammeter|wattmeter|spectrometer|laser|stopwatch|light gate)/.test(lc),m:'Names measuring instruments'},{ok:!/(first|then|next|after that|finally)\b.*(first|then|next|after that|finally)\b.*(first|then|next|after that|finally)\b/.test(lc),m:'Not a step-by-step list'}]},
  checks:["I said what equipment I used and how it was set up.","I said what I changed (independent variable) and how I measured it.","I named the instrument for EVERY quantity I measured.","I did not list my readings or give the range."]}
 ]},
{id:'table',name:'Tables and raw data',icon:'📋',marks:'2 marks (3b, 3c)',blurb:'Record raw data with repeats, give every column a heading with a unit, and calculate means and derived values correctly.',
 steps:[
 {t:'mcq',q:"Three repeated voltage readings and their average are in a table. Which is the best heading to put over them?",opts:["Voltage","Voltage (V)","Average = 2.34","V"],ans:1,why:"One heading with the quantity and the unit in brackets covers the repeats and the average, which sit under it as 1, 2, 3 and average. 'Average' on its own is a very common error: average of what?"},
 {t:'mcq',q:"A digital voltmeter displays 2.00 V, 3.45 V and 2.10 V. How should these raw readings appear in your table?",opts:["2, 3.45, 2.1","2.00, 3.45, 2.10","2.0, 3.5, 2.1","2.000, 3.450, 2.100"],ans:1,why:"Every value is given to the same precision, the one shown on the instrument. Dropping the zeros (2 and 2.1) or adding extra digits suggests a different precision."},
 {t:'mcq',q:"Which of these can you take into the report stage as part of your raw data?",opts:["The readings from the voltmeter, such as 2.34 V","The mean of three readings","The reciprocal of each wavelength","A table with empty columns and headings ready to fill in"],ans:0,why:"Only raw data: the readings exactly as shown by the instruments. Means, derived values and prepared headings or columns must not be taken in: you produce those in the report stage."},
 {t:'table',q:"Build a results table: give every column a heading with a unit, work out the means and the converted values.",unc:false}
 ]},
{id:'uncert',name:'Uncertainties',icon:'📏',marks:'2 marks (5)',blurb:'Give a scale reading uncertainty and a random uncertainty for every quantity, and know which one matters most.',
 steps:[
 {t:'mcq',q:"Which type of uncertainty is reduced by repeating a measurement several times and taking the mean?",opts:["Scale reading uncertainty","Random uncertainty","Systematic uncertainty","All of them"],ans:1,why:"Random uncertainty: the readings scatter about the true value, and averaging them evens this out. Scale reading uncertainty is set by the instrument. A systematic uncertainty pushes every reading the same way, so repeating does not help."},
 {t:'mcq',q:"A metre stick has had 3 mm worn off its end, so every length measured from the end reads 3 mm too long. What type of uncertainty is this?",opts:["Random uncertainty","Scale reading uncertainty","Systematic uncertainty","Percentage uncertainty"],ans:2,why:"Every reading is wrong in the same direction by the same amount. It would show up as a line on your graph that misses the origin."},
 {t:'uncert',q:"Practise the calculations. Work out each answer, then check it.",need:8},
 {t:'table',q:"Now add the random uncertainty of each mean to the table, and state the scale reading uncertainty of each quantity.",unc:true},
 {t:'write',q:"State the scale reading uncertainty of each quantity measured in this experiment.",scen:HS,useRes:true,
  hint:(sc,tx)=>{const a=readUnc(sc.iv.res),b=readUnc(sc.dv.res);const t0=tx.split('\n');return [{ok:hasNum(t0[0]||'',+a.toPrecision(3)),m:'Reading uncertainty of the '+sc.iv.name+': ± '+(+a.toPrecision(3))+' '+sc.iv.unit+' ('+(sc.iv.res.a==='analogue'?'half the smallest division':'the smallest digit')+')'},{ok:hasNum(t0[1]||'',+b.toPrecision(3)),m:'Reading uncertainty of the '+sc.dv.name+': ± '+(+b.toPrecision(3))+' '+sc.dv.unit+' ('+(sc.dv.res.a==='analogue'?'half the smallest division':'the smallest digit')+')'}]},
  checks:["I gave a reading uncertainty for EVERY quantity I measured.","Each one matches the precision of my readings.","I included the unit."]}
 ]},
{id:'graph',name:'Graph',icon:'📈',marks:'3 marks (4a, 4b, 4c)',blurb:'Choose scales, label the axes, plot accurately and draw a line of best fit that follows the points.',
 steps:[
 {t:'mcq',q:"Your points lie close to a straight line, but the line misses the origin. What do you draw?",opts:["A line from the first point to the last point","A ruler line through the origin, because the relationship must be proportional","A ruler line that follows the points, with as many on each side, even though it misses the origin","A freehand curve through every point"],ans:2,why:"The line of best fit follows the points. Forcing it through the origin, or joining the first and last points, loses the mark. A line that misses the origin shows a linear relationship, and may point to a systematic uncertainty."},
 {t:'mcq',q:"The points on a graph clearly follow a curve. Which is correct?",opts:["Draw a straight line through the middle anyway","Draw a smooth curve, and plot a different quantity (such as a square or a reciprocal) to test the relationship","Join the points with straight lines","A curve confirms the relationship you were testing"],ans:1,why:"A best-fit curve follows the points but cannot confirm a relationship or a law. To verify a relationship you plot quantities that give a straight line."},
 {t:'mcq',q:"The kinetic energy Ek of a trolley depends on its speed v: Ek = ½mv². Which graph should you plot to get a straight line?",opts:["Ek against v","Ek against v²","v against Ek","Ek against 1/v"],ans:1,why:"Comparing with y = mx + c, Ek is in the y position and v² in the x position, so the gradient is ½m and the line goes through the origin."},
 {t:'graph',q:"Practise the whole graph: axes, scales, labels, plotting, line and gradient.",practice:true}
 ]},
{id:'source',name:'Second source and references',icon:'🔎',marks:'2 marks (3d, 3e)',blurb:'Find data from a second source that you can compare with your own, and cite and reference it properly.',
 steps:[
 {t:'sort',q:"Would this second source score the mark (3d)? Imagine your aim is to determine the wavelength of laser light using a diffraction grating.",labels:['Would score','Would not score'],items:[
  {txt:"A table of the angle of each bright spot against its order, for a laser and a grating, from a university teaching-lab handout.",a:0,why:"Real data that is relevant to your experiment, and from which you could find the wavelength to compare with your own."},
  {txt:"The data book value for the wavelength of red laser light: 650 nm.",a:1,why:"A data book value for a constant is not data you can compare with your own graph: if your aim is to find a value, the source must let you find the value."},
  {txt:"A graph from a school website showing a straight line of sin θ against order, with no data points or values given.",a:1,why:"An internet graph with no data cannot be used to find a value, so it does not score when the aim is to find a value."},
  {txt:"The results of a second experiment I carried out measuring the same wavelength using two slits.",a:0,why:"Data from a second experiment relevant to the same aim is allowed."}]},
 {t:'mcq',q:"Which is the best reference for a web page that you used?",opts:["www.physicslab.example/gratings.html","A website about gratings that I found on Google","University Physics Teaching Laboratory. Measuring wavelength with a diffraction grating [Internet]. 2024 [cited 2026 Jan 14]. Available from: www.physicslab.example/gratings.html","Physics lab handout, 2024"],ans:2,why:"It has the author or organisation, the title, the year, the date you accessed it and the address. A home page address alone, or an address with no date, is not enough."},
 {t:'sort',q:"Would this reference score the mark (3e)?",labels:['Would score','Would not score'],items:[
  {txt:"[1] Wilson J. Physics for Higher. 2nd ed. Glasgow: Example Press; 2022. p. 134.",a:0,why:"A book needs the author, title, publisher, year and page number: all here."},
  {txt:"[2] www.physicslab.example/gratings.html",a:1,why:"A web address alone is never a reference: there is no author, title, year or date accessed."},
  {txt:"[3] University Physics Teaching Laboratory. Measuring wavelength with a diffraction grating [Internet]. 2024. Available from: www.physicslab.example/gratings.html",a:1,why:"The date you accessed the website is missing. Web pages change, so it is needed."},
  {txt:"[4] Example Institute of Physics. Diffraction and interference [Internet]. 2023 [cited 2026 Feb 3]. Available from: www.institute.example/diffraction",a:0,why:"Organisation, title, year, date accessed and address."}]},
 {t:'write',q:"A student's results are described below. Write the comparison with the source, then give the reference.",scen:HS,useSource:true,
  hint:(sc,tx)=>{const ref=tx.split('\n').slice(-1)[0]||tx;return [{ok:/same|agree|similar|different|differ|consistent|within/i.test(tx),m:'Says whether the results agree or differ'},{ok:/\d/.test(tx)&&/because|since|so |which/i.test(tx),m:'Uses numbers from both data sets, and gives a reason'},{ok:/(accessed|cited)/i.test(tx)||/p\.\s*\d|page/i.test(tx),m:'Reference includes the date accessed (or a page number for a book)'}]},
  checks:["I said what MY data shows and what the SOURCE data shows.","I compared actual numbers or the gradient or value.","My reference has the author or organisation, title, year and date accessed.","I would cite it in the text with a number, and list the reference at the end."]}
 ]},
{id:'analysis',name:'Analysis',icon:'🧮',marks:'1 mark (6)',blurb:'Use the gradient of your line of best fit to find the quantity you need, show a sample calculation and say what it means.',
 steps:[
 {t:'mcq',q:"A student plots kinetic energy Ek against v² for a trolley and wants to find its mass. What is the best analysis?",opts:["Calculate Ek ÷ v² for each point and average the answers","Take the gradient of the line of best fit and multiply it by 2","Use the last point on the graph: Ek ÷ v²","Take the biggest Ek in the table"],ans:1,why:"Ek = ½mv², so the gradient of Ek against v² is ½m and the mass is 2 × the gradient. Calculating a value from each point and averaging is not valid: the gradient of the line uses all the data."},
 {t:'sort',q:"Would this analysis score the mark?",labels:['Would score','Would not score'],items:[
  {txt:"From my graph, gradient = (3.9 − 0.5) ÷ (4.0 − 0.6) = 1.0 J per (m/s)². Since Ek = ½mv², the gradient is ½m, so the mass of the trolley is 2 × 1.0 = 2.0 kg.",a:0,why:"A meaningful calculation from the gradient, showing the working and saying what the gradient means."},
  {txt:"I worked out the mass for every point and the average was 2.1 kg.",a:1,why:"Invalid averaging: use the gradient of the line, which uses all the data."},
  {txt:"My graph is a straight line so my experiment worked.",a:1,why:"This is a description, not an analysis. At Higher, a calculation scores better than words."},
  {txt:"The gradient was 1.0 so the mass was 1.0 kg.",a:1,why:"The gradient is ½m, not m, so the calculation does not give the mass. The calculation must have a physical meaning."}]},
 {t:'calc',q:"Use the gradient to find the quantity. Work out each answer, then check it.",need:4},
 {t:'write',q:"Write the analysis for this experiment.",scen:HS,useAna:true,boxes:[["Your analysis: show a sample calculation, with units, and say what your result means","e.g. Since … the gradient is …, so …"]],
  hint:(sc,tx)=>[{ok:/gradient/i.test(tx),m:'Uses the gradient of the line of best fit'},{ok:/[×x÷\/=]/.test(tx)&&/\d/.test(tx),m:'Shows a calculation with numbers'},{ok:/mean|means|represent|so the|which is|equal/i.test(tx),m:'Says what the result means'}],
  checks:["I used the gradient of my line, not an average of values from each point.","I showed my working with units.","I said what the gradient means in this experiment.","I compared my value with the value from my source."]}
 ]},
{id:'conclusion',name:'Conclusion',icon:'✅',marks:'1 mark (7)',blurb:'Answer your aim and give evidence from ALL your data: your own and the second source.',
 steps:[
 {t:'sort',q:"The aim was to determine the wavelength of a laser from a graph. Your value was 641 nm; the source data gave 633 nm. Would this conclusion score?",labels:['Would score','Would not score'],items:[
  {txt:"The wavelength of the laser light is (6.4 ± 0.3) × 10² nm, from the gradient of my graph. The data from my source gives 633 nm, which is within the uncertainty of my value, so my results agree with the source.",a:0,why:"Answers the aim with a value, and uses both sets of data."},
  {txt:"The wavelength of the laser light is 641 nm.",a:1,why:"This only uses your own data. The conclusion must be supported by all the data in the report, including the source."},
  {txt:"My results show the wavelength is 641 nm, so my experiment worked well.",a:1,why:"There is no reference to the source data, and 'worked well' is not evidence."},
  {txt:"My graph was a curve, which confirms the relationship.",a:1,why:"A curve cannot confirm a relationship or a law."}]},
 {t:'mcq',q:"Your points follow a straight line that does not go through the origin. Which conclusion is best?",opts:["The two quantities are directly proportional","There is a linear relationship between the two quantities","The two quantities are inversely proportional","The graph proves the law"],ans:1,why:"'Linear relationship' is correct for any straight line of best fit. Direct proportion needs the line to pass through the origin, within your uncertainties."},
 {t:'mcq',q:"Your own results and the results in your source disagree. What should your conclusion do?",opts:["Ignore the source and use only your own data","Use only the source, because it is published","State both results and say that they disagree, with a possible reason","Say the source must be wrong"],ans:2,why:"The conclusion must be supported by all the data. If they disagree, say so and give a reason, for example a factor from your evaluation."},
 {t:'write',q:"Write a conclusion for this experiment. Imagine your graph was a straight line and the source agreed with it within your uncertainty.",scen:HS,useRel:true,boxes:[["Your conclusion","My results show…"]],
  hint:(sc,tx)=>[{ok:sc.aimType==='value'?/\d/.test(tx):/proportional|linear/i.test(tx),m:sc.aimType==='value'?'Gives the value you found, with a number':"States the relationship (uses 'linear' or 'proportional')"},{ok:/source|data|literature|textbook|published|handout|website|page/i.test(tx),m:'Refers to the second source as well as your own results'},{ok:/because|since|graph|gradient|straight line|origin|within/i.test(tx),m:'Gives evidence from the data'}],
  checks:["My conclusion answers my aim.","I used my own data AND the source data.","I used 'linear relationship' unless the line goes through the origin.","I did not claim that a curve confirms a relationship."]}
 ]},
{id:'evaluation',name:'Evaluation',icon:'🧐',marks:'3 marks (8)',blurb:'Look for where a measurement you wrote down does not match the real value. Give evaluative statements about your own experiment: a specific factor, how it affected your results, and what to do about it. Aim for three, each justified. Start by being the examiner, then write them yourself bit by bit.',
 steps:[
 {t:'evalMarkH',q:'Start here, be the examiner. Decide which of these evaluative statements would earn a mark.'},
 {t:'evalFind',q:'Find the factor: which measurement does not match the real value, and why?',need:3},
 {t:'evalL1',q:'Level 1: choose the factor, then its effect, then how to improve it.',need:4},
 {t:'evalL2',q:'Level 2: choose the factor from a list, then write the effect or the improvement yourself.',need:3},
 {t:'evalL3H',q:'Level 3: write one whole justified evaluative statement yourself, one part at a time.',need:3},
 {t:'write',q:"Level 4: now write three evaluative statements for one of the virtual experiments, then compare them with the checks.",scen:HS,manual:[["Statement 1: the factor, its effect on your results, and the improvement","e.g. 'The… This meant that… To reduce this I would…'"],["Statement 2: a different factor, its effect and the improvement","e.g. 'The… This meant that… To reduce this I would…'"],["Statement 3: a different factor, its effect and the improvement","e.g. 'The… This meant that… To reduce this I would…'"]],
  hint:(sc,tx)=>[{ok:!/human error/i.test(tx),m:"Does not rely on 'human error'"},{ok:(tx.match(/would|could|should|to reduce|so that|instead/gi)||[]).length>=2,m:'Says what to do about at least two of them'},{ok:tx.trim().length>200,m:'Enough detail for three statements'}],
  checks:["Each factor is specific to this experiment and this data.","I said how each one changed the results.","Each improvement deals with that exact problem and would really make a difference.","I did not suggest repeats if my repeats barely varied.","I did not copy a statement from an example."]}
 ]}
];
