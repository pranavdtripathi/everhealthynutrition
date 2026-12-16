/* Leads go to the Convexa CRM (Convexa -> Leads in wp-admin). Convexa.submit adds
   UTMs, fbclid/gclid, fbp/fbc and fires the Meta Lead (deduped with CAPI) and the
   Google conversion, so this page fires no pixel events of its own. */
window.EHLP={program:window.EHLP_CFG.program,
 programs:{'Foundations (6 months)':'Functional Nutrition Foundations','Applied (6 months)':'Certificate in Applied Functional & Systems Nutrition','Systems Biology (1 year)':'Advanced Certificate in Systems Biology & Functional Nutrition'},
 send:function(fields,form,consent){
  fields.cvx_consent_text=consent;
  if(!(window.Convexa&&Convexa.submit)){
   var t='Hi, I would like a free guidance call. Name: '+fields.name+'. Program: '+fields.program+'.';
   window.open('https://wa.me/919346545146?text='+encodeURIComponent(t),'_blank','noopener');return Promise.resolve();
  }
  return Convexa.submit(fields,{form:form,consent:true}).then(function(r){
   if(r&&r.ok)return;var m=(r&&r.body&&r.body.msg)||'Sorry, that did not go through. Please try again, or WhatsApp us on +91 93465 45146.';throw m;
  });
 }};

// nav solid / hide on scroll
var nav=document.getElementById('nav'),ly=0;
addEventListener('scroll',function(){var y=scrollY;nav.classList.toggle('solid',y>innerHeight*.7);nav.classList.toggle('hide',y>ly&&y>400);ly=y},{passive:true});

// hero words
(function(){var h=document.getElementById('hh'),i=0;h.innerHTML=h.textContent.split('|').map(function(line,li){return '<span'+(li?' style="color:rgba(255,255,255,.62)"':'')+'>'+line.split(' ').map(function(w){return '<span class="wd" style="--i:'+(i++)+'">'+w+'</span>'}).join(' ')+'</span>'}).join(' ')})();
// stagger indexes
['.hero .hcards .lg','.whoband .wc','.callwrap .cs','.more span','.inc li','.faq details'].forEach(function(s){document.querySelectorAll(s).forEach(function(el,i){el.style.setProperty('--i',i)})});
// reveal on view
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18});
document.querySelectorAll('[data-io]').forEach(function(el){io.observe(el)});
// hero count-up
document.querySelectorAll('.hero .hcards .num').forEach(function(n){var m=n.textContent.match(/\d+/);if(!m)return;var end=+m[0],suf=n.textContent.replace(m[0],''),t0=null;n.textContent='0'+suf;setTimeout(function(){requestAnimationFrame(function st(t){t0=t0||t;var p=Math.min((t-t0)/1200,1);n.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(st)})},1800)});
// parallax + final zoom
var cb=document.getElementById('curbg'),fin=document.getElementById('fin'),fb=fin.querySelector('.bg');
function par(){var r=cb.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)cb.style.transform='translateY('+(r.top*-.15)+'px)';
 var f=fin.getBoundingClientRect();if(f.top<innerHeight){var p=Math.min(Math.max(1-f.top/innerHeight,0),1);fin.style.setProperty('--z',(1.3-.3*p).toFixed(3))}}
addEventListener('scroll',par,{passive:true});par();
// certificate tilt
var ce=document.getElementById('cert');
if(matchMedia('(hover:hover)').matches){ce.addEventListener('mousemove',function(e){var r=ce.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ce.style.transform='perspective(900px) rotateY('+(x*12)+'deg) rotateX('+(-y*12)+'deg)'});ce.addEventListener('mouseleave',function(){ce.style.transform=''})}
// image fallback
document.querySelectorAll('img').forEach(function(im){im.addEventListener('error',function(){im.style.display='none'})});


// stacking cards: earlier cards shrink + dim as the next one covers them
(function(){var stacks=[...document.querySelectorAll('.stk')];
 var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.35});
 document.querySelectorAll('.sc').forEach(function(c){io2.observe(c)});
 function upd(){stacks.forEach(function(st){var cs=[...st.children];cs.forEach(function(c,i){var nx=cs[i+1];if(!nx){c.style.transform='';c.firstElementChild.style.filter='';return}
  var a=c.getBoundingClientRect(),b=nx.getBoundingClientRect(),p=Math.min(Math.max((a.bottom-b.top)/a.height,0),1);
  var left=cs.length-1-i;c.style.transform='scale('+(1-p*.04*Math.min(left,3))+')';c.firstElementChild.style.filter='brightness('+(1-p*.12)+')'})})}
 addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()})();


// who-for cards open the form with background preselected
document.querySelectorAll('.wc').forEach(function(c){c.addEventListener('click',function(){var v=c.dataset.bg;if(v){var r=document.querySelector('#lf input[name=background][value="'+v+'"]');if(r)r.checked=true}document.querySelector('[data-open]').click()})});

// ===== ENROLMENT PASS toggle
(function(){var p=document.getElementById('pass');if(!p)return;var num=document.getElementById('pnum'),sub=document.getElementById('psub');
function inr(v){var s=String(v),l=s.slice(-3),r=s.slice(0,-3);return '₹'+(r?r.replace(/\B(?=(\d{2})+(?!\d))/g,',')+','+l:l)}
p.querySelectorAll('.ptog button').forEach(function(b){b.addEventListener('click',function(){var emi=b.dataset.m==='emi';p.classList.toggle('emi',emi);p.querySelectorAll('.ptog button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
num.textContent=emi?inr(+p.dataset.emi):inr(+p.dataset.full);sub.textContent=emi?'per month × '+p.dataset.n+' months':'one-time fee';num.classList.remove('flip');void num.offsetWidth;num.classList.add('flip')})})})();

// ===== POPUP MANAGER
(function(){
var ss={get:function(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
var ls={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var WA_NUMBER='919346545146';
function busy(){return document.querySelector('.pop.open,.xpop.open')}
function openX(id){if(busy())return false;var x=document.getElementById(id);x.classList.add('open');document.body.style.overflow='hidden';return true}
function closeX(x){x.classList.remove('open');if(!busy())document.body.style.overflow=''}
document.querySelectorAll('.xpop').forEach(function(x){x.addEventListener('click',function(e){if(e.target===x||e.target.closest('.xx'))closeX(x)})});
addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.xpop.open').forEach(closeX)});
document.querySelectorAll('.xpop [data-open]').forEach(function(b){b.addEventListener('click',function(){closeX(b.closest('.xpop'))},true)});
document.querySelectorAll('[data-xpop]').forEach(function(b){b.addEventListener('click',function(){openX('xp-'+b.dataset.xpop)})});
// hero image into exit popup art
var hb=document.querySelector('.hero .bg');if(hb)document.querySelector('.xart').style.setProperty('--heroimg','url("'+hb.currentSrc+'")');
var booked=function(){return ss.get('eh_booked')};
var t0=Date.now();
// 1) exit intent: desktop mouse leaves the top; phone fast scroll-up after reading 40%+
function exitFire(){if(booked()||ss.get('eh_exit')||Date.now()-t0<10000)return;if(openX('xp-exit'))ss.set('eh_exit',1)}
document.addEventListener('mouseout',function(e){if(!e.relatedTarget&&e.clientY<=0)exitFire()});
var maxY=0,lastY=0,lastT=0;addEventListener('scroll',function(){var y=scrollY,n=Date.now();maxY=Math.max(maxY,y);
 if(matchMedia('(hover:none)').matches&&maxY>document.documentElement.scrollHeight*.4&&lastY-y>120&&n-lastT<150)exitFire();lastY=y;lastT=n},{passive:true});
// 2) call-back slide-in at 55% scroll after 20s
var sl=document.getElementById('xp-slide');
addEventListener('scroll',function(){if(ss.get('eh_slide')||booked()||busy()||Date.now()-t0<20000)return;var p=scrollY/(document.documentElement.scrollHeight-innerHeight);if(p>.55){sl.classList.add('open');ss.set('eh_slide',1)}},{passive:true});
sl.querySelector('.xx').addEventListener('click',function(){sl.classList.remove('open')});
sl.querySelector('[data-open]').addEventListener('click',function(){sl.classList.remove('open')});
// 3) cookie notice
var ck=document.getElementById('cookie');if(!ls.get('eh_cookie'))setTimeout(function(){ck.classList.add('open')},1500);
ck.querySelectorAll('.cbtn').forEach(function(b){b.addEventListener('click',function(){ls.set('eh_cookie',b.dataset.c);ck.classList.remove('open')})});
// 4) WhatsApp button, shows after the hero
var wa=document.getElementById('wafab');addEventListener('scroll',function(){wa.classList.toggle('show',scrollY>innerHeight*.8);wa.classList.toggle('hide',sl.classList.contains('open')||ck.classList.contains('open'))},{passive:true});
wa.addEventListener('click',function(){if(WA_NUMBER){if(window.Convexa&&Convexa.contact)Convexa.contact('whatsapp');window.open('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent('Hi, I would like guidance on the '+document.title.split('|')[1].trim()+' program.'),'_blank','noopener')}else{document.querySelector('[data-open]').click()}});
// exit form -> Convexa CRM
document.querySelectorAll('.xform').forEach(function(fm){fm.addEventListener('submit',function(e){e.preventDefault();var er=fm.querySelector('.err'),ph=fm.phone.value.replace(/\D/g,'').slice(-10),em=fm.email.value.trim(),bt=fm.querySelector('button');
 if(fm.name.value.trim().length<2){er.textContent='Please enter your name.';return}if(!/^[6-9]\d{9}$/.test(ph)){er.textContent='Please enter a valid 10-digit mobile number.';return}
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em)){er.textContent='Please enter a valid email address.';return}
 er.textContent='';bt.disabled=true;
 var ok=function(){fm.hidden=true;fm.nextElementSibling.hidden=false;ss.set('eh_booked',1)};
 window.EHLP.send({name:fm.name.value.trim(),whatsapp:ph,email:em,program:window.EHLP.program,goal:'Asked for the curriculum, schedule and fee plan on WhatsApp ('+fm.dataset.src+' popup).'},'lp-'+window.EHLP_CFG.key+'-'+fm.dataset.src,fm.querySelector('.xcons').textContent)
  .then(ok,function(m){bt.disabled=false;er.textContent=m})})});
// mark booked after the main form succeeds
var okEl=document.getElementById('ok');if(okEl)new MutationObserver(function(){if(okEl.style.display==='block')ss.set('eh_booked',1)}).observe(okEl,{attributes:true});
})();

// timeline fill
new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.disconnect()}})},{threshold:.6}).observe(document.getElementById('tline'));

// UTM
var q=new URLSearchParams(location.search);['utm_source','utm_campaign','utm_content'].forEach(function(k){document.getElementById(k).value=q.get(k)||''});

// popup
var pop=document.getElementById('pop'),f=document.getElementById('lf');
function openPop(){pop.classList.add('open');document.body.style.overflow='hidden'}
function closePop(){pop.classList.remove('open');document.body.style.overflow=''}
document.querySelectorAll('[data-open]').forEach(function(b){b.addEventListener('click',openPop)});
document.getElementById('px').onclick=closePop;
pop.addEventListener('click',function(e){if(e.target===pop)closePop()});
addEventListener('keydown',function(e){if(e.key==='Escape')closePop()});
document.getElementById('next').onclick=function(){
  if(!f.background.value){document.getElementById('e1').textContent='Please choose your background.';return}
  document.getElementById('e1').textContent='';document.getElementById('step1').hidden=true;document.getElementById('step2').hidden=false;document.getElementById('s2').classList.add('on');document.getElementById('nm').focus();
};
f.addEventListener('submit',function(e){
  e.preventDefault();var er=document.getElementById('e2'),ph=f.phone.value.replace(/\D/g,'').slice(-10),em=f.email.value.trim(),bt=document.getElementById('sbm');
  if(f.name.value.trim().length<2){er.textContent='Please enter your name.';return}
  if(!/^[6-9]\d{9}$/.test(ph)){er.textContent='Please enter a valid 10-digit mobile number.';return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em)){er.textContent='Please enter a valid email address.';return}
  er.textContent='';bt.disabled=true;bt.textContent='Sending…';
  var it=(f.interest.value||'Not sure'),prog=window.EHLP.programs[it]||'Free Program Guidance Call';
  var goal='Interested in: '+it+'. Best time to call: '+(f.slot.value||'Any')+'.';
  window.EHLP.send({name:f.name.value.trim(),whatsapp:ph,email:em,program:prog,occupation:f.background.value,goal:goal},'lp-'+window.EHLP_CFG.key+'-call',document.getElementById('cons').textContent)
   .then(function(){document.getElementById('fwrap').style.display='none';document.getElementById('ok').style.display='block'},
         function(m){bt.disabled=false;bt.textContent='Book my free call';er.textContent=m});
});
