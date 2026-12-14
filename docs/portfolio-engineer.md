# Portfolio Engineer

GitHub Actions esegue un audit alle 05:17 UTC e quando cambia il codice dell’agente su main. Da Actions → Portfolio Engineer → Run workflow, la modalità predefinita è solo audit. I push ordinari non usano credito. Per chiedere una revisione reale insieme a una modifica del workflow o di scripts/portfolio su main, iniziare il messaggio del commit con `[portfolio-review] ` (incluso lo spazio finale). Restano validi gli stessi limiti delle esecuzioni pianificate. I risultati restano negli artefatti per 30 giorni.

## Attivazione

Aggiungere OPENAI_API_KEY ai secret Actions del repository, preferibilmente con una chiave dedicata. Verificare in Settings → Actions → General → Workflow permissions che GitHub Actions possa aprire pull request. Non serve un token personale. Senza chiave resta attivo il report locale. Per sospendere le chiamate rimuovere il secret o disabilitare il workflow.

## Perimetro

- L’audit controlla i collegamenti interni di navigazione nell’HTML generato, segnala immagini locali oltre 350 kB e individua descrizioni mancanti, duplicate o troncate negli articoli IT/EN privi di override. Non interroga Search Console. Le segnalazioni sono candidati da verificare.
- Il lunedì l’agente esamina anche un componente frontend a rotazione. Le raccomandazioni restano in review.json. Non si eseguono comandi generati dal modello.
- Il modello riceve solo il contesto del candidato o il componente selezionato. Le chiamate usano store=false. Limiti per chiamata di 16.000 byte di richiesta e 500 token di output. Solo le prime 40 esecuzioni del mese UTC sono ammesse, massimo due chiamate per esecuzione, senza retry. Il limite è sui consumi, non un tetto in valuta. Conteggio basato sulla cronologia di Actions, da non cancellare.
- Una singola riga seoDescription può essere aggiunta su un branch dedicato. Il percorso e il punto di inserimento dipendono dall’AST TypeScript. Dopo la build si ricontrollano testo, unicità, percorsi e test Playwright. Il merge è manuale. Se una PR dell’agente è aperta, la parte SEO si ferma. Una PR chiusa esclude quella combinazione di pagina e descrizione tra le ultime 500 PR. Il limite giornaliero è in UTC.
- Se GitHub rifiuta la PR dopo il push, il branch resta disponibile in GitHub per la revisione manuale. Verificare i permessi prima di riprovare.

## Prova locale senza credenziali

Eseguire nella radice di un checkout pulito con Node 22, dipendenze npm e Pillow come in CI.

```sh
node --test scripts/portfolio/agent.test.mjs
npm run build
node scripts/portfolio/audit.mjs
echo '[]' > pulls.json
OPENAI_API_KEY='' RUN_COUNT=1 node scripts/portfolio/agent.mjs
```

I file temporanei audit.json, pulls.json, proposal.json e review.json non vanno inclusi nei commit.
