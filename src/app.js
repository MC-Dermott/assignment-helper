/* App: pages, scaffolded steps, full virtual-lab assignment, progress. */
const $=s=>document.querySelector(s);
const KEY='assignmentHelper.v1';
let S={done:{},rate:{},attempts:[]};
try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&j.done)S=Object.assign(S,j)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let CK=(new URLSearchParams(location.search).get('course'))||(function(){try{return localStorage.getItem('assignmentHelper.course')}catch(e){return null}})()||'n5';
if(!COURSES[CK])CK='n5';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const TABS=[['start','Start here'],['marks','Marks map'],['practice','Practise a section'],['lab','Full virtual assignment'],['progress','My progress']];

/* ---------- routing ---------- */
function route(){
 const parts=(location.hash||'#start').slice(1).split('/');const page=parts[0]||'start';
 $('#courses').innerHTML=Object.keys(COURSES).map(c=>`<button data-c="${c}" class="${c===CK?'on':''}">${esc(COURSES[c].short)}</button>`).join('');
 $('#courses').querySelectorAll('button').forEach(b=>b.onclick=()=>{CK=b.dataset.c;try{localStorage.setItem('assignmentHelper.course',CK)}catch(e){}route()});
 $('#sub').textContent=COURSES[CK].name+' · Practise the skills that earn marks in your assignment';
 $('#menu').innerHTML=TABS.map(t=>`<a href="#${t[0]}" class="${t[0]===page?'on':''}"${t[0]===page?' aria-current="page"':''}>${t[1]}</a>`).join('');
 const m=$('#view');m.innerHTML='';window.scrollTo(0,0);
 if(!COURSES[CK].ready){m.append(h('div',{class:'card'},h('h2',null,COURSES[CK].name),h('p',null,'Higher Physics is coming soon. The National 5 version is ready: choose National 5 above.')));PIO.wire();return}
 const fn={start:pStart,marks:pMarks,practice:pPractice,lab:pLab,progress:pProgress}[page]||pStart;
 fn(m,parts[1]);PIO.wire&&PIO.wire();
}
window.addEventListener('hashchange',route);

const secDone=s=>s.steps.filter((_,i)=>S.done[s.id+':'+i]).length;
const pillS=(n,t)=>h('span',{class:'pill'+(n>=t?' done':'')},n+'/'+t+(n>=t?' ✓':''));

/* ---------- Start ---------- */
function pStart(m){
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
   h('li',null,h('b',null,'Measurement: '),'measure two variables at least 5 times, repeat each measurement, and put the data in a table with the average.'),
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
function pPractice(m,id){
 const s=SECTIONS.find(x=>x.id===id);
 if(!s){
  m.append(h('div',{class:'card'},h('h2',null,'Practise a section'),h('p',{class:'mute'},'Choose a part of the write-up. Each one takes you through short questions and then lets you try it on a made-up experiment, with checks.')));
  const g=h('div',{class:'hub'});
  SECTIONS.forEach(x=>g.append(h('a',{class:'tile',href:'#practice/'+x.id},h('div',{class:'ic','aria-hidden':'true'},x.icon),h('span',{class:'mk'},x.marks),h('h2',null,x.name),h('p',null,x.blurb),pillS(secDone(x),x.steps.length))));
  m.append(g);return}
 m.append(h('p',null,h('a',{href:'#practice'},'← All sections')),
  h('div',{class:'card'},h('h2',null,s.icon+' '+s.name,h('span',{class:'marks'},s.marks)),h('p',{class:'mute'},s.blurb)),
  crBox(CR.filter(x=>x.sec===s.id),'Read this first: what the SQA course reports say'));
 s.steps.forEach((st,i)=>m.append(renderStep(s,st,i)));
 const nx=SECTIONS[SECTIONS.indexOf(s)+1];
 m.append(h('div',{class:'row'},nx?h('a',{class:'btn',href:'#practice/'+nx.id},'Next: '+nx.name+' →'):h('a',{class:'btn',href:'#lab'},'Next: try a full virtual assignment →')));
}
function done(s,i){if(!S.done[s.id+':'+i]){S.done[s.id+':'+i]=1;save()}}
function renderStep(s,st,i){
 const c=h('div',{class:'step'},h('div',{class:'stephead'},h('span',{class:'badge'},'Step '+(i+1)),S.done[s.id+':'+i]?h('span',{class:'pill done'},'done ✓'):null));
 const mark=()=>{done(s,i);const p=c.querySelector('.stephead');if(!p.querySelector('.pill'))p.append(h('span',{class:'pill done'},'done ✓'))};
 ({mcq:sMcq,sort:sSort,write:sWrite,factor:sFactor,table:sTable,graph:sGraph}[st.t])(c,st,mark);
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
function aimLine(sc){return 'Aim: To determine the relationship between the '+sc.dv.name+' and the '+sc.iv.name+'.'}
function sWrite(c,st,mark){
 const scs=st.scen.map(x=>SCEN[x]);let sc=pick(scs);const holder=h('div');
 c.append(h('p',{class:'qtext'},st.q));
 const pickRow=h('div',{class:'row'},h('span',{class:'mute'},'Experiment:'),scs.map(x=>h('button',{class:'btn ghost sm',onclick:()=>{sc=x;draw()}},x.name)));
 c.append(pickRow,holder);
 function draw(){
  holder.innerHTML='';
  holder.append(h('div',{class:'ctx'},h('b',null,sc.name+'. '),sc.ctx,(st.useSource||st.useRel||st.manual)?h('div',{class:'mute'},aimLine(sc)):null,
   st.useSource?h('div',{class:'mute'},'Imagine your graph showed that '+sc.relText+'. '+sc.source):null,
   st.useRel?h('div',{class:'mute'},'Imagine your graph of '+(sc.rel==='inverse'?sc.dv.sym+' against 1/'+sc.iv.sym:sc.dv.sym+' against '+sc.iv.sym)+' was a straight line through the origin.'):null));
  let boxes=st.boxes;if(st.useBoxes)boxes=sc.phys.boxes;
  if(st.useProc)boxes=sc.proc.map(q=>[q,'Write 1 or 2 sentences']);
  if(st.useSource)boxes=[["Your comparison with the source","My graph shows…"],["Your reference for the source","Author, title, page or the full web address"]];
  if(st.manual)boxes=st.manual;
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
  holder.append(tas,h('div',{class:'row'},chkBtn),out);
 }
 draw();
}
function sTable(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q));
 const keys=['ohm','boyle','hooke','shc'];let sc=SCEN[pick(keys)];const box=h('div');
 function draw(){box.innerHTML='';const d=practiceRows(sc,Math.floor(Math.random()*1e6));
  box.append(h('div',{class:'ctx'},h('b',null,sc.name+'. '),sc.ctx),h('p',{class:'mute'},'Independent variable: '+sc.iv.name+' ('+sc.iv.unit+'). Dependent variable: '+sc.dv.name+' ('+sc.dv.unit+').'),
   tableBuilder(sc,d.rows,(res,all)=>{if(all)mark()}).el)}
 c.append(h('div',{class:'row'},keys.map(k=>h('button',{class:'btn ghost sm',onclick:()=>{sc=SCEN[k];draw()}},SCEN[k].name))),box);draw();
}
function sGraph(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q));
 const keys=['ohm','boyle','hooke','shc'];let sc=SCEN[pick(keys)];const box=h('div');
 function draw(){box.innerHTML='';const d=practiceRows(sc,Math.floor(Math.random()*1e6));
  const pts=d.rows.map(r=>{const mn=meanOf(r.reps);return {x:sc.rel==='inverse'?+sc.deriv.f(r.x).toFixed(4):r.x,y:+mn.toFixed(sc.dv.dp+1)}});
  box.append(h('div',{class:'ctx'},h('b',null,sc.name+'. '),sc.ctx),
   h('p',{class:'mute'},'Mean results: '+d.rows.map(r=>'('+r.x+' '+sc.iv.unit+', '+meanOf(r.reps).toFixed(sc.dv.dp+1)+' '+sc.dv.unit+')').join('   ')+(sc.deriv?'. Remember: for this one you plot against 1 ÷ '+sc.iv.head.toLowerCase()+' ('+sc.deriv.unit+'): '+d.rows.map(r=>sc.deriv.f(r.x).toFixed(3)).join(', ')+'.':'.')),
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
 const fa=FA,sc=fa.sc;
 const ST=['Aim and title','Underlying physics','Description','Run the experiment','Table','Graph','Compare with a source','Conclusion','Evaluation','Mark yourself'];
 m.append(h('div',{class:'card'},h('div',{class:'row'},h('h2',null,'Full virtual assignment: '+sc.name),h('button',{class:'btn ghost sm',onclick:()=>{if(confirm('Leave this practice? Your work in it will be lost.')){FA=null;route()}}},'Leave this practice')),
  h('div',{class:'stepper'},ST.map((t,i)=>h('span',{class:'sp '+(i===fa.stage?'cur':i<fa.stage?'ok':''),title:t},(i+1)+'. '+t))),
  h('div',{class:'ctx'},sc.ctx)));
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
 const stg=[
  ()=>{const a=W.aim.steps[1],t=W.title.steps[2];return h('div',null,h('h3',null,'Write your title and aim'),h('p',{class:'mute'},'Look at the experiment above. No one will write these for you.'),
   writeStage('title',[['Title','An investigation of…',2]],t.hint,t.checks),writeStage('aim',[['Aim','To determine…',2]],a.hint,a.checks),next())},
  ()=>h('div',null,h('h3',null,'Underlying physics'),writeStage('phys',sc.phys.boxes,null,W.physics.steps[2].checks,sc.phys.pts),next()),
  ()=>h('div',null,h('h3',null,'Brief description of the experiment'),writeStage('proc',sc.proc.map(q=>[q,'1 or 2 sentences']),W.procedure.steps[1].hint,W.procedure.steps[1].checks),next()),
  ()=>{let ok=false;const nb=h('button',{class:'btn',disabled:true,onclick:()=>{fa.stage++;route()}},'Continue to the table →');
   const lp=labPanel(fa.lab,fa.log,g5=>{ok=g5;nb.disabled=!g5});return h('div',null,h('h3',null,'Run the experiment'),lp,h('div',{class:'row'},h('button',{class:'btn ghost',onclick:()=>{fa.stage--;route()}},'← Back'),nb))},
  ()=>{const ks=Object.keys(fa.log).map(Number).filter(k=>fa.log[k].length>=3).sort((a,b)=>a-b);const rows=ks.map(k=>({x:k,reps:fa.log[k].slice(0,3)}));
   const nb=h('button',{class:'btn',disabled:!fa.res.tableAll,onclick:()=>{fa.stage++;route()}},'Continue to the graph →');
   const tb=tableBuilder(sc,rows,(res,all)=>{fa.res.table=res;fa.res.tableAll=all;nb.disabled=false});
   fa.rows=rows;
   return h('div',null,h('h3',null,'Build your results table'),h('p',{class:'mute'},'Your first 3 readings at each of your '+rows.length+' values are used. Give every column a heading with a unit and work out the means.'),tb.el,h('div',{class:'row'},h('button',{class:'btn ghost',onclick:()=>{fa.stage--;route()}},'← Back'),nb))},
  ()=>{const rows=fa.rows||[];const pts=rows.map(r=>{const mn=meanOf(r.reps);return {x:sc.rel==='inverse'?+sc.deriv.f(r.x).toFixed(4):r.x,y:+mn.toFixed(sc.dv.dp+1)}});
   const nb=h('button',{class:'btn',disabled:!fa.res.graph,onclick:()=>{fa.stage++;route()}},'Continue →');
   return h('div',null,h('h3',null,'Draw your graph'),h('p',{class:'mute'},'Means: '+rows.map(r=>'('+r.x+', '+meanOf(r.reps).toFixed(sc.dv.dp+1)+')').join('  ')),
    graphTool({sc,lab:fa.lab,pts,onDone:(res,stt)=>{fa.res.graph=res;fa.res.gradFinal=stt.final;fa.res.finalPct=stt.res.finalPct;nb.disabled=false}}),
    h('div',{class:'row'},h('button',{class:'btn ghost',onclick:()=>{fa.stage--;route()}},'← Back'),nb))},
  ()=>{const s=W.comparison.steps[1];return h('div',null,h('h3',null,'Compare with a second source'),h('div',{class:'ctx'},sc.source),writeStage('comp',[["Your comparison with the source","My graph shows…"],["Your reference for the source","Author, title, page or the full web address"]],s.hint,s.checks),next())},
  ()=>{const s=W.conclusion.steps[1];return h('div',null,h('h3',null,'Conclusion'),h('p',{class:'mute'},aimLine(sc)),writeStage('conc',[['Your conclusion','My results show…',3]],s.hint,s.checks),next())},
  ()=>{const s=W.evaluation.steps[2];return h('div',null,h('h3',null,'Evaluation'),h('p',{class:'mute'},fa.res.finalPct!=null?'Your calculated value was '+Math.round(fa.res.finalPct)+'% away from the hidden true value. Think about what could have caused that.':''),
   writeStage('eval',s.manual,s.hint,s.checks),next('Mark myself →'))},
  ()=>selfMark(fa,sc)
 ];
 const SEC=[['aim','title'],['physics'],['procedure'],['table'],['table'],['graph'],['comparison'],['conclusion'],['evaluation'],[]];
 const ins=crBox(CR.filter(x=>SEC[fa.stage].includes(x.sec)),'Before you start this stage: what the SQA course reports say',false);
 if(ins)body.append(ins);
 body.append(stg[fa.stage]());
}
function selfMark(fa,sc){
 const r=fa.res,t=fa.txt,tr=r.table||{},gr=r.graph||{};
 const phys=r.physPts==null?0:(r.physPts>=5?3:r.physPts>=3?2:r.physPts>=1?1:0);
 const sugg={title:(t.title&&t.title[0]&&t.title[0].length>10)?1:0,aim:(t.aim&&/determin|verify/i.test(t.aim[0]||''))?1:0,phys,
  m3a:(t.proc&&t.proc.join('').length>60)?1:0,m3b:Object.keys(fa.log).filter(k=>fa.log[k].length>=3).length>=5?1:0,m3c:tr.head?1:0,m3d:(tr.mean&&tr.calc&&tr.der!==false)?1:0,
  m3e:(t.comp&&(t.comp[0]||'').length>20)?1:0,m3f:(t.comp&&(t.comp[1]||'').length>8)?1:0,m4a:gr.axes?1:0,m4b:gr.scale?1:0,m4c:gr.labels?1:0,m4d:(gr.plot&&gr.line)?1:0,
  m5:(t.comp&&/same|differ|agree|similar/i.test(t.comp[0]||''))?1:0,m6:(t.conc&&/proportional/i.test(t.conc[0]||''))?1:0,m7:0,m8:0};
 const inputs={};const tot=h('span',{class:'score'});
 const upd=()=>{const n=MARKS.reduce((s,k)=>s+Math.min(k.marks,+inputs[k.id].value||0),0);tot.textContent=n+' / '+COURSES[CK].total;fa.score=n};
 const rows=MARKS.map(k=>{const sel=h('select',{onchange:upd},Array.from({length:k.marks+1},(_,v)=>h('option',{value:v},v)));
  sel.value=Math.min(k.marks,k.id==='m7'||k.id==='m8'?0:(sugg[k.id]||0));inputs[k.id]=sel;
  return h('div',{class:'mkrow'},h('div',{class:'grow'},h('b',null,k.code+' '),k.title,h('div',{class:'mute'},k.wants[0])),h('label',null,sel,' / '+k.marks))});
 setTimeout(upd,0);
 return h('div',null,h('h3',null,'Mark your practice report'),
  h('p',{class:'mute'},'Be the marker. Some marks are filled in from what the checks found, but you must decide each one honestly: change any mark that you think is wrong. Marks 7 (evaluation) and 8 (report easy to follow) are for you to judge.'),
  h('div',{class:'card'},h('b',null,'Worked-through results: '),'Your final answer from the graph was '+(r.gradFinal!=null?sig3(r.gradFinal)+' '+sc.sim.final.unit:'not completed')+'. The hidden true value was '+sig3(sc.sim.truth(fa.lab.p))+' '+sc.sim.final.unit+'.'),
  rows,h('div',{class:'row total'},'Your mark: ',tot),
  h('div',{class:'row'},h('button',{class:'btn',onclick:()=>{S.attempts.push({d:new Date().toISOString().slice(0,10),sc:sc.id,score:fa.score});save();dlReport(fa,sc);alert('Saved to My progress. Your practice report has been downloaded.')}},'Save my mark and download my practice report'),
   h('button',{class:'btn ghost',onclick:()=>{FA=null;location.hash='#lab';route()}},'Try another experiment')));
}
function dlReport(fa,sc){
 const t=fa.txt,L=[];const j=k=>(t[k]||[]).join('\n');
 L.push('PRACTICE REPORT (virtual experiment: '+sc.name+')','','TITLE',j('title'),'','AIM',j('aim'),'','UNDERLYING PHYSICS',j('phys'),'','DESCRIPTION OF THE EXPERIMENT',j('proc'),'','RAW DATA ('+sc.iv.name+', '+sc.dv.name+')');
 Object.keys(fa.log).map(Number).sort((a,b)=>a-b).forEach(k=>L.push(sc.iv.sym+' = '+k+' '+sc.iv.unit+':  '+fa.log[k].join(', ')+' '+sc.dv.unit));
 L.push('','COMPARISON WITH A SOURCE',j('comp'),'','CONCLUSION',j('conc'),'','EVALUATION',j('eval'),'','Self-marked: '+fa.score+' / '+COURSES[CK].total);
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
 if(!S.attempts.length)at.append(h('p',{class:'mute'},'None yet.'));
 else at.append(h('table',{class:'dt'},h('thead',null,h('tr',null,h('th',null,'Date'),h('th',null,'Experiment'),h('th',null,'Self-marked'))),h('tbody',null,S.attempts.slice().reverse().map(a=>h('tr',null,h('td',null,a.d),h('td',null,SCEN[a.sc]?SCEN[a.sc].name:a.sc),h('td',null,a.score+' / '+COURSES[CK].total))))));
 m.append(at,h('div',{html:PIO.html()}));
}
route();
