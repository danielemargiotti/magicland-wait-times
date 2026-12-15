import { readFile } from "node:fs/promises";

import type { Attrazione, Stato } from "./tipi.js";
import { parseArgs } from "node:util";
import { ordinaPerAttesa, attesaMedia, stampaAttrazione } from "./attrazioni.js";

import { messaggioErrore } from "./errori.js";

const FILE_DATI=new URL("../data/attrazioni.json", import.meta.url);

interface Opzioni {
  stato?: string;
  "max-attesa"?: string;
  ordina?: boolean;
  help?: boolean;
}

async function leggiDati(): Promise<unknown> {
    const testo=await readFile(FILE_DATI, "utf-8");
    const dati=JSON.parse(testo);
    return dati;
}

function isAttrazione(x: unknown): x is Attrazione {
  if (typeof x !== "object" || x === null) {
    return false;
  }
  const o = x as Record<string, unknown>;
  if (typeof o.nome!== "string") return false;
  if (typeof o.attesa !== "number" || o.attesa < 0) return false;
  if ((o.stato==="aperta" || o.stato==="chiusa")===false) return false;
  return true;
}

async function leggiAttrazioni(): Promise<Attrazione[]> {
  const dati = await leggiDati();
  if(!Array.isArray(dati)) throw new Error("I dati non sono un array");
  const valide=dati.filter((a)=>isAttrazione(a));
  const scartate=dati.length-valide.length;
  if(scartate>0) console.log("Scartate: "+scartate);
  return valide;
}

function applicaOpzioni(lista: Attrazione[], opzioni: Opzioni): Attrazione[] {
    let risultato = lista;
    if (opzioni.stato !== undefined) {
        if (opzioni.stato !== "aperta" && opzioni.stato !== "chiusa")
            throw new Error(`Stato non valido: "${opzioni.stato}". Usa "aperta" oppure "chiusa".`);
        risultato = risultato.filter((a) => a.stato === opzioni.stato);
    }

    if(opzioni["max-attesa"]!==undefined){
        const maxAttesa=Number(opzioni["max-attesa"]);
        if(Number.isNaN(maxAttesa) || maxAttesa<0||opzioni["max-attesa"].trim() === "") throw new Error("Numero inserito non valido")
        risultato=risultato.filter((a)=>a.attesa<=maxAttesa);
    }

    if(opzioni.ordina) risultato=ordinaPerAttesa(risultato);

  return risultato;
}

const TESTO_AIUTO = `Uso: npm start -- [opzioni]

Opzioni:
  --stato aperta|chiusa   mostra solo le attrazioni in quello stato
  --max-attesa N          mostra solo le attrazioni con attesa fino a N minuti
  --ordina                ordina per attesa crescente |
  -h, --help              mostra l'aiuto
`;

async function main(): Promise<void> {
    const {values}=parseArgs({
        options:{
            stato:{type:"string"},
            "max-attesa":{type:"string"},
            ordina:{type:"boolean", default: false},
            help: {type: "boolean", short:"h"},
        },
    });
    if(values.help){
        console.log(TESTO_AIUTO);
        return;
    }
    const dati=await leggiAttrazioni();
    const risultato=applicaOpzioni(dati, values);
    for (const a of risultato) stampaAttrazione(a);
    if (risultato.length>0) console.log("Attesa media: "+attesaMedia(risultato).toFixed(1));
    else console.log("Nessuna attrazione trovata");
}

try {
  await main();
} catch (errore) {
  console.error("Errore: ",messaggioErrore(errore));
  process.exitCode=1;
}