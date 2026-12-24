# gabrielebonucci.com

Sito di Gabriele Bonucci: Prenota Calcetto, lavori e "Chi sono". Solo italiano.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. Ospitato su Vercel.

## Avvio in locale

```bash
npm install
npm run dev
```

Il sito si apre su http://localhost:3000.

## Controlli

```bash
npm test            # test automatici (Vitest): dati e testi
npm run typecheck   # TypeScript
npm run build && npm start
npm run check       # in un altro terminale: pagine, testi vietati, redirect, contrasto, CV
```

`npm run check` controlla il sito avviato su `BASE_URL` (predefinito http://localhost:3000). Per controllare il sito online: `BASE_URL=https://www.gabrielebonucci.com npm run check`.

## Dove sono le cose

- `lib/services.ts`: i servizi con una pagina qui (testi, passaggi, domande frequenti). Oggi solo Prenota Calcetto.
- `lib/site-config.ts`: contatti, titolo, descrizione e l'interruttore del Servizio CV (vedi sotto).
- `lib/works.ts`: i lavori. **Per aggiungere un lavoro basta aggiungere un elemento all'array**: elenco, pagina e sitemap si aggiornano da soli. Gli screenshot vanno in `public/lavori/`. Se aggiungi un lavoro, aggiungilo anche a `WORKS` in `scripts/check-site.mjs`.
- `lib/about.ts`: la pagina "Chi sono".
- `docs/cv/cv.html`: il sorgente di `public/cv.pdf`, una pagina A4. Dopo una modifica stampalo in PDF con Chrome (`chrome --headless=new --no-pdf-header-footer --print-to-pdf=cv.pdf docs/cv/cv.html`), copia il PDF in `public/` e aggiorna `CV_SIZE` in `scripts/check-site.mjs`.
- `app/globals.css`: colori (un solo blu), grana, animazioni. Con "riduci movimento" attivo tutto resta fermo.

## Accendere il Servizio CV

Il Servizio CV ha un sito suo, https://cv.gabrielebonucci.com. Il rimando nella home è già pronto ma spento, perché l'indirizzo non è ancora collegato: oggi risponde 404.

1. Apri https://cv.gabrielebonucci.com e controlla che si veda la pagina del CV.
2. In `lib/site-config.ts`, dentro `cvService`, cambia `enabled: false` in `enabled: true`.
3. Pubblica. Il Servizio CV compare in "Servizi" sulla home. `npm run check` controlla che l'indirizzo risponda.

## Pubblicazione (Vercel)

Vercel riconosce Next.js da solo, non serve configurazione né variabili d'ambiente.

## Regole sui testi

- Niente prezzi e niente Partita IVA.
- I lavori in PHP/Laravel/Node sono "sviluppati con Claude Code", anche nel CV.
- Prenota Calcetto è "online con un campo di prova" e cerca il primo gestore: non scrivere che qualcuno la usa già.
- Nessun indirizzo vercel.app nei testi.
- Il Cruscotto Post-vendita è una "demo per un'azienda del settore automotive", senza nominare l'azienda.
- I lavori fatti in agenzia si raccontano solo a parole.

`npm run check` blocca le parole vietate.
