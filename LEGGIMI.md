# TCG
Versione 0.15.0

App personale per la collezione di carte One Piece e Pokémon, da usare con GitHub Pages.

- `index.html`: app. La versione è in `VERSIONE` e va cambiata anche in `carte.js?v=`: serve al pulsante "Aggiorna versione"; i colori dei set sono in cima agli stili (`data-s`).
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
- Lo stesso numero può esistere in più set o lingue (per esempio 001/103 o 18/132): la scansione mostra le carte tra cui scegliere.
- Colori dei set Pokémon (tranne il 30°) scelti in base al tema, non presi dalla confezione. Reverse holo e promo non incluse.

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
- `album.js` (nuovo file, da caricare con gli altri): `POKE` nomi, `ALBSET` set, `ALBUM` carte speciali italiane e giapponesi con il numero dei Pokémon. Rare e holo (`RIS`) solo per i Pokémon senza carte speciali.
- Rarità e carte giapponesi che mancano in TCGdex: Limitless. Le promo giapponesi restano `S-P`, `SV-P`, `M-P` negli id; nel link delle foto diventano `SP`, `SVP`, `MP`.
- Gli album sono in `album` dentro la stessa chiave `le-mie-carte-v1`: `{nome, pk:[numeri], sc:{numero: id carta}}`. Le possedute sono le stesse della collezione (`pk:lingua:SET_numero`).
- Le carte dei set non presenti (`alb`) non entrano nella scansione. Miniature: PokeAPI (link).
- Carte con `1` finale: foto assente su Limitless, si vede nome e numero.

## Da comprare
- `want` nella stessa chiave `le-mie-carte-v1`: id carta -> prezzo massimo in euro (0 = non indicato). Una lista sola per One Piece e Pokémon, ordinata per gioco, set, lingua e numero.
- "Presa" aggiunge una copia alla collezione e toglie la carta dalla lista, con Annulla.

## Senza internet
- `sw.js` (nuovo file, da caricare accanto a `index.html`). Funziona dopo una prima apertura con la connessione.
- Memorie del browser: `tcg-file` (app) e `tcg-foto` (foto delle carte in lista e scelte negli album, miniature). Le altre foto non si salvano: si vedono numero e nome.
- La lettura con la fotocamera ha bisogno della connessione; il codice a mano no.
