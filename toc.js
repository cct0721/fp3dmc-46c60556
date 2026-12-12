(function(){
function tocTitle(h2){var c=h2.cloneNode(true);var q=c.querySelector('.qk');if(q)q.remove();return c.textContent.replace(/\s+/g,' ').trim()}
window.tocGo=function(tab,idx){show(tab);setTimeout(function(){
 var c=document.querySelectorAll(({res:'#res .card',inv:'#inv .card',macro:'#macro .card'})[tab])[idx];
 if(!c)return;
 window.scrollTo(0,c.getBoundingClientRect().top+window.pageYOffset-64);
 c.style.outline='3px solid #14b8a6';c.style.outlineOffset='2px';
 setTimeout(function(){c.style.outline='none'},1800)},90)};
window.buildToc=function(){
 var t=document.getElementById('toc');if(!t)return;
 if(window.drawReport&&!document.querySelector('#res .card'))drawReport();
 if(window.drawMacro)drawMacro();
 if(!document.getElementById('toccss')){var st=document.createElement('style');st.id='toccss';
  st.textContent='#toc .rh h1{font-size:26px;font-weight:900;color:#fff}#toc .rh p{font-size:15px;color:#d7f5f0;margin-top:2px}'
  +'.tocr{display:flex;align-items:center;gap:12px;background:#fff;border:2px solid #dbe4e6;border-radius:14px;padding:14px;margin:8px 0;cursor:pointer;font-size:17px;font-weight:800;color:#1f2a44;line-height:1.4}'
  +'.tocr:active{background:#e6f7f5}'
  +'.tocn{flex:0 0 auto;width:34px;height:34px;border-radius:50%;background:#0f766e;color:#fff;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:900}'
  +'.tocg{font-size:19px;font-weight:900;color:#0f766e;margin:16px 0 4px;border-left:6px solid #14b8a6;padding-left:10px}';
  document.head.appendChild(st)}
 var h='<div class="rh"><h1>📑 目錄</h1><p>點任何一條，直接跳到那一頁</p></div>';
 var groups=[['③ 看結果','#res .card','res'],['④ 投資專區','#inv .card','inv'],['⑤ 總經','#macro .card','macro']];
 var n=0;
 for(var g=0;g<groups.length;g++){
  var cards=document.querySelectorAll(groups[g][1]);
  if(!cards.length)continue;
  h+='<div class="tocg">'+groups[g][0]+'</div>';
  for(var i=0;i<cards.length;i++){n++;
   var h2=cards[i].querySelector('h2');
   var ttl=h2?tocTitle(h2):(function(){var ns=cards[i].querySelectorAll('*');
    for(var k=0;k<ns.length;k++){if(ns[k].children.length===0){var t2=ns[k].textContent.trim();
     if(/[\u4e00-\u9fff]/.test(t2)&&!/^[\d.,%\s萬億]+$/.test(t2))return t2.slice(0,30)}}
    return '第 '+(i+1)+' 張'})();
   h+='<div class="tocr" onclick="tocGo(\''+groups[g][2]+'\','+i+')"><span class="tocn">'+n+'</span><span class="toct">'+ttl+'</span></div>'}}
 t.innerHTML=h}
})();
