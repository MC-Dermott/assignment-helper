/* Extra step types: spot the measurement that does not match the real value (both courses), Higher evaluation, uncertainty and analysis calculations. */

/* ---------- "Does this measurement match the real value?" (the idea behind every evaluation) ---------- */
function sEvalFind(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),
  h('div',{class:'tip'},h('b',null,'How to find something to evaluate. '),'Look at a measurement you wrote down and ask: ',h('b',null,'does it match the real value?'),' The place where it does not is your factor. ',
   h('br'),h('b',null,'Example: '),'a student measures the temperature of boiling water as 96 °C. The real temperature is about 100 °C, so the measurement does not match the real value. Why? The thermometer bulb was touching the cool side of the beaker, not the water. That is the factor. The effect is that the temperature recorded is too low, and the fix is to hold the thermometer in the middle of the water.'));
 levelRunner(c,EVAL_FIND,st.need,mark,(it,host,finish)=>{
  host.append(ctxBox(it.n,it.ctx));
  const tb=h('table',{class:'dt'},h('thead',null,h('tr',null,h('th',null,'Measurement'),h('th',null,'What the student wrote down'),h('th',null,'The real value'))),
   h('tbody',null,it.rows.map(r=>h('tr',null,h('td',null,r.q),h('td',null,r.rec),h('td',null,r.real)))));
  host.append(h('div',{class:'tscroll'},tb));
  const steps=h('div');host.append(steps);
  const opts=it.rows.map((r,i)=>({t:r.q,ok:i===it.ans,why:i===it.ans?'This is the measurement that is furthest from the real value, so it is the least accurate: '+it.rows[it.ans].rec+' written down, but the real value is '+it.rows[it.ans].real+'.':'Compare what was written down with the real value: this one is close, or not as far off as another.'}));
  choiceQ(steps,'1. Which measurement is the LEAST accurate (furthest from the real value)?',opts,()=>{
   const C=[{t:it.why,ok:true,why:'This explains why the written-down value does not match the real value.'},...it.x.map(t=>({t,ok:false,why:'That would not make this measurement different from the real value.'}))];
   choiceQ(steps,'2. What caused it not to match the real value?',C,()=>{
    steps.append(h('div',{class:'reveal'},h('b',null,'Your evaluation: '),it.why+' '+it.eff+' To deal with this: '+lc(it.fix)));finish()})});
 });
}

/* ---------- Higher evaluation: one justified statement is one mark; the real report needs three ---------- */
function sEvalMarkH(c,st,mark){
 c.append(h('div',{class:'tip'},'Marking: each evaluative statement earns 1 mark if it names a specific factor from the experiment, says how it affected the results, and gives an improvement that deals with it. You need three justified statements for the 3 marks.'));
 sSort(c,{q:st.q,labels:['Earns a mark','Does not earn a mark'],items:shuffle(EVAL_MARK).slice(0,6).map(i=>({txt:i.txt,a:i.a?0:1,why:i.why}))},mark);
}
function sEvalL3H(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('p',{class:'mute'},'Write one justified evaluative statement, one part at a time. Then mark each part against the answer. In your real report you need three of these.'));
 levelRunner(c,EVAL_BANK,st.need,mark,(it,host,finish)=>{
  host.append(ctxBox(it.n,it.ctx));
  const boxes=[['The factor','Write one specific thing about this experiment that made a measurement differ from the real value.'],['The effect on the results','How did it change the results (the values, the graph, the gradient)?'],['The improvement','What would you do about it, and why would that deal with the problem?']];
  const tas=boxes.map(b=>h('div',null,h('label',{class:'lb'},b[0]),h('textarea',{rows:2,placeholder:b[1]})));const out=h('div');
  const show=h('button',{class:'btn',onclick:()=>{
   if(tas.some(t=>t.querySelector('textarea').value.trim().length<5)){out.innerHTML='';out.append(h('div',{class:'fb no'},'Write all three parts first.'));return}
   show.disabled=true;out.innerHTML='';out.append(h('h4',null,'Mark yourself against these answers'));
   const sc=[];let n=0;[['The factor',it.f],['The effect on the results',it.eff],['The improvement',it.fix]].forEach(([l,t],i)=>{out.append(modelBox(l,t));rateRow(out,'Did you include the same idea?',v=>{sc[i]=v;n++;if(n===3)fin()})});
   const res=h('div',{class:'score'});out.append(res);
   function fin(){const ok=sc.every(v=>v===1);res.textContent=ok?'Your mark: 1 out of 1. A specific factor, its effect on the results, and an improvement that deals with it. You need three like this for 3 marks.':'Your mark: 0 out of 1. You need all three parts: a specific factor, how it changed the results, and an improvement that deals with that exact factor.';finish()}
  }},'Show the answers');
  host.append(...tas,h('div',{class:'row'},show),out);
 });
}

/* ---------- Generated uncertainty questions ---------- */
const rnd=(a,b)=>a+Math.random()*(b-a);
const pk=a=>a[Math.floor(Math.random()*a.length)];
function numCheck(parent,it,onOk){
 const box=h('div',{class:'cq'});const inp=h('input',{type:'text',inputmode:'decimal',class:'cell',placeholder:'your answer'});const fb=h('div');let tries=0;
 const chk=h('button',{class:'btn',onclick:()=>{
  const v=parseFloat(inp.value.replace(',','.').replace(/[^0-9eE+\-.]/g,''));
  if(isNaN(v)){fb.innerHTML='';fb.append(h('div',{class:'fb no'},'Type a number first.'));return}
  tries++;const ok=it.accept(v);fb.innerHTML='';
  if(ok){inp.disabled=true;chk.disabled=true;fb.append(h('div',{class:'fb ok'},'✓ Correct. '+it.why));onOk()}
  else fb.append(h('div',{class:'fb no'},tries<2?'Not quite. Check your working and try again.':'Not quite. '+it.why+' (The answer is about '+sig3(it.ans)+' '+(it.unit||'')+'.)'))}},'Check');
 box.append(h('p',{class:'qtext'},it.q),h('div',{class:'row'},inp,h('span',{class:'mute'},it.unit||''),chk),fb);parent.append(box);
}
const INSTR=[['a metre stick marked in millimetres','mm',1,'analogue'],['a stopwatch that displays to 0.01 s','s',.01,'digital'],['a digital voltmeter that reads to 0.01 V','V',.01,'digital'],['a thermometer with a mark every 1 °C','°C',1,'analogue'],['a newton meter with a mark every 0.1 N','N',.1,'analogue'],['a digital balance that reads to 0.1 g','g',.1,'digital'],['a protractor with a mark every 1°','°',1,'analogue'],['a ruler with a mark every 0.5 mm','mm',.5,'analogue']];
const UNC_GENS=[
 ()=>{const i=pk(INSTR);const ans=i[3]==='analogue'?i[2]/2:i[2];return {q:'What is the scale reading uncertainty when you measure with '+i[0]+'?',unit:'± '+i[1],ans,accept:v=>Math.abs(v-ans)<=.02*ans,why:i[3]==='analogue'?'On an analogue scale the reading uncertainty is half the smallest division: '+i[2]+' ÷ 2 = '+ans+' '+i[1]+'.':'On a digital display the reading uncertainty is the smallest digit it shows: '+ans+' '+i[1]+'.'}},
 ()=>{const dp=pk([1,2]);const base=+rnd(8,30).toFixed(dp),s=+rnd(.2,1.1).toFixed(dp);const a=[base,+(base+s).toFixed(dp),+(base+s*.4).toFixed(dp)];const r=[a[0],a[1],a[2]].sort(()=>Math.random()-.5);const ans=(Math.max(...r)-Math.min(...r))/3;
  return {q:'Three repeat readings of a time are '+r.map(x=>x.toFixed(dp)).join(' s, ')+' s. What is the random uncertainty in the mean?',unit:'± s',ans,accept:v=>Math.abs(v-ans)<=Math.max(.08*ans,.0051)||Math.abs(v-(+ans.toPrecision(1)))<1e-9,why:'Random uncertainty = (largest − smallest) ÷ number of readings = ('+Math.max(...r).toFixed(dp)+' − '+Math.min(...r).toFixed(dp)+') ÷ 3 = '+sig3(ans)+' s (you may round it to 1 significant figure).'}},
 ()=>{const val=+rnd(10,60).toFixed(1),u=pk([.1,.2,.5,1]);const ans=u/val*100;return {q:'A length is measured as ('+val.toFixed(1)+' ± '+u+') cm. What is the percentage uncertainty?',unit:'%',ans,accept:v=>Math.abs(v-ans)<=.04*ans+.05,why:'Percentage uncertainty = uncertainty ÷ value × 100 = '+u+' ÷ '+val.toFixed(1)+' × 100 = '+sig3(ans)+' %.'}},
 ()=>{const val=+rnd(2,20).toFixed(2),pc=pk([1,2,3,4,5,8]);const ans=val*pc/100;return {q:'A value is '+val.toFixed(2)+' N and its percentage uncertainty is '+pc+' %. What is the absolute uncertainty?',unit:'± N',ans,accept:v=>Math.abs(v-ans)<=.05*ans+.003,why:'Absolute uncertainty = percentage ÷ 100 × value = '+pc+' ÷ 100 × '+val.toFixed(2)+' = '+sig3(ans)+' N.'}},
 ()=>{const a=+rnd(.5,3).toFixed(1),b=+rnd(.5,3).toFixed(1),c2=+rnd(.5,3).toFixed(1),d=+rnd(.5,3).toFixed(1);const L=Math.max(a,b,c2,d);return {mcq:true,q:'A final answer is worked out from two measured quantities. The percentage uncertainties are: quantity P, reading '+a+' % and random '+b+' %; quantity Q, reading '+c2+' % and random '+d+' %. Which percentage uncertainty is used as the uncertainty in the final answer?',opts:[...new Set([a,b,c2,d])].map(v=>({t:v+' %',ok:v===L,why:v===L?'The largest percentage uncertainty is the one used for the final answer.':'The final uncertainty is the LARGEST of the percentage uncertainties.'}))}}
];
function sUncert(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('div',{class:'tip'},'Scale reading uncertainty: analogue scale = half the smallest division; digital display = the smallest digit. Random uncertainty = (largest − smallest reading) ÷ number of readings. Percentage uncertainty = uncertainty ÷ value × 100. The uncertainty in a final answer is the largest percentage uncertainty.'));
 levelRunner(c,UNC_GENS,st.need,mark,(g,host,finish)=>{const it=g();if(it.mcq)choiceQ(host,it.q,it.opts,finish);else numCheck(host,it,finish)});
}

/* ---------- Generated analysis questions: use the gradient ---------- */
const CALC_GENS=[
 ()=>{const G=+rnd(.5,3).toFixed(2);const ans=2*G;return {q:'A graph of kinetic energy (J) against speed squared (m²/s²) for a trolley has a gradient of '+G+' J per m²/s². Ek = ½mv². What is the mass of the trolley?',unit:'kg',ans,accept:v=>Math.abs(v-ans)<=.02*ans,why:'The gradient is ½m, so m = 2 × gradient = 2 × '+G+' = '+sig3(ans)+' kg.'}},
 ()=>{const G=+rnd(1.15,1.3).toFixed(2);const ans=G*5.33;return {q:'A graph of the threshold voltage of LEDs (V) against 1/wavelength (μm⁻¹) has a gradient of '+G+' V μm. The gradient is hc/e. Use e = 1.60 × 10⁻¹⁹ C and c = 3.00 × 10⁸ m/s to find Planck\'s constant, in units of 10⁻³⁴ J s. (1 μm = 10⁻⁶ m.)',unit:'× 10⁻³⁴ J s',ans,accept:v=>Math.abs(v-ans)<=.03*ans,why:'h = gradient × e ÷ c = '+G+' × 10⁻⁶ × 1.60 × 10⁻¹⁹ ÷ 3.00 × 10⁸ = '+sig3(ans)+' × 10⁻³⁴ J s.'}},
 ()=>{const G=+rnd(1.8,3.4).toFixed(1),d=pk([.2,.25,.3]);const ans=G*d*1000;return {q:'A graph of fringe spacing (mm) against the distance to the screen (m) for a double slit has a gradient of '+G+' mm per m. The slit separation is d = '+d+' mm. The gradient is λ/d. Find the wavelength in nm.',unit:'nm',ans,accept:v=>Math.abs(v-ans)<=.03*ans,why:'λ = gradient × d = ('+G+' × 10⁻³) × ('+d+' × 10⁻³ m) = '+sig3(ans*1e-9)+' m = '+sig3(ans)+' nm.'}},
 ()=>{const G=+rnd(.88,.97).toFixed(2);const ans=G*100;return {q:'A graph of the kinetic energy gained by a trolley against the work done on it is a straight line through the origin with a gradient of '+G+'. What percentage of the work done became kinetic energy?',unit:'%',ans,accept:v=>Math.abs(v-ans)<=.02*ans,why:'The gradient is the fraction that became kinetic energy: '+G+' × 100 = '+sig3(ans)+' %.'}},
 ()=>{const G=+rnd(.05,.09).toFixed(3),lines=pk([100,150,200]);const dd=1000/lines;const ans=G*dd*1000;return {q:'A graph of sin θ against the order n for a diffraction grating with '+lines+' lines per mm has a gradient of '+G+'. The gradient is λ/d. Find the wavelength in nm.',unit:'nm',ans,accept:v=>Math.abs(v-ans)<=.03*ans,why:'d = 1 ÷ '+lines+' mm = '+sig3(dd)+' μm, so λ = gradient × d = '+G+' × '+sig3(dd)+' μm = '+sig3(ans)+' nm.'}}
];
function sCalc(c,st,mark){
 c.append(h('p',{class:'qtext'},st.q),h('div',{class:'tip'},'Compare the equation with y = mx + c to find what the gradient means, then use it. Do not work out a value for each point and average them.'));
 levelRunner(c,CALC_GENS,st.need,mark,(g,host,finish)=>numCheck(host,g(),finish));
}
