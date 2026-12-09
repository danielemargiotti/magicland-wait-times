const attrazione={nome: "Cagliostro", attesa:15, stato: "disponibile"};
const lista=[attrazione];
lista.push({nome:"Shock", attesa: 5, stato: "disponibile"});
lista.push({nome:"Le Rapide", attesa:0, stato:"Non disponibile"});

function stampaAttrazione(a){
    if (a.stato==="disponibile") console.log(`${a.nome} ${a.stato}: attesa ${a.attesa} minuti`);
    else console.log(`${a.nome} ${a.stato}`);
}
for (const a of lista){
    stampaAttrazione(a);
}

function attrazioniAperte(lista){
    const aperte=[]
    for (const a of lista)
        if (a.stato==="disponibile") aperte.push(a);
    return aperte;
}

function ordinaPerAttesa(lista){
    return [...lista].sort((a,b)=>a.attesa-b.attesa);
}
console.log(ordinaPerAttesa(attrazioniAperte(lista)));