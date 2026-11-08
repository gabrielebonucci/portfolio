# gabrielebonucci.com

Sito di Gabriele Bonucci: servizi AI per piccole attività (assistente WhatsApp, automazioni, Prenota Calcetto), lavori e "Chi sono". Solo italiano.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. Ospitato su Vercel.

## Avvio in locale

```bash
npm install
npm run dev
```

Il sito si apre su http://localhost:3000.

Per far rispondere la demo del Bar Gelsomino serve una chiave gratuita di [Groq](https://console.groq.com). Copia `.env.example` in `.env.local` e incolla la chiave dopo `GROQ_API_KEY=`. Senza chiave la demo mostra "Demo esaurita per oggi" e il resto del sito funziona lo stesso.

## Controlli

```bash
npm test            # test automatici (Vitest): dati, limiti della demo, route /api/demo
npm run typecheck   # TypeScript
npm run build && npm start
npm run check       # in un altro terminale: pagine, testi vietati, redirect, contrasto, CV
```

`npm run check` controlla il sito avviato su `BASE_URL` (predefinito http://localhost:3000). Per controllare il sito online: `BASE_URL=https://www.gabrielebonucci.com npm run check`.

## Dove sono le cose

- `lib/services.ts`: i tre servizi (testi, passaggi, domande frequenti).
- `lib/works.ts`: i lavori. **Per aggiungere un lavoro basta aggiungere un elemento all'array**: elenco, pagina e sitemap si aggiornano da soli. Gli screenshot vanno in `public/lavori/`. Se aggiungi un lavoro, aggiungilo anche a `WORKS` in `scripts/check-site.mjs`.
- `lib/about.ts`: la pagina "Chi sono".
- `lib/demo/`: la demo dell'assistente. Ci sono le informazioni del bar inventato, i limiti (6 messaggi a conversazione, 300 caratteri, 12 al giorno per browser, 20 richieste all'ora per IP) e la chiamata a Groq.
- `app/api/demo/route.ts`: la funzione server che parla con Groq. La chiave resta sul server.
- `app/globals.css`: colori (un solo blu), grana, animazioni. Con "riduci movimento" attivo tutto resta fermo.

## Pubblicazione (Vercel)

Vercel riconosce Next.js da solo, non serve configurazione. Nelle impostazioni del progetto Vercel va aggiunta la variabile d'ambiente `GROQ_API_KEY` (ambiente Production). L'account Groq deve restare sul piano gratuito, senza carta collegata: così la demo non può costare niente.

## Regole sui testi

- Niente prezzi e niente Partita IVA.
- I lavori in PHP/Laravel/Node sono "sviluppati con Claude Code".
- Prenota Calcetto è "in prova con il primo centro sportivo".
- Il Cruscotto Post-vendita è una "demo per un'azienda del settore automotive", senza nominare l'azienda.
- I lavori fatti in agenzia si raccontano solo a parole.

`npm run check` blocca le parole vietate.
