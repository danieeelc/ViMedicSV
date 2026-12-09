document.documentElement.classList.add('js');

document.documentElement.classList.add('js')

(()=>{
const $=id=>document.getElementById(id),WA='https://wa.me/50371652494';
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SP={"gen": "Medicina general", "ped": "Pediatría", "gin": "Ginecología y obstetricia", "den": "Odontología", "cir": "Cirugía y quirófano", "tra": "Traumatología y ortopedia", "enf": "Enfermería y hospitalización", "lab": "Laboratorio clínico", "ter": "Terapia respiratoria y anestesia"};
const lines=[...document.querySelectorAll('#out .ln')],T={};
lines.forEach(l=>T[l.dataset.k]=l.dataset.t);
let cart={};
try{const s=JSON.parse(localStorage.getItem('cotizacion')||'{}');for(const k in s)if(T[k]&&s[k]>0)cart[k]=Math.min(999,s[k]|0)}catch(e){}
const st=(k,n)=>`<span class="step"><button type="button" class="m" aria-label="Quitar uno: ${esc(T[k])}">−</button><output>${n}</output><button type="button" class="p" aria-label="Agregar uno: ${esc(T[k])}">+</button></span>`;
function save(){try{localStorage.setItem('cotizacion',JSON.stringify(cart))}catch(e){}}
function render(){
 lines.forEach(l=>{const n=cart[l.dataset.k]||0;l.classList.toggle('on',n>0);l.querySelector('output').textContent=n});
 document.querySelectorAll('.dt').forEach(x=>{let s=0;x.querySelectorAll('.ln').forEach(l=>s+=cart[l.dataset.k]||0);const e=x.querySelector('.sel');e.hidden=!s;e.textContent=s+' en lista'});
 const ks=lines.map(l=>l.dataset.k).filter(k=>cart[k]),u=ks.reduce((s,k)=>s+cart[k],0);
 $('cb').hidden=!u;$('cc').textContent=u;
 $('dl').innerHTML=ks.map(k=>`<li data-k="${k}"><span>${esc(T[k])}</span>${st(k,cart[k])}</li>`).join('');
 $('emp').hidden=u>0;$('send').hidden=$('clr').hidden=!u;
}
function set(k,n){n=Math.max(0,Math.min(999,n));n?cart[k]=n:delete cart[k];save();render()}
document.addEventListener('click',e=>{const b=e.target.closest('.step button');if(!b)return;const k=b.closest('[data-k]').dataset.k;set(k,(cart[k]||0)+(b.classList.contains('p')?1:-1))});

/* ---- Mi cotización (lista) y ventana aparte de datos ---- */
const d=$('cd'),qd=$('qd');
$('cb').addEventListener('click',()=>d.showModal());
$('cx').addEventListener('click',()=>d.close());
d.addEventListener('click',e=>{if(e.target===d)d.close()});
$('clr').addEventListener('click',()=>{cart={};save();render()});
$('send').addEventListener('click',()=>{
 const ks=lines.map(l=>l.dataset.k).filter(k=>cart[k]);if(!ks.length)return;
 const u=ks.reduce((s,k)=>s+cart[k],0);
 $('qn').textContent=u+(u==1?' unidad':' unidades')+' en '+ks.length+(ks.length==1?' producto':' productos');
 d.close();qd.showModal();
});
$('qx').addEventListener('click',()=>qd.close());
qd.addEventListener('click',e=>{if(e.target===qd)qd.close()});
$('qb').addEventListener('click',()=>{qd.close();d.showModal()});
$('quoteForm').addEventListener('submit',e=>{
 e.preventDefault();
 if(!e.currentTarget.reportValidity())return;
 const fd=new FormData(e.currentTarget),ks=lines.map(l=>l.dataset.k).filter(k=>cart[k]);
 if(!ks.length)return;
 const msg=[
  'Hola, quiero solicitar una cotización con ViMedic.',
  '',
  '*Datos del cliente*',
  `Nombre: ${fd.get('nombre').trim()}`,
  `Clínica: ${fd.get('clinica').trim()}`,
  `Teléfono / WhatsApp: ${fd.get('telefono').trim()}`,
  '',
  '*Productos solicitados*',
  ...ks.map(k=>`• ${cart[k]} × ${T[k]}`)
 ].join('\n');
 window.open(WA+'?text='+encodeURIComponent(msg),'_blank','noopener');
 qd.close();
});

/* ---- Búsqueda con sinónimos, especialidad y categoría ---- */
const items=[...document.querySelectorAll('#out .it')];
items.forEach(it=>{it._s=it.dataset.s;it._y=it.dataset.y;it._sp=' '+it.dataset.sp+' ';it._c=+it.closest('.grp').dataset.i;it._h=it.querySelector('.hit');it._w=(it._s+' '+it._y).split(/[\s,;.]+/).filter(w=>w.length>3)});
const STOP=new Set(['de','del','la','el','los','las','para','con','sin','y','en','un','una','por','al']);
const forms=t=>{const a=[t];if(t.length>3){if(t.endsWith('es'))a.push(t.slice(0,-2));if(t.endsWith('s'))a.push(t.slice(0,-1))}return a};
function lev(a,b,max){if(Math.abs(a.length-b.length)>max)return max+1;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];let m=i;for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));if(c[j]<m)m=c[j]}if(m>max)return max+1;p=c}return p[b.length]}
function hit(it,t,fz){
 const f=forms(t);
 if(f.some(v=>it._s.includes(v)))return 1;
 if(f.some(v=>it._y.includes(v)))return 2;
 if(fz&&t.length>=4){const mx=t.length>=8?2:1;for(const w of it._w)for(const v of f)if(v.length>=4&&lev(v,w.slice(0,v.length+1),mx)<=mx)return 3}
 return 0}
let cat=-1,q='',sp='';
function run(toks,fz){
 const per={};let total=0;
 items.forEach(it=>{
  let ok=!sp||it._sp.includes(' '+sp+' '),via=[];
  if(ok)for(const t of toks){const r=hit(it,t,fz);if(!r){ok=false;break}if(r==2)via.push(t)}
  it._ok=ok;it._via=ok?via:[];
  if(ok){per[it._c]=(per[it._c]||0)+1;total++}
 });
 return{per,total}}
function apply(){
 const toks=q.split(/\s+/).filter(t=>t&&!STOP.has(t));
 let r=run(toks,false),fuzzy=false;
 if(!r.total&&toks.length){r=run(toks,true);fuzzy=r.total>0}
 let shown=0;
 document.querySelectorAll('#out .grp').forEach(g=>{
  let n=0;
  g.querySelectorAll('.it').forEach(it=>{
   const vis=it._ok&&(cat<0||it._c==cat);it.hidden=!vis;if(vis)n++;
   if(it._h){if(vis&&it._via.length){it._h.textContent='Coincide con «'+it._via.join(' ')+'»';it._h.hidden=false}else it._h.hidden=true}
  });
  g.hidden=!n;g.querySelector('h3 span').textContent=n+(n==1?' producto':' productos');shown+=n});
 document.querySelectorAll('#fl button').forEach(b=>{
  const k=+b.dataset.k,n=k<0?r.total:(r.per[k]||0);
  b.querySelector('small').textContent=n;b.classList.toggle('zero',n==0)});
 let txt=shown+(shown==1?' producto':' productos');
 if(sp)txt+=` recomendados para <b>${esc(SP[sp])}</b> <button type="button" class="lnk" data-clear="1">Ver todos</button>`;
 if(fuzzy)txt+=' · sin coincidencias exactas, mostramos resultados parecidos';
 $('cnt').innerHTML=txt;$('none').hidden=shown>0;
 $('sp').classList.toggle('on',!!sp)}
$('fl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=+b.dataset.k;document.querySelectorAll('#fl button').forEach(x=>x.setAttribute('aria-pressed',x===b));apply()});
$('q').addEventListener('input',e=>{q=norm(e.target.value.trim());apply()});
$('sp').addEventListener('change',e=>{sp=e.target.value;apply()});
$('cnt').addEventListener('click',e=>{if(e.target.closest('[data-clear]')){sp='';$('sp').value='';apply()}});
$('tm').addEventListener('click',()=>{const r=document.documentElement;const dark=r.dataset.theme?r.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=dark?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}});
try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
apply();render();
})();

window.addEventListener('load',()=>{
 const t=document.getElementById('bt'),b=document.getElementById('bp');if(!t)return;
 const g=t.firstElementChild,w=t.parentElement.clientWidth,half=[g];
 const dup=e=>{const c=e.cloneNode(true);c.setAttribute('aria-hidden','true');t.appendChild(c);return c};
 while(half.reduce((s,e)=>s+e.offsetWidth,0)<w)half.push(dup(g));
 half.slice().forEach(dup);           // segunda mitad idéntica para el bucle sin saltos
 t.classList.add('go');b.hidden=false;
 b.addEventListener('click',()=>{const p=t.classList.toggle('paused');b.textContent=p?'Reanudar':'Pausar'});
});
