/* All the site's content lives here. Edit this file, then run: python3 build.py
   Sources: Luke's N5 Guide to Practical Work, Assignment check list, Prep/ evaluation + underlying-physics exemplar summaries,
   Methods/ folder (ohms_law, specific_heat_capacity...), SQA N5 Physics assignment mark scheme.
   CHECK: the mark allocation in MARKS below follows the SQA N5 assignment (20 marks); please confirm against your marking instructions. */

const COURSES={
 n5:{name:'National 5 Physics',short:'National 5',ready:true,total:20,scaled:28,time:'1 hour 30 minutes'},
 higher:{name:'Higher Physics',short:'Higher',ready:false}
};

/* ---------- Practice experiments. Each one is used for the section practice AND the virtual lab. ---------- */
const SCEN={
 gas:{id:'gas',name:"Pressure and temperature of a gas",
  ctx:"A student seals a fixed mass of air in a flask connected to a pressure sensor. The flask is placed in a water bath whose temperature is slowly raised. The volume of the air does not change. A thermometer measures the temperature of the water, and the student waits for the air to reach the same temperature before each pressure reading.",
  apparatus:["sealed flask of air","pressure sensor and display (reads in kPa)","water bath and heater","thermometer"],
  iv:{name:'temperature of the gas',sym:'T',unit:'°C',head:'Temperature',vals:[20,30,40,50,60,70,80,90],dp:0},
  dv:{name:'pressure of the gas',sym:'P',unit:'kPa',head:'Pressure',dp:1},
  titleKw:[['pressure'],['temperature']],
  aimKw:[['relationship','how','determine','verify'],['pressure'],['temperature']],
  rel:'direct',plotDesc:'pressure against temperature in kelvin',aimType:'rel',
  deriv:{head:'Temperature',unit:'K',f:x=>x+273,dp:0,onX:true,hdRe:/kelvin|\(\s*k\s*\)|\bk\b/i,hint:'e.g. temperature (K)',how:'add 273 to the temperature in °C',abs:.6,rel:0,
   note:'Remember: for this experiment you plot pressure against the temperature in kelvin (°C + 273).',
   axisMsg:'Correct. For a direct proportion the temperature must be in kelvin (°C + 273): pressure is zero at 0 K, so the graph then goes through the origin.',
   wrongMsg:'A graph against the temperature in °C does not go through the origin. Use the temperature in kelvin (°C + 273) on the x-axis.',labelEg:'Temperature (K)'},
  sim:{make:r=>({k:(100+Math.floor(r()*13))/293}),f:(x,p)=>p.k*(x+273),noise:.008,absn:.4,truth:p=>p.k*273,
   gradMeaning:'P is directly proportional to T in kelvin, so the gradient of P against T (in K) is the constant P ÷ T, in kPa per kelvin.',
   final:{prompt:'Use your gradient to predict the pressure of the gas at 0 °C (273 K).',calc:m=>m*273,unit:'kPa',tol:.1}},
  source:"Practice source: a textbook states that for a fixed mass of gas at constant volume, the pressure is directly proportional to the temperature in kelvin (P1/T1 = P2/T2).",
  relText:"pressure is directly proportional to temperature in kelvin",
  phys:{pts:[
   "Defines pressure as force per unit area (P = F/A), and says gas pressure comes from particles colliding with the walls of the container.",
   "Says the temperature of a gas is related to the average kinetic energy (speed) of its particles.",
   "Explains in terms of kinetic theory: at a higher temperature the particles move faster, so they hit the walls harder and more often, so the pressure is greater.",
   "States the gas law P1/T1 = P2/T2 (or P/T = constant) for a fixed mass of gas at constant volume, with symbols named and temperature in kelvin.",
   "Converts correctly: kelvin = °C + 273, and says that pressure is directly proportional to the temperature in kelvin, so P against T (K) is a straight line through the origin.",
   "Says what the gradient means (the constant P/T) and why volume and mass of gas must stay constant."],
   boxes:[["Define the quantities you will measure","e.g. what is pressure? what does the temperature of a gas tell you about its particles?"],["The rule linking them","Write the equation with every symbol named and its unit. Which temperature scale must you use?"],["Explain the rule using kinetic theory","What happens to the particles when the temperature rises, and why does the pressure change?"]]},
  proc:["Which equipment did you use and how was it set up?","What did you change (independent variable) and how?","What did you measure (dependent variable) and with what?"],
  factors:[
   {t:"The thermometer measures the temperature of the water, not the air in the flask, and the air may not have reached the same temperature.",sig:true,why:"A specific, significant factor: the temperatures you recorded for the gas would be wrong whenever the air lags behind the water.",fix:"Wait several minutes before each reading, or place the thermometer inside the flask."},
   {t:"The air in the tube between the flask and the pressure sensor is not heated, so it stays near room temperature.",sig:true,why:"Part of the gas is not at the temperature you recorded, so the pressure does not match the temperature.",fix:"Use a shorter tube, or put as much of the tube as possible in the water bath."},
   {t:"There might have been human error when taking readings.",sig:false,why:"Does not name an actual factor, so cannot be credited."},
   {t:"A more accurate pressure sensor should be used.",sig:false,why:"The pressure is about 100 kPa and the sensor reads to 0.1 kPa, so a finer sensor would not significantly change the result."},
   {t:"More repeat readings should be taken.",sig:false,why:"Only worth saying if your repeats varied a lot. Here they agree to within about 1%."}]},

 lv:{id:'lv',name:"Latent heat of vaporisation of water",
  ctx:"A student stands an electric kettle (rated at 2000 W) on a balance. When the water is boiling steadily, the balance is zeroed and then shows how much mass has been lost from the kettle as steam. The student records the mass lost at different times with a stopwatch. The kettle is kept switched on throughout, and the power is assumed to stay at 2000 W.",
  apparatus:["electric kettle (2000 W)","balance (reads in grams)","stopwatch"],
  iv:{name:'time since the balance was zeroed',sym:'t',unit:'s',head:'Time',vals:[60,120,180,240,300,360,420,480,540,600],dp:0},
  dv:{name:'mass of water lost as steam',sym:'m',unit:'g',head:'Mass lost',dp:0},
  titleKw:[['latent','vaporisation','vaporization','boil'],['water']],
  aimKw:[['determine'],['latent','vaporisation','vaporization']],
  rel:'direct',plotDesc:'mass lost against time',aimType:'value',aimText:'Aim: To determine the specific latent heat of vaporisation of water.',
  sim:{make:r=>({eff:.9+r()*.07}),f:(x,p)=>p.eff*2000*x/2.26e6*1000,noise:.01,absn:2,truth:p=>2.26e6,
   gradMeaning:'The energy supplied is E = Pt and the energy needed to turn mass m of water into steam is E = mLv, so m = (P/Lv) × t. The gradient of mass lost against time is P/Lv, so Lv = P ÷ gradient. Use grams per second for the gradient, then convert grams to kilograms (× 1000 on the top of the fraction).',
   after:'The kettle loses some heat to the room, so a value a little higher than the data book value is expected: this is what your evaluation should explain.',
   final:{prompt:'Use your gradient to calculate the specific latent heat of vaporisation of water (type it like 2.4e6).',calc:m=>2000*1000/m,unit:'J/kg',tol:.1}},
  source:"Practice source: a data book gives the specific latent heat of vaporisation of water as 2.26 × 10⁶ J/kg.",
  relText:"mass lost is directly proportional to the time, and the specific latent heat of vaporisation of water comes out close to 2.3 × 10⁶ J/kg",
  phys:{pts:[
   "Defines specific latent heat of vaporisation: the energy needed to change 1 kg of a liquid into a gas at its boiling point, with no change in temperature.",
   "Gives E = mLv with every symbol named and its unit (E in joules, m in kg, Lv in J/kg).",
   "Gives E = Pt for the energy supplied by the kettle and combines the equations: m = (P/Lv) × t.",
   "Says the mass lost is directly proportional to the time, so mass lost against time is a straight line through the origin, and what the gradient means (P/Lv).",
   "Explains why the temperature stays at 100 °C: the energy goes into breaking the bonds between particles so they escape as steam, not into making them move faster.",
   "States the assumption that all the energy from the kettle is used to turn water into steam (and that the power stays constant)."],
   boxes:[["Define the quantity you will find","e.g. what is specific latent heat of vaporisation? what happens to the temperature?"],["The equations that link the quantities","Write them with every symbol named and its unit. How do you find the energy supplied?"],["What the equations predict for your graph, and why","What shape of graph? What does the gradient mean? What happens to the particles?"]]},
  proc:["Which equipment did you use and how was it set up?","What did you change (independent variable) and how?","What did you measure (dependent variable) and with what?"],
  factors:[
   {t:"Some of the energy from the kettle is lost to the surroundings, so not all of it is used to turn water into steam.",sig:true,why:"A specific, significant cause: less water boils away than the calculation assumes, so the calculated latent heat is too high.",fix:"Wrap the kettle in insulation, or compare the energy supplied with the energy the water needs using a joulemeter."},
   {t:"The power of the kettle was taken from its rating label and not measured, and may not be 2000 W.",sig:true,why:"The calculation of the latent heat uses the power, so an error in the power gives the same percentage error in the result.",fix:"Measure the power with a power meter or a joulemeter."},
   {t:"There could be human error when starting and stopping the stopwatch.",sig:false,why:"A fraction of a second in times of many minutes is insignificant, and 'human error' on its own is not a factor."},
   {t:"A more accurate balance should be used.",sig:false,why:"The mass lost is hundreds of grams and the balance reads to 1 g, so this would not significantly change the result."},
   {t:"More repeat readings should be taken.",sig:false,why:"Only worth saying if your repeats varied a lot. Here they agree to within about 1%."}]},
 hooke:{id:'hooke',name:"Force and extension of a spring",
  ctx:"A student hangs weights from the end of a spring and uses a metre stick to measure how much longer the spring becomes. The same spring is used every time and it is never stretched beyond its elastic limit.",
  apparatus:["spring","slotted weights and holder (weight in newtons)","clamp stand","metre stick"],
  iv:{name:'weight hung from the spring',sym:'F',unit:'N',head:'Weight',vals:[1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,6],dp:1},
  dv:{name:'extension of the spring',sym:'x',unit:'mm',head:'Extension',dp:0},
  titleKw:[['force','weight','load','mass'],['extension','stretch','length']],
  aimKw:[['relationship','how','determine','verify'],['force','weight','load','mass'],['extension','stretch','length']],
  rel:'direct',plotDesc:'extension against force',aimType:'rel',
  sim:{make:r=>({k:25+Math.floor(r()*30)}),f:(x,p)=>x/p.k*1000,noise:.004,absn:1.0,truth:p=>p.k,
   gradMeaning:'The gradient of extension against force is 1/k (in mm per N), so k = 1000 ÷ gradient in N/m.',
   final:{prompt:'Use your gradient to calculate the spring constant k of the spring (in N/m).',calc:m=>1000/m,unit:'N/m',tol:.1}},
  source:"Practice source: a textbook states that for a spring within its elastic limit, the extension is directly proportional to the force applied (F = kx).",
  relText:"extension is directly proportional to the force applied",
  phys:{pts:[
   "Defines force or weight (the weight of a mass is W = mg, measured in newtons) and extension (the increase in length of the spring).",
   "States the spring law F = kx with symbols named and units (k = spring constant, N/m).",
   "Says that within the elastic limit the extension is directly proportional to the force, so a graph of extension against force is a straight line through the origin.",
   "Explains what elastic means (the spring returns to its original length when the force is removed) and what the elastic limit is.",
   "Says what the gradient of the graph means (extension against force has gradient 1/k).",
   "Explains why: a bigger force stretches the bonds between the atoms in the spring further apart, by a bigger amount."],
   boxes:[["Define the quantities you will measure","e.g. what is extension? how is the force on the spring found?"],["The rule linking them","Write the equation with every symbol named and its unit."],["What the rule predicts for your graph, and why","What shape of graph? What happens at the elastic limit?"]]},
  proc:["Which equipment did you use and how was it set up?","What did you change (independent variable) and how?","What did you measure (dependent variable) and with what?"],
  factors:[
   {t:"The metre stick was read by eye from different positions, so parallax changes the reading of the end of the spring.",sig:true,why:"A specific cause that changes the extension readings by a few millimetres, which matters when the extensions are small.",fix:"Fix a pointer to the bottom of the spring and read the ruler with a set square so it is always read at the same angle."},
   {t:"The unstretched length of the spring was not measured carefully, so every extension is wrong by the same amount.",sig:true,why:"An error in the starting length shifts every extension, so the line would not pass through the origin.",fix:"Measure the length of the spring with only the weight holder on, and subtract this from every length."},
   {t:"There could have been human error somewhere.",sig:false,why:"Does not name a factor, so cannot be credited."},
   {t:"A heavier spring should have been used.",sig:false,why:"There is no reason given why the spring was a problem, and no link to the accuracy of the readings."},
   {t:"A more accurate stopwatch should be used.",sig:false,why:"A stopwatch is not part of this experiment."}]}
};

/* ---------- Marks map (N5 assignment, 20 marks) ---------- */
const MARKS=[
 {id:'title',code:'Title',marks:1,sec:'Title',title:'An informative title',sect:'title',
  wants:["Tells a reader what your experiment is about in as few words as possible.","Often just a shorter version of your aim: someone should be able to guess your aim from it."],
  ask:["Could someone who has never seen your report tell what you investigated?","Does it name the quantities you studied?"],tip:"A title like 'Physics assignment' scores nothing."},
 {id:'aim',code:'Aim',marks:1,sec:'Aim',title:'An aim that describes the purpose of the investigation',sect:'aim',
  wants:["A clear statement of what you are trying to find out. Use 'determine' (a relationship or a value) or 'verify' (a law).","At N5 your aim should be about a relationship between two quantities."],
  ask:["What did you change and what did you measure?","Could your aim be answered with just 'yes' or 'no'? If so, rewrite it.","Does your aim match the experiment you actually did?"],tip:"If your aim is a relationship, your conclusion must state that relationship."},
 {id:'phys',code:'Physics',marks:3,sec:'Underlying physics',title:'Underlying physics relevant to the aim',sect:'physics',
  wants:["Marked on the whole report as limited (1), reasonable (2) or good (3) understanding.","Defines the quantities, gives the equations with every symbol named, and explains why the pattern happens.","Everything you write is about your aim, not general background."],
  ask:["Which rule links your two quantities and what does it predict for your graph?","Can you explain why the pattern happens, not only what it is?","For gas experiments: have you explained it in terms of particle collisions?"],tip:"Never write something you do not understand: it is obvious to a marker. The physics does not need to be perfect, but it does need to be yours."},
 {id:'m3a',code:'3a',marks:1,sec:'Data',title:'A brief description of the experiment',sect:'procedure',
  wants:["3 to 4 sentences so a reader can visualise what you did (they do not have to be able to repeat it).","The setup, the independent variable and how you changed it, the dependent variable and how you measured it."],
  ask:["Have you named the key equipment and said how it was used?","Have you said what you changed and what you measured?"]},
 {id:'m3b',code:'3b',marks:1,sec:'Data',title:'Sufficient raw data',sect:'table',
  wants:["At least 5 different values of the independent variable.","Repeats: ideally repeat the whole experiment 3 times, not the same reading 3 times in a row."],
  ask:["How many different values did you use?","Are your repeats real repeats?"]},
 {id:'m3c',code:'3c',marks:1,sec:'Data',title:'Raw data in a table with headings and units',sect:'table',
  wants:["A column for each set of measurements, including each repeat and the average.","Every column heading has a quantity and a unit, usually in brackets, with units kept out of the cells.","Only raw data: the readings straight from your instruments."],
  ask:["Does every column, including the repeats and the average, have a unit?","Is everything in the table a raw reading or a value you calculated from one?"]},
 {id:'m3d',code:'3d',marks:1,sec:'Data',title:'Values correctly calculated from the raw data',sect:'table',
  wants:["Averages and any other calculated values are correct.","Show how you calculated an average at least once (an example calculation)."],
  ask:["Have you shown one worked example for each calculated column?"]},
 {id:'m3e',code:'3e',marks:1,sec:'Data',title:'Comparative data from a second source',sect:'comparison',
  wants:["Data or a result from the internet, a book or a journal that you can compare with your own."],
  ask:["Is the source about the same relationship or quantity?"]},
 {id:'m3f',code:'3f',marks:1,sec:'Data',title:'A reference for the source',sect:'comparison',
  wants:["Enough detail for someone else to find the source again, such as the full web address or book title."],
  ask:["Could someone find your source from the reference alone?"]},
 {id:'m4a',code:'4a',marks:1,sec:'Graph',title:'The correct type of graph',sect:'graph',
  wants:["A scatter graph with a line of best fit.","The independent variable is usually on the x-axis.","Plot a graph that will give a straight line if you are testing direct or inverse proportion (for inverse proportion plot one variable against 1 over the other)."],
  ask:["Which variable goes on which axis?","If the points follow a straight line, did you use a ruler? If they curve, did you draw the curve freehand?"]},
 {id:'m4b',code:'4b',marks:1,sec:'Graph',title:'Suitable scales',sect:'graph',
  wants:["Scales that use as much of the graph paper as possible, with even steps."],
  ask:["Do your points fill more than half of each axis?"]},
 {id:'m4c',code:'4c',marks:1,sec:'Graph',title:'Suitable labels and units on the axes',sect:'graph',
  wants:["Each axis labelled with the quantity and its unit."],ask:["Does each axis have a quantity and a unit?"]},
 {id:'m4d',code:'4d',marks:1,sec:'Graph',title:'Points plotted accurately, with a best-fit line or curve',sect:'graph',
  wants:["Points plotted to within half a small square.","A line of best fit that balances the points. Once it is drawn, analyse the line, not the points."],
  ask:["Does your line have about as many points above it as below?","If your points support a direct proportion, does your line go through the origin? (Never force it through the origin if they do not.)"]},
 {id:'m5',code:'5',marks:1,sec:'Analysis',title:'Experimental data compared with the source data',sect:'comparison',
  wants:["Say what your graph shows and compare it with your source: 'My graph shows the same as … (source)' or 'is different because …'."],
  ask:["Have you said whether your results agree with your source?"]},
 {id:'m6',code:'6',marks:1,sec:'Conclusion',title:'A conclusion related to the aim and supported by the data',sect:'conclusion',
  wants:["If you measured a value, the final value you calculate from your graph.","If you determined or verified a relationship, state the relationship and the evidence for it (the shape of the graph)."],
  ask:["Does your conclusion answer your aim?","Have you given evidence, such as 'because my graph is a straight line through the origin'?"]},
 {id:'m7',code:'7',marks:2,sec:'Evaluation',title:'A factor that affected reliability, accuracy or precision, and what was or could be done about it',sect:'evaluation',
  wants:["Mark 1: a specific factor that had a significant effect on your results.","Mark 2: what you did, or could do, to reduce that factor. You cannot get the second mark without the first."],
  ask:["Is it specific to YOUR experiment, not just 'human error'?","Does your fix deal with that exact problem?","Would 'more repeats' help? Only if your repeats actually varied a lot."],tip:"Several candidates scored 0 because they ran out of time and never wrote the evaluation."},
 {id:'m8',code:'8',marks:1,sec:'Report',title:'A report that can be easily followed',sect:null,
  wants:["Sections in a logical order with clear headings, calculations shown, and the report easy to follow from start to finish."],
  ask:["Does every part have a heading?","Are the sections in the order of the experiment?"]}
];


/* ---------- Key insights from the SQA N5 Physics course reports (2025 report read in full; 2024 and 2026 findings agree), paraphrased.
   sec = practice section, m = mark ids it applies to, at = a point in the graph/table tools where it is shown. yr = years flagged. ---------- */
const CR_SRC="SQA N5 Physics course reports (2025, with the same issues flagged in 2024 and 2026)";
const CR=[
 {sec:'title',m:['m8'],t:"Most candidates get the title mark. Do not lose an easy mark with a vague title.",yr:'2025'},
 {sec:'aim',m:['aim'],t:"An aim that can be answered yes or no (for example 'To find out if voltage affects current in a resistor') is not acceptable at N5.",yr:'2024 2025 2026'},
 {sec:'aim',m:['aim'],t:"Some aims were below N5 level, such as how mass affects weight, or how the height an object is dropped from affects the time to fall.",yr:'2025 2026'},
 {sec:'aim',m:['aim'],t:"The aim must match the experiment you actually did. 'To investigate Ohm's law' with a lamp does not. 'How mass affects acceleration' does not if you changed the pulling mass rather than the mass being accelerated.",yr:'2025 2026'},
 {sec:'aim',m:['aim','m6'],t:"If your aim is a relationship between two quantities, you must establish that relationship (for example direct proportion or a linear relationship) in your conclusion to get the conclusion mark.",yr:'2025'},
 {sec:'physics',m:['phys'],t:"Few candidates get all 3 marks here. Many show only limited understanding. The marks go to candidates who relate the physics ideas to THEIR topic and explain them in depth.",yr:'2024 2025 2026'},
 {sec:'physics',m:['phys'],t:"Topics with physics above N5 (light-dependent resistors, thermistors, solar cells) made it hard to show understanding, and so did topics below N5 (the time taken for objects to fall). Some candidates copied word for word from their references.",yr:'2024 2025 2026'},
 {sec:'procedure',m:['m3a'],t:"Many candidates wrote an overlong description that amounted to a full procedure. You need a brief description: at the very least, what you changed and what you measured. A few did not say either.",yr:'2025 2026'},
 {sec:'table',m:['m3b'],t:"Give the actual raw results, not just the averages, and make sure you took repeated readings. Both were missed by a few candidates.",yr:'2025 2026'},
 {sec:'table',m:['m3b'],t:"Include any data needed to check a value you calculate later, such as the mass of the material you heated in a specific heat capacity experiment.",yr:'2025'},
 {sec:'table',m:['m3b'],t:"Data from a computer simulation is not acceptable as experimental raw data. That is why the virtual experiments here are for practice only.",yr:'2025'},
 {sec:'table',m:['m3c'],t:"Make sure the heading over your data columns also covers the mean column, and that every column has a unit. A few candidates lost the mark for each.",yr:'2025 2026',at:'head'},
 {sec:'table',m:['m3c'],t:"Check the prefix on units. Current in tens or hundreds of amps rather than milliamps is an easy mistake to make in an Ohm's law experiment.",yr:'2025',at:'head'},
 {sec:'table',m:['m3d'],t:"Round correctly and use a sensible number of significant figures. Simple copying errors cost marks, so check every calculation.",yr:'2025 2026',at:'mean'},
 {sec:'table',m:['m3d'],t:"If your aim involves a derived quantity (for example resistance from current and voltage), you must calculate its values. All the processed data counts, including gradients.",yr:'2025',at:'mean'},
 {sec:'table',m:['m3d'],t:"When you calculate a gradient, use two points on your line of best fit, not values from your data table.",yr:'2025 2026',at:'grad'},
 {sec:'graph',m:['m4a'],t:"Make a scatter graph. Some candidates joined their points with straight line segments, which is a line graph and does not get the mark.",yr:'2025 2026',at:'axes'},
 {sec:'graph',m:['m4b'],t:"Use a scale that is linear over the whole range and check no values are missed. Non-linear scales lose the scale mark and make it impossible to give the plotting mark too.",yr:'2025 2026',at:'scale'},
 {sec:'graph',m:['m4b'],t:"Choose a scale that makes it easy for a marker to check your plotting accuracy. Use graph paper with major and minor gridlines, not squared paper.",yr:'2025',at:'scale'},
 {sec:'graph',m:['m4c'],t:"Labels and units for the axes can simply be copied from the headings in your table.",yr:'2025',at:'labels'},
 {sec:'graph',m:['m4d'],t:"Plot to within half a minor division. Use a small neat × or +, not a large blob, so the marker can see how accurate you were.",yr:'2024 2025 2026',at:'plot'},
 {sec:'graph',m:['m4d'],t:"Common best-fit mistakes: a straight line when a curve fits better, a line forced through the origin when the points do not support it, a wobbly curve with no consistent trend, and heavy or 'hairy' lines.",yr:'2024 2025 2026',at:'line'},
 {sec:'graph',m:['m4a'],t:"There are no marks for graphing data from a website, a book or a simulation: graph your own experimental data.",yr:'2025'},
 {sec:'comparison',m:['m3e'],t:"Find your own internet or book data to compare with yours. It must be comparable to your experimental data. Your teacher cannot give you data or point you to a source.",yr:'2025'},
 {sec:'comparison',m:['m3f'],t:"Give enough detail for someone else to find it: the full web address for a website, or the title, author, page number and edition number or ISBN for a book. Put the reference beside the data, or cite it clearly and reference it later.",yr:'2025 2026'},
 {sec:'comparison',m:['m5'],t:"Do not claim more than the sources show. 'Both sources show that pressure is directly proportional to temperature' loses the mark if one of them does not show that.",yr:'2025 2026'},
 {sec:'conclusion',m:['m6'],t:"When your aim is a relationship, say what the relationship is, for example 'for a fixed mass of gas at constant temperature, pressure is inversely proportional to volume'. Saying it 'worked' is not enough.",yr:'2025 2026'},
 {sec:'conclusion',m:['m6'],t:"Your conclusion must be supported by ALL the data in your report. If your results and the source disagree, say so, for example 'The internet value was 4180 but my experiment gave 5600'.",yr:'2025 2026'},
 {sec:'conclusion',m:['m6'],t:"If your aim was to find a value, mention the value from your source as well as the one you found.",yr:'2025'},
 {sec:'evaluation',m:['m7'],t:"Only some candidates identified a factor that would have had a significant effect. Many simply wrote 'repeat more' or 'take more data points' with no evidence in their results that it would help. Statements like these are unlikely to score.",yr:'2024 2025 2026'},
 {sec:'evaluation',m:['m7'],t:"You do not have to use the words reliability, accuracy or precision, but if you do, use them correctly.",yr:'2024 2025 2026'},
 {sec:'evaluation',m:['m7'],t:"Do not copy or memorise example evaluations (including the SQA exemplars). They may not fit your experiment. What you write must be about YOUR procedure.",yr:'2025'},
 {sec:'title',m:['m8'],t:"Most reports are now clear and concise. Headings help a marker find where to give marks.",yr:'2025'}
];
const crFor=f=>CR.filter(f);

/* ---------- Practice sections: each is a sequence of scaffolded steps ---------- */
const SECTIONS=[
{id:'title',name:'Title',icon:'🏷️',marks:'1 mark',blurb:'Write a title that says what the experiment is about, in as few words as possible.',
 steps:[
 {t:'mcq',q:"A student measures the pressure of a trapped gas as its volume is changed. Which is the best title?",opts:["Physics assignment","Gas experiment","An investigation of how the pressure of a gas depends on its volume","Pressure"],ans:2,why:"It names both quantities and tells you what was done. 'Physics assignment' and 'Gas experiment' say nothing about what was investigated, and 'Pressure' names only one quantity."},
 {t:'mcq',q:"Which title tells you the most about an experiment where a student hangs weights on a spring and measures how far it stretches?",opts:["Springs","An investigation to determine the relationship between the force applied to a spring and its extension","Hooke's law experiment, 2025","My results"],ans:1,why:"It names the two quantities (force and extension) and the object (a spring). 'Hooke's law experiment' sounds fine, but a reader who does not know Hooke's law learns nothing."},
 {t:'write',q:"Write a title for this experiment.",scen:['gas','lv','hooke'],boxes:[["Your title","e.g. An investigation of…"]],
  hint:(sc,tx)=>[{ok:sc.titleKw.every(g=>g.some(w=>tx.toLowerCase().includes(w))),m:'Names both quantities from the experiment'},{ok:tx.trim().split(/\s+/).length>=4&&tx.trim().split(/\s+/).length<=22,m:'Short but informative (about 4 to 20 words)'},{ok:!/^\s*(physics|assignment|experiment|my)\b/i.test(tx),m:"Not a vague label like 'Physics assignment'"}],
  checks:["Would a stranger know what was investigated?","Does it name the quantities, not just the topic?","Is it short (a shorter version of the aim)?"]}
 ]},
{id:'aim',name:'Aim',icon:'🎯',marks:'1 mark',blurb:'Write an aim that says what you are trying to find out: a relationship or a value, not a yes/no question.',
 steps:[
 {t:'sort',q:"Would this aim score the mark? Decide, then read why.",labels:['Would score','Would not score'],items:[
  {txt:"To determine the relationship between the voltage across a resistor and the current through it.",a:0,why:"States what is being determined and names both quantities."},
  {txt:"To find out if voltage affects current in a resistor.",a:1,why:"Can be answered yes or no. At N5 your aim should be about a relationship between two quantities."},
  {txt:"To determine the specific heat capacity of aluminium.",a:0,why:"Determining a value is a suitable aim."},
  {txt:"To investigate Ohm's law. (The experiment used a filament lamp.)",a:1,why:"The aim does not match the experiment: a filament lamp does not obey Ohm's law, so the aim and the experiment disagree."},
  {txt:"To find out how mass affects weight.",a:1,why:"Below N5 level. Weight = mass × gravitational field strength is covered before N5, so it is not a suitable investigation."},
  {txt:"To verify the relationship between the pressure and volume of a fixed mass of gas at constant temperature.",a:0,why:"'Verify' is a suitable verb for testing a law, and it names the quantities and the conditions."},
  {txt:"To see what happens when you stretch a spring.",a:1,why:"Too vague: which quantities, and what will you find out?"},
  {txt:"To determine how the extension of a spring depends on the force applied to it.",a:0,why:"Names the two quantities and the kind of finding (how one depends on the other)."}]},
 {t:'write',q:"Write an aim for this experiment. Your teacher would not write it for you, so do your own thinking.",scen:['gas','lv','hooke'],boxes:[["Your aim","To determine…"]],
  hint:(sc,tx)=>{const t=tx.toLowerCase();return [{ok:sc.aimKw.slice(1).every(g=>g.some(w=>t.includes(w))),m:'Names both quantities from the experiment'},{ok:/determin|verify/.test(t),m:"Uses 'determine' or 'verify'"},{ok:!/^\s*to\s+(find out|see|check|test)\s+(if|whether)/.test(t),m:'Not a yes/no question'},{ok:/relationship|depends|dependence|how /.test(t)||/value|specific|constant/.test(t),m:'Says what you will find out (a relationship or a value)'}]},
  checks:["Does it say what I am changing and what I am measuring?","Could it be answered with a plain 'yes' or 'no'?","Does it match the experiment I would actually do?"]}
 ]},
{id:'physics',name:'Underlying physics',icon:'⚛️',marks:'3 marks',blurb:'Show you understand the physics behind the experiment: define, give the rule with symbols, predict the graph and explain why.',
 steps:[
 {t:'mcq',q:"A student writes about the pressure of a gas. Which sentence shows the most understanding?",opts:["When the volume goes down the pressure goes up.","When the volume is smaller, the particles hit the container walls more often, so there is a bigger force on each square metre of wall and the pressure is greater.","Pressure and volume are related by a gas law.","Pressure is measured in kilopascals."],ans:1,why:"It explains why. The first just restates the pattern, the third names a law without saying anything, and the fourth is a fact that does not link to the aim. Markers want the reason behind the pattern."},
 {t:'mcq',q:"A student defines a quantity and gives an equation. Which is the better way to give the equation?",opts:["E = cmΔT","Eh = cmΔT, where Eh is the energy in joules, c is the specific heat capacity in J/kg/°C, m is the mass in kg and ΔT is the temperature change in °C.","The energy is found using a formula that involves mass and temperature.","Eh = cmΔT (this is in the data booklet)"],ans:1,why:"Every symbol is named and has its unit. This is what the 3/3 exemplars did."},
 {t:'write',q:"Write the underlying physics for this experiment, one box at a time. Write in your own words: do not write anything you do not understand.",scen:['gas','lv','hooke'],useBoxes:true,
  checksFrom:'phys',
  checks:["Every symbol in my equations is named and has a unit.","What I wrote is about this experiment, not general background.","I explained WHY the pattern happens, not only what it is."]}
 ]},
{id:'procedure',name:'Experiment description',icon:'🔧',marks:'1 mark (3a)',blurb:'Describe what you did in 3 to 4 sentences so a reader can picture the experiment.',
 steps:[
 {t:'mcq',q:"Which of these should NOT be in a brief description of your experiment?",opts:["The key equipment and how it was used","The independent variable and how you changed it","The exact list of every reading you took","How the dependent variable was measured"],ans:2,why:"The readings belong in your table. The description is just 3 to 4 sentences that let a reader visualise the experiment. They do not need to be able to repeat it."},
 {t:'write',q:"Describe this experiment in 3 to 4 sentences, using the three boxes as a guide.",scen:['gas','lv','hooke'],useProc:true,
  hint:(sc,tx)=>{const n=tx.split(/[.!?]+/).filter(s=>s.trim().length>8).length;return [{ok:n>=3&&n<=6,m:'About 3 to 4 sentences in total ('+n+' found)'},{ok:sc.apparatus.some(a=>tx.toLowerCase().includes(a.split(' ')[0].toLowerCase())),m:'Names some of the equipment'}]},
  checks:["I said what equipment I used and how it was connected or set up.","I said what I changed (independent variable) and how.","I said what I measured (dependent variable) and with what.","I did not list my readings or give the range."]}
 ]},
{id:'table',name:'Tables and data',icon:'📋',marks:'3 marks (3b, 3c, 3d)',blurb:'Record raw data with repeats, give every column a heading with a unit, and calculate averages correctly.',
 steps:[
 {t:'mcq',q:"Which is the best heading for a column of current readings?",opts:["Current","Current (A)","Current in the circuit is 0.20 A","I"],ans:1,why:"A quantity and a unit in brackets, with the unit kept out of the cells. Every column needs this, including the repeats and the average."},
 {t:'mcq',q:"A student times a trolley with a stopwatch, then calculates speed. Which can go in the raw data table?",opts:["The speeds only","The times only","Neither: raw data is never allowed","Both, but not the stopwatch times"],ans:1,why:"You can only take in RAW data: the readings straight from your instruments. The speeds are calculated, so they show how you used the data, but the times are the raw data."},
 {t:'mcq',q:"What is the best way to get repeated readings?",opts:["Take the same reading three times in a row","Repeat the whole experiment three times, resetting everything each time","Take one reading and multiply by three","Only repeat the readings that look wrong"],ans:1,why:"Repeating the full experiment catches problems that taking the same reading three times in a row would hide."},
 {t:'table',q:"Practise building a results table. The raw readings are filled in: give each column a proper heading and work out the average (and any other calculated column).",practice:true}
 ]},
{id:'graph',name:'Graphs',icon:'📈',marks:'4 marks (4a to 4d)',blurb:'Choose the axes, pick scales, label and plot points, draw a line of best fit and use its gradient.',
 steps:[
 {t:'mcq',q:"A student measures the pressure P and volume V of a gas and finds P gets smaller as V gets bigger. Which graph should they plot to test inverse proportion?",opts:["P against V","P against 1/V","V against P²","P against V, joined dot to dot"],ans:1,why:"If P is inversely proportional to V then P is directly proportional to 1/V, so P against 1/V is a straight line through the origin."},
 {t:'mcq',q:"The points on your graph look as if they follow a straight line. What do you draw?",opts:["Join each point to the next with a ruler","A freehand wavy line through the points","A ruler line of best fit with about as many points above as below","A line from the first point to the last point"],ans:2,why:"The line of best fit is what you analyse, so it must balance the points. If the points curve, draw a smooth freehand curve instead."},
 {t:'mcq',q:"For a direct proportion, what should your line of best fit do?",opts:["Always start at the first point","Go through the origin","Go through every point","Be as steep as possible"],ans:1,why:"Direct proportion means that when one quantity is zero, so is the other, so the line passes through the origin. But only draw it there if your points support it: forcing a line through the origin when they do not loses the line mark."},
 {t:'graph',q:"Practise the whole graph: axes, scales, labels, plotting, line and gradient.",practice:true}
 ]},
{id:'comparison',name:'Comparing with a source',icon:'🔎',marks:'3 marks (3e, 3f, 5)',blurb:'Compare your results with data from a second source, and give a reference for it.',
 steps:[
 {t:'sort',q:"Would this comparison score the mark? Imagine a student whose graph of extension against force was a straight line through the origin.",labels:['Would score','Would not score'],items:[
  {txt:"My graph shows the same as the graph in my source (Physics Today textbook, p.54): the extension of the spring is directly proportional to the force because both are straight lines through the origin.",a:0,why:"Says what both graphs show and compares them. The reference is identified."},
  {txt:"My results are good.",a:1,why:"No comparison is made: it does not say what the source shows or whether the results agree."},
  {txt:"My graph is different from the graph in the source because mine does not go through the origin, so I think my starting length was measured wrongly.",a:0,why:"A difference is also a valid comparison, as long as it is said clearly and the likely reason is given."},
  {txt:"I looked at the internet and found data.",a:1,why:"Does not say what the data showed, how it compares with yours, or which source it was."}]},
 {t:'write',q:"A student's results are described below. Write the comparison with the source, then say how you would reference it.",scen:['gas','lv','hooke'],useSource:true,
  hint:(sc,tx)=>[{ok:/same|agree|similar|different|differ|consistent/i.test(tx),m:'Says whether the results agree or differ'},{ok:/because|since|so |which/i.test(tx),m:'Gives a reason or evidence'}],
  checks:["I said what MY graph shows.","I said what the source shows.","I said whether they are the same or different, and why.","I have a reference someone else could use to find the source."]}
 ]},
{id:'conclusion',name:'Conclusion',icon:'✅',marks:'1 mark',blurb:'State what you found out, answer your aim, and give the evidence from your data.',
 steps:[
 {t:'sort',q:"The aim was to determine the relationship between the voltage across a resistor and the current through it. The graph of current against voltage is a straight line through the origin. Would this conclusion score?",labels:['Would score','Would not score'],items:[
  {txt:"My results show that the current is directly proportional to the voltage, because my graph of current against voltage is a straight line through the origin.",a:0,why:"States the relationship and gives evidence from the graph."},
  {txt:"The current increases when the voltage increases.",a:1,why:"This is not specific enough: it could be many relationships. It does not say directly proportional and gives no evidence."},
  {txt:"My experiment worked and I proved Ohm's law.",a:1,why:"No relationship is stated and there is no evidence from the data."},
  {txt:"The gradient of my graph was 0.0045 A/V, so the resistance of the resistor was 220 Ω.",a:1,why:"The aim was a relationship, so the conclusion must state the relationship. A value alone would only be right for an aim that asked for a value."}]},
 {t:'write',q:"Write a conclusion for this experiment. Imagine your graph was a straight line through the origin (and, if the aim is a value, that the gradient gave you a value of your own).",scen:['gas','lv','hooke'],useRel:true,boxes:[["Your conclusion","My results show…"]],
  hint:(sc,tx)=>sc.aimType==='value'?[{ok:/\d/.test(tx)&&/J\s*\/?\s*kg|J kg/i.test(tx),m:'Gives the value you found with its unit'},{ok:/source|data book|databook|book|internet|textbook|published|accepted|2\.26/i.test(tx),m:'Mentions the value from the source as well as your own'},{ok:/because|since|graph|gradient|straight line|origin/i.test(tx),m:'Gives evidence from the data (the graph or gradient)'}]:[{ok:/proportional/i.test(tx),m:"States the relationship (uses 'proportional')"},{ok:/because|since|graph|straight line|origin/i.test(tx),m:'Gives evidence from the data'}],
  checks:["My conclusion answers my aim.","I stated the relationship (or the value) clearly.","I gave evidence: the shape of the graph, or the calculation."]}
 ]},
{id:'evaluation',name:'Evaluation',icon:'🧐',marks:'2 marks',blurb:'Name one specific factor that affected your results, then say what was or could be done about it.',
 steps:[
 {t:'sort',q:"These evaluations are from SQA candidate evidence. How many marks do you think they got?",labels:['0 marks','1 mark','2 marks'],items:[
  {txt:"I placed paper with carbon paper on top on the floor so the ball left a dot, because it was hard to see exactly where the ball bearing landed.",a:2,why:"A specific factor (hard to see where it landed) and a fix that deals with it."},
  {txt:"The wire heating up could change its resistance, so I disconnected the battery after each reading and waited for it to cool.",a:2,why:"Specific, significant factor with a fix that deals with that exact problem."},
  {txt:"The thermometer measured the water temperature, not the air in the flask, so I would put the thermometer inside the flask.",a:2,why:"A specific factor (assumes water and air are at the same temperature) and a matching fix."},
  {txt:"Accuracy would be improved by more repeated measurements.",a:0,why:"The repeated readings already showed insignificant variation, so more repeats would not have a significant effect."},
  {txt:"Use a more accurate voltmeter.",a:0,why:"The voltmeter's accuracy would not significantly change the result, so no valid factor was named."},
  {txt:"The protractor was only read to the nearest half degree, so use a digital protractor.",a:1,why:"The factor is valid, but the fix confuses accuracy with precision, so only the first mark."},
  {txt:"The stated values of the resistors may not be accurate, so I would measure each resistance with an ohmmeter and use those.",a:2,why:"Specific factor (nominal values drift or are inaccurate) and a fix."},
  {txt:"There could be human error in the readings, which makes the results less accurate.",a:0,why:"'Human error' names no actual factor, so neither mark is available."}]},
 {t:'factor',q:"Pick the factors that would score for this experiment. Choose each one: you will be told whether it names a significant factor.",scen:['gas','lv','hooke']},
 {t:'write',q:"Now write your own evaluation: a factor, why it matters, and the improvement.",scen:['gas','lv','hooke'],manual:[["The factor (one specific thing that affected your results)","e.g. 'The…'"],["Why it matters (how did it change your readings?)","e.g. 'This means that…'"],["What you did or would do about it","e.g. 'I could…'"]],
  hint:(sc,tx)=>[{ok:!/human error/i.test(tx),m:"Does not rely on 'human error'"},{ok:/would|could|should|to reduce|so that|instead/i.test(tx),m:'Says what to do about it'}],
  checks:["The factor is specific to this experiment.","I said how it affects the results.","My fix deals with that exact problem.","I did not just suggest more repeats or better equipment without a reason."]}
 ]}
];
