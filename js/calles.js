/* Calles de hoy con su antiguo nombre portugués, como en las placas de azulejo del centro.
   n: calle; p: placa de arriba; a: placa azul; ll: lugar (OpenStreetMap); t: texto; f: [web, foto] */
const CALLES=(()=>{const A=(x,y)=>[-7.1008+(x-760.5)*6.7055e-6,38.687-(y-418)*5.2347e-6],B=(x,y)=>[-7.1008+(x-760.5)*6.7055e-6,38.684-(y-418)*5.2347e-6];return[
{n:'Plaza de España',p:'Plaza de|España',a:'Antigo Terreiro|do Chão Salgado',ll:B(606,430),t:'Terreiro es una plaza de tierra, y chão salgado, suelo salado.',f:['pla','placaespana']},
{n:'Avenida de Portugal',p:'Avda|Portugal',a:'Antigo Terreiro|de Santo António',ll:B(521,305),t:'Terreiro es una plaza de tierra. Esta llevaba el nombre de san Antonio.',f:['pla','placaportugal']},
{n:'Calle Victoriano Parra',p:'Victoriano|Parra',a:'Antiga Rua das Atafonas',ll:[-7.1017656,38.6862328],t:'La calle de las tahonas, los molinos de harina movidos por animales. Cambió de nombre en 1895.',f:['lim','placaparra']},
{n:'Calle Moreno Nieto',p:'Moreno|Nieto',a:'Antiga Rua da Esnoga',ll:[-7.1019,38.68494],t:'Esnoga es sinagoga. El nombre aparece ya en un documento de 1462.',f:['lim']},
{n:'Calle Bravo Murillo',p:'Bravo|Murillo',a:'Antiga Rua dos Saboeiros',ll:[-7.10027,38.68407],t:'La calle de los jaboneros, documentada en el siglo XVII.',f:['lim']},
{n:'Calle Duque de Cadaval',p:'Duque de|Cadaval',a:'Antiga Rua dos Poiais',ll:[-7.0997,38.68496],t:'Poiais son poyos, los bancos de piedra pegados a las casas.',f:['pla','placacadaval']},
{n:'Calle Manuel Gómez Castaño',p:'Manuel|Gómez Castaño',a:'Antiga Rua de Juromenha',ll:B(390,490),t:'Juromenha es la villa fortificada portuguesa que mira a Olivenza desde la otra orilla del Guadiana.',f:['pla','placacastano']},
{n:'Calle Cristóbal Colón',p:'Colón',a:'Antiga Rua Grande|de São Bartolomeu',ll:[-7.10245,38.6834],t:'La calle grande de san Bartolomé.',f:['pla','placacolon']},
{n:'Calle Flores',p:'Las Flores',a:'Rua das Flores',ll:B(462,414),t:'Una de las que no cambiaron de nombre, solo de idioma.',f:['pla','placaflores']},
{n:'Calle Caridad',p:'Caridad',a:'Rua da Caridade',ll:B(752,232),t:'Pasa ante la Casa de la Misericordia, de donde parece venir el nombre. Solo cambió de idioma.',f:['obs']},
{n:'Calle Francisco Ortiz',p:'Francisco|Ortiz',a:'Antiga Rua de Entre Torres',ll:[-7.10035,38.68511],t:'Entre torres, junto a la vieja muralla.',f:['com']},
{n:'Calle Fernando Alfonso',p:'Fernando|Alfonso',a:'Antiga Rua das Parreiras',ll:[-7.1007,38.68429],t:'La calle de las parras.',f:['obs']},
{n:'Calle Cervantes',p:'Cervantes',a:'Antiga Rua da Pedra',ll:A(1072,622),t:'La calle de la piedra.',f:['pgl']},
{n:'Calle Espronceda',p:'Espronceda',a:'Antiga Rua do Poço',ll:A(942,452),t:'La calle del pozo.',f:['pgl']},
{n:'Calle Lope de Vega',p:'Lope de|Vega',a:'Antiga Rua dos Quartéis',ll:A(1060,697),t:'La calle de los cuarteles, al pie del castillo.',f:['pgl']},
{n:'Calle Ruperto Chapí',p:'Ruperto|Chapí',a:'Antiga Calçada Velha',ll:A(930,605),t:'La calzada vieja.',f:['pgl']},
{n:'Calle Núñez de Balboa',p:'Núñez de|Balboa',a:'Antiga Rua do Aljube',ll:A(768,122),t:'Aljube es cárcel, sobre todo la de la Iglesia.',f:['pgl']},
{n:'Paseo de Pizarro',p:'Paseo de|Pizarro',a:'Antigo Largo do Calvário',ll:A(668,250),t:'Largo es plaza. Es la que se abre tras la Puerta del Calvario.',f:['pgl']},
{n:'Paseo de Hernán Cortés',p:'Paseo de|Hernán Cortés',a:'Antigo Largo do Castelo',ll:[-7.09809,38.68478],t:'Largo es plaza: la del castillo.',f:['pgl']}]})();
const esc_=t=>t.split('|').join('<br>'),PLACA=c=>'<span class="az"><i></i><b>'+esc_(c.p)+'</b><em>'+esc_(c.a)+'</em></span>';
/* cada placa se coloca sobre el eje de la calle más cercana del modelo */
const VER_PLACAS=false; // true para volver a mostrar las placas de las calles
const ROTULOS=ST_=>!VER_PLACAS?[]:CALLES.map(c=>{const w=W([574.2+(c.ll[0]+7.1018)*86890/1.0352,158.8-(c.ll[1]-38.6889)*111320/1.0352]);let m=1e9,q=w;if(!/^(Plaza|Avenida)/.test(c.n))ST_.forEach(l=>{for(let i=0;i<l.length-1;i++){const a=l[i],e=sub(l[i+1],a),t=Math.max(0,Math.min(1,((w[0]-a[0])*e[0]+(w[1]-a[1])*e[1])/(e[0]*e[0]+e[1]*e[1]||1))),p=add(a,e,t),d=len(sub(p,w));if(d<m){m=d;q=p}}});c.d=m;return[m<16?q:w,7,c.n,[9],'a',c.a.replace('|',' ')+'. '+c.t,1,c]});
CALLES.forEach(c=>FICHA[c.n]=c.f);
