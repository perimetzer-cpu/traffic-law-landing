/* pms.co.il — מדריכים: תוכן עניינים שמתקדם עם הקריאה, וזמן קריאה */
(function(){
  var art=document.querySelector('main article');if(!art)return;
  var by=document.querySelector('.hero .byline');
  if(by){var im=new Image(58,58);im.src='/assets/images/peri-face.webp';im.alt='';by.prepend(im);
    var s=document.createElement('span');s.textContent=Math.max(2,Math.round(art.textContent.trim().split(/\s+/).length/200))+' דקות קריאה';by.append(s)}
  if(art.closest('.r-read'))return;
  var hs=[].slice.call(art.querySelectorAll('h2'));if(hs.length<4){art.style.maxWidth='';return}
  var wrap=document.createElement('div');wrap.className='r-read';art.before(wrap);
  var toc=document.createElement('details');toc.className='toc';toc.innerHTML='<summary>בעמוד הזה</summary><ol></ol>';var ol=toc.lastChild;
  hs.forEach(function(h,i){h.id=h.id||'s'+(i+1);var li=document.createElement('li'),a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;li.append(a);ol.append(li)});
  wrap.append(toc,art);
  var mq=matchMedia('(min-width:1025px)'),set=function(){toc.open=mq.matches};set();mq.addEventListener('change',set);
  toc.addEventListener('click',function(e){if(e.target.tagName==='A'&&!mq.matches)toc.open=false});
  var lis=ol.children,t=false;
  function upd(){t=false;var k=-1;hs.forEach(function(h,i){if(h.getBoundingClientRect().top<innerHeight*.4)k=i});
    for(var i=0;i<lis.length;i++){lis[i].classList.toggle('past',i<k);lis[i].classList.toggle('on',i===k)}
    ol.style.setProperty('--done',k<0?0:k/(hs.length-1))}
  addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});upd();
})();
