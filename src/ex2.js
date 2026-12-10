const attrazioni = [
  { nome: "Cagliostro", attesa: 15, stato: "aperta" },
  { nome: "Shock", attesa: 5, stato: "aperta" },
  { nome: "Le Rapide", attesa: 0, stato: "chiusa" },
];

const aperte=attrazioni.filter((a)=>a.stato==="aperta");
console.log(aperte);

const nomi=attrazioni.map((a)=>a.nome);
console.log(nomi);

const attesaTotale=attrazioni.reduce((somma,a)=>somma+a.attesa,0);
console.log(attesaTotale);

const testo=JSON.stringify(attrazioni, null, 1);
console.log(testo);