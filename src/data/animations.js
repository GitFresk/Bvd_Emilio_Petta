// Descrivi qui le tue sprite sheet. Metti i file in public/sprites/.
//  frames      = numero totale di fotogrammi
//  columns     = fotogrammi per riga nella griglia (una sola riga = frames)
//  frameWidth / frameHeight = dimensioni in pixel di UN fotogramma
//  fps         = velocita' di riproduzione
//  loop        = true: ripete all'infinito, false: si ferma sull'ultimo fotogramma
//  right / bottom = posizione in pixel rispetto all'angolo in basso a destra della scena
//  delay       = (opzionale) ms di attesa prima che parta, mostrando il primo fotogramma
//  z           = (opzionale) livello di sovrapposizione
const base = import.meta.env.BASE_URL + 'sprites/'

// Ingrandimento dell'intera scena (shaker + bicchiere): 1 = dimensione originale,
// 0.5 = meta', 0.3 = un terzo. Abbassalo finche' tutto sta nello schermo.
export const sceneScale = 0.6

// Valori misurati sulle tue sprite sheet. La linea del "terreno" e' la base del bicchiere (bottom: 0);
// right/bottom allineano i livelli in modo che shaker, getto e bicchiere coincidano.

const POUR = { src: base + 'shaker-pour.png', frames: 9, columns: 9, frameWidth: 256, frameHeight: 256, fps: 8, loop: false, right: 0, bottom: 72, z: 2 }

// Livello SHAKER: stati float, shake, pour, pourBack
export const shaker = {
  // fermo: dondola (4 fotogrammi da 96x128)
  float: { src: base + 'shaker-float.png', frames: 4, columns: 4, frameWidth: 96, frameHeight: 128, fps: 4, loop: true, right: 89, bottom: 149 },
  // mentre scorri: si agita (11 fotogrammi da 384x128)
  shake: { src: base + 'shaker-shake.png', frames: 11, columns: 11, frameWidth: 384, frameHeight: 128, fps: 14, loop: true, right: -61, bottom: 149 },
  // fine pagina: toglie il tappo e versa (9 fotogrammi da 256x256)
  pour: POUR,
  // dopo aver versato: stessi fotogrammi al contrario (getto che si ferma, shaker che si raddrizza),
  // poi resta fermo sul primo fotogramma mentre il bicchiere finisce la guarnizione
  pourBack: { ...POUR, reverse: true },
}

// Livello BICCHIERE: compare a fine pagina; ghiaccio, drink e guarnizione (14 fotogrammi da 180x256)
export const glass = {
  src: base + 'glass-fill.png', frames: 14, columns: 14, frameWidth: 180, frameHeight: 256,
  fps: 8, loop: false,
  right: -8, bottom: 0,
  delay: 0, // stesso fps dello shaker: il drink inizia a salire quando compare il getto
  z: 1,
}
