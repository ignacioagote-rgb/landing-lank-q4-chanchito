/* Ajustes del Lab Landing Lank sobre el prototipo del squad. NO es parte del prototipo.
   Se carga solo en modo lab (squad/index.html#bru | #duo), desde el parche de _parche.py.
   Acá van las iteraciones de Agus sobre los heros del squad, una sección por hero. */
(function () {
  var de = document.documentElement;
  if (!de.classList.contains('lab')) return;
  var hero = (location.hash || '').slice(1);
  function css(t) { var s = document.createElement('style'); s.setAttribute('data-lab', hero); s.textContent = t; document.head.appendChild(s); }
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  /* Bajada (11/12, Agus): "Lank se encarga del resto." no se parte nunca entre dos líneas (antes quedaba "…Lank se / encarga del resto.").
     La frase va en un span que no corta; en Duolingo desktop además baja siempre entera a la segunda línea. */
  function bajada(p) {
    if (!p || !p.innerHTML || p.innerHTML.indexOf('lab-fr') >= 0) return;
    p.innerHTML = p.innerHTML.replace('Lank se encarga del resto.', '<span class="lab-fr">Lank se encarga del resto.</span>');
  }

  /* Categorías del catálogo de Chile (precategorías de Bubble CL, campo "Icono", leídas de live el 11/12). Sin Juegos.
     [archivo en ../assets/catalogo, nombre en el catálogo], en el orden en que aparecen. Las usan los dos heros. */
  var CATS = [['series', 'Series y películas'], ['musica', 'Música'], ['deportes', 'Deportes'], ['ia', 'Inteligencia Artificial'],
    ['software', 'Software'], ['diseno', 'Diseño'], ['educacion', 'Educación'], ['vpn', 'VPN'], ['bienestar', 'Bienestar'], ['noticias', 'Noticias']];
  var NOM = CATS.map(function (c) { return c[1]; });
  /* 14/12 (9, Ignacio): variantes del patrón de fondo (fon=c|e en window.name; 14/12: quedan solo C y E, decisión de Ignacio) */
  var FON = (/(^|;)fon=([ce])(;|$)/.exec(window.name || '') || [])[2] || '';
  if (FON) document.documentElement.setAttribute('data-fon', FON);
  var LADO = ['#FFA900', '#F5663F', '#B6B6E4'];   /* amarillo, naranja y lila de marca */
  var src = function (c) { return '../assets/catalogo/' + c[0] + '.png'; };

  /* ─── Calcomanía de Lank del chanchito (la usan Duolingo y Brubank + categorías) ───
     Borde blanco troquelado, fondo violeta de marca y el logo. El color va en una textura sin transparencia y la forma en otra
     (alphaMap): así el borde no se oscurece al achicarse. STK = parche de puntos sobre el costado +z del modelo del chanchito.
     esp = espejada, para el otro costado (-z): se invierten z, el sentido de los triángulos y la u, así el logo no queda al revés. */
  var STK = { nu: 15, nv: 8,
    pos: [-0.4798,0.6522,0.8017,-0.3998,0.6608,0.8099,-0.3202,0.6696,0.8219,-0.2398,0.679,0.8393,-0.1587,0.6889,0.8534,-0.078,0.6988,0.8622,0.0024,0.7087,0.8658,0.0826,0.7185,0.8646,0.1625,0.7284,0.8585,0.2421,0.7382,0.8473,0.3209,0.7487,0.8328,0.3998,0.7596,0.8169,0.4789,0.7706,0.7963,0.558,0.7812,0.7672,0.6365,0.7912,0.7267,-0.4907,0.7325,0.8074,-0.41,0.7408,0.825,-0.3296,0.7495,0.8446,-0.2482,0.7594,0.8634,-0.1672,0.7693,0.8766,-0.0865,0.7792,0.8848,-0.0061,0.7891,0.8881,0.074,0.799,0.8865,0.1539,0.8088,0.8802,0.2334,0.8187,0.869,0.3128,0.8285,0.8529,0.3917,0.8385,0.8315,0.4704,0.8488,0.8052,0.5489,0.859,0.7728,0.6271,0.8688,0.7327,-0.5015,0.8114,0.8111,-0.42,0.8202,0.8379,-0.3384,0.83,0.8616,-0.2572,0.8399,0.8796,-0.1762,0.8497,0.8923,-0.0955,0.8596,0.9,-0.0151,0.8695,0.9029,0.065,0.8794,0.901,0.1448,0.8892,0.8945,0.2244,0.8991,0.8831,0.3037,0.909,0.8669,0.3827,0.9188,0.8454,0.4615,0.9287,0.8186,0.5399,0.9386,0.7857,0.618,0.9485,0.7462,-0.5113,0.8906,0.8185,-0.4293,0.9005,0.8477,-0.3478,0.9104,0.8709,-0.2665,0.9203,0.8884,-0.1856,0.9302,0.9007,-0.1049,0.94,0.908,-0.0245,0.9499,0.9106,0.0555,0.9598,0.9085,0.1354,0.9697,0.9017,0.2149,0.9795,0.8901,0.2942,0.9894,0.8737,0.3733,0.9993,0.8521,0.452,1.0092,0.8252,0.5304,1.019,0.7921,0.6085,1.0289,0.7526,-0.521,0.9711,0.8213,-0.4391,0.981,0.8501,-0.3575,0.9908,0.8729,-0.2763,1.0007,0.8901,-0.1953,1.0106,0.9022,-0.1147,1.0205,0.9091,-0.0343,1.0303,0.9115,0.0457,1.0402,0.909,0.1256,1.0501,0.902,0.2051,1.06,0.8901,0.2844,1.0698,0.8734,0.3634,1.0797,0.8515,0.4421,1.0896,0.8243,0.5205,1.0995,0.7909,0.5985,1.1094,0.7509,-0.5312,1.0515,0.8162,-0.4492,1.0614,0.845,-0.3676,1.0713,0.8677,-0.2864,1.0811,0.8847,-0.2055,1.091,0.8965,-0.1249,1.1009,0.9033,-0.0445,1.1108,0.9054,0.0355,1.1206,0.9028,0.1153,1.1305,0.8954,0.1948,1.1404,0.8832,0.2741,1.1503,0.8661,0.3531,1.1602,0.8437,0.4318,1.1701,0.8159,0.5101,1.18,0.7819,0.5881,1.1899,0.7412,-0.5418,1.132,0.8032,-0.4598,1.1418,0.8321,-0.3782,1.1517,0.855,-0.297,1.1616,0.872,-0.2161,1.1714,0.8838,-0.1355,1.1813,0.8905,-0.0551,1.1912,0.8923,0.0249,1.201,0.8893,0.1047,1.2109,0.8816,0.1842,1.2208,0.869,0.2634,1.2307,0.8514,0.3423,1.2406,0.8284,0.421,1.2505,0.7998,0.4993,1.2604,0.7648,0.5772,1.2704,0.7229,-0.5529,1.2125,0.7817,-0.4709,1.2223,0.8113,-0.3893,1.2321,0.8345,-0.308,1.242,0.8517,-0.2271,1.2519,0.8636,-0.1465,1.2617,0.8702,-0.0662,1.2716,0.8719,0.0139,1.2815,0.8686,0.0936,1.2913,0.8605,0.1731,1.3012,0.8473,0.2523,1.3111,0.829,0.3312,1.321,0.8052,0.4097,1.331,0.7755,0.4879,1.3409,0.7392,0.5657,1.3508,0.6954],
    nor: [-0.084,-0.141,0.986,-0.088,-0.235,0.968,-0.143,-0.315,0.938,-0.151,-0.34,0.928,-0.092,-0.328,0.94,-0.034,-0.317,0.948,0.023,-0.307,0.952,0.08,-0.297,0.952,0.138,-0.287,0.948,0.196,-0.278,0.94,0.21,-0.219,0.953,0.232,-0.122,0.965,0.296,-0.021,0.955,0.394,0.052,0.918,0.503,0.074,0.861,-0.208,-0.066,0.976,-0.198,-0.184,0.963,-0.216,-0.266,0.939,-0.157,-0.255,0.954,-0.098,-0.243,0.965,-0.04,-0.232,0.972,0.017,-0.222,0.975,0.074,-0.212,0.975,0.132,-0.202,0.971,0.189,-0.192,0.963,0.248,-0.183,0.951,0.304,-0.166,0.938,0.357,-0.118,0.927,0.425,-0.082,0.902,0.499,-0.075,0.863,-0.31,-0.107,0.945,-0.279,-0.185,0.942,-0.223,-0.181,0.958,-0.163,-0.169,0.972,-0.104,-0.158,0.982,-0.047,-0.148,0.988,0.011,-0.137,0.991,0.068,-0.127,0.99,0.125,-0.117,0.985,0.183,-0.107,0.977,0.241,-0.097,0.966,0.301,-0.087,0.95,0.362,-0.077,0.929,0.425,-0.068,0.903,0.49,-0.058,0.87,-0.354,-0.119,0.928,-0.291,-0.107,0.951,-0.229,-0.095,0.969,-0.17,-0.084,0.982,-0.111,-0.074,0.991,-0.053,-0.063,0.997,0.004,-0.053,0.999,0.061,-0.042,0.997,0.118,-0.032,0.992,0.176,-0.022,0.984,0.234,-0.011,0.972,0.294,-0.001,0.956,0.354,0.01,0.935,0.417,0.021,0.909,0.482,0.032,0.876,-0.361,-0.031,0.932,-0.298,-0.02,0.954,-0.236,-0.01,0.972,-0.177,0.001,0.984,-0.118,0.011,0.993,-0.06,0.022,0.998,-0.003,0.032,0.999,0.054,0.042,0.998,0.111,0.053,0.992,0.169,0.063,0.984,0.227,0.074,0.971,0.286,0.086,0.954,0.347,0.097,0.933,0.409,0.109,0.906,0.474,0.122,0.872,-0.37,0.056,0.928,-0.306,0.066,0.95,-0.244,0.076,0.967,-0.184,0.086,0.979,-0.125,0.096,0.987,-0.068,0.106,0.992,-0.01,0.116,0.993,0.047,0.127,0.991,0.104,0.137,0.985,0.161,0.149,0.976,0.219,0.16,0.962,0.278,0.172,0.945,0.339,0.184,0.923,0.401,0.197,0.895,0.465,0.211,0.86,-0.378,0.144,0.915,-0.314,0.153,0.937,-0.252,0.162,0.954,-0.192,0.171,0.966,-0.133,0.181,0.974,-0.075,0.191,0.979,-0.018,0.201,0.979,0.039,0.211,0.977,0.096,0.222,0.97,0.154,0.234,0.96,0.212,0.245,0.946,0.271,0.258,0.928,0.331,0.271,0.904,0.393,0.285,0.874,0.457,0.3,0.838,-0.387,0.232,0.892,-0.323,0.24,0.915,-0.261,0.249,0.933,-0.2,0.257,0.945,-0.141,0.266,0.953,-0.083,0.276,0.958,-0.026,0.286,0.958,0.031,0.296,0.955,0.088,0.307,0.948,0.146,0.319,0.937,0.204,0.331,0.921,0.262,0.344,0.902,0.322,0.358,0.876,0.384,0.373,0.845,0.448,0.389,0.805] };   /* parche del sticker apoyado sobre el costado del modelo (calculado aparte, contra la malla) */
  var LOGO = [["#fff", "M177.59,96.19c0-1.79-.08-3.58-.27-5.35-1.31-12.15-6.01-22.58-15.53-30.37-7.09-5.8-15.36-8.78-24.41-9.63-11.68-1.09-22.8.69-32.78,7.2-11.64,7.6-17.66,18.71-19.32,32.3-1.4,11.46.13,22.49,6.66,32.22,9.25,13.77,22.54,19.87,38.99,18.73,10.35-.71,18.44-5.52,23.62-14.74.5-.88.97-1.78,1.47-2.67v12.51c0,1.83,1.5,3.3,3.32,3.28l15.02-.2c1.79-.02,3.24-1.48,3.24-3.28,0-12.94.01-27.34-.03-40.01ZM140.53,117.77c-14.49,5.52-31.99-2.08-31.64-22.33.16-9.01,3.63-16.47,12.14-20.53,13.51-6.44,32.84.04,32.95,21.12,0,10.29-4.89,18.48-13.45,21.74Z"], ["#fff", "M268.81,94.17c-.07-4.81-.57-9.72-1.69-14.39-3.06-12.75-10.64-21.8-23.17-26.35-8.83-3.21-17.94-3.59-27.09-2.17-10.3,1.6-19.11,6.07-25.36,14.72-5.7,7.88-7.55,16.87-7.64,26.4-.12,12.25.33,35.19.54,43.62.04,1.78,1.5,3.2,3.28,3.2h16.18c1.81,0,3.28-1.47,3.28-3.28-.01-8.76-.02-32.86.24-45.13.23-10.95,7.06-17.56,17.95-18.22,8.04-.49,14.81,3.15,17.66,10.04,1.2,2.9,2.01,6.18,2.06,9.31.2,12.21.21,35.42.2,43.98,0,1.8,1.46,3.27,3.26,3.28,4.53.03,12.67.07,17.17.1,1.77.01,3.21-1.42,3.22-3.19.02-13.56.12-28.62-.08-41.92Z"], ["#fff", "M95.74,135.91c-6.53-5.83-12.78-13.42-15.12-22.08-.39-1.43-1.68-2.43-3.16-2.43h-16c-1.81,0-3.28-1.47-3.28-3.28V26.79c0-1.81-1.47-3.28-3.28-3.28h-21.06c-1.81,0-3.28,1.47-3.28,3.28v109.31c0,1.81,1.47,3.28,3.28,3.28h60.6c1.83,0,2.67-2.25,1.31-3.46Z"], ["#fff", "M297.65,79.38c.53-.6.83-1.38.83-2.18V28.31c0-1.81-1.47-3.28-3.28-3.28h-16.86c-1.81,0-3.28,1.47-3.28,3.28v107.64c0,1.81,1.47,3.28,3.28,3.28h16.86c1.81,0,3.28-1.47,3.28-3.28v-23.47c0-.8-.29-1.58-.83-2.18l-4.64-5.22c-5.15-5.83-5.15-14.63,0-20.48l4.64-5.21Z"], ["#ffa900", "M324.33,102.36c-3.79-4.3-3.79-10.75,0-15.04l18.18-20.35c6.23-7.06,1.22-18.17-8.19-18.17-1.57,0-3.07.68-4.11,1.86l-32.59,36.66c-3.79,4.3-3.79,10.74,0,15.04l32.59,36.66c1.04,1.18,2.54,1.86,4.11,1.86,9.42,0,14.42-11.11,8.19-18.17l-18.18-20.35Z"]]; /* logo completo blanco + amarillo (recursos/marca/logos/svg/completo-blanco-amarillo.svg) */
  function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  /* Isotipo de Lank: el logo "simplificado" del manual (recursos/marca/logos/svg/simplificado-amarillo.svg, lienzo 219,57 × 308,17):
     la L en blanco y la flecha en amarillo, la versión para fondo violeta. El manual trae otras dos: L naranja + flecha amarilla
     (para fondos claros) y L blanca + flecha violeta. */
  var ISO = [['#fff'/* 18/12 (Ignacio): isologo todo en blanco (antes la flecha en amarillo #FFA900) */, 'M55.12,225.84h0c0,1.87.8,3.65,2.2,4.89l43.54,38.71c5.1,4.51,12.76,4.51,17.86,0l43.54-38.71c1.4-1.24,2.2-3.02,2.2-4.89h0c0-11.18-13.19-17.13-21.57-9.73l-24.17,21.59c-5.1,4.51-12.76,4.51-17.86,0l-24.17-21.59c-8.38-7.4-21.57-1.45-21.57,9.73Z'],
    ['#fff', 'M151.81,154.28h-45.85c-4.33,0-7.84-3.51-7.84-7.84V44.99c0-5.32-4.31-9.63-9.63-9.63h-18.38c-5.32,0-9.63,4.31-9.63,9.63v136.09c0,6.72,5.45,12.17,12.17,12.17h79.16c4.41,0,7.99-3.58,7.99-7.99v-22.99c0-4.41-3.58-7.99-7.99-7.99Z']];
  /* iso = calco cuadrada, solo con el isotipo, centrada en el mismo parche (ocupa menos de la mitad del ancho de la calco con el logo completo) */
  function calcoMat(T, R, iso) {
    var c = document.createElement('canvas'); c.width = 1024; c.height = 512; var x = c.getContext('2d'); x.scale(2, 2);
    var a = document.createElement('canvas'); a.width = 1024; a.height = 512; var y = a.getContext('2d'); y.scale(2, 2);
    x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 256); y.fillStyle = '#000'; y.fillRect(0, 0, 512, 256);
    if (iso === 'det') {
      /* 14/12 (11, Ignacio): solo el isotipo como detalle, sin parche violeta ni borde blanco: L blanca y flecha naranja de marca.
         La forma va en el alphaMap; el color se dibuja un poco más gordo para que el borde no tome el fondo. */
      var sD = .85, DET = [['#fff'/* 18/12: flecha en blanco (antes #F5663F) */, ISO[0][1]], ['#fff', ISO[1][1]]];
      [x, y].forEach(function (k, q) { k.save(); k.translate(256 - 110 * sD, 128 - 154 * sD); k.scale(sD, sD);
        DET.forEach(function (p) { var P = new Path2D(p[1]); k.fillStyle = q ? '#fff' : p[0]; k.fill(P); if (!q) { k.lineWidth = 7; k.lineJoin = 'round'; k.strokeStyle = p[0]; k.stroke(P); } }); k.restore(); });
    } else if (iso) {
      rr(x, 158, 30, 196, 196, 46); x.fillStyle = '#4242B2'; x.fill();
      /* el dibujo ocupa x 55–165, y 35–273 del lienzo: se lleva a 150 px de alto y se centra en (256, 128) */
      x.translate(256 - 110 * .63, 128 - 154 * .63); x.scale(.63, .63); ISO.forEach(function (p) { x.fillStyle = p[0]; x.fill(new Path2D(p[1])); });
      rr(y, 143, 15, 226, 226, 58); y.fillStyle = '#fff'; y.fill();
    } else {
      rr(x, 18, 18, 476, 220, 44); x.fillStyle = '#4242B2'; x.fill();
      x.translate(30.4, 29); x.scale(1.2, 1.2); LOGO.forEach(function (p) { x.fillStyle = p[0]; x.fill(new Path2D(p[1])); });
      rr(y, 3, 3, 506, 250, 58); y.fillStyle = '#fff'; y.fill();
    }
    var tc = new T.CanvasTexture(c), ta = new T.CanvasTexture(a); tc.colorSpace = T.SRGBColorSpace;
    try { tc.anisotropy = ta.anisotropy = R.capabilities.getMaxAnisotropy(); } catch (e) {}
    return new T.MeshPhysicalMaterial({ map: tc, alphaMap: ta, transparent: true, depthWrite: false, roughness: .4, metalness: 0, clearcoat: .45, clearcoatRoughness: .3, envMapIntensity: .6,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  }
  function calcoGeo(T, esp) {
    var nu = STK.nu, nv = STK.nv, uv = [], ix = [], i, j, pos = STK.pos, nor = STK.nor;
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) uv.push(esp ? 1 - i / (nu - 1) : i / (nu - 1), j / (nv - 1));
    for (j = 0; j < nv - 1; j++) for (i = 0; i < nu - 1; i++) { var p0 = j * nu + i, p1 = p0 + 1, p2 = p0 + nu, p3 = p2 + 1; if (esp) ix.push(p0, p3, p1, p0, p2, p3); else ix.push(p0, p1, p3, p0, p3, p2); }
    if (esp) { var inv = function (v, k) { return k % 3 === 2 ? -v : v; }; pos = pos.map(inv); nor = nor.map(inv); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g;
  }
  function sticker(T, R, esp, mat) { var m = new T.Mesh(calcoGeo(T, esp), mat || calcoMat(T, R)); m.frustumCulled = false; m.renderOrder = 2; return m; }

  /* ═══ Hero Duolingo ═══ */
  if (hero === 'duo') {
    /* 11/12 (Agus): el claim queda fijo, sin categorías ni animación.
       El h1 del prototipo sigue en la página (sus scripts lo usan) pero oculto; se muestra uno propio al lado. */
    /* 11/12 (Agus): el nombre de la categoría pasa a cada plataforma que pisa el chanchito:
       una etiqueta pegada a la punta de adelante, que aparece cuando la plataforma se enciende y se va con ella. */
    /* 11/12 (Agus): las plataformas son las categorías del catálogo de Chile, con el ícono que cada una tiene en el catálogo
       (precategorías de Bubble CL, campo "Icono", leídas de live el 11/12). Sin Juegos. Cara blanca, como las tarjetas del
       catálogo, y costado en los colores de marca. El prototipo le pide al lab qué poner en cada plataforma (window.__LAB_CAT). */
    css(
      'html.lab #hxd h1:not(.lab-h1){display:none!important}' +
      '#hxd .lab-lb{position:absolute;left:0;top:112px;z-index:5;pointer-events:none;white-space:nowrap;will-change:transform}' +
      '#hxd .lab-lb b{display:block;background:#fff;color:#4242B2;border-radius:999px;padding:8px 15px 7px;' +
        'font:700 15px/1 Aeonik,Poppins,system-ui,sans-serif;letter-spacing:-.1px;box-shadow:0 6px 14px rgba(10,10,60,.28);' +
        'transform:scale(.5);opacity:0;transition:transform .18s cubic-bezier(.3,1.6,.5,1),opacity .12s}' +
      '#hxd .lab-lb.on b{transform:none;opacity:1}' +
      '@media (prefers-reduced-motion:reduce){#hxd .lab-lb b{transition:none}}' +
      /* 11/12 (Agus): la misma trama de fondo que el hero "Claim + ilustración del grupo" del lab (patrón 2 del manual, en baja opacidad) */
      '#hxd::before{content:"";position:absolute;inset:0;z-index:0;background:url(../assets/marca/patron-02.png) right 46% top 60%/135% auto no-repeat;opacity:.16;pointer-events:none}' +
      /* 11/12 (comentario de Agus en el lab): en mobile el patrón cubría solo la parte de abajo (260% del ancho = ~570px de alto en un hero de ~780).
         Ahora cubre todo el hero: se escala por el alto (cover) y queda centrado. El patrón no se puede repetir en vertical sin que se note el corte. */
      '.mobile #hxd::before{background-size:cover;background-position:78% 50%}' +
      /* C (14/12, 2da vuelta): un solo módulo del patrón, gigante (1,6 veces el ancho), con el lomo detrás del chanchito, visible solo alrededor del chanchito: se ven uno o dos recorridos, no una trama */
      'html[data-fon=c] #hxd::before{background:url(../assets/marca/patron-02-tile.png) 12% 20%/160% auto no-repeat;opacity:.22;-webkit-mask-image:radial-gradient(ellipse 45% 75% at 72% 50%,#000 0,#000 45%,transparent 100%);mask-image:radial-gradient(ellipse 45% 75% at 72% 50%,#000 0,#000 45%,transparent 100%)}' +
      'html[data-fon=c] .mobile #hxd::before{background-size:400% auto;background-position:50% 58%;-webkit-mask-image:radial-gradient(ellipse 80% 45% at 50% 64%,#000 0,#000 35%,transparent 100%);mask-image:radial-gradient(ellipse 80% 45% at 50% 64%,#000 0,#000 35%,transparent 100%)}' +
      /* E: todo el hero, piezas gigantes: un módulo a 1,25 veces el ancho: se ve un lomo entero y partes de los vecinos, sin que se lea la repetición */
      'html[data-fon=e] #hxd::before{background:url(../assets/marca/patron-02-tile.png) 70% 30%/125% auto repeat;opacity:.15;-webkit-mask-image:none;mask-image:none}' +
      'html[data-fon=e] .mobile #hxd::before{background-size:auto 105%;background-position:50% 40%}' +
      '#hxd .hxd-in{position:relative;z-index:1}' +
      /* el ícono va sobre la cara, girado para que se vea derecho (la plataforma está acostada y girada 45°) */
      '#hxd .hxd-tile .fc img.lab-ic{position:absolute;left:50%;top:50%;width:58%;height:58%;object-fit:contain;transform:translate(-50%,-50%) rotate(-45deg);pointer-events:none}'
    );
    /* 11/12 (Agus): en mobile la animación va antes del botón (reseñas, claim, bajada, animación, botón) y los tamaños escalan con la pantalla.
       - El bloque de texto deja de ser una caja (display:contents) para poder intercalar la escena entre la bajada y el botón.
       - Textos y botón: tamaño según el ancho de la pantalla (vw), con mínimo y máximo.
       - Escena: todo el ancho si entra; si la pantalla es baja se achica lo justo para que el botón quede en el primer pantallazo.
         (alto libre = pantalla − header de 64 − textos y botón ≈ 69vw − separaciones ≈ 160px). Lo que sobra se reparte arriba y abajo de la escena.
       - Monedas y "+$" más chicos, en proporción a la escena (en desktop la escena mide casi el doble).
       - 11/12 (comentario de Agus en el lab): en mobile reseñas, claim y bajada van centrados (alineados a la izquierda quedaban desparejos).
       - 11/12 (comentario de Agus en el lab): animación un poco más chica (de todo el ancho a 77vw) para agrandar el copy: claim de 7.7 a 8.4vw
         y bajada de 4.1 a 4.6vw. 8.4vw es el tope del claim: medida con Aeonik Bold, la línea "y ahorra hasta un 60%" ocupa 10.58 em
         y más grande ya no entra en una línea con 20px de margen a cada lado. */
    css(
      'html.lab .mobile #hxd .hxd-in{display:flex!important;flex-direction:column;gap:0!important;padding:18px 20px 20px!important;min-height:calc(var(--hvh,100vh) - 64px)!important}' +
      'html.lab .mobile #hxd .hxd-txt{display:contents}' +
      'html.lab .mobile #hxd .hxd-rev{order:1;align-self:center;font-size:clamp(11px,3.2vw,13px)}' +
      'html.lab .mobile #hxd h1.lab-h1{order:2;font-size:clamp(26px,8.4vw,38px)!important;letter-spacing:-.02em!important;margin-top:clamp(10px,3.4vw,16px)!important;text-align:center}' +
      'html.lab #hxd .hxd-sub .lab-fr{white-space:nowrap}html.lab .desktop #hxd .hxd-sub .lab-fr{display:block}' +
      /* mobile: un punto menos de tamaño para que la primera frase entre en una línea y la segunda quede entera abajo */
      'html.lab .mobile #hxd .hxd-sub{order:3;font-size:clamp(14.5px,4.3vw,18px);margin:clamp(8px,2.8vw,14px) 0 40px;max-width:none;text-align:center;text-wrap:balance}' +
      'html.lab .mobile #hxd .hxd-scene{order:4;flex:none;align-self:center;width:min(77vw,400px,calc(var(--hvh,100vh) - 74vw - 160px))!important;max-width:none!important;margin:auto!important}' +
      'html.lab .mobile #hxd .hxd-btn{order:5;flex:none;margin-top:16px!important;height:clamp(50px,14vw,58px);font-size:clamp(16px,4.6vw,19px)}' +
      'html.lab .mobile #hxd .hxd-coin{width:30px;height:30px;font-size:15px}' +
      'html.lab .mobile #hxd .hxd-plus{font-size:15px}'
    );

    /* 11/12 (Agus): en desktop la animación se veía baja. La escena es un cuadrado centrado, pero su peso (chanchito, plataformas grandes
       y etiquetas) está en los dos tercios de abajo: el tercio de arriba casi no tiene nada. Se sube un 9% de su alto para que el peso
       quede más cerca del medio del hero. El globo "Ya ahorraste" sigue alineado con las reseñas (el prototipo lo recalcula). */
    css('html.lab .desktop #hxd .hxd-scene{transform:translateY(-9%)}');
    /* 11/12 (Agus): "un poco más de ancho a la columna del claim y menos a la animación… ¿probamos un 60 / 40?".
       El prototipo reparte 47 / 53 (texto / animación). Con 60 / 40, en el layout de 1280 px la columna del texto pasa de 530 a 677 px
       y la escena de 539 a 451 px de lado (se achica sola: su ancho tope es el de la columna). Con el lugar que gana, el claim sube
       de 50 a 58 px (la línea más ancha, "y ahorra hasta un 60%", mide 10,58 em = 614 px) y la bajada de 19 a 20 px. */
    css('html.lab .desktop #hxd .hxd-in{grid-template-columns:minmax(0,60fr) minmax(0,40fr)!important}' +
      'html.lab .desktop #hxd h1.lab-h1{font-size:58px!important;letter-spacing:-1.9px!important}' +
      'html.lab .desktop #hxd .hxd-sub{font-size:20px;max-width:470px}');

    /* ─── 11/12 (Agus): variante "Calma" de la animación (selector Animación del panel; llega en window.name) ───
       Problema: cada 0,42 s pasaban seis cosas a la vez (salto, plataforma que se enciende y se hunde, etiqueta, moneda, "+$", contador
       que rebota) y nunca descansaba. Qué cambia en Calma (la velocidad se bajó después: VEL, arriba):
       - Tandas de 4 saltos y un respiro de ~1,2 s con el chanchito apoyado (respira una vez). Frena y arranca suave, no en seco.
       - Una moneda por tanda, justo al apoyar para el respiro: entra al chanchito mientras está quieto. Sin "+$" flotando y sin rebote del contador.
       - Solo se nombra la plataforma que pisa; las de atrás quedan más apagadas. La plataforma nueva entra casi acostada (gira un 30%).
       Ganchos del prototipo (squad/_parche.py): __LAB_T deforma el tiempo, __LAB_COIN decide las monedas, __LAB_GIRO el giro de entrada. */
    var CALMA = /(^|;)anim=calma(;|$)/.test(window.name || '');
    /* 11/12 (Agus, dos comentarios: "un poquito más lento" y "no siento que bajaste la velocidad", mirando Actual):
       las dos animaciones van más lento que el prototipo (ver VEL: primero 80%, después 72%). Con el salto van el giro de las
       plataformas, el chanchito y el vuelo de la moneda (gancho __LAB_VEL en _parche.py). */
    var VEL = .72;   /* 11/12, tercer ajuste de Agus ("bajale apenas más"): de .8 a .72; cada salto dura 0,58 s (en el prototipo, 0,42 s) */
    window.__LAB_VEL = VEL;
    /* ─── 11/12 (Agus): subversión "moneda del cartel" (mon=cartel en window.name) ───
       Idea de Agus para que la animación compita menos con el claim: la moneda ya no salta desde la plataforma (recorrido largo, con
       arco y 2 vueltas y media) sino que sale de la punta del cartel "Ya ahorraste" y cae a la ranura del chanchito, que está ahí nomás.
       Recorrido corto y casi recto, moneda más chica, un cuarto de giro (entra de canto) y aparece y se va con un fundido.
       En esta subversión la calco del chanchito lleva solo el isotipo (ver calcoMat). El resto de la animación no cambia. */
    var SUTIL = /(^|;)mon=cartel(;|$)/.test(window.name || '');
    /* 14/12 (Ignacio): cómo se muestra el nombre de la categoría (cat= en window.name).
       a = grabado en la cara de la plataforma, bajo el ícono, visible solo cuando está encendida;
       b = globo que sale de la plataforma al caer el chanchito, sube y se desvanece en menos de un segundo. */
    var CATM = (/(^|;)cat=(a|b)(;|$)/.exec(window.name || '') || [0, 0, 'a'])[2];   /* 14/12: queda la A (Ignacio) */
    if (CATM === 'a') css('#hxd .lab-lb{display:none!important}' +
      '#hxd .hxd-tile .fc .lab-nm{position:absolute;left:7%;right:7%;bottom:8%;text-align:center;color:#fff;font:700 21px/1.02 Aeonik,Poppins,system-ui,sans-serif;letter-spacing:-.3px;white-space:normal;text-wrap:balance;opacity:1;pointer-events:none}' +
      '');
    else css('#hxd .lab-lb{top:34px!important}' +
      '#hxd .lab-lb b,#hxd .lab-lb.on b{transition:none!important;opacity:0;transform:none}' +
      '#hxd .lab-lb.on b{animation:lab-up .9s cubic-bezier(.2,.8,.3,1) forwards}' +
      '@keyframes lab-up{0%{opacity:0;transform:translateY(10px) scale(.7)}18%{opacity:1;transform:translateY(0) scale(1)}65%{opacity:1;transform:translateY(-16px)}100%{opacity:0;transform:translateY(-30px)}}' +
      '@media (prefers-reduced-motion:reduce){#hxd .lab-lb.on b{animation:none;opacity:1}}');
    if (SUTIL) {
      de.classList.add('lab-mon');
      css('html.lab-mon #hxd .hxd-coin{font-size:0!important}' +   /* tan chica el signo $ no se lee: queda el disco */
        /* el nombre de la categoría: aparece con el mismo golpecito de siempre y se va con un fundido suave (0,3 s), sin rebote */
        'html.lab-mon #hxd .lab-lb b{transform:scale(.94);transition:opacity .3s ease,transform .3s ease}' +
        'html.lab-mon #hxd .lab-lb.on b{transform:none;transition:transform .18s cubic-bezier(.3,1.6,.5,1),opacity .12s}' +
        '@media (prefers-reduced-motion:reduce){html.lab-mon #hxd .lab-lb b,html.lab-mon #hxd .lab-lb.on b{transition:none}}');
      window.__LAB_MON = function (c, sc, sv, KA, kxy, fin, tx, ty) {
        if (!sv || !sv.offsetWidth) return false;
        var t0 = performance.now(), D = 480 / VEL, K = .62;   /* K: tamaño (la moneda del prototipo mide 40 px) */
        (function fly(now) {
          var u = Math.min(1, Math.max(0, (now - t0) / D)), k = kxy(), sl = KA.slot && KA.slot();
          /* sale de la punta del globo (abajo a la izquierda del cartel) y termina en la ranura; las dos se leen en cada cuadro porque el chanchito salta */
          var x0 = sv.offsetLeft + 30 - 20, y0 = sv.offsetTop + sv.offsetHeight + 2 - 20, ex = sl ? k[0] + sl.x - 20 : tx, ey = sl ? k[1] + sl.y - 20 : ty;
          var v = u * u * (3 - 2 * u), px = x0 + (ex - x0) * v, py = y0 + (ey - y0) * v - Math.sin(Math.PI * v) * 6;
          var sx = Math.max(.14, Math.cos(u * Math.PI / 2));
          c.style.transform = 'translate(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px) scale(' + (sx * K).toFixed(3) + ',' + K + ')';
          c.style.opacity = (u < .2 ? u / .2 : u > .85 ? (1 - u) / .15 : 1).toFixed(2);
          if (u < 1) requestAnimationFrame(fly); else fin();
        })(t0);
        return true;
      };
    }
    if (!CALMA) window.__LAB_T = function (u) { return u * VEL; };
    if (CALMA) {
      de.classList.add('lab-calma');
      var PER = 420;                 /* ms por salto en el prototipo */
      var J = 4;                     /* saltos por tanda */
      var H = 2.3;                   /* respiro, en pulsos (2,3 × 420 ms / VEL ≈ 1,2 s) */
      var RA = .1;                   /* tramo de animación en el que frena (y en el que vuelve a arrancar), en pulsos */
      var HOLD = .115;               /* en qué punto del pulso descansa: recién apoyado, con la plataforma siguiente ya visible */
      var A0 = HOLD + RA, FULL = J - 2 * RA, PERIODO = FULL + 4 * RA + H, quieto = null;
      window.__LAB_T = function (u) {
        u *= VEL;
        var n = Math.floor(u / PERIODO), x = u - n * PERIODO, a, r = false, q;
        if (x < FULL) a = A0 + x;                                                                    /* a velocidad normal */
        else if (x < FULL + 2 * RA) { q = (x - FULL) / (2 * RA); a = A0 + FULL + RA * (2 * q - q * q); }   /* frena */
        else if (x < FULL + 2 * RA + H) { a = HOLD + J; r = true; }                                    /* respiro */
        else { q = (x - FULL - 2 * RA - H) / (2 * RA); a = HOLD + J + RA * q * q; }                    /* arranca */
        if (r !== quieto) { quieto = r; var hx = document.getElementById('hxd'); if (hx) hx.classList.toggle('lab-rest', r); }
        return n * J + a;
      };
      window.__LAB_COIN = function (k) { return k > 0 && k % J === 0; };
      window.__LAB_GIRO = .3;
      css(
        'html.lab-calma #hxd .hxd-plus{display:none!important}' +
        'html.lab-calma #hxd .hxd-save.pop{animation:none!important}' +
        'html.lab-calma #hxd .hxd-st.lab-atras .hxd-tile{filter:saturate(.55) opacity(.8)!important}' +
        /* el chanchito respira una vez durante el respiro (dura lo mismo); el punto fijo son las pezuñas */
        '@keyframes lab-resp{0%,100%{transform:none}50%{transform:scale(.992,1.022)}}' +
        'html.lab-calma #hxd.lab-rest .hxd-kid canvas{transform-origin:55% 94.8%;animation:lab-resp ' + Math.round(H * PER / VEL) + 'ms ease-in-out 1}' +
        '@media (prefers-reduced-motion:reduce){html.lab-calma #hxd.lab-rest .hxd-kid canvas{animation:none}}'
      );
    }

    /* 11/12 (Agus): toda la escena sin el contorno violeta oscuro del prototipo (era el estilo del chanchito ilustrado):
       plataformas de cara blanca y costado de color, como las tarjetas del catálogo, y etiquetas blancas con texto violeta de marca.
       Se conserva el apretón de la plataforma al pisarla (--pr) y la sombra. */
    (function () {
      var k = '(1 - var(--pr,0)*.42)', sh = [];
      for (var q = 1; q <= 24; q++) sh.push('calc(' + q + 'px*' + k + ') calc(' + q + 'px*' + k + ') 0 var(--sd,#B6B6E4)');
      sh.push('calc(30px - var(--pr,0)*8px) calc(34px - var(--pr,0)*8px) 26px rgba(10,10,60,.3)');
      css('html.lab body #hxd .hxd-tile i{border:0!important}' +
        'html.lab body #hxd .hxd-tile i.fc.fc{background-color:transparent!important;box-shadow:' + sh.join(',') + '!important}');
    })();

    /* ─── 11/12 (Agus): el chanchito, acorde a la marca y a los íconos del catálogo ───
       El del prototipo es ilustrado: sombreado plano en 3 tonos y contorno violeta oscuro (estilo Duolingo).
       Acá es el mismo modelo y el mismo salto, pero con volumen suave y brillo, como los emojis 3D del manual y los íconos
       del catálogo (mismo material que usa el squad para el chanchito del resto de la landing), sin contorno,
       con brillo en los ojos y una calcomanía de Lank pegada en el costado (logo completo blanco + amarillo del manual).
       El movimiento es el de squad/hxd-pig.js, sin cambios. Si algo falla al armarlo, queda el chanchito del prototipo. */
    var BRILLO = [[.9273, 1.2981, .3929, .807, .339, .483], [.9456, 1.3116, -.3528, .807, .339, -.483]]; /* centro y normal del brillo de cada ojo */
    var kidSquad = null;
    function kidLab(host) {
      var alt = null, mine = null;
      try { mine = chancho(host, function () { try { if (kidSquad) alt = kidSquad(host); } catch (e) {} }); } catch (e) { if (kidSquad) alt = kidSquad(host); }
      return {
        pose: function (p, now) { var k = alt || mine; if (k) k.pose(p, now); },
        smile: function () { var k = alt || mine; if (k && k.smile) k.smile(); },
        slot: function () { var k = alt || mine; return k && k.slot ? k.slot() : null; }
      };
    }
    /* 14/12 (Ignacio): pig=ilus en window.name deja el chanchito ilustrado del prototipo (hxd-pig.js) en vez del 3D; todo lo demás igual */
    var ILUS = /(^|;)pig=ilus(;|$)/.test(window.name || '');
    if (!ILUS) try {
      Object.defineProperty(window, '__HXD_KID', { configurable: true, enumerable: true,
        get: function () { return kidLab; }, set: function (v) { if (v !== kidLab) kidSquad = v; } });
    } catch (e) {}

    function chancho(host, falla) {
      function glbB64() { var s = ''; [].some.call(document.scripts, function (x) { var t = x.textContent, i = t.indexOf("var PIG_GLB='"); if (i < 0) return false; s = t.slice(i + 13, t.indexOf("'", i + 13)); return true; }); return s; }
      function glbGroup(T, b64) {
        var bin = atob(b64), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
        var dv = new DataView(u8.buffer), jl = dv.getUint32(12, true), js = JSON.parse(new TextDecoder().decode(u8.subarray(20, 20 + jl))), bo = 20 + jl + 8;
        function acc(q) { var a = js.accessors[q], bv = js.bufferViews[a.bufferView], off = bo + (bv.byteOffset || 0) + (a.byteOffset || 0), n = a.count * (a.type === 'VEC3' ? 3 : 1);
          return a.componentType === 5126 ? new Float32Array(u8.buffer.slice(off, off + n * 4)) : a.componentType === 5125 ? new Uint32Array(u8.buffer.slice(off, off + n * 4)) : new Uint16Array(u8.buffer.slice(off, off + n * 2)); }
        var out = {}; js.meshes.forEach(function (m) { var pr = m.primitives[0], g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(acc(pr.attributes.POSITION), 3));
          g.setAttribute('normal', new T.BufferAttribute(acc(pr.attributes.NORMAL), 3)); g.setIndex(new T.BufferAttribute(acc(pr.indices), 1)); out[m.name] = g; }); return out;
      }
      function sm(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
      function kf(K, f) { for (var i = 0; i < K.length - 1; i++) { if (f >= K[i][0] && f <= K[i + 1][0]) { var u = (f - K[i][0]) / (K[i + 1][0] - K[i][0]); u = u * u * (3 - 2 * u); return K[i][1] + (K[i + 1][1] - K[i][1]) * u; } } return K[0][1]; }
      var PITCH = [[0, .2], [.08, .3], [.3, .06], [.52, -.2], [.6, -.2], [.72, 0], [.88, .06], [1, .2]];
      var FRONT = [[0, .55], [.08, .6], [.3, .3], [.5, .75], [.58, .4], [.7, 0], [.86, -.12], [.95, .35], [1, .55]];
      var HIND = [[0, -.35], [.08, -.75], [.3, -.8], [.46, -.2], [.58, .3], [.72, .12], [.88, .35], [1, -.35]];
      var LEGS = [[.52, .5, 1], [.52, -.5, 1], [-.58, .5, 0], [-.58, -.5, 0]], HIP = .36, LL = .36;

      host.innerHTML = '<div style="width:100%;aspect-ratio:1/1.65"></div>';
      var cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;left:-50%;top:-35%;width:200%;height:135%;display:block'; host.appendChild(cv);
      var S = null, loading = false, roto = false, popT = 0;
      function load() {
        if (S || loading || roto) return; loading = true;
        function go() { try { init(); if (!S) throw new Error('sin modelo'); } catch (e) { roto = true; console.warn('chanchito del lab', e); falla(); } }
        if (window.THREE) return go();
        var sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js'; sc.onload = go; sc.onerror = function () { roto = true; falla(); }; document.head.appendChild(sc);
      }
      function init() {
        var T = window.THREE, b = glbB64(); if (!b) return; var G = glbGroup(T, b);
        var R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.NoToneMapping;
        var scene = new T.Scene(), cam = new T.OrthographicCamera(0, 1, 0, -1, -5000, 5000); cam.position.z = 1000;
        /* luces y entorno del chanchito "emoji 3D" del squad (pig3dInit, 03/12): plástico suave, brillo amplio y borde iluminado */
        var env = new T.Scene(); env.background = new T.Color(0x2a2470);
        function box(c, i, x, y, z, w, h) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); }
        box(0xffffff, 3, -4, 6, 5, 8, 6); box(0xff5aa0, 1.6, 7, -1, -2, 5, 8); box(0x8f7bff, .8, 0, -7, 2, 12, 4); box(0xffffff, 1, 2, 2, 8, 6, 4);
        var pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(env, .04).texture;
        scene.add(new T.HemisphereLight(0xffffff, 0xC0307A, 1.05));
        var key = new T.DirectionalLight(0xffffff, 1.6); key.position.set(-.7, 1, .8); scene.add(key);
        var rim = new T.DirectionalLight(0xff4f8f, 1.5); rim.position.set(1, -.2, -.5); scene.add(rim);
        var pink = new T.MeshPhysicalMaterial({ color: 0xF58CA0, roughness: .5, metalness: 0, clearcoat: .55, clearcoatRoughness: .38, sheen: .6, sheenRoughness: .5, sheenColor: new T.Color(0xFFD2DC), envMapIntensity: .9 });
        var eye = new T.MeshBasicMaterial({ color: 0x160E2C }), slot = new T.MeshStandardMaterial({ color: 0x14081f, roughness: 1 });
        var body = G.Cuerpo, pos = body.attributes.position, nor = body.attributes.normal, P0 = pos.array.slice(), N0 = nor.array.slice();
        var LV = [[], [], [], []];
        for (var i = 0; i < pos.count; i++) { var x = P0[i * 3], y = P0[i * 3 + 1], z = P0[i * 3 + 2]; if (y > .44) continue;
          for (var l = 0; l < 4; l++) { var dx = x - LEGS[l][0], dz = z - LEGS[l][1], d = Math.sqrt(dx * dx + dz * dz); if (d < .38) { var w = (1 - sm(.1, .42, y)) * (1 - sm(.26, .38, d)); if (w > .001) LV[l].push(i, w); } } }
        var root = new T.Group(), yaw = new T.Group(), pv = new T.Group(), inner = new T.Group();
        root.add(yaw); yaw.add(pv); pv.add(inner); pv.position.y = HIP; inner.position.y = -HIP; yaw.rotation.y = -.95; root.rotation.x = .36;
        var mb = new T.Mesh(body, pink); mb.frustumCulled = false; inner.add(mb);
        if (G.Ojos) {
          inner.add(new T.Mesh(G.Ojos, eye));
          var hm = new T.MeshBasicMaterial({ color: 0xffffff });
          BRILLO.forEach(function (e) { var m = new T.Mesh(new T.CircleGeometry(.0204, 20), hm); m.position.set(e[0], e[1], e[2]); m.lookAt(e[0] + e[3], e[1] + e[4], e[2] + e[5]); inner.add(m); });
        }
        var smh = null, sc0 = null; if (G.Ranura) { smh = new T.Mesh(G.Ranura, slot); inner.add(smh); G.Ranura.computeBoundingBox(); sc0 = G.Ranura.boundingBox.getCenter(new T.Vector3()); }
        var nm = new T.MeshBasicMaterial({ color: 0x7A2A4C }); [.11, -.11].forEach(function (z) { var m = new T.Mesh(new T.CircleGeometry(1, 24), nm); m.rotation.y = Math.PI / 2; m.scale.set(.048, .07, 1); m.position.set(1.3, .9, z); inner.add(m); });
        /* 14/12 (Ignacio): el chanchito va sin la calcomanía de Lank en el anca. Con log=1 (toggle del panel) lleva solo el isotipo como detalle */
        if (/(^|;)log=1(;|$)/.test(window.name || '')) { try { var dM = calcoMat(T, R, 'det'); inner.add(sticker(T, R, false, dM)); inner.add(sticker(T, R, true, dM)); } catch (e) { console.warn('isotipo', e); } }
        scene.add(root);
        S = { sm: smh, sc0: sc0, T: T, R: R, scene: scene, cam: cam, root: root, pv: pv, pos: pos, nor: nor, P0: P0, N0: N0, LV: LV, w: 0, h: 0, dpr: 0 };
      }
      function legs(A) {
        var p = S.pos.array, n = S.nor.array, P0 = S.P0, N0 = S.N0;
        for (var l = 0; l < 4; l++) { var a = A[l], L = S.LV[l], cx = LEGS[l][0];
          for (var j = 0; j < L.length; j += 2) { var i = L[j], w = L[j + 1], aa = a * w, c = Math.cos(aa), s = Math.sin(aa), k = i * 3;
            var x = P0[k] - cx, y = P0[k + 1] - HIP; p[k] = cx + x * c - y * s; p[k + 1] = HIP + x * s + y * c;
            var nx = N0[k], ny = N0[k + 1]; n[k] = nx * c - ny * s; n[k + 1] = nx * s + ny * c; } }
        S.pos.needsUpdate = true; S.nor.needsUpdate = true;
      }
      function footY(cx, a, th) { var fx = cx + LL * Math.sin(a), fy = HIP - LL * Math.cos(a), x = fx, y = fy - HIP; return HIP + x * Math.sin(th) + y * Math.cos(th); }
      return {
        smile: function () { popT = performance.now(); },
        slot: function () { if (!S || !S.sm || !S.w) return null; var v = S.sc0.clone().applyMatrix4(S.sm.matrixWorld); return { x: v.x - S.w * .5, y: -v.y - S.h * .35 }; },
        pose: function (p, now) {
          if (!S) { load(); return; }
          var W = host.clientWidth, H = Math.round(W * 1.65), dpr = Math.min(2, window.devicePixelRatio || 1); if (!W) return;
          var CW = W * 2, CH = Math.round(H * 1.35); if (S.w !== W || S.h !== H || S.dpr !== dpr) { S.w = W; S.h = H; S.dpr = dpr; S.R.setPixelRatio(dpr); S.R.setSize(CW, CH, false); S.cam.right = CW; S.cam.bottom = -CH; S.cam.updateProjectionMatrix(); }
          var t = 2 * (p + .3), f0 = ((t % 1) + 1) % 1;
          function rm(f) { f = ((f % 1) + 1) % 1; if (f >= .58 && f < .76) f = .58 + (f - .58) / .18 * .5; else { var fa2 = f < .58 ? f + 1 : f; f = .08 + (fa2 - .76) / .82 * .5; } return ((f % 1) + 1) % 1; }
          var f = rm(f0), th = kf(PITCH, f) * .55 - .1;
          var FA = kf(FRONT, f) * 1.2, HA = kf(HIND, f) * 1.2, A = [FA, FA, HA, HA]; legs(A);
          var g = Math.max(-footY(LEGS[0][0], FA, th), -footY(LEGS[2][0], HA, th));
          var air = f > .08 && f < .58 ? Math.sin(Math.PI * (f - .08) / .5) : 0, hop = g + air * .95;
          var sq = f > .58 && f < .76 ? Math.sin(Math.PI * (f - .58) / .18) : 0, pop = Math.max(0, 1 - (now - popT) / 320);
          S.pv.position.y = HIP + hop; S.pv.rotation.z = th; S.pv.rotation.x = 0; S.pv.scale.set((1 + sq * .03 + pop * .05) * (1 + air * .08), (1 - sq * .05 + pop * .06) * (1 - air * .03), 1 + sq * .03 + pop * .05);
          var s = W * .32; S.root.scale.setScalar(s); S.root.position.set(W * .5 + W * .6, -(H * .35 + H * .93), 0);
          S.R.render(S.scene, S.cam);
        }
      };
    }

    /* 14/12 (Ignacio): vuelven las plataformas de color del prototipo (cara con degradé y costado más oscuro que se aprieta al pisarla),
       con íconos lineales blancos inspirados en los emojis del catálogo que eligió Agus. */
    /* íconos lineales (trazo blanco 6, puntas redondeadas) inspirados en los emojis del catálogo; mismo orden que CATS */
    /* 14/12 (10, Ignacio): bienestar = corazón con pulso, software = ventana con código, deportes = trofeo (antes: persona meditando, disquete y pelota que parecía una rueda) */
    var IC = {
      series: '<path d="M33 46h34l-5 28H38z"/><path d="M45 46l1.5 28M55 46l-1.5 28"/><path d="M31 46c-4-7 3-13 9-10 1-7 10-9 14-3 4-5 13-3 13 4 6 0 8 6 4 9"/>',
      musica: '<path d="M42 66V33l28-6v33"/><path d="M42 41l28-6"/><circle cx="35" cy="66" r="7"/><circle cx="63" cy="60" r="7"/>',
      deportes: '<path d="M36 28h28v12a14 14 0 0 1-28 0z"/><path d="M36 32h-7a8 8 0 0 0 8 12M64 32h7a8 8 0 0 1-8 12M50 54v10M40 72h20M43 64h14"/>',
      ia: '<rect x="29" y="38" width="42" height="32" rx="9"/><path d="M50 38v-7"/><circle cx="50" cy="27" r="3"/><circle cx="41" cy="52" r="3.5"/><circle cx="59" cy="52" r="3.5"/><path d="M43 62h14M29 49h-4v10h4M71 49h4v10h-4"/>',
      software: '<rect x="25" y="29" width="50" height="42" rx="7"/><path d="M25 40h50"/><path d="M44 50l-7 6 7 6M56 50l7 6-7 6"/>',
      diseno: '<path d="M50 26c-14 0-25 10-25 23 0 12 10 22 22 22 4 0 6-2 6-5s-3-4-3-7 2-5 5-5h6c8 0 14-5 14-12 0-9-11-16-25-16z"/><circle cx="38" cy="45" r="2.5"/><circle cx="48" cy="36" r="2.5"/><circle cx="61" cy="38" r="2.5"/><circle cx="38" cy="57" r="2.5"/>',
      educacion: '<path d="M23 43l27-12 27 12-27 12z"/><path d="M36 49v12c8 6 20 6 28 0V49M77 43v14"/>',
      vpn: '<rect x="32" y="46" width="36" height="28" rx="6"/><path d="M39 46v-8a11 11 0 0 1 22 0v8M50 56v8"/>',
      bienestar: '<path d="M50 72S28 59 28 43a11 11 0 0 1 22-3 11 11 0 0 1 22 3c0 16-22 29-22 29z"/><path d="M34 50h8l4-7 6 14 4-7h10"/>',
      noticias: '<path d="M28 30h34v40a4 4 0 0 1-4 4H31"/><path d="M62 42h9v28a4 4 0 0 1-8 0M28 30v40a4 4 0 0 0 3 4"/><path d="M36 40h18M36 49h18M36 58h18M36 66h11"/>'
    };
    /* 14/12 (8, Ignacio): colores de marca (brandlank.lovable.app): naranja #FF7555/#F5663F, amarillo #FFCD2C/#FFA900, violeta secundario #7C7CD9/#6666CC (el violeta principal se pierde sobre el fondo); el costado, un tono más oscuro. Se alternan para que dos seguidas no repitan. */
    var COL = {series:['#FF7555','#F5663F','#C9431F'],musica:['#7C7CD9','#6666CC','#34348F'],deportes:['#FFCD2C','#FFA900','#D08A00'],ia:['#FF7555','#F5663F','#C9431F'],software:['#7C7CD9','#6666CC','#34348F'],diseno:['#FFCD2C','#FFA900','#D08A00'],educacion:['#FF7555','#F5663F','#C9431F'],vpn:['#7C7CD9','#6666CC','#34348F'],bienestar:['#FFCD2C','#FFA900','#D08A00'],noticias:['#7C7CD9','#6666CC','#34348F']};
    /* 14/12 (Ignacio): CTAs sin borde/sombra de abajo, también al hacer clic */
    css('html[data-hero] body :is(button[data-go],a[data-go],.hx-btn,.h2x-btn,.b2-cta,.btn-rect-o,.plx-btn,.btn-cat),html body :is(button[data-go],a[data-go],.hx-btn,.h2x-btn,.b2-cta,.btn-rect-o,.plx-btn,.btn-cat){box-shadow:none!important;border-bottom-width:0!important}html[data-hero] body :is(button[data-go],a[data-go],.hx-btn,.h2x-btn,.b2-cta,.btn-rect-o,.plx-btn,.btn-cat):active{box-shadow:none!important;transform:none!important}');
    /* 14/12 (Ignacio): con el chanchito ilustrado (pig=ilus) las plataformas van planas como el chanchito: cara de un solo color, sin degradé ni brillo, costado plano y sombra sin desenfoque */
    var PLANO = /(^|;)pig=ilus(;|$)/.test(window.name || '');
    if (PLANO) css('html.lab body #hxd .hxd-tile i.fc.fc{box-shadow:' + (function(){var k='(1 - var(--pr,0)*.42)',s=[];for(var q=1;q<=24;q++)s.push('calc('+q+'px*'+k+') calc('+q+'px*'+k+') 0 var(--sd,#B6B6E4)');s.push('calc(30px - var(--pr,0)*8px) calc(30px - var(--pr,0)*8px) 0 rgba(20,16,90,.22)');return s.join(',')})() + '!important}');
    function caraIc(id){var c=COL[id];if(PLANO)return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="'+c[1]+'"/><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"'+(CATM === 'a' ? ' transform="translate(50 36) scale(.62) translate(-50 -50)"' : '')+'>'+IC[id]+'</g></svg>';return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="url(#g)"/><rect width="100" height="100" rx="24" fill="url(#h)"/><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"'+(CATM === 'a' ? ' transform="translate(50 36) scale(.62) translate(-50 -50)"' : '')+'>'+IC[id]+'</g></svg>'}
    var CARAS = {}; CATS.forEach(function (c) { CARAS[c[0]] = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(caraIc(c[0])) + '")'; });
    CATS.forEach(function (c) { new Image().src = src(c); });
    /* 14/12 (3, Ignacio): con el Chanchito 3D las plataformas vuelven a ser blancas, con los emojis 3D de categoría de la landing (assets/emoji3d) y sin texto.
       Cuando el chanchito la pisa, la plataforma se pinta del color de la categoría (cara y costado) y queda así hasta que sale de escena.
       Solo categorías con emoji 3D (sin Deportes ni Noticias por ahora). */
    var W3D = !PLANO;
    var E3 = {series:'tv',musica:'musica',ia:'ia',software:'software',diseno:'diseno',educacion:'educacion',vpn:'vpn',bienestar:'bienestar',deportes:'deportes',noticias:'noticias'};
    function suave(h) { var n = parseInt(h.slice(1), 16), m = function (v) { return Math.round(v * .38 + 255 * .62); }; return 'rgb(' + m(n >> 16) + ',' + m((n >> 8) & 255) + ',' + m(n & 255) + ')'; }   /* color de la categoría al 38% sobre blanco */
    var C3 = CATS.filter(function (c) { return E3[c[0]]; });
    /* 14/12 (7, Ignacio): til=lin en window.name: plataformas circulares a todo color con los íconos lineales blancos (como las de color de antes).
       Mismo comportamiento: se aprietan al pisarlas y el nombre aparece en la última pisada. */
    var LIN = /(^|;)til=lin(;|$)/.test(window.name || '');
    function circIc(id) { var c = COL[id]; return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><circle cx="50" cy="50" r="50" fill="url(#g)"/><circle cx="50" cy="50" r="50" fill="url(#h)"/><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-45 50 50) translate(50 50) scale(.8) translate(-50 -50)">' + IC[id] + '</g></svg>') + '")'; }
    var CIRC = {}; if (LIN) CATS.forEach(function (c) { CIRC[c[0]] = circIc(c[0]); });
    if (W3D) {
      C3.forEach(function (c) { new Image().src = '../assets/emoji3d/' + E3[c[0]] + '.png'; });
      /* 14/12 (4, Ignacio): plataformas circulares (como los puntos del mapa de más abajo), cara siempre blanca; el emoji arranca en gris y al pisar
         se pone en color, igual que el costado (el contorno de abajo), que toma el color de la categoría. Nombre debajo del círculo. */
      if (LIN) css('html.lab body #hxd .hxd-tile i.fc.fc.fc{background-color:transparent!important;background-image:var(--bi)!important;background-size:100% 100%!important}html.lab body #hxd .lab-on i.fc.fc.fc{background-color:transparent!important}#hxd .hxd-tile .fc img.lab-e3{display:none!important}');
      css('html.lab body #hxd .hxd-tile i{border-radius:50%!important}' +
        'html.lab body #hxd .hxd-tile i.fc.fc{background:#fff!important;transition:background-color .3s ease}' +
        'html.lab body #hxd .lab-on i.fc.fc{background:var(--ct)!important}' +
        '#hxd .hxd-tile .fc .lab-n3{display:none!important}' +
        '#hxd .lab-l3{position:absolute;left:0;top:0;z-index:4;pointer-events:none;white-space:nowrap;color:#fff;font:700 20px/1 Aeonik,Poppins,system-ui,sans-serif;letter-spacing:-.2px;text-shadow:0 2px 8px rgba(20,16,90,.35);will-change:transform,opacity;transition:opacity .35s ease}' +
        'html.lab .mobile #hxd .lab-l3{font-size:15px}' +
        '#hxd .hxd-tile .fc .lab-w3{position:absolute;inset:0;transform:rotate(-45deg);pointer-events:none}' +
        '#hxd .hxd-tile .fc img.lab-e3{position:absolute;left:19%;top:19%;width:62%;height:62%;object-fit:contain;filter:grayscale(1) brightness(1.06) opacity(.75);transition:filter .3s ease}' +
        '#hxd .lab-on .fc img.lab-e3{filter:drop-shadow(0 5px 6px rgba(20,16,90,.2))}' +
        '#hxd .hxd-tile .fc .lab-n3{position:absolute;left:50%;top:calc(100% + 40px);transform:translateX(-50%);white-space:nowrap;color:#fff;font:700 22px/1 Aeonik,Poppins,system-ui,sans-serif;letter-spacing:-.2px;text-shadow:0 2px 8px rgba(20,16,90,.35)}' +
        'html.lab .mobile #hxd .hxd-tile .fc .lab-n3{font-size:17px;top:calc(100% + 30px)}' +
        '#hxd .hxd-tile .fc .lab-nm{display:none!important}');
      /* el nombre va fuera de la perspectiva: una etiqueta por plataforma en #hxd, centrada debajo del círculo (con su costado) y con la misma opacidad */
      var LBS = [], ULT = null;   /* ULT: la última plataforma que pisó el chanchito */
      (function loop() {
        var hx = document.getElementById('hxd'), hr = hx && hx.getBoundingClientRect();
        if (hx && !hx._pos) { hx._pos = 1; if (getComputedStyle(hx).position === 'static') hx.style.position = 'relative'; }
        LBS = LBS.filter(function (o) { if (o.card.isConnected && o.card.querySelector('img.lab-e3')) return true; o.el.remove(); return false; });
        if (hx) [].forEach.call(hx.querySelectorAll('img.lab-e3'), function (im) {
          var fc = im.closest('.fc'), card = fc; while (card && card !== document.body && !card.style.getPropertyValue('--cs')) card = card.parentNode;
          if (!fc || !card || card === document.body) return;
          var pr = parseFloat(getComputedStyle(fc).getPropertyValue('--pr')) || 0;
          if (!card.classList.contains('lab-on') && pr > .12) { card.classList.add('lab-on'); card.style.setProperty('--sd', card.style.getPropertyValue('--cs')); ULT = card; }
          var o = null; for (var i = 0; i < LBS.length; i++) if (LBS[i].card === card) o = LBS[i];
          if (!o) { o = { card: card, el: document.createElement('span') }; o.el.className = 'lab-l3'; hx.appendChild(o.el); LBS.push(o); }
          var nm = card.getAttribute('data-nm') || ''; if (o.el.textContent !== nm) o.el.textContent = nm;
          /* 14/12 (6, Ignacio): el nombre aparece recién cuando el chanchito pisa la plataforma y se apaga cuando pisa la siguiente */
          o.gone = !(card === ULT && card.classList.contains('lab-on'));
          var rr = fc.getBoundingClientRect(), op = 1, e = fc; while (e && e !== hx) { op *= parseFloat(getComputedStyle(e).opacity) || 0; e = e.parentElement; }
          var mob = !!document.querySelector('.mobile'), x = rr.left + rr.width / 2 - hr.left, y = rr.bottom - hr.top + (mob ? 12 : 20);
          o.el.style.opacity = rr.width && !o.gone ? op : 0; o.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translateX(-50%)';
        });
        requestAnimationFrame(loop);
      })();
    }
    window.__LAB_CAT = function (card, k) {
      if (W3D) {
        var n3 = ((k % C3.length) + C3.length) % C3.length, c3 = C3[n3];
        if (card.getAttribute('data-n') !== String(n3)) card.classList.remove('lab-on');
        card.setAttribute('data-n', n3);
        [].forEach.call(card.querySelectorAll('i'), function (x) { x.style.backgroundImage = 'none'; });
        card.setAttribute('data-nm', c3[1]); card.style.setProperty('--ct', suave(COL[c3[0]][1]));
        card.style.setProperty('--cf', COL[c3[0]][1]); card.style.setProperty('--cs', COL[c3[0]][1]);
        card.style.setProperty('--sd', card.classList.contains('lab-on') ? COL[c3[0]][1] : '#CFCFF0');
        if (LIN) { card.style.setProperty('--bi', CIRC[c3[0]]); card.style.setProperty('--cs', COL[c3[0]][2]); card.style.setProperty('--sd', COL[c3[0]][2]); }
        var f3 = card.querySelector('.fc'); if (!f3) return;
        [].forEach.call(f3.querySelectorAll('.lab-nm,img.lab-ic'), function (x) { x.remove(); });
        var w3 = f3.querySelector('.lab-w3'); if (!w3) { w3 = document.createElement('span'); w3.className = 'lab-w3'; w3.innerHTML = '<img class="lab-e3" alt=""><b class="lab-n3"></b>'; f3.appendChild(w3); }
        var e3 = w3.querySelector('img.lab-e3'), n3e = w3.querySelector('.lab-n3'); if (n3e.textContent !== c3[1]) n3e.textContent = c3[1];
        var s3 = '../assets/emoji3d/' + E3[c3[0]] + '.png'; if (e3.getAttribute('src') !== s3) e3.setAttribute('src', s3);
        return;
      }
      var N = CATS.length, n = ((k % N) + N) % N, c = CATS[n];
      card.setAttribute('data-n', n);
      [].forEach.call(card.querySelectorAll('i'), function (x) { x.style.backgroundImage = CARAS[c[0]]; });
      card.style.setProperty('--sd', COL[c[0]][2]);
      var fc = card.querySelector('.fc'); if (!fc) return;
      var im = fc.querySelector('img.lab-ic');
      if (im) im.remove();
      if (CATM === 'a') { var nm = fc.querySelector('.lab-nm'); if (!nm) { nm = document.createElement('b'); nm.className = 'lab-nm'; fc.appendChild(nm); } if (nm.textContent !== c[1]) nm.textContent = c[1]; }
      return; /* 14/12: sin el emoji del catálogo, el ícono va en la cara */
      if (im.getAttribute('src') !== src(c)) im.setAttribute('src', src(c));
    };
    ready(function () {
      var S = document.getElementById('hxd'); if (!S) return;
      var h0 = S.querySelector('h1'), sc = S.querySelector('.hxd-scene');
      bajada(S.querySelector('.hxd-sub'));
      if (h0) {
        var h = document.createElement('h1'); h.className = 'lab-h1';
        h.innerHTML = 'Comparte el costo<br>de suscripciones<br>y ahorra <em>hasta un 60%</em>';
        h0.parentNode.insertBefore(h, h0.nextSibling);   /* después del original: el prototipo sigue encontrando el suyo primero */
      }
      if (!sc) return;
      var sts = [].slice.call(S.querySelectorAll('.hxd-st'));
      sts.forEach(function (st) {
        var l = document.createElement('span'); l.className = 'lab-lb'; l.innerHTML = '<b></b>';
        st.appendChild(l); st._lb = l; st._b = l.firstChild; st._n = null; st._on = false;
      });
      (function loop() {
        var Z = sc.clientWidth || 530, g = Math.max(.8, Math.min(1.25, Z / 470));
        /* Calma y "moneda del cartel": el nombre se ve solo en la plataforma que pisa, que es la encendida más grande (las ya pisadas se alejan y se achican).
           11/12 (Agus): en "moneda del cartel" el nombre se va apenas el chanchito pisa la siguiente, así no queda durante toda la rotación. */
        var actual = null, smax = 0, SOLO = CALMA || SUTIL;
        if (SOLO) sts.forEach(function (st) { if (!st.firstChild.classList.contains('on')) return; var m0 = /scale\(([\d.]+)\)/.exec(st.style.transform), s0 = m0 ? +m0[1] : 0; if (s0 > smax) { smax = s0; actual = st; } });
        sts.forEach(function (st) {
          var tile = st.firstChild, n = tile.getAttribute('data-n');
          if (n !== st._n) { st._n = n; st._b.textContent = NOM[+n] || ''; }
          var enc = tile.classList.contains('on'), on = enc && !!st._b.textContent && (!SOLO || st === actual);
          if (CALMA) { var atras = enc && st !== actual; if (atras !== st._at) { st._at = atras; st.classList.toggle('lab-atras', atras); } }
          if (on !== st._on) { st._on = on; st._lb.classList.toggle('on', on); }
          /* la plataforma se achica al alejarse; la etiqueta se achica bastante menos, para que se siga leyendo */
          var tr = st.style.transform, m = /scale\(([\d.]+)\)/.exec(tr), s = (m ? +m[1] : 1) || 1, p = s / (Z / 530), f = g * (.62 + .33 * Math.min(p, 1.2));
          /* los nombres largos no se salen de la escena: la etiqueta se corre lo justo hacia adentro */
          var mx = /translate\((-?[\d.]+)px/.exec(tr), X = mx ? +mx[1] : Z / 2, hw = st._lb.offsetWidth * f / 2, dx = 0;
          if (X - hw < 4) dx = 4 - (X - hw); else if (X + hw > Z - 4) dx = Z - 4 - (X + hw);
          st._lb.style.transform = 'translate(calc(-50% + ' + (dx / s).toFixed(1) + 'px),-50%) scale(' + (f / s).toFixed(3) + ')';
        });
        requestAnimationFrame(loop);
      })();
    });
  }
  /* ═══ Hero Brubank · variante "categorías" (Agus, 11/12) ═══
     Opción aparte en el lab ("Brubank + categorías"); el Brubank del squad queda tal cual. Llega con fondo=cats en window.name.
     - Claim fijo, sin la categoría que rota (igual que en Duolingo). El h1 del prototipo sigue en la página, oculto.
     - En vez de notificaciones y tarjetas flotan las cajitas de categorías (las mismas de Duolingo: ícono del catálogo de Chile,
       cara blanca, costado en color de marca), ahora con el nombre adentro y con espesor real: capas apiladas en 3D e inclinadas.
       Van repartidas por los bordes del hero; el centro queda libre para el claim.
     - Con el mouse: todas se corren un poco según su profundidad, giran hacia el cursor y la que está cerca se aparta.
     - Sueltos y chiquitos, en una capa 3D propia: monedas con la k de Lank, chanchitos y pochoclos (mismos modelos y materiales
       que usa el squad en este hero). La capa 3D del prototipo se apaga (window.__LAB_SIN_HXV, gancho en _parche.py).
     - Al scrollear se abren hacia afuera y se van, como los flotantes del prototipo. */
  if (hero === 'bru' && /(^|;)fondo=cats(;|$)/.test(window.name || '')) {
    de.classList.add('lab-cat');
    /* 14/12 (Trini): "Brubank nueva" (mix=1). Claim, bajada, CTA y movimiento con el mouse de esta variante, pero con la distribución y la cantidad
       de elementos del hero Brubank del prototipo (notificaciones, k, auriculares, pochoclos, monedas y chanchito), la k a tamaño intermedio
       (window.__LAB_CHK, gancho en squad/index.html) y algunas cajitas de categorías y sueltos chicos en los huecos. */
    var MIX = /(^|;)mix=1(;|$)/.test(window.name || '');
    if (MIX) de.classList.add('lab-mix');
    var C4 = !/(^|;)claim=3(;|$)/.test(window.name || '');   /* claim en mobile: 4 líneas (por defecto) o 3 */
    if (C4) de.classList.add('lab-c4');
    var CF0 = C4 ? 42 : 35;       /* tamaño del claim en un teléfono de 390 px de ancho; de ahí salen las proporciones del resto */
    var TM = .9;                  /* cajitas en mobile: 10% más chicas que la tabla, para que el texto pese más */
    if (MIX) { window.__LAB_CHK = .37; window.__LAB_POPK = .78; window.__LAB_PIGK = .52;
      /* 14/12 (Trini): sin la k; donde estaba, los auriculares 3D en gris; una moneda más (im: [x %, y %, ancho px]; co: [x, y, radio] en fracción) */
      /* 14/12 (Trini, 2): los auriculares del prototipo se reemplazan por unos propios (SU 'hp', abajo); la moneda de la izquierda, más a la izquierda */
      window.__LAB_DESK = { ch: [], im: [null, [93, 33, 140]], co: [[.875, .6, .031], [.6, .93, .03]] };   /* 14/12 (2): sin la moneda entre los auriculares y la pila */
      /* mobile: la k entera dentro de la pantalla y la moneda de abajo fuera del botón (fracciones del escenario, como CA.m del prototipo) */
      window.__LAB_MOB = { ch: [], im: [null, null], co: [[.62, .2, .018], [.36, .9, .024], [.84, .13, .016]] }; } else window.__LAB_SIN_HXV = true;
    /* 14/12 (Trini) Brubank nueva, más limpia: sin auriculares, sin la notificación "Te sumaste a un grupo de Series" (queda la de Ana)
       */
    /* 14/12 (Trini): la palabra que rota tiene ancho fijo (el de la categoría más larga): el título no cambia sus cortes ni mueve nada */
    if (MIX) css('html.lab-mix #device:not(.mobile) #hxb .hx-tick{width:var(--tkw)!important;transition:none!important}' +
      /* el botón "volver arriba" de esta copia del prototipo queda siempre sobre el hero: se oculta (el de la página aparece al pasar el hero) */
      'html.lab-mix .to-top{display:none!important}' +
      /* scroll: un tramo corto (45% de la pantalla) en el que se van los elementos y el título, la bajada, el botón y las reseñas quedan; después la página baja normal */
      /* 14/12 (Trini, 2): el texto se va con los elementos (como antes), pero el tramo del hero es corto: un scroll y se fue todo, otro y ya estás en la sección de abajo */
      'html.lab-mix #hxb{height:calc(var(--hvh,800px)*1.25)!important;min-height:0!important}' +
      /* mobile: título en 4 líneas fijas (Divide el costo de / suscripciones / de [categoría] / y ahorra hasta un 60%) */
      'html.lab-mix #hxb h1 br.lab-m4{display:none}html.lab-mix .mobile #hxb h1 br.lab-m4{display:inline}html.lab-mix .mobile #hxb h1:not(.lab-h1){white-space:nowrap!important;text-align:center!important}' +
      'html.lab-mix body .mobile #hxb h1:not(.lab-h1) br{display:inline!important}' +
      /* en mobile la línea "de [categoría]" va sola: se centra con la palabra (las otras 3 líneas no se mueven nunca) */
      'html.lab-mix body .mobile #hxb h1:not(.lab-h1) .hx-tick{display:inline-block!important;vertical-align:bottom;width:var(--tkc,auto)!important;transition:width .45s cubic-bezier(.4,0,.2,1)!important}');
    if (MIX) css(/* 14/12: sin la notificación de abajo ("Te sumaste a un grupo de Series"); la de Ana, más chica y más lejos de los pochoclos */
      'html.lab-mix #hxb .hxs{display:none!important}' +
      'html.lab-mix #hxb .fl:not(.fl-back) .fl-noti{zoom:.84;position:relative;left:-30px;top:-8px}' +
      'html.lab-mix .mobile #hxb .fl:not(.fl-back) .fl-noti{zoom:1.1;left:-36px;top:22px}' +
      /* el título (el del prototipo, con la categoría que rota) se muestra desde el arranque, sin esperar a que la página de afuera lo habilite */
      'html.lab-cat.lab-mix body #hxb h1:not(.lab-h1){display:block!important;visibility:visible!important;opacity:1!important}html.lab-cat.lab-mix body #hxb h1.lab-h1{display:none!important}' +
      /* 14/12 (Trini): título 10% más grande en desktop */
      'html.lab-cat.lab-mix body #hxb h1:not(.lab-h1){zoom:1.1;white-space:nowrap;max-width:none!important}html.lab-cat.lab-mix body .mobile #hxb h1:not(.lab-h1){zoom:.9;white-space:nowrap}');
    var NL = 10;   /* capas del costado de cada cajita */
    css(
      'html.lab-cat #hxb h1:not(.lab-h1){display:none!important}' +
      'html.lab-cat:not(.lab-mix) #hxb .fl,html.lab-cat:not(.lab-mix) #hxb .hxv{display:none!important}' +
      /* mobile (11/12, Agus: "quedó muy chico todo… que proporcionalmente se sienta similar a desktop"): el bloque de texto usa casi todo el ancho
         y el claim toma el tamaño más grande que entra (--cf, lo calcula ajusta() más abajo); reseñas, bajada y botón crecen con él (--lk).
         Antes: bloque de 328 px, claim 30 px, reseñas 13 px, bajada 15 px, botón 17 px.
         El claim va en 4 líneas ("y ahorra" / "hasta un 60%") o en 3, según la variante del lab; en desktop siempre en 3. */
      '#hxb h1.lab-h1 br.l4{display:none}' +
      'html.lab-cat #hxb .hx-sub .lab-fr{white-space:nowrap}' +
      'html.lab-cat .mobile #hxb .hxb-copy{width:calc(100% - 32px)!important;margin-left:calc(-50% + 16px)!important}' +
      'html.lab-cat .mobile #hxb h1.lab-h1{font-size:calc(var(--cf,34)*1px)!important;letter-spacing:-.028em!important;line-height:1.06!important;white-space:nowrap}' +   /* nowrap: las líneas no cambian nunca */
      'html.lab-cat .mobile #hxb h1.lab-h1 br:not(.l4){display:inline!important}' +
      'html.lab-c4 .mobile #hxb h1.lab-h1 br.l4{display:inline!important}' +
      'html.lab-cat #device.mobile #hxb .ho-eb-b{font-size:calc(14.5px*var(--lk,1))!important;gap:7px!important;padding:7px 14px 7px 7px!important;margin-bottom:calc(16px*var(--lk,1))!important}' +
      'html.lab-cat #device.mobile #hxb .ho-eb-b .g{width:22px;height:22px}' +
      'html.lab-cat #device.mobile #hxb .ho-eb-b .st{font-size:calc(13.5px*var(--lk,1))}' +
      'html.lab-cat .mobile #hxb .hx-sub{font-size:calc(17px*var(--lk,1))!important;line-height:1.42!important;max-width:calc(348px*var(--lk,1))!important;margin:calc(14px*var(--lk,1)) auto calc(22px*var(--lk,1))!important}' +
      'html.lab-cat .mobile #hxb .hx-btn{font-size:calc(18.5px*var(--lk,1))!important;padding:calc(20px*var(--lk,1)) 24px!important}' +
      '#hxb .lc{position:absolute;inset:0;z-index:1;pointer-events:none}' +
      '#hxb .lc canvas{position:absolute;inset:0;width:100%;height:100%;display:block}' +
      '#hxb .lc canvas.lc-far{filter:blur(1.6px)}' +
      '#hxb .lc-t{position:absolute;left:0;top:0;width:0;height:0;will-change:transform,opacity}' +
      '#hxb .lc-p{animation:lcpop .7s cubic-bezier(.3,1.5,.5,1) var(--dl,0s) both}' +
      '@keyframes lcpop{from{opacity:0;transform:scale(.6)}to{opacity:var(--op,1);transform:none}}' +
      '#hxb .lc-t.far .lc-p{filter:blur(1.2px)}' +
      '#hxb .lc-f{animation:lcfl var(--d,7s) ease-in-out var(--fd,0s) infinite alternate}' +
      '@keyframes lcfl{from{transform:translateY(-7px) rotate(var(--r1,-1.5deg))}to{transform:translateY(7px) rotate(var(--r2,1.5deg))}}' +
      /* la cajita: cuadrada, centrada en su punto; las capas van hacia atrás (translateZ negativo) y arman el espesor */
      '#hxb .lc-3{position:absolute;width:var(--w);height:var(--w);left:calc(var(--w)/-2);top:calc(var(--w)/-2);transform-style:preserve-3d;will-change:transform}' +
      '#hxb .lc-3>i,#hxb .lc-c{position:absolute;inset:0;border-radius:24%}' +
      '#hxb .lc-3>i{transform:translateZ(calc(var(--w)*var(--k)*-.013))}' +
      '#hxb .lc-3>i.sh{inset:5%;background:rgba(10,10,60,.36);filter:blur(calc(var(--w)*.085));transform:translate3d(calc(var(--w)*.04),calc(var(--w)*.1),calc(var(--w)*-.3))}' +
      '#hxb .lc-c{background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--w)*.045);padding:calc(var(--w)*.075);text-align:center;' +
        'box-shadow:inset 0 calc(var(--w)*-.035) calc(var(--w)*.09) rgba(66,66,178,.09)}' +
      '#hxb .lc-c img{width:42%;height:auto;display:block}' +
      '#hxb .lc-c b{display:block;font:700 calc(var(--w)*.125)/1.08 Aeonik,Poppins,system-ui,sans-serif;color:#4242B2;letter-spacing:-.01em;text-wrap:balance}' +
      '@media (prefers-reduced-motion:reduce){#hxb .lc-f{animation:none}#hxb .lc-p{animation:none;opacity:var(--op,1)}}'
    );
    /* Cajitas. c = categoría (índice en CATS); d = desktop, m = mobile: [x %, y % del escenario, lado en px, profundidad 0..1,
       giro X, giro Y, giro Z en grados]. far = de fondo (más chica, algo apagada y desenfocada). Sin m = no va en mobile.
       En mobile el claim ocupa el centro y lo libre son dos franjas, arriba y abajo: ahí "y" es la fracción de la franja,
       positiva desde arriba y negativa desde abajo (se mide el alto real del bloque de texto), así no pisa el claim en pantallas bajas.
       b = franja mínima en px para mostrarlo en mobile (en teléfonos bajos se sacan cosas en vez de apretarlas).
       Las de la izquierda miran hacia el centro (giro Y positivo) y las de la derecha también (negativo). */
    var TL = [
      { c: 0, d: [9.5, 25, 152, 1, 16, 24, -5], m: [18, .42, 98, 1, 16, 20, -5] },
      { c: 1, d: [91, 31, 156, 1, 14, -24, 5], m: [80, .62, 92, .9, 14, -22, 5] },
      { c: 2, d: [19, 86, 146, .95, 22, 20, -4], m: [15, -.52, 94, .9, 20, 20, -4] },
      { c: 3, d: [80.5, 87, 148, .95, 22, -20, 5] },
      { c: 4, d: [6.5, 62, 120, .7, 12, 26, 4], m: [86, -.6, 96, 1, 18, -22, 5] },
      { c: 5, d: [93.5, 69, 118, .7, 10, -26, -4], m: [52, -.62, 82, .6, 22, -6, 3], farM: 1, b: 200 },
      { c: 7, d: [23, 10, 100, .45, 20, 18, 6], far: 1 },
      { c: 6, d: [77.5, 10.5, 110, .55, 20, -16, -6], far: 1 }
    ];
    /* Sueltos. t = tipo; d / m = [x %, y (como en las cajitas), tamaño en px (moneda: radio; chanchito: alto; pochoclo: diámetro), profundidad]; g = giro base.
       11/12 (Agus): bastante más grandes y más cantidad (antes 9 de 14 a 54 px; ahora 15 en desktop y 8 en mobile).
       Desktop: 5 monedas, 4 chanchitos y 6 pochoclos, intercalados entre las cajitas. */
    var CHICO = .8;   /* 11/12 (Agus): "un poco más chicos". Escala general de los sueltos sobre las medidas de la tabla. */
    var SU = [
      { t: 'coin', d: [6, 88, 34, 1.1], m: [52, .2, 20, 1], g: .5 },
      { t: 'coin', d: [86, 51, 36, 1.2], m: [33, -.86, 18, .8], g: -.6 },
      { t: 'coin', d: [35, 11, 30, .6], g: .3 },
      { t: 'coin', d: [64, 90, 30, 1], g: -.4 },
      { t: 'coin', d: [3.5, 41, 22, .7], g: .7 },
      { t: 'pig', d: [17, 45, 100, 1.1], m: [54, .78, 60, .9], g: .7 },
      { t: 'pig', d: [33, 88, 108, 1.2], m: [67, -.2, 56, 1], g: .65, b: 200 },
      { t: 'pig', d: [67, 11, 84, .6], g: -.7 },
      { t: 'pig', d: [93.5, 89, 90, 1], g: -.65 },
      { t: 'pop', d: [9, 6, 44, .8], m: [94, .2, 24, .8] },
      { t: 'pop', d: [48.5, 6, 38, .5], m: [6, .9, 22, .7] },
      { t: 'pop', d: [93, 7, 46, .9], m: [34.5, -.2, 28, .9] },
      { t: 'pop', d: [96.5, 48.5, 30, .7], m: [33, .95, 20, .7] },
      { t: 'pop', d: [43.5, 94, 42, 1] },
      { t: 'pop', d: [70, 82, 36, .8] }
    ];
    /* Brubank nueva: cajitas y sueltos solo en los huecos que deja el hero Brubank (mismas medidas que las tablas de arriba) */
    if (MIX) {
      /* Software va donde estaban los auriculares, más grande y saliendo un poco por arriba; Deportes donde estaba Software; de fondo queda solo Noticias */
      TL = [
        { c: 9, m: [40, .78, 50, .5, 20, -16, -6], farM: 1 },   /* solo mobile: una de fondo, desenfocada */
      ];
      /* 14/12 (Trini, 2): auriculares 3D propios (vincha con forma, almohadilla, bisagras), más arriba; y una pila de monedas abajo a la izquierda (en vez del chanchito chico) */
      SU = [
        { t: 'hp', d: [11, 30, 190, 1.1], m: [16, .5, 95, 1], g: .55 },
        { t: 'pila', d: [16, 84, 125, 1], m: [14, -.5, 72, .9], g: -.4 }
      ];
    }
    function mezcla(a, b, t) { function h(s) { return [1, 3, 5].map(function (i) { return parseInt(s.substr(i, 2), 16); }); } var x = h(a), y = h(b);
      return 'rgb(' + x.map(function (v, i) { return Math.round(v + (y[i] - v) * t); }).join(',') + ')'; }
    function E(tag, cls, par) { var e = document.createElement(tag); if (cls) e.className = cls; if (par) par.appendChild(e); return e; }
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

    ready(function () {
      var B = document.getElementById('hxb'), dev = document.getElementById('device'), vp = document.getElementById('viewport'); if (!B || !vp) return;
      var st = B.querySelector('.hx-stage'), h0 = B.querySelector('.hxb-copy h1'), cp = B.querySelector('.hxb-copy'); if (!st) return;
      bajada(B.querySelector('.hx-sub'));
      /* 14/12 (Trini) Brubank nueva: subtítulo nuevo; la palabra que rota arranca en música (o series) y su ancho es fijo */
      if (MIX) {
        (function tk() {
          var t = B.querySelector('.hx-tick'), inn = t && t.querySelector('.hx-tick-in'); if (!inn) { setTimeout(tk, 200); return; }
          var sp = [].slice.call(inn.children);
          if (!t._lab) { t._lab = 1; var tx = sp.slice(0, -1).map(function (s) { return s.textContent; }), k = -1;
            tx.forEach(function (s, i) { if (k < 0 && /m[uú]sica/i.test(s)) k = i; }); if (k < 0) tx.forEach(function (s, i) { if (k < 0 && /series|pel[ií]culas/i.test(s)) k = i; });
            if (k > 0) { tx = tx.slice(k).concat(tx.slice(0, k)); sp.forEach(function (s, i) { s.textContent = tx[i % tx.length]; }); } }
          var mw = 0; sp.forEach(function (s) { mw = Math.max(mw, s.offsetWidth); }); if (mw) t.style.setProperty('--tkw', mw + 'px');
          /* mobile: el ancho sigue a la palabra actual (el prototipo lo pone en style.width en cada cambio) */
          if (!t._obs) { var cur = function () { var m = /translateY\((-?[\d.]+)em\)/.exec(inn.style.transform || ''), i = m ? Math.round(-parseFloat(m[1]) / 1.08) : 0, s = inn.children[i] || inn.children[0];
              var w = s ? s.offsetWidth + 'px' : ''; if (w && t.style.getPropertyValue('--tkc') !== w) t.style.setProperty('--tkc', w); };
            t._obs = new MutationObserver(cur); t._obs.observe(inn, { attributes: true, attributeFilter: ['style'] }); cur(); }
          /* corte de mobile entre "suscripciones" y "de" (el prototipo rearma el título al cambiar el switch: se vuelve a poner) */
          var h1 = t.closest('h1'); if (h1 && !h1.querySelector('br.lab-m4')) { var tw = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT), n;
            while ((n = tw.nextNode())) { var ix = n.nodeValue.indexOf('suscripciones de'); if (ix > -1) { var rest = n.splitText(ix + 'suscripciones'.length), br = document.createElement('br'); br.className = 'lab-m4'; rest.parentNode.insertBefore(br, rest); break; } } }
          setTimeout(tk, 1000);
        })();
      }
      if (h0) {
        var h = document.createElement('h1'); h.className = 'lab-h1';
        h.innerHTML = 'Comparte el costo<br>de suscripciones<br>y ahorra <br class="l4"><span class="hx-tp">hasta un 60%</span>';
        h0.parentNode.insertBefore(h, h0.nextSibling);   /* después del original: el prototipo sigue encontrando el suyo primero */
      }
      var quieto = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      function mob() { return !!(dev && dev.classList.contains('mobile')); }
      var lay = E('div', 'lc'); lay.setAttribute('aria-hidden', 'true');
      /* dos lienzos: en el de atrás se copian los sueltos de fondo (profundidad ≤ FONDO) y lleva un desenfoque leve, como las cajitas de fondo */
      var fc = E('canvas', 'lc-far', lay), cv = E('canvas', '', lay), fx = null; try { fx = fc.getContext ? fc.getContext('2d') : null; } catch (e) {}
      var FONDO = .7;
      TL.forEach(function (d, i) {
        var c = CATS[d.c], col = d.col || LADO[d.c % LADO.length];
        var el = E('div', 'lc-t', lay), p = E('div', 'lc-p', el), f = E('div', 'lc-f', p), e3 = E('div', 'lc-3', f);
        p.style.setProperty('--dl', (i * 80) + 'ms');
        f.style.setProperty('--d', (6.5 + (i % 4) * .9) + 's'); f.style.setProperty('--fd', '-' + (i * 1.3) + 's');
        f.style.setProperty('--r1', (i % 2 ? -1.6 : 1.2) + 'deg'); f.style.setProperty('--r2', (i % 2 ? 1.2 : -1.6) + 'deg');
        var sh = E('i', 'sh', e3); sh.style.setProperty('--k', 0);
        /* de atrás hacia adelante: así se ve bien aunque el navegador aplane el 3D; las de más atrás, un poco más oscuras */
        for (var k = NL; k >= 1; k--) { var l = E('i', '', e3); l.style.setProperty('--k', k); l.style.background = mezcla(col, '#2A1650', k / NL * .24); }
        var cara = E('div', 'lc-c', e3), im = E('img', '', cara); im.alt = ''; im.src = src(c);
        E('b', '', cara).textContent = c[1];
        d.el = el; d.e3 = e3; d.q = null; d.tx = 0; d.ty = 0; d.ax = 0; d.ay = 0; d.lf = 0; d.s1 = ''; d.s2 = ''; d.o = -1;
      });
      st.insertBefore(lay, st.firstChild);

      /* ── mouse: posición en el escenario (px) y si está adentro ── */
      var MOV = MIX ? .27 : .6;   /* 14/12 (Trini): en Brubank nueva, menos de la mitad (con tantos elementos mareaba) */   /* 11/12 (Agus): "bajarle un poco" al movimiento con el mouse. 1 = como estaba; escala desplazamiento, empujón, inclinación y giro. */
      var cx = 0, cy = 0, dentro = false, pmx = 0, pmy = 0, mx = 0, my = 0, hov = 0;
      B.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch' || quieto) return;
        var r = st.getBoundingClientRect(); if (!r.width || !r.height) return;
        cx = (e.clientX - r.left) / r.width * st.clientWidth; cy = (e.clientY - r.top) / r.height * st.clientHeight;
        pmx = clamp(cx / st.clientWidth) * 2 - 1; pmy = clamp(cy / st.clientHeight) * 2 - 1; dentro = true;
      });
      B.addEventListener('pointerleave', function () { dentro = false; pmx = 0; pmy = 0; });

      /* ── capa 3D de los sueltos (misma receta que la del prototipo: luces, materiales, moneda con la k, modelo del chanchito, pochoclos) ── */
      var S3 = null;
      var CHEV = 'M293.76 78.86C289.97 74.56 289.97 68.12 293.76 63.82L311.94 43.47C318.17 36.41 313.16 25.3 303.75 25.3C302.18 25.3 300.68 25.98 299.64 27.16L267.05 63.82C263.26 68.12 263.26 74.56 267.05 78.86L299.64 115.52C300.68 116.7 302.18 117.38 303.75 117.38C313.17 117.38 318.17 106.27 311.94 99.21L293.76 78.86Z';
      function glb64() { var s = ''; [].some.call(document.scripts, function (x) { var t = x.textContent, i = t.indexOf("var PIG_GLB='"); if (i < 0) return false; s = t.slice(i + 13, t.indexOf("'", i + 13)); return true; }); return s; }
      function glbGeo(T, b64) {
        var bin = atob(b64), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
        var dv = new DataView(u8.buffer), jl = dv.getUint32(12, true), js = JSON.parse(new TextDecoder().decode(u8.subarray(20, 20 + jl))), bo = 20 + jl + 8;
        function acc(q) { var a = js.accessors[q], bv = js.bufferViews[a.bufferView], off = bo + (bv.byteOffset || 0) + (a.byteOffset || 0), n = a.count * (a.type === 'VEC3' ? 3 : 1);
          return a.componentType === 5126 ? new Float32Array(u8.buffer.slice(off, off + n * 4)) : a.componentType === 5125 ? new Uint32Array(u8.buffer.slice(off, off + n * 4)) : new Uint16Array(u8.buffer.slice(off, off + n * 2)); }
        var out = {}; js.meshes.forEach(function (m) { var pr = m.primitives[0], g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(acc(pr.attributes.POSITION), 3));
          g.setAttribute('normal', new T.BufferAttribute(acc(pr.attributes.NORMAL), 3)); g.setIndex(new T.BufferAttribute(acc(pr.indices), 1)); out[m.name] = g; }); return out;
      }
      function init3d() {
        var T = window.THREE;
        var R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.NoToneMapping;
        var scene = new T.Scene(), cam = new T.OrthographicCamera(0, 1, 0, -1, -20000, 20000); cam.position.z = 5000;
        var env = new T.Scene(); env.background = new T.Color(0x2a2470);
        function bx(c, i, x, y, z, w, hh) { var m = new T.Mesh(new T.PlaneGeometry(w, hh), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); }
        bx(0xffffff, 3, -4, 6, 5, 8, 6); bx(0xff5aa0, 1.6, 7, -1, -2, 5, 8); bx(0x8f7bff, .8, 0, -7, 2, 12, 4); bx(0xffffff, 1, 2, 2, 8, 6, 4);
        var pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(env, .04).texture;
        scene.add(new T.HemisphereLight(0xffffff, 0x6a4bd0, 1.05));
        var key = new T.DirectionalLight(0xffffff, 1.6); key.position.set(-.7, 1, .8); scene.add(key);
        var rim = new T.DirectionalLight(0xff8fb0, 1.2); rim.position.set(1, -.2, -.5); scene.add(rim);
        var pink = new T.MeshPhysicalMaterial({ color: 0xF58CA0, roughness: .5, metalness: 0, clearcoat: .55, clearcoatRoughness: .38, sheen: .6, sheenRoughness: .5, sheenColor: new T.Color(0xFFD2DC), envMapIntensity: .9 });
        var eye = new T.MeshBasicMaterial({ color: 0x160E2C }), slot = new T.MeshStandardMaterial({ color: 0x14081f, roughness: 1 });
        var gold = new T.MeshPhysicalMaterial({ color: 0xFFB52E, metalness: .25, roughness: .32, clearcoat: .6 }), gold2 = new T.MeshPhysicalMaterial({ color: 0xF29A00, roughness: .35, clearcoat: .5 });
        function pmat(c, r, cc) { return new T.MeshPhysicalMaterial({ color: c, roughness: r, metalness: 0, clearcoat: cc, clearcoatRoughness: .35, envMapIntensity: .85 }); }
        var pop = pmat(0xFFF0D8, .62, .15), car = pmat(0xFFB21A, .45, .4);
        /* la k del logo, para la cara de la moneda */
        var sh = new T.Shape(), tk = CHEV.match(/[MLCZ]|-?\d*\.?\d+/g), i = 0, c;
        function n() { return +tk[i++]; } function P(x, y) { return [(x - 288) / 92, -(y - 71) / 92]; }
        while (i < tk.length) { c = tk[i++]; var a, b, p;
          if (c === 'M') { p = P(n(), n()); sh.moveTo(p[0], p[1]); } else if (c === 'L') { p = P(n(), n()); sh.lineTo(p[0], p[1]); }
          else if (c === 'C') { a = P(n(), n()); b = P(n(), n()); p = P(n(), n()); sh.bezierCurveTo(a[0], a[1], b[0], b[1], p[0], p[1]); } else if (c === 'Z') sh.closePath(); }
        var embG = new T.ExtrudeGeometry(sh, { depth: .05, bevelEnabled: true, bevelThickness: .02, bevelSize: .012, bevelSegments: 3, curveSegments: 16 }); embG.center();
        var cyl1 = new T.CylinderGeometry(1, 1, .26, 48), cyl2 = new T.CylinderGeometry(.78, .78, .28, 40);
        function coin() { var g = new T.Group(), body = new T.Group(); body.add(new T.Mesh(cyl1, gold)); body.add(new T.Mesh(cyl2, gold2)); body.rotation.x = Math.PI / 2; g.add(body);
          var e = new T.Mesh(embG, gold); e.scale.setScalar(1.05); e.position.z = .15; g.add(e); var e2 = e.clone(); e2.position.z = -.15; e2.rotation.y = Math.PI; g.add(e2); return g; }
        var b64 = glb64(), G = b64 ? glbGeo(T, b64) : null;
        /* 11/12 (Agus): todos los chanchitos de esta variante llevan la calco con el isotipo (antes, el logo completo) */
        var calcoM = null; try { calcoM = calcoMat(T, R, true); } catch (e) { console.warn('calcomanía de Lank', e); }
        /* esp: el chanchito mira a la izquierda y muestra el otro costado; la calco va espejada de ese lado */
        function pig(esp) { var g = new T.Group(); if (!G) return g; var mdl = new T.Group(); mdl.rotation.y = -Math.PI / 2; var inner = new T.Group(); inner.position.set(.03, -1, 0); mdl.add(inner);
          [['Cuerpo', pink], ['Ojos', eye], ['Ranura', slot]].forEach(function (x) { if (G[x[0]]) inner.add(new T.Mesh(G[x[0]], x[1])); });
          if (calcoM) { try { inner.add(sticker(T, R, esp, calcoM)); } catch (e) {} } g.add(mdl); return g; }
        function rnd(s) { var x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); }
        var sg = new T.SphereGeometry(1, 18, 12);
        function kernel(s) { var k = new T.Group(), nn = 5 + Math.floor(rnd(s) * 3); for (var j = 0; j < nn; j++) { var m = new T.Mesh(sg, j < 1 + Math.floor(rnd(s + .5) * 2) ? car : pop), aa = rnd(s * 3 + j) * 6.28, bb = rnd(s * 5 + j) * 3.14;
          m.scale.setScalar(.42 + rnd(s * 7 + j) * .3); m.position.set(Math.cos(aa) * Math.sin(bb) * .48, Math.cos(bb) * .48, Math.sin(aa) * Math.sin(bb) * .48); k.add(m); } return k; }
        /* 14/12 (Trini): auriculares 3D en gris. Vincha plana de bordes redondeados (no un tubo), almohadilla oscura por dentro, bisagras y copas acolchadas */
        function banda(R0, y0, ry, t0, t1, hw, hd, ex, seg) {   /* arco de elipse con sección de bordes redondeados: hw = medio espesor (hacia afuera), hd = media profundidad */
          var pos = [], idx = [], NS = 28, k, j;
          for (k = 0; k <= seg; k++) { var t = t0 + (t1 - t0) * k / seg, cx = R0 * Math.cos(t), cy = y0 + ry * Math.sin(t), nx = ry * Math.cos(t), ny = R0 * Math.sin(t), nl = Math.sqrt(nx * nx + ny * ny); nx /= nl; ny /= nl;
            for (j = 0; j < NS; j++) { var a = j / NS * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), u = Math.sign(ca) * Math.pow(Math.abs(ca), ex) * hw, v = Math.sign(sa) * Math.pow(Math.abs(sa), ex) * hd;
              pos.push(cx + nx * u, cy + ny * u, v); } }
          for (k = 0; k < seg; k++) for (j = 0; j < NS; j++) { var a0 = k * NS + j, a1 = k * NS + (j + 1) % NS, b0 = a0 + NS, b1 = a1 + NS; idx.push(a0, b0, a1, a1, b0, b1); }
          var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
        /* 14/12 (Trini): estilo pochoclos (brillante, ilustrado) y colores de Lank: vincha y tapas naranja, copas blancas, almohadillas lila, bisagras amarillas */
        var gC = pmat(0xFFF8F0, .5, .3), gM = pmat(0xF5663F, .5, .3), gD = pmat(0xFFC94D, .7, .1), gY = pmat(0xFFF8F0, .5, .3);   /* 14/12 (2): más sobrios, solo naranja, blanco y amarillo */
        function auris() { var g = new T.Group(), CX = .88, CY = -.5;
          g.add(new T.Mesh(banda(.98, -.12, 1.12, .02, Math.PI - .02, .075, .2, .55, 90), gM));                 /* vincha */
          g.add(new T.Mesh(banda(.9, -.12, 1.04, .45, Math.PI - .45, .07, .15, .4, 60), gD));                  /* almohadilla de la vincha */
          var cupS = new T.Shape(); cupS.absarc(0, 0, .4, 0, Math.PI * 2, false);
          var cupG = new T.ExtrudeGeometry(cupS, { depth: .2, bevelEnabled: true, bevelThickness: .1, bevelSize: .08, bevelSegments: 8, curveSegments: 40 }); cupG.center();
          var capG = new T.CylinderGeometry(.27, .27, .06, 40), cushG = new T.TorusGeometry(.34, .1, 18, 44), hinG = new T.CylinderGeometry(.075, .075, .2, 24), forkG = new T.TorusGeometry(.5, .035, 12, 40, Math.PI * .9);
          [-1, 1].forEach(function (s) { var c = new T.Group(); c.position.set(s * CX, CY, 0);
            var cup = new T.Mesh(cupG, gC); cup.rotation.y = Math.PI / 2; c.add(cup);
            var cap = new T.Mesh(capG, gM); cap.rotation.z = Math.PI / 2; cap.position.x = s * .2; c.add(cap);           /* tapa de afuera */
            var cu = new T.Mesh(cushG, gD); cu.rotation.y = Math.PI / 2; cu.scale.set(1, 1, .9); cu.position.x = -s * .2; c.add(cu);   /* almohadilla */
            var fk = new T.Mesh(forkG, gY); fk.rotation.set(0, Math.PI / 2, Math.PI * .05); fk.position.x = s * .02; c.add(fk);       /* horquilla */
            g.add(c);
            var h = new T.Mesh(hinG, gY); h.rotation.x = Math.PI / 2; h.position.set(s * .97, -.08, 0); g.add(h); });             /* bisagra */
          var w = new T.Group(); g.position.y = 0; w.add(g); return w; }
        /* pila de monedas (ahorro), con la k de Lank en la de arriba */
        function pila() { var w = new T.Group(), off = [[0, 0], [.1, .04], [-.06, -.05], [.05, .02]];
          off.forEach(function (o, k) { var c = coin(); c.rotation.x = -Math.PI / 2; c.position.set(o[0], -.55 + k * .3, o[1]); c.rotation.z = k * .7; w.add(c); }); return w; }
        SU.forEach(function (d, j) { var g = d.t === 'coin' ? coin() : d.t === 'pig' ? pig((d.g || 0) < 0) : d.t === 'hp' ? auris() : d.t === 'pila' ? pila() : kernel(j + 3); g.visible = false; scene.add(g); d.o3 = g; });   /* ojo: d.g es el giro base de la tabla, no el objeto */
        S3 = { R: R, scene: scene, cam: cam, W: 0, H: 0, dpr: 0 };
      }
      (function load3d() {
        function go() { try { init3d(); } catch (e) { S3 = null; console.warn('sueltos del lab', e); } }
        if (window.THREE) return go();
        var sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js'; sc.onload = go; document.head.appendChild(sc);
      })();

      /* ── mobile: tamaño del bloque de texto ──
         El claim toma el tamaño más grande con el que su línea más ancha entra en el ancho del teléfono (tope: 10% sobre CF0).
         Si el bloque entero pasa del 62% del alto (teléfonos bajos), se achica. Reseñas, bajada y botón siguen al claim, con piso. */
      var hL = B.querySelector('h1.lab-h1'), AW = 0, AH = 0, AM = null;
      var LIN = C4 ? ['Comparte el costo', 'de suscripciones', 'y ahorra', 'hasta un 60%'] : ['Comparte el costo', 'de suscripciones', 'y ahorra hasta un 60%'];
      function pone(cf) { B.style.setProperty('--cf', cf); B.style.setProperty('--lk', Math.max(.82, cf / CF0).toFixed(3)); }
      function ajusta(W, H, m) {
        AW = W; AH = H; AM = m;
        if (!hL) return;
        if (!m) { B.style.setProperty('--cf', ''); B.style.setProperty('--lk', ''); return; }
        var pr = document.createElement('span'), w = 0;
        pr.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;font-size:100px;letter-spacing:-.028em';
        hL.appendChild(pr); LIN.forEach(function (t) { pr.textContent = t; w = Math.max(w, pr.offsetWidth || 0); }); hL.removeChild(pr);
        var cf = w ? Math.floor((W - 32 - 6) / w * 100 * 2) / 2 : CF0;
        cf = Math.max(24, Math.min(cf, CF0 * 1.1)); pone(cf);
        var hb = cp ? cp.offsetHeight : 0, tope = H * .62;
        if (hb > tope) pone(Math.max(24, Math.floor(cf * tope / hb * 2) / 2));
      }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { AW = 0; });   /* con la tipografía cargada se mide de nuevo */
      [500, 1500].forEach(function (ms) { setTimeout(function () { AW = 0; }, ms); });   /* la pastilla de reseñas la agrega el prototipo un rato después */

      /* ── cuadro a cuadro ── */
      var LW = 0, LH = 0, LM = null, LC = 0, last = 0;
      function coloca(W, H, m, ch) {
        LW = W; LH = H; LM = m; LC = ch;
        /* mobile: franja libre arriba y abajo del bloque de texto; las cosas se achican y se arriman al borde si la franja es baja */
        var band = Math.max(60, (H - (ch || 360)) / 2);
        function yy(q, half) { if (!m) return q[1] / 100 * H; var y = Math.max(half * .6, Math.min(band * Math.abs(q[1]), band - 16 - half)); return q[1] < 0 ? H - y : y; }
        /* en pantallas bajas todo se achica: en mobile según la franja libre; en desktop según el alto del escenario (medidas pensadas para 728 px) */
        var kd = m ? 1 : Math.max(.7, Math.min(1, H / 728)), ks = m ? Math.max(.6, Math.min(1, band / 230)) : kd;
        SU.forEach(function (d) { var q = m ? d.m : d.d; if (q && m && d.b && band < d.b) q = null; d.q = q || null; if (!q) return; d.far = q[3] <= FONDO; d.sz = q[2] * ks * CHICO; d.x = q[0] / 100 * W; d.y = yy(q, d.t === 'pig' ? d.sz * .6 : d.t === 'coin' ? d.sz : d.sz / 2); });
        TL.forEach(function (d) { var q = m ? d.m : d.d; if (q && m && d.b && band < d.b) q = null; d.q = q || null; d.el.style.display = q ? '' : 'none'; if (!q) return;
          var w = m ? Math.round(Math.min(q[2] * TM, Math.max(56, band * .62))) : Math.round(q[2] * kd);
          d.px = q[0] / 100 * W; d.py = yy(q, w / 2); d.el.style.setProperty('--w', w + 'px');
          var far = m ? !!d.farM : !!d.far; d.el.classList.toggle('far', far); d.el.style.setProperty('--op', far ? .62 : 1); d.s1 = ''; d.s2 = ''; d.o = -1; });
      }
      function frame(now) {
        requestAnimationFrame(frame);
        if (de.getAttribute('data-hero') !== 'bru') return;
        var W = st.clientWidth, H = st.clientHeight; if (!W || !H) return;
        var m = mob(); if (W !== AW || H !== AH || m !== AM) ajusta(W, H, m);
        var ch = m && cp ? cp.offsetHeight : 0; if (W !== LW || H !== LH || m !== LM || ch !== LC) coloca(W, H, m, ch);
        /* avance del scroll dentro del hero, igual que el prototipo: 0 arriba de todo */
        var r = B.getBoundingClientRect(), vr = vp.getBoundingClientRect(), kk = (vr.height / vp.clientHeight) || 1, hh = m ? 64 : 72;
        var span = B.offsetHeight - hh - H, p = span > 0 ? clamp(-((r.top - vr.top) / kk - hh) / span) : 0, a = ease(clamp(p / .4)), op = 1 - clamp((a - .25) / .6);
        var dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; var q = quieto ? 1 : 1 - Math.exp(-dt * 7);
        mx += (pmx * MOV - mx) * q; my += (pmy * MOV - my) * q; hov += ((dentro ? MOV : 0) - hov) * q;
        /* Brubank nueva: los elementos del hero Brubank también siguen al mouse (las notificaciones más que la capa 3D, que está más atrás) */
        /* los objetos 3D del prototipo leen esto (lm() en squad/index.html) y se mueven como las cajitas; la notificación se corre como una cajita de adelante */
        /* 14/12 (Trini): en el 2º scroll (la página baja) los elementos que quedan siguen yéndose hacia afuera y se desvanecen, así ninguno queda cortado por el borde del hero. La página avisa cuánto bajó en window.__LAB_OUT (0 a 1). */
        if (MIX) { var O = Math.max(0, Math.min(1, Math.max(window.__LAB_OUT || 0, clamp((a - .55) / .45))));
          if (O !== st._o) { st._o = O; var sO = 'scale(' + (1 + O * .7).toFixed(3) + ')', oO = (1 - O).toFixed(3);
            [].forEach.call(st.children, function (e) { if (e === cp || e.contains(cp)) return; e.style.transformOrigin = '50% 50%'; e.style.scale = O ? (1 + O * .7).toFixed(3) : ''; e.style.filter = O ? 'opacity(' + oO + ')' : ''; }); } }
        /* 14/12 (Trini): una card como la de Ana pero del lado del suscriptor, más chica, entre los auriculares y la pila de monedas (solo desktop) */
        if (MIX) { var an = [].filter.call(B.querySelectorAll('.fl:not(.fl-back):not(.lab-sus)'), function (e) { return e.querySelector('.fl-noti') && /se sum/i.test(e.textContent); })[0];
          if (an && !B._sus && an.querySelector('.fl-noti')) { var c2 = an.cloneNode(true); c2.classList.add('lab-sus'); c2.removeAttribute('id'); c2.classList.remove('hxs'); [].forEach.call(c2.querySelectorAll('.hxs'), function (e) { e.classList.remove('hxs'); }); var best = null;
            [].forEach.call(c2.querySelectorAll('*'), function (e) { if (/se sum/i.test(e.textContent) && (!best || e.textContent.length < best.textContent.length)) best = e; });
            if (best) best.textContent = 'Te sumaste a un grupo de Series'; an.parentNode.appendChild(c2); B._sus = c2; }
          if (B._sus) { var c3 = B._sus; c3.style.display = m ? 'none' : ''; c3.style.transformOrigin = '0 0'; c3.style.left = '0px'; c3.style.top = '0px'; c3.style.right = 'auto'; c3.style.bottom = 'auto'; c3.style.margin = '0';
            c3._dx = c3._dx || 0; c3._dy = c3._dy || 0;
            c3.style.transform = 'translate(' + (W * .035 + c3._dx - a * 320).toFixed(1) + 'px,' + (H * .56 + c3._dy).toFixed(1) + 'px) scale(.72)'; c3.style.opacity = op.toFixed(3);
            /* la card de Ana trae su posición adentro: se corrige midiendo dónde quedó la tarjeta visible */
            var nb = !m && a < .01 && c3.querySelector('.fl-noti'); if (nb) { var rb = nb.getBoundingClientRect(), rs = st.getBoundingClientRect(), kq = (rs.width / W) || 1, ex = W * .035 - (rb.left - rs.left) / kq, ey = H * .56 - (rb.top - rs.top) / kq;
              if (Math.abs(ex) > .5 || Math.abs(ey) > .5) { c3._dx += ex; c3._dy += ey; } } } }
        /* 14/12 (Trini): la card borrosa de arriba de las reseñas va más a la izquierda, para equilibrar con la de Ana (solo desktop) */
        if (MIX) { if (!B._bk) { var rs0 = st.getBoundingClientRect(); [].some.call(B.querySelectorAll('.fl.fl-back'), function (e) { var r0 = e.getBoundingClientRect(); if (r0.width && r0.top + r0.height / 2 < rs0.top + rs0.height * .4) { B._bk = e; return true; } }); }
          if (B._bk) B._bk.style.translate = m ? '' : (-W * .3).toFixed(1) + 'px 0'; }
        if (MIX) { window.__LAB_M = { mx: mx, my: my, cx: cx, cy: cy, hov: hov };
          [].forEach.call(B.querySelectorAll('.fl:not(.fl-back)'), function (e) { e.style.translate = (-mx * 22).toFixed(1) + 'px ' + (-my * 14).toFixed(1) + 'px'; }); }
        var sal = m ? 420 : 760;
        TL.forEach(function (d) { var c = d.q; if (!c) return;
          var z = c[3], tx = -mx * z * 22, ty = -my * z * 14, ax = 0, ay = 0, lf = 0;
          if (hov > .01) { var dx = d.px - cx, dy = d.py - cy, dd = Math.sqrt(dx * dx + dy * dy) || 1, f = Math.max(0, 1 - dd / 250); f = f * f * hov;
            tx += dx / dd * f * 18; ty += dy / dd * f * 18; lf = f;
            ay = Math.max(-1, Math.min(1, -dx / (W * .5))) * 10 * hov; ax = Math.max(-1, Math.min(1, dy / (H * .5))) * 8 * hov; }
          d.tx += (tx - d.tx) * q; d.ty += (ty - d.ty) * q; d.ax += (ax - d.ax) * q; d.ay += (ay - d.ay) * q; d.lf += (lf - d.lf) * q;
          var ox = d.px - W / 2, oy = d.py - H / 2, len = Math.sqrt(ox * ox + oy * oy) || 1, out = a * sal * (.6 + z * .6);
          var s1 = 'translate(' + (d.px + d.tx + ox / len * out).toFixed(1) + 'px,' + (d.py + d.ty + oy / len * out).toFixed(1) + 'px) scale(' + (1 + a * .25 * z + d.lf * .05).toFixed(3) + ')';
          var s2 = 'perspective(900px) rotateX(' + (c[4] + d.ax).toFixed(1) + 'deg) rotateY(' + (c[5] + d.ay).toFixed(1) + 'deg) rotateZ(' + c[6] + 'deg)';
          if (s1 !== d.s1) { d.s1 = s1; d.el.style.transform = s1; } if (s2 !== d.s2) { d.s2 = s2; d.e3.style.transform = s2; }
          if (op !== d.o) { d.o = op; d.el.style.opacity = op.toFixed(3); } });
        if (!S3) return;
        var o3 = op.toFixed(3); if (cv.style.opacity !== o3) { cv.style.opacity = o3; fc.style.opacity = (op * .8).toFixed(3); } if (op <= 0) return;
        var dpr = Math.min(2, (window.devicePixelRatio || 1) * kk);
        if (S3.W !== W || S3.H !== H || S3.dpr !== dpr) { S3.W = W; S3.H = H; S3.dpr = dpr; S3.R.setPixelRatio(dpr); S3.R.setSize(W, H, false); fc.width = cv.width; fc.height = cv.height; S3.cam.left = 0; S3.cam.right = W; S3.cam.top = 0; S3.cam.bottom = -H; S3.cam.updateProjectionMatrix(); }
        var t = quieto ? 0 : now / 1000;
        SU.forEach(function (d, j) { var g = d.o3; if (!g) return; var c = d.q; g.visible = !!c; if (!c) return;
          var z = c[3], x = d.x, y = d.y, ox = x - W / 2, oy = y - H / 2, len = Math.sqrt(ox * ox + oy * oy) || 1, out = a * sal * (.6 + z * .6);
          x += ox / len * out - mx * z * 30; y += oy / len * out - my * z * 20 + Math.sin(t * .9 + j * 1.7) * (quieto ? 0 : 4);
          g.position.set(x, -y, 0);
          if (d.t === 'coin') { g.scale.setScalar(d.sz * (1 + a * .25 * z)); g.rotation.set(.22 + Math.sin(t * .7 + j) * .12 - my * .3, (d.g || 0) + Math.sin(t * .55 + j * 2) * .4 + mx * .5, .12 * (j % 2 ? 1 : -1)); }
          else if (d.t === 'pig') { g.scale.setScalar(d.sz / 2.2 * (1 + a * .25 * z)); g.rotation.set(.22, (d.g || 0) + Math.sin(t * .6 + j) * .16 + mx * .35, Math.sin(t * .8 + j) * .06); }
          else if (d.t === 'hp' || d.t === 'pila') { g.scale.setScalar(d.sz / 2.2 * (1 + a * .25 * z)); g.rotation.set((d.t === 'pila' ? .5 : .12) + Math.sin(t * .5 + j) * .06 - my * .25, (d.g || 0) + Math.sin(t * .55 + j) * .18 + mx * .4, (d.t === 'hp' ? -.12 : 0) + Math.sin(t * .8 + j) * .04); }
          else { g.scale.setScalar(d.sz / 2.2 * (1 + a * .25 * z)); g.rotation.set(t * .25 + j, t * .2 + j * 2, 0); } });
        if (fx) {   /* 1º los de fondo: se dibujan solos y se copian al lienzo desenfocado; después, los de adelante */
          SU.forEach(function (d) { if (d.o3) d.o3.visible = !!d.q && d.far; });
          S3.R.render(S3.scene, S3.cam); fx.clearRect(0, 0, fc.width, fc.height); fx.drawImage(cv, 0, 0, fc.width, fc.height);
          SU.forEach(function (d) { if (d.o3) d.o3.visible = !!d.q && !d.far; });
        }
        S3.R.render(S3.scene, S3.cam);
      }
      requestAnimationFrame(frame);
    });
  }
})();
