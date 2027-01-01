# La mia libreria

Versione 2.4.1

App personale: catalogo dei libri, "dov'è?", riordino consigliato, aggiunta con ISBN. Funziona offline.

## File

- `index.html`: pagine e stile
- `app.js`: logica, `VERSIONE`
- `altro.js`: generi, copertine, ritaglio dei dorsi, conferma della foto, consigli
- `libri.js`: libri letti dalle foto, un lotto per foto
- `sw.js`: uso offline, `CACHE` con la versione
- `lettore/`: lettore di codici a barre (zxing-wasm, MIT)
- `jost.woff2`: carattere (OFL)

## Regole

- A ogni modifica alzare la versione in `app.js`, `sw.js` e `LEGGIMI.md`
- Consegna: zip dei soli file cambiati, `libreria-X.Y.Z.zip`
- Non cambiare la chiave `la-mia-libreria-v1`: contiene i libri salvati
- Non cambiare gli `id` dei libri né dei lotti già pubblicati
- Foto nuova: aggiungere un lotto a `LOTTI`. Stesso `mobile` per lo stesso mobile, `da` è il primo ripiano (0 = in alto)
- Novità: prima demo, poi attendere il "vai"

## Archivi ISBN

- Google Libri: `www.google.com/books/feeds/volumes`, senza chiave, letto come script in un iframe isolato (servizio vecchio: può chiudere)
- SBN non usato: dal sito dell'app le richieste sono bloccate (verificato il 2027-01-01)
- Open Library: `openlibrary.org/api/books`

## Foto dei ripiani

- L'app manda la foto a Gemini (veloce: 3.6-flash, 3.5-flash-lite, 3.8-flash; precisa: 3.8-flash per primo)
- Chiave solo nel telefono, voce `la-mia-libreria-gemini`: mai nei file né nella copia di sicurezza
- Bozza da controllare: `la-mia-libreria-bozza`

## Generi, copertine e dorsi

- `g` genere principale, `gg` altri generi, `gk` generi già controllati. `VEC`: generi uniti delle versioni vecchie, validi finché non vengono divisi
- `cop`: `g:id` Google Libri, `o:numero` Open Library, `f` foto propria. Le copertine si caricano da internet
- `ed` editore, `ie` ISBN preso dall'edizione scelta
- Dorsi e copertine fotografate: IndexedDB `la-mia-libreria-img`, chiavi `d:id` e `c:id`; entrano nella copia di sicurezza (`img`)
- Goodreads non usato: niente chiavi nuove dal 2020, estrazione vietata dai termini
- Consigli: `st.con` ultimi, `st.des` mi interessano, `st.no` scartati

## Mobili

- `m.rip` è una lista piatta: colonna 1 dall'alto in basso, poi colonna 2 e così via
- `m.col` ripiani per colonna, `m.lar` larghezze, `m.vuoti` caselle segnate vuote, `m.stanza`
- `sistema()` completa i dati delle versioni vecchie

## Versioni

- 2.4.1: righe di Gemini lette campo per campo anche se ne manca uno (`rigaLibro`); libri salvati male riconosciuti e sistemati rifacendo la foto (`rovinato`); correzione a pagina intera con testo conservato (`la-mia-libreria-testo`); schermo rimisurato dopo la tastiera; tolto il bordo rosso della scheda
- 2.4.0: gruppo "Letterature" (21 paesi) tra i generi, secondo il paese dell'autore; assegnate una volta agli autori noti (`AUT`, `st.lt`), le altre con "Proponi i generi" (`gl` = letteratura già controllata). Non per manga, fumetti e saggi
- 2.3.1: correzione e aggiunta nell'elenco della foto dentro la pagina, non più in una finestra (su iPhone i tasti non rispondevano); correzioni applicate anche ai libri già in libreria; niente tastiera automatica; errori visibili
- 2.3.0: consegna unica. 35 generi, più di uno per libro, filtro e proposte; scheda senza dove e posizione; aggiunta e ordine nella conferma della foto; scelta delle copertine; dorsi ritagliati dalla foto; Consigli
- 1.9.0: stato "In lettura" (`st`: `I`) nella scheda, in elenco e nei filtri
- 1.8.3: "Sistema i titoli" in maiuscolo con Gemini e conferma (`tk` = titolo già controllato); libri nuovi già nello stile giusto
- 1.8.2: swipe con Sposta ed Elimina in entrambi gli elenchi, scelta del ripiano sul disegno, trattini bassi tolti dai titoli salvati (una volta, `st.tb`)
- 1.8.1: barra in basso fuori dallo scorrimento (su iPhone restava a metà schermo), scorre solo `main`; niente trattini bassi nei titoli letti dalle foto
- 1.8.0: Elenco di un ripiano con trascinamento, swipe per eliminare, aggiunta nel ripiano scelto da foto, codice o a mano
- 1.7.0: "Trova" a tutto schermo, solo il libro cercato a colori (consegnata insieme alla 1.8.0)
- 1.6.1: Google Libri al posto di SBN, che blocca le richieste dall'app; genere proposto, serie riconosciute
- 1.6.0: non letto come stato iniziale, voto da 0 a 5 con mezze stelle (campo `v`, assente = senza voto), filtro e ordine per voto
- 1.5.0: Casa con "Disegno", "Riempi" e "Svuota" separati, ridisegno da foto, aggiungi o sostituisci, casella successiva, svuotamento annullabile (`la-mia-libreria-annulla`)
- 1.4.0: lettura foto a pezzi, libri contati in diretta, modelli veloci con poco ragionamento, cambio modello se Google non risponde, letture interrotte conservate
- 1.3.2: avviso a fine lettura da ogni pagina, pallino su Aggiungi, "Forse doppione", illeggibili ripetuti non spuntati
- 1.3.1: indirizzo della chiave Gemini da copiare, al posto del link che si bloccava
- 1.3.0: scheda con i dettagli, letto e da leggere (campo `st`: `L` o `D`), filtro in Elenco
- 1.2.0: stanze, mobili a colonne disegnati, forma da foto, risposta con stanza, ripiano e lato, riordino per mobile, stanza o casa
- 1.1.0: foto dei ripiani dall'app, controllo prima di salvare, libri già presenti riconosciuti
- 1.0.0: prima versione, 75 dorsi dalla prima foto (69 letti, 6 da controllare)
