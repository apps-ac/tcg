# TCG
Versione 0.55.1

App personale per la collezione di carte One Piece e Pokémon, da usare con GitHub Pages.

- `index.html`: pagina, stili e siti permessi; `app.js`: codice. La versione è in `VERSIONE` (`app.js`) e va cambiata anche nel commento in cima a `index.html` e in ogni `?v=`: serve al pulsante "Aggiorna versione"; i colori dei set sono in cima agli stili (`data-s`).
- `carte.js`: carte e versioni di OP18, EB05, OP17, OP16, OP15, EB04 (solo JP), OP14, EB03, OP13, PRB02, OP12, OP11, EB02, OP10, OP09, OP08, PRB01, OP07, EB01, OP06, OP05, OP04, OP03, OP02, OP01.
- La collezione è salvata nel telefono, chiave `le-mie-carte-v1`: non cambiarla. Le voci sono `op:lingua:immagine`.
- Foto giapponesi di OP18 ed EB05: Samurai Sword Tokyo (base) e Fuji Card Shop (varianti, `FOTO_JP` in `carte.js`).
- Altre immagini caricate da Limitless TCG (il sito Bandai le blocca fuori dalle sue pagine). Se manca una lingua, si usa la stessa versione nell'altra e compare "Foto inglese" o "Foto giapponese".
- Dati: Koala Kollect (CC BY 4.0, https://github.com/hotavocado/koala-kollect-data) ed elenco ufficiale per OP18 ed EB05.
- Nuovo set: aggiungerlo a `GSET` e `NOMI`, più i colori `data-s`, in `index.html`.
- In inglese EB04 non è un set a parte: le sue carte stanno in OP14 e OP15.
- `LIM` in `index.html`: versione Limitless delle carte con codice di un altro set.
- `icona.png`: icona della schermata Home (file da caricare insieme agli altri).

## Pokémon
- Dati in `PK` dentro `carte.js`: lingua, set, numero stampato, immagine, nome italiano, nome giapponese, rarità. Voci salvate `pk:lingua:immagine`, lingua scelta in `langpk`.
- `30A` = 30° Anniversario (JP 146: 135 numerate, 3 Mew RGB, 8 energie; IT 169: 158 numerate, 3 Mew RGB, 8 energie MEE 009-016). `30K` = 30° Classic, 30 per lingua. Holo non contate a parte.
- Le Classic giapponesi sono 136-165/103; quelle italiane hanno il numero della carta originale (per esempio 4/102).
- Foto: Limitless TCG; i tre Mew RGB giapponesi da MonzaPTCG. Dati: TCGdex (MIT).

## Aggiungi tutte
- In Collezione, dentro un set: 1 copia a ogni carta mancante nella lingua scelta (One Piece: tutte o solo base), con conferma e Annulla. In modalità Togli un tocco toglie la carta, un altro la rimette con le copie di prima.

## Ere Pokémon
- `ERE` in `index.html`: ogni era ha nome ed elenco dei set. Era Megaevoluzione in italiano: DLR, 30A, 30K, PBL, CRI, POR, ASC, PFL, MEG. In giapponese per ora solo il 30°.
- Ventagli dei set (SETC, l'ultima carta sta al centro ed è la più cara): dal 31/12/2026 le carte di maggior valore. Pokémon: prezzi Cardmarket via TCGdex (mediana tra tendenza, 7 e 30 giorni; per l'italiano le carte inglesi, Pokémon diversi quando possibile). One Piece: prezzi TCGplayer via optcgapi.com. Dove il prezzo manca (molti set giapponesi, Gold Star, promo BW) scelta per rarità o per la carta occidentale corrispondente.
- Giapponese: 199 set in più oltre al 30° (carte.js, `JPK`, uno per riga; codici interni `jXY` e `jDS` per non confondersi con i set italiani; le chiavi salvate restano `pk:jp:CARTELLA_numero`). Dati: elenco ufficiale giapponese da PTCG-database (type-null, MIT), TCGdex, Bulbapedia (CC BY-NC-SA) per neo, VS, web, e-Card e PCG1-9, Pokémon Central Wiki per ADV2-5. Nei set con nomi tradotti male alla fonte il nome giapponese è ricostruito dal numero Pokédex; dove non è verificato manca. Foto (5° valore della carta): 0 Limitless, `j` `p` `w` Dittobase, un percorso = sito ufficiale pokemon-card.com, 2 = nessuna (solo Alph Lithograph di L1a). DP1-DP5 non hanno numero stampato di set: ordine del catalogo ufficiale, si mostra il DPBP#. Le carte comuni a Diamond e Pearl Collection stanno in entrambi. Esclusi mazzi, confezioni speciali, premi e promo senza numero. In GSET.jp i set per era; immagini delle ere in `J` dopo ERE.
- Sette ere fino a HeartGold & SoulSilver (GS, PT, DP, EXE, EC, NE, WZ), 40 set usciti in italiano; mai in italiano: Base Set 2, Gym Heroes, Gym Challenge, Legendary Collection, EX Team Rocket Returns, EX Power Keepers, Supreme Victors. In TCGdex solo Set Base e Jungle hanno i nomi italiani: gli altri vengono da Pokémon Central Wiki (CC BY-NC-SA). Unown di EX Forze Segrete: `UF_A` ecc. Foto: Limitless in italiano per HeartGold & SoulSilver, TCGdex in inglese per le altre (cartelle in `TCD`), Pokémon TCG API per carte H di Aquapolis e Skyridge e Unown. Promo MEP (001-117 e 120) ed energie MEE 001-008 nell'era Megaevoluzione; le MEE 009-016 stanno nel 30°.
- Era XY (EVO, STS, FCO, GEN, BKP, BKT, AOR, ROS, PRC, PHF, FFI, FLF, XY, KSS, promo XYP) ed era Nero e Bianco (PLB, PLF, PLS, BCR, DRV, DRX, DEX, NXD, NVI, EPO, BLW, promo BWP) in italiano. In TCGdex GEN, XYP, DRV e BWP sono solo in inglese: nomi italiani presi dalle stesse carte in altri set o letti dalle foto. Esclusi Legendary Treasures e Double Crisis: mai usciti in italiano (Pokémon Central Wiki), anche se Limitless ha le immagini. Le sei carte "Yellow A Alternate" sono le varianti con la lettera già presenti nei set.
- Era Sole e Luna in italiano: CEC, HIF, UNM, UNB, DET, TEU, LOT, DRM, CES, FLI, UPR, CIN, SLG, BUS, GRI, SUM, promo SMP. Destino Sfuggente (HIF) in TCGdex è solo in inglese: nomi italiani presi dalle stesse carte in altri set o letti dalle foto. Escluse 17 carte senza nome e senza foto italiana: energie SUM 164-172, promo SM04 e SM108-SM114.
- Era Spada e Scudo in italiano: CRZ, SIT, LOR, PGO, ASR, BRS, FST, CEL, EVS, CRE, BST, SHF, VIV, CPA, DAA, RCL, SSH, promo SP. Gallerie (TG, GG) e Tesoro Lucente (SV) stanno nel loro set. Collezione Classica di Gran Festa (`CEL_CC1`-`CC25`): nomi e numeri letti dalle foto italiane. Esclusi Futsal e 6 promo, senza nome italiano in TCGdex. In `PK` l'ottavo campo a 1 vuol dire foto assente.
- Era Scarlatto e Violetto in italiano: WHT, BLK, DRI, JTG, PRE, SSP, SCR, SFA, TWM, TEF, PAF, PAR, MEW (151), OBF, PAL, SVI, promo SVP, energie SVE. Escluso My First Battle: in TCGdex quasi senza nomi italiani.
- Lo stesso numero può esistere in più set o lingue (per esempio 001/103 o 18/132): la scansione mostra le carte tra cui scegliere.
- Colori dei set Pokémon (tranne il 30°) scelti in base al tema, non presi dalla confezione. Reverse holo e promo non incluse.

- `SETC` in `index.html`: tre carte per il ventaglio di ogni set, scelte per rarità e popolarità.
- Immagini delle ere in `ERE`: `carte` (ventaglio nell'elenco), `striscia` e `y` (illustrazione in testa all'era). Una nuova era le richiede tutte.


## Copertina e menu
- `#cop`: vetrina mostrata a ogni apertura, un tocco ovunque entra. Disegni originali in CSS e SVG.
- `menu()`: aggiorna versione, salva e ripristina copia, crediti. La versione si legge solo qui.
- PRB02: "Solo base" comprende le ristampe; `LIMP` abbina le promo P- alle foto.
- PRB01: `LIMR` abbina le ristampe delle edizioni speciali; mancano ancora i mazzi ST.

## Promo One Piece
- Set `PR`: carte P- e versioni promo delle altre carte. In `VERSIONI` ogni riga promo ha in più: versione Limitless, 1 se la foto è indicativa, origine (posizione in `ORIGINI`, testo ufficiale).
- Foto abbinate confrontando prodotto ufficiale e pagina prodotto di Limitless. Dove il prodotto non corrisponde, la foto è della stessa carta ma con scritta "Foto indicativa".
- 23 carte P- giapponesi assenti su Limitless: link in `FP` dentro `index.html` (9 foto giapponesi da negozi, P-136–P-149 inglesi da TCGplayer). Le foto cinesi ufficiali di P-136–P-149 hanno un altro disegno: non usarle.

## Album Pokémon
- `album.js`: `POKE` nomi, `ALBSET` set, `ALBUM` tutte le carte dei Pokémon italiane e giapponesi, raggruppate per lingua e set: `[numero, nome, gruppo, numeri dei Pokémon, 1 se manca la foto]`. Gruppi di rarità in `GR` e `FAM` dentro `index.html`; scelta ricordata in `S.fa`.
- Foto Galleria allenatori: su Limitless TG e GG sono senza zero davanti (`TG1`), negli id restano `TG01`.
- Rarità e carte giapponesi che mancano in TCGdex: Limitless. Le promo giapponesi restano `S-P`, `SV-P`, `M-P` negli id; nel link delle foto diventano `SP`, `SVP`, `MP`.
- Gli album sono in `album` dentro la stessa chiave `le-mie-carte-v1`: `{nome, pk:[numeri], sc:{numero: id carta}}`. Le possedute sono le stesse della collezione (`pk:lingua:SET_numero`).
- Le carte dei set non presenti (`alb`) non entrano nella scansione. Miniature: PokeAPI (link).
- Carte con `1` finale: foto assente su Limitless. `urlFx` in `index.html` la prende da Dittobase (giapponesi) o da TCGdex, Pokémon TCG API e PkmnCards (italiane, scritta "Foto inglese"). Attenzione: Pokémon TCG API restituisce il dorso della carta quando la foto manca. Senza foto restano 22 carte: MEP 93, MCD24, SP 299-300, XYP 39, 46, 68 e una promo giapponese.

## Da comprare
- `want` nella stessa chiave `le-mie-carte-v1`: id carta -> prezzo massimo in euro (0 = non indicato). Una lista sola per One Piece e Pokémon, ordinata per gioco, set, lingua e numero.
- "Presa" aggiunge una copia alla collezione e toglie la carta dalla lista, con Annulla.

## Senza internet
- `sw.js` (nuovo file, da caricare accanto a `index.html`). Funziona dopo una prima apertura con la connessione.
- Memorie del browser: `tcg-file` (app) e `tcg-foto` (foto delle carte in lista e scelte negli album, miniature). Le altre foto non si salvano: si vedono numero e nome.
- La lettura con la fotocamera ha bisogno della connessione; il codice a mano no.

## Possedute
- Pannello "Ordina e filtra": divisione e ordine in `S.po`, filtri azzerati quando si cambia gioco. "Ultime aggiunte" segue l'ordine di inserimento in `own`. Oltre 120 carte si apre solo il primo gruppo.

## Sfogliare le carte
- `sheet(carta, elenco, extra)`: scheda con le carte vicine già pronte ai lati (`.sl`). L'elenco è quello visibile sullo schermo al momento del tocco, con ordine e filtri attivi.
- Pagine dell'album: `albGira`, stesso gesto, con le pagine vicine pronte ai lati (`.foglio.la`).

## Prezzi CardTrader (dalla 0.29.0)
- Token in `localStorage` `tcg-ct-token`, mai nei file, mai in "Salva copia". Schede dei set (7 giorni), elenco set (3 giorni) e ultimi prezzi in Cache Storage `tcg-prezzi`; un prezzo si rilegge dopo 12 ore (CardTrader aggiorna circa una volta al giorno).
- `CTN`: nome del set su CardTrader (dal sito, 31/12/2026); per il giapponese, se manca, vale `TIT`. Senza set su CardTrader: SM0 e alcuni mazzi giapponesi dell'album.
- `abbina()`: stesso numero, stesso totale, stesso Pokemon; se restano dubbi sceglie l'utente, scelta salvata in `S.ct` (entra nella copia).
- Filtro: CT Zero, venditori PRO, Near Mint o Mint, lingua della carta; fuori gradate, firmate, alterate e reverse.
- Dalla 0.30.0: tasto "€" dentro un set (`S.eu`), una richiesta per set (`prezziSet`), risultato valido 12 ore; "Da comprare" legge carta per carta (`prezziLista`) e somma una copia per carta. Nei totali contano solo le carte con prezzo.
- Dalla 0.31.0: valore in "Tutte le mie carte" (gioco aperto, copie doppie comprese) e nell'album (solo possedute). `pagina()` dice quali carte sommare, `prezziV()` le legge: oltre 4 carte dello stesso set con una richiesta sola, altrimenti una alla volta.
- Dalla 0.32.0: su CardTrader le Classic (30° e Gran Festa) e altre carte hanno il numero con la sigla del set di origine ("BRS 123", "BS 002") oppure solo nella versione ("... | 123/172"): `kCT()` e `numeri()` leggono entrambe. I numeri italiani delle Classic (4/102, 123/172...) sono quelli stampati: corretti.
- Dalla 0.38.0: variazione di prezzo in "Da comprare" e nella carta aperta (`delta`), calcolata da `metti()`: in `P` `v` = ultimo prezzo diverso, `d` = invariato da, `u` = ultimo prezzo noto se ora non ci sono copie. Se il nuovo prezzo è uguale resta l'ultima variazione vera. Cambiando scheda CardTrader si riparte da zero.
- "Aggiorna prezzi" (`rif` = carte da rileggere anche se lette da meno di 12 ore) segue il filtro Tutte / One Piece / Pokémon; nella carta aperta "Letto ... · Aggiorna" sta dentro il riquadro del prezzo (`box`, dalla 0.49.3), per One Piece e Pokémon.

## Navigazione e pagine iniziali
- Barra in alto fissa. `pila`: pagine lasciate, con posizione e filtri; `segna()` la aggiorna dopo ogni tocco, `indietro()` torna alla precedente. La cronologia del browser la segue, per il gesto dal bordo.
- Copertina e riquadri dei giochi: `COP` (Luffy ST21-014 giapponese, Mega Charizard X-ex 125/094, Mew-ex 232/091). Foto di Luffy da SNKRDUNK, riserva Jumpichiban.
- "Le mie carte" dalla pagina iniziale: i due giochi insieme (`tc`).
- Album: una miniatura per pagina, quadratini pieni = carte possedute. Modifica ed Elimina nel tasto "⋯".

## Album One Piece
- `S.albop`: nome e `id`, le carte nell'ordine delle tasche. Separati dagli album Pokémon (`S.album`), che non cambiano. Entrano in "Salva copia" e nelle foto per l'uso offline.
- Funzioni `op...` in `index.html`: elenco, pagina, aggiunta con ricerca e filtri, sposta, togli.

## Binder
- Ogni album ha `b`: `c` colore (`BCOL`), `t` tasche per pagina (4, 9, 12: `BTAS`), `k` carta in copertina (se manca, la prima). Senza `b`: nero, 9 tasche.

## Ricerche e comandi
- Collezione dentro un set: lingua, aggiungi tutte e togli stanno in "⋯" (`setOpz`).
- "Cerca un set" in Consulta e Collezione (`listaSet`); per Pokémon cerca in tutte le ere.
- Scansiona: ultime 6 carte aggiunte (`S.ult`), con "Togli 1".
- Carte One Piece giapponesi: nome in lettere latine sotto quello giapponese (`latino`).

## Zoom
- Carta aperta: due dita o doppio tocco sulla foto (`zApri`, `zFerma`, `zChiudi`), fino a 6 volte. È una copia della foto sopra la scheda (`#zm`).

## Deck dei tornei
- Dati dall'API pubblica di Limitless (`play.limitlesstcg.com/api`, nessuna chiave): tornei One Piece degli ultimi 30 giorni con almeno 16 giocatori. Si rileggono dopo 3 ore o con "Aggiorna". Copia in Cache Storage `tcg-deck`.
- Le liste complete restano nell'API pochi giorni: l'app tiene quelle dei primi 16 che ha letto.
- "I miei": liste salvate in `S.deck`, comprese in "Salva copia". Funzioni `dk...` in `index.html`.
- Dalla 0.42.0: liste e classifica di tutti i giocatori (`v:2` nei tornei salvati; quelli di prima si rileggono una volta). Limitless toglie le liste dopo circa 10 giorni (visto il 1/1/2027): se una lista era già stata letta, resta. I tornei senza mazzi su Limitless non si mostrano.

## Mazzi ST
- ST01-ST36 in giapponese e inglese da Koala Kollect; ST37 e ST38 solo in inglese, dall'elenco di Limitless (1 gennaio 2027).
- Le ristampe dentro i mazzi usano la foto della carta base; `LIMST` per i leader con numero diverso su Limitless.

## Disegnatori (Pokémon dalla 0.39.0, One Piece dalla 0.40.0)
- `disegnatori.js` (da caricare accanto a `index.html`): `DISN` nomi, `DISC` disegnatore di ogni carta per lingua e cartella. Si legge alla prima richiesta (`disLeggi`). Se il file manca, l'app funziona e la sezione non compare.
- Dati: TCGdex e PTCG-database (MIT). Carta abbinata solo se coincidono set, numero e nome; il nome manca dove le fonti non lo danno o sono in contrasto ("Disegnatore non indicato").
- Senza dati: serie giapponesi neo, VS, web, e-Card, ADV2-5, PCG1-9, quasi tutte le energie base, molte segrete di Spada e Scudo e Sole e Luna giapponesi.
- Ricerca dall'inizio di ogni parola: "egawa" trova Akira Egawa, non Hasegawa. Funzioni `dis...` in `index.html`, pagina `dis`, stato `ds`.
- Nuovo set: aggiungere anche qui i disegnatori.
- One Piece (0.41.0): `DISO` da opjson (GitHub ArthurG-data/opjson, CC BY 4.0, va citato), che riprende Limitless. Abbinamento per id Bandai e lingua, uguali agli id dell'app. Vuoti: ST01-ST05, molte promo giapponesi, parte di EB02, PRB01 e PRB02; lì la carta aperta ha il link a Limitless (`disLim`). Per i nuovi set: riscaricare opjson.
- Un nome One Piece si unisce a quello Pokémon solo se è identico o se coincidono almeno due parole.
- Prezzi nella pagina di un disegnatore (`ds.e`, `ds.o`): si leggono solo le carte mostrate (`listaD`, 120 alla volta) con `prezziV()`. "Ferma" / "Riprendi" = `disF`. L'ordine per prezzo si aggiorna a fine lettura.

## Quantità in "Da comprare" (0.42.0)
- `S.wq`: id carta -> copie da comprare, solo se più di una; `S.want` non cambia. Compresa in "Salva copia" e nel ripristino. "Presa" ne toglie una. Il mazzo mette in lista solo le copie che mancano, contando quelle già in lista in ogni versione.

## I miei deck (0.43.0)
- `regole.js` (da caricare accanto a `index.html`): costo, forza, counter e tratti da opjson (CC BY 4.0), carte e coppie vietate (`REGV`) dal sito ufficiale Bandai, regole scritte sulle carte (`REGL` copie senza limite, `REGD` limiti dei leader). Senza il file la sezione non compare.
- A ogni nuovo set: rigenerare `REGC`. Quando Bandai cambia le vietate: aggiornare `REGV` con la data.
- `S.mazzi` nella chiave di sempre, compreso in "Salva copia" e nel ripristino. Funzioni `mz...`; pagine di Deck `m` (deck), `a` (aggiungi), `c` (leader).
- Le regole avvisano e non bloccano. Non è controllato il blocco stampato (formato Standard).

## Prova il deck (0.44.0)
- `sfida.js` (da caricare accanto a `index.html`): partita contro il computer. Senza il file i pulsanti non compaiono. Pagine di Deck: `v` (prova), `w` (avversario), `g` (partita), `s` (scontri). Funzioni `pv...`, `sf...`, `sc...`; in uso `S.sfl` (lingua delle foto nella sfida).
- Effetti programmati in `PRONTE` (testo breve), `ENTRA`, `MAIN`, `attiva`, `attacca`, `evC`: per ora le 31 carte di Buggy (OP09-042) e Rocks.D.Xebec (OP17-039). Per le altre si vede la carta e si usa "A mano". Parole chiave in `SFC`, dai testi di opjson (CC BY 4.0).
- Semplificazioni: Mr.4 (OP18-051), Gloriosa e Rocks Pirates agiscono solo sui personaggi avversari; il computer non usa eventi principali ed effetti "attiva" non programmati, tranne quello del leader, che chiede alla persona a ogni suo turno.
- Scontri veri: `standings` e `pairings` di Limitless per ogni torneo in elenco, sommati per coppia di leader. Copia in Cache Storage `tcg-deck`, voce `scontri`.
- Costo 0 per 26 eventi che in opjson non hanno il costo: letto sulle foto una per una.

## Effetti di OP18 (0.45.0)
- Tutte le 119 carte di OP18 sono automatiche: 103 in `E` dentro `sfida.js` (una voce per carta, testo breve ed effetti; i campi sono spiegati sopra `E`), 4 della prima lista, 12 con sole parole chiave o senza effetto.
- Nuovo nel motore: fine turno (`fineTurno`), KO con sostituzioni (`muore`), rimozione per effetto (`togli`), forza base (`base`), costo dalla mano (`costoM`), parole chiave date (`date`, `dà`), carte che non si riattivano (`nr`) o non vanno a riposo (`nob`).
- Resta a mano solo metà effetto di Van Augur (OP18-080): la pescata legata al leader Teach, che non è programmato.
- Semplificazioni: i DON!! rimessi nel mazzo si prendono prima da quelli a riposo, poi dagli attivi, poi dagli assegnati; Franky (OP18-034) può giocare anche luoghi.

## Liste di Franky, Saint Gunko e Spandam (0.46.0)
- 13 carte di altri set in `E` (secondo blocco, `Object.assign`). Le tre liste vere sono in `MAZ`, quindi sempre tra gli avversari pronti, anche quando Limitless le toglie.
- Nuovo campo `im` (non si toglie con effetti avversari); `men` = DON!! da mettere a riposo all'inizio del turno.

## Liste di Mr.0 Crocodile, Nico Robin e Luffy ST10 (0.47.0)
- 35 carte in `E` (terzo blocco) e tre liste vere in `MAZ`. `SAG` e `SPE`: carte con attributo Wisdom e Special, da opjson.
- Nuovo: turno in più (`extra`), forza che dura fino al prossimo turno avversario (`lg`), danno evitato scartando Gloriosa (`scudo`), counter senza forza (`c0`), costo ridotto dopo uno scarto per effetto (`sc`).
- Interpretazione: in Nico Robin EB05-033 la condizione iniziale vale anche per i 4 DON!!. Il computer non usa il counter di OP14-118.

## Liste di Law, Enel e Luffy & Ace (0.48.0)
- 41 carte in `E` (quarto blocco) e tre liste vere in `MAZ`: ora sono 11.
- Nuovo: scambio di forza base (`scambia`, in battaglia si annulla con `bb`), forza base e costo che durano (`bl`, `cl`), costo ridotto in mano (`cm`), mazzo DON!! da 6 (Enel).
- Letture del testo: il leader Luffy & Ace non conta come Monkey.D.Luffy o Portgas.D.Ace; negli eventi di Enel la condizione sul leader vale per tutto il testo; Enel dà sempre tutti i DON!! a riposo che può, fino a 4.

## Frasi comuni (0.49.0)
- `FX` in `sfida.js`: effetti di 1.538 carte ricavati in automatico dai testi inglesi di opjson. Una carta entra solo se tutto il testo è stato capito; le altre restano a mano. Il significato dei codici è nel commento sopra `te`.
- `daFX` trasforma ogni carta in una voce di `E`; `testoFX` scrive il testo in italiano. Le carte scritte a mano in `E` e `PRONTE` hanno la precedenza.
- Nuovo nel motore: effetti sempre attivi (`au`, `cf`, `na`, `ik`, `ib`), "quando blocca" (`ob`), costo cambiato per un tempo (`cg`), parole chiave che durano (`kl`, `kb`).
- Regola confermata dal regolamento Bandai 1.2.2 (4-10): in "Se..., fai A. Poi B", se la condizione manca salta anche B.
- Il computer sceglie con un punteggio (`val`, `vk`): semplice, non guarda i turni dopo.
- `impara.js`: legge i testi dei nuovi set e prepara `FX`. Non fa parte dell'app.

## Dati al sicuro (0.49.1)
- `pulisci` controlla i dati letti dalla memoria e dalle copie, `pDk` quelli di Limitless: passano solo codici (`codOk`), numeri e testi. Un campo nuovo in `S.album`, `S.albop`, `S.deck` o `S.mazzi` scritto in pagina va controllato lì o passato da `esc`.
- Dati salvati illeggibili (`rotti`): l'app avvisa e non salva finché non si sceglie. Il testo rovinato finisce in `le-mie-carte-v1-rovinati`.
- `save()` dice se ha salvato; con la memoria piena i messaggi diventano "Non salvato".
- Due schede aperte: `rileggi` prende i dati salvati dall'altra.
- "Annulla" dopo "Aggiungi tutte" rimette anche le carte che c'erano già, con le loro copie.

## Codice separato e siti permessi (0.49.2)
- Il codice è in `app.js`; dove le note sopra dicono `index.html` per una funzione o una costante, ora è lì.
- `index.html` ha una Content-Security-Policy: gira solo codice del repo (niente script nella pagina né `onclick`) e si contattano solo i siti elencati. Una foto da un sito nuovo va aggiunta in `img-src` e `connect-src`, altrimenti non si vede.
- Lettore dei codici nel repo, Tesseract.js 5.1.1 (Apache 2.0): `tesseract.min.js`, `worker.min.js`, `tesseract-core-simd-lstm.wasm.js` (telefoni recenti), `tesseract-core-lstm.wasm.js` (gli altri), `eng.traineddata.gz`. Si scarica alla prima scansione e resta in Cache Storage `tcg-lettore-5.1.1`. Cambiando versione, cambiare il nome in `sw.js`.

## Cerca carta (0.50.0)
- One Piece; Pokémon dalla 0.51.0 (sotto). Pagina `cerca`, stato `ce`, funzioni `ce...` in `app.js`; si apre dall'elenco dei set in Consulta.
- Ogni parola è cercata come pezzo di testo in numero (anche senza trattino), sigla del set, nomi inglese e giapponese, tipo e tratti (`regole.js`). Nel nome del set solo se la parola non compare altrove: così "luffy" non porta tutte le carte dei mazzi che hanno Luffy nel nome.
- Suggerimenti raggruppati per nome (`nm` = nome scelto), al massimo 8 più 3 set. Risultati 60 alla volta.
- Filtri in `ce.f`: dentro un gruppo basta una voce, tra gruppi devono valere tutti. I numeri tengono conto degli altri filtri.
- Ultime 6 ricerche in `localStorage` `tcg-cerca`, solo su quel telefono: fuori da `le-mie-carte-v1` e da "Salva copia".
- Pokémon (0.51.0, `ceTestoPk`): numero, nome italiano e giapponese. Un numero da solo è quello della carta o un pezzo del nome; `6/103` vale `006/103`. Se non si trova niente si guarda anche nome e sigla del set ("charizard fiamme"). Il set si sceglie dai suggerimenti (`ce.st`).
- Filtri Pokémon (`cePk`): era, tipo (Pokémon = carte dell'album, energie riconosciute dal nome, il resto Allenatore), rarità nei gruppi dell'album, possedute. Ricerche in `tcg-cerca-pk`.

## Nomi che mancavano (0.52.0)
- `nomi.js` (da caricare accanto a `index.html`): `NOMIT`, 734 nomi giapponesi di Allenatori ed Energie con il nome italiano. In `app.js` riempie `it` dove manca. Senza il file l'app funziona come prima.
- Fonti: TCGdex (MIT) per inglese e italiano, PTCG-database (MIT) per illustratore, tipo ed effetto giapponesi, PokeAPI per gli strumenti, Limitless per tre set (SV4a, S8b, M2a). Abbinati per illustratore, numeri nell'effetto, tipo e anno, poi rivisti uno per uno. Sul campione di controllo il metodo automatico aveva 2 errori su 74, prima della revisione.
- Restano in giapponese i nomi senza un abbinamento sicuro: si trovano col nome giapponese, il numero o il set.
- Promo One Piece senza nome inglese (39): nome preso da una carta con lo stesso nome giapponese.
- `ceAL`: nomi dell'edizione italiana di One Piece (Rufy, Bagy, Barbabianca...), solo per la ricerca.

## Dal dettaglio della carta al set (0.53.0)
- Il nome del set nella scheda (`setBt`) apre il set in Consulta, nella lingua della carta, sulla carta evidenziata (`vaiSet`). Indietro torna alla pagina di prima e rimette la lingua che c'era (`lgP`). Le raccolte fuori dalle ere restano testo.
- One Piece: il set è quello della versione, non quello del numero (una ristampa porta al set in cui è uscita).
- Ultime ricerche (0.54.0): una riga si elimina strisciando a sinistra (`crG`, `ceElim`), con Annulla. Il nome non deve mai uscire dallo schermo: la riga si stringe e "Elimina" entra da destra.

## Aura Seeker, M7 (0.55.0)
- 114 carte: 78 numerate più 36 oltre la numerazione. Numero, nome giapponese e rarità dall'elenco di Samurai Sword Tokyo, confrontato con Limitless (001-078); al 27/11/2026 il sito ufficiale ne mostrava 79.
- Foto: Limitless per 001-078, Dittobase (webp, `w` nei dati) per 079-114.
- Nomi delle carte "Z ex" composti dal nome del Pokémon: in italiano il set non è ancora uscito. Cinque carte Allenatore restano in giapponese. Nessun disegnatore: le fonti dell'app non lo danno ancora.
