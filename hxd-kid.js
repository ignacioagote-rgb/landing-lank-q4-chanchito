/* Personaje 2D plano, de frente y en 3/4 como la corredora de la sección "mantén tu motivación" de Duolingo:
   corre hacia adelante (abajo a la derecha), un brazo abierto hacia afuera y el otro doblado adelante con el puño cerrado, que se alternan en cada paso;
   una pierna estirada pisando adelante y la otra doblada atrás. Cara de frente: ojos bien abiertos, cejas arriba y boca abierta.
   Chico de jopo castaño, ojos celestes, pecas, buzo gris, jogger oscuro y zapatillas blancas. */
window.__HXD_KID=function(host){
  var SK='#F7CBAE',SK2='#E9B394',HO='#A4A4AF',HO2='#8E8E99',PA='#33333F';
  var limb=function(id,c,w1,L1,w2,L2,end){return '<g id="'+id+'"><path d="M'+(-w1)+' 0 Q'+(-w1-2)+' '+(L1/2)+' '+(-w1+2)+' '+L1+' L'+(w1-2)+' '+L1+' Q'+(w1+2)+' '+(L1/2)+' '+w1+' 0Z" fill="'+c+'"/><circle r="'+w1+'" fill="'+c+'"/>'+
    '<g class="j" transform="translate(0,'+(L1-2)+')"><circle r="'+w2+'" fill="'+c+'"/><path d="M'+(-w2)+' 0 Q'+(-w2-1)+' '+(L2/2)+' '+(-w2+1)+' '+L2+' L'+(w2-1)+' '+L2+' Q'+(w2+1)+' '+(L2/2)+' '+w2+' 0Z" fill="'+c+'"/>'+end+'</g></g>'};
  var fist=function(L){return '<rect x="-9" y="'+(L-8)+'" width="18" height="7" rx="3" fill="'+HO2+'"/><ellipse cx="0" cy="'+(L+7)+'" rx="11" ry="10" fill="'+SK+'"/><path d="M-6 '+(L+3)+' Q0 '+(L)+' 7 '+(L+3)+'" stroke="#E3A486" stroke-width="2.2" fill="none" stroke-linecap="round"/>'};
  var shoe=function(L){return '<rect x="-10" y="'+(L-9)+'" width="20" height="8" rx="3" fill="#20202C"/><g transform="translate(0,'+(L+2)+')"><path d="M-13 -6 Q-15 8 -8 11 L16 11 Q22 9 20 1 Q17 -7 6 -8 L-6 -8Z" fill="#fff" stroke="#D9DCE6" stroke-width="2"/><rect x="-13" y="7" width="34" height="6" rx="3" fill="#C9CEDB"/></g>'};
  var svg='<svg viewBox="0 -40 200 330" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;overflow:visible;display:block"><g id="k-all">'+
   '<g id="k-legL" transform="translate(86,190)">'+limb('k-lL','#2B2B3A',13,36,11,30,shoe(30))+'</g>'+
   '<g id="k-armL" transform="translate(60,128)">'+limb('k-aL',HO2,12,30,10,24,fist(24))+'</g>'+
   '<g id="k-body" transform="translate(100,194)">'+
     '<path d="M-40 -2 Q-46 -44 -34 -74 Q-16 -88 2 -88 Q22 -88 38 -74 Q48 -44 40 -2 Q0 10 -40 -2Z" fill="'+HO+'"/>'+
     '<path d="M-34 -74 Q-16 -88 2 -88 Q22 -88 38 -74 Q20 -66 2 -66 Q-16 -66 -34 -74Z" fill="#B7B7C1"/>'+
     '<path d="M-40 -2 Q0 10 40 -2 L40 -14 Q0 -2 -40 -14Z" fill="'+HO2+'"/>'+
     '<path d="M-20 -36 Q0 -32 20 -36 L22 -16 Q0 -12 -22 -16Z" fill="#9595A0"/>'+
     '<path d="M2 -84 L2 -18" stroke="#C9C9D2" stroke-width="3" stroke-linecap="round"/>'+
     '<path d="M-6 -80 L-9 -56 M10 -80 L13 -56" stroke="#F2F2F6" stroke-width="2.6" stroke-linecap="round"/><circle cx="-9" cy="-55" r="2.6" fill="#F2F2F6"/><circle cx="13" cy="-55" r="2.6" fill="#F2F2F6"/>'+
   '</g>'+
   '<g id="k-legR" transform="translate(114,190)">'+limb('k-lR',PA,13,36,11,30,shoe(30))+'</g>'+
   '<g id="k-head" transform="translate(100,108)">'+
     '<ellipse cx="-46" cy="-34" rx="9" ry="12" fill="'+SK2+'"/><ellipse cx="50" cy="-34" rx="9" ry="12" fill="'+SK2+'"/>'+
     '<path d="M-48 -44 Q-50 -98 2 -100 Q52 -98 52 -44 Q52 -4 22 4 Q2 9 -18 4 Q-48 -4 -48 -44Z" fill="'+SK+'"/>'+
     '<ellipse cx="-28" cy="-22" rx="9" ry="5.5" fill="#F59A93" opacity=".55"/><ellipse cx="34" cy="-22" rx="9" ry="5.5" fill="#F59A93" opacity=".55"/>'+
     '<g fill="#C9825F"><circle cx="-32" cy="-30" r="1.6"/><circle cx="-26" cy="-27" r="1.6"/><circle cx="-34" cy="-24" r="1.4"/><circle cx="30" cy="-30" r="1.6"/><circle cx="36" cy="-27" r="1.6"/><circle cx="32" cy="-24" r="1.4"/></g>'+
     '<g id="k-eyes"><g transform="translate(-15,-46)"><ellipse rx="12" ry="14" fill="#fff"/><circle id="k-pl" cx="2" cy="1" r="7.5" fill="#6CC4F0"/><circle cx="2.5" cy="1.5" r="4" fill="#1C2433"/><circle cx="5" cy="-2" r="2" fill="#fff"/></g>'+
       '<g transform="translate(19,-46)"><ellipse rx="12" ry="14" fill="#fff"/><circle cx="2" cy="1" r="7.5" fill="#6CC4F0"/><circle cx="2.5" cy="1.5" r="4" fill="#1C2433"/><circle cx="5" cy="-2" r="2" fill="#fff"/></g></g>'+
     '<g id="k-happy" style="display:none" stroke="#1C2433" stroke-width="3.6" fill="none" stroke-linecap="round"><path d="M-25 -44 Q-15 -55 -5 -44"/><path d="M9 -44 Q19 -55 29 -44"/></g>'+
     '<g id="k-brows"><path d="M-27 -68 Q-15 -76 -4 -69" stroke="#6B3F22" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M8 -69 Q19 -76 31 -68" stroke="#6B3F22" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>'+
     '<path d="M2 -34 Q7 -27 1 -24" stroke="#E3A486" stroke-width="3" fill="none" stroke-linecap="round"/>'+
     '<g transform="translate(2,-12)"><g id="k-mo"><path d="M-15 -3 Q0 -6 15 -3 Q13 15 0 16 Q-13 15 -15 -3Z" fill="#7A2230"/><path d="M-8 10 Q0 4 8 10 Q5 15 0 15 Q-5 15 -8 10Z" fill="#F07B7B"/><path d="M-13 -2.5 Q0 -5 13 -2.5 L12 1.5 Q0 -.5 -12 1.5Z" fill="#fff"/></g></g>'+
     '<path d="M-50 -44 Q-56 -84 -30 -100 Q-6 -114 26 -108 Q54 -102 58 -80 Q62 -60 50 -52 Q44 -74 26 -78 Q12 -68 -6 -74 Q-24 -68 -34 -58 Q-40 -50 -44 -40Z" fill="#8B5A34"/>'+
     '<path d="M-22 -100 Q2 -132 40 -122 Q66 -112 62 -86 Q56 -100 38 -102 Q48 -92 46 -80 Q34 -98 12 -96 Q18 -88 16 -78 Q2 -96 -22 -100Z" fill="#A46B40"/>'+
     '<path d="M-2 -108 Q20 -124 44 -114" stroke="#C48A5A" stroke-width="4" fill="none" stroke-linecap="round"/>'+
   '</g>'+
   '<g id="k-armR" transform="translate(140,128)">'+limb('k-aR',HO,12,30,10,24,fist(24))+'</g>'+
  '</g></svg>';
  host.innerHTML=svg;
  var q=function(id){return host.querySelector('#'+id)};
  var all=q('k-all'),body=q('k-body'),head=q('k-head'),aL=q('k-aL'),aR=q('k-aR'),lL=q('k-lL'),lR=q('k-lR'),eyes=q('k-eyes'),happy=q('k-happy'),mo=q('k-mo'),brows=q('k-brows');
  var jaL=aL.querySelector('.j'),jaR=aR.querySelector('.j'),jlL=lL.querySelector('.j'),jlR=lR.querySelector('.j');
  var nextBlink=performance.now()+1500,happyUntil=0;
  function R(el,a,ty){el.setAttribute('transform',(ty!=null?'translate(0,'+ty+') ':'')+'rotate('+a.toFixed(2)+')')}
  function L(a,b,k){return a+(b-a)*k}
  /* dos poses clave (como las dos capturas de Duolingo) y el movimiento va de una a la otra */
  var A={aL:[78,-40],aR:[-20,-118],lL:[38,78],lR:[-28,8],lean:-6},B={aL:[18,118],aR:[-78,40],lL:[-6,10],lR:[26,74],lean:4};
  return {
    smile:function(){happyUntil=performance.now()+600},
    pose:function(p,now){var c=Math.cos(2*Math.PI*p),k=(1-c)/2,ks=k*k*(3-2*k);
      R(aL,L(A.aL[0],B.aL[0],ks));R(jaL,L(A.aL[1],B.aL[1],ks),28);
      R(aR,L(A.aR[0],B.aR[0],ks));R(jaR,L(A.aR[1],B.aR[1],ks),28);
      R(lL,L(A.lL[0],B.lL[0],ks));R(jlL,L(A.lL[1],B.lL[1],ks),34);
      R(lR,L(A.lR[0],B.lR[0],ks));R(jlR,L(A.lR[1],B.lR[1],ks),34);
      var bob=Math.abs(Math.sin(2*Math.PI*p))*8;
      all.setAttribute('transform','translate(0,'+(-bob).toFixed(2)+') rotate('+L(A.lean,B.lean,ks).toFixed(2)+' 100 190)');
      head.setAttribute('transform','translate(100,'+(108+Math.abs(Math.sin(2*Math.PI*p))*2.5).toFixed(2)+') rotate('+L(-4,4,ks).toFixed(2)+')');
      var h=now<happyUntil,open=h?1.1:.8+.25*Math.abs(Math.sin(2*Math.PI*p));
      mo.setAttribute('transform','scale(1,'+open.toFixed(3)+')');
      eyes.style.display=h?'none':'';happy.style.display=h?'':'none';brows.setAttribute('transform','translate(0,'+(h?-3:-1)+')');
      if(now>nextBlink){var kb=(now-nextBlink)/140,sy=kb<1?Math.max(.1,Math.abs(2*kb-1)):1;eyes.setAttribute('transform','translate(0,'+(-46*(1-sy)).toFixed(1)+') scale(1,'+sy.toFixed(3)+')');if(kb>=1){nextBlink=now+2400+Math.random()*2000;eyes.removeAttribute('transform')}}
    }};
};
