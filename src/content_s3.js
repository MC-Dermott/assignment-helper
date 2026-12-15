/* S3 version: a simplified write-up helper for S3 practical work (no SQA marks at S3, so the 12 marks below are our own allocation, built on the
   N5 mark points without underlying physics, uncertainties or a second source). Sources: S3 Experiments.docx and S3 Guide to practical work. */
function Q3(a){const right=a[1],wrong=a[2];const opts=[right].concat(wrong);return {q:a[0],opts,ans:0,why:a[3]}}
const S3IDS=['hooke','car','bounce'];
const S3_SCEN={
 hooke:SCEN.hooke,
 car:{id:'car',name:"Distance travelled by a toy car",
  ctx:"A student uses a toy car that moves at a steady speed along a long, straight table. One student starts the car and calls out the times from a stopwatch, and a partner marks the position of the front of the car with tape each time. The distances from the start line are then measured with a metre stick.",
  apparatus:["battery-powered toy car (steady speed)","stopwatch","masking tape to mark the positions","metre stick"],
  ctrl:"the same car with the same batteries, on the same smooth table",
  iv:{name:'time since the car started',sym:'t',unit:'s',head:'Time',vals:[1,2,3,4,5,6,7,8],dp:0},
  dv:{name:'distance from the start line',sym:'d',unit:'cm',head:'Distance',dp:0},
  titleKw:[['distance','how far'],['time']],aimKw:[['relationship','how','determine','verify'],['distance','how far'],['time']],
  rel:'direct',plotDesc:'distance against time',aimType:'rel',
  sim:{make:r=>({v:12+Math.floor(r()*14)}),f:(x,p)=>x*p.v,noise:.012,absn:.6,truth:p=>p.v,
   gradMeaning:'The gradient of distance against time is the speed of the car, in cm per second.',
   final:{prompt:'Use your gradient to find the speed of the toy car (in cm/s).',calc:m=>m,unit:'cm/s',tol:.1}},
  source:"",relText:"distance is directly proportional to time",
  proc:["Which equipment did you use and how was it set up?","What did you change (independent variable) and how?","What did you measure (dependent variable) and with what?"],
  factors:[{t:"The tape marks were put down by eye as the stopwatch time was called, so the marks were a little late each time.",sig:true,why:"Reaction time delays every mark, so the distances are slightly too small.",fix:"Film the car next to the metre stick and read the position at each time from the video."},
   {t:"Human error somewhere.",sig:false,why:"Does not name a specific factor."}]},
 bounce:{id:'bounce',name:"Bounce height of a ball",
  ctx:"A student drops a rubber ball onto a hard floor from different heights. The drop height is measured with a metre stick held against a wall, and the bounce height is read from the same metre stick by a partner watching from the side.",
  apparatus:["rubber ball","metre stick held vertically against a wall","hard, flat floor"],
  ctrl:"the same ball dropped onto the same hard floor each time",
  iv:{name:'height the ball is dropped from',sym:'h',unit:'cm',head:'Drop height',vals:[20,30,40,50,60,70,80,90,100],dp:0},
  dv:{name:'height the ball bounces up to',sym:'b',unit:'cm',head:'Bounce height',dp:0},
  titleKw:[['drop','release','height'],['bounce','rebound']],aimKw:[['relationship','how','determine','verify'],['drop','release','height'],['bounce','rebound']],
  rel:'direct',plotDesc:'bounce height against drop height',aimType:'rel',
  sim:{make:r=>({e:.5+Math.floor(r()*30)/100}),f:(x,p)=>x*p.e,noise:.03,absn:1.2,truth:p=>p.e,
   gradMeaning:'The gradient of bounce height against drop height is the fraction of its drop height that the ball bounces back up.',
   final:{prompt:'Use your gradient to find the fraction of the drop height that the ball bounces back up to (a number between 0 and 1).',calc:m=>m,unit:'(fraction of the drop height)',tol:.1}},
  source:"",relText:"bounce height is directly proportional to drop height",
  proc:["Which equipment did you use and how was it set up?","What did you change (independent variable) and how?","What did you measure (dependent variable) and with what?"],
  factors:[{t:"The bounce height was read by eye from the side, and the ball moves very quickly, so it was hard to see the top of the bounce.",sig:true,why:"The top of the bounce is easy to misjudge, which changes the bounce heights by several cm.",fix:"Film the bounce on a phone next to the metre stick and read the highest point frame by frame."},
   {t:"Human error somewhere.",sig:false,why:"Does not name a specific factor."}]}
};
S3_SCEN.hooke=Object.assign({},SCEN.hooke,{ctrl:"the same spring, never stretched beyond its elastic limit"});
const S3_MARKS=[
 {id:'s1',code:'1',marks:1,sec:'Title and aim',title:'An informative title',sect:'title',wants:["Tells a reader what your experiment is about in as few words as possible.","Someone should be able to guess your aim from it."],ask:["Could someone who has never seen your report tell what you investigated?","Does it name both quantities?"],tip:"A title like 'Physics experiment' scores nothing."},
 {id:'s2',code:'2',marks:1,sec:'Title and aim',title:'An aim that says what you are finding out',sect:'aim',wants:["A clear statement of what you are trying to find out. Use 'determine' (to find out a relationship or a value) or 'verify' (to check a law).","It should be about how two quantities are related."],ask:["What did I change and what did I measure?","Could my aim be answered with 'yes' or 'no'? If so, rewrite it."]},
 {id:'s3',code:'3',marks:1,sec:'Method',title:'A short description of the experiment, with the variables',sect:'procedure',wants:["3 to 4 sentences so a reader can picture what you did.","The key equipment, what you changed (independent variable), what you measured (dependent variable) and what you kept the same (control variable)."],ask:["Did I name the independent, dependent and control variables?","Did I say what equipment I used and how?"]},
 {id:'s4',code:'4',marks:1,sec:'Results',title:'Enough raw data, repeated',sect:'table',wants:["Enough different values to show the pattern.","Every measurement repeated, by repeating the whole experiment (not the same reading three times in a row)."],ask:["Do I have enough different values to see a pattern?","Did I repeat each measurement?"]},
 {id:'s5',code:'5',marks:1,sec:'Results',title:'A table with a heading and unit on every column',sect:'table',wants:["The independent variable first, then your repeats side by side with ONE heading (quantity and unit) over them and the numbers 1, 2, 3 and average underneath.","Every heading has a quantity and a unit in brackets, and the unit is not repeated in the cells."],ask:["Does each heading have a quantity and a unit, with one heading over the repeats and the average?","Is the table made only of readings and the averages I worked out?"]},
 {id:'s6',code:'6',marks:1,sec:'Results',title:'Averages calculated correctly',sect:'table',wants:["Each average is the total of the repeats divided by how many there are.","Show one example of how you worked out an average."],ask:["Have I checked each average?","Have I shown one worked example?"]},
 {id:'s7',code:'7',marks:1,sec:'Graph',title:'Suitable axes, scales and labels',sect:'graph',wants:["The independent variable on the x-axis and the dependent variable on the y-axis.","Scales that use most of the paper with even steps, and each axis labelled with the quantity and its unit."],ask:["Do my points fill most of the graph?","Does each axis have a quantity and a unit?"]},
 {id:'s8',code:'8',marks:1,sec:'Graph',title:'Points plotted accurately, with a line of best fit',sect:'graph',wants:["Points plotted accurately as small crosses (not joined dot to dot).","A line of best fit: a ruler line if the points look straight, a smooth curve if they curve. About as many points above the line as below."],ask:["Is every point exactly where it should be?","Does my line follow the pattern of the points?"]},
 {id:'s9',code:'9',marks:1,sec:'Graph',title:'Using the line of best fit to find what you need',sect:'graph',wants:["Use the line of best fit (not the table) to find the gradient, or a value you need.","Use a large triangle on the line and show your working."],ask:["Did I use points on my line, far apart?","Did I say what the gradient means?"]},
 {id:'s10',code:'10',marks:1,sec:'Conclusion',title:'A conclusion that answers the aim',sect:'conclusion',wants:["A clear sentence that answers your aim, using your results as evidence.","If you found a relationship, state it, for example 'directly proportional', and say how the graph shows it."],ask:["Does my conclusion answer my aim?","Did I use my graph as evidence?"]},
 {id:'s11',code:'11',marks:2,sec:'Evaluation',title:'A factor that affected your results, and what to do about it',sect:'evaluation',wants:["Mark 1: a specific factor in YOUR experiment that affected how accurate or reliable your results were.","Mark 2: what you did, or could do, to reduce that factor."],ask:["Is it specific to my experiment, not just 'human error'?","Would my suggestion really fix that problem?"],tip:"'Do more repeats' only helps if your repeats were really different from each other."}
];
const S3=S3_SCEN;
const sv=(arr,ex)=>({t:'mcq',q:arr[0],opts:arr[1],ans:arr[2],why:arr[3]});
const S3_SECTIONS=(()=>{
 const N=SECTIONS.reduce((o,s)=>(o[s.id]=s,o),{});
 const sc=st=>st.scen?Object.assign({},st,{scen:S3IDS}):st;
 const sec=(id,pick,extra)=>Object.assign({},N[id],{steps:pick.map(i=>sc(N[id].steps[i]))});
 const title=sec('title',[0,2]),aim=sec('aim',[0,1]),proc=sec('procedure',[0,1]),tab=sec('table',[0,1,3]),gr=sec('graph',[0,1,3]),con=sec('conclusion',[0,1]);
 const ev=sec('evaluation',[0,1,2,3,5]);
 title.blurb='Write a title that tells a reader what your experiment is about, in as few words as possible.';
 aim.blurb='Write an aim that says what you are trying to find out: a relationship or a value, not a yes/no question.';
 aim.steps[0]=Object.assign({},aim.steps[0],{items:aim.steps[0].items.filter(i=>!/how mass affects weight/.test(i.txt)).map(i=>Object.assign({},i,{why:i.why.replace('At N5 your aim','Your aim')}))});
 aim.marks='1 mark';proc.name='Method';proc.marks='1 mark';proc.blurb='Describe the experiment in 3 to 4 sentences, naming the variables and the equipment.';
 tab.name='Tables and data';tab.marks='3 marks';gr.marks='3 marks';con.marks='1 mark';ev.marks='2 marks';
 title.marks='1 mark';
 const vars={id:'variables',name:'Variables',icon:'🎛️',marks:'part of the method',blurb:'Name what you change (independent), what you measure (dependent) and what you keep the same (control).',
  steps:[
  {t:'mcq',q:"In an experiment, what is the independent variable?",opts:["The quantity you change on purpose","The quantity you measure","A quantity you keep the same","The answer you expect"],ans:0,why:"The independent variable is the one you choose and change. You measure how the dependent variable responds."},
  {t:'mcq',q:"A student drops a ball from different heights and measures how high it bounces. What is the dependent variable?",opts:["The drop height","The bounce height","The ball used","The floor"],ans:1,why:"The bounce height is measured and depends on the drop height. The drop height is the one the student changes (independent)."},
  {t:'mcq',q:"Which of these would be a control variable in the bouncing ball experiment?",opts:["The height the ball is dropped from","How high the ball bounces","Using the same ball and the same floor every time","The stopwatch"],ans:2,why:"A control variable is kept the same so that it cannot affect the results. A different ball or floor could change the bounce."},
  {t:'write',q:"Name the variables in this experiment.",scen:S3IDS,boxes:[["Independent variable: what did you change?","e.g. the weight on the spring"],["Dependent variable: what did you measure?","e.g. the length of the spring"],["Control variable: what did you keep the same?","e.g. the same spring"]],
   hint:(sc,tx)=>[{ok:sc.aimKw[1].some(k=>tx.toLowerCase().includes(k)),m:'Mentions the independent variable ('+sc.iv.name+')'},{ok:sc.aimKw[2].some(k=>tx.toLowerCase().includes(k)),m:'Mentions the dependent variable ('+sc.dv.name+')'}],
   checks:["The independent variable is the one I choose and change.","The dependent variable is the one I measure.","My control variable is something that could have changed the results if I had not kept it the same."]}
 ]};
 const mk=(a,b)=>b;
 return [title,aim,vars,proc,tab,gr,con,ev];
})();
const S3_LOOKS={
 title:[["What should a good title do?","Tell a reader what the experiment is about, in as few words as possible",["Be as long as possible","Give the results","Just say 'Physics'"],"A reader should be able to guess your aim from your title."],
        ["Which title is best?","An investigation of how the drop height of a ball affects its bounce height",["Ball experiment","Bouncing","My practical"],"It names both quantities."]],
 aim:[["What are the key words for an aim?","'Determine' (find out a relationship or value) and 'verify' (check a law)",["'Look at' and 'see'","'Maybe' and 'try'","'Fun' and 'easy'"],"Use determine or verify so the aim says clearly what you will find out."],
      ["Which aim would NOT score the mark?","To find out if the height of a drop changes the bounce.",["To determine the relationship between drop height and bounce height","To verify that the extension of a spring is directly proportional to the force","To determine the speed of a toy car"],"A yes/no aim does not say what you are finding out. A relationship or a value does."]],
 procedure:[["Which is NOT in a good method?","A list of every reading you took",["The key equipment","What you changed","What you measured"],"The readings go in your table. The method is 3 to 4 sentences that let a reader picture the experiment."],
            ["What is a control variable?","Something you keep the same so it cannot change your results",["The thing you change","The thing you measure","The answer"],"If a control variable changed, you would not know what caused the change in your results."]],
 table:[["How many different values of the independent variable do you need?","Enough to show the pattern clearly, at least 5",["Just one","Two","As few as possible"],"Too few points makes it hard to see a pattern."],
        ["How should you repeat a measurement?","Repeat the whole experiment 3 times",["Take the same reading three times in a row","Take one and multiply by 3","Do not repeat"],"A true repeat catches mistakes in the way you did the experiment."],
        ["What must every column heading have?","A quantity and a unit",["Only a unit","Only the quantity","A colour"],"Put one heading with a unit over the repeats and the average, and give the independent variable its own."]],
 graph:[["What goes on the x-axis?","The independent variable (the one you changed)",["The dependent variable","The averages","Anything"],"The thing you change goes on the x-axis and the thing you measure goes on the y-axis."],
        ["Which line should you draw?","A ruler line (or smooth curve) that follows the pattern, with about as many points above as below",["Join each dot to the next","A line through the first and last point only","No line"],"It is the line of best fit, not 'join the dots'."],
        ["How do you find the gradient?","Use a big triangle on the line of best fit, not the table",["Use two numbers from the table","Divide the last y by the first x","Guess"],"Use two points on the line, far apart."]],
 conclusion:[["A good conclusion...","Answers the aim, and uses the results as evidence",["Lists the equipment","Says it was fun","Repeats the method"],"Say what you found out and how your graph shows it."],
             ["Which is the best conclusion?","My graph is a straight line through the origin, so extension is directly proportional to force.",["It worked.","Springs stretch.","I got a graph."],"It states the relationship and the evidence."]],
 evaluation:[["What does a good evaluation say?","A specific factor that affected the results, and how you could reduce it",["That it was fine","'Human error'","'Do more repeats'"],"Name a factor in YOUR experiment and say what to do about it."],
             ["Which is the best factor?","The metre stick was read by eye from different angles, so each reading could be a few mm out.",["Human error","The experiment could be better","More data"],"It is specific, and says why the readings were affected."]]
};
(function(){S3_SECTIONS.forEach(s=>{const qs=S3_LOOKS[s.id];if(!qs||s.steps.some(t=>t.t==='look'))return;
 s.steps.splice(0,0,{t:'look',q:'What is the examiner looking for? Answer each question to find out.',qs:qs.map(a=>Q3(a))})})})();
const S3DATA={SCEN:S3_SCEN,MARKS:S3_MARKS,SECTIONS:S3_SECTIONS,CR:[],CR_SRC:''};
