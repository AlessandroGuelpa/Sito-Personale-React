# Portfolio Engineer

Il workflow parte alle 05:17 UTC da main. In GitHub Actions → Portfolio Engineer → Run workflow selezionare main e disattivare “Solo audit” per usare le API. La modalità manuale predefinita è code. Il campo task accetta un obiettivo frontend di 600 caratteri, per esempio “Verifica la navigazione da tastiera dell’archivio nelle due lingue e correggi un problema riproducibile”.

- code esamina React, TypeScript e CSS. Se non trova un intervento motivato si ferma.
- auto, usato dalla pianificazione, consente anche una proposta SEO se la fase tecnica termina senza modifiche e non è stato assegnato un obiettivo. Nessuna integrazione con Search Console.
- I push che toccano gli script dell’agente o i suoi workflow eseguono solo l’audit. Il prefisso esplicito `[portfolio-review] ` nel messaggio del commit su main attiva code.
- Una PR aperta dell’agente blocca le successive. La pianificazione rispetta una proposta al giorno UTC. Gli avvii manuali e i push espliciti possono superare solo il limite giornaliero. Si considerano le ultime 500 PR. Titoli, esito e percorsi recenti orientano la scelta e un identificativo del diff evita ripetizioni identiche.

## Come funziona

1. Il job plan costruisce il sito, verifica copertura e descrizioni e archivia portfolio-audit per 30 giorni. Il modello riceve un inventario con indicatori del codice. Seleziona fino a quattro file esistenti in components, layouts, pages, styles e utils, entro il limite di contesto. Riceve poi il codice selezionato. Nessuna shell viene esposta al modello.
2. Lo script applica sostituzioni univoche e disgiunte su massimo tre file, dieci sostituzioni e 140 righe aggiunte o rimosse complessive. Esclude workflow, dipendenze, test, analytics e contenuti. La modalità SEO usa un percorso distinto per una singola seoDescription. I filtri sulle aggiunte sono euristici. Leggere sempre il diff.
3. Un runner separato con permessi di lettura e senza chiave OpenAI applica la patch controllando anche che non spariscano attributi accessibili e gestori da tastiera nei TSX. Esegue typecheck, build, verifiche statiche, routing e Playwright. Se una verifica tecnica fallisce, un nuovo job rilegge gli originali, la proposta e gli ultimi 4200 byte di diagnostica, tenta una sola correzione e ripete la suite. Nessun recupero automatico per errori infrastrutturali, patch rifiutate o proposte SEO.
4. Solo dopo i controlli, publish riapplica la patch validata su un checkout pulito dello stesso commit. Controlla che main sia ancora aggiornato e apre una PR su portfolio-agent/. Il merge resta manuale. Un esito verde della suite non sostituisce la verifica funzionale specifica descritta nella PR.

## Configurazione e limiti

Impostare OPENAI_API_KEY nei secret Actions e abilitare la creazione delle PR da Actions. Rimuovere la chiave per mantenere solo l’audit. Le chiamate usano store=false. Le prime 40 esecuzioni del mese UTC, incluse le simulazioni, possono usare le API. Massimo tre chiamate per esecuzione, ciascuna fino a 64000 byte di richiesta e 3200 token di risposta. Il conteggio dipende dallo storico Actions. Nessun tetto monetario garantito. Non inserire dati riservati in task, codice frontend o titoli delle PR. Gli artefatti di lavoro scadono dopo 7 giorni.

## Prova locale senza credenziali

In un checkout pulito con Node 22, dipendenze npm e Pillow come in CI eseguire:

```sh
node --test scripts/portfolio/*.test.mjs
npm run build
node scripts/portfolio/audit.mjs
echo '[]' > pulls.json
OPENAI_API_KEY='' RUN_COUNT=1 node scripts/portfolio/engineer.mjs
```

Tenere fuori dai commit i file temporanei generati nella radice del progetto.

Le risposte JSON vengono ricomposte dai blocchi del messaggio finale e validate localmente. In caso di formato non valido, un solo nuovo tentativo per fase (GPT-5.4 mini per il recupero del piano o delle modifiche, con tariffa diversa da Luna), sempre entro le tre chiamate totali. Se il recupero consuma il budget, la correzione automatica o il ripiego SEO possono non essere disponibili. Una seconda risposta malformata interrompe il processo senza pubblicazione.

## Modern Web Guidance

Il lunedì alle 05:17 UTC e negli avvii manuali (o push che attivano Portfolio Engineer), il job separato Modern Web Guidance usa Node 22 e la CLI ufficiale `modern-web-guidance@1.0.3` con telemetria disabilitata. Non riceve chiavi OpenAI né permessi di scrittura. Il workflow autonomo Modern Web Guidance può essere lanciato manualmente per ottenere il solo report, senza AI. Le PR che modificano l'integrazione eseguono i test Node e la scansione senza pubblicare proposte.

Il report JSON e le guide recuperate per al massimo tre gruppi di rilevazioni sono disponibili nell'artefatto modern-web-guidance per 30 giorni. I risultati sono candidati: la scansione deterministica copre solo un sottoinsieme del catalogo. L'agente usa solo candidati nei file ammessi, con limite di contesto e rubriche keep/drop; per una modernizzazione richiede una guida completa pertinente, preserva fallback e compatibilità e passa gli stessi controlli di prima. Se mancano report o guide, l'audit e l'agente esistente restano disponibili, senza forzare modernizzazioni. Gli altri giorni non viene eseguita la scansione pianificata. Nessuna chiamata OpenAI extra, nessuna dipendenza runtime e nessun cambio al piano Vercel. Il costo in token per le guide incluse può aumentare entro il limite esistente. Aggiornare la versione CLI esplicitamente dopo verifica.

Guide di riferimento: https://developer.chrome.com/docs/modern-web-guidance (Google Chrome e contributori, CC-BY 4.0).
