# TCG
Versione 0.5.0

App personale per la collezione di carte One Piece e Pokémon, da usare con GitHub Pages.

- `index.html`: app. La versione è in `VERSIONE` e va cambiata anche in `carte.js?v=`: serve al pulsante "Aggiorna versione"; i colori dei set sono in cima agli stili (`data-s`).
- `carte.js`: carte e versioni di OP18, EB05, OP17, OP16, OP15.
- La collezione è salvata nel telefono, chiave `le-mie-carte-v1`: non cambiarla. Le voci sono `op:lingua:immagine`.
- Foto giapponesi di OP18 ed EB05: Samurai Sword Tokyo (base) e Fuji Card Shop (varianti, `FOTO_JP` in `carte.js`).
- Altre immagini caricate da Limitless TCG (il sito Bandai le blocca fuori dalle sue pagine). Se manca una lingua, si usa la stessa versione nell'altra e compare "Foto inglese" o "Foto giapponese".
- Dati: Koala Kollect (CC BY 4.0, https://github.com/hotavocado/koala-kollect-data) ed elenco ufficiale per OP18 ed EB05.
- Nuovo set: aggiungerlo a `GSET` e `NOMI`, più i colori `data-s`, in `index.html`.
- In inglese le carte EB04 vendute con OP15 non sono ancora incluse.

## Pokémon
- Dati in `PK` dentro `carte.js`: lingua, set, numero stampato, immagine, nome italiano, nome giapponese, rarità. Voci salvate `pk:lingua:immagine`, lingua scelta in `langpk`.
- `30A` = 30° Anniversario (JP 146: 135 numerate, 3 Mew RGB, 8 energie; IT 169: 158 numerate, 3 Mew RGB, 8 energie MEE 009-016). `30K` = 30° Classic, 30 per lingua. Holo non contate a parte.
- Le Classic giapponesi sono 136-165/103; quelle italiane hanno il numero della carta originale (per esempio 4/102).
- Foto: Limitless TCG; i tre Mew RGB giapponesi da MonzaPTCG. Dati: TCGdex (MIT).
