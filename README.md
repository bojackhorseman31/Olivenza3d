# Olivenza3d
Murallas de la ciudad de Olivenza a lo largo del tiempo.

![Olivenza en 1801](docs/captura.jpg)

Maqueta 3D interactiva que recorre once épocas, de hacia 1230 a hoy: el castillo templario, la muralla de Don Dinis, las cercas medievales y la fortificación de nueve baluartes. Al cambiar de época, la ciudad se construye con andamios, obreros y grúas.

## Verla en tu ordenador

Descarga el repositorio y abre `index.html` en el navegador. No hay nada que instalar ni compilar. Hace falta conexión a internet, porque three.js y las tipografías se cargan de la red.

## Publicarla en GitHub Pages

1. En el repositorio, entra en **Settings → Pages**.
2. En **Source**, elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.

A los pocos minutos estará en `https://bojackhorseman31.github.io/Olivenza3d/`.

## Cómo se maneja

- **Tocar** el mapa: la cámara planea hasta ese punto.
- **Mantener pulsado**: vuela hacia el dedo.
- **Arrastrar**: mirar alrededor. **Pellizcar** o usar la rueda: acercarse y alejarse.
- **Línea de tiempo**: elige la época o reprodúcelas seguidas.
- Los nombres aparecen al acercarse. Al tocarlos se abre una ficha con foto y enlace.
- **Banderita**: cambia entre español, portugués e inglés. La página recuerda la elección.

Para enlazar directamente a un idioma, añade `#pt` o `#en` al final de la dirección.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Interfaz, estilos, textos de método y bibliografía en español |
| `js/idiomas.js` | Selector de idioma y cambio de textos |
| `js/textos-pt.js`, `js/textos-en.js` | Traducciones al portugués y al inglés |
| `js/datos.js` | Épocas y sus textos, coordenadas de murallas, calles y barrios, línea de tiempo |
| `js/fichas.js` | Fotos, créditos y enlaces de cada lugar |
| `js/taller.js` | Texturas dibujadas por código y piezas básicas: muros, torres, casas |
| `js/obra.js` | Animación de construcción: hiladas, andamios, obreros, grúas y polvo |
| `js/monumentos.js` | Puerta del Calvario, iglesias, ayuntamiento, conventos y casas del perímetro de la muralla |
| `js/plazas.js` | Paseo Grande y Paseo Chico, con su empedrado |
| `js/gente.js` | Ropa de los vecinos en cada época |
| `js/calles.js` | Nombres portugueses de las calles y sus placas de azulejo (desactivadas: `VER_PLACAS`) |
| `js/mapa.js` | Escena: terreno, edificios, gente, cámara, vuelo, sombras y nombres |
| `favicon.ico`, `iconos/` | Icono de la pestaña y de la pantalla de inicio |
| `fotos/` | Fotos y grabados de las fichas |

Los scripts comparten variables globales y deben cargarse en el orden de `index.html`.

El texto de partida es el español. Si cambias una época, una ficha o un nombre, cambia también las dos traducciones: un nombre o un botón sin traducir sale en español.

## Qué es real y qué es ilustrativo

La planta de murallas y calles está calcada de OpenStreetMap, con una precisión aproximada de 2 a 3 m. Las casas, los campos, las figuras, el orden de las obras y los caminos antiguos son ilustrativos. El detalle está en la página, en «Fuentes y método».

## Créditos

Las fotos tienen autores y licencias propias: consulta [CREDITOS.md](CREDITOS.md).
