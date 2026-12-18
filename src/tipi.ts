export type Stato="aperta"|"chiusa";

export interface Attrazione{
    id: number;
    nome: string;
    attesa: number;
    stato: Stato;
}

export interface Evento{
    titolo: string;
    ora: string;
}