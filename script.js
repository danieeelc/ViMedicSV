(function(){
var d=document,R=d.documentElement,$=function(i){return d.getElementById(i)},$$=function(s){return [].slice.call(d.querySelectorAll(s))};
var L='es',K=0,ARW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
var B=['tostao','Alba','RUDA'],U=['tostao','alba','ruda'];
var S={es:[['Menú · Visítanos','Café de origen','Café de altura,','tostado aquí.','Granos de productores locales, preparados con calma.','Ver el menú','Espresso $2|Latte $3|Filtrado $3'],
['Especialidades · Citas','Clínica familiar','Tu salud,','sin filas.','Agenda con tu especialista en menos de un minuto.','Agendar cita','Hoy 3:30|Mañana 9:00|Jueves 11:15'],
['Servicios · Cotizar','Taller mecánico','Tu carro,','sin vueltas.','Precio acordado antes de empezar.','Cotizar','Frenos|Aceite|Motor']],
en:[['Menu · Visit us','Single origin','Mountain coffee,','roasted here.','Beans from local growers, brewed slowly.','See the menu','Espresso $2|Latte $3|Pour-over $3'],
['Specialties · Booking','Family clinic','Your health,','no lines.','Book your specialist in under a minute.','Book a visit','Today 3:30|Tomorrow 9:00|Thu 11:15'],
['Services · Quote','Auto workshop','Your car,','no runaround.','The price is agreed before we start.','Get a quote','Brakes|Oil|Engine']]};
function mock(i){var x=S[L][i];return '<div class="m m'+i+'"><header><strong>'+B[i]+'</strong><span>'+x[0]+'</span></header><div class="body"><small>'+x[1]+'</small><h4>'+x[2]+' <em>'+x[3]+'</em></h4><p>'+x[4]+'</p><a class="cta">'+x[5]+ARW+'</a></div><i class="art"></i><ul><li>'+x[6].split('|').join('</li><li>')+'</li></ul></div>'}
function code(h){var n=0;return h.replace(/<svg.*?<\/svg>/g,'<svg class="arrow"/>').replace(/h4>/g,'h1>').replace(/></g,'>\n<').split('\n').map(function(l){if(/^<\//.test(l))n=Math.max(n-1,0);var s=Array(n+1).join(' ')+l;if(/^<[^\/][^<]*[^\/]>$/.test(l))n++;return s}).join('\n').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/(&lt;\/?)([a-z][\w-]*)/g,'$1<b>$2</b>').replace(/class="([^"]*)"/g,'<i>class</i>=<u>"$1"</u>')}
var chips=$$('.preview-choice');
function draw(){$('pg').innerHTML=mock(K);$('wr').innerHTML='<pre>'+code(mock(K))+'</pre>';$('su').textContent=U[K]+'.demo';chips.forEach(function(c,i){c.setAttribute('aria-pressed',i==K)})}
chips.forEach(function(c,i){c.onclick=function(){K=i;draw()}});
function setX(){$('st').style.setProperty('--x',$('rg').value+'%')}$('rg').oninput=setX;setX();
function setL(l){L=l;R.lang=l;var en=l=='en';
$$('[data-en-html]').forEach(function(e){if(e._es==null)e._es=e.innerHTML;e.innerHTML=en?e.getAttribute('data-en-html'):e._es});
$$('[data-en]').forEach(function(e){var t=[].find.call(e.childNodes,function(n){return n.nodeType==3&&n.nodeValue.trim()});if(!t)return;if(t._es==null)t._es=t.nodeValue;t.nodeValue=en?e.getAttribute('data-en')+(/\s$/.test(t._es)?' ':''):t._es});
var m=en?'Hi Daniel, I want to start a project.':'Hola Daniel, quiero empezar un proyecto.';$$('[data-wa]').forEach(function(a){a.href='https://wa.me/50370502502?text='+encodeURIComponent(m)});
d.title=en?'Daniel Campos — Web design':'Daniel Campos — Diseño web';$('lg').textContent=en?'ES':'EN';draw();try{localStorage.setItem('dc-lang',l)}catch(e){}}
$('lg').onclick=function(){setL(L=='es'?'en':'es')};
$('tg').onclick=function(){var t=R.dataset.theme=='dark'?'light':'dark';R.dataset.theme=t;try{localStorage.setItem('dc-theme',t)}catch(e){}};
var mb=$('mb'),mn=$('mn');function menu(o){mn.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)}
mb.onclick=function(){menu(!mn.classList.contains('open'))};mn.onclick=function(e){if(e.target.closest('a'))menu(false)};
function onScroll(){$('topbar').classList.toggle('scrolled',scrollY>8);$('progress').style.transform='scaleX('+scrollY/Math.max(1,R.scrollHeight-innerHeight)+')'}addEventListener('scroll',onScroll,{passive:true});onScroll();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})});$$('[data-reveal]').forEach(function(e){io.observe(e)});
var ct=$('ct'),sl=$$('.slide'),seg=$$('.car-seg'),C=0;
function go(i){var s=sl[Math.max(0,Math.min(sl.length-1,i))];ct.scrollTo({left:s.offsetLeft-(ct.clientWidth-s.offsetWidth)/2,behavior:'smooth'})}
function upd(){var m=ct.scrollLeft+ct.clientWidth/2,dist=function(s){return Math.abs(s.offsetLeft+s.offsetWidth/2-m)},b=0;sl.forEach(function(s,i){if(dist(s)<dist(sl[b]))b=i});C=b;sl.forEach(function(s,i){s.classList.toggle('on',i==b)});seg.forEach(function(s,i){s.classList.toggle('on',i==b)});$('cp').disabled=!b;$('cn').disabled=b==sl.length-1}
ct.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
$('cp').onclick=function(){go(C-1)};$('cn').onclick=function(){go(C+1)};seg.forEach(function(s,i){s.onclick=function(){go(i)}});
ct.onkeydown=function(e){if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();go(C+(e.key=='ArrowRight'?1:-1))}};
var x0=null,s0,moved=false;ct.onpointerdown=function(e){moved=false;if(e.pointerType=='mouse'){x0=e.clientX;s0=ct.scrollLeft}};
addEventListener('pointermove',function(e){if(x0==null)return;var dx=e.clientX-x0;if(Math.abs(dx)>6){moved=true;ct.classList.add('dragging')}if(moved)ct.scrollLeft=s0-dx});
addEventListener('pointerup',function(){if(x0==null)return;x0=null;if(moved){ct.classList.remove('dragging');go(C)}});
sl.forEach(function(s,i){s.addEventListener('click',function(e){if(moved){e.preventDefault()}else if(i!=C){e.preventDefault();go(i)}})});
var sv;try{sv=localStorage.getItem('dc-lang')}catch(e){}setL(sv||((navigator.language||'es').slice(0,2)=='en'?'en':'es'));upd();$('year').textContent=new Date().getFullYear();
})();
