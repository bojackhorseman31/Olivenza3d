/* Fichas: foto (histórica si la hay) y enlace de cada lugar con nombre. */
const FOTO=(()=>{const A=['Axel Cotón Gutiérrez','CC BY-SA 4.0'],G=['GualdimG','CC BY-SA 4.0'],S=['Benjamin Smith','CC BY-SA 4.0'];return{
alconchel:['Puerta de Alconchel, foto actual',...A,'Puerta_de_Alconchel_(Olivenza).jpg'],
sebastian:['Puerta de San Sebastián, foto actual',...A,'Puerta_de_San_Sebastián_(Olivenza)_01.jpg'],
homenaje:['Castillo y torre del homenaje, foto actual',...A,'Castillo_y_Torre_del_Homenaje_de_Olivenza.jpg'],
santamaria:['Santa María del Castillo y, al fondo, la torre del Reloj, foto actual',...A,'Iglesia_de_Santa_María_del_Castillo_(Olivenza).jpg'],
magdalena:['Santa María Magdalena, foto actual',...A,'Iglesia_Santa_María_Magdalena_(Olivenza)_01.jpg'],
sanjuan:['El convento de San Juan de Dios visto desde el castillo, foto actual',...A,'Convento_San_Juan_de_Dios_(Olivenza)_01.jpg'],
principe:['Baluarte del Príncipe, foto actual',...A,'Baluarte_del_Príncipe_(Olivenza).jpg'],
vista:['Olivenza desde el castillo, foto actual',...A,'Vista_de_Olivenza_desde_el_Castillo.jpg'],
misericordia:['Capilla del Espíritu Santo, foto actual',...G,'Capela_do_Espírito_Santo,_Olivença_01.jpg'],
reloj:['Torre del Reloj, foto actual',...G,'Torre_do_Relógio,_Olivença_01.jpg'],
calvario:['Puerta del Calvario, foto actual',...S,'Olivenza_-_Puerta_del_Calvario_-_01.jpg'],
ayuntamiento:['Ayuntamiento y torre del Reloj, foto actual',...S,'Olivenza_-_Town_hall_-_01.jpg'],
caballeria:['Cuartel de caballería, foto actual','Arturo López Gallego','CC BY-SA 3.0 ES','Olivenza_Cuartel_de_Caballería.JPG'],
toros:['Interior de la plaza de toros, foto actual','Thecrasher83','CC BY-SA 4.0','Plaza_de_toros_de_Olivenza.jpg'],
maqueta:['Maqueta de las murallas de Olivenza','José Luis Filpo Cabana','CC BY 3.0','Muralla_abaluartada_de_Olivenza.jpg'],
patio:['Patio del castillo, foto actual','José Luis Filpo Cabana','CC BY 3.0','Patio_del_Castillo_de_Olivenza.jpg'],
sanfrancisco:['La puerta antes de su derribo en 1929, en el panel que hoy la recuerda','Foto del panel: Rúdisicyon','CC BY-SA 4.0','Totem_Porta_de_São_Francisco,_Olivença._06-25.jpg'],
duarte:['Olivenza dibujada por Duarte de Armas hacia 1509','Duarte de Armas','Dominio público','DuarteDArmas-Olivença1.jpg'],
fortalezas:['Olivenza en el Livro das Fortalezas, hacia 1509','Duarte de Armas','CC BY-SA 3.0','Livro_das_Fortalezas_24-_Olivença.jpg'],
mallet:['Olivenza en un tratado de fortificación del siglo XVII','Alain Manesson Mallet','Dominio público','Manesson-Travaux-de-Mars_9643.tif']}})();
const WEB=(()=>{const P='https://lospueblosmasbonitosdeespana.org/pueblos/olivenza/pois/',Q='Pueblos más Bonitos',W='https://es.wikipedia.org/wiki/';return{
med:[P+'ciudadela-y-muralla-medieval',Q],alc:[P+'alcazar-y-torre-del-homenaje',Q],mus:[P+'museo-etnografico-gonzalez-santana',Q],cal:[P+'muralla-abaluartada-y-puerta-del-calvario',Q],
sj:[P+'convento-de-san-juan-de-dios-o-de-la-concepcion',Q],mis:[P+'capilla-del-espiritu-santo-casa-de-misericordia',Q],ayu:[P+'palacio-municipal',Q],cue:[P+'aljibe-de-la-fuente-de-la-cuerna',Q],
sm:[W+'Iglesia_de_Santa_María_del_Castillo_(Olivenza)','Wikipedia'],mg:[W+'Iglesia_de_Santa_María_Magdalena_(Olivenza)','Wikipedia'],tor:[W+'Plaza_de_Toros_de_Olivenza','Wikipedia'],
cas:[W+'Castillo_de_Olivenza','Wikipedia'],rec:[W+'Recinto_abaluartado_de_Olivenza','Wikipedia'],oli:[W+'Olivenza','Wikipedia'],
via:['https://www.viajeroscallejeros.com/que-ver-en-olivenza/','Viajeros Callejeros'],lar:['https://miscastillos.blog/wp-content/uploads/2017/10/olivenza-fortificaciones-recopilacic3b3n-rafael-lara.pdf','R. Lara, PDF'],
sit:['https://www.historyofwar.org/articles/siege_olivenza_1811_1st.html','History of War, en inglés']}})();
/* nombre: [web, imágenes; en «Hoy» sale primero la última] */
const FICHA={'Castillo templario':['cas'],'Puerta de San Sebastián':['med','sebastian'],'Puerta de Alconchel':['via','alconchel'],'Puerta de los Ángeles':['via'],'Puerta de Gracia':['lar'],
'Torre albarrana':['cas','homenaje'],'Muralla de Don Dinis':['med','duarte','maqueta'],'Torre del homenaje':['alc','duarte','homenaje'],'Alcázar':['alc','fortalezas','patio'],'Foso y barbacana':['cas','duarte'],
'El Postigo':['lar'],'Cerca fernandina':['lar'],'Huella de la fernandina':['lar'],'Torreones del este':['lar'],'Cerca manuelina':['lar','fortalezas'],'Torreón de Santa Quiteria':['lar'],
'Santa María del Castillo':['sm','fortalezas','santamaria'],'La Magdalena':['mg','magdalena'],'Convento de San Juan de Dios':['sj','sanjuan'],'Convento de San Francisco':['lar'],'Casa de la Misericordia':['mis','misericordia'],'Ayuntamiento':['ayu','ayuntamiento'],'Torre del Reloj':['lar','duarte','reloj'],'Plaza de toros':['tor','toros'],
'Puerta del Calvario':['cal','calvario'],'Puerta de San Francisco':['lar','sanfrancisco'],'Puerta Nueva':['lar'],'Hornabeque':['rec','mallet'],'Revellín de la Cuerna':['cue'],'Fuerte de San Juan':['lar'],'Brecha de San Pedro':['sit'],'Baterías francesas':['sit'],
'Cuartel del Pozo':['lar'],'Panadería del Rey':['mus','patio'],'Cuartel de caballería':['lar','caballeria'],'Caballerizas':['cas'],'Barrios de extramuros':['oli','vista']};
