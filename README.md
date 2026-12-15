# magicland-wait-times

Sito web con tempi di attesa live delle attrazioni di un parco divertimenti. Progetto per imparare React, Node e WebSocket.

## Stato 
Settimana 1: setup e basi di JavaScript

## Come usarlo

Requisiti: Node 20 (vedi `.nvmrc`).

```
npm install
npm start -- --help
```

### Opzioni

| Opzione | Cosa fa |
|---|---|
| `--stato aperta\|chiusa` | mostra solo le attrazioni in quello stato |
| `--max-attesa N` | mostra solo le attrazioni con attesa fino a N minuti |
| `--ordina` | ordina per attesa crescente |
| `-h`, `--help` | mostra l'aiuto |

I dati sono letti da `data/attrazioni.json`. Gli elementi con forma non valida vengono scartati e segnalati. In caso di errore il programma stampa un messaggio e termina con codice `1`.

### Esempio

```
npm start -- --stato aperta --ordina
```

```
Shock: 5 min (aperta)
Cagliostro: 15 min (aperta)
Attesa media: 10.0 min
```

### Controllo dei tipi

```
npm run check
```