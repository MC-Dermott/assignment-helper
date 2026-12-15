/* App: pages, scaffolded steps, full virtual-lab assignment, progress. */
const $=s=>document.querySelector(s);
const KEY='assignmentHelper.v1';
let S={done:{},rate:{},attempts:[]};
try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&j.done)S=Object.assign(S,j)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let CK=(new URLSearchParams(location.search).get('course'))||(function(){try{return localStorage.getItem('assignmentHelper.course')}catch(e){return null}})()||'n5';
if(!COURSES[CK])CK='n5';
const DATA={n5:{SCEN,MARKS,SECTIONS,CR,CR_SRC,EVAL_BANK,EVAL_MARK,EVAL_FIND,PHYS_BANK,PHYS_MARK,PHYS_POINTS},higher:HDATA};
DATA.s3=Object.assign({},DATA.n5,S3DATA);
function useCourse(k){({SCEN,MARKS,SECTIONS,CR,CR_SRC,EVAL_BANK,EVAL_MARK,EVAL_FIND,PHYS_BANK,PHYS_MARK,PHYS_POINTS}=DATA[k])}
useCourse(CK);
const dk=(s,i)=>(CK==='higher'?'h_':CK==='s3'?'s3_':'')+s.id+':'+i;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const TABS=[['start','Start here'],['marks','Marks map'],['practice','Practise a section'],['lab','Full virtual assignment'],['progress','My progress']];

/* ---------- routing ---------- */
function route(){
 useCourse(CK);
 const parts=(location.hash||'#start').slice(1).split('/');const page=parts[0]||'start';
 $('#courses').innerHTML=Object.keys(COURSES).map(c=>`<button data-c="${c}" class="${c===CK?'on':''}">${esc(COURSES[c].short)}</button>`).join('');
 $('#courses').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(CK!==b.dataset.c)FA=null;CK=b.dataset.c;try{localStorage.setItem('assignmentHelper.course',CK)}catch(e){}route()});
 $('#sub').textContent=COURSES[CK].name+' · Practise the skills that earn marks in your assignment';
 $('#menu').innerHTML=TABS.map(t=>`<a href="#${t[0]}" class="${t[0]===page?'on':''}"${t[0]===page?' aria-current="page"':''}>${t[1]}</a>`).join('');
 const m=$('#view');m.innerHTML='';window.scrollTo(0,0);
 if(!COURSES[CK].ready){m.append(h('div',{class:'card'},h('h2',null,COURSES[CK].name),h('p',null,'Higher Physics is coming soon. The National 5 version is ready: choose National 5 above.')));PIO.wire();return}
 const fn={start:pStart,marks:pMarks,practice:pPractice,lab:pLab,progress:pProgress}[page]||pStart;
 fn(m,parts[1]);PIO.wire&&PIO.wire();
}
window.addEventListener('hashchange',route);

const secDone=s=>s.steps.filter((_,i)=>S.done[dk(s,i)]).length;
const pillS=(n,t)=>h('span',{class:'pill'+(n>=t?' done':'')},n+'/'+t+(n>=t?' ✓':''));

/* ---------- Start ---------- */
function pStartH(m){
 m.append(
 h('div',{class:'card hero'},h('h2',null,'Physics Assignment Helper: Higher'),
  h('p',null,'Practise each part of the Higher assignment report on made-up experiments, including uncertainties, the second source and evaluation, then try a full practice assignment with a virtual experiment. All of it is for practice before your real assignment.')),
 h('div',{class:'card warn'},h('h3',null,'Use this before your assignment, never during it'),
  h('ul',{class:'pr'},
   h('li',null,'Your assignment is your own work. Your teacher agrees your topic, but cannot give you an aim, data, a table or a model report.'),
   h('li',null,'You cannot use this site, or anything you write in it, when you write your report: that is done under exam conditions (up to 2 hours).'),
   h('li',null,'Data from the virtual experiments is for practice only. Real raw data has to come from your own experiment.'),
   h('li',null,'Practise on different experiments from the one you will do for your assignment.'))),
 h('div',{class:'card'},h('h3',null,'The steps of every Higher investigation'),
  h('ol',{class:'pr'},
   h('li',null,h('b',null,'Aim: '),'what you will determine or verify.'),
   h('li',null,h('b',null,'Measurement: '),'raw data, with repeats, in a table with the means and any derived values.'),
   h('li',null,h('b',null,'Uncertainties: '),'a scale reading uncertainty for every quantity and a random uncertainty from your repeats.'),
   h('li',null,h('b',null,'Analysis: '),'a graph with a line of best fit, and a calculation from its gradient.'),
   h('li',null,h('b',null,'Second source: '),'data you can compare with your own, with a reference.'),
   h('li',null,h('b',null,'Conclusion: '),'what you found out, supported by ALL your data.'),
   h('li',null,h('b',null,'Evaluation: '),'justified statements about where your measurements may not match the real values.'))),
 h('div',{class:'card'},h('h3',null,'Where candidates lose marks most (SQA course reports)'),
  h('ul',{class:'pr'},
   h('li',null,h('b',null,'Underlying physics: '),'topics at National 5 level, or far above Higher, so no Higher-level physics is shown. ',h('a',{href:'#practice/physics'},'Practise')),
   h('li',null,h('b',null,'Tables: '),'headings like "mean" with no quantity or unit, wrong means, and inconsistent decimal places. ',h('a',{href:'#practice/table'},'Practise')),
   h('li',null,h('b',null,'Uncertainties: '),'only one kind, or a reading uncertainty that does not match the precision of the readings. ',h('a',{href:'#practice/uncert'},'Practise')),
   h('li',null,h('b',null,'Graph: '),'lines forced through the origin or drawn from the first point to the last, awkward scales, large markers. ',h('a',{href:'#practice/graph'},'Practise')),
   h('li',null,h('b',null,'Analysis: '),'describing instead of calculating, or averaging a value from every point instead of using the gradient. ',h('a',{href:'#practice/analysis'},'Practise')),
   h('li',null,h('b',null,'References: '),'a web address alone, or no date accessed. ',h('a',{href:'#practice/source'},'Practise')),
   h('li',null,h('b',null,'Conclusion: '),'based on only one set of data. ',h('a',{href:'#practice/conclusion'},'Practise')),
   h('li',null,h('b',null,'Evaluation: '),'rarely more than one justified point; suggestions that would make no difference. ',h('a',{href:'#practice/evaluation'},'Practise'))),
  h('p',{class:'mute'},'Source: '+CR_SRC+'.')),
 h('div',{class:'hub'},
  tile('#marks','🗺️','Marks map','See what each of the 20 marks is for, and rate yourself on each one.'),
  tile('#practice','✍️','Practise a section','Title, aim, physics, approach, tables, uncertainties, graph, second source, analysis, conclusion and evaluation, with scaffolds that guide you step by step.'),
  tile('#lab','🧪','Full virtual assignment','Run a virtual experiment, then write up the whole report in stages, and mark yourself out of 20.'),
  tile('#progress','💾','My progress','See what you have done, and save or move your progress between devices.')));
}
function pStart(m){
 if(CK==='higher')return pStartH(m);
 if(CK==='s3')return pStartS3(m);
 m.append(
 h('div',{class:'card hero'},h('h2',null,'Physics Assignment Helper'),
  h('p',null,'Practise each part of the assignment write-up on made-up experiments, then try a full practice assignment using a virtual experiment. All of it is for practice before your real assignment.')),
 h('div',{class:'card warn'},h('h3',null,'Use this before your assignment, never during it'),
  h('ul',{class:'pr'},
   h('li',null,'Your assignment is your own work. Your teacher agrees your topic and aim, but cannot give you an aim, data, a table or a model report.'),
   h('li',null,'You cannot use this site, or anything you write in it, when you write your report: that is done under exam conditions.'),
   h('li',null,'Data from the virtual experiments is for practice only. Real raw data has to come from your own experiment.'),
   h('li',null,'Practise on different experiments from the one you will do for your assignment.'))),
 h('div',{class:'card'},h('h3',null,'The steps of every physics investigation'),
  h('ol',{class:'pr'},
   h('li',null,h('b',null,'Aim: '),'write down what you are trying to find out.'),
   h('li',null,h('b',null,'Measurement: '),'measure the two variables, think about how many measurements and repeats you need, and put the data in a table with the average.'),
   h('li',null,h('b',null,'Analysis: '),'make a graph from your table and use the line of best fit to find what you need.'),
   h('li',null,h('b',null,'Conclusion: '),'state clearly what you found out.'),
   h('li',null,h('b',null,'Evaluation: '),'say what affected the accuracy of your measurements and what could be done about it.'))),
 h('div',{class:'card'},h('h3',null,'Where candidates lose marks most (SQA course reports)'),
  h('ul',{class:'pr'},
   h('li',null,h('b',null,'Aim: '),'a yes/no aim, an aim that is too easy, or an aim that does not match the experiment. ',h('a',{href:'#practice/aim'},'Practise')),
   h('li',null,h('b',null,'Underlying physics: '),'only a limited understanding, often because the topic was above or below N5. ',h('a',{href:'#practice/physics'},'Practise')),
   h('li',null,h('b',null,'Tables: '),'only averages given, no repeats, a missing unit, or no heading over the mean column. ',h('a',{href:'#practice/table'},'Practise')),
   h('li',null,h('b',null,'Graph: '),'points joined dot to dot, awkward scales, blobs for points, and a best-fit line forced through the origin or wobbly. ',h('a',{href:'#practice/graph'},'Practise')),
   h('li',null,h('b',null,'Conclusion: '),'not stating the relationship, or not supported by all the data. ',h('a',{href:'#practice/conclusion'},'Practise')),
   h('li',null,h('b',null,'Evaluation: '),'writing "repeat more" or "more data points" with no evidence that it would help. ',h('a',{href:'#practice/evaluation'},'Practise'))),
  h('p',{class:'mute'},'Source: '+CR_SRC+'.')),
 h('div',{class:'hub'},
  tile('#marks','🗺️','Marks map','See what each of the '+COURSES[CK].total+' marks is for, and rate yourself on each one.'),
  tile('#practice','✍️','Practise a section','Title, aim, physics, description, tables, graphs, comparing, conclusion and evaluation, with scaffolds that guide you step by step.'),
  tile('#lab','🧪','Full virtual assignment','Run a virtual experiment, then write up the whole report in stages, and mark yourself out of '+COURSES[CK].total+'.'),
  tile('#progress','💾','My progress','See what you have done, and save or move your progress between devices.')));
}
function pStartS3(m){
 m.append(
 h('div',{class:'card hero'},h('h2',null,'S3 Physics Practical Helper'),
  h('p',null,'Practise the parts of a physics experiment write-up: a title, an aim, variables, tables, graphs, a conclusion and an evaluation. Then try a whole practice experiment on a virtual experiment.')),
 h('div',{class:'card warn'},h('h3',null,'Use this to practise'),
  h('ul',{class:'pr'},
   h('li',null,'Your own practical work and your own write-up are your own: your teacher is there to help you learn how, and the real results must come from your own experiment.'),
   h('li',null,'Data from the virtual experiments is made up and is for practice only.'))),
 h('div',{class:'card'},h('h3',null,'The steps of every physics investigation'),
  h('ol',{class:'pr'},
   h('li',null,h('b',null,'Aim: '),'write down what you are trying to find out.'),
   h('li',null,h('b',null,'Method: '),'name what you change (independent variable), what you measure (dependent variable) and what you keep the same (control variables).'),
   h('li',null,h('b',null,'Results: '),'measure two variables at least 5 times, repeat each measurement and put the data in a table with the average.'),
   h('li',null,h('b',null,'Graph: '),'plot your averages and draw a line of best fit, then use it to find what you need.'),
   h('li',null,h('b',null,'Conclusion: '),'state clearly what you found out.'),
   h('li',null,h('b',null,'Evaluation: '),'say what affected the accuracy of your measurements, and how you could reduce its effect.'))),
 h('div',{class:'hub'},
  tile('#marks','🗺️','Marks map','See what each of the '+COURSES[CK].total+' marks is for and rate yourself on each one.'),
  tile('#practice','✍️','Practise a section','Title, aim, variables, method, tables, graphs, conclusion and evaluation, with scaffolds that guide you step by step.'),
  tile('#lab','🧪','Full virtual practice','Run a virtual experiment, write up the whole report in stages, and mark yourself out of '+COURSES[CK].total+'.'),
  tile('#progress','💾','My progress','See what you have done, and save or move your progress between devices.')));
}
function tile(href,ic,t,p){return h('a',{class:'tile',href},h('div',{class:'ic','aria-hidden':'true'},ic),h('h2',null,t),h('p',null,p),h('span',{class:'go'},'Open →'))}

/* ---------- Marks map ---------- */
function pMarks(m){
 const tot=MARKS.reduce((s,k)=>s+k.marks,0);
 const secure=MARKS.filter(k=>S.rate[k.id]===3).reduce((s,k)=>s+k.marks,0);
 m.append(h('div',{class:'card'},h('h2',null,'Where the '+tot+' marks come from'),
  h('p',{class:'mute'},'Tap a mark to see what the marker wants. Rate yourself honestly: your ratings are saved. Marks you are secure on so far: ',h('b',null,secure+' of '+tot),'.'),
  h('div',{class:'bar'},h('span',{style:'width:'+secure/tot*100+'%'}))));
 let cur='';
 MARKS.forEach(k=>{
  if(k.sec!==cur){cur=k.sec;m.append(h('div',{class:'unit'},cur))}
  const r=S.rate[k.id]||0;
  const det=h('details',{class:'markcard r'+r},h('summary',null,h('span',{class:'mk'},k.code),' ',k.title,h('span',{class:'marks'},k.marks+(k.marks>1?' marks':' mark'))),
   h('div',{class:'mb'},h('h4',null,'What the marker wants'),h('ul',{class:'pr'},k.wants.map(w=>h('li',null,w))),
    h('h4',null,'Ask yourself'),h('ul',{class:'pr'},k.ask.map(w=>h('li',null,w))),
    k.tip?h('div',{class:'tip'},k.tip):null,
    crBox(CR.filter(x=>x.m.includes(k.id)),'What the SQA course reports say'),
    h('div',{class:'row'},h('span',{class:'mute'},'How secure am I?'),
     [[1,'Not yet'],[2,'Getting there'],[3,'Secure']].map(([v,t])=>h('button',{class:'btn '+(r===v?'':'ghost'),onclick:()=>{S.rate[k.id]=v;save();det.open=true;const sc=window.scrollY;route();window.scrollTo(0,sc)}},t)),
     k.sect?h('a',{class:'btn ghost',href:'#practice/'+k.sect},'Practise this →'):null)));
  m.append(det);
 });
}

/* ---------- Practise a section ---------- */
/* What the marker looks for and questions to ask yourself, from the marks map, at the top of each practice section */
function markerBox(s){
 const ks=MARKS.filter(k=>k.sect===s.id);if(!ks.length)return null;
 const many=ks.length>1;
 return h('div',{class:'card marker'},ks.map(k=>h('div',{class:'mkblock'},
  many?h('div',{class:'mkhead'},h('span',{class:'mk'},k.code),' ',k.title,h('span',{class:'marks'},k.marks+(k.marks>1?' marks':' mark'))):null,
  h('h4',{class:'lbl'},'What the marker looks for'),h('ul',{class:'pr'},k.wants.map(w=>h('li',null,w))),
  h('h4',{class:'lbl'},'Ask yourself'),h('ul',{class:'pr q'},k.ask.map(w=>h('li',null,w))),
  k.tip?h('div',{class:'tip'},k.tip):null)));
}
function pPractice(m,id){
 const s=SECTIONS.find(x=>x.id===id);
 if(!s){
  m.append(h('div',{class:'card'},h('h2',null,'Practise a section'),h('p',{class:'mute'},'Choose a part of the write-up. Each one takes you through short questions and then lets you try it on a made-up experiment, with checks.')));
  const g=h('div',{class:'hub'});
  SECTIONS.forEach(x=>g.append(h('a',{class:'tile',href:'#practice/'+x.id},h('div',{class:'ic','aria-hidden':'true'},x.icon),h('span',{class:'mk'},x.marks),h('h2',null,x.name),h('p',null,x.blurb),pillS(secDone(x),x.steps.length))));
  m.append(g);return}
 m.append(h('p',null,h('a',{href:'#practice'},'← All sections')),
  h('div',{class:'card'},h('h2',null,s.icon+' '+s.name,h('span',{class:'marks'},s.marks)),h('p',{class:'mute'},s.blurb)),
  markerBox(s),
  crBox(CR.filter(x=>x.sec===s.id),'Read this first: what the SQA course reports say'));
 s.steps.forEach((st,i)=>m.append(renderStep(s,st,i)));
 const nx=SECTIONS[SECTIONS.indexOf(s)+1];
 m.append(h('div',{class:'row'},nx?h('a',{class:'btn',href:'#practice/'+nx.id},'Next: '+nx.name+' →'):h('a',{class:'btn',href:'#lab'},'Next: try a full virtual assignment →')));
}
function done(s,i){if(!S.done[dk(s,i)]){S.done[dk(s,i)]=1;save()}}
function renderStep(s,st,i){
 const c=h('div',{class:'step'},h('div',{class:'stephead'},h('span',{class:'badge'},'Step '+(i+1)),S.done[dk(s,i)]?h('span',{class:'pill done'},'done ✓'):null));
 const mark=()=>{done(s,i);const p=c.querySelector('.stephead');if(!p.querySelector('.pill'))p.append(h('span',{class:'pill done'},'done ✓'))};
 ({look:sLook,mcq:sMcq,sort:sSort,write:sWrite,table:sTable,graph:sGraph,evalL1:sEvalL1,evalL2:sEvalL2,evalL3:sEvalL3,evalMark:sEvalMark,physL1:sPhysL1,physL2:sPhysL2,physL3:sPhysL3,physMark:sPhysMark,evalFind:sEvalFind,evalMarkH:sEvalMarkH,evalL3H:sEvalL3H,uncert:sUncert,calc:sCalc}[st.t])(c,st,mark);
 return c;
}
function sMcq(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q));const fb=h('div');let tries=0;
 const order=shuffle(st.opts.map((o,k)=>k));
 const opts=order.map((k)=>h('button',{class:'opt',onclick:()=>{tries++;
  if(k===st.ans){opts.forEach(b=>b.disabled=true);opts[order.indexOf(k)].classList.add('right');fb.innerHTML='';fb.append(h('div',{class:'fb ok'},'✓ Correct. '+st.why));mark()}
  else{opts[order.indexOf(k)].classList.add('wrong');opts[order.indexOf(k)].disabled=true;fb.innerHTML='';fb.append(h('div',{class:'fb no'},'Not quite: have another look.'))}}},st.opts[k]));
 c.append(h('div',null,opts),fb);
}
function sLook(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q));let n=0;
 st.qs.forEach((q,i)=>{const b=h('div',{class:'lookq'},h('div',{class:'lookn'},'Question '+(i+1)+' of '+st.qs.length));c.append(b);sMcq(b,q,()=>{n++;if(n===st.qs.length)mark()})})
}
function sSort(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q));let n=0;
 st.items.forEach(it=>{const fb=h('div');const row=h('div',{class:'sortrow'},h('p',null,'“'+it.txt+'”'));let ans=false;
  const bs=st.labels.map((l,k)=>h('button',{class:'btn ghost sm',onclick:()=>{if(ans)return;ans=true;bs.forEach(b=>b.disabled=true);const ok=k===it.a;bs[k].classList.add(ok?'rightb':'wrongb');
   fb.append(h('div',{class:'fb '+(ok?'ok':'no')},(ok?'✓ ':'✗ The answer was “'+st.labels[it.a]+'”. ')+it.why));n++;if(n===st.items.length)mark()}},l));
  row.append(h('div',{class:'row'},bs),fb);c.append(row)});
}
function sFactor(c,st,mark){
 const scs=st.scen.map(x=>SCEN[x]);let sc=pick(scs);const box=h('div');
 function draw(){box.innerHTML='';let n=0;const fs=shuffle(sc.factors);
  box.append(h('div',{class:'ctx'},h('b',null,sc.name+': '),sc.ctx));
  fs.forEach(f=>{const fb=h('div');let a=false;const row=h('div',{class:'sortrow'},h('p',null,'“'+f.t+'”'));
   const bs=['Scores a mark','Does not score'].map((l,k)=>h('button',{class:'btn ghost sm',onclick:()=>{if(a)return;a=true;bs.forEach(b=>b.disabled=true);const ok=(k===0)===f.sig;bs[k].classList.add(ok?'rightb':'wrongb');
    fb.append(h('div',{class:'fb '+(ok?'ok':'no')},(ok?'✓ ':'✗ ')+(f.sig?'This is a significant factor. ':'This would not score. ')+f.why+(f.sig?' A good fix: '+f.fix:'')));n++;if(n===fs.length)mark()}},l));
   row.append(h('div',{class:'row'},bs),fb);box.append(row)})}
 c.append(h('p',{class:'qtext'},st.q),h('div',{class:'row'},h('button',{class:'btn ghost sm',onclick:()=>{sc=pick(scs.filter(x=>x!==sc));draw()}},'Try a different experiment')),box);draw();
}
/* Write steps */
function aimLine(sc){return sc.aimText||('Aim: To determine the relationship between the '+sc.dv.name+' and the '+sc.iv.name+'.')}
function sWrite(c,st,mark){
 const scs=st.scen.map(x=>SCEN[x]);let sc=pick(scs);const holder=h('div');
 c.append(h('p',{class:'qtext'},st.q));
 const pickRow=h('div',{class:'row'},h('span',{class:'mute'},'Experiment:'),scs.map(x=>h('button',{class:'btn ghost sm',onclick:()=>{sc=x;draw()}},x.name)));
 c.append(pickRow,holder);
 function draw(){
  holder.innerHTML='';
  holder.append(h('div',{class:'ctx'},h('b',null,sc.name+'. '),sc.ctx,diagEl(sc),(st.useSource||st.useRel||st.manual||st.useAna)?h('div',{class:'mute'},aimLine(sc)):null,
   st.useAna?h('div',{class:'mute'},'Imagine the gradient of your line of best fit was '+sc.ana.grad+'. ('+sc.ana.eg+')'):null,
   st.useSource?h('div',{class:'mute'},'Imagine your graph showed that '+sc.relText+'. '+sc.source):null,
   st.useRel?h('div',{class:'mute'},'Imagine your graph of '+sc.plotDesc+' was a straight line through the origin.'):null));
  let boxes=st.boxes;if(st.useBoxes)boxes=sc.phys.boxes;
  if(st.useProc)boxes=sc.proc.map(q=>[q,'Write 1 or 2 sentences']);
  if(st.useSource)boxes=[["Your comparison with the source","My graph shows…"],["Your reference for the source","Author, title, page or the full web address"]];
  if(st.manual)boxes=st.manual;
  if(st.useRes)boxes=[['Scale reading uncertainty of the '+sc.iv.name+' (measured with '+sc.iv.res.txt+')','± … '+sc.iv.unit],['Scale reading uncertainty of the '+sc.dv.name+' (measured with '+sc.dv.res.txt+')','± … '+sc.dv.unit]];
  const tas=boxes.map(b=>h('div',null,h('label',{class:'lb'},b[0]),h('textarea',{placeholder:b[1]||'',rows:3})));
  const out=h('div'),chkBtn=h('button',{class:'btn',onclick:()=>{
   const tx=tas.map(t=>t.querySelector('textarea').value).join('\n').trim();
   if(tx.length<10){out.innerHTML='';out.append(h('div',{class:'fb no'},'Write your answer first, then check it.'));return}
   out.innerHTML='';
   if(st.hint){out.append(h('h4',null,'Quick checks'),h('ul',{class:'fl'},st.hint(sc,tx).map(x=>h('li',{class:x.ok?'ok':'no'},(x.ok?'✓ ':'✗ ')+x.m))),h('p',{class:'mute'},'These checks look for key words only. You are the marker for the rest.'))}
   const items=st.checksFrom==='phys'?sc.phys.pts:null;
   if(items){const cnt=h('p',{class:'score'},'');const upd=()=>{const n=out.querySelectorAll('.pts input:checked').length;cnt.textContent=n+' of '+items.length+' points covered'+(n>=5?': good understanding.':n>=3?': reasonable. Which points are missing?':': limited so far. Look at the unticked points and add them.')};
    out.append(h('h4',null,'What a strong answer includes: tick each point you covered'),h('div',{class:'pts'},items.map(p=>h('label',{class:'pt'},h('input',{type:'checkbox',onchange:upd}),h('span',null,p)))),cnt);upd()}
   if(st.checks)out.append(h('h4',null,'Ask yourself'),h('div',{class:'pts'},st.checks.map(p=>h('label',{class:'pt'},h('input',{type:'checkbox'}),h('span',null,p)))));
   mark()}},'Check my answer');
  holder.append(...tas,h('div',{class:'row'},chkBtn),out);
 }
 draw();
}
function sTable(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q));
 const keys=Object.keys(SCEN);let sc=SCEN[pick(keys)];const box=h('div');
 function draw(){box.innerHTML='';const d=practiceRows(sc,Math.floor(Math.random()*1e6));
  box.append(h('div',{class:'ctx'},h('b',null,sc.name+'. '),sc.ctx,diagEl(sc)),h('p',{class:'mute'},'Independent variable: '+sc.iv.name+' ('+sc.iv.unit+'). Dependent variable: '+sc.dv.name+' ('+sc.dv.unit+').'),
   tableBuilder(sc,d.rows,(res,all)=>{if(all)mark()},{unc:!!st.unc}).el)}
 c.append(h('div',{class:'row'},keys.map(k=>h('button',{class:'btn ghost sm',onclick:()=>{sc=SCEN[k];draw()}},SCEN[k].name))),box);draw();
}
function sGraph(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q));
  const keys=Object.keys(SCEN);let sc=SCEN[pick(keys)];const box=h('div');
 function draw(){box.innerHTML='';const d=practiceRows(sc,Math.floor(Math.random()*1e6));
  const pts=d.rows.map(r=>{const mn=meanOf(r.reps);return {x:xPlot(sc,r.x),y:+mn.toFixed(sc.dv.dp+1)}});
  box.append(h('div',{class:'ctx'},h('b',null,sc.name+'. '),sc.ctx,diagEl(sc)),
   h('p',{class:'mute'},'Mean results: '+d.rows.map(r=>'('+r.x+' '+sc.iv.unit+', '+meanOf(r.reps).toFixed(sc.dv.dp+1)+' '+sc.dv.unit+')').join('   ')+(sc.deriv?'. '+sc.deriv.note+' Values: '+d.rows.map(r=>sc.deriv.f(r.x).toFixed(sc.deriv.dp)).join(', ')+'.':'.')),
   graphTool({sc,lab:d.lab,pts,onDone:()=>mark()}))}
 c.append(h('div',{class:'row'},keys.map(k=>h('button',{class:'btn ghost sm',onclick:()=>{sc=SCEN[k];draw()}},SCEN[k].name))),box);draw();
}

/* ---------- Full virtual assignment ---------- */
let FA=null;
function pLab(m){
 if(!FA){
  m.append(h('div',{class:'card'},h('h2',null,'Full virtual assignment'),
   h('p',null,'Run a virtual experiment, then write up each section of the report in order. At the end you mark yourself against the '+COURSES[CK].total+' mark points and can download your practice report.'),
   h('div',{class:'tip'},'Practice only: SQA does not accept data from a simulation, and you cannot use this site in the real report stage. Practise on a different experiment from your real one.')));
  const g=h('div',{class:'hub'});
  Object.values(SCEN).forEach(sc=>g.append(h('button',{class:'tile',onclick:()=>{FA={sc,seed:Math.floor(Math.random()*1e9),stage:0,txt:{},log:{},res:{},marks:{}};FA.lab=newLab(sc,FA.seed);route()}},h('h2',null,sc.name),h('p',null,sc.ctx),h('span',{class:'go'},'Start →'))));
  m.append(g);return}
 const fa=FA,sc=fa.sc,HI=CK==='higher',S3=CK==='s3';
 const ST=S3?['Title and aim','Method and variables','Run the experiment','Table','Graph','Conclusion','Evaluation','Mark yourself']:HI?['Title and aim','Underlying physics','Summary of the approach','Run the experiment','Table and uncertainties','Graph','Analysis','Second source','Conclusion','Evaluation','Mark yourself']
  :['Aim and title','Underlying physics','Description','Run the experiment','Table','Graph','Compare with a source','Conclusion','Evaluation','Mark yourself'];
 m.append(h('div',{class:'card'},h('div',{class:'row'},h('h2',null,'Full virtual assignment: '+sc.name),h('button',{class:'btn ghost sm',onclick:()=>{if(confirm('Leave this practice? Your work in it will be lost.')){FA=null;route()}}},'Leave this practice')),
  h('div',{class:'stepper'},ST.map((t,i)=>h('span',{class:'sp '+(i===fa.stage?'cur':i<fa.stage?'ok':''),title:t},(i+1)+'. '+t))),
  h('div',{class:'ctx'},sc.ctx),diagEl(sc)));
 const body=h('div');m.append(body);
 const next=(label)=>h('div',{class:'row'},fa.stage>0?h('button',{class:'btn ghost',onclick:()=>{fa.stage--;route()}},'← Back'):null,h('button',{class:'btn',onclick:()=>{fa.stage++;route()}},label||'Continue →'));
 const writeStage=(key,boxes,hint,checks,pts)=>{
  const tas=boxes.map((b,i)=>{const t=h('textarea',{rows:b[2]||3,placeholder:b[1]||''});t.value=(fa.txt[key]||[])[i]||'';t.oninput=()=>{fa.txt[key]=tas.map(x=>x.querySelector('textarea').value)};return h('div',null,h('label',{class:'lb'},b[0]),t)});
  const out=h('div');
  const cb=h('button',{class:'btn ghost',onclick:()=>{const tx=(fa.txt[key]||[]).join('\n');out.innerHTML='';if(tx.trim().length<10)return out.append(h('div',{class:'fb no'},'Write something first.'));
   if(hint)out.append(h('ul',{class:'fl'},hint(sc,tx).map(x=>h('li',{class:x.ok?'ok':'no'},(x.ok?'✓ ':'✗ ')+x.m))));
   if(pts){const cnt=h('p',{class:'score'});const upd=()=>{const n=out.querySelectorAll('.pts input:checked').length;fa.res[key+'Pts']=n;cnt.textContent=n+' of '+pts.length+' points covered'};out.append(h('h4',null,'What a strong answer includes: tick the points you covered'),h('div',{class:'pts'},pts.map(p=>h('label',{class:'pt'},h('input',{type:'checkbox',onchange:upd}),h('span',null,p)))),cnt);upd()}
   if(checks)out.append(h('h4',null,'Ask yourself'),h('div',{class:'pts'},checks.map(p=>h('label',{class:'pt'},h('input',{type:'checkbox'}),h('span',null,p)))))}},'Check my writing');
  return h('div',null,tas,h('div',{class:'row'},cb),out);
 };
 const g=(k,i)=>((fa.txt[k]||[])[i]||'');
 const W=SECTIONS.reduce((o,s)=>(o[s.id]=s,o),{});
 const wr=(s)=>s.steps.find(x=>x.t==='write');
 const back=()=>h('button',{class:'btn ghost',onclick:()=>{fa.stage--;route()}},'← Back');
 /* shared stages */
 const sPhys=()=>h('div',null,h('h3',null,'Underlying physics'),writeStage('phys',sc.phys.boxes,null,wr(W.physics).checks,sc.phys.pts),next());
 const sRun=()=>{let good=0;const nb=h('button',{class:'btn',onclick:()=>{
   if(good<3){warn.textContent='You do not have enough repeated data yet to build a table and a graph. Take more readings.';return}
   if(good<5&&!confirm('A marker would not count this as sufficient raw data. Continue anyway?'))return;
   fa.stage++;route()}},'Continue to the table →');
  const warn=h('div',{class:'fb no',role:'status'});
  const lp=labPanel(fa.lab,fa.log,(gd)=>{good=gd;warn.textContent=''});
  return h('div',null,h('h3',null,'Run the experiment'),lp,warn,h('div',{class:'row'},back(),nb))};
 const rowsOf=()=>{const ks=Object.keys(fa.log).map(Number).filter(k=>fa.log[k].length>=3).sort((a,b)=>a-b);return ks.map(k=>({x:k,reps:fa.log[k].slice(0,3)}))};
 const sTbl=(unc)=>()=>{const rows=rowsOf();
  const nb=h('button',{class:'btn',disabled:!fa.res.tableAll,onclick:()=>{fa.stage++;route()}},'Continue to the graph →');
  const tb=tableBuilder(sc,rows,(res,all)=>{fa.res.table=res;fa.res.tableAll=all;nb.disabled=false},{unc});
  fa.rows=rows;
  return h('div',null,h('h3',null,unc?'Build your results table and state your uncertainties':'Build your results table'),h('p',{class:'mute'},'The first 3 readings at each of your '+rows.length+' values are used. Give every column a heading with a unit and work out the means'+(unc?', the random uncertainties and the reading uncertainties.':'.')),tb.el,h('div',{class:'row'},back(),nb))};
 const sGr=()=>{const rows=fa.rows||[];const pts=rows.map(r=>{const mn=meanOf(r.reps);return {x:xPlot(sc,r.x),y:+mn.toFixed(sc.dv.dp+1)}});
   const nb=h('button',{class:'btn',disabled:!fa.res.graph,onclick:()=>{fa.stage++;route()}},'Continue →');
   return h('div',null,h('h3',null,'Draw your graph'),h('p',{class:'mute'},'Means: '+rows.map(r=>'('+ivTxt(sc,r.x)+', '+meanOf(r.reps).toFixed(sc.dv.dp+1)+')').join('  ')),
    graphTool({sc,lab:fa.lab,pts,onDone:(res,stt)=>{fa.res.graph=res;fa.res.gradFinal=stt.final;fa.res.finalPct=stt.res.finalPct;nb.disabled=false}}),
    h('div',{class:'row'},back(),nb))};
 const sSel=()=>selfMark(fa,sc);
 let stg;
 if(S3){
  stg=[
  ()=>{const a=wr(W.aim),t=wr(W.title);return h('div',null,h('h3',null,'Write your title and aim'),h('p',{class:'mute'},'Look at the experiment above. No one will write these for you.'),
   writeStage('title',[['Title','An investigation of…',2]],t.hint,t.checks),writeStage('aim',[['Aim','To determine…',2]],a.hint,a.checks),next())},
  ()=>{const v=wr(W.variables),p=wr(W.procedure);return h('div',null,h('h3',null,'Method and variables'),writeStage('vars',v.boxes,v.hint,v.checks),h('p',{class:'mute'},'Now describe the experiment in 3 to 4 sentences.'),writeStage('proc',sc.proc.map(q=>[q,'1 or 2 sentences']),p.hint,p.checks),next())},
  sRun,sTbl(false),sGr,
  ()=>{const s=wr(W.conclusion);return h('div',null,h('h3',null,'Conclusion'),h('p',{class:'mute'},aimLine(sc)),writeStage('conc',[['Your conclusion','My results show…',3]],s.hint,s.checks),next())},
  ()=>{const s=wr(W.evaluation);return h('div',null,h('h3',null,'Evaluation'),h('p',{class:'mute'},fa.res.finalPct!=null?'Your calculated value was '+Math.round(fa.res.finalPct)+'% away from the value built into the experiment. Think about what could have caused that.':''),writeStage('eval',s.manual,s.hint,s.checks),next('Mark myself →'))},
  sSel];
 }else if(!HI){
  stg=[
  ()=>{const a=wr(W.aim),t=wr(W.title);return h('div',null,h('h3',null,'Write your title and aim'),h('p',{class:'mute'},'Look at the experiment above. No one will write these for you.'),
   writeStage('title',[['Title','An investigation of…',2]],t.hint,t.checks),writeStage('aim',[['Aim','To determine…',2]],a.hint,a.checks),next())},
  sPhys,
  ()=>h('div',null,h('h3',null,'Brief description of the experiment'),writeStage('proc',sc.proc.map(q=>[q,'1 or 2 sentences']),wr(W.procedure).hint,wr(W.procedure).checks),next()),
  sRun,sTbl(false),sGr,
  ()=>{const s=wr(W.comparison);return h('div',null,h('h3',null,'Compare with a second source'),h('div',{class:'ctx'},sc.source),writeStage('comp',[["Your comparison with the source","My graph shows…"],["Your reference for the source","Author, title, page or the full web address"]],s.hint,s.checks),next())},
  ()=>{const s=wr(W.conclusion);return h('div',null,h('h3',null,'Conclusion'),h('p',{class:'mute'},aimLine(sc)),writeStage('conc',[['Your conclusion','My results show…',3]],s.hint,s.checks),next())},
  ()=>{const s=W.evaluation.steps.find(x=>x.t==='write');return h('div',null,h('h3',null,'Evaluation'),h('p',{class:'mute'},fa.res.finalPct!=null?'Your calculated value was '+Math.round(fa.res.finalPct)+'% away from the value built into the experiment. Think about what could have caused that.':''),
   writeStage('eval',s.manual,s.hint,s.checks),next('Mark myself →'))},
  sSel];
 }else{
  const pctInfo=()=>{const rows=fa.rows||[];const r=rows.map(x=>{const mn=meanOf(x.reps),ru=(Math.max(...x.reps)-Math.min(...x.reps))/x.reps.length;return {x:x.x,mn,pr:ru/mn*100,pd:readUnc(sc.dv.res)/mn*100,pi:readUnc(sc.iv.res)/x.x*100}});
   const big=Math.max(...r.map(o=>Math.max(o.pr,o.pd,o.pi)));return {r,big}};
  stg=[
  ()=>{const a=wr(W.aim),t=wr(W.title);return h('div',null,h('h3',null,'Write your title and aim'),h('p',{class:'mute'},'Look at the experiment and its diagram above. No one will write these for you.'),
   writeStage('title',[['Title','An investigation to determine…',2]],t.hint,t.checks),writeStage('aim',[['Aim','To determine…',2]],a.hint,a.checks),next())},
  sPhys,
  ()=>{const s=wr(W.approach);return h('div',null,h('h3',null,'Summary of the approach'),h('p',{class:'mute'},'3 to 4 sentences. Name the measuring instrument for each quantity.'),writeStage('proc',sc.proc.map(q=>[q,'1 or 2 sentences']),s.hint,s.checks),next())},
  sRun,sTbl(true),sGr,
  ()=>{const s=wr(W.analysis);const P=pctInfo();const box=h('div');
   const sh=h('button',{class:'btn ghost',onclick:()=>{box.innerHTML='';box.append(h('div',{class:'ctx'},h('b',null,'Percentage uncertainties from your data. '),'The random and reading uncertainties are each divided by the mean (or value) and multiplied by 100. The overall uncertainty in your final value is the largest percentage uncertainty.'),
     h('table',{class:'dt'},h('thead',null,h('tr',null,['Value of '+sc.iv.sym,'% random (mean '+sc.dv.sym+')','% reading ('+sc.dv.sym+')','% reading ('+sc.iv.sym+')'].map(x=>h('th',null,x)))),h('tbody',null,P.r.map(o=>h('tr',null,h('td',null,ivTxt(sc,o.x)),h('td',null,o.pr.toFixed(1)),h('td',null,o.pd.toFixed(1)),h('td',null,o.pi.toFixed(1)))))),
     h('p',{class:'score'},'Largest percentage uncertainty: '+P.big.toFixed(1)+' %. '+(fa.res.gradFinal!=null?'Your final value was '+sig3(fa.res.gradFinal)+' '+sc.sim.final.unit+', so quote it as '+fmtUnc(fa.res.gradFinal,P.big)+' '+sc.sim.final.unit+'.':'')))}},'Show me the percentage uncertainties from my data');
   return h('div',null,h('h3',null,'Analysis'),h('p',{class:'mute'},fa.res.gradFinal!=null?'From your graph you found '+sig3(fa.res.gradFinal)+' '+sc.sim.final.unit+'. Now show the calculation, the percentage uncertainties and what the result means.':'Use the gradient of your line.'),
    writeStage('ana',[['Your analysis: show a sample calculation with units, your value with its uncertainty, and what it means','Since … the gradient is …, so …',5]],s.hint,s.checks),h('div',{class:'row'},sh),box,next())},
  ()=>{const s=wr(W.source);return h('div',null,h('h3',null,'Second source and reference'),h('div',{class:'ctx'},sc.source),writeStage('comp',[["Your comparison with the source (use numbers from both)","My value was … and the source gives …"],["Your reference for the source","Author or organisation, title, year, date accessed"]],s.hint,s.checks),next())},
  ()=>{const s=wr(W.conclusion);return h('div',null,h('h3',null,'Conclusion'),h('p',{class:'mute'},aimLine(sc)),writeStage('conc',[['Your conclusion (use ALL your data)','My results show…',4]],s.hint,s.checks),next())},
  ()=>{const s=wr(W.evaluation);return h('div',null,h('h3',null,'Evaluation'),h('p',{class:'mute'},(fa.res.finalPct!=null?'Your calculated value was '+Math.round(fa.res.finalPct)+'% away from the value built into the experiment. ':'')+'Look at the diagram: where might a measurement you wrote down not match the real value?'),
   writeStage('eval',s.manual,s.hint,s.checks),next('Mark myself →'))},
  sSel];
 }
 const SEC=S3?[['aim','title'],['procedure'],[],['table'],['graph'],['conclusion'],['evaluation'],[]]:HI?[['aim','title'],['physics'],['approach'],[],['table','uncert'],['graph'],['analysis'],['source'],['conclusion'],['evaluation'],[]]:[['aim','title'],['physics'],['procedure'],['table'],['table'],['graph'],['comparison'],['conclusion'],['evaluation'],[]];
 const ins=crBox(CR.filter(x=>SEC[fa.stage].includes(x.sec)),'Before you start this stage: what the SQA course reports say',false);
 if(ins)body.append(ins);
 body.append(stg[fa.stage]());
}
/* value ± uncertainty, with the uncertainty to 1 significant figure and the value to the same decimal place */
function fmtUnc(v,pc){const u=+(Math.abs(v)*pc/100).toPrecision(1);if(!u)return sig3(v);const dp=Math.max(0,-Math.floor(Math.log10(u)));return v.toFixed(dp)+' ± '+u.toFixed(dp)}
function selfMark(fa,sc){
 const r=fa.res,t=fa.txt,tr=r.table||{},gr=r.graph||{},HI=CK==='higher';
 const nGood=Object.keys(fa.log).filter(k=>fa.log[k].length>=3).length;
 const phys=r.physPts==null?0:(r.physPts>=5?3:r.physPts>=3?2:r.physPts>=1?1:0);
 let sugg,noAuto;
 if(HI){
  noAuto=['h8','h9'];
  sugg={h1:(t.aim&&/determin|verify/i.test(t.aim[0]||''))?1:0,h2:phys,h3a:(t.proc&&t.proc.join('').length>80)?1:0,h3b:nGood>=5?1:0,h3c:(tr.head&&tr.mean&&tr.calc&&tr.der!==false)?1:0,
   h3d:(t.comp&&(t.comp[0]||'').length>30)?1:0,h3e:(t.comp&&/(accessed|cited|p\.\s*\d)/i.test(t.comp[1]||'')&&(t.comp[1]||'').length>25)?1:0,
   h4a:gr.scale?1:0,h4b:gr.labels?1:0,h4c:(gr.plot&&gr.line)?1:0,h5:(tr.unc&&tr.read&&tr.calcU)?2:((tr.unc||tr.read)?1:0),
   h6:(r.gradFinal!=null&&t.ana&&/gradient/i.test(t.ana[0]||''))?1:0,h7:(t.conc&&/(proportional|linear|\d)/i.test(t.conc[0]||'')&&/(source|literature|data|handout|website)/i.test(t.conc[0]||''))?1:0};
 }else if(CK==='s3'){
  noAuto=['s11'];
  sugg={s1:(t.title&&t.title[0]&&t.title[0].length>10)?1:0,s2:(t.aim&&/determin|verify/i.test(t.aim[0]||''))?1:0,s3:((t.proc||[]).join('').length>60&&(t.vars||[]).join('').length>20)?1:0,s4:nGood>=5?1:0,s5:tr.head?1:0,s6:(tr.mean&&tr.calc)?1:0,s7:(gr.scale&&gr.labels)?1:0,s8:(gr.plot&&gr.line)?1:0,s9:r.gradFinal!=null?1:0,s10:(t.conc&&/proportional|relationship|directly/i.test(t.conc[0]||''))?1:0,s11:0};
 }else{
  noAuto=['m7','m8'];
  sugg={title:(t.title&&t.title[0]&&t.title[0].length>10)?1:0,aim:(t.aim&&/determin|verify/i.test(t.aim[0]||''))?1:0,phys,
  m3a:(t.proc&&t.proc.join('').length>60)?1:0,m3b:nGood>=5?1:0,m3c:tr.head?1:0,m3d:(tr.mean&&tr.calc&&tr.der!==false)?1:0,
  m3e:(t.comp&&(t.comp[0]||'').length>20)?1:0,m3f:(t.comp&&(t.comp[1]||'').length>8)?1:0,m4a:gr.axes?1:0,m4b:gr.scale?1:0,m4c:gr.labels?1:0,m4d:(gr.plot&&gr.line)?1:0,
  m5:(t.comp&&/same|differ|agree|similar/i.test(t.comp[0]||''))?1:0,m6:(t.conc&&/proportional/i.test(t.conc[0]||''))?1:0,m7:0,m8:0};
 }
 const inputs={};const tot=h('span',{class:'score'});
 const upd=()=>{const n=MARKS.reduce((s,k)=>s+Math.min(k.marks,+inputs[k.id].value||0),0);tot.textContent=n+' / '+COURSES[CK].total;fa.score=n};
 const rows=MARKS.map(k=>{const sel=h('select',{onchange:upd},Array.from({length:k.marks+1},(_,v)=>h('option',{value:v},v)));
  sel.value=Math.min(k.marks,noAuto.includes(k.id)?0:(sugg[k.id]||0));inputs[k.id]=sel;
  return h('div',{class:'mkrow'},h('div',{class:'grow'},h('b',null,k.code+' '),k.title,h('div',{class:'mute'},k.wants[0])),h('label',null,sel,' / '+k.marks))});
 setTimeout(upd,0);
 return h('div',null,h('h3',null,'Mark your practice report'),
  h('p',{class:'mute'},'Be the marker. Some marks are filled in from what the checks found, but you must decide each one honestly: change any mark that you think is wrong. '+(CK==='s3'?'Mark 11 (evaluation) is for you to judge. For the raw data mark (4), you took readings at '+nGood+' values with at least 3 readings each: was that enough?':HI?'The evaluation (8) and a clear report with an informative title (9) are for you to judge. For the raw data mark (3b), you took readings at '+nGood+' values with at least 3 readings each: was that enough?':'Marks 7 (evaluation) and 8 (report easy to follow) are for you to judge.')),
  h('div',{class:'card'},h('b',null,'Worked-through results: '),'Your final answer from the graph was '+(r.gradFinal!=null?sig3(r.gradFinal)+' '+sc.sim.final.unit:'not completed')+'. The value built into the experiment was '+sig3(sc.sim.truth(fa.lab.p))+' '+sc.sim.final.unit+'.'),
  rows,h('div',{class:'row total'},'Your mark: ',tot),
  h('div',{class:'row'},h('button',{class:'btn',onclick:()=>{S.attempts.push({d:new Date().toISOString().slice(0,10),sc:sc.id,score:fa.score,c:CK});save();dlReport(fa,sc);alert('Saved to My progress. Your practice report has been downloaded.')}},'Save my mark and download my practice report'),
   h('button',{class:'btn ghost',onclick:()=>{FA=null;location.hash='#lab';route()}},'Try another experiment')));
}
function dlReport(fa,sc){
 const t=fa.txt,L=[];const j=k=>(t[k]||[]).join('\n');
 L.push('PRACTICE REPORT (virtual experiment: '+sc.name+')','','TITLE',j('title'),'','AIM',j('aim'),'',CK==='s3'?'VARIABLES':'UNDERLYING PHYSICS',CK==='s3'?j('vars'):j('phys'),'',CK==='higher'?'SUMMARY OF THE APPROACH':'DESCRIPTION OF THE EXPERIMENT',j('proc'),'','RAW DATA ('+sc.iv.name+', '+sc.dv.name+')');
 Object.keys(fa.log).map(Number).sort((a,b)=>a-b).forEach(k=>L.push(sc.iv.sym+' = '+ivTxt(sc,k)+' '+sc.iv.unit+':  '+fa.log[k].join(', ')+' '+sc.dv.unit));
 if(CK==='higher'&&t.ana)L.push('','ANALYSIS',j('ana'));
 if(CK!=='s3')L.push('',CK==='higher'?'SECOND SOURCE, COMPARISON AND REFERENCE':'COMPARISON WITH A SOURCE',j('comp'));
 L.push('','CONCLUSION',j('conc'),'','EVALUATION',j('eval'),'','Self-marked: '+fa.score+' / '+COURSES[CK].total);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([L.join('\n')],{type:'text/plain'}));a.download='practice-report-'+sc.id+'.txt';document.body.appendChild(a);a.click();a.remove();
}

/* ---------- Progress ---------- */
function pProgress(m){
 const tot=SECTIONS.reduce((s,x)=>s+x.steps.length,0),dn=SECTIONS.reduce((s,x)=>s+secDone(x),0);
 m.append(h('div',{class:'card'},h('h2',null,'My progress'),h('p',null,'Section practice steps completed: ',h('b',null,dn+' of '+tot)),h('div',{class:'bar'},h('span',{style:'width:'+dn/tot*100+'%'}))));
 const tb=h('div',{class:'card'},h('h3',null,'By section'));
 SECTIONS.forEach(s=>tb.append(h('div',{class:'tcard'},h('a',{href:'#practice/'+s.id},s.icon+' '+s.name),pillS(secDone(s),s.steps.length))));
 m.append(tb);
 const rated=MARKS.filter(k=>S.rate[k.id]);
 m.append(h('div',{class:'card'},h('h3',null,'Marks map ratings'),h('p',{class:'mute'},rated.length?rated.length+' of '+MARKS.length+' mark points rated; '+MARKS.filter(k=>S.rate[k.id]===3).length+' secure.':'You have not rated yourself yet.'),h('a',{class:'btn ghost',href:'#marks'},'Go to the marks map')));
 const at=h('div',{class:'card'},h('h3',null,'Full virtual assignments'));
 if(!S.attempts.filter(a=>(a.c||'n5')===CK).length)at.append(h('p',{class:'mute'},'None yet.'));
 else at.append(h('table',{class:'dt'},h('thead',null,h('tr',null,h('th',null,'Date'),h('th',null,'Experiment'),h('th',null,'Self-marked'))),h('tbody',null,S.attempts.filter(a=>(a.c||'n5')===CK).reverse().map(a=>h('tr',null,h('td',null,a.d),h('td',null,SCEN[a.sc]?SCEN[a.sc].name:a.sc),h('td',null,a.score+' / '+COURSES[CK].total))))));
 m.append(at,h('div',{html:PIO.html()}));
}
route();
initGlossary();
