import {attrazioni, eventi} from "./dati.js";
import { attrazioniAperte, ordinaPerAttesa } from "./attrazioni.js";

const pausa= (ms: number)=>new Promise((resolve)=>setTimeout(resolve,ms));
//pausa(1000).then(()=>console.log("Passato un secondo")).catch((err)=>console.log("errore: ", err));

async function prova() {
    console.log("attendo...");
    await pausa(1000);
    console.log("fatto");
    return 42;
}


async function caricaAttrazioni() {
    await pausa(800);
    if (Math.random()<0.33) throw new Error("Errore di rete A");
    else return attrazioni;
}

async function caricaEventi() {
    await pausa(800);
    if (Math.random()<0.33) throw new Error("Errore di rete E");
    else return eventi;
}

async function mostraAttesa() {
    try{
        const lista=await caricaAttrazioni();
        console.log(ordinaPerAttesa(attrazioniAperte(lista)));
    }catch(errore){
        const messaggio=errore instanceof Error ? errore.message: String(errore);
        console.log("impossibile caricare le attese: ", messaggio);
    }
}

async function mostraEventi() {
    try{
        const listaE=await caricaEventi();
        console.log(listaE);
    }catch(errore){
        const messaggio=errore instanceof Error ? errore.message: String(errore);
        console.log("impossibile caricare gli eventi: ", messaggio);
    }
}
try{
    const [a,e]=await Promise.all([caricaAttrazioni(), caricaEventi()]);
    console.log(a, e);
}catch(errore){
    const messaggio=errore instanceof Error ? errore.message: String(errore);
    console.log(messaggio);
}

async function conTentativi<T>(funzione: ()=>Promise<T>, max=3) {
    for (let tentativo=1; tentativo<=max; tentativo++){
        try{
            const res=await funzione();
            console.log(res);
        } catch(errore){
            const messaggio=errore instanceof Error ? errore.message: String(errore);
            console.log("Tentativo ", tentativo, "fallito: ", messaggio);
            if (tentativo==max) throw new Error("Numero massimo di tentativi raggiunto");
            else await pausa(500);
        }
    }
}

const lista=await conTentativi(caricaAttrazioni);
console.log(lista);