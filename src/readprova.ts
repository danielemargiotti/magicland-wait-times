import {readFile} from "node:fs/promises";

const percorso=new URL("../data/attrazioni.json", import.meta.url);
const testo=await readFile(percorso, "utf-8");
const dati=JSON.parse(testo);
console.log(dati);
