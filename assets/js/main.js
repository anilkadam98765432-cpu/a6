(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var W=1,Gt='big',SZ=[['XS',21.5,'4–5','2.5–3.5','34–35'],['S',23,'5.5–7','4–5.5','36–38'],['M',25,'7.5–9.5','6–8','38–41'],['L',27,'10–12','8.5–10.5','42–44'],['XL',31,'12.5+','11–13','45–47']];
function ts(){var l=+$('ts-l').value,i=0;while(i<SZ.length-1&&l>SZ[i][1])i++;var s=SZ[i];$('ts-lv').textContent=l+' cm';var b=$('ts-s');if(b.textContent!==s[0]){b.textContent=s[0];b.style.animation='none';b.offsetHeight;b.style.animation='';}$('ts-uw').textContent=s[2];$('ts-um').textContent=s[3];$('ts-eu').textContent=s[4];
 var sp=[8,11,14][W],sc=.8+(l-20)/30,lens=Gt==='big'?[0,6,10,15,20]:[6,0,8,14,19],h='',x0=110-sp*2.2*sc;for(var k=0;k<5;k++){var r=(k?[0,12,11,10,9][k]:16)*sc,x=62+k*(28+sp*.6)*sc,y=82-[22,26,22,14,4][k]*sc+lens[k]*.6;h+='<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="'+r.toFixed(1)+'" ry="'+(r*1.4).toFixed(1)+'" style="animation-delay:'+(k*.06)+'s"/>';}$('tf-t').innerHTML=h;
 $('tf-s').style.transform='scale('+(.86+(l-20)/40)+')';$('tf-s').style.transformOrigin='110px 300px';
 var near=Math.abs(l-s[1])<.6&&i<SZ.length-1;$('ts-n').textContent=(near?'You are close to the top of this size; if your toes feel squashed, size up. ':'')+(W===2?'Wide-spread toes: look for toe socks described as roomy, or choose the next size up.':W===0?'Narrow toes: a snug, thin knit will stop pockets from twisting.':'Regular toes: standard toe socks should fit straight away.')+(Gt==='second'?' A longer second toe needs a pocket that reaches it, so check the toe length.':'');}
if($('ts-l')){$('ts-l').addEventListener('input',ts);[['ts-w','w'],['ts-g','g']].forEach(function(q){all('#'+q[0]+' button').forEach(function(b){b.addEventListener('click',function(){if(q[1]==='w')W=+b.dataset.w;else Gt=b.dataset.g;all('#'+q[0]+' button').forEach(function(x){x.classList.toggle('on',x===b);});ts();});});});ts();}
var H={noshow:['No-show',300,'Sits below the shoe line so it stays hidden.',['Look for a silicone heel grip','Thin knit keeps shoes from feeling tight']],ankle:['Ankle',272,'Finishes just below the ankle bone.',['Light and cool for sport','Cushioned soles add comfort']],quarter:['Quarter',250,'Rises just above the ankle to stop heel rub.',['Protects the Achilles from the shoe collar','A favourite for running']],
crew:['Crew',190,'About a third of the way up the calf.',['The everyday all-rounder','Great for showing off a pattern']],mid:['Mid-calf',140,'Stays up under trousers so no skin shows when you sit.',['The classic with dress shoes','Choose fine cotton or merino']],knee:['Knee-high',60,'Reaches just below the knee for warmth and style.',['Warm in winter boots','Playful with skirts and shorts']]};
var SH={sneaker:'M44 286c0-14 22-26 70-26 46 0 70 12 74 30v26H40z',run:'M44 280c0-16 22-28 70-28 46 0 72 12 76 32v32H40z',loafer:'M44 294c0-10 22-18 70-18 46 0 70 8 74 22v18H40z',dress:'M44 292c0-12 22-20 70-20 46 0 70 10 74 24v20H40z',boot:'M60 200h70v60c20 6 54 16 58 32v24H40v-30c10-10 20-20 20-30z'};
var R={sneaker:{hide:'noshow',peek:'ankle',show:'crew'},run:{hide:'ankle',peek:'quarter',show:'crew'},loafer:{hide:'noshow',peek:'noshow',show:'crew'},dress:{hide:'mid',peek:'mid',show:'knee'},boot:{hide:'crew',peek:'crew',show:'knee'}},sh='sneaker',lk='hide';
function sk(){var k=R[sh][lk],h=H[k],top=h[1];$('sk-r').setAttribute('y',top);$('sh-sh').setAttribute('d',SH[sh]);$('sh-mk').style.transform='translateY('+top+'px)';$('sh-lb').textContent=h[0].toLowerCase();
 $('sh-t').textContent=h[0];$('sh-d').textContent=h[2]+(sh==='loafer'&&lk==='peek'?' Loafers look best with bare ankles, so we still suggest no-show.':'');$('sh-x').innerHTML=h[3].map(function(t){return '<li>'+t+'</li>';}).join('');}
if($('sh-s2')){[['sh-s2','s'],['sh-l','l']].forEach(function(q){all('#'+q[0]+' button').forEach(function(b){b.addEventListener('click',function(){if(q[1]==='s')sh=b.dataset.s;else lk=b.dataset.l;all('#'+q[0]+' button').forEach(function(x){x.classList.toggle('on',x===b);});sk();});});});sk();}
})();
