/* 2026-12-10: hero Duolingo con el chanchito. Mismo modelo 3D que el resto de la landing (PIG_GLB), pero ilustrado:
   sombreado plano en 3 tonos (cel shading) y contorno violeta oscuro. Salta de plataforma en plataforma como un conejo:
   empuja con las patas de atrás, vuela, cae con las de adelante en la plataforma nueva, apoya las de atrás, se agacha y vuelve a saltar.
   Misma interfaz que hxd-kid.js (pose y smile): el hero no cambia. El personaje anterior queda en window.__HXD_KID_OLD. */
(function(){
  window.__HXD_KID_OLD=window.__HXD_KID;
  function glbB64(){var s='';[].some.call(document.scripts,function(x){var t=x.textContent,i=t.indexOf("var PIG_GLB='");if(i<0)return false;s=t.slice(i+13,t.indexOf("'",i+13));return true});return s}
  function glbGroup(T,b64){var bin=atob(b64),u8=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
    var dv=new DataView(u8.buffer),jl=dv.getUint32(12,true),js=JSON.parse(new TextDecoder().decode(u8.subarray(20,20+jl))),bo=20+jl+8;
    function acc(q){var a=js.accessors[q],bv=js.bufferViews[a.bufferView],off=bo+(bv.byteOffset||0)+(a.byteOffset||0),n=a.count*(a.type==='VEC3'?3:1);
      return a.componentType===5126?new Float32Array(u8.buffer.slice(off,off+n*4)):a.componentType===5125?new Uint32Array(u8.buffer.slice(off,off+n*4)):new Uint16Array(u8.buffer.slice(off,off+n*2))}
    var out={};js.meshes.forEach(function(m){var pr=m.primitives[0],g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(acc(pr.attributes.POSITION),3));
      g.setAttribute('normal',new T.BufferAttribute(acc(pr.attributes.NORMAL),3));g.setIndex(new T.BufferAttribute(acc(pr.indices),1));out[m.name]=g});return out}
  function sm(a,b,x){x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)}
  /* curva por cuadros clave (f en 0..1, cíclica), suavizada entre cuadros */
  function kf(K,f){for(var i=0;i<K.length-1;i++){if(f>=K[i][0]&&f<=K[i+1][0]){var u=(f-K[i][0])/(K[i+1][0]-K[i][0]);u=u*u*(3-2*u);return K[i][1]+(K[i+1][1]-K[i][1])*u}}return K[0][1]}
  /* f: fase del salto. Las plataformas se mueven entre f=0 y f=.6; la nueva queda bajo las patas en f=.6 */
  var PITCH=[[0,.2],[.08,.3],[.3,.06],[.52,-.2],[.6,-.2],[.72,0],[.88,.06],[1,.2]];      /* + = trompa arriba */
  var FRONT=[[0,.55],[.08,.6],[.3,.3],[.5,.75],[.58,.4],[.7,0],[.86,-.12],[.95,.35],[1,.55]]; /* + = pata hacia adelante */
  var HIND=[[0,-.35],[.08,-.75],[.3,-.8],[.46,-.2],[.58,.3],[.72,.12],[.88,.35],[1,-.35]];
  var LEGS=[[.52,.5,1],[.52,-.5,1],[-.58,.5,0],[-.58,-.5,0]],HIP=.36,LL=.36;

  window.__HXD_KID=function(host){
    /* el lienzo es más grande que el lugar del personaje (no se corta la trompa ni el salto); el espaciador mantiene el alto que espera el hero */
    host.innerHTML='<div style="width:100%;aspect-ratio:1/1.65"></div>';var cv=document.createElement('canvas');cv.style.cssText='position:absolute;left:-50%;top:-35%;width:200%;height:135%;display:block';host.appendChild(cv);
    var S=null,loading=false,popT=0;
    function load(){if(S||loading)return;loading=true;function go(){try{init()}catch(e){console.warn('chanchito duolingo',e)}}
      if(window.THREE)return go();var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js';sc.onload=go;document.head.appendChild(sc)}
    function init(){var T=window.THREE,b=glbB64();if(!b)return;var G=glbGroup(T,b);
      var R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.NoToneMapping;
      var scene=new T.Scene(),cam=new T.OrthographicCamera(0,1,0,-1,-5000,5000);cam.position.z=1000;
      scene.add(new T.AmbientLight(0xffffff,1.05));var key=new T.DirectionalLight(0xffffff,1.05);key.position.set(-.6,1,.9);scene.add(key);
      /* 3 tonos planos: sombra, medio y luz */
      var gd=new Uint8Array([165,165,165,255,215,215,215,255,255,255,255,255]),gm=new T.DataTexture(gd,3,1,T.RGBAFormat);gm.minFilter=gm.magFilter=T.NearestFilter;gm.needsUpdate=true;
      var pink=new T.MeshToonMaterial({color:0xFFA2B8,gradientMap:gm});
      var line=new T.MeshBasicMaterial({color:0x2A1650,side:T.BackSide});
      line.onBeforeCompile=function(sh){sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=normal*0.05;').replace('#include <project_vertex>','#include <project_vertex>\nmvPosition.z-=0.12*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mvPosition;')/* 2026-12-11: el contorno se corre un poco hacia atrás: no asoma en el pliegue de la pata al estirarse, pero sigue en la silueta y en las orejas */};
      /* 2026-12-14 (Ignacio): estilo plano tipo Duolingo, sin contorno (est= en window.name).
         plano = rosa en dos tonos con corte duro + un brillo chico; partes = además trompa, orejas y patas en otro tono para separar las formas. */
      var EST=(/(^|;)est=(plano|partes)(;|$)/.exec(window.name||'')||[])[2];
      if(EST){var B0=G.Cuerpo;B0.computeBoundingBox();var bb=B0.boundingBox,bs=bb.getSize(new T.Vector3());
        B0.setAttribute('p0',new T.BufferAttribute(B0.attributes.position.array.slice(),3));B0.setAttribute('n0',new T.BufferAttribute(B0.attributes.normal.array.slice(),3));
        pink=new T.ShaderMaterial({uniforms:{mn:{value:bb.min.clone()},sz:{value:bs},partes:{value:EST==='partes'?1:0}},
          /* 14/12 (2): el sombreado usa las normales de reposo y una luz fija en el cuerpo: las divisiones de tono no se mueven cuando salta o mueve las patas; sombra solo abajo y con poco contraste */
          vertexShader:'attribute vec3 p0;attribute vec3 n0;varying vec3 vN;varying vec3 vQ;uniform vec3 mn;uniform vec3 sz;void main(){vN=n0;vQ=(p0-mn)/sz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
          fragmentShader:'varying vec3 vN;varying vec3 vQ;uniform float partes;'+
            'void main(){vec3 n=normalize(vN);float d=dot(n,normalize(vec3(.15,1.,.1)));'+
            'vec3 base=vec3(1.,.64,.74),som=vec3(.96,.55,.67),luz=vec3(1.,.73,.81);'+
            'vec3 c=mix(som,base,smoothstep(-.42,-.36,d));c=mix(c,luz,smoothstep(.9,.93,d));gl_FragColor=vec4(c,1.);}'});
      }
      var eye=new T.MeshBasicMaterial({color:0x1A0F2E}),slot=new T.MeshBasicMaterial({color:0x2A1650});
      var body=G.Cuerpo,pos=body.attributes.position,nor=body.attributes.normal,P0=pos.array.slice(),N0=nor.array.slice();
      /* vértices de cada pata con su peso (1 en la pezuña, 0 en la panza) */
      var LV=[[],[],[],[]];
      for(var i=0;i<pos.count;i++){var x=P0[i*3],y=P0[i*3+1],z=P0[i*3+2];if(y>.44)continue;
        for(var l=0;l<4;l++){var dx=x-LEGS[l][0],dz=z-LEGS[l][1],d=Math.sqrt(dx*dx+dz*dz);if(d<.38){var w=(1-sm(.1,.42,y))*(1-sm(.26,.38,d));if(w>.001)LV[l].push(i,w)}}}
      var root=new T.Group(),yaw=new T.Group(),pv=new T.Group(),inner=new T.Group();
      root.add(yaw);yaw.add(pv);pv.add(inner);pv.position.y=HIP;inner.position.y=-HIP;yaw.rotation.y=-.95;root.rotation.x=.36;
      var mb=new T.Mesh(body,pink),ml=new T.Mesh(body,line);mb.frustumCulled=ml.frustumCulled=false;if(!EST)inner.add(ml);inner.add(mb);
      if(G.Ojos)inner.add(new T.Mesh(G.Ojos,eye));var smh=null,sc0=null;if(G.Ranura){smh=new T.Mesh(G.Ranura,slot);inner.add(smh);G.Ranura.computeBoundingBox();sc0=G.Ranura.boundingBox.getCenter(new T.Vector3())}
      /* agujeros de la nariz bien marcados (el modelo solo trae una hendidura suave) */
      var nm=new T.MeshBasicMaterial({color:0x3A1430});[.11,-.11].forEach(function(z){var m=new T.Mesh(new T.CircleGeometry(1,24),nm);m.rotation.y=Math.PI/2;m.scale.set(.048,.07,1);m.position.set(1.3,.9,z);inner.add(m)});
      scene.add(root);
      S={sm:smh,sc0:sc0,T:T,R:R,scene:scene,cam:cam,root:root,pv:pv,pos:pos,nor:nor,P0:P0,N0:N0,LV:LV,w:0,h:0,dpr:0}}
    function legs(A){var p=S.pos.array,n=S.nor.array,P0=S.P0,N0=S.N0;
      for(var l=0;l<4;l++){var a=A[l],L=S.LV[l],cx=LEGS[l][0];
        for(var j=0;j<L.length;j+=2){var i=L[j],w=L[j+1],aa=a*w,c=Math.cos(aa),s=Math.sin(aa),k=i*3;
          /* gira alrededor de la cadera (eje z = de costado) */
          var x=P0[k]-cx,y=P0[k+1]-HIP;p[k]=cx+x*c-y*s;p[k+1]=HIP+x*s+y*c;
          var nx=N0[k],ny=N0[k+1];n[k]=nx*c-ny*s;n[k+1]=nx*s+ny*c}}
      S.pos.needsUpdate=true;S.nor.needsUpdate=true}
    /* alto de cada pezuña después de girar pata y cuerpo */
    function footY(cx,a,th){var fx=cx+LL*Math.sin(a),fy=HIP-LL*Math.cos(a),x=fx,y=fy-HIP;return HIP+x*Math.sin(th)+y*Math.cos(th)}
    return {
      smile:function(){popT=performance.now()},
      /* dónde está la ranura, en px del elemento del personaje (para que las monedas entren ahí) */
      slot:function(){if(!S||!S.sm||!S.w)return null;var v=S.sc0.clone().applyMatrix4(S.sm.matrixWorld);return {x:v.x-S.w*.5,y:-v.y-S.h*.35}},
      pose:function(p,now){if(!S){load();return}
        var W=host.clientWidth,H=Math.round(W*1.65),dpr=Math.min(2,window.devicePixelRatio||1);if(!W)return;
        var CW=W*2,CH=Math.round(H*1.35);if(S.w!==W||S.h!==H||S.dpr!==dpr){S.w=W;S.h=H;S.dpr=dpr;S.R.setPixelRatio(dpr);S.R.setSize(CW,CH,false);S.cam.right=CW;S.cam.bottom=-CH;S.cam.updateProjectionMatrix()}
        var t=2*(p+.3),f0=((t%1)+1)%1;
        function rm(f){f=((f%1)+1)%1;if(f>=.58&&f<.76)f=.58+(f-.58)/.18*.5;else{var fa2=f<.58?f+1:f;f=.08+(fa2-.76)/.82*.5}return ((f%1)+1)%1}
        var f=rm(f0);
        /* 2026-12-11: galope. El apoyo (f .58-.76) se comprime a un toque corto: cae con las de adelante, las de atrás empujan enseguida;
           el resto del ciclo está en el aire. Se re-mapea la fase sobre los mismos cuadros clave */
        var th=kf(PITCH,f)*.55-.1/* 2026-12-11 (4): giro en el eje horizontal a la mitad, apenas inclinado hacia adelante */;
        /* 2026-12-11 (3): pares en diagonal. En un salto se estiran juntas la delantera izquierda y la trasera derecha; en el siguiente, la delantera derecha
           y la trasera izquierda. El par cambia al despegar (no en el aire) con una transición corta, y el otro par queda recogido */
        /* 2026-12-11 (4): salto de conejo. Las dos de adelante se mueven juntas y las dos de atrás también: empuja con las de atrás, cae con las de adelante.
           Sin balanceo hacia el costado; el cuerpo solo gira en el eje horizontal */
        var FA=kf(FRONT,f)*1.2,HA=kf(HIND,f)*1.2,A=[FA,FA,HA,HA];legs(A);
        var g=Math.max(-footY(LEGS[0][0],FA,th),-footY(LEGS[2][0],HA,th));
        var air=f>.08&&f<.58?Math.sin(Math.PI*(f-.08)/.5):0,hop=g+air*.95;
        var sq=f>.58&&f<.76?Math.sin(Math.PI*(f-.58)/.18):0,pop=Math.max(0,1-(now-popT)/320);
        S.pv.position.y=HIP+hop;S.pv.rotation.z=th;S.pv.rotation.x=0;S.pv.scale.set((1+sq*.03+pop*.05)*(1+air*.08)/* se estira un poco en el aire (antes 17%) */,(1-sq*.05+pop*.06)*(1-air*.03),1+sq*.03+pop*.05);
        /* las pezuñas caen donde el hero apoyaba los pies del personaje anterior (60% del ancho, 93% del alto) */
        var s=W*.32;S.root.scale.setScalar(s);S.root.position.set(W*.5+W*.6,-(H*.35+H*.93),0);
        S.R.render(S.scene,S.cam)}};
  };
})();
