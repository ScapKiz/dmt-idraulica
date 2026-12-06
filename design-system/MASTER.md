# DMT Idraulica — Design System (MASTER)

Direzione: **Premium Engineering × Architectural Luxury**.
Base ricavata con UI/UX Pro Max (`--design-system`, style: *Exaggerated Minimalism* + *Swiss grid*),
palette e font sostituiti con le scelte del brief (l'oro suggerito dal dataset è scartato a favore di Electric Blue).

## Principi
1. **La fotografia è l'eroe**: niente icone giganti, niente stock "idraulico sorridente". Ambienti, materiali, dettagli.
2. **Precisione visibile**: etichette mono, numerazioni `S/01`, linee sottili da 1px, crocini di registro — come una tavola tecnica.
3. **Ritmo chiaro/scuro**: Hero (scuro) → Studio (chiaro) → Servizi (chiaro) → Break fotografico → Metodo (navy) → Progetti (chiaro) → Ferroli (charcoal) → Contatti (ice) → Footer (navy).
4. **Un solo accento**: Electric Blue solo per CTA, indicatori e dettagli luminosi. Mai come fondo di sezione.

## Colori (token)
| Token | Hex | Uso |
|---|---|---|
| `--navy-900` Midnight Navy | #101C2C | Fondi scuri, testo primario su chiaro |
| `--navy-700` Deep Blue | #183B56 | Superfici secondarie scure, hover |
| `--blue-500` Electric Blue | #318CE7 | CTA, focus, indicatori (testo su navy ≥ 4.5:1 solo ≥ 18px) |
| `--ice-100` Ice Blue | #EAF3F8 | Sezione contatti, tinte leggere |
| `--white-50` Warm White | #F8F9FA | Fondo chiaro principale |
| `--charcoal-800` Charcoal | #252B32 | Sezione Ferroli, testo secondario |

CTA primaria: testo bianco su `#1F6FC2` (Electric Blue scurito, 4.9:1) con hover verso `#318CE7`.

## Tipografia
- Titoli: **Manrope** 600–800, tracking −0.03em, `text-wrap: balance`.
- Testo: **Inter** 400/500, 17px, line-height 1.65, misura max 62ch.
- Etichette tecniche: **JetBrains Mono** 500, 12px, uppercase, tracking 0.12em.
- Scala (fluida): Display `clamp(44px, 7.4vw, 112px)` · H2 `clamp(34px, 4.6vw, 68px)` · H3 24–30px · Body 17px · Label 12px.

## Spaziatura & griglia
- Scala 4/8: 8 · 16 · 24 · 32 · 48 · 64 · 96 · 144.
- Container 1320px, gutter `clamp(20px, 4vw, 56px)`, griglia 12 colonne.
- Sezioni: padding verticale `clamp(96px, 12vw, 176px)`.
- Raggi: 2px (pulsanti, card) — architettonico, non "soft".

## Motion
- Reveal: opacity + translateY(28px), 900ms `cubic-bezier(.16,1,.3,1)`, stagger 80ms.
- Hover foto: scale 1.05 in 1200ms. Pulsanti: freccia che scorre, 250ms.
- Header: trasparente → navy sfocato dopo 40px di scroll.
- `prefers-reduced-motion`: tutto visibile subito, nessuna animazione.

## Anti-pattern
Icone cartoon, emoji, gradienti arcobaleno, tre card identiche in fila, ombre pesanti, blu ovunque, testo grigio-su-grigio.
