/* pms.co.il — עמוד הבית: הדרך שנוסעת עם הגלילה, וסולם הנקודות */
(function(){
  var main=document.querySelector('.r'),svg=main&&main.querySelector('.r-road');if(!svg)return;
  var bed=svg.querySelector('.bed'),lit=svg.querySelector('.lit'),lamp=svg.querySelector('.lamp'),halo=svg.querySelector('.halo');
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var steps=[].slice.call(main.querySelectorAll('.r-step')),marks=[],samples=[],total=0,cur=0,running=false;
  function build(){
    var box=main.getBoundingClientRect(),W=box.width,phone=W<=1024,wide=W>1024;
    var R=wide?W-Math.max(46,(W-1200)/4):W-(W<=600?17:28),L=wide?W-R:R;
    var at=function(el){var r=el.getBoundingClientRect();return{x:r.left+r.width/2-box.left,y:r.top+r.height/2-box.top,t:r.top-box.top,b:r.bottom-box.top,l:r.left-box.left}};
    var x=R,y,d,first=true,f=function(){return [].map.call(arguments,function(n){return n.toFixed(1)}).join(' ')},pad=phone?50:120;
    d='M '+f(wide?W*.5:R,0);y=0;if(wide){d+=' C '+f(W*.5,100,R,30,R,190);y=190}
    var to=function(nx,top){var a=top-pad;if(nx!==x){d+=' L '+f(x,Math.max(y,a));var m=top;d+=' C '+f(x,m,nx,m,nx,top+pad);y=top+pad}else{d+=' L '+f(x,top);y=top}x=nx};
    main.querySelectorAll('section[data-road]').forEach(function(s){
      var side=s.dataset.road,b=at(s);
      if(!first&&side!=='stations')to(side==='right'?R:L,b.t);
      first=false;
      if(side==='stations'){
        var p=steps.map(function(e){return at(e.querySelector('b'))});
        if(wide){
          d+=' L '+f(x,p[0].y-120)+' C '+f(x,p[0].y-10,p[0].x+90,p[0].y,p[0].x,p[0].y);
          for(var i=1;i<p.length;i++){var c=(p[i-1].x+p[i].x)/2;d+=' C '+f(c,p[i-1].y,c,p[i].y,p[i].x,p[i].y)}
          var e=p[5];d+=' C '+f(e.x-100,e.y,L,e.y,L,e.y+150);x=L;y=e.y+150;
        }else{
          d+=' L '+f(x,p[0].y-130)+' C '+f(x,p[0].y-70,p[0].x,p[0].y-90,p[0].x,p[0].y)+' L '+f(p[5].x,p[5].y);
          d+=' C '+f(p[5].x,p[5].y+90,x,p[5].y+70,x,p[5].y+130);y=p[5].y+130;
        }
      }
      if(side==='end'){
        var btn=s.querySelector('form button');if(!btn){d+=' L '+f(x,b.b-160);return}
        var q=at(btn);if(wide)d+=' L '+f(x,q.y-90)+' C '+f(x,q.y,x+10,q.y,q.l-6,q.y);
        else d+=' L '+f(x,q.y);
      }
    });
    svg.setAttribute('viewBox','0 0 '+W+' '+box.height);
    bed.setAttribute('d',d);lit.setAttribute('d',d);total=lit.getTotalLength();
    lit.style.strokeDasharray=total+' '+total;samples=[];marks=[];var top=0,n=Math.ceil(total/14);
    var ps=steps.map(function(e){return at(e.querySelector('b'))}),best=ps.map(function(){return 1e9});
    for(var k=0;k<=n;k++){var len=total*k/n,pt=lit.getPointAtLength(len);top=Math.max(top,pt.y);samples.push([top,len]);
      ps.forEach(function(q,j){var g=Math.hypot(q.x-pt.x,q.y-pt.y);if(g<best[j]){best[j]=g;marks[j]=len}})}
    if(still)cur=total;paint();kick();
  }
  function goal(){var y=scrollY+innerHeight*.66-(main.getBoundingClientRect().top+scrollY);
    if(scrollY+innerHeight>=document.documentElement.scrollHeight-60)return total;
    if(y<=0)return 0;var a=0,b=samples.length-1;while(a<b){var m=a+b>>1;if(samples[m][0]<y)a=m+1;else b=m}return samples[a]?samples[a][1]:0}
  function paint(){lit.style.strokeDashoffset=total-cur;var p=lit.getPointAtLength(cur);
    [lamp,halo].forEach(function(c){c.setAttribute('cx',p.x);c.setAttribute('cy',p.y)});
    steps.forEach(function(s,i){s.classList.toggle('on',cur>=marks[i]-6)})}
  function tick(){var g=goal(),d=g-cur;if(Math.abs(d)<.6){cur=g;paint();running=false;return}cur+=d*.085;paint();requestAnimationFrame(tick)}
  function kick(){if(still||running||!samples.length)return;running=true;requestAnimationFrame(tick)}
  addEventListener('scroll',kick,{passive:true});
  var w=0,h=0;new ResizeObserver(function(){if(main.offsetWidth!==w||main.offsetHeight!==h){w=main.offsetWidth;h=main.offsetHeight;build()}}).observe(main);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(build);

  main.querySelectorAll('.r-area').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')})});

  /* סולם הנקודות: אותן מדרגות כמו במחשבון המלא */
  var T=[[0,'אין אמצעי תיקון בשלב זה','הנקודות רשומות במרשם, אך טרם הופעל אמצעי תיקון.','#75B7A8'],[12,'קורס נהיגה נכונה בסיסי','נדרש קורס עיוני ומעבר מבחן בסיומו.','#D9B15F'],[24,'קורס נהיגה נכונה מתקדם','נדרש קורס ייעודי נוסף ומעבר מבחן בסיומו.','#EDB65A'],[36,'פסילה ל־3 חודשים ותיאוריה','רשות הרישוי צפויה להטיל פסילה ולדרוש מעבר מבחן עיוני.','#E08A6C'],[72,'פסילה ל־9 חודשים','בדיקות במרב״ד, מבחן עיוני ומבחן מעשי כתנאי לחידוש הרישיון.','#E8765C']];
  var sec=document.getElementById('points'),r=document.getElementById('rpRange'),$=function(i){return document.getElementById(i)};
  sec.querySelector('.ticks').innerHTML=[0,12,24,36,72].map(function(n){return '<i style="right:'+n/80*100+'%">'+n+'</i>'}).join('');
  function show(){var v=+r.value,i=0;T.forEach(function(t,k){if(v>=t[0])i=k});var gap=T[i+1]?T[i+1][0]-v:0;
    $('rpNum').textContent=v;$('rpTitle').textContent=T[i][1];$('rpText').textContent=T[i][2]+(gap?' עוד '+gap+' נקודות עד המדרגה הבאה: '+T[i+1][1]+'.':'');
    r.setAttribute('aria-valuetext',v+' נקודות, '+T[i][1]);sec.style.setProperty('--tone',T[i][3]);sec.style.setProperty('--p',v/80*100+'%')}
  r.addEventListener('input',show);show();
})();
