import {attrazioni, eventi} from "./dati.js";
import { attrazioniAperte, ordinaPerAttesa } from "./attrazioni.js";

const pausa= (ms)=>new Promise((resolve)=>setTimeout(resolve,ms));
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
        console.log("impossibile caricare le attese: ", errore.message);
    }
}

async function mostraEventi() {
    try{
        const listaE=await caricaEventi();
        console.log(listaE);
    }catch(errore){
        console.log("impossibile caricare gli eventi: ", errore.message);
    }
}
try{
    const [a,e]=await Promise.all([caricaAttrazioni(), caricaEventi()]);
    console.log(a, e);
}catch(errore){
    console.log(errore.message);
}

async function conTentativi(funzione, max=3) {
    for (let tentativo=1; tentativo<=max; tentativo++){
        try{
            res=await funzione();
            console.log(res);
        } catch(errore){
            console.log("Tentativo ", tentativo, "fallito: ", errore.message);
            if (tentativo==max) throw new Error("Numero massimo di tentativi raggiunto");
            else await pausa(500);
        }
    }
}

const lista=await conTentativi(caricaAttrazioni);
console.log(lista);