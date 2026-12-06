(function(){
function mcPaths(S,runs){var n=S.life-S.age,Z=mcZ(n),rm=num('rmon'),sp=[],lp=[],Y=[];
 for(var t=0;t<n;t++){var a=S.age+t;sp.push(S.spAt(a,rm));lp.push(S.lumpAt(a))}
 for(var i=0;i<runs;i++){var bal=S.start,off=i*n,row=[],cp=S.startC||0;
  for(var t2=0;t2<n;t2++){var a2=S.age+t2;bal+=lp[t2];
   if(a2<S.ret){var rr=Math.max(S.r1+S.s1*Z[off+t2],-0.95),iv=bal-cp;cp=cp*(1+(S.cr||0));bal=iv*(1+rr)+((a2-S.age)<S.iy?S.contrib:0)+cp}
   else{bal=bal*(1+S.r2)-sp[t2];if(bal<=0)bal=0}
   row.push(bal)}
  Y.push(row)}
 return Y}
window.mcFanSvg=function(M,S){
 if(!M||!S)return '';var n=M.n,runs=M.runs;if(!n||n<2)return '';
 var Y=mcPaths(S,runs),P=[[],[],[]],ps=[0.1,0.5,0.9];
 if(M.selIdx){for(var q3=0;q3<3;q3++)P[q3]=Y[M.selIdx[q3]].slice()}
 else for(var t=0;t<n;t++){var col=new Array(runs);for(var i=0;i<runs;i++)col[i]=Y[i][t];
  col.sort(function(x,y){return x-y});
  for(var q=0;q<3;q++)P[q].push(col[Math.min(runs-1,Math.floor(ps[q]*runs))])}
 var ymax=0;for(var j=0;j<n;j++)if(P[2][j]>ymax)ymax=P[2][j];
 if(ymax<=0)return '';
 ymax*=1.10;
 var W=380,H=252,L=52,Rr=10,T=26,B=36;
 function X(t){return L+(t/(n-1))*(W-L-Rr)}
 function Yy(v){return T+(1-v/ymax)*(H-T-B)}
 var h='<svg viewBox="0 0 '+W+' '+H+'" style="display:block;width:100%;height:auto" xmlns="http://www.w3.org/2000/svg">';
 h+='<rect x="'+L+'" y="'+T+'" width="'+(W-L-Rr)+'" height="'+(H-T-B)+'" fill="#f8fafc"/>';
 for(var g=0;g<=2;g++){var gv=ymax*g/2,gy=Yy(gv);
  h+='<line x1="'+L+'" y1="'+gy+'" x2="'+(W-Rr)+'" y2="'+gy+'" stroke="'+(g===0?'#94a3b8':'#e2e8f0')+'" stroke-width="'+(g===0?1.6:1)+'"/>';
  h+='<text x="'+(L-5)+'" y="'+(gy+4)+'" font-size="12" font-weight="700" fill="#5b6785" text-anchor="end">'+(g===0?'0':wan(gv))+'</text>'}
 if(S.ret>S.age&&S.ret<S.life){var rx=X(S.ret-S.age);
  h+='<line x1="'+rx+'" y1="'+T+'" x2="'+rx+'" y2="'+(H-B)+'" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 4"/>';
  h+='<text x="'+rx+'" y="'+(T-8)+'" font-size="12" font-weight="800" fill="#5b6785" text-anchor="middle">退休 '+S.ret+' 歲</text>'}
 var d='M'+X(0).toFixed(1)+' '+Yy(P[2][0]).toFixed(1);
 for(t=1;t<n;t++)d+='L'+X(t).toFixed(1)+' '+Yy(P[2][t]).toFixed(1);
 for(t=n-1;t>=0;t--)d+='L'+X(t).toFixed(1)+' '+Yy(P[0][t]).toFixed(1);
 h+='<path d="'+d+'Z" fill="#93c5fd" opacity="0.35"/>';
 function line(arr,col,wd){var p='M'+X(0).toFixed(1)+' '+Yy(arr[0]).toFixed(1);
  for(var t2=1;t2<n;t2++)p+='L'+X(t2).toFixed(1)+' '+Yy(arr[t2]).toFixed(1);
  return '<path d="'+p+'" fill="none" stroke="'+col+'" stroke-width="'+wd+'" stroke-linejoin="round"/>'}
 h+=line(P[2],'#15803d',2.6)+line(P[1],'#1e3a8a',3)+line(P[0],'#dc2626',2.6);
 h+='<text x="'+(L+2)+'" y="'+(H-B+18)+'" font-size="13" font-weight="700" fill="#5b6785">'+S.age+' 歲</text>';
 h+='<text x="'+(W-Rr)+'" y="'+(H-B+18)+'" font-size="13" font-weight="700" fill="#5b6785" text-anchor="end">'+S.life+' 歲</text>';
 var lg=[['最好的一成','#15803d'],['中間的情況','#1e3a8a'],['最差的一成','#dc2626']],lx=L+4;
 for(var k=0;k<3;k++){h+='<line x1="'+lx+'" y1="'+(H-10)+'" x2="'+(lx+16)+'" y2="'+(H-10)+'" stroke="'+lg[k][1]+'" stroke-width="3.5"/>';
  h+='<text x="'+(lx+21)+'" y="'+(H-6)+'" font-size="12.5" font-weight="800" fill="#1f2a44">'+lg[k][0]+'</text>';lx+=21+lg[k][0].length*13.5+14}
 h+='</svg>';
 return h+'<div class="note">圖怎麼看：同一批 3,000 次模擬中，挑出「退休那年資產」最好的一成、中間、最差的一成這三種行情；退休前每年隨機，退休後用固定報酬率 '+fmt(S.r2*100,1)+'% 走到 '+S.life+' 歲。紅線碰到 0＝在那種行情下，錢在那個年齡用完。</div>'}
})();
