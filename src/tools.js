/* Interactive tools: virtual experiment, table builder, graph tool. Uses SCEN from content.js. */
const h=(t,a,...c)=>{const e=document.createElement(t);if(a)for(const k in a){const v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e[k]=v;else e.setAttribute(k,v===true?'':v)}c.flat(9).forEach(x=>{if(x!=null&&x!==false)e.append(x.nodeType?x:document.createTextNode(x))});return e};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gauss(r){let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
const sig3=v=>{if(v===0)return '0';return String(+Number(v).toPrecision(3))};
const meanOf=a=>a.reduce((s,x)=>s+x,0)/a.length;
const unitRe=(txt,unit)=>txt.includes(unit)&&/[\(\[\/]/.test(txt);
const headWord=(sc,k)=>({iv:sc.iv.head,dv:sc.dv.head}[k]||'').toLowerCase().split(' ')[0];

/* Key insight box from the SQA course reports. list = items of CR. */
function crBox(list,title,open){
 if(!list.length)return null;
 return h('details',{class:'cr',open:open===true?true:null},h('summary',null,'📋 '+(title||'What the SQA course reports say')),
  h('ul',{class:'pr'},list.map(x=>h('li',null,x.t,h('span',{class:'yr'},' ('+x.yr+')')))));
}
const ivTxt=(sc,x)=>sc.H&&sc.iv.dp!=null?Number(x).toFixed(sc.iv.dp):String(x);
const xPlot=(sc,x)=>sc.deriv&&sc.deriv.onX?+sc.deriv.f(x).toFixed(4):x;
/* A virtual experiment: hidden parameters come from the seed, so every run differs. */
function newLab(sc,seed){
 const r=mulberry(seed);const p=sc.sim.make(r);
 return {sc,seed,p,r,
  measure(x){const f=sc.sim.f(x,p);let v=f*(1+gauss(r)*sc.sim.noise)+gauss(r)*sc.sim.absn*0.35;const d=sc.dv.dp;v=Math.max(0,+v.toFixed(d));return v}};
}
/* Made-up readings for the practice table and graph pages: 6 values, 3 repeats each. */
function practiceRows(sc,seed){
 const lab=newLab(sc,seed);const v=sc.iv.vals;const n=6;const pick=[];
 for(let i=0;i<n;i++)pick.push(v[Math.round(i*(v.length-1)/(n-1))]);
 return {lab,rows:pick.map(x=>({x,reps:[lab.measure(x),lab.measure(x),lab.measure(x)]}))};
}

/* ---------- Virtual experiment panel ---------- */
function labPanel(lab,log,onChange){
 const sc=lab.sc,root=h('div',{class:'lab'});const dg=diagEl(sc);
 const sel=h('select',{'aria-label':'Set '+sc.iv.name},sc.iv.vals.map(v=>h('option',{value:v},ivTxt(sc,v)+' '+sc.iv.unit)));
 const disp=h('div',{class:'meter','aria-live':'polite'},'—');
 const dispL=h('div',{class:'mute'},'Reading will show here');
 const tbl=h('div',{class:'logbox'});const stat=h('div',{class:'stat'});
 function draw(){
  const ks=Object.keys(log).map(Number).sort((a,b)=>a-b);
  tbl.innerHTML='';
  if(!ks.length)tbl.append(h('p',{class:'mute'},'No readings yet.'));
  else{
   const t=h('table',{class:'dt'},h('thead',null,h('tr',null,h('th',null,sc.iv.head+' ('+sc.iv.unit+')'),h('th',null,sc.dv.head+' readings ('+sc.dv.unit+')'))),
    h('tbody',null,ks.map(k=>h('tr',null,h('td',null,ivTxt(sc,k)),h('td',null,log[k].map(v=>sc.H?v.toFixed(sc.dv.dp):v).join(',  '))))));
   tbl.append(t);
  }
  const good=ks.filter(k=>log[k].length>=3).length;const nr=ks.reduce((s,k)=>s+log[k].length,0);
  stat.textContent='Readings taken so far: '+nr+', at '+ks.length+' different value'+(ks.length===1?'':'s')+'.';
  stat.className='stat';
  onChange&&onChange(good,ks.length);
 }
 const take=h('button',{class:'btn',onclick:()=>{const x=+sel.value;const v=lab.measure(x);(log[x]=log[x]||[]).push(v);disp.textContent=v.toFixed(sc.dv.dp);dispL.textContent=sc.dv.head+' ('+sc.dv.unit+') when '+sc.iv.sym+' = '+x+' '+sc.iv.unit;draw()}},'Take a reading');
 const reset=h('button',{class:'btn ghost',onclick:()=>{if(confirm('Clear all your readings and start again?')){Object.keys(log).forEach(k=>delete log[k]);disp.textContent='—';draw()}}},'Clear all readings');
 root.append(
  dg,h('p',{class:'mute'},'Equipment: '+sc.apparatus.join(', ')+'.'),sc.H?h('p',{class:'mute'},'Instruments: the '+sc.iv.name+' is measured with '+sc.iv.res.txt+'; the '+sc.dv.name+' is measured with '+sc.dv.res.txt+'.'):null,
  h('div',{class:'row'},h('label',null,'Set the '+sc.iv.name+' to ',sel),take,reset),
  h('div',{class:'meterwrap'},disp,dispL),
  stat,tbl);
 draw();return root;
}

/* ---------- Table builder ---------- */
function tableBuilder(sc,rows,onResult,opts){
 opts=opts||{};const U=!!opts.unc;
 const root=h('div',{class:'tb'});
 const cols=[{k:'iv',kind:'iv'},{k:'r1',kind:'rep',i:0},{k:'r2',kind:'rep',i:1},{k:'r3',kind:'rep',i:2},{k:'mean',kind:'mean'}];
 if(U)cols.push({k:'unc',kind:'unc'});
 if(sc.deriv)cols.push({k:'der',kind:'der'});
 /* layout used in class: the independent variable, then ONE heading (with its unit) over the repeat columns and the average, with 1 2 3 average underneath */
 const hint={iv:'quantity (unit)',dv:'quantity (unit): one heading over the three repeats and the average',unc:'e.g. random uncertainty in mean … (…)',der:sc.deriv?sc.deriv.hint:''};
 const hdr=[{kind:'iv',name:'the independent variable column'},{kind:'dv',name:'the heading over the repeats and average'}];
 if(U)hdr.push({kind:'unc',name:'the random uncertainty column'});
 if(sc.deriv)hdr.push({kind:'der',name:'the '+sc.deriv.head+' column'});
 hdr.forEach(x=>x.in=h('input',{type:'text',class:'hd','aria-label':'Heading for '+x.name,placeholder:hint[x.kind]}));
 const hin=k=>hdr.find(x=>x.kind===k);
 const trueMean=rows.map(r=>meanOf(r.reps));
 const meanIn=rows.map(()=>h('input',{type:'text',inputmode:'decimal',class:'cell','aria-label':'Mean'}));
 const derIn=rows.map(()=>h('input',{type:'text',inputmode:'decimal',class:'cell','aria-label':'Derived value'}));
 const uncIn=rows.map(()=>h('input',{type:'text',inputmode:'decimal',class:'cell','aria-label':'Random uncertainty'}));
 const trueUnc=rows.map(r=>(Math.max(...r.reps)-Math.min(...r.reps))/r.reps.length);
 const table=h('table',{class:'dt edit'},
  h('thead',null,
   h('tr',null,h('th',{rowspan:2},hin('iv').in),h('th',{colspan:4,class:'span'},hin('dv').in),U?h('th',{rowspan:2},hin('unc').in):null,sc.deriv?h('th',{rowspan:2},hin('der').in):null),
   h('tr',null,['1','2','3','average'].map(x=>h('th',{class:'sub'},x)))),
  h('tbody',null,rows.map((r,i)=>h('tr',null,cols.map(c=>{
    if(c.kind==='iv')return h('td',null,ivTxt(sc,r.x));
    if(c.kind==='rep')return h('td',null,r.reps[c.i].toFixed(sc.dv.dp));
    if(c.kind==='mean')return h('td',null,meanIn[i]);
    if(c.kind==='unc')return h('td',null,uncIn[i]);
    return h('td',null,derIn[i]);})))));
 const calc=h('textarea',{rows:2,placeholder:'Show one worked example of how you calculated a mean (e.g. (3.1 + 3.0 + 3.2) ÷ 3 = 3.1)'});
 const calcU=U?h('textarea',{rows:2,placeholder:'Show one worked example of how you calculated a random uncertainty, with units (e.g. (3.2 − 3.0) ÷ 3 = 0.07 V)'}):null;
 const eu=sc.H?readUnc(sc.iv.res):0,ed=sc.H?readUnc(sc.dv.res):0;
 const rdI=U?h('input',{type:'text',inputmode:'decimal',class:'cell','aria-label':'Reading uncertainty of '+sc.iv.name}):null,rdD=U?h('input',{type:'text',inputmode:'decimal',class:'cell','aria-label':'Reading uncertainty of '+sc.dv.name}):null;
 const readBox=U?h('div',{class:'ctx'},h('b',null,'Scale reading uncertainties. '),'The '+sc.iv.name+' was measured with '+sc.iv.res.txt+'. The '+sc.dv.name+' was measured with '+sc.dv.res.txt+'. Reading uncertainty of the '+sc.iv.name+': ± ',rdI,' '+sc.iv.unit+'.  Reading uncertainty of the '+sc.dv.name+': ± ',rdD,' '+sc.dv.unit+'.'):null;
 const fb=h('div',{class:'fbbox'});
 const res={head:false,mean:false,der:true,calc:false,unc:!U,read:!U,calcU:!U};
 const chk=h('button',{class:'btn',onclick:()=>{
  const out=[];
  let hOk=true;
  hdr.forEach(x=>{let ok=false,why='';const t=x.in.value.trim(),l=t.toLowerCase(),k=x.kind;
   if(!t)why='is empty';
   else if(!unitRe(t,k==='der'?sc.deriv.unit:(k==='iv'?sc.iv.unit:sc.dv.unit)))why='needs a unit in brackets, like (…)';
   else if(k==='iv'&&!(l.includes(headWord(sc,'iv'))||l.includes(sc.iv.sym.toLowerCase())))why='does not say which quantity it is';
   else if((k==='dv'||k==='unc')&&!(l.includes(headWord(sc,'dv'))||l.includes(sc.dv.sym.toLowerCase())))why='does not say which quantity it is';
   else if(k==='unc'&&!/uncertaint|±|\+\/-/.test(l))why='should say that it is an uncertainty';
   else if(k==='der'&&!sc.deriv.hdRe.test(t))why=sc.deriv.hdWhy||'should show it is the converted quantity';
   else ok=true;
   if(!ok){hOk=false;out.push({ok:false,m:'The heading for '+x.name+' '+why+'.'})}
   x.in.className='hd '+(ok?'good':'bad')});
  if(hOk)out.push({ok:true,m:'Every heading has a quantity and a unit, and one heading covers the repeats and the average.'});
  res.head=hOk;
  let mOk=true,dOk=true,n=0;
  rows.forEach((r,i)=>{const v=parseFloat(meanIn[i].value.replace(',','.'));const tm=trueMean[i];const tol=Math.max(.012*tm,.5*Math.pow(10,-sc.dv.dp));
   const ok=!isNaN(v)&&Math.abs(v-tm)<=tol;meanIn[i].className='cell '+(ok?'good':'bad');if(!ok)mOk=false;
   if(sc.deriv){const tv=sc.deriv.f(r.x);const d=parseFloat(derIn[i].value.replace(',','.'));const okd=!isNaN(d)&&Math.abs(d-tv)<=Math.max((sc.deriv.rel==null?.015:sc.deriv.rel)*tv,sc.deriv.abs||.0006);derIn[i].className='cell '+(okd?'good':'bad');if(!okd)dOk=false}});
  out.push({ok:mOk,m:mOk?'All the means are correct.':'Some means are not right (check the red cells): add the three readings and divide by 3.'});
  res.mean=mOk;
  if(sc.deriv){out.push({ok:dOk,m:dOk?'All the '+sc.deriv.head+' ('+sc.deriv.unit+') values are correct.':'Some '+sc.deriv.head+' values are not right: '+sc.deriv.how+'.'});res.der=dOk}
  if(U){let uOk=true;rows.forEach((r,i)=>{const v=parseFloat(uncIn[i].value.replace(',','.'));const tu=trueUnc[i];const ok=!isNaN(v)&&(Math.abs(v-tu)<=Math.max(.1*tu,.5*Math.pow(10,-sc.dv.dp-1))||Math.abs(v-(+tu.toPrecision(1)))<1e-9);uncIn[i].className='cell '+(ok?'good':'bad');if(!ok)uOk=false});
   out.push({ok:uOk,m:uOk?'All the random uncertainties are correct.':'Some random uncertainties are not right: random uncertainty = (largest reading − smallest reading) ÷ number of readings.'});res.unc=uOk;
   const cu=calcU.value.trim().length>=8&&/[−\-–]/.test(calcU.value)&&/[\/÷]/.test(calcU.value);res.calcU=cu;out.push({ok:cu,m:cu?'You showed a sample calculation of a random uncertainty.':'Show one worked example of a random uncertainty: it is needed for the mark.'});
   const pa=parseFloat(rdI.value.replace(',','.')),pb=parseFloat(rdD.value.replace(',','.'));const ra=!isNaN(pa)&&Math.abs(pa-eu)<=.02*eu+1e-12,rb=!isNaN(pb)&&Math.abs(pb-ed)<=.02*ed+1e-12;rdI.className='cell '+(ra?'good':'bad');rdD.className='cell '+(rb?'good':'bad');res.read=ra&&rb;
   out.push({ok:ra&&rb,m:(ra&&rb)?'Both scale reading uncertainties are right.':'Check the scale reading uncertainties: for an analogue scale use half the smallest division, for a digital display use the smallest digit. '+(ra?'':'The '+sc.iv.name+' should be ± '+(+eu.toPrecision(3))+' '+sc.iv.unit+'. ')+(rb?'':'The '+sc.dv.name+' should be ± '+(+ed.toPrecision(3))+' '+sc.dv.unit+'.')})}
  const cOk=calc.value.trim().length>=8&&/[\/÷+]/.test(calc.value);res.calc=cOk;
  out.push({ok:cOk,m:cOk?'You showed how you calculated a mean.':'Show one worked example of how you calculated an average: it is needed for the mark.'});
  fb.innerHTML='';fb.append(h('ul',{class:'fl'},out.map(o=>h('li',{class:o.ok?'ok':'no'},(o.ok?'✓ ':'✗ ')+o.m))));
  onResult&&onResult(res,res.head&&res.mean&&res.der&&res.calc&&res.unc&&res.read&&res.calcU);
 }},'Check my table');
 root.append(...[crBox(CR.filter(x=>x.at==='head'||x.at==='mean'),'Examiner tips for tables'),h('p',{class:'mute'},'Set the table out like this: the independent variable in the first column, then ONE heading with its unit over the three repeats and the average (the numbers 1, 2, 3 and average go underneath). The raw readings are already in. Work out the mean of each row and type it in.'+(U?' Then work out the random uncertainty of each mean.':'')),
  h('div',{class:'tscroll'},table),calc,calcU,readBox,h('div',{class:'row'},chk),fb].filter(Boolean));
 return {el:root,means:()=>rows.map((r,i)=>({x:r.x,mean:meanOf(r.reps)})),res};
}

/* ---------- Graph tool ---------- */
function niceMaxes(dm){
 const base=[1,1.5,2,2.5,3,4,5,6,8,10];const out=[];
 const e=Math.pow(10,Math.floor(Math.log10(dm)));
 [e/10,e,e*10].forEach(d=>base.forEach(b=>out.push(+(b*d).toPrecision(3))));
 return [...new Set(out)].sort((a,b)=>a-b);
}
function scaleOptions(dm){
 const ns=niceMaxes(dm);const best=ns.find(v=>v>=dm*1.001);
 const small=[...ns].reverse().find(v=>v<dm*.97);
 const bi=ns.indexOf(best);const big=ns[Math.min(ns.length-1,bi+3)];const huge=ns[Math.min(ns.length-1,bi+6)];
 const o=[...new Set([small,best,big,huge])].filter(v=>v!=null).sort((a,b)=>a-b);return o;
}
function graphTool(o){
 const sc=o.sc,lab=o.lab,pts=o.pts;
 const xKey=sc.deriv&&sc.deriv.onX?'der':'iv',yKey='dv';
 const lbl=k=>k==='iv'?sc.iv.head+' '+sc.iv.sym+' ('+sc.iv.unit+')':k==='dv'?'Mean '+sc.dv.head.toLowerCase()+' '+sc.dv.sym+' ('+sc.dv.unit+')':k==='der'?sc.deriv.head+' ('+sc.deriv.unit+')':'Reading 1 of '+sc.dv.head.toLowerCase()+' ('+sc.dv.unit+')';
 const keys=['iv','dv'].concat(sc.deriv?['der']:[]);
 const xName=k=>k==='der'?'1/'+sc.iv.sym:k==='iv'?sc.iv.sym:sc.dv.sym;
 const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);const dxm=Math.max(...xs),dym=Math.max(...ys);
 const lsq=(function(){const n=pts.length,sx=pts.reduce((s,p)=>s+p.x,0),sy=pts.reduce((s,p)=>s+p.y,0),sxx=pts.reduce((s,p)=>s+p.x*p.x,0),sxy=pts.reduce((s,p)=>s+p.x*p.y,0);const m=(n*sxy-sx*sy)/(n*sxx-sx*sx);return {m,c:(sy-m*sx)/n}})();
 const st={xmax:null,ymax:null,xl:'',yl:'',plot:[],line:[],mode:'plot',res:{axes:false,labels:false,scale:false,plot:false,line:false,grad:false}};
 const root=h('div',{class:'gt'});
 const W=660,H=470,L=74,T=14,PW=560,PH=380,N=20;
 const cw=PW/N,ch=PH/N;
 let svg,stages=[],reached=0;
 function stage(title,body,at){const c=h('div',{class:'gstage'},h('h4',null,title),at?crBox(CR.filter(x=>x.at===at),'Examiner tip'):null,body);root.append(c);return c}
 const fbl=()=>h('div',{class:'fbbox'});
 const say=(el,list)=>{el.innerHTML='';el.append(h('ul',{class:'fl'},list.map(x=>h('li',{class:x.ok?'ok':'no'},(x.ok?'✓ ':'✗ ')+x.m))))};
 /* Stage 1 axes */
 const sx=h('select',null,h('option',{value:''},'choose…'),keys.map(k=>h('option',{value:k},lbl(k)))),
  sy=h('select',null,h('option',{value:''},'choose…'),keys.map(k=>h('option',{value:k},lbl(k))));
 const f1=fbl();
 const b1=h('button',{class:'btn',onclick:()=>{
  const a=sx.value,b=sy.value;if(!a||!b)return say(f1,[{ok:false,m:'Choose something for both axes.'}]);
  const ok=a===xKey&&b===yKey;const l=[];
  if(ok)l.push({ok:true,m:sc.deriv&&sc.deriv.onX?sc.deriv.axisMsg:'Correct. The independent variable is on the x-axis and the measured quantity on the y-axis.'});
  else if(a===b)l.push({ok:false,m:'You have the same thing on both axes.'});
  else if(a===yKey&&b===xKey)l.push({ok:false,m:'Swapped: the quantity you changed (independent variable) usually goes on the x-axis.'});
  else if(sc.deriv&&sc.deriv.onX&&a==='iv'&&b===yKey)l.push({ok:false,m:sc.deriv.wrongMsg});
  else l.push({ok:false,m:'Not quite. Think: which quantity did you change, and which did you measure? Use the averages, not one of the repeat readings.'});
  say(f1,l);st.res.axes=ok;if(ok)reveal(1)}},'Check axes');
 stage('1. Choose the axes',h('div',null,h('div',{class:'row'},h('label',null,'x-axis: ',sx),h('label',null,'y-axis: ',sy),b1),f1),'axes');
 /* Stage 2 labels */
 const lx=h('input',{type:'text',placeholder:'x-axis label with unit',class:'wide'}),ly=h('input',{type:'text',placeholder:'y-axis label with unit',class:'wide'}),f2=fbl();
 const b2=h('button',{class:'btn',onclick:()=>{
  const xu=sc.deriv&&sc.deriv.onX?sc.deriv.unit:sc.iv.unit,yu=sc.dv.unit;
  const xo=unitRe(lx.value,xu)&&(lx.value.toLowerCase().includes(headWord(sc,'iv'))||lx.value.toLowerCase().includes(sc.iv.sym.toLowerCase())||/1\s*\//.test(lx.value));
  const yo=unitRe(ly.value,yu)&&(ly.value.toLowerCase().includes(headWord(sc,'dv'))||ly.value.toLowerCase().includes(sc.dv.sym.toLowerCase()));
  say(f2,[{ok:xo,m:xo?'x-axis label has a quantity and a unit.':'The x-axis label needs the quantity and its unit in brackets, e.g. '+(sc.deriv&&sc.deriv.onX?sc.deriv.labelEg:sc.iv.head+' ('+sc.iv.unit+')')},{ok:yo,m:yo?'y-axis label has a quantity and a unit.':'The y-axis label needs the quantity and its unit in brackets.'}]);
  st.xl=lx.value;st.yl=ly.value;st.res.labels=xo&&yo;draw();if(st.res.labels)reveal(2)}},'Check labels');
 stage('2. Label the axes',h('div',null,h('div',{class:'row'},lx,ly),h('div',{class:'row'},b2),f2),'labels');
 /* Stage 3 scales */
 const xo=scaleOptions(dxm),yo=scaleOptions(dym);
 const mkSel=arr=>h('select',null,h('option',{value:''},'choose…'),arr.map(v=>h('option',{value:v},sig3(v))));
 const smx=mkSel(xo),smy=mkSel(yo),f3=fbl();
 const b3=h('button',{class:'btn',onclick:()=>{
  const a=+smx.value,b=+smy.value;if(!a||!b)return say(f3,[{ok:false,m:'Choose a maximum for both axes.'}]);
  const chkAx=(m,dm,nm)=>m<dm?{ok:false,m:'The '+nm+'-axis only goes up to '+sig3(m)+', but your largest value is '+sig3(dm)+': some points would be off the paper.'}:dm<.6*m?{ok:false,m:'The '+nm+'-axis goes up to '+sig3(m)+' but your biggest value is only '+sig3(dm)+'. Use more of the paper (your points should fill at least about 60% of each axis).'}:{ok:true,m:'The '+nm+'-axis scale ('+sig3(m)+') fits all the points and uses most of the paper.'};
  const r1=chkAx(a,dxm,'x'),r2=chkAx(b,dym,'y');say(f3,[r1,r2]);
  st.xmax=a;st.ymax=b;st.res.scale=r1.ok&&r2.ok;st.plot=[];st.line=[];draw();if(st.res.scale)reveal(3)}},'Check scales');
 stage('3. Choose the scales (each axis starts at 0 and has 20 equal divisions)',h('div',null,h('div',{class:'row'},h('label',null,'x-axis maximum ',smx),h('label',null,'y-axis maximum ',smy),b3),f3),'scale');
 /* Stage 4 plot + 5 line */
 const board=h('div',{class:'board'});
 const f4=fbl(),f5=fbl();
 const modePlot=h('button',{class:'btn on',onclick:()=>setMode('plot')},'Plot points'),modeLine=h('button',{class:'btn ghost',onclick:()=>setMode('line')},'Draw line with ruler'),
  clr=h('button',{class:'btn ghost',onclick:()=>{st.plot=[];st.line=[];draw()}},'Clear points and line');
 function setMode(m){st.mode=m;modePlot.className='btn '+(m==='plot'?'on':'ghost');modeLine.className='btn '+(m==='line'?'on':'ghost');if(m==='line')st.line=[];draw()}
 const b4=h('button',{class:'btn',onclick:()=>{
  if(!st.xmax)return;
  const tx=.65*cw,ty=.65*ch;let miss=[];const used=new Set();
  const tp=pts.map(p=>[L+p.x/st.xmax*PW,T+PH-p.y/st.ymax*PH]);
  tp.forEach((q,i)=>{const j=st.plot.findIndex((s,k)=>!used.has(k)&&Math.abs(s[0]-q[0])<=tx&&Math.abs(s[1]-q[1])<=ty);if(j<0)miss.push(i);else used.add(j)});
  const extra=st.plot.length-used.size;
  const ok=miss.length===0&&extra===0;
  const l=[];
  if(ok)l.push({ok:true,m:'All '+pts.length+' points are plotted accurately (within about half a small square).'});
  else{ if(st.plot.length<pts.length)l.push({ok:false,m:'You have plotted '+st.plot.length+' points and there are '+pts.length+'.'});
   if(miss.length)l.push({ok:false,m:miss.length+' point(s) are missing or not accurate enough. The values are '+pts.map(p=>'('+sig3(p.x)+', '+sig3(p.y)+')').join('  ')+'.'});
   if(extra>0)l.push({ok:false,m:extra+' point(s) are not at any data value: click a point again to remove it.'})}
  say(f4,l);st.res.plot=ok;if(ok)reveal(4)}},'Check my points');
 const b5=h('button',{class:'btn',onclick:()=>{
  if(st.line.length<2)return say(f5,[{ok:false,m:'Click two places on the paper to draw your line, then check it.'}]);
  const a=st.line[0],b=st.line[1];const dx=(b[0]-a[0])/PW*st.xmax,dy=-(b[1]-a[1])/PH*st.ymax;
  if(Math.abs(dx)<1e-9)return say(f5,[{ok:false,m:'Your line is vertical. Try again.'}]);
  const m=dy/dx;const x1=(a[0]-L)/PW*st.xmax,y1=(T+PH-a[1])/PH*st.ymax;const c=y1-m*x1;
  const m0=sc.H?lsq.m:pts.reduce((s,p)=>s+p.x*p.y,0)/pts.reduce((s,p)=>s+p.x*p.x,0);
  const l=[];const gOk=Math.abs(m-m0)/m0<=.08,cOk=sc.H?Math.abs(c-lsq.c)<=.06*st.ymax:Math.abs(c)<=.05*st.ymax;
  l.push({ok:gOk,m:gOk?'Your line balances the points well (as many on each side).':(m>m0?'Your line is too steep: most of the points lie below it.':'Your line is not steep enough: most of the points lie above it.')});
  if(sc.H){const far=Math.abs(lsq.c)>.04*st.ymax;l.push({ok:cOk,m:cOk?(far?'Your line follows the points and misses the origin, as the points do. That is fine: only draw a line through the origin if your points go there.':'Your line follows the points and goes through the origin, as the points do.'):(Math.abs(c)<.03*st.ymax&&far?'You have forced your line through the origin, but the points do not go that way. A line of best fit follows the points.':'Your line is '+(c>lsq.c?'too high':'too low')+' at the left: it should balance the points, with about as many above as below.')})}
  else l.push({ok:cOk,m:cOk?'Your line goes through the origin, as it should for a direct proportion.':'Your line misses the origin (it cuts the y-axis at '+sig3(c)+'). A direct proportion goes through (0, 0). (In a real experiment, only draw it through the origin if your points support it.)'});
  say(f5,l);st.res.line=gOk&&cOk;st.slope=m;st.res.lineSlope=m;if(st.res.line)reveal(5)}},'Check my line');
 const f4w=stage('4. Plot the points (click on the grid; click a point again to remove it)',h('div',null,h('div',{class:'row'},modePlot,modeLine,clr),board,h('div',{class:'row'},b4),f4),'plot');
 const f5w=stage('5. Draw the line of best fit',h('div',null,h('p',{class:'mute'},'Use "Draw line with ruler" and click two places on the paper. The points are scattered a little: draw a straight line with about as many points above it as below.'+(sc.H?' Follow the points: do not force the line through the origin unless they go there.':'')),h('div',{class:'row'},b5),f5),'line');
 /* Stage 6 gradient */
 const rise=h('input',{type:'text',inputmode:'decimal',placeholder:'rise (Δy)',class:'cell'}),run=h('input',{type:'text',inputmode:'decimal',placeholder:'run (Δx)',class:'cell'}),fin=h('input',{type:'text',inputmode:'decimal',placeholder:'answer',class:'cell'}),f6=fbl();
 const fp=sc.sim.final;
 const b6=h('button',{class:'btn',onclick:()=>{
  const ri=parseFloat(rise.value),ru=parseFloat(run.value),fv=parseFloat(fin.value);const l=[];
  if(isNaN(ri)||isNaN(ru)||!ru)return say(f6,[{ok:false,m:'Enter the rise and the run you read from your line (use two points far apart).'}]);
  const g=ri/ru;const sOk=Math.abs(g-st.slope)/st.slope<=.08;const big=ru>=.5*st.xmax;
  l.push({ok:sOk,m:sOk?'Your gradient is '+sig3(g)+' ('+sig3(ri)+' ÷ '+sig3(ru)+'), which matches your line.':'Your rise and run give a gradient of '+sig3(g)+', but your line has a gradient of about '+sig3(st.slope)+'. Read two points on the line itself, not data points.'});
  l.push({ok:big,m:big?'You used a large triangle, which keeps the gradient accurate.':'Use a bigger triangle: your run should be at least half the length of the x-axis.'});
  const mine=fp.calc(g);let fOk=false;
  if(!isNaN(fv)){fOk=Math.abs(fv-mine)/mine<=fp.tol;
   l.push({ok:fOk,m:fOk?'Your answer, '+sig3(fv)+' '+fp.unit+', is correct for your gradient.':'Your answer does not follow from your gradient. '+sc.sim.gradMeaning})}
  else l.push({ok:false,m:'Now do the calculation: '+fp.prompt+' '+sc.sim.gradMeaning});
  if(sOk&&big&&fOk){const t=sc.sim.truth(lab.p);const off=Math.abs(fv-t)/t*100;l.push({ok:true,m:'The value built into this virtual experiment was '+sig3(t)+' '+fp.unit+'. Your value is '+off.toFixed(0)+'% away. '+(sc.sim.after||(off<=8?'A very good result.':'Think about what might have caused the difference: this is what the evaluation is about.'))});st.res.grad=true;st.final=fv;st.res.finalPct=off}
  say(f6,l);if(st.res.grad)finish()}},'Check gradient and answer');
 const gst=stage('6. Use the gradient',h('div',null,h('p',{class:'mute'},fp.prompt+' '+sc.sim.gradMeaning),h('div',{class:'row'},rise,run,fin,h('span',{class:'mute'},'answer in '+fp.unit)),h('div',{class:'row'},b6),f6),'grad');
 stages=[...root.querySelectorAll('.gstage')];
 function reveal(n){reached=Math.max(reached,n);vis()}
 function vis(){stages.forEach((s,i)=>{let show=i<=reached;if(i===3||i===4)show=reached>=3;if(i===5)show=reached>=5;if(i===4)show=reached>=3;s.style.display=show?'':'none'})}
 /* stage numbering in DOM: 0 axes,1 labels,2 scale,3 plot,4 line,5 gradient. plot and line shown together after scale. */
 function finish(){o.onDone&&o.onDone(st.res,st)}
 /* SVG */
 function fmtT(v){return String(+v.toPrecision(3))}
 function draw(){
  board.innerHTML='';
  svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('class','paper');
  const add=(t,a,tx)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);if(tx!=null)e.textContent=tx;svg.append(e);return e};
  add('rect',{x:L,y:T,width:PW,height:PH,fill:'#fffdf5',stroke:'#c9b36b','stroke-width':1});
  for(let i=0;i<=N;i++){const major=i%4===0;add('line',{x1:L+i*cw,y1:T,x2:L+i*cw,y2:T+PH,stroke:major?'#b99a3a':'#e4d6a0','stroke-width':major?1.1:.6});add('line',{x1:L,y1:T+i*ch,x2:L+PW,y2:T+i*ch,stroke:major?'#b99a3a':'#e4d6a0','stroke-width':major?1.1:.6})}
  add('line',{x1:L,y1:T,x2:L,y2:T+PH,stroke:'#222','stroke-width':2});add('line',{x1:L,y1:T+PH,x2:L+PW,y2:T+PH,stroke:'#222','stroke-width':2});
  if(st.xmax&&st.ymax){
   for(let i=0;i<=5;i++){add('text',{x:L+i*PW/5,y:T+PH+16,'text-anchor':'middle','font-size':12,fill:'#222'},fmtT(st.xmax*i/5));add('text',{x:L-8,y:T+PH-i*PH/5+4,'text-anchor':'end','font-size':12,fill:'#222'},fmtT(st.ymax*i/5))}
  }
  add('text',{x:L+PW/2,y:H-8,'text-anchor':'middle','font-size':13,fill:'#222'},st.xl||'x-axis label');
  const yt=add('text',{x:16,y:T+PH/2,'text-anchor':'middle','font-size':13,fill:'#222',transform:'rotate(-90 16 '+(T+PH/2)+')'},st.yl||'y-axis label');
  if(st.xmax&&st.ymax){
   st.plot.forEach(p=>{add('line',{x1:p[0]-5,y1:p[1]-5,x2:p[0]+5,y2:p[1]+5,stroke:'#1a3fa5','stroke-width':2});add('line',{x1:p[0]-5,y1:p[1]+5,x2:p[0]+5,y2:p[1]-5,stroke:'#1a3fa5','stroke-width':2})});
   if(st.line.length===2){const a=st.line[0],b=st.line[1];const m=(b[1]-a[1])/(b[0]-a[0]);
    let x1=L,y1=a[1]+m*(L-a[0]),x2=L+PW,y2=a[1]+m*(L+PW-a[0]);
    const clip=(x,y)=>{if(y<T){x=x+(T-y)/m;y=T}if(y>T+PH){x=x+(T+PH-y)/m;y=T+PH}return [x,y]};
    [x1,y1]=clip(x1,y1);[x2,y2]=clip(x2,y2);add('line',{x1,y1,x2,y2,stroke:'#c0392b','stroke-width':1.6})}
   else if(st.line.length===1)add('circle',{cx:st.line[0][0],cy:st.line[0][1],r:4,fill:'#c0392b'});
  }else add('text',{x:L+PW/2,y:T+PH/2,'text-anchor':'middle','font-size':15,fill:'#8a7a40'},'Choose your scales first');
  svg.addEventListener('click',e=>{
   if(!st.xmax||!st.ymax)return;
   const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());
   const x=q.x,y=q.y;if(x<L||x>L+PW||y<T||y>T+PH)return;
   if(st.mode==='plot'){const j=st.plot.findIndex(p=>Math.abs(p[0]-x)<9&&Math.abs(p[1]-y)<9);if(j>=0)st.plot.splice(j,1);else if(st.plot.length<pts.length+3)st.plot.push([x,y])}
   else{if(st.line.length>=2)st.line=[];st.line.push([x,y])}
   draw()});
  board.append(svg);
 }
 draw();vis();
 return root;
}
