/* Logica di gioco: livelli, domande, schermate. */
/* ===== Utilità ===== */
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function h(tag,props,...kids){const el=document.createElement(tag);for(const[k,v]of Object.entries(props||{})){if(k==='class')el.className=v;else if(k==='style')el.style.cssText=v;else if(k.startsWith('on'))el.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)el.setAttribute(k,v===true?'':v)}for(const k of kids.flat()){if(k==null||k===false)continue;el.append(k.nodeType?k:document.createTextNode(String(k)))}return el}
const KEY='allenamento-stagioni-calendario-v1';
let store={stars:{},muted:false};
try{store=Object.assign(store,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};

/* ===== Suoni e voce ===== */
let AC;
function tone(fs){if(store.muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;fs.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;const s=t+i*0.1;g.gain.setValueAtTime(0.0001,s);g.gain.exponentialRampToValueAtTime(0.18,s+0.02);g.gain.exponentialRampToValueAtTime(0.0001,s+0.28);o.connect(g).connect(AC.destination);o.start(s);o.stop(s+0.3)})}catch(e){}}
const good=()=>tone([660,880]),bad=()=>tone([300,220]),win=()=>tone([523,659,784,1046]);
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/\bSs\. /g,'Santi ').replace(/\bS\. /g,'San ').replace(/…/g,'puntini'));u.lang='it-IT';u.rate=0.9;const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('it'));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
const canSpeak='speechSynthesis' in window;
function confetti(){const cols=['#e0a800','#2f855a','#2b6cb0','#c2410c','#5b3fc4','#d53f8c'];for(let i=0;i<50;i++){const c=h('i',{class:'conf',style:`left:${Math.random()*100}vw;background:${rnd(cols)};animation-delay:${Math.random()*0.6}s;animation-duration:${2+Math.random()*1.2}s`});document.body.append(c);setTimeout(()=>c.remove(),3800)}}

/* ===== Domande ===== */
function Q(prompt,answer,wrongs,extra={}){return Object.assign({type:'choice',prompt,answer,options:shuffle([answer,...wrongs])},extra)}
function seasonQs(){const out=[];for(const s of SEASONS){const others=SEASONS.filter(x=>x!==s);
 out.push(Q(`Quando inizia ${s.say}?`,s.start,pick(others.map(o=>o.start),2)));
 out.push(Q(`Quale stagione inizia il ${s.start}?`,s.name,pick(others.map(o=>o.name),2)));}
 return out}
function festaDateQ(f){
 if(f.name==='Pasqua')return Q('Quando arriva Pasqua?','a marzo o ad aprile',['a luglio o ad agosto','sempre il 25 dicembre'],{explain:'Pasqua cambia data ogni anno, ma arriva sempre a marzo o ad aprile.'});
 if(f.name==='Carnevale')return Q('In che mese si festeggia Carnevale?','febbraio',['giugno','ottobre']);
 if(Math.random()<0.5){const others=[...new Set(FESTE.filter(x=>x.day&&x.date!==f.date).map(x=>x.date))];return Q(`Quando è ${f.say}?`,f.date,pick(others,2))}
 const days=['1','5','6','8','15','21','25'].filter(d=>d!==f.day);
 return Q(`Completa: ${cap(f.say)} è il … ${f.month}`,f.day,pick(days,2),{explain:`${cap(f.say)} è il ${f.date}.`});
}
function festaSeasonQ(f){const s=S(f.season);return{type:'choice',prompt:`In quale stagione arriva ${f.say}?`,answer:s.name,options:SEASONS.map(x=>x.name),seasonStyle:true,explain:f.why}}
function monthQs(){const out=[];
 for(let k=0;k<3;k++){const n=1+Math.floor(Math.random()*12);const m=MONTHS[n-1][0];const near=MONTHS.map(x=>x[0]).filter(x=>x!==m);out.push(Q(`Qual è il mese numero ${n}?`,cap(m),pick(near,2).map(cap)))}
 for(let k=0;k<3;k++){const i=Math.floor(Math.random()*12);const nums=pick([...Array(12)].map((_,j)=>String(j+1)).filter(x=>x!==String(i+1)),2);out.push(Q(`Che numero ha il mese di ${MONTHS[i][0]}?`,String(i+1),nums))}
 for(const i of pick([...Array(12).keys()],4)){const[m,d]=MONTHS[i];out.push({type:'choice',prompt:`Quanti giorni ha ${m}?`,answer:String(d),options:['28','30','31'],explain:'Ricorda: trenta giorni ha novembre, con april, giugno e settembre. Di ventotto ce n\'è uno, tutti gli altri ne han trentuno.'})}
 const i=Math.floor(Math.random()*11);out.push(Q(`Quale mese viene dopo ${MONTHS[i][0]}?`,cap(MONTHS[i+1][0]),pick(MONTHS.map(x=>x[0]).filter((_,j)=>j!==i+1&&j!==i),2).map(cap)));
 out.push(Q("Qual è il mese più corto dell'anno?",'Febbraio',['Agosto','Novembre']));
 out.push(Q('Quanti mesi ci sono in un anno?','12',['7','10']));
 out.push(Q("Qual è il primo mese dell'anno?",'Gennaio',['Settembre','Dicembre']));
 out.push(Q("Qual è l'ultimo mese dell'anno?",'Dicembre',['Gennaio','Novembre']));
 return out}
function weekQs(){const out=[];
 for(let k=0;k<2;k++){const i=Math.floor(Math.random()*6);out.push(Q(`Che giorno viene dopo ${DAYS[i]}?`,DAYS[i+1],pick(DAYS.filter((_,j)=>j!==i+1&&j!==i),2)))}
 for(let k=0;k<2;k++){const i=1+Math.floor(Math.random()*6);out.push(Q(`Che giorno viene prima di ${DAYS[i]}?`,DAYS[i-1],pick(DAYS.filter((_,j)=>j!==i-1&&j!==i),2)))}
 out.push(Q('Quanti giorni ha una settimana?','7',['5','12']));
 out.push(Q('Qual è il primo giorno della settimana?','lunedì',['domenica','venerdì']));
 out.push(Q('Quale giorno è sempre scritto in rosso sul calendario?','domenica',['lunedì','mercoledì']));
 return out}
function sheetQs(){return[
 Q('Che giorno della settimana è il 4 gennaio?','lunedì',['venerdì','domenica'],{sheet:'gen'}),
 Q('Quale santo si ricorda il 2 gennaio?','S. Basilio',['S. Amelia','S. Raimondo'],{sheet:'gen'}),
 Q('Quale festa c\'è il 6 gennaio?','Epifania',['Natale','Capodanno'],{sheet:'gen'}),
 Q('Perché il 3 gennaio è scritto in rosso?','Perché è domenica',['Perché è Natale','Perché è lunedì'],{sheet:'gen'}),
 Q('Che giorno della settimana è il 4 maggio?','martedì',['lunedì','sabato'],{sheet:'mag'}),
 Q('Quale santo si ricorda il 6 maggio?','S. Domenico Savio',['S. Irene','S. Flavia'],{sheet:'mag'}),
 Q('Quali giorni sono scritti in rosso?','il 1 e il 2',['il 3 e il 4','il 6 e il 7'],{sheet:'mag'}),
 Q('Perché il 2 maggio è scritto in rosso?','Perché è domenica',['Perché è martedì','Perché è Natale'],{sheet:'mag'}),
 Q('Che festa c\'è il 1° maggio?','Festa del Lavoro',['Ferragosto','Capodanno'],{sheet:'mag'})
]}
const vfQ=([t,v])=>({type:'choice',prompt:`Vero o falso? ${t}`,answer:v?'Vero':'Falso',options:['Vero','Falso']});

/* ===== Livelli ===== */
const LEVELS=[
 {id:'stagioni',title:'Le stagioni',desc:'Quando inizia ogni stagione',icon:'🌸',c:'#2f855a',make:()=>[{type:'match',prompt:'Collega ogni stagione al giorno in cui inizia',hint:'Tocca una stagione, poi tocca la sua data.',left:SEASONS.map(s=>s.name),right:SEASONS.map(s=>s.start)},...pick(seasonQs(),4)]},
 {id:'feste',title:'Le date delle feste',desc:'Quando è ogni festa',icon:'🎉',c:'#c2410c',make:()=>shuffle(FESTE).map(festaDateQ)},
 {id:'festestagioni',title:'In quale stagione?',desc:'Ogni festa nella sua stagione',icon:'❄️',c:'#2b6cb0',make:()=>shuffle(FESTE).map(festaSeasonQ)},
 {id:'memory',title:'Memory delle feste',desc:'Trova le coppie festa e data',icon:'🃏',c:'#8a5a00',make:()=>[{type:'memory',prompt:'Trova le coppie: ogni festa con la sua data',pairs:pick(FESTE,6)}]},
 {id:'mesi',title:'I 12 mesi',desc:'Nomi, numeri e giorni dei mesi',icon:'📅',c:'#5b3fc4',make:()=>[{type:'order',prompt:'Metti in ordine i mesi',hint:'Tocca i mesi uno dopo l\'altro, da gennaio a dicembre.',items:MONTHS.map(m=>cap(m[0]))},...pick(monthQs(),6)]},
 {id:'settimana',title:'La settimana',desc:'I 7 giorni in ordine',icon:'🗓️',c:'#0f766e',make:()=>[{type:'order',prompt:'Metti in ordine i giorni della settimana',hint:'Comincia da lunedì.',items:DAYS},...pick(weekQs(),4)]},
 {id:'leggi',title:'Leggi il calendario',desc:'Guarda il foglio e rispondi',icon:'🔎',c:'#b7791f',make:()=>pick(sheetQs(),7)},
 {id:'vf',title:'Vero o falso?',desc:'Attenzione ai tranelli!',icon:'✅',c:'#be185d',make:()=>pick(VF,8).map(vfQ)},
 {id:'finale',title:'Prova finale',desc:'Un po\' di tutto, come nella verifica',icon:'🏆',c:'#1f2933',make:()=>pick([...seasonQs(),...FESTE.map(festaDateQ),...FESTE.map(festaSeasonQ),...monthQs(),...weekQs(),...sheetQs(),...VF.map(vfQ)],12)}
];

/* ===== Schermate ===== */
const app=document.getElementById('app');
let run=null;
const starsEl=(n,max=3)=>h('span',{class:'stars','aria-label':`${n} stelle su ${max}`},...[...Array(max)].map((_,i)=>h('span',{class:i<n?'':'off'},'★')));
function muteBtn(){return h('button',{class:'iconbtn','aria-label':store.muted?'Attiva i suoni':'Togli i suoni',onclick:()=>{store.muted=!store.muted;save();run?renderStep():map()}},store.muted?'🔇':'🔊')}

function map(){run=null;try{speechSynthesis.cancel()}catch(e){}
 const tot=LEVELS.reduce((a,l)=>a+(store.stars[l.id]||0),0);
 let resetArmed=false;
 const reset=h('button',{onclick:()=>{if(!resetArmed){resetArmed=true;reset.textContent='Sicuro? Tocca di nuovo per cancellare le stelle';return}store.stars={};save();map()}},'Ricomincia da zero');
 app.replaceChildren(
  h('div',{class:'top'},h('span',{style:'flex:1'}),muteBtn()),
  h('div',{class:'hero'},h('h1',{},'Allenati per la verifica!'),h('p',{},'Stagioni, feste e calendario'),h('div',{class:'total'},'⭐ ',`${tot} stelle su ${LEVELS.length*3}`)),
  h('div',{class:'levels'},...LEVELS.map((l,i)=>h('button',{class:'lvl',style:`--c:${l.c}`,onclick:()=>start(i)},
   h('div',{class:'row'},h('span',{class:'num'},i+1),starsEl(store.stars[l.id]||0),h('span',{class:'ic','aria-hidden':'true'},l.icon)),
   h('h3',{},l.title),h('p',{},l.desc)))),
  h('div',{class:'foot'},reset)
 );
 window.scrollTo(0,0);
}

function start(i){const L=LEVELS[i];run={i,L,steps:L.make(),k:0,errors:0};renderStep()}

function frame(content){
 const done=run.k,total=run.steps.length;
 app.replaceChildren(
  h('div',{class:'top'},h('button',{class:'iconbtn','aria-label':'Torna alla mappa',onclick:map},'⌂'),h('div',{class:'bar','aria-hidden':'true'},h('i',{style:`width:${Math.round(done/total*100)}%`})),h('span',{style:'font-weight:800'},`${Math.min(done+1,total)}/${total}`),muteBtn()),
  content);
 window.scrollTo(0,0);
}
function promptEl(text,hint){return[h('div',{class:'prompt'},h('h2',{},text),canSpeak?h('button',{class:'say','aria-label':'Leggi la domanda ad alta voce',onclick:()=>speak(text+(hint?'. '+hint:''))},'🔈'):null),hint?h('p',{class:'hint'},hint):null]}
function qbox(...kids){return h('section',{class:'q',style:`--c:${run.L.c}`},h('span',{class:'tag'},run.L.icon+' '+run.L.title),...kids)}
function next(){run.k++;renderStep()}
const PRAISE=['Esatto!','Giusto!','Fantastico!','Super!','Perfetto!','Che forza!'];

function renderStep(){
 if(run.k>=run.steps.length)return finish();
 const s=run.steps[run.k];
 ({choice:renderChoice,match:renderMatch,order:renderOrder,memory:renderMemory})[s.type](s);
}

function sheetEl(id){const sh=SHEETS[id];return h('div',{class:'sheet'},h('div',{class:'hd',style:`background:${sh.color}`},sh.title,h('span',{},sh.year)),...sh.rows.map(([n,w,t,red])=>h('div',{class:'r'+(red?' red':'')},h('b',{},n),h('span',{class:'w'},w),h('span',{},t))))}

function renderChoice(s){
 let answered=false;
 const fb=h('div');
 const btns=s.options.map(o=>{
  const sc=s.seasonStyle?SEASONS.find(x=>x.name===o):null;
  const b=h('button',{class:'opt'+(sc?' season':''),style:sc?`--sc:${sc.c};--sb:${sc.bg}`:''},sc?`${sc.icon} ${o}`:o);
  b.addEventListener('click',()=>{
   if(answered)return;answered=true;btns.forEach(x=>x.disabled=true);
   if(o===s.answer){b.classList.add('right');good();fb.replaceWith(h('div',{class:'feedback ok',role:'status'},'🎉 '+rnd(PRAISE)));setTimeout(next,950)}
   else{b.classList.add('wrong','shake');bad();btns[s.options.indexOf(s.answer)].classList.add('right');
    if(!s.retry)run.errors++;
    run.steps.push(Object.assign({},s,{retry:true,options:(s.seasonStyle||s.options[0]==='Vero'||s.options[0]==='28')?s.options:shuffle(s.options)}));
    const nb=h('button',{class:'btn',onclick:next},'Avanti ➜');
    fb.replaceWith(h('div',{class:'feedback ko',role:'status'},h('div',{},`Quasi! La risposta giusta è: ${s.answer}`,s.explain?h('small',{},s.explain):h('small',{},'Questa domanda tornerà alla fine: così la ripassi!')),nb));nb.focus()}
  });return b});
 frame(qbox(...promptEl(s.prompt),s.sheet?sheetEl(s.sheet):null,h('div',{class:'opts'+(s.options.length===2||s.seasonStyle?' two':'')},...btns),fb));
}

function renderMatch(s){
 const right=shuffle(s.right.map((t,i)=>({t,i}))),left=s.left.map((t,i)=>({t,i}));
 let sel=null,left2=s.left.length;const fb=h('div');
 const mk=(it,side)=>{const b=h('button',{class:'chip'},it.t);b.onclick=()=>{
  if(b.disabled)return;
  if(!sel||sel.side===side){if(sel)sel.b.classList.remove('sel');sel={side,it,b};b.classList.add('sel');return}
  if(sel.it.i===it.i){[sel.b,b].forEach(x=>{x.classList.remove('sel');x.classList.add('done');x.disabled=true});good();sel=null;
   if(--left2===0){fb.replaceWith(h('div',{class:'feedback ok',role:'status'},'🎉 '+rnd(PRAISE)));setTimeout(next,1000)}}
  else{run.errors++;bad();[sel.b,b].forEach(x=>{x.classList.remove('sel');x.classList.add('shake');setTimeout(()=>x.classList.remove('shake'),400)});sel=null}
 };return b};
 frame(qbox(...promptEl(s.prompt,s.hint),h('div',{class:'match'},h('div',{class:'col'},...left.map(it=>mk(it,'L'))),h('div',{class:'col'},...right.map(it=>mk(it,'R')))),fb));
}

function renderOrder(s){
 let k=0,errs=0;const slots=h('div',{class:'slots'},h('span',{class:'empty'},'Qui vanno in ordine…'));const fb=h('div');
 const chips=shuffle(s.items).map(t=>{const b=h('button',{class:'chip'},t);b.onclick=()=>{
  if(t===s.items[k]){if(k===0)slots.replaceChildren();slots.append(h('span',{class:'slot'},`${k+1}. ${t}`));b.remove();good();k++;
   if(k===s.items.length){run.errors+=Math.min(errs,3);fb.replaceWith(h('div',{class:'feedback ok',role:'status'},'🎉 '+rnd(PRAISE)));setTimeout(next,1100)}}
  else{errs++;bad();b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400)}
 };return b});
 frame(qbox(...promptEl(s.prompt,s.hint),slots,h('div',{class:'pool'},...chips),fb));
}

function renderMemory(s){
 const cards=shuffle(s.pairs.flatMap((f,i)=>[{p:i,t:f.name,date:false,sc:S(f.season).c},{p:i,t:f.date,date:true,sc:S(f.season).c}]));
 let open=[],lock=false,found=0,miss=0;const fb=h('div');
 const els=cards.map((c,idx)=>{const b=h('button',{class:'card','aria-label':'Carta coperta'},'?');b.onclick=()=>{
  if(lock||b.classList.contains('up'))return;
  b.classList.add('up');if(c.date)b.classList.add('date');b.style.setProperty('--sc',c.sc);b.textContent=c.t;b.setAttribute('aria-label',c.t);open.push({c,b});
  if(open.length===2){const[a,z]=open;open=[];
   if(a.c.p===z.c.p){good();[a.b,z.b].forEach(x=>{x.classList.add('got');x.disabled=true});
    if(++found===s.pairs.length){run.errors+=Math.floor(Math.max(0,miss-6)/2);fb.replaceWith(h('div',{class:'feedback ok',role:'status'},`🎉 Tutte le coppie! Errori: ${miss}`));setTimeout(next,1400)}}
   else{miss++;lock=true;setTimeout(()=>{[a.b,z.b].forEach(x=>{x.classList.remove('up','date');x.textContent='?';x.setAttribute('aria-label','Carta coperta')});lock=false},1000)}}
 };return b});
 frame(qbox(...promptEl(s.prompt,'Gira due carte alla volta.'),h('div',{class:'mem'},...els),fb));
}

function finish(){
 const e=run.errors,st=e===0?3:e<=2?2:1;const L=run.L;
 if(st>(store.stars[L.id]||0)){store.stars[L.id]=st;save()}
 win();if(st>=2)confetti();
 const msg=st===3?'Perfetto, nessun errore!':st===2?'Molto bene! Ancora un piccolo ripasso e sarà perfetto.':'Hai finito! Riprova: ogni volta andrà meglio.';
 const nx=run.i+1<LEVELS.length?h('button',{class:'btn',onclick:()=>start(run.i+1)},`Avanti: ${LEVELS[run.i+1].title} ➜`):null;
 frame(h('section',{class:'q end',style:`--c:${L.c}`},h('div',{class:'big','aria-label':`${st} stelle su 3`},'★'.repeat(st)+'☆'.repeat(3-st)),h('h2',{},L.title+': finito!'),h('p',{},msg),
  h('div',{class:'acts'},nx,h('button',{class:'btn light',onclick:()=>start(run.i)},'Gioca ancora'),h('button',{class:'btn light',onclick:map},'Torna alla mappa'))));
 app.querySelector('.bar>i').style.width='100%';
}

if(canSpeak){try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch(e){}}
map();
