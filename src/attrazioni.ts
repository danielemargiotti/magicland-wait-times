import { Attrazione } from "./tipi.js";

export function stampaAttrazione(a: Attrazione){
    if (a.stato==="aperta") console.log(`${a.nome} ${a.stato}: attesa ${a.attesa} minuti`);
    else console.log(`${a.nome} ${a.stato}`);
}

export function attrazioniAperte(lista: Attrazione[]){
    return lista.filter((a)=>a.stato==="aperta");
}
export function ordinaPerAttesa(lista: Attrazione[]){
    return [...lista].sort((a,b)=>a.attesa-b.attesa);
}
export function nomiAttrazioni(lista: Attrazione[]){
    return lista.map((a)=>a.nome);
}

export function attesaMedia(lista:Attrazione[]){
    if (lista.length===0) return 0;
    return (lista.reduce((somma,a)=>somma+a.attesa,0))/lista.length;
}