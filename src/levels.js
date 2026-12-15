/* Levelled practice for Evaluation and Underlying physics (examples come from banks.js). */
function pick2(a){return shuffle(a).slice(0,2)}
/* One multiple-choice question. opts: [{t, ok, why}] */
function choiceQ(parent,prompt,opts,onOk){
 const box=h('div',{class:'cq'});const fb=h('div');
 if(prompt)box.append(h('p',{class:'qtext'},prompt));
 const bs=shuffle(opts).map(o=>{const b=h('button',{class:'opt',onclick:()=>{
  if(o.ok){bs.forEach(x=>x.disabled=true);b.classList.add('right');fb.innerHTML='';fb.append(h('div',{class:'fb ok'},'✓ '+(o.why||'Correct.')));onOk&&onOk()}
  else{b.classList.add('wrong');b.disabled=true;fb.innerHTML='';fb.append(h('div',{class:'fb no'},'✗ '+(o.why||'Not quite.')+' Have another go.'))}}},o.t);return b});
 box.append(h('div',null,bs),fb);parent.append(box);return box;
}
/* Runs one example after another. render(item, host, finish) */
function levelRunner(c,bank,need,mark,render){
 let q=shuffle(bank),doneN=0;const head=h('div',{class:'lvhead'});const host=h('div');c.append(head,host);
 const upd=()=>{head.innerHTML='';head.append(h('span',{class:'pill'+(doneN>=need?' done':'')},'Examples completed: '+doneN+' of '+need+(doneN>=need?' ✓':'')))};
 function show(){host.innerHTML='';if(!q.length)q=shuffle(bank);const it=q.pop();
  render(it,host,()=>{doneN++;upd();if(doneN>=need)mark();host.append(h('div',{class:'row'},h('button',{class:'btn',onclick:show},'Next example →')))})}
 upd();show();
}
/* "How did you do?" rating: Yes / Partly / No. onRate(score 1, .5, 0) */
function rateRow(parent,label,onRate){
 const row=h('div',{class:'rate'},h('span',{class:'mute'},label+' '));let set=false;
 const bs=[['Yes',1],['Partly',.5],['No',0]].map(([t,v])=>h('button',{class:'btn ghost sm',onclick:()=>{if(set)return;set=true;bs.forEach(b=>b.disabled=true);onRate(v);bs[[1,.5,0].indexOf(v)].classList.add(v===1?'rightb':v===.5?'':'wrongb')}},t));
 row.append(...bs);parent.append(row);return row;
}
const ctxBox=(title,ctx,extra)=>h('div',{class:'ctx'},h('b',null,title+'. '),ctx,extra?h('div',{class:'mute'},extra):null);
const modelBox=(label,text)=>h('div',{class:'reveal'},h('b',null,label+': '),text);

/* ---------- Evaluation ---------- */
function sEvalL1(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('p',{class:'mute'},'Every evaluation has the same parts: the FACTOR that affected the results, its EFFECT on the results, and what you did or could do to CONTROL it. Choose each part in turn.'));
 levelRunner(c,EVAL_BANK,st.need,mark,(it,host,finish)=>{
  host.append(ctxBox(it.n,it.ctx));
  const steps=h('div');host.append(steps);
  const F=[{t:it.f,ok:true,why:'A specific factor that would affect the results of this experiment.'},{t:it.fX,ok:false,why:'That would not have a significant effect on the results.'},...pick2(GEN_F).map(g=>({t:g.t,ok:false,why:g.why}))];
  choiceQ(steps,'1. Which factor would affect the results of this experiment?',F,()=>{
   const E=[{t:it.eff,ok:true,why:'This is what the factor does to the results.'},{t:it.effX,ok:false,why:'Think again about which way this factor changes the readings.'},...pick2(GEN_E).map(g=>({t:g.t,ok:false,why:g.why}))];
   choiceQ(steps,'2. What effect would this factor have on the results?',E,()=>{
    const C=[{t:it.fix,ok:true,why:'This deals with exactly that factor.'},{t:it.fixX,ok:false,why:'That would not deal with the factor you chose.'},...pick2(GEN_C).map(g=>({t:g.t,ok:false,why:g.why}))];
    choiceQ(steps,'3. What could be done to control this factor?',C,()=>{
     steps.append(h('div',{class:'reveal'},h('b',null,'Your evaluation: '),it.f+' '+it.eff+' To deal with this: '+lc(it.fix)));finish()})})});
 });
}
const lc=s=>s.charAt(0).toLowerCase()+s.slice(1);
function sEvalL2(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('p',{class:'mute'},'Choose the factor from the list, then write one other part yourself. An answer is shown for you to mark your own against.'));
 levelRunner(c,EVAL_BANK,st.need,mark,(it,host,finish)=>{
  host.append(ctxBox(it.n,it.ctx));const steps=h('div');host.append(steps);
  const F=[{t:it.f,ok:true,why:'A specific factor that would affect the results of this experiment.'},{t:it.fX,ok:false,why:'That would not have a significant effect on the results.'},...pick2(GEN_F).map(g=>({t:g.t,ok:false,why:g.why}))];
  choiceQ(steps,'Which factor would affect the results of this experiment?',F,()=>{
   const eff=Math.random()<.5;
   const prompt=eff?'Now write what EFFECT this factor would have on the results.':'Now write what could be done to CONTROL this factor.';
   const ta=h('textarea',{rows:3,placeholder:eff?'This would make…':'To deal with this I could…'});
   const out=h('div');
   const show=h('button',{class:'btn',onclick:()=>{
    if(ta.value.trim().length<8){out.innerHTML='';out.append(h('div',{class:'fb no'},'Write your answer first, then show the answer.'));return}
    show.disabled=true;out.innerHTML='';
    out.append(modelBox('An answer to mark yourself against',eff?it.eff:it.fix),h('p',{class:'mute'},'You do not need the same words, but you need the same idea. A good answer is specific to this experiment.'));
    rateRow(out,'Did your answer include the same idea?',()=>finish())}},'Show the answer');
   steps.append(h('p',{class:'qtext'},prompt),ta,h('div',{class:'row'},show),out)})});
}
function sEvalL3(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('p',{class:'mute'},'Write the whole evaluation yourself, one part at a time. Then check each part against the answer.'));
 levelRunner(c,EVAL_BANK,st.need,mark,(it,host,finish)=>{
  host.append(ctxBox(it.n,it.ctx));
  const boxes=[['The factor','Write one specific thing about this experiment that could have affected the results.','The factor: '],['The effect','What would this factor do to the results?','This would…'],['The control','What could you do, or what did you do, about it?','To reduce this I could…']];
  const tas=boxes.map(b=>h('div',null,h('label',{class:'lb'},b[0]),h('textarea',{rows:2,placeholder:b[1]})));
  const out=h('div');
  const show=h('button',{class:'btn',onclick:()=>{
   if(tas.some(t=>t.querySelector('textarea').value.trim().length<5)){out.innerHTML='';out.append(h('div',{class:'fb no'},'Write all three parts first.'));return}
   show.disabled=true;out.innerHTML='';
   const keys=[['The factor',it.f],['The effect',it.eff],['The control',it.fix]];const sc={};let n=0;
   out.append(h('h4',null,'Mark yourself against these answers'));
   keys.forEach(([l,t],i)=>{out.append(modelBox(l,t));rateRow(out,'Did you include the same idea?',v=>{sc[i]=v;n++;if(n===3)fin()})});
   const res=h('div',{class:'score'});out.append(res);
   function fin(){const m1=sc[0]===1?1:0;const m2=(m1&&sc[2]===1)?1:0;
    res.textContent='Your mark: '+(m1+m2)+' out of 2. '+(m1===0?'The first mark is for a specific factor with a significant effect: without it you cannot get the second.':m2===0?'You have the factor. Make sure your control deals with that exact factor.':'You have a specific factor and a control that deals with it.');
    out.append(h('div',{class:'tip'},'The effect part is not a separate mark, but it is what makes the factor significant: explain how it changes the results.'));finish()}
  }},'Show the answers');
  host.append(...tas,h('div',{class:'row'},show),out);
 });
}
function sEvalMark(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('div',{class:'tip'},'Marking scheme: 1 mark for identifying a factor that had a significant effect on the results. A second mark for explaining what was done, or could be done, to deal with that factor. You cannot get the second mark if you did not get the first.'));
 const items=shuffle(EVAL_MARK).slice(0,6);let n=0;
 items.forEach(it=>{
  const row=h('div',{class:'sortrow'},h('p',null,'“'+it.txt+'”'));const fb=h('div');
  const m=h('div');row.append(m,fb);
  const ask=(label,truth,cb)=>{const r=h('div',{class:'row'},h('span',{class:'mute'},label));const bs=[['Yes',1],['No',0]].map(([t,v])=>h('button',{class:'btn ghost sm',onclick:()=>{bs.forEach(b=>b.disabled=true);const ok=v===truth;bs[v?0:1].classList.add(ok?'rightb':'wrongb');cb(ok,v)}},t));r.append(...bs);m.append(r)};
  ask('Mark 1: a specific factor with a significant effect?',it.m1,(ok1)=>{
   ask('Mark 2: a control that deals with that factor?',it.m2,(ok2)=>{
    fb.append(h('div',{class:'fb '+(ok1&&ok2?'ok':'no')},(ok1&&ok2?'✓ ':'✗ ')+'This answer scores '+(it.m1+it.m2)+' out of 2. '+it.why));n++;if(n===items.length)mark()})});
  c.append(row)});
}

/* ---------- Underlying physics ---------- */
const PW={A:'the quantities (what they are and their units)',B:'the rule or equations, with every symbol named and its unit',C:'the explanation: why the pattern happens and what the graph should look like'};
function sPhysL1(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('p',{class:'mute'},'Good underlying physics has three parts: what the quantities are, the rule that links them, and an explanation of WHY. Choose the best statement for each part.'));
 levelRunner(c,PHYS_BANK,st.need,mark,(it,host,finish)=>{
  host.append(ctxBox(it.n,it.ctx,'Aim: '+it.aim));const steps=h('div');host.append(steps);
  const mk=(P,k)=>[{t:P.c,ok:true,why:'Correct.'},...P.x.map(t=>({t,ok:false,why:k==='A'?'This is not right: check what the quantity is, and its unit.':k==='B'?'Check the equation, what each symbol means and its unit.':'This does not give the right reason, or the right graph.'}))];
  choiceQ(steps,'1. Which statement best describes '+PW.A+'?',mk(it.A,'A'),()=>{
   choiceQ(steps,'2. Which statement gives '+PW.B+'?',mk(it.B,'B'),()=>{
    choiceQ(steps,'3. Which statement gives '+PW.C+'?',mk(it.C,'C'),()=>{
     steps.append(h('div',{class:'reveal'},h('b',null,'The three parts together: '),it.A.c+' '+it.B.c+' '+it.C.c));finish()})})});
 });
}
function sPhysL2(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('p',{class:'mute'},'Choose the correct rule from the list, then write one other part yourself. An answer is shown for you to mark your own against.'));
 levelRunner(c,PHYS_BANK,st.need,mark,(it,host,finish)=>{
  host.append(ctxBox(it.n,it.ctx,'Aim: '+it.aim));const steps=h('div');host.append(steps);
  const B=[{t:it.B.c,ok:true,why:'Correct: every symbol is right and has its unit.'},...it.B.x.map(t=>({t,ok:false,why:'Check the equation, what each symbol means and its unit.'}))];
  choiceQ(steps,'Which statement gives the rule linking the quantities?',B,()=>{
   const useA=Math.random()<.5;const P=useA?it.A:it.C;
   const prompt=useA?'Now write what the QUANTITIES are, with their units.':'Now explain WHY the pattern happens, and say what the graph should look like.';
   const ta=h('textarea',{rows:4,placeholder:useA?'… is …':'This happens because…'});const out=h('div');
   const show=h('button',{class:'btn',onclick:()=>{
    if(ta.value.trim().length<12){out.innerHTML='';out.append(h('div',{class:'fb no'},'Write your answer first, then show the answer.'));return}
    show.disabled=true;out.innerHTML='';
    out.append(modelBox('An answer to mark yourself against',P.c),h('p',{class:'mute'},'You do not need the same words, but you need the same ideas.'));
    rateRow(out,'Did your answer include the same ideas?',()=>finish())}},'Show the answer');
   steps.append(h('p',{class:'qtext'},prompt),ta,h('div',{class:'row'},show),out)})});
}
function sPhysL3(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('p',{class:'mute'},'Write the underlying physics yourself, one part at a time. Then mark each part against the answer. Write in your own words: never write anything you do not understand.'));
 levelRunner(c,PHYS_BANK,st.need,mark,(it,host,finish)=>{
  host.append(ctxBox(it.n,it.ctx,'Aim: '+it.aim));
  const bx=[['A. The quantities','What are they, and what are their units?'],['B. The rule','The equation(s), every symbol named, with units.'],['C. The explanation','Why does the pattern happen, and what should the graph look like?']];
  const tas=bx.map(b=>h('div',null,h('label',{class:'lb'},b[0]),h('textarea',{rows:3,placeholder:b[1]})));const out=h('div');
  const show=h('button',{class:'btn',onclick:()=>{
   if(tas.some(t=>t.querySelector('textarea').value.trim().length<8)){out.innerHTML='';out.append(h('div',{class:'fb no'},'Write all three parts first.'));return}
   show.disabled=true;out.innerHTML='';out.append(h('h4',null,'Mark yourself against these answers'));
   const sc=[];let n=0;[['A. The quantities',it.A.c],['B. The rule',it.B.c],['C. The explanation',it.C.c]].forEach(([l,t],i)=>{out.append(modelBox(l,t));rateRow(out,'Did you include the same ideas?',v=>{sc[i]=v;n++;if(n===3)fin()})});
   const res=h('div',{class:'score'});out.append(res);
   function fin(){const s=sc.reduce((a,b)=>a+b,0);const lvl=s>=2.5?3:s>=1.5?2:1;
    res.textContent='Your answer shows '+['','limited understanding (1 mark)','reasonable understanding (2 marks)','good understanding (3 marks)'][lvl]+'. '+(lvl<3?'Look at the parts you did not match: the marks go to the explanation of why.':'Well done: you defined, gave the rule and explained why.');finish()}
  }},'Show the answers');
  host.append(...tas,h('div',{class:'row'},show),out);
 });
}
function sPhysMark(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('div',{class:'tip'},'The underlying physics is marked as a whole: good understanding (3 marks), reasonable (2 marks), limited (1 mark). Good answers define the quantities, give the equations with every symbol and unit, explain why, and link to the aim. The physics does not need to be perfect.'));
 const items=shuffle(PHYS_MARK);let n=0;
 items.forEach(it=>{
  const row=h('div',{class:'sortrow'},h('p',{class:'mute'},'Topic: '+it.topic),h('p',null,'“'+it.txt+'”'));const fb=h('div');let done=false;
  const bs=[[1,'Limited (1)'],[2,'Reasonable (2)'],[3,'Good (3)']].map(([v,t])=>h('button',{class:'btn ghost sm',onclick:()=>{if(done)return;done=true;bs.forEach(b=>b.disabled=true);const ok=v===it.lvl;bs[v-1].classList.add(ok?'rightb':'wrongb');
   fb.append(h('div',{class:'fb '+(ok?'ok':'no')},(ok?'✓ ':'✗ This shows '+['','limited','reasonable','good'][it.lvl]+' understanding. ')+it.why));n++;if(n===items.length)mark()}},t));
  row.append(h('div',{class:'row'},bs),fb);c.append(row)});
}
