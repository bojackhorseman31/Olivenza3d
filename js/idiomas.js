/* Idioma de la página: español de partida, portugués e inglés en js/textos-*.js.
   TR: textos de la interfaz; el resto se pide por época, lugar o foto. Se puede enlazar con #pt o #en. */
const BANDERA={
es:'<path fill="#c60b1e" d="M0 0h30v20H0z"/><path fill="#ffc400" d="M0 5h30v10H0z"/><path fill="#ad1519" d="M7 8h4v3.200a2 2 0 0 1-4 0z"/>',
pt:'<path fill="#d8202a" d="M0 0h30v20H0z"/><path fill="#0b6b3a" d="M0 0h12v20H0z"/><circle cx="12" cy="10" r="4.600" fill="#ffd400"/><path fill="#fff" stroke="#c8102e" stroke-width="1.300" d="M9.800 7.300h4.400v3.400a2.200 2.200 0 0 1-4.400 0z"/>',
en:'<path fill="#1f3a78" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="M0 0l30 20M30 0L0 20"/><path stroke="#c8102e" stroke-width="1.600" d="M0 0l30 20M30 0L0 20"/><path stroke="#fff" stroke-width="6.600" d="M15 0v20M0 10h30"/><path stroke="#c8102e" stroke-width="3.800" d="M15 0v20M0 10h30"/>'},
LENGUAS={es:'Español',pt:'Português',en:'English'},bandera=l=>`<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${BANDERA[l]}</svg>`;
let LANG=(()=>{const h=location.hash.slice(1);if(LENGUAS[h])return h;try{const g=localStorage.getItem('olivenza-idioma');if(LENGUAS[g])return g}catch(e){}return'es'})();
const TR=s=>LANG==='es'?s:TX[LANG].ui[s]||s,
 epoca=i=>LANG==='es'?ST[i]:{...ST[i],...TX[LANG].ep[i]},casas=i=>LANG==='es'?CASAS[i]:TX[LANG].casas[i],
 lugar=(n,i)=>LANG!=='es'&&TX[LANG].lug[n]||[n,i],pieFoto=k=>LANG!=='es'&&TX[LANG].foto[k]||FOTO[k][0],
 /* enlace de cada ficha: avisa si la página está en otra lengua */
 enlace=k=>{if(k==='oli'&&LANG!=='es')return LANG==='pt'?['https://pt.wikipedia.org/wiki/Olivença','Wikipédia']:['https://en.wikipedia.org/wiki/Olivenza','Wikipedia'];const[u,n]=WEB[k],l={sit:'en',obs:'pt',pgl:'pt',pla:LANG}[k]||'es',s=n.replace(/, en (inglés|portugués)$/,'');return[u,l===LANG?s:s+', '+TR({es:'en español',pt:'en portugués',en:'en inglés'}[l])]};
const FIJOS=[['#lema','Olivenza'],['#pista','Toca para volar hacia allí. Mantén para avanzar.'],['#size h3','Superficie que encierra cada muralla'],['#size small','Medida sobre esta planta. Fernandina y manuelina son estimaciones.']],
 ROTULO=[['scene','Maqueta 3D'],['tools','Vista del mapa'],['bFly','Volar sobre la ciudad',1],['bTop','Ver en planta',1],['bHouse','Mostrar casas',1],['bTag','Mostrar todos los nombres',1],['bIn','Acercar',1],['bOut','Alejar',1],['bLang','Idioma',1],['bClose','Cerrar'],['time','Línea de tiempo'],['bPlay','Reproducir'],['stage','Etapa'],['bPrev','Etapa anterior'],['bNext','Etapa siguiente'],['foto','Foto ampliada'],['bFoto','Cerrar foto']];
const FUENTES_ES=document.getElementById('src').innerHTML;
function fijos(){const d=document,q=i=>d.getElementById(i);d.documentElement.lang=LANG;d.title=TR('Murallas de Olivenza en 3D');FIJOS.forEach(([s,t])=>d.querySelector(s).textContent=TR(t));if(q('wait'))q('wait').textContent=TR('Levantando las murallas de Olivenza…');
 ROTULO.forEach(([i,t,x])=>{q(i).setAttribute('aria-label',TR(t));if(x)q(i).title=TR(t)});const s=q('src');s.innerHTML=LANG==='es'?FUENTES_ES:TX[LANG].src+FUENTES_ES.slice(FUENTES_ES.lastIndexOf('<ul>'));
 q('bLang').innerHTML=bandera(LANG);[...q('lenguas').children].forEach(b=>b.setAttribute('aria-checked',b.dataset.l===LANG))}
/* selector: una banderita en la barra y las tres al tocarla */
{const b=document.getElementById('bLang'),m=document.getElementById('lenguas'),ve=v=>{m.hidden=!v;b.setAttribute('aria-expanded',v)};m.innerHTML=Object.keys(LENGUAS).map(l=>`<button role="menuitemradio" data-l="${l}" lang="${l}">${bandera(l)}${LENGUAS[l]}</button>`).join('');
 b.onclick=()=>{ve(m.hidden);if(!m.hidden)m.querySelector('[aria-checked=true]').focus({preventScroll:true})};
 m.onclick=e=>{const o=e.target.closest('button');if(!o)return;ve(false);b.focus({preventScroll:true});habla(o.dataset.l)};
 m.onkeydown=e=>{const L=[...m.children],i=L.indexOf(document.activeElement),d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();L[(i+d+L.length)%L.length].focus()}};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){ve(false);b.focus()}});addEventListener('pointerdown',e=>{if(!m.hidden&&!e.target.closest('#lenguas,#bLang'))ve(false)},true)}
function habla(l){if(l===LANG)return;LANG=l;try{localStorage.setItem('olivenza-idioma',l)}catch(e){}if(LENGUAS[location.hash.slice(1)])history.replaceState(null,'','#'+l);fijos();ticks();abre($('pie').classList.contains('abierta'));panel();dispatchEvent(new Event('idioma'))}
fijos();
