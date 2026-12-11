import { attrazioniAperte, ordinaPerAttesa, attesaMedia, nomiAttrazioni } from "./attrazioni.js";
import { attrazioni } from "./dati.js";
console.log(attrazioniAperte(attrazioni));
console.log(ordinaPerAttesa(attrazioniAperte(attrazioni)));
console.log(nomiAttrazioni(attrazioni));
console.log(attesaMedia(attrazioniAperte(attrazioni)));
console.log(attesaMedia([]));