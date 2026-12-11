export type Stato="aperta"|"chiusa";

export interface Attrazione{
    nome: string;
    attesa: number;
    stato: Stato;
}

export interface Evento{
    titolo: string;
    ora: string;
}