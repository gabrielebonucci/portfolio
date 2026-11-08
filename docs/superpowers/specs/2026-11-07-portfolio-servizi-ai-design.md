# Portfolio: da vetrina a sito che vende servizi AI (design)

Data: 2026-11-07. Sostituisce la direzione del redesign del 2026-10-21 (`2026-10-21-portfolio-redesign-design.md`), di cui restano valide solo le regole di onestà elencate sotto.

## Perché

Il portfolio attuale (carta chiara, Anton, fasce colorate) a Gabriele non piace e non l'ha mai mandato a nessuno. I problemi principali:

- non mostra niente del lavoro: quattro blocchi colorati con una frase e "Codice privato";
- il titolo ("Sviluppo web, costruito con l'AI") è uno slogan che non dice cosa risolve né per chi;
- dice "React e JavaScript" ma mette in evidenza Laravel, WordPress e PHP;
- mancano le cose che Gabriele sa fare adesso: automazioni con AI, Prenota Calcetto, il Cruscotto Post-vendita;
- parla insieme a recruiter e clienti, e non convince nessuno dei due.

Il nuovo sito deve **vendere Gabriele**: far capire in pochi secondi cosa sa fare e portargli clienti per alcuni servizi, **spingendo molto sull'AI**. È un cambio di posizionamento rispetto a ottobre, quando aveva scelto "prima web developer, l'AI è solo il metodo".

## Pubblico

1. **Principale:** piccole attività locali in Umbria (bar, ristoranti, centri sportivi, piccole aziende) che oggi gestiscono tutto a mano o su WhatsApp. Leggono spesso dal telefono e non sono tecnici.
2. **Secondario:** aziende che assumono. Vedono lo stesso sito e trovano tutto in "Chi sono" (esperienza, competenze, CV).

## Tono

**Morbido** (scelta di Gabriele): Gabriele non ha Partita IVA propria e lavora per GraphxStudio, quindi il sito non "vende" in modo aggressivo. Si parla di "cosa posso fare per te" e "raccontami cosa ti serve", non di listino o offerte. Niente P.IVA in fondo alla pagina.

## Obiettivi

- Chi arriva capisce in 5 secondi cosa fa Gabriele e lo **prova**: una demo dal vivo dell'assistente AI nella prima schermata.
- Ogni pagina porta a un contatto: **"Scrivimi su WhatsApp"** è l'azione principale, la mail è secondaria.
- Il sito ha uno stile unico e riconoscibile, con l'impatto dei portfolio premiati.

## Non obiettivi

- Niente prezzi sul sito (scelta di Gabriele): si parla tutto su WhatsApp.
- Niente versione inglese per ora (vedi "Scelte di Claude").
- Niente legame grafico con Un Bug al Giorno (scelta di Gabriele): la serie resta solo un link.
- Non è un sito per vendere siti WordPress o plugin di prenotazione: è il mestiere di GraphxStudio, e non deve sembrare concorrenza.

## Anti-obiettivi (se succede, il sito ha fallito anche se funziona)

- Il sito dichiara competenze, clienti o risultati che Gabriele non ha. Valgono ancora le regole di onestà:
  - progetti in PHP/Laravel/Node: "sviluppato con Claude Code", non "padroneggio Laravel";
  - Prenota Calcetto ha un solo gestore in prova: non si scrive "usato da molti centri";
  - il plugin Web Hospitality non ha ancora clienti ufficiali: non si scrive "in uso su siti di clienti";
  - mai citare la sincronizzazione con Booking.com né "15 minuti";
  - niente numeri inventati presentati come reali (es. "6 ore risparmiate"): se un numero è un esempio, si dice.
- La demo costa soldi a Gabriele o si può abusare (vedi limiti).
- Un titolare dal telefono deve aspettare un caricamento, scegliere l'audio o capire termini tecnici prima di vedere cosa offre Gabriele.
- Il sito sembra due siti incollati (feedback di Gabriele sulla bozza nero + crema): lo stile deve essere uno solo dall'alto in basso.
- Effetti da "AI slop" che Gabriele ha già rifiutato a ottobre: luce che segue il mouse, scanlines, ASCII art, testo che si scrive lettera per lettera nei titoli, gradienti arcobaleno.

## Servizi (in quest'ordine)

1. **Assistente WhatsApp con l'AI**: risponde alle domande di sempre (orari, prezzi, menu), prende prenotazioni e avvisa il titolare. Costruito con n8n. Fatti confermati da Gabriele: il titolare può tenere il suo numero di sempre; l'avviso può arrivare per email, Google Calendar o WhatsApp. Sul sito **non si entra nei dettagli** (scelta di Gabriele): niente nomi di piattaforme, costi o tipo di WhatsApp; nelle FAQ si dice che il numero resta quello di sempre e che il resto "lo decidiamo insieme". Non si dichiarano installazioni già fatte per clienti.
2. **Automazioni**, "ti tolgo il lavoro ripetitivo": preventivi, fogli Excel, email, riepiloghi fatti dall'AI. Esempio da mostrare: Cruscotto Post-vendita.
3. **Prenota Calcetto**: prenotazioni dei campi per i gestori. È un prodotto di Gabriele, da migliorare; sul sito si presenta come "in prova con il primo centro sportivo".

## Stile (deciso con Gabriele sulle bozze)

Riferimenti scelti da Gabriele, uno stile solo che prende da tutti e tre:

| Da | Cosa |
|---|---|
| [Lorenzo Lottici](https://lorenzolottici.it/en) | titolo che entra come in un film; idea "ordine nei processi"; WhatsApp come contatto principale |
| [its_tomo](https://its-tomo.dev/) | oggetto 3D illuminato da una luce nella prima schermata (qui: un telefono) |
| [Davide Carusio](https://www.davidecarusio.it/) | grana su tutto, righe sottili, numeri 01-02-03, frase chiara, nome gigante in fondo |

Regole:

- **Un solo colore: blu elettrico** (bozza: `#2f3cff`) su tutta la pagina, testo bianco, un blu molto scuro (bozza: `#0b0f55`) per telefono e miniature. Nessun altro colore. Il contrasto bianco su blu va verificato (WCAG AA per il testo normale).
- **Grana** leggera su tutto il sito.
- **Due font:** uno molto grosso e compatto per i titoli, uno monospazio per etichette, menu, numeri e date. Nella bozza erano Inter Tight 900 e Space Mono, da considerare segnaposto: si può provare un font titoli con più carattere.
- **Movimento**, poco ma forte:
  - il titolo della home entra dal basso riga per riga;
  - il telefono 3D ondeggia piano e su desktop si inclina seguendo il mouse;
  - una striscia scorre con i nomi dei servizi;
  - con `prefers-reduced-motion` tutto resta fermo nella posizione finale.
- **Nessuna schermata di caricamento**, nessuna scelta dell'audio all'ingresso. Un interruttore "Suono" nel menu solo se c'è un suono sensato (es. il "plin" del messaggio nella demo); altrimenti non c'è.
- Su telefono: il telefono 3D va sotto il titolo, più piccolo, senza inclinazione col mouse.

La bozza approvata (blu) è in `.superpowers/brainstorm/1964-1794065618/content/stile-unico-colore-v2.html` (cartella ignorata da git).

## Pagine

Tutto in italiano. La struttura attuale (`/projects`, `/introduction`) cambia; i vecchi indirizzi devono reindirizzare ai nuovi.

### Home
1. Menu (nome a sinistra; Servizi, Lavori, Chi sono, pulsante WhatsApp).
2. Prima schermata: titolo (bozza: "Il lavoro ripetitivo lo fa l'AI."), una frase su cosa e per chi ("Assistenti WhatsApp, automazioni e prenotazioni per piccole attività in Umbria."), pulsanti "Scrivimi su WhatsApp" e "Prova la demo", telefono 3D con la **demo dal vivo** dentro.
3. Striscia che scorre con i servizi.
4. Servizi 01-02-03, ognuno con una riga e il link alla sua pagina.
5. Lavori in elenco (numero, miniatura, titolo, una riga, tipo e anno).
6. Fondo pagina: email, LinkedIn, GitHub, @unbugalgiorno, pulsante WhatsApp, nome "gabriele bonucci" gigante a tutta larghezza.

### Una pagina per servizio
Struttura uguale per tutti e tre:
1. il problema detto come lo direbbe il titolare;
2. come funziona in 3 passaggi;
3. la prova (demo dal vivo per l'assistente; screenshot o video per gli altri);
4. domande frequenti;
5. "Parliamone su WhatsApp".

### Lavori: una pagina per progetto
Problema, cosa ha fatto Gabriele, immagini, cosa ha imparato, tecnologie (con "sviluppato con Claude Code" dove vale).

Progetti: Cruscotto Post-vendita, Prenota Calcetto, Barton AI, Web Hospitality, Gestionale prenotazioni, Web Beauty, Trankiliti FC. **Boolflix esce** (esercizio del corso, abbassa il livello).

Immagini:
- progetti di Gabriele (Cruscotto, Prenota Calcetto, Barton AI, Trankiliti): screenshot veri fatti avviando le app in locale **con dati finti**;
- progetti fatti in agenzia (Web Hospitality, Gestionale, Web Beauty): **solo a parole** (scelta di Gabriele), con un'illustrazione astratta in blu al posto dello screenshot. Etichetta "Fatto in agenzia da GraphxStudio".

### Chi sono
Storia, competenze dette in modo onesto (come nel CV), esperienze, formazione, foto attuale (`public/developer-portrait.jpg`), CV da scaricare (`public/cv.pdf`), link a Un Bug al Giorno. È la pagina per chi assume.

## Demo dal vivo dell'assistente WhatsApp

- Finestra a forma di chat dentro il telefono 3D, nella home e nella pagina del servizio.
- Locale **inventato**: "Bar Gelsomino" (nome di lavoro), con orari, menu, prezzi e regole di prenotazione scritti in un testo fisso. L'AI risponde solo su quello e rifiuta con gentilezza tutto il resto.
- Prenotazioni **simulate**: se il visitatore chiede un tavolo, l'AI raccoglie i dati e mostra un riepilogo "ecco cosa arriverebbe al titolare". Non salva niente.
- Modello AI: **Groq, piano gratuito** (scelta di Gabriele). Si chiama dal server del sito (Netlify), mai dal browser: la chiave resta nascosta in una variabile d'ambiente.
- Limiti: pochi messaggi per visitatore, risposte brevi. Quando la quota gratuita del giorno finisce, o il servizio non risponde, la chat mostra "Demo esaurita per oggi: scrivimi su WhatsApp" con il pulsante.
- La pagina dice chiaramente che è una demo con un locale inventato.

## Vincoli

- Repo esistente: Next.js 16, React 19, TypeScript, Tailwind 4, npm (`package-lock.json` è l'unico lockfile). Dominio pubblico: https://www.gabrielebonucci.com.
- **Hosting: si passa da Vercel a Netlify** (permesso dato da Gabriele il 2026-11-07), perché il piano gratuito di Vercel vieta l'uso commerciale e il sito promuove servizi. La chiamata a Groq gira come funzione server su Netlify. Il dominio va ricollegato a Netlify (DNS) solo quando il nuovo sito è pronto, e Vercel Analytics va sostituito o tolto. Il vecchio progetto Vercel si spegne solo dopo che il dominio funziona su Netlify.
  - **Aggiornamento 2026-11-08:** Gabriele ha deciso che il sito **resta su Vercel**. La funzione server della demo gira su Vercel e la privacy nomina Vercel; Vercel Analytics resta tolto. Il passaggio a Netlify è annullato.
- Contatti in `lib/site-config.ts` (telefono +39 366 147 3344, da usare anche per il link WhatsApp).
- `scripts/check-site.mjs` (`npm run check`) va aggiornato: oggi vieta la parola "whatsapp" e controlla pagine e testi del vecchio sito. Il divieto di "booking.com" e "15 minuti" resta.
- Gabriele lavora a tempo pieno: il sito deve essere facile da aggiornare (aggiungere un lavoro = aggiungere dati, non scrivere una pagina a mano).

## Scelte di Claude (Gabriele può cambiarle)

- **Solo italiano**: con le pagine servizi l'inglese raddoppierebbe il lavoro e i clienti sono locali. Si toglie il toggle IT/EN.
- Telefono 3D fatto con **CSS 3D**, non con una libreria 3D: la chat dentro deve essere testo vero e cliccabile, e la pagina deve restare leggera su telefono.
- Il Cruscotto Post-vendita si presenta come "demo per un'azienda del settore automotive", senza nominare l'azienda del colloquio.
- Testi dei servizi scritti come parla un titolare, senza gergo tecnico; i termini tecnici restano nelle pagine dei lavori e in Chi sono.
- Privacy: una pagina privacy semplice (statistiche delle visite, demo che passa i messaggi a Groq) e una riga sotto la chat della demo ("Demo con un locale inventato: non scrivere dati personali. I messaggi passano da Groq."). Nessun passaggio di consenso prima della demo, per non bloccare chi arriva.
- Contrasto: bianco su `#2f3cff` è circa 6,5:1, passa WCAG AA.

## Lasciato al costruttore

- Scelta del font dei titoli (con più carattere di Inter Tight), tonalità esatte del blu dopo la verifica del contrasto.
- Come limitare i messaggi per visitatore sulla demo (purché non costi nulla).
- Struttura dei dati di servizi e lavori, nomi delle cartelle e degli indirizzi delle pagine.
- Testi definitivi, partendo dalle frasi della bozza e dalle descrizioni attuali in `lib/i18n.tsx`.
