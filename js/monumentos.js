/* Monumentos: Puerta del Calvario, iglesias, ayuntamiento y conventos, dibujados a partir de fotos actuales.
   Plantas de OpenStreetMap. Las fachadas se describen en metros vistos (s: a lo largo, y: alto, k: hacia fuera). */
class Fa{constructor(p,u,o){this.p=p;this.u=u;this.o=o||right(u).map(v=>-v)}
 X(s,y,k){const q=add(add(this.p,this.u,s),this.o,k);return[q[0],y/VX,q[1]]}
 /* polígono de la fachada con grosor */
 poly(g,l,k0,k1){const v=l.map(a=>new THREE.Vector2(...a));for(const f of THREE.ShapeUtils.triangulateShape(v,[]))g.t(...f.map(i=>this.X(l[i][0],l[i][1],k1)));l.forEach((a,i)=>{const b=l[(i+1)%l.length];g.q(this.X(...a,k0),this.X(...b,k0),this.X(...b,k1),this.X(...a,k1))});return this}
 box(g,a,b,y0,y1,k0,k1){return this.poly(g,[[a,y0],[b,y0],[b,y1],[a,y1]],k0,k1)}
 par(g,a,b,y0,y1,k0,k1){this.box(g,a,b,y0,y1,k0,k1);return this.box(g,-b,-a,y0,y1,k0,k1)}
 /* corona circular o dovela */
 aro(g,s,y,r0,r1,a0,a1,k0,k1,n=8){const P=(a,r)=>[s+r*Math.cos(a),y+r*Math.sin(a)];for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,A=P(a,r0),B=P(b,r0),C=P(b,r1),D=P(a,r1),X=(p,k)=>this.X(p[0],p[1],k);g.q(X(A,k1),X(B,k1),X(C,k1),X(D,k1));g.q(X(D,k0),X(C,k0),X(C,k1),X(D,k1));if(r0)g.q(X(A,k0),X(B,k0),X(B,k1),X(A,k1));if(i===0&&a1-a0<6.2)g.q(X(A,k0),X(D,k0),X(D,k1),X(A,k1));if(i===n-1&&a1-a0<6.2)g.q(X(B,k0),X(C,k0),X(C,k1),X(B,k1))}return this}
 /* hueco con arco: a, medio ancho; s0, arranque */
 arco(s,a,y0,s0,n=10){return[[s-a,y0],[s-a,s0],...[...Array(n-1)].map((_,i)=>{const t=Math.PI*(1-(i+1)/n);return[s+a*Math.cos(t),s0+a*Math.sin(t)]}),[s+a,s0],[s+a,y0]]}
 /* vano: jamba de piedra y hueco oscuro */
 vano(g,z,s,a,y0,s0,m=.25,k=.12,rec){if(rec){this.box(g,s-a-m,s+a+m,y0-m,s0+m,-.05,k);this.box(z,s-a,s+a,y0,s0,-.05,k+.04)}else{this.poly(g,this.arco(s,a+m,y0-m*(y0>.2),s0),-.05,k);this.poly(z,this.arco(s,a,y0,s0),-.05,k+.04)}return this}
 cil(g,s,k,r,y0,y1,r1=r,n=8){const R=(q,y,i)=>this.X(s+q*Math.cos(i/n*6.2832),y,k+q*Math.sin(i/n*6.2832));for(let i=0;i<n;i++){g.q(R(r,y0,i),R(r,y0,i+1),R(r1,y1,i+1),R(r1,y1,i));if(r1>.03)g.t(R(r1,y1,i),R(r1,y1,i+1),this.X(s,y1,k))}return this}
 bola(g,s,y,k,r,n=7,m=5){const P=(i,j)=>{const a=i/n*6.2832,b=j/m*Math.PI;return this.X(s+r*Math.sin(b)*Math.cos(a),y+r*Math.cos(b),k+r*Math.sin(b)*Math.sin(a))};for(let i=0;i<n;i++)for(let j=0;j<m;j++)g.q(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1));return this}
 /* cordón de piedra que sigue una curva */
 tubo(g,l,r,k,o={}){const c=new THREE.CatmullRomCurve3(l.map(a=>new THREE.Vector3(a[0],a[1],0)),!!o.cl,'centripetal').getPoints(o.n||l.length*4),N=o.cl?c.length-1:c.length,Q=(i,j)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],d=uni([b.x-a.x,b.y-a.y]),t=j/6*6.2832,q=r*(1-(o.fin||0)*i/c.length);return this.X(c[i].x-d[1]*q*Math.cos(t),c[i].y+d[0]*q*Math.cos(t),k+q*Math.sin(t))};for(let i=0;i<(o.cl?N:N-1);i++)for(let j=0;j<6;j++)g.q(Q(i,j),Q(i,j+1),Q(i+1,j+1),Q(i+1,j));return this}
 pinaculo(g,s,k,y,w,h){this.box(g,s-w/2,s+w/2,y,y+h*.32,k-w/2,k+w/2);this.box(g,s-w*.66,s+w*.66,y+h*.32,y+h*.38,k-w*.66,k+w*.66);this.cil(g,s,k,w*.52,y+h*.38,y+h*.86,w*.14,4);return this.bola(g,s,y+h*.91,k,w*.2,6,4)}}

const Monumentos=({M,mk,el,cuartel})=>{
const gris=mk({p:'silla',size:9,rel:1.7,c:'#c6d0e2'}),dorada=mk({p:'silla',size:9,rel:1.8,c:'#f6e4cc'}),mortero=mk({p:'cal',size:12,rel:1.2,base:.7,c:'#d9c39a'}),zocalo=mk({p:'cal',size:12,rel:.6,c:'#7d858f'}),caliza=mk({p:'cal',size:9,rel:1.5,c:'#e6d8ba'}),junta=mk({p:'cal',size:9,rel:1.5,c:'#8f7f60'}),puerta=mk({p:'madera',size:4,rel:1.5,c:'#e0a070'});
const caras=(c,u,w,d)=>{const n=right(u),v=n.map(q=>-q);return[new Fa(add(c,v,d/2),u,v),new Fa(add(c,u,w/2),n,u),new Fa(add(c,n,d/2),u,n),new Fa(add(c,u,-w/2),n,u.map(q=>-q))]};
/* ---------- Puerta del Calvario ----------
   medidas tomadas de una foto de frente: 1 unidad = 2,47 cm */
function calvario(p,u,s){const n=right(u),f=new Fa(add(p,n,-7.4),u),e=.0247,g=new G(),z=new G(),mo=new G(),ma=new G(),ca=new G(),ju=new G(),hi=new G(),P=(l,G0,a,b)=>f.poly(G0,l.map(q=>q.map(v=>v*e)),a,b),B=(G0,a,b,y0,y1,k0,k1)=>f.box(G0,a*e,b*e,y0*e,y1*e,k0,k1),D=(...a)=>{B(...a);B(a[0],-a[2],-a[1],...a.slice(3))};
 const R=115,S0=235,vano=f.arco(0,R,0,S0,14);
 P([[-290,0],...vano.slice(0),[290,0],[290,404],[-290,404]],ju,-1.6,0);
 /* sillares almohadillados */
 for(let i=0;i<17;i++){const y=i*23.6,ym=y+12,x0=ym<S0?R:ym<S0+206?Math.sqrt(206*206-(ym-S0)**2):0;let x=290,j=i%2?34:58;while(x-x0>14){const a=Math.max(x0,x-j);if(x-a>9)D(g,a+1.6,x-1.4,y+1.6,y+22,0,.13);x=a;j=j===34?52:j===58?46:58}}
 for(let i=0;i<17;i++){const a=(i+.07)/17*Math.PI,b=(i+.93)/17*Math.PI;f.aro(g,0,S0*e,R*e,(i===8?214:203)*e,a,b,-.1,i===8?.36:.2,2)}
 for(let i=6;i<17;i++)D(g,198,250,i*23.6+1.6,i*23.6+22,.1,.46);D(g,186,262,0,118,0,.95);D(g,180,268,118,130,0,1.12);D(g,186,262,130,145,0,.8);D(g,180,268,0,14,0,1.1);D(g,97,136,216,243,-.6,.34);
 B(g,-300,300,400,411,-1.6,.6);B(g,-304,304,411,420,-1.6,.8);D(g,194,254,400,420,0,1);
 /* ático, frontón partido y ranuras del puente levadizo */
 D(g,130,292,420,484,-1.5,.12);D(g,197,250,420,484,0,.42);B(g,-100,100,420,490,-1.5,.16);D(g,127,308,484,497,-1.5,.72);D(g,192,256,484,500,0,.95);B(g,-103,103,489,500,-1.5,.5);
 for(const q of[-1,1]){P([[130*q,497],[306*q,497],[130*q,604]],g,-1.4,.22);P([[127*q,600],[127*q,624],[322*q,506],[316*q,494],[304*q,497]],g,-1.4,.74);for(let i=1;i<4;i++)B(g,q>0?133:-133-(100-i*24),q>0?133+100-i*24:-133,497+i*22,499+i*22,.2,.28)}
 D(z,103,127,404,640,-1.4,-.5);
 for(let i=0;i<6;i++){const y=502+i*25.6,c=[[-99,-58],[-56,-30],[30,56],[58,99]],d=[[-99,-78],[-76,-30],[30,76],[78,99]];for(const[a,b]of i%2?c:d)B(g,a,b,y,y+23.6,-1,.24)}B(ju,-99,99,500,655,-1.2,.05);B(g,-103,103,655,663,-1.2,.34);
 /* escudo coronado y cruz */
 f.aro(g,0,592*e,0,27*e,0,6.2832,0,.4,14);f.aro(g,0,592*e,27*e,33*e,0,6.2832,0,.56,14);for(const[a,b]of[[0,0],[0,11],[0,-11],[-10,0],[10,0]])B(g,a-3.4,a+3.4,592+b-4,592+b+4,.3,.52);B(g,-20,20,627,634,0,.6);for(const a of[-14,-5,5,14])f.bola(g,a*e,641*e,.3,.16,6,4);f.bola(g,0,650*e,.3,.15,6,4);
 B(ca,-24,24,508,556,0,.3);B(g,-3,3,514,550,.2,.42);B(g,-12,12,534,540,.2,.42);B(g,-11,11,512,517,.2,.42);
 for(const q of[-1,1]){const x=q*215*e;f.box(g,x-.6,x+.6,545*e,590*e,-2,-.85);f.box(g,x-.75,x+.75,590*e,598*e,-2.15,-.7);f.cil(g,x,-1.42,.5,598*e,640*e,.2,8);f.bola(g,x,652*e,-1.42,.34)}
 /* cuerpo alto con la muesca central y muros laterales enfoscados */
 P([[-272,404],[-272,688],[-57,702],[-57,656],[50,656],[50,702],[265,688],[265,404]],mo,-4.2,-1.5);
 for(const q of[-1,1]){P([[288*q,0],[470*q,0],[470*q,345],[288*q,345]],ma,-6,-.12);P([[288*q,345],[470*q,345],[470*q,568],[272*q,592]].map(a=>a),mo,-6,-.2);B(g,q>0?288:-470,q>0?470:-288,343,350,-.3,.02);const x=q*350;B(g,x-17,x+17,298,342,-.2,.02);B(z,x-11,x+11,304,336,-.2,.05)}
 /* pasadizo y fachada interior de mampostería */
 const L=-18.6,ir=2.75,is=4.3,ap=13;for(const q of[-1,1])f.box(ca,q>0?R*e:-R*e-.5,q>0?R*e+.5:-R*e,0,S0*e,L+.3,-1.2);f.aro(ca,0,S0*e,R*e,R*e+.5,0,Math.PI,L+.3,-1.2,10);
 for(const q of[-1,1])f.box(ma,q>0?10.4:-11,q>0?11:-10.4,0,11.2,L+.2,-1);
 f.poly(ma,[[-11,0],...f.arco(0,ir+.1,0,is,12),[11,0],[11,11.3],[0,ap],[-11,11.3]],L-.7,L+.3);
 for(const q of[-1,1])f.poly(g,[[11.2*q,11.2],[0,ap-.05],[0,ap+.45],[11.2*q,11.7]],L-.95,L+.45);
 const bk=new Fa(add(f.p,n,-L+.7),u,n);for(let i=0;i<11;i++)bk.aro(g,0,is,ir,ir+.95,(i+.05)/11*Math.PI,(i+.95)/11*Math.PI,-.4,.2,2);for(const q of[-1,1]){for(let i=0;i<5;i++)bk.box(g,q>0?ir:-ir-.95-(i%2)*.25,q>0?ir+.95+(i%2)*.25:-ir,i*.86,i*.86+.82,-.4,.2);bk.box(g,q>0?ir-.1:-ir-1.15,q>0?ir+1.15:-ir+.1,is-.1,is+.3,-.4,.32)}
 bk.vano(g,z,-7.4,.95,0,1.7,.5,.14);bk.aro(g,0,10.5,.62,.95,0,6.2832,-.1,.2,14);bk.box(g,-.12,.12,9.8,11.2,-.1,.16);bk.box(g,-.7,.7,10.38,10.62,-.1,.16);bk.box(z,-.55,.55,8.5,9.1,-.1,.12);
 for(const q of[-1,1])hi.q(f.X(0,ap-.1,L),f.X(11*q,11.2,L),f.X(11*q,11.2,-5.9),f.X(0,ap-.1,-5.9));
 el(g,caliza,s);el(ju,junta,s);el(z,M.negro,s,{cast:false});el(mo,mortero,s);el(ma,M.mampo,s);el(ca,M.cal,s);el(hi,M.hierba,s);
 /* puente de madera con sus brazos hasta 1811; hoy, rampa empedrada con pretiles */
 {const w=new G();f.box(w,-2.6,2.6,.7,1.15,0,20);for(const q of[-1,1]){f.box(w,q*2.6-.14,q*2.6+.14,1.15,2.4,0,20);for(let k=1;k<20;k+=3)f.box(w,q*2.6-.2,q*2.6+.2,0,2.6,k-.2,k+.2);f.tubo(w,[[q*2.84,14.4],[q*2.84,14.5]],.01,0);const x=q*2.84;w.q(f.X(x-.2,14.6,-1),f.X(x+.2,14.6,-1),f.X(x+.2,15.6,6.6),f.X(x-.2,15.6,6.6));w.q(f.X(x-.2,14.1,-1),f.X(x+.2,14.1,-1),f.X(x+.2,15.1,6.6),f.X(x-.2,15.1,6.6));for(const t of[-.2,.2])w.q(f.X(x+t,14.1,-1),f.X(x+t,14.6,-1),f.X(x+t,15.6,6.6),f.X(x+t,15.1,6.6));w.q(f.X(x-.05,15.2,6.4),f.X(x+.05,15.2,6.4),f.X(x+.05,1.2,6.8),f.X(x-.05,1.2,6.8))}el(w,M.madera,s.filter(k=>k<9))}
 {const a=new G(),b=new G(),c=new G(),J=32,H=k=>1.5-1.35*k/J;for(let k=0;k<J;k+=4){const y0=H(k),y1=H(k+4);a.q(f.X(-3.1,y0,k),f.X(3.1,y0,k),f.X(3.1,y1,k+4),f.X(-3.1,y1,k+4));for(const q of[-1,1]){const x=q*3.1,x2=q*3.55;for(const t of[x,x2])b.q(f.X(t,-.1,k),f.X(t,-.1,k+4),f.X(t,y1+1.25,k+4),f.X(t,y0+1.25,k));const o0=q*2.98,o1=q*3.68;c.q(f.X(o0,y0+1.55,k),f.X(o1,y0+1.55,k),f.X(o1,y1+1.55,k+4),f.X(o0,y1+1.55,k+4));for(const t of[o0,o1])c.q(f.X(t,y0+1.2,k),f.X(t,y1+1.2,k+4),f.X(t,y1+1.55,k+4),f.X(t,y0+1.55,k))}}for(const q of[-1,1])f.box(b,q*3.32-.24,q*3.32+.24,0,1.4,J-.1,J+.1);el(a,M.silla,[9]);el(b,mortero,[9]);el(c,M.teja,[9])}}
/* ---------- Ayuntamiento: casa consistorial junto a la puerta de Gracia y portada manuelina ---------- */
function ayuntamiento(p,u,w,d,s){const f=new Fa(p,u),n=right(u),c=new G(),g=new G(),z=new G(),pu=new G(),t=new G(),zo=new G(),h=new G(),H=13.4,w2=w/2,px0=5.6;
 const l=sq(add(p,n,d/2),u,w,d);c.prism(l,0,H/VX);t.q(f.X(-w2-.4,H+.25,.55),f.X(w2+.4,H+.25,.55),f.X(w2+.4,H+2.3,-d),f.X(-w2-.4,H+2.3,-d));for(const q of[-1,1])c.t(f.X(q*w2,H,0),f.X(q*w2,H,-d),f.X(q*w2,H+2.2,-d));c.q(f.X(-w2,H,-d),f.X(w2,H,-d),f.X(w2,H+2.2,-d),f.X(-w2,H+2.2,-d));
 f.box(c,-w2-.1,w2+.1,H-.7,H-.35,0,.3);f.box(c,-w2-.2,w2+.2,H-.35,H,0,.5);for(const q of[-1,1])f.box(g,q>0?w2-.7:-w2-.06,q>0?w2+.06:-w2+.7,0,H-.7,0,.14);
 f.box(zo,-w2,px0-2.6,0,1.35,0,.08);f.box(zo,px0+2.6,w2,0,1.35,0,.08);
 for(let x=-w2+2.2;x<w2-1;x+=3.25){if(Math.abs(x-px0)<4.6)continue;f.vano(g,z,x,.62,6.2,8.7,.2,.13,1);f.box(h,x-1.05,x+1.05,5.72,5.86,0,.75);for(let a=-1;a<=1.01;a+=.2)f.box(h,x+a-.03,x+a+.03,5.86,6.9,.68,.74);f.box(h,x-1.05,x+1.05,6.9,6.98,.66,.76);f.vano(c,h,x,.42,10.7,11.6,.14,.1,1)}
 [[-w2+2.6,1],[-w2+8.6,1],[-w2+12.6,0]].forEach(([x,a])=>{if(a){f.poly(g,f.arco(x,1.25,0,2.4),0,.12);f.poly(pu,f.arco(x,.98,0,2.4),0,.17)}else f.vano(g,z,x,.6,1.7,3.4,.18,.13,1)});
 /* portada: 1 unidad = 1,3 cm; medidas de una foto de frente */
 const e=.0132,m=new G(),Q=(a,b)=>[px0+a*e,b*e],T=(l,r,k,o)=>{for(const q of[-1,1])f.tubo(m,l.map(a=>Q(a[0]*q,a[1])),r*e,k,o)},L=[[-127,0],[-127,328],[-114,338],[-93,342],[-84,362],[-66,382],[-42,392],[-18,392],[0,381]],hoja=[...L,...L.slice(0,-1).reverse().map(a=>[-a[0],a[1]])];
 f.poly(pu,hoja.map(a=>Q(...a)),0,.1);for(let i=-3;i<4;i++)f.box(z,px0+i*32*e-.012,px0+i*32*e+.012,.1,(i?345:378)*e,0,.13);for(const y of[40,115,190,265])for(let i=-7;i<8;i+=2)f.bola(z,px0+i*16*e,y*e,.11,.035,5,3);
 /* rosca labrada */const fu=[[-176,0],[-176,320],[-170,352],[-150,384],[-118,404],[-86,420],[-52,436],[0,440]],bo=[...L,...fu.slice().reverse()].map(a=>Q(...a));f.poly(m,bo,0,.2);f.poly(m,bo.map(a=>[2*px0-a[0],a[1]]),0,.2);
 for(const q of[-1,1])for(let i=0;i<17;i++){const y=110+i*13.5;if(i<16)f.bola(m,px0+q*(147+(i%2?4:-4))*e,y*e,.2,.075,5,3)}for(let i=0;i<9;i++){const a=(i-4)*15;f.bola(m,px0+a*e,(415-Math.abs(a)*.12)*e,.2,.085,5,3)}for(const q of[-1,1])for(let i=0;i<5;i++)f.bola(m,px0+q*(82+i*14)*e,(400-i*11)*e,.2,.08,5,3);
 for(const q of[-1,1]){for(const[x,r]of[[-170,11],[-133,8]]){f.cil(m,px0+q*x*e,.24,r*e,95*e,300*e,r*e,8);f.cil(m,px0+q*x*e,.24,r*1.9*e,0,38*e,r*1.7*e,8);f.cil(m,px0+q*x*e,.24,r*1.7*e,44*e,84*e,r*1.1*e,8);f.cil(m,px0+q*x*e,.24,r*1.5*e,86*e,95*e,r*1.5*e,8);f.cil(m,px0+q*x*e,.24,r*1.1*e,296*e,318*e,r*1.7*e,8)}}
 /* cordones que se cruzan y rematan en florones */
 T([[-170,316],[-168,345],[-152,375],[-146,402],[-160,428],[-184,452],[-208,490],[-230,520]],9.5,.3,{fin:.35});T([[-114,372],[-128,362],[-139,376],[-126,394],[-104,398],[-80,408],[-56,432],[-48,462],[-56,492],[-80,520],[-104,544],[-134,574],[-158,592]],10.5,.34,{n:46,fin:.3});T([[-92,356],[-80,378],[-52,410],[-26,421],[0,414]],8,.3);T([[-80,521],[-56,512],[-34,518]],8,.28);T([[-127,330],[-110,342],[-92,344],[-82,366],[-60,386],[-34,394],[0,380]],5.5,.26);
 for(const q of[-1,1])for(const[x,y,r]of[[-196,470,20],[-112,552,22]]){for(let i=0;i<7;i++){const a=i/7*6.28;f.bola(m,px0+q*(x+Math.cos(a)*r*.72)*e,(y+Math.sin(a)*r*.72)*e,.32,r*.52*e,6,4)}f.bola(m,px0+q*x*e,y*e,.42,r*.6*e,6,4)}for(const q of[-1,1])for(const[x,y]of[[-236,532],[-167,602]])f.bola(m,px0+q*x*e,y*e,.3,14*e,7,5);
 /* esferas armilares */
 for(const q of[-1,1]){const x=px0+q*112*e,y=470*e;f.bola(m,x,y,.26,20*e,10,7);for(const k of[-.55,0,.55])f.tubo(m,[[x-22*e*Math.cos(k),y+22*e*Math.sin(k)-.06],[x,y+.02],[x+22*e*Math.cos(k),y+22*e*Math.sin(k)+.06]],2.6*e,.26+21*e*Math.cos(k)*.9);f.aro(m,x,y,20*e,25*e,0,6.2832,.18,.34,14);f.cil(m,x,.26,4*e,425*e,450*e,7*e,6);f.cil(m,x,.26,5*e,492*e,510*e,3*e,6)}
 /* medallón con escudos, corona, florón y cruz */
 f.aro(m,px0,482*e,0,40*e,0,6.2832,.05,.24,16);f.aro(m,px0,482*e,38*e,46*e,0,6.2832,.05,.36,16);for(const[x,y,a]of[[0,520,17],[-24,482,9],[24,482,9]])f.poly(m,[[x-a,y+a],[x-a,y-a*.3],[x,y-a*1.1],[x+a,y-a*.3],[x+a,y+a]].map(b=>Q(...b)),.1,.38);f.box(m,px0-6*e,px0+6*e,445*e,500*e,.1,.34);
 f.cil(m,px0,.3,26*e,552*e,566*e,28*e,10);f.cil(m,px0,.3,24*e,566*e,584*e,31*e,10);for(let i=0;i<8;i++){const a=i/8*6.28;f.bola(m,px0+Math.cos(a)*29*e,590*e,.3+Math.sin(a)*29*e,5.5*e,5,3)}f.cil(m,px0,.3,17*e,584*e,622*e,14*e,8);for(let i=0;i<8;i++){const a=i/8*6.28;f.bola(m,px0+Math.cos(a)*22*e,(644+Math.sin(a*2)*7)*e,.3+Math.sin(a)*16*e,14*e,6,4)}f.cil(m,px0,.3,8*e,650*e,728*e,6*e,8);f.cil(m,px0,.3,10*e,724*e,732*e,10*e,8);
 for(let i=0;i<4;i++){const a=i*Math.PI/2,R=(x,y)=>[px0+(x*Math.cos(a)-y*Math.sin(a))*e,(756+x*Math.sin(a)+y*Math.cos(a))*e];f.poly(m,[R(-4,0),R(4,0),R(9,25),R(-9,25)],.22,.38)}
 for(const q of[-1,1]){f.cil(c,px0+q*3.5,.8,.42,0,.8,.5,8);f.cil(h,px0+q*3.5,.8,.02,.8,.9,.02,4)}
 el(c,M.cal,s);el(t,M.teja,s);el(g,caliza,s,{cast:false});el(m,caliza,s);el(z,M.negro,s,{cast:false});el(pu,puerta,s,{cast:false});el(zo,zocalo,s,{cast:false});el(h,M.negro,s,{cast:false});
 return[add(add(p,u,px0-3.5),n,-.8),add(add(p,u,px0+3.5),n,-.8)]}
/* tejado a dos aguas: l = [frente izq., frente der., fondo der., fondo izq.] */
const dosAguas=(r,g,l,y,h,v=.5)=>{const V=(p,y)=>[p[0],y/VX,p[1]],e=off(l,-v,true),a=mid(e[0],e[1]),b=mid(e[2],e[3]);r.q(V(e[1],y-.3),V(e[2],y-.3),V(b,y+h),V(a,y+h));r.q(V(e[3],y-.3),V(e[0],y-.3),V(a,y+h),V(b,y+h));g.t(V(l[0],y),V(l[1],y),V(mid(l[0],l[1]),y+h-.4));g.t(V(l[2],y),V(l[3],y),V(mid(l[2],l[3]),y+h-.4))};
/* ---------- Santa María del Castillo ---------- */
function santaMaria(A,B,L,s){const u=uni(sub(B,A)),v=right(u),W0=len(sub(B,A)),c0=mid(A,B),P=(a,k)=>add(add(c0,u,a),v,k),c=new G(),g=new G(),z=new G(),r=new G(),pu=new G(),ci=new G(),h=W0/2,H=17;
 /* tres naves bajo un solo tejado */
 const cu=[P(-h,6),P(h,6),P(h,L),P(-h,L)];c.prism(cu,0,H/VX);dosAguas(r,c,cu,H,4.6,.7);
 for(const q of[-1,1]){const f=new Fa(P(q*h,0),v,u.map(k=>k*q)),n=6,a0=6.8,a1=L-.8;f.box(c,6,L,H-1.15,H-.8,0,.22);f.box(c,6,L,H-.45,H,0,.42);
  for(let i=0;i<=n;i++){const x=a0+(a1-a0)*i/n;f.box(g,x-.75,x+.75,0,H-.3,0,1.15);f.box(g,x-.95,x+.95,0,1.6,0,1.4);f.box(g,x-1,x+1,H-.3,H+.2,0,1.5);f.box(g,x-.85,x+.85,H+.2,H+.55,0,1.3);for(let k=0;k<9;k++)f.box(g,x-.75-(k%2?.42:.12),x+.75+(k%2?.42:.12),1.8+k*1.62,1.8+k*1.62+1.2,0,.07);
   if(i>0&&i<n){const y=x+(a1-a0)/n/2;if(i<n)f.vano(g,z,y,.72,7.4,11,.42,.14)}}
  f.vano(g,z,a0+(a1-a0)*.5/n+.2,.5,9.4,11.4,.35,.14);
  /* capilla baja con tejadillo y portada lateral */
  const x=L-9;f.box(c,x-2.8,x+2.8,0,5.4,0,3.2);r.q(f.X(x-3.1,5.2,3.6),f.X(x+3.1,5.2,3.6),f.X(x+3.1,6.8,0),f.X(x-3.1,6.8,0));const y=L*.56;f.poly(g,f.arco(y,1.35,0,2.9),0,1.0);f.poly(pu,f.arco(y,.95,0,2.9),0,1.06);f.cil(g,y,.7,.14,4.3,5.4,.1,6);f.box(g,y-.12,y+.12,5.3,6.6,.6,.8);f.box(g,y-.5,y+.5,5.8,6.05,.6,.8)}
 /* sacristía al fondo y cruz */
 c.prism([P(-h+3,L),P(h-3,L),P(h-3,L+5),P(-h+3,L+5)],0,8/VX);dosAguas(r,c,[P(-h+3,L),P(h-3,L),P(h-3,L+5),P(-h+3,L+5)],8,2.4);{const f=new Fa(P(0,L),u,v);f.box(g,-.4,.4,H+4,H+5,-.4,.4);f.box(g,-.12,.12,H+5,H+7,-.12,.12);f.box(g,-.6,.6,H+5.9,H+6.15,-.12,.12)}
 /* capillas bajas a los lados de la torre */
 for(const[a,b,k]of[[-h-2.6,-5,17],[5,h+.6,9]]){const l=[P(a,.8),P(b,.8),P(b,k),P(a,k)];c.prism(l,0,7.6/VX);const f=new Fa(P((a+b)/2,.8),u),m=(b-a)/2;for(const[y,q]of[[6.5,.2],[7.3,.42]])c.prism(off(l,-q,true),y/VX,(y+.35)/VX);f.vano(g,z,m*.1,.65,2.2,3.9,.22,.12,1);if(a<0){const f2=new Fa(P(a,(k+.8)/2),v,u.map(q=>-q));f2.box(c,-8,8,0,.9,0,.12);f.box(g,-m+1.2,-m+2.8,0,3.3,0,.12);f.box(z,-m+1.45,-m+2.55,0,3,0,.16)}}
 /* torre-fachada */
 const TW=10.8,TD=8.8,TH=31,tc=P(0,TD/2),FC=caras(tc,u,TW,TD);g.prism(sq(tc,u,TW+.7,TD+.7),0,1.5/VX);g.prism(sq(tc,u,TW,TD),0,TH/VX);for(const[y,q,a]of[[18.6,.35,.45],[19.05,.6,.4],[24.4,.3,.35],[24.75,.5,.35],[29.6,.18,.25],[TH-.3,.3,.3]])g.prism(sq(tc,u,TW+q*2,TD+q*2),y/VX,(y+a)/VX);
 FC.forEach((f,i)=>{const w=i%2?TD:TW;for(const q of[-1,1]){f.poly(z,f.arco(q*w*.21,.95,25.7,27.9),0,.06);f.aro(g,q*w*.21,27.9,.95,1.3,0,Math.PI,0,.16,8);f.cil(ci,q*w*.21,-.1,.62,26,27.1,.3,8);f.box(ci,q*w*.21-.75,q*w*.21+.75,27.2,27.5,-.3,.14)}f.poly(g,[[-w/2,TH],[w/2,TH],[w*.3,TH+.35],[w*.18,TH+.95],[0,TH+1.15],[-w*.18,TH+.95],[-w*.3,TH+.35]],-.5,0)});for(const a of[-1,1])for(const b of[-1,1]){const f=new Fa(add(add(tc,u,a*(TW/2-.5)),v,b*(TD/2-.5)),u);f.cil(g,0,0,.4,TH,TH+.7,.3,8);f.cil(g,0,0,.5,TH+.7,TH+.9,.5,8);f.bola(g,0,TH+1.4,0,.42);f.cil(g,0,0,.2,TH+1.7,TH+2.3,.03,6)}
 {const f=FC[0];f.aro(g,0,14.4,1.5,2,0,6.2832,0,.34,20);f.aro(g,0,14.4,2,2.75,0,6.2832,0,.2,20);f.aro(z,0,14.4,0,1.5,0,6.2832,0,.1,18);for(const k of[-.75,-.25,.25,.75])f.box(g,k*1.4-.04,k*1.4+.04,13.2,15.6,0,.14),f.box(g,-1.2,1.2,14.4+k*1.4-.04,14.4+k*1.4+.04,0,.14);
  f.box(g,-1.35,1.35,20.4,23,0,.2);f.box(z,-.95,.95,20.8,22.5,0,.25);f.aro(g,0,22.6,1.35,1.75,.5,2.64,0,.42,8);f.box(g,-1.7,1.7,22.95,23.2,0,.4);
  f.poly(pu,f.arco(0,1.95,0,4.4,14),0,.1);for(let i=0;i<11;i++)f.aro(g,0,4.4,1.95,2.9,(i+.05)/11*Math.PI,(i+.95)/11*Math.PI,0,i===5?.4:.2,2);for(const q of[-1,1]){f.box(g,q>0?1.95:-2.6,q>0?2.6:-1.95,0,4.4,0,.2);const x=q*3.45;f.box(g,x-.62,x+.62,0,1.7,0,1.15);f.cil(g,x,.6,.42,1.7,7.1,.36,10);f.cil(g,x,.6,.42,7.1,7.9,.66,8);f.box(g,x-.6,x+.6,8,8.8,0,1.15);f.cil(g,x,.55,.4,9.2,10,.32,8);f.cil(g,x,.55,.34,10,11.6,.16,8);f.bola(g,x,11.7,.55,.26)}f.box(g,-4.3,4.3,8,8.7,0,.45);f.box(g,-4.5,4.5,8.7,9.15,0,.85)}
 el(c,M.cal,s);el(g,gris,s);el(z,M.negro,s,{cast:false});el(r,M.teja,s);el(pu,puerta,s,{cast:false});el(ci,M.madera,s,{cast:false})}
/* ---------- Santa María Magdalena ---------- */
function magdalena(A,B,L,s){const u=uni(sub(B,A)),v=right(u),h=len(sub(B,A))/2-1.6,c0=mid(A,B),P=(a,k)=>add(add(c0,u,a),v,k),c=new G(),g=new G(),z=new G(),r=new G(),pu=new G(),ci=new G(),NV=5.2,HA0=14.2,HC=20,x0=6,x1=L-1,nb=5,pa=(x1-x0)/nb;
 /* nave central con claristorio y naves laterales */
 const ce=[P(-NV,x0),P(NV,x0),P(NV,x1),P(-NV,x1)];c.prism(ce,0,HC/VX);dosAguas(r,c,ce,HC,3.4,.6);c.prism([P(-h,x0),P(h,x0),P(h,x1),P(-h,x1)],0,HA0/VX);
 for(const q of[-1,1]){const f=new Fa(P(q*h,0),v,u.map(k=>k*q)),d=h-NV,cl=new Fa(P(q*NV,0),v,u.map(k=>k*q));r.q(f.X(x0,HA0+.35,-.3),f.X(x1,HA0+.35,-.3),f.X(x1,HA0+2.1,-d),f.X(x0,HA0+2.1,-d));
  f.box(c,x0,x1,HA0-.8,HA0-.45,0,.28);f.box(c,x0,x1,HA0-.1,HA0+.85,-.35,.12);cl.box(c,x0,x1,HC-.5,HC-.1,0,.32);
  for(let i=0;i<=nb;i++){const x=x0+i*pa;
   f.box(g,x-.85,x+.85,0,HA0-3.4,0,1.9);f.poly(g,[[x-.85,HA0-3.4],[x+.85,HA0-3.4],[x+.85,HA0-2.6],[x-.85,HA0-2.6]],0,1.5);f.box(g,x-.75,x+.75,HA0-2.6,HA0+.3,0,1.15);f.box(g,x-1,x+1,HA0+.3,HA0+.7,-.2,1.45);f.pinaculo(c,x,.55,HA0+.7,1.25,4.6);
   if(i<nb||true){/* arbotante */const y0=HA0+1.2,y1=HC-1.2,t=.32;for(const e of[-t,t])c.q(f.X(x+e,y0-1.2,-.2),f.X(x+e,y0,-.2),f.X(x+e,y1,-d),f.X(x+e,y1-1.8,-d));c.q(f.X(x-t,y0,-.2),f.X(x+t,y0,-.2),f.X(x+t,y1,-d),f.X(x-t,y1,-d));c.q(f.X(x-t,y0-1.2,-.2),f.X(x+t,y0-1.2,-.2),f.X(x+t,y1-1.8,-d),f.X(x-t,y1-1.8,-d));cl.pinaculo(c,x,-.2,HC,1,3.4)}
   if(i<nb){const m=x+pa/2;f.box(c,m-1.15,m+1.15,6.4,11.4,0,.1);f.box(z,m-.95,m+.95,6.6,11.2,0,.15);cl.vano(g,z,m,.52,HC-3.6,HC-2.1,.36,.13);
    for(let k=0;k<5;k++){const y=x+1.35+(k+.5)*(pa-2.7)/5,a=(pa-2.7)/5*.3;f.box(c,y-a,y+a,HA0+.85,HA0+1.7,-.32,.1);f.box(c,y-a-.1,y+a+.1,HA0+1.7,HA0+1.9,-.42,.2)}
    if(i%2===(q>0?0:1)||i===2){/* capillas bajas con teja entre contrafuertes */f.box(c,x+.9,x+pa-.9,0,5.2,0,4.2);f.box(c,x+.7,x+pa-.7,4.9,5.3,0,4.45);r.q(f.X(x+.6,5.25,4.7),f.X(x+pa-.6,5.25,4.7),f.X(x+pa-.6,6.5,0),f.X(x+.6,6.5,0));const f3=new Fa(add(f.p,f.o,4.2),f.u,f.o);f3.box(z,m-.6,m+.6,2,3.6,0,.08)}}}
  /* portada meridional */
  if(q<0){const m=x0+pa*1.5;f.poly(g,f.arco(m,1.9,0,3.3),0,1);f.aro(g,m,3.3,1.9,2.25,0,Math.PI,0,1.2,10);f.poly(z,f.arco(m,1.25,0,3),0,1.06)}}
 /* cabecera */
 const cb=[P(-NV+.6,x1),P(NV-.6,x1),P(NV-.6,x1+5.5),P(-NV+.6,x1+5.5)];c.prism(cb,0,14/VX);dosAguas(r,c,cb,14,2.6);for(const q of[-1,1]){const f=new Fa(P(q*(NV-.6),x1+5),v,u.map(k=>k*q));f.box(g,-.7,.7,0,12.6,0,1.2);f.pinaculo(c,0,.4,12.6,1.1,4)}
 /* cuerpos bajos a los lados de la torre */
 for(const q of[-1,1]){const a=q>0?5.2:-h-1.4,b=q>0?h+1.4:-5.2,l=[P(a,1),P(b,1),P(b,x0+3),P(a,x0+3)];c.prism(l,0,7/VX);c.prism(off(l,-.3,true),6.6/VX,7/VX);const V=(p,y)=>[p[0],y/VX,p[1]],e=off(l,-.55,true);r.q(V(e[0],6.9),V(e[1],6.9),V(e[2],8.2),V(e[3],8.2));const f=new Fa(P(q*(h+1.4),1),u);for(let k=0;k<8;k++)f.box(g,q>0?-(k%2?1.5:1):-.08,q>0?.08:(k%2?1.5:1),k*.8,k*.8+.74,-1,.08)}
 /* torre-fachada */
 const TW=10.6,TD=9.2,TH=31,tc=P(0,TD/2),FC=caras(tc,u,TW,TD);g.prism(sq(tc,u,TW+.5,TD+.5),0,1/VX);g.prism(sq(tc,u,TW,TD),0,TH/VX);for(const[y,q]of[[14.4,.34],[22.6,.34]]){for(let i=0;i<4;i++){const f=FC[i],w=i%2?TD:TW;for(let k=0;k<11;k++){const x=-w/2-.2+(k+.5)*(w+.4)/11;f.box(g,x-.5,x+.42,y+(k%2?.05:-.08),y+.42+(k%2?.05:-.08),0,q)}}}g.prism(sq(tc,u,TW+.7,TD+.7),(TH-.5)/VX,TH/VX);g.prism(sq(tc,u,TW+1.1,TD+1.1),TH/VX,(TH+.35)/VX);
 FC.forEach((f,i)=>{const w=i%2?TD:TW;for(const x of i%2?[0]:[-w*.2,w*.2]){f.poly(z,f.arco(x,.98,23.9,27.1),0,.06);f.aro(g,x,27.1,.98,1.35,0,Math.PI,0,.16,8);for(const q of[-1,1])f.box(g,x+q*1.16-.18,x+q*1.16+.18,23.9,27.1,0,.12);f.cil(ci,x,-.1,.66,24.3,25.7,.3,8);f.box(ci,x-.8,x+.8,25.8,26.1,-.3,.14)}if(i===2)f.box(c,-w/2+.05,w/2-.05,HC,TH-.6,0,.1)});
 for(const a of[-1,1])for(const b of[-1,1])new Fa(add(add(tc,u,a*(TW/2-.5)),v,b*(TD/2-.5)),u).pinaculo(c,0,0,TH+.35,1.3,3.8);
 {const f=FC[0];f.aro(g,0,18.5,1.15,1.6,0,6.2832,0,.34,18);f.aro(g,0,18.5,1.6,2.15,0,6.2832,0,.18,18);f.aro(z,0,18.5,0,1.15,0,6.2832,0,.1,16);for(let i=0;i<14;i++){const a=i/14*6.28;f.bola(g,Math.cos(a)*1.86,18.5+Math.sin(a)*1.86,.2,.17,5,3)}
  /* portada clásica con frontón y figuras */
  f.poly(pu,f.arco(0,1.85,0,4.5,14),0,.1);for(let i=-3;i<4;i++)f.box(z,i*.5-.012,i*.5+.012,.1,4.5+Math.sqrt(3.4-i*i*.25)-.1,0,.13);f.aro(g,0,4.5,1.85,2.45,0,Math.PI,0,.4,14);f.aro(g,0,4.5,2.45,2.6,0,Math.PI,0,.52,14);for(const q of[-1,1]){f.box(g,q>0?1.85:-2.5,q>0?2.5:-1.85,0,4.5,0,.36);f.box(g,q>0?1.8:-2.65,q>0?2.65:-1.8,4.35,4.65,0,.5);const x=q*3.2;f.box(g,x-.58,x+.58,0,1.9,0,1.15);f.box(g,x-.68,x+.68,1.75,2,0,1.25);f.cil(g,x,.62,.36,2,7,.3,10);f.cil(g,x,.62,.34,7,7.6,.56,8);f.box(g,q>0?2.6:-2.85,q>0?2.85:-2.6,0,7.6,0,.3);f.bola(g,q*2.35,6.6,.2,.42,7,5)}f.box(g,-3.9,3.9,7.6,8.5,0,.8);for(let i=-7;i<8;i++)f.bola(g,i*.48,8.05,.8,.13,5,3);f.box(g,-4.2,4.2,8.5,8.85,0,1.2);f.poly(g,[[-4.1,8.85],[4.1,8.85],[0,10.9]],0,.6);for(const q of[-1,1]){f.poly(g,[[4.3*q,8.8],[4.3*q,9.2],[0,11.35],[0,10.9]],0,1.15);f.bola(g,q*2.6,10.6,.6,.38,6,4);f.tubo(g,[[q*1.2,11.1],[q*2.1,10.7],[q*3.4,9.9]],.26,.6);f.bola(g,q*3.9,10,.6,.3)}f.cil(g,0,.6,.3,11.3,12,.12,6);f.bola(g,0,12.2,.6,.28);
  for(let i=0;i<3;i++)f.box(g,-4.6+i*.4,4.6-i*.4,0,.55-i*.18,0,2.6-i*-0-(2-i)*-.35)}
 el(c,M.cal,s);el(g,dorada,s);el(z,M.negro,s,{cast:false});el(r,M.teja,s);el(pu,puerta,s,{cast:false});el(ci,M.madera,s,{cast:false})}
/* ---------- conventos: planta real alrededor de su patio ---------- */
const hall=(o,i)=>({o,i});
/* San Juan de Dios: [oeste, norte, este, sur]; fachada blanca al sudeste con la iglesia en la esquina sur */
function sanJuan(o,i,s){cuartel(o,i,[0,1,2],8.2,2,s,M.cal,{zoc:caliza});cuartel(o,i,[3],10.2,1,s,M.cal,{zoc:caliza,sinVent:1});
 const u=uni(sub(o[2],o[3])),v=right(u),c=new G(),g=new G(),z=new G(),pu=new G(),w=9.4,f=new Fa(add(o[3],u,w/2),u,right(uni(sub(o[0],o[3]))).map(k=>k)),ot=uni(sub(o[3],o[0]));f.o=ot;const H=14.2;
 f.box(c,-w/2,w/2,0,H,-1.2,.5);const cur=[[-w/2,H],[-w/2,H+1.3],[-w/2+.9,H+1.5],[-w/2+1.5,H+1],[-2.4,H+2],[-1.6,H+3.1],[-.8,H+3.4],[0,H+3.7]],pi=[...cur,...cur.slice(0,-1).reverse().map(a=>[-a[0],a[1]])];f.poly(c,pi,-.7,.5);f.box(g,-w/2-.1,w/2+.1,H-.2,H+.15,0,.85);for(const q of[-1,1]){f.poly(g,[[q*w/2,H+.15],[q*w/2,H+.55],[0,H+2.75],[0,H+2.3]],.4,.8);f.box(g,q>0?w/2-.7:-w/2-.02,q>0?w/2+.02:-w/2+.7,0,H,0,.68);f.box(c,q*w/2-.5-(q>0?.1:-.1),q*w/2+.5-(q>0?.1:-.1),H+1.3,H+2.2,-.3,.6);f.bola(c,q*(w/2-.1),H+2.6,.15,.45)}
 f.aro(g,0,H-1.6,.62,1.05,0,6.2832,.3,.72,16);f.aro(z,0,H-1.6,0,.62,0,6.2832,.3,.6,14);f.vano(g,z,0,1.05,7.4,10.8,.3,.66,1);for(const k of[-.35,.35])f.box(c,k-.05,k+.05,7.4,10.8,.6,.74);for(const y of[8.2,9.1,10])f.box(c,-1.05,1.05,y-.05,y+.05,.6,.74);
 f.box(g,-1.9,1.9,0,4.6,.3,.68);f.box(pu,-1.15,1.15,0,3.8,.3,.74);f.box(g,-2.2,2.2,4.6,5,.3,1.05);f.poly(g,[[-2.1,5],[2.1,5],[0,6.2]],.3,.85);f.box(g,-.14,.14,H+3.6,H+5,-.2,.1);f.box(g,-.5,.5,H+4.3,H+4.55,-.2,.1);
 /* espadaña escalonada en la esquina oeste */{const e=new Fa(add(o[0],uni(sub(o[3],o[0])),4),uni(sub(o[1],o[0])),uni(sub(o[0],o[3])));const x=5.4;e.poly(c,[[x-3.4,12],[x+3.4,12],[x+3.4,16.6],[x+2.2,16.6],[x+2.2,18.2],[x+1.2,18.2],[x+1.2,19.6],[x-1.2,19.6],[x-1.2,18.2],[x-2.2,18.2],[x-2.2,16.6],[x-3.4,16.6]],-.5,.5);for(const q of[-.5,.51])e.poly(z,e.arco(x,.8,14.6,16.2),q,q+(q>0?.05:-.05))}
 el(c,M.cal,s);el(g,caliza,s);el(z,M.negro,s,{cast:false});el(pu,puerta,s,{cast:false})}
/* San Francisco: patio cuadrado e iglesia en el lado nordeste. El alzado es orientativo */
function sanFrancisco(o,i,ig,s){cuartel(o,i,[0,2,3],8,2,s,M.cal,{zoc:caliza});cuartel(o,i,[1],7.4,2,s,M.cal,{zoc:caliza});
 const u=uni(sub(ig[1],ig[0])),v=right(u),W0=len(sub(ig[1],ig[0])),L=len(sub(ig[2],ig[1])),c=new G(),g=new G(),z=new G(),r=new G(),pu=new G(),H=16;c.prism(ig,0,H/VX);dosAguas(r,c,ig,H,4,.5);
 for(const q of[-1,1]){const f=new Fa(add(mid(ig[0],ig[1]),u,q*W0/2),v,u.map(k=>k*q));f.box(c,0,L,H-.6,H-.1,0,.35);for(let k=0;k<=6;k++){const x=.8+(L-1.6)*k/6;f.box(c,x-.7,x+.7,0,H-2.4,0,1.1);if(k<6)f.vano(g,z,x+(L-1.6)/12,.6,10.4,12.4,.22,.12)}}
 const f=new Fa(mid(ig[0],ig[1]),u,v.map(k=>-k)),w=W0;f.poly(c,[[-w/2-.2,0],[w/2+.2,0],[w/2+.2,H+.4],[w/4,H+2.4],[w/6,H+4.4],[0,H+5],[-w/6,H+4.4],[-w/4,H+2.4],[-w/2-.2,H+.4]],-.6,.4);for(const q of[-1,1]){f.box(g,q>0?w/2-.6:-w/2-.25,q>0?w/2+.25:-w/2+.6,0,H,.2,.6);f.pinaculo(c,q*(w/2-.4),0,H+.4,1,3)}f.box(g,-w/2-.4,w/2+.4,H-.3,H+.1,.2,.8);
 f.aro(g,0,12.6,.8,1.3,0,6.2832,.3,.6,16);f.aro(z,0,12.6,0,.8,0,6.2832,.3,.5,14);f.poly(g,f.arco(0,2.3,0,3.6),.2,.62);f.poly(pu,f.arco(0,1.5,0,3.5),.2,.7);f.box(g,-2.8,2.8,6.2,6.6,.2,.95);f.poly(g,[[-2.6,6.6],[2.6,6.6],[0,7.9]],.2,.8);f.box(g,-.13,.13,H+4.9,H+6.6,-.2,.1);f.box(g,-.5,.5,H+5.8,H+6.05,-.2,.1);
 {const e=new Fa(add(ig[1],v,7),v,u),x=0;e.poly(c,[[-2.6,H],[2.6,H],[2.6,H+4.6],[0,H+6.4],[-2.6,H+4.6]],-1.2,0);for(const k of[-1.1,1.1])for(const q of[-1.2,0])e.poly(z,e.arco(k,.6,H+1.4,H+3.2),q,q+(q<0?-.05:.05))}
 el(c,M.cal,s);el(g,caliza,s);el(z,M.negro,s,{cast:false});el(r,M.teja,s);el(pu,puerta,s,{cast:false})}
/* brocal con agua en el centro del patio */
const fuente=(c,s)=>{const g=new G(),a=new G();g.cyl(c,2.3,0,.55,14);g.cyl(c,.4,.5,1.5,8,.25);g.cyl(c,.95,1.5,1.7,10);a.cyl(c,1.95,.5,.58,14);el(g,caliza,s,{cast:false});el(a,M.negro,s,{cast:false})};
/* ---------- Santa Casa de la Misericordia ----------
   capilla en la esquina (e1) y hospital a su lado (e2). A: esquina; u: Caridad abajo; w: calle Espíritu Santo.
   Planta del plano de parcelas y de la ortofoto; fachada según fotos actuales. */
function misericordia({A,u,w,L,P},e1,e2){const H=13,cp=9.7,fuera=(d,h)=>{const n=right(d);return n[0]*h[0]+n[1]*h[1]>0?n.map(v=>-v):n},o=fuera(u,w),ol=fuera(w,u),
 juego=()=>({c:new G(),g:new G(),z:new G(),pu:new G(),h:new G(),t:new G(),zo:new G()}),
 pinta=(K,s)=>{el(K.c,M.cal,s);el(K.g,caliza,s);el(K.zo,zocalo,s,{cast:false});for(const[g,m]of[[K.z,M.negro],[K.h,M.negro],[K.pu,puerta]])if(g.p.length)el(g,m,s,{cast:false});el(K.t,M.teja,s)},
 Q=(s0,s1,d0,d1)=>[P(s0,d0),P(s1,d0),P(s1,d1),P(s0,d1)],
 /* cuerpo con tejado a dos aguas; largo: la cumbrera sigue la calle Caridad */
 nave=(K,s0,s1,d0,d1,h,R,largo,b=0,v=.3)=>{const X=(s,d,y)=>{const q=P(s,d);return[q[0],y/VX,q[1]]};K.c.prism(Q(s0,s1,d0,d1),b/VX,h/VX);if(largo){const m=(d0+d1)/2;K.t.q(X(s0,d0-v,h+.05),X(s1,d0-v,h+.05),X(s1,m,h+R),X(s0,m,h+R));K.t.q(X(s0,d1+.3,h+.05),X(s1,d1+.3,h+.05),X(s1,m,h+R),X(s0,m,h+R));for(const s of[s0,s1])K.c.t(X(s,d0,h),X(s,d1,h),X(s,m,h+R-.1))}else{const m=(s0+s1)/2;K.t.q(X(s0-.3,d0,h+.05),X(s0-.3,d1,h+.05),X(m,d1,h+R),X(m,d0,h+R));K.t.q(X(s1+v,d0,h+.05),X(s1+v,d1,h+.05),X(m,d1,h+R),X(m,d0,h+R));for(const d of[d0,d1])K.c.t(X(s0,d,h),X(s1,d,h),X(m,d,h+R-.1))}},
 cornisa=(K,f,a,b)=>{f.box(K.c,a,b,H-.95,H-.5,0,.28);f.box(K.c,a,b,H-.5,H,0,.55);f.box(K.c,a,b,H,H+.95,-.45,0)},
 zoc=(K,f,a,b)=>{f.box(K.zo,a,b,0,2.6,0,.08);for(const y of[.85,1.7])f.box(K.c,a,b,y,y+.05,.05,.1)},
 reja=(K,f,x,a,y0,y1)=>{for(let q=-a-.12;q<=a+.13;q+=(2*a+.24)/6)f.box(K.h,x+q-.03,x+q+.03,y0-.1,y1+.1,.2,.26);for(const y of[y0-.1,(y0+y1)/2,y1+.04])f.box(K.h,x-a-.15,x+a+.15,y,y+.07,.2,.28)},
 baja=(K,f,x)=>{f.vano(K.g,K.z,x,.66,1.5,4.7,.24,.13,1);f.box(K.c,x-1.1,x+1.1,4.95,5.15,0,.4);reja(K,f,x,.72,1.5,4.7)},
 balcon=(K,f,x)=>{f.vano(K.g,K.z,x,.58,7.3,10.1,.22,.13,1);f.box(K.g,x-1,x+1,10.3,10.5,0,.3);f.box(K.g,x-1.05,x+1.05,6.95,7.15,0,.75);for(let q=-1;q<=1.01;q+=.25)f.box(K.h,x+q-.025,x+q+.025,7.15,8.4,.66,.71);f.box(K.h,x-1.03,x+1.03,8.4,8.48,.64,.73);for(const q of[-1,1])f.box(K.h,x+q*1-.03,x+q*1+.03,8.4,8.48,0,.7)},
 portal=(K,f,x,fr)=>{f.box(K.g,x-1.35,x+1.35,0,4.7,0,.14);f.box(K.pu,x-1,x+1,0,4.35,0,.2);f.box(K.z,x-.03,x+.03,0,4.35,0,.23);for(const q of[-1,1]){const y=x+q*1.62;f.box(K.g,y-.38,y+.38,0,.75,0,.8);f.cil(K.g,y,.4,.27,.75,4.3,.23,9);f.box(K.g,y-.36,y+.36,4.3,4.7,0,.76)}f.box(K.g,x-2.1,x+2.1,4.7,5.25,0,.72);f.box(K.g,x-2.25,x+2.25,5.25,5.5,0,.92);if(fr){f.poly(K.g,[[x-2.1,5.5],[x+2.1,5.5],[x,6.85]],0,.7);for(const q of[-1,1]){f.box(K.g,x+q*2-.18,x+q*2+.18,5.5,5.95,.2,.56);f.bola(K.g,x+q*2,6.2,.38,.27)}f.box(K.h,x-.04,x+.04,6.85,8,.3,.38);f.box(K.h,x-.3,x+.3,7.45,7.53,.3,.38)}};
 /* capilla del Espíritu Santo */
 {const K=juego(),f=new Fa(A,u,o),l=new Fa(A,w,ol),x=6.1;K.c.prism(Q(0,cp,0,22),0,H/VX);nave(K,.35,cp-.35,4.6,21.8,H+3,1.8,false,H-.2);nave(K,0,cp-1.2,22,26.4,8.4,1.4,true);
  cornisa(K,f,-.3,cp);cornisa(K,l,-.3,22);f.box(K.c,0,cp,6.45,6.65,0,.09);zoc(K,f,1.9,x-2);zoc(K,f,x+2,cp);zoc(K,l,1.6,26.4);for(const[F,b]of[[f,1.9],[l,1.6]]){F.box(K.g,-.12,b,0,1.5,0,.13);F.box(K.g,-.12,b-.3,1.5,2.9,0,.13)}
  portal(K,f,x,1);f.vano(K.g,K.z,5.5,.6,7.9,10.4,.28,.16,1);f.box(K.g,4.4,6.6,10.65,10.85,0,.42);f.poly(K.g,[[4.45,10.85],[6.55,10.85],[5.5,11.65]],0,.34);reja(K,f,5.5,.5,7.9,10.4);
  for(const[d,y]of[[9,8.4],[15,8.4]])l.vano(K.g,K.z,d,.5,y,y+1.7,.2,.13,1);
  /* espadaña de dos arcos */
  const y0=14.5,ar=(m)=>f.arco(m,.62,y0,16.2).reverse();f.box(K.c,1.5,6.2,H,y0,-.95,.05);f.poly(K.c,[[2,y0],[2,17.9],[5.7,17.9],[5.7,y0],...ar(4.72),...ar(2.98)],-.85,-.05);f.box(K.c,1.8,5.9,17.75,18,-.98,.08);f.poly(K.c,[[2.3,18],[5.4,18],[5.2,18.6],[4.6,18.8],[4.35,19.4],[3.35,19.4],[3.1,18.8],[2.5,18.6]],-.8,-.1);for(const q of[-1,1])f.poly(K.c,[[3.85+q*1.85,y0],[3.85+q*2.75,y0],[3.85+q*2.6,15.3],[3.85+q*2.1,15.7],[3.85+q*1.85,16.6]],-.75,-.15);
  f.box(K.h,3.8,3.9,19.4,21.4,-.5,-.4);f.box(K.h,3.4,4.3,20.5,20.6,-.5,-.4);for(const m of[2.98,4.72]){f.cil(K.h,m,-.45,.36,15.2,16,.2,8);f.box(K.h,m-.6,m+.6,16.15,16.27,-.52,-.38)}pinta(K,e1)}
 /* hospital, alrededor de un patio */
 {const K=juego(),f=new Fa(P(cp,0),u,o),W=L-cp,a=new Fa(P(L,0),w,ol.map(v=>-v)),xs=[4.1,17.9,23.4],xp=11;nave(K,cp,L,0,7.4,H,1.9,true,0,-.5);nave(K,28.4,L,7.4,19.1,H,1.9,false,0,-.5);nave(K,20,28.4,7.4,15.6,H-.8,1.8,false);nave(K,cp,28.4,15.6,22,H-.8,1.7,true);
  cornisa(K,f,0,W+.3);cornisa(K,a,-.3,19.1);f.box(K.c,0,W,6.45,6.65,0,.09);zoc(K,f,0,xp-2);zoc(K,f,xp+2,W);zoc(K,a,0,19.1);portal(K,f,xp,0);xs.forEach(x=>{baja(K,f,x);balcon(K,f,x)});balcon(K,f,xp);
  f.poly(K.g,[[7,7.6],[7.45,7.2],[7.9,7.6],[7.9,8.7],[7,8.7]],0,.16);for(const d of[4,9.6,15]){baja(K,a,d);balcon(K,a,d)}
  for(const[p,d,n,x]of[[P(cp+.02,7.4),u,w,[2,5,8]],[P(cp+.02,15.6),u,w.map(v=>-v),[2,5,8]]]){const b=new Fa(p,d,n);x.forEach(q=>{b.poly(K.z,b.arco(q,.85,0,3.4),0,.06);b.vano(K.g,K.z,q,.45,7.6,9.4,.14,.08,1)})}pinta(K,e2)}}
/* ---------- manzana del reloj, hoy ----------
   casa de la esquina, alas del ayuntamiento y casas de la calle Caridad: planta de la ortofoto, fachadas según fotos actuales.
   e: esquina de la plaza con Caridad; u: hacia la puerta de Gracia; v: Caridad abajo; ay: [principio, fin] del ayuntamiento; fin: [puerta de Gracia, puerta de los Ángeles] */
function Obra(s){const K={c:new G(),g:new G(),z:new G(),pu:new G(),h:new G(),t:new G(),zo:new G(),cr:new G()};
 const ANZ={b(f,x,y,a=.6,al=2.45){f.vano(K.g,K.z,x,a,y,y+al,.2,.13,1);f.box(K.h,x-a-.45,x+a+.45,y-.42,y-.28,0,.75);for(let q=-a-.4;q<=a+.41;q+=.25)f.box(K.h,x+q-.025,x+q+.025,y-.28,y+.72,.68,.73);f.box(K.h,x-a-.45,x+a+.45,y+.72,y+.8,.66,.75);for(const q of[-1,1])f.box(K.h,x+q*(a+.42)-.03,x+q*(a+.42)+.03,y+.72,y+.8,0,.7)},
  v(f,x,y,a=.55,al=1.05){f.vano(K.g,K.pu,x,a,y,y+al,.2,.13,1)},r(f,x,y,a=.55,al=1.7){f.vano(K.g,K.z,x,a,y,y+al,.18,.13,1);for(let q=-2;q<3;q++)f.box(K.h,x+q*a*.4-.02,x+q*a*.4+.02,y,y+al,.16,.2)},
  p(f,x,y,a=.95,al=2.5){f.poly(K.g,f.arco(x,a+.27,0,al),-.05,.12);f.poly(K.pu,f.arco(x,a,0,al),-.05,.17)},a(f,x,y,a=.55,al=1.5){f.vano(K.g,K.cr,x,a,y,y+al,.22,.13);f.aro(K.g,x,y+al+.1,a+.28,a+.5,.35,2.8,0,.24,8)},
  o(f,x,y){f.aro(K.g,x,y,.4,.62,0,6.2832,-.02,.14,12);f.aro(K.cr,x,y,0,.4,0,6.2832,-.02,.1,12)},q(f,x,y){f.box(K.pu,x-1.05,x+1.05,0,2.9,-.05,.1);f.box(K.g,x-1.3,x-1.05,0,2.9,-.05,.14);f.box(K.g,x+1.05,x+1.3,0,2.9,-.05,.14);f.box(K.g,x-1.3,x+1.3,2.9,3.2,-.05,.16)}};
 const cara=(p,dir,o,w,H,L,m={})=>{const f=new Fa(p,dir,o),w2=w/2;f.box(K.c,-w2,w2,H-.75,H-.4,0,.3);f.box(K.c,-w2,w2,H-.4,H,0,.52);f.box(K.g,-w2,-w2+.45,0,H-.75,0,.1);f.box(K.g,w2-.45,w2,0,H-.75,0,.1);if(m.im)f.box(K.c,-w2,w2,m.im,m.im+.2,0,.16);const pt=L.filter(l=>l[0]==='p'||l[0]==='q').map(l=>[l[1]-1.35,l[1]+1.35]).sort((a,b)=>a[0]-b[0]);let x=-w2;for(const[a,b]of[...pt,[w2,w2]]){if(a>x+.05)f.box(K.zo,x,a,0,m.zo||1.05,0,.08);x=b}L.forEach(l=>ANZ[l[0]](f,...l.slice(1)));return f};
 /* cuerpo con tejado a dos aguas paralelo a la fachada; las medianeras quedan blancas */
 const cuerpo=(p,dir,o,w,d,H,cam)=>{const f=new Fa(p,dir,o),w2=w/2,R=Math.min(2.6,d*.22);K.c.prism(sq(add(p,o,-d/2),dir,w,d),0,H/VX);K.t.q(f.X(-w2,H+.05,.6),f.X(w2,H+.05,.6),f.X(w2,H+R,-d/2),f.X(-w2,H+R,-d/2));K.t.q(f.X(w2,H+.05,-d-.3),f.X(-w2,H+.05,-d-.3),f.X(-w2,H+R,-d/2),f.X(w2,H+R,-d/2));for(const q of[-1,1])K.c.t(f.X(q*w2,H,0),f.X(q*w2,H,-d),f.X(q*w2,H+R-.1,-d/2));if(cam!==undefined){f.box(K.c,cam-.5,cam+.5,H+.3,H+R+1.5,-d/2-.4,-d/2+.4);f.box(K.t,cam-.62,cam+.62,H+R+1.5,H+R+1.68,-d/2-.52,-d/2+.52)}
  const at=new Fa(add(p,o,-d),dir.map(q=>-q),o.map(q=>-q));for(let x=-w2+2;x<w2-1;x+=3.4){at.vano(K.c,K.z,x,.5,1.4,2.7,.05,.06,1);at.vano(K.c,K.z,x,.5,6,7.4,.05,.06,1)}};
 /* casa encalada de dos o tres plantas; i cambia el orden de huecos */
 const casa=(p,dir,o,w,d,H,i)=>{const n=w>8.6?3:2,X=j=>-w/2+(j+.5)*w/n,l=[];for(let j=0;j<n;j++){l.push(j===i%n?[i%2?'q':'p',X(j)]:['r',X(j),1.35]);l.push(['b',X(j),5.6,.58,2.35]);if(H>12.5)l.push(i%5===2?['b',X(j),9.6,.5,2]:['v',X(j),10,.5,1])}cuerpo(p,dir,o,w,d,H,w/2-1.4);cara(p,dir,o,w,H,l,{im:i%2?0:4.5});if(i%5===2){const f=new Fa(p,dir,o);for(let q=-w/2+.6;q<w/2;q+=(w-1.2)/4)f.box(K.c,q-.28,q+.28,H,H+1.15,-.1,.3);f.box(K.c,-w/2,w/2,H+.25,H+.75,0,.2)}},
 /* hilera pegada: de p a lo largo de dir, L metros; fondo fijo o según la distancia al muro; cabos: testeros con ventanas */
 hilera=(p,dir,o,L,fondo,i0,cabos=[])=>{const AN=[8.8,7.4,10,7.2,8.4,9.4,7],AL=[13.4,10.9,14.1,11.6,12.8,10.6,13.8,11.2],w=[];let t=0;for(let i=0;t<L-3.6;i++){w.push(AN[(i*3+i0)%7]);t+=w[w.length-1]}let x=0;w.forEach((q,i)=>{const a=q*L/t,d=typeof fondo==='function'?fondo(x+a/2):fondo,H=AL[(i*3+i0)%8],P=add(p,dir,x+a/2);casa(P,dir,o,a,d,H,i+i0);
   [[0,-1],[w.length-1,1]].forEach(([e,g])=>{if(i!==e||!cabos.includes(g))return;const f=[add(add(P,dir,g*a/2),o,-d/2),o,dir.map(v=>v*g),d,H];cara(...f,d>7?[['r',-d/4,1.35],['r',d/4,1.35],['b',-d/4,5.6],['b',d/4,5.6]]:[['r',0,1.35],['b',0,5.6]])});x+=a})},
 fin=()=>{el(K.c,M.cal,s);el(K.g,mk({p:'cal',size:9,rel:1.4,c:'#e9d6ae'}),s,{cast:false});el(K.z,M.negro,s,{cast:false});el(K.pu,puerta,s,{cast:false});el(K.cr,mk({p:'cal',size:12,rel:.4,c:'#8d918f'}),s,{cast:false});el(K.h,mk({p:'madera',size:6,rel:.4,c:'#3a3c40'}),s,{cast:false});el(K.t,M.teja,s);el(K.zo,zocalo,s,{cast:false})};
 return{K,cara,cuerpo,casa,hilera,fin}}
function manzana(e,u,v,ay,fin,s,A=15.4){const{K,cara,cuerpo,casa,fin:cierra}=Obra(s),ou=right(u).map(q=>-q),ov=right(v),U=[ou,ov].map((o,i)=>{const w=i?u:v;return o[0]*w[0]+o[1]*w[1]>0?o.map(q=>-q):o});
 /* esquina: tres alturas y tejado a cuatro aguas, del que sale la torre */
 {const Bq=16.2,H=14.8,c=[e,add(e,u,A),add(add(e,u,A),v,Bq),add(e,v,Bq)],V=(q,y)=>[q[0],y/VX,q[1]],al=off(c,.6,true),am=off(c,-.6,true),L=len(sub(al[0],al[2]))>len(sub(am[0],am[2]))?al:am,m=mid(c[0],c[2]);K.c.prism(c,0,H/VX);L.forEach((q,i)=>K.t.t(V(q,H+.05),V(L[(i+1)%4],H+.05),V(m,H+3.1)));
  cara(add(e,u,A/2),u,U[0],A,H,[['p',-4.4],['p',.9],['r',5.2,1.5],['a',-1.8,6.1,.6,1.8],['v',-4.6,11],['v',1.4,11],['v',5.4,11]],{zo:1.3});
  cara(add(e,v,Bq/2),v,U[1],Bq,H,[['a',-5.3,1.7,.62,1.6],['o',-2.6,3.6],['p',.2],['p',5],['a',-5.3,6.3,.6,1.8],['o',-2.4,8.4],['b',.3,6.2],['a',5,6.3,.55,1.7],['v',-5.3,11.2],['v',.3,11.2],['v',5,11.2]],{zo:1.5});
  /* alas del ayuntamiento, con el mismo orden de balcones */
  [[A,ay[0]],[ay[1],fin[0]]].forEach(([a,b],k)=>{const w=b-a;if(w<2)return;const p=add(e,u,(a+b)/2),n=Math.max(1,Math.round(w/3.3)),X=i=>-w/2+(i+.5)*w/n,l=[];for(let i=0;i<n;i++){l.push(['b',X(i),6.2,.6,2.5],['v',X(i),10.7,.42,.85]);l.push(k?(i===n-1?['p',X(i)]:['r',X(i),1.6]):(i?['r',X(i),1.6]:['p',X(i)]))}cuerpo(p,u,U[0],w,10.2,13.4);cara(p,u,U[0],w,13.4,l,{zo:1.35})});
  /* crujía trasera del ayuntamiento, sobre la línea del muro */
  {const w=fin[0]-ay[0]+7,p=add(add(e,u,fin[0]-w/2),U[0],-10);cuerpo(p,u,U[0],w,6.4,10.6)}
  /* calle Caridad: casas encaladas de dos y tres plantas, sin huecos entre ellas */
  const T=fin[1]-Bq,cas=[[9.4,13.6,0],[7.4,11.2,1],[9.8,14.2,2],[7.2,11.6,3],[8.2,12.8,4]],su=cas.reduce((a,q)=>a+q[0],0);let x=Bq;cas.forEach(([w0,H,i])=>{const w=w0*T/su;casa(add(e,v,x+w/2),v,U[1],w,11.4,H,i);x+=w})}
 cierra()}
return{Obra,manzana,misericordia,calvario,ayuntamiento,santaMaria,magdalena,sanJuan,sanFrancisco,fuente}};
