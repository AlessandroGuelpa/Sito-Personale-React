import type { ReactNode } from "react";
import type { BlogCategoryId } from "../config/blog";
import type { BlogHubSlug } from "../config/blog-hubs";

export interface BlogPost {
  id: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  date: string;
  updatedAt?: string;
  firstPublishedAt?: string;
  category: BlogCategoryId;
  hub: BlogHubSlug;
  content: string;
  icon?: ReactNode | string;
  excerpt?: string;
  tags?: string[];
  coverImage?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "pendenze-polo-sud-lunare-mappe-lola",
    title: "Pendenze al polo sud lunare: come leggere le mappe di LOLA",
    date: "2027-01-01",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🗺️",
    excerpt: "Come leggere le pendenze nelle mappe del polo sud lunare e riconoscere un ostacolo che sfugge quando i punti sono troppo distanti.",
    tags: ["Luna", "Artemis", "LOLA", "Topografia", "Rover"],
    content: `
Una mappa delle pendenze aiuta a individuare i tratti più ripidi di un percorso lunare. Per usarla bisogna sapere su quale distanza è stata stimata ogni pendenza. Due punti alla stessa quota possono delimitare un tratto con un dosso in mezzo. Se il rilievo è più piccolo dei dettagli che la mappa riesce a distinguere, il percorso può apparire più regolare di quanto sia.

## Dal laser alla pendenza

L’altimetro laser LOLA del Lunar Reconnaissance Orbiter misura le distanze fra la sonda e la superficie. Combinando queste misure con la posizione della sonda si ricavano quote del terreno. Un modello digitale di elevazione raccoglie le quote su una griglia. Confrontando i valori di celle vicine si può stimare quanto rapidamente cambia la quota e in quale direzione.

La distanza fra le celle indica il passo della griglia. La capacità di distinguere due dettagli vicini dipende anche dalle osservazioni usate per costruirla. Fra due tracce dell’altimetro, il modello può dover interpolare. NASA Goddard ha pubblicato per alcune regioni del polo sud modelli che combinano la topografia di LOLA con informazioni ricavate dalle immagini della camera LROC. Le immagini aggiungono dettaglio nelle aree illuminate. Anche in una griglia con passo nominale di cinque metri, quindi, la quantità di dettaglio effettivo può variare da un punto all’altro.

## Quaranta metri con un dosso in mezzo

Immagina un profilo ipotetico di **40 metri** in pianta. Ai due estremi la quota è **0 metri** rispetto a un riferimento locale. La quota resta zero anche a 15 e a 25 metri dalla partenza. A 20 metri, invece, raggiunge **2 metri**. Supponi che il profilo sia lineare fra questi punti.

1. Con le sole quote iniziale e finale, il dislivello è zero. La pendenza netta sui 40 metri risulta **0°**.
2. Fra 15 e 20 metri la quota sale di 2 metri su 5 metri orizzontali. La pendenza è **40%**, pari a circa **21,8°**. Per ottenere i gradi, calcola l’arcotangente di 2 diviso 5 e converti il risultato da radianti.
3. Fra 20 e 25 metri trovi la stessa inclinazione in discesa. Se per un primo confronto assumi un limite simmetrico ipotetico di **12°**, il tratto supera il limite in entrambe le direzioni di marcia. Lo zero calcolato ai soli estremi avrebbe nascosto il problema.

Puoi ripetere il conto su un foglio di calcolo. Inserisci posizione e quota in due colonne, calcola l’inclinazione fra ogni coppia di punti consecutivi e prendi il massimo dei valori assoluti. Poi rimuovi il punto a 20 metri e ricalcola. Il profilo campionato torna piatto. È una prova di sensibilità alla perdita di un dato, non una simulazione di come un prodotto NASA viene ricampionato.

## Che cosa controllare prima di scegliere un percorso

Annota l’origine delle quote, il passo della griglia e la distanza su cui stai calcolando la pendenza. Confronta più tracce vicine se il veicolo potrebbe scostarsi dal centro del percorso. Un profilo longitudinale indica quanto si sale e si scende, mentre una sezione trasversale aiuta a valutare l’inclinazione laterale. Controlla anche se mancano misure dirette proprio dove il margine è ridotto.

Per un rover reale, la scelta dipende anche da ostacoli più piccoli delle celle e dalle caratteristiche del veicolo e del terreno. Inoltre, un percorso percorribile sul piano geometrico può attraversare zone che restano al buio durante le operazioni, come mostra il confronto tra [ombre e autonomia delle batterie al polo sud lunare](/blog/polo-sud-lunare-ombre-energia-solare). Usa la mappa per restringere le alternative. Dove una singola cella o una zona interpolata determina il risultato, cerca osservazioni più dettagliate prima di scartare o confermare quel tratto.

**Fonti**

- [NASA Science — altimetro laser LOLA e prodotti topografici](https://science.nasa.gov/mission/lro/lola/)
- [NASA Goddard — modelli topografici di regioni del polo sud lunare da LOLA e immagini LROC](https://pgda.gsfc.nasa.gov/products/104)
`,
  },
  {
    id: "rails-stimulus-target-lista-dinamica",
    title: "Stimulus Target in Rails: contare le righe di una lista dinamica",
    date: "2026-12-30",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Aggiorna il contatore di una lista Rails quando Turbo aggiunge o rimuove righe, usando i callback dei target Stimulus.",
    tags: ["Rails", "Stimulus", "Hotwire", "JavaScript"],
    content: `
Usa **rowTargetConnected** e **rowTargetDisconnected** se un controller Stimulus deve reagire quando entrano o escono singole righe dal suo contenitore. Il metodo **connect** riguarda invece il contenitore del controller. Se Turbo sostituisce soltanto il contenuto della lista, quel contenitore può rimanere al suo posto e il metodo connect non viene richiamato. Un contatore aggiornato solo lì rischia quindi di mostrare ancora il valore iniziale.

## Contare le righe mostrate

Immagina una vista Rails con le righe di un ordine. La pagina parte con due codici, A-101 e B-205. In seguito il server può inserire una riga o aggiornare la lista. Il requisito è mostrare il numero delle righe presenti nella vista, indipendentemente da come sono arrivate. Prima di aggiungere i callback, puoi ripassare come si dichiarano i [controller e i target nella guida introduttiva a Stimulus in Rails](/blog/rails-stimulus-js-leggero).

In un’app Rails già configurata con Stimulus e con la registrazione standard dei controller, salva il file indicato nel commento e inserisci il markup nella vista. Il totale fa parte del contenitore stabile, fuori dalla lista che si aggiorna. Rails può renderizzare il numero iniziale, come il 2 dell’esempio, così il valore è disponibile al primo caricamento.

~~~html
<section data-controller="line-count">
  <p>Righe / Rows: <output data-line-count-target="total">2</output></p>
  <ul id="order-lines">
    <li data-line-count-target="row">A-101</li>
    <li data-line-count-target="row">B-205</li>
  </ul>
</section>
~~~

~~~javascript
// app/javascript/controllers/line_count_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["row", "total"]

  connect() {
    this.renderCount()
  }

  rowTargetConnected() {
    this.renderCount()
  }

  rowTargetDisconnected() {
    this.renderCount()
  }

  renderCount() {
    this.totalTarget.textContent = String(this.rowTargets.length)
  }
}
~~~

Ogni callback rilegge l’elenco attuale dei target. Questa scelta evita di dover mantenere una variabile da incrementare o decrementare a ogni notifica. Se arrivano tre righe insieme, il conteggio deriva sempre dal DOM. Può essere ricalcolato più volte, ma lo stesso insieme di righe produce lo stesso risultato. Per una lista piccola il costo è contenuto. Se la pagina mostra migliaia di righe o riceve aggiornamenti molto frequenti, misura il costo prima di riutilizzare questo schema.

Stimulus notifica i target iniziali prima di chiamare connect. Qui i callback possono aggiornare il totale già in quel momento, perché l’elemento total fa parte del markup iniziale. Connect copre anche il caso in cui la lista parte vuota e quindi non c’è nessun callback row iniziale da eseguire. Se il totale fosse facoltativo, servirebbe verificare hasTotalTarget prima di accedervi. L’esempio lo tratta come parte obbligatoria della vista.

## Prova una sostituzione senza ricaricare la pagina

Apri la pagina e verifica che il numero sia **2**. Dagli strumenti di sviluppo aggiungi a order-lines un elemento li con codice C-309 e con lo stesso attributo data-line-count-target delle altre righe. Alla fine dell’aggiornamento il totale deve essere **3**. Rimuovi A-101 e verifica che torni a **2**. Svuota la lista e controlla che mostri **0**. Puoi poi ripetere la prova con lo Stream realmente usato dall’applicazione, mantenendo stabile il contenitore.

I callback partono in modo asincrono in risposta alle mutazioni del DOM. Se automatizzi la prova, attendi il valore atteso nell’output. Una lettura immediata, nella stessa chiamata JavaScript che inserisce la riga, potrebbe trovare ancora il valore precedente. Prova anche a inserire un li privo dell’attributo target. Il numero deve restare invariato, perché stai contando le righe marcate come dati. È utile, per esempio, per visualizzare una riga «Nessun risultato» senza contarla come un prodotto.

Durante un callback di target, Stimulus sospende l’osservatore dei target interessato. Se il callback aggiunge un altro target con lo stesso nome, evita di fare affidamento su una seconda notifica. Qui il callback aggiorna soltanto il testo del totale, lasciando intatte le righe. Se devi invece gestire risorse che vivono quanto il controller, come un timer, usa la coppia connect e disconnect descritta nelle [buone pratiche Stimulus per timer ed eventi](/blog/rails-stimulus-buone-pratiche). Per il contatore, la prova decisiva è vedere il totale cambiare mentre il contenitore resta collegato.

**Fonti**

- [Hotwire Stimulus — Targets](https://stimulus.hotwired.dev/reference/targets)
- [Hotwire Stimulus — Callback del ciclo di vita](https://stimulus.hotwired.dev/reference/lifecycle-callbacks)
`,
  },
  {
    id: "i2c-resistenze-pull-up-tempo-salita",
    title: "I²C: come scegliere le resistenze di pull-up",
    date: "2026-12-28",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "⚡",
    excerpt: "Dimensiona le resistenze di pull-up di un bus I²C a 400 kHz usando capacità, tempo di salita e corrente al livello basso.",
    tags: ["I²C", "Elettronica digitale", "Circuiti RC", "Oscilloscopio"],
    content: `
Per scegliere le resistenze di pull-up di un bus I²C, calcola due limiti. La resistenza deve essere abbastanza piccola da far salire il segnale entro il tempo previsto e abbastanza grande da permettere ai dispositivi di portarlo a un livello basso valido. Il valore adatto sta fra i due limiti, con margine per le tolleranze. In Fast-mode, fino a 400 kHz, la specifica NXP ammette un tempo di salita massimo di **300 ns** per SDA e SCL.

## Perché il fronte di salita dipende dalla resistenza

Sulle linee I²C con uscite open-drain, un dispositivo può tirare la linea verso massa oppure rilasciarla. Quando tutti la rilasciano, il pull-up la riporta alla tensione di alimentazione caricando le capacità degli ingressi, delle piste e dei collegamenti. È un’applicazione dello stesso [modello RC usato per calcolare la carica di un condensatore](/blog/circuito-rc-costante-tempo-condensatore).

Nel modello RC a singola costante di tempo, misurando fra il 30% e il 70% della tensione di pull-up, il tempo di salita vale circa **0,8473 × R × C**. Il fattore deriva dalla differenza fra i tempi in cui l’esponenziale attraversa le due soglie. La capacità va stimata per ciascuna linea, perché SDA e SCL possono avere carichi diversi.

Quando la linea è bassa, invece, il dispositivo che la tira giù deve assorbire corrente. Una resistenza troppo piccola gli chiede più corrente di quella per cui garantisce il livello basso. Usa il limite garantito dal dispositivo meno capace di assorbire corrente fra quelli che possono forzare quella linea a zero.

## Esempio a 3,3 V e 400 kHz

Supponi una tensione di pull-up di **3,3 V**, una capacità totale di **150 pF** sulla linea da dimensionare e dispositivi che garantiscono al massimo **0,4 V** sul livello basso quando assorbono **3 mA**. Sono input di progetto ipotetici. Per un circuito reale verifica la scheda tecnica di ogni componente.

1. Per rispettare i 300 ns, dividi **300 ns** per **0,8473 × 150 pF**. Il limite superiore è circa **2,36 kΩ**.
2. Per rispettare il livello basso, dividi **3,3 − 0,4 V** per **3 mA**. Il limite inferiore è circa **967 Ω**.
3. Prova **1,8 kΩ**. Il modello prevede circa **229 ns** per la salita. A 0,4 V sulla linea, la corrente richiesta al dispositivo è circa **1,61 mA**.

Una resistenza da **4,7 kΩ** porterebbe il tempo di salita a circa **597 ns** con lo stesso carico. Un modulo può funzionare sul banco con quel valore e diventare intermittente quando aggiungi dispositivi o collegamenti. Se la capacità sale a **220 pF**, perfino con **1,8 kΩ** la stima arriva a **336 ns**, oltre il limite Fast-mode.

## Due controlli sul circuito montato

Prima controlla se i moduli hanno pull-up già montati verso la stessa alimentazione. Due resistenze da **1,8 kΩ** sulla stessa linea equivalgono a **900 Ω**. Il fronte sale più in fretta, mentre a 0,4 V il dispositivo dovrebbe assorbire **3,22 mA**. In questo esempio superi la corrente per cui il livello basso è garantito.

Poi misura SDA e SCL con una sonda a bassa capacità e collegamento di massa corto. A 3,3 V, usa **0,99 V** e **2,31 V** come soglie per il tempo di salita. Controlla anche la tensione al livello basso durante una transazione e ripeti con tutti i moduli e i collegamenti previsti. Includi, per quanto possibile, gli estremi di alimentazione e carico. La sonda aggiunge capacità, quindi annota quale hai usato se la misura è vicina al limite.

Se manca margine sul fronte di salita, riduci la capacità oppure ricalcola il pull-up. Se l’intervallo fra i due limiti si chiude, valuta di dividere il bus o di passare a una modalità più lenta supportata da tutti i dispositivi. Verifica di nuovo entrambi i livelli sul montaggio finale.

**Fonti**

- [NXP — Specifica del bus I²C UM10204, tabella 10 e sezione 7.1](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)
- [Texas Instruments — Calcolo delle resistenze di pull-up per I²C](https://www.ti.com/lit/an/slva689a/slva689a.pdf)
`,
  },
  {
    id: "isola-calore-urbana-landsat-temperatura",
    title: "Isola di calore urbana: cosa misura una mappa Landsat",
    date: "2026-12-25",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "🌡️",
    excerpt: "Come leggere una mappa termica Landsat, confrontare due zone e distinguere la temperatura delle superfici da quella dell’aria.",
    tags: ["Isola di calore urbana", "Landsat", "Temperatura superficiale", "Clima urbano"],
    content: `
Una mappa termica Landsat mostra quanto sono calde le **superfici visibili al satellite** al momento del passaggio. Per capire quanto è calda l’aria a livello di strada serve una misura a terra. La distinzione conta quando si sceglie dove intervenire contro il caldo urbano. Un tetto molto caldo può emergere nella mappa anche se il marciapiede vicino è in ombra. Viceversa, una strada con pochi punti di ristoro può meritare attenzione anche se il suo colore nella mappa è simile a quello delle vie circostanti.

## Da dove viene il numero sulla mappa

Landsat registra la radiazione nell’infrarosso termico. Per stimare la temperatura superficiale, il prodotto USGS usa anche informazioni sull’atmosfera e sull’emissività, cioè su quanto efficacemente una superficie emette radiazione termica. In città il segnale di una zona può includere tetti, asfalto e chiome. Per leggere un valore, guarda quali superfici dominano nella zona e annota l’ora di acquisizione. Una scena diurna descrive le condizioni di quel passaggio. Per studiare il caldo notturno servono osservazioni riferite alla notte.

L’aria si misura con un sensore schermato dalla radiazione diretta, posto a un’altezza documentata. Esporre un termometro al sole riscalda anche lo strumento e altera il confronto. Per valutare l’esposizione di chi cammina, contano inoltre la radiazione ricevuta, l’umidità e il vento. L’approfondimento su [come gli alberi raffrescano i percorsi urbani](/blog/alberi-citta-calore-progetto) spiega perché una chioma può rendere più vivibile un marciapiede limitando la radiazione diretta.

## Un piazzale e un parco nella stessa scena

Prendi due zone ipotetiche osservate nello stesso passaggio estivo di Landsat 8. Dopo aver escluso i pixel non validi, la mediana della banda di temperatura **ST_B10** è **50.000** nel piazzale e **45.000** nel parco. Sono valori digitali grezzi. Per il prodotto Collection 2 Level-2, l’USGS indica di moltiplicare il valore grezzo per **0,00341802** e aggiungere **149** per ottenere kelvin. Sottrai **273,15** per passare ai gradi Celsius. Se il programma ha già applicato scala e offset, usa le unità dichiarate dal programma.

1. Nel piazzale il risultato è **46,75 °C**. Nel parco è **29,66 °C**.
2. La differenza fra le mediane delle superfici è **17,09 °C**. Puoi controllarla sottraendo i valori digitali e moltiplicando **5.000 × 0,00341802**. Gli offset si elidono.
3. Supponi che due sensori dell’aria, schermati e alla stessa altezza, registrino nello stesso momento **34,2 °C** e **33,6 °C**. Nei due punti il divario dell’aria è **0,6 °C**. Le letture dei sensori descrivono quei punti, mentre le mediane satellitari riassumono due aree.

I decimali rendono ripetibile il calcolo. L’accuratezza effettiva dipende dalla qualità del prodotto e delle misure a terra. Per controllare se il risultato si ripete, mantieni fissi i perimetri e confronta le due zone dentro ciascuna scena, su più giornate con condizioni comparabili.

## Quando le nuvole cambiano il confronto

Prima di calcolare le mediane, escludi i dati mancanti, i pixel con nuvole e quelli in ombra di nube usando la banda di qualità **QA_PIXEL**. Conta quanti pixel validi rimangono in ogni zona e guarda dove sono. Se nel parco restano 20 pixel su 100, tutti lungo il bordo, e nel piazzale ne restano 90 su 100, la mediana del parco descrive soprattutto quel bordo. Puoi stabilire in anticipo una soglia di copertura, per esempio il 70% in entrambe le zone, e scartare questo confronto. Anche sopra soglia, controlla che i pixel validi coprano le superfici che vuoi confrontare.

Usa la mappa per scegliere dove fare i sopralluoghi. Se la decisione riguarda un percorso pedonale, confronta tratti esposti e ombreggiati nell’orario in cui viene usato, registrando anche l’ora, il punto e le condizioni della misura. Così puoi collegare ogni intervento a un risultato da verificare sul posto.

**Fonti**

- [USGS — Prodotto Landsat Collection 2 Surface Temperature e fattore di scala](https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-temperature)
- [USGS — Bande di qualità Landsat Collection 2](https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands)
- [US EPA — Come si misurano le isole di calore](https://www.epa.gov/heatislands/measuring-heat-islands)
`,
  },
  {
    id: "tempo-lunare-orologi-navigazione",
    title: "Perché sulla Luna serve un tempo di riferimento comune",
    date: "2026-12-23",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🌙",
    excerpt: "Perché gli orologi sulla Luna e sulla Terra accumulano uno scarto e come un riferimento comune aiuta a confrontare misure e navigare.",
    tags: ["Luna", "Artemis", "Tempo lunare", "Relatività", "Navigazione spaziale"],
    content: `
Sulla Luna serve un riferimento temporale comune perché gli orologi sulla Terra, sulla superficie lunare e in orbita possono avanzare a ritmi diversi. Sincronizzarli una volta elimina lo scarto iniziale. Da quel momento, però, la differenza di ritmo fa crescere un nuovo scarto. Per le missioni Artemis e per gli altri sistemi che operano attorno alla Luna, una scala condivisa permette di confrontare le misure di strumenti diversi e di coordinare navigazione e comunicazioni.

## Che cosa cambia tra Terra e Luna

Un orologio misura il tempo lungo il proprio percorso. La relatività prevede che il suo ritmo, confrontato con quello di un altro orologio, dipenda dal potenziale gravitazionale e dal moto. Nel modello pubblicato dai ricercatori del NIST, un orologio sulla superficie lunare guadagna in media circa **56 microsecondi per giorno terrestre** rispetto a un orologio di riferimento sulla superficie terrestre. La stessa analisi trova ritmi diversi per orologi collocati in altri punti del sistema Terra–Luna. I 56 microsecondi servono quindi come ordine di grandezza per il confronto fra le due superfici.

L’Unione Astronomica Internazionale ha adottato il **tempo coordinato nel sistema di riferimento lunare (TCL)** come coordinata temporale per descrivere gli eventi in quel sistema. La NASA lavora al **Coordinated Lunar Time (LTC)**, una scala operativa da realizzare con orologi, da condividere fra sistemi diversi e da rendere convertibile in UTC. Un’equazione definisce la coordinata. Un’infrastruttura di orologi e collegamenti permette a un ricevitore di sapere quale istante sta usando e con quale incertezza.

## Due eventi distanti 100 microsecondi

Immagina di avere due orologi ideali, uno per superficie, e di inizializzarli affinché mostrino lo stesso valore all’istante zero in un riferimento comune. Per questa simulazione usa un guadagno lunare costante di 56 microsecondi al giorno e supponi che i tempi di propagazione siano già stati trattati a parte.

1. Dopo quattro giorni terrestri, l’orologio lunare è avanti di circa **224 microsecondi**. Il conto è 4 × 56.
2. Prendi come origine locale di questo confronto una misura fatta sulla Luna in quell’istante. Nel riferimento comune, un apparato terrestre registra un secondo evento **100 microsecondi più tardi**.
3. Nelle letture grezze, rispetto alla stessa origine numerica, trovi **+224** per la misura lunare e **+100** per quella terrestre. Se ordini le righe per valore, l’evento terrestre sembra essere avvenuto per primo. Applica la correzione di −224 alla lettura lunare e ritrovi l’ordine atteso, con 100 microsecondi fra i due eventi.

Questo esempio definisce l’ordine in un riferimento concordato. Una sequenza di questo tipo, fra luoghi separati dalla distanza Terra–Luna, da sola non stabilisce un legame di causa ed effetto. In una misura radio a una via, uno scarto di 224 microsecondi varrebbe invece circa **67 chilometri di pseudodistanza**, moltiplicando per la velocità della luce. L’errore finale di posizione dipende da come il ricevitore tratta gli scarti degli orologi e combina le osservazioni, come mostra il caso di [GPS e Galileo sulla Luna con LuGRE](/blog/lugre-gps-galileo-luna).

## Che cosa succede se perdi l’aggiornamento

Per una verifica ripetibile, simula 0, 12 e 24 ore senza correzioni nello stesso modello. Lo scarto atteso vale rispettivamente **0, 28 e 56 microsecondi**. Con una soglia ipotetica di 50 microsecondi, la misura a 12 ore passa e quella a 24 ore la supera. Il confronto isola il solo effetto del ritmo relativo. Per un apparato reale, alla stima vanno aggiunti l’incertezza della sincronizzazione iniziale, la stabilità del suo orologio e l’errore del modello. Se il collegamento è interrotto, queste stime servono a decidere per quanto tempo le misure restano utilizzabili.

Prima di combinare due registri, controlla **scala temporale, istante dell’ultima sincronizzazione e incertezza**. Conserva la lettura originale accanto a quella convertita. Se gli intervalli di incertezza si sovrappongono, lascia l’ordine indeterminato. Con quei dati potrai ripetere il confronto quando avrai una correzione migliore.

**Fonti**

- [NIST — analisi relativistica degli orologi nel sistema Terra–Luna, tabella II](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=957328#page=12)
- [IAU — risoluzioni II e III del 2024 sul riferimento temporale lunare](https://iau.org/Iau/Publications/List-of-Resolutions)
- [NASA — sviluppo di una scala temporale operativa per la Luna](https://www.nasa.gov/communicating-with-missions/lunar-time/)
`,
  },
  {
    id: "rails-stimulus-values-contatore",
    title: "Stimulus Values in Rails per un contatore con limite variabile",
    date: "2026-12-21",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Configura un limite per ogni campo in Rails con Stimulus Values. Aggiorna il contatore quando cambia il markup e distingui un limite assente da zero.",
    tags: ["Rails", "Stimulus", "Hotwire", "JavaScript"],
    content: `
Usa gli **Stimulus Values** quando un controller deve leggere dal markup un parametro tipizzato. In Rails puoi usare lo stesso controller per due descrizioni prodotto con limiti diversi. La vista decide il limite di ciascun campo, mentre il controller calcola quanto spazio resta. Se il valore cambia nell’HTML, Stimulus può aggiornare il contatore senza aspettare che l’utente digiti di nuovo.

Nell’esempio il limite è informativo. Il campo può superarlo e il messaggio mostra di quanto. Questo permette di distinguere un limite assente da un limite impostato a zero, due configurazioni che il solo valore numerico può rappresentare allo stesso modo.

## Passa il limite dalla vista al controller

In una pagina Rails con Stimulus già configurato, inserisci questo markup. Lascia il testo iniziale nella textarea per poter ripetere la prova con lo stesso input. L’attributo del value va sull’elemento che ospita \`data-controller\`. I target appartengono agli elementi che il controller deve leggere o aggiornare. Se vuoi ripassare come si collegano questi elementi, parti dalla [guida a controller, target e action di Stimulus in Rails](/blog/rails-stimulus-js-leggero).

~~~html
<div data-controller="description-counter"
     data-description-counter-limit-value="8">
  <label for="product-description">Descrizione prodotto</label>
  <textarea id="product-description"
            aria-describedby="product-description-count"
            data-description-counter-target="input"
            data-action="input->description-counter#render">Demo</textarea>
  <p id="product-description-count"
     data-description-counter-target="count"></p>
</div>
~~~

Salva il controller in \`app/javascript/controllers/description_counter_controller.js\`. Dichiarando \`limit\` come \`Number\`, ottieni un getter numerico, un setter che riscrive l’attributo e una proprietà che indica se il valore è presente.

~~~javascript
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["input", "count"]
  static values = { limit: Number }

  connect() {
    this.render()
  }

  limitValueChanged() {
    this.render()
  }

  render() {
    const used = this.inputTarget.value.length

    if (!this.hasLimitValue) {
      this.countTarget.textContent = "Lunghezza: " + used
      return
    }

    const remaining = this.limitValue - used
    this.countTarget.textContent = remaining < 0
      ? "Oltre il limite di: " + -remaining
      : "Spazio residuo: " + remaining
  }
}
~~~

Il metodo \`render\` legge il testo corrente e aggiorna solo il messaggio. Può essere chiamato al collegamento, durante la digitazione e quando cambia il limite. Non accumula conteggi incrementali, quindi incollare o cancellare un blocco di testo usa lo stesso percorso di una singola battuta. Il callback del value non ha bisogno di conservare una seconda copia del limite.

## Prova un valore assente e un limite a zero

Con il testo \`Demo\` e il limite 8, il messaggio atteso è «Spazio residuo: 4». Negli strumenti di sviluppo, cambia l’attributo del contenitore in \`data-description-counter-limit-value="3"\`. Dopo che Stimulus osserva la modifica, il messaggio diventa «Oltre il limite di: 1» anche senza un evento di input.

Imposta ora l’attributo a \`"0"\`. Il messaggio deve mostrare un superamento di 4. Infine rimuovi l’attributo completamente. Il messaggio deve diventare «Lunghezza: 4». Un value numerico senza attributo e senza default personalizzato restituisce zero quando ne leggi il getter. \`hasLimitValue\` distingue quell’assenza da uno zero dichiarato nel markup.

Per verificare che la configurazione sia davvero locale al componente, duplica il blocco con ID diversi e imposta il secondo limite a 12. Il secondo contatore parte da 8 unità residue. Cambiare il primo limite deve aggiornare soltanto la prima istanza.

## Verifica il markup che Rails ha prodotto

Se il contatore mostra soltanto la lunghezza anche quando la vista dovrebbe passare un limite, ispeziona il contenitore nel browser. Cerca il nome completo dell’attributo e controlla che sia sullo stesso elemento di \`data-controller\`. In una pagina con più schede prodotto, verifica il valore sulla scheda che stai provando. Il file ERB può contenere l’espressione giusta e ricevere comunque un dato mancante durante il rendering della vista.

Controlla inoltre che i due target siano presenti nella sezione renderizzata. Questo esempio li richiede entrambi. Se la tua vista può omettere il contatore, collega il controller soltanto alla variante che include il campo e il messaggio.

## Concorda cosa deve contare anche il server

Il conteggio JavaScript usa \`String.length\`, quindi misura unità di codice UTF-16. Per esempio, \`Demo🐕\` misura 6 unità e con il limite 8 mostra 2 unità residue. Se il prodotto richiede un conteggio dei caratteri percepiti, definisci quella regola anche nel backend e prova stringhe con emoji o segni combinati. Se il limite è un requisito di salvataggio, validalo in Rails. Il contatore dà un riscontro immediato mentre si scrive.

**Fonti**

- [Stimulus — Values, tipi e callback](https://stimulus.hotwired.dev/reference/values)
- [ECMAScript — tipo String e unità di codice UTF-16](https://tc39.es/ecma262/#sec-ecmascript-language-types-string-type)
`,
  },
  {
    id: "cache-cpu-matrici-righe-colonne",
    title: "Cache della CPU: perché conta l’ordine di lettura di una matrice",
    date: "2026-12-18",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "💻",
    excerpt: "Confronta righe e colonne in una matrice C. Calcola lo stride, conta le linee di cache e verifica quando i due percorsi convergono.",
    tags: ["Architettura dei calcolatori", "Cache CPU", "C", "Prestazioni"],
    content: `
In una matrice C memorizzata per righe, leggere gli elementi della stessa riga in successione tende a sfruttare meglio la cache della CPU. Quando la cache carica una linea, rende disponibili insieme più elementi adiacenti. Visitare la matrice per colonne, invece, fa saltare da una riga all’altra a ogni accesso. Se le linee vengono sostituite prima di tornare alla colonna successiva, la cache deve caricarle di nuovo.

I due percorsi possono leggere gli stessi elementi, fare lo stesso numero di somme e avere la stessa complessità. Per prevedere una differenza di prestazioni serve conoscere anche la distanza in byte fra due letture, chiamata *stride*.

## Quanti byte separano due letture?

Prendi una matrice di **128 × 128** valori \`uint32_t\` su una macchina con byte da 8 bit. Ogni elemento occupa 4 byte e una riga ne occupa **512**. In C, per una matrice dichiarata come array di array, l’indice più a destra varia lungo gli elementi contigui. Quindi passare da \`a[r][c]\` ad \`a[r][c + 1]\` avanza di 4 byte. Passare ad \`a[r + 1][c]\` avanza di 512 byte.

Per verificare che i due percorsi facciano lo stesso lavoro, inizializza ogni cella con \`a[r][c] = r + c\`. Le due funzioni seguenti devono restituire entrambe **2.080.768**. Usano un accumulatore a 64 bit e ricevono la stessa matrice già inizializzata.

~~~c
#include <stdint.h>

enum { SIDE = 128 };

uint64_t sum_rows(uint32_t a[SIDE][SIDE]) {
    uint64_t sum = 0;
    for (unsigned r = 0; r < SIDE; ++r)
        for (unsigned c = 0; c < SIDE; ++c)
            sum += a[r][c];
    return sum;
}

uint64_t sum_columns(uint32_t a[SIDE][SIDE]) {
    uint64_t sum = 0;
    for (unsigned c = 0; c < SIDE; ++c)
        for (unsigned r = 0; r < SIDE; ++r)
            sum += a[r][c];
    return sum;
}
~~~

## Conta i caricamenti in una cache semplificata

Immagina che la matrice inizi su un confine di linea e che la cache parta vuota per ciascun percorso. Usiamo linee da **64 byte** e una capacità di **64 linee**. Qualunque linea può occupare qualunque posto. Quando la cache è piena, esce la linea usata meno di recente. Ignoriamo il prefetch, i livelli di cache successivi e gli accessi estranei alla matrice. Sono ipotesi per isolare il meccanismo.

Per righe, una linea contiene **16 elementi** consecutivi. Il primo accesso la carica e i successivi 15 trovano i dati già presenti. La matrice ha 16.384 elementi, quindi servono **1.024 caricamenti di linea**.

Per colonne, ogni colonna visita 128 linee diverse, una per riga. Le prime 16 colonne di ogni riga appartengono alla stessa linea, ma fra due accessi alla stessa linea passano 127 altre linee. Con soli 64 posti, la linea è già uscita quando serve di nuovo. In questo modello si arriva quindi a **16.384 caricamenti**, uno per elemento.

Il rapporto di 16 a 1 riguarda i caricamenti nella cache del modello. Su una CPU reale, un accesso che manca il primo livello può trovare la linea in un livello successivo. Il prefetch può anticiparne l’arrivo e il compilatore può cambiare l’ordine effettivo dei cicli. Il rapporto fra i tempi va misurato.

## Prova il confine in cui la differenza sparisce

Nel modello, limita entrambi i percorsi alle prime **32 righe**, conservando 128 colonne per riga. Durante la scansione per colonne, le 32 linee che servono per un gruppo di 16 colonne restano ora tutte in cache. Il conto scende a **256 caricamenti per entrambi i percorsi**: 32 righe per 8 linee distinte ciascuna.

Per misurare su una macchina reale, prepara l’input prima di avviare il cronometro, usa effettivamente i risultati e compila entrambe le funzioni con le stesse opzioni. Ripeti il confronto con matrici di dimensioni diverse. Il metodo per alternare l’ordine e confrontare più misure è illustrato nella [guida ai benchmark ripetibili in Ruby](/blog/ruby-benchmark-misurare). Se i tempi sono vicini, controlla il codice generato prima di attribuire il risultato alla cache.

**Fonti**

- [ISO/IEC JTC1/SC22/WG14 — disposizione degli array multidimensionali in C](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf#page=98)
- [Intel — manuale di ottimizzazione, località e ordine dei cicli](https://cdrdv2-public.intel.com/821612/248966-Optimization-Reference-Manual-V1-050.pdf#page=148)
`,
  },
  {
    id: "dog-wealth-case-study",
    title: "Dog Wealth, quanto cammino in più da quando c’è Rhuna?",
    seoTitle: "Dog Wealth | Passi Garmin prima e dopo l’arrivo di Rhuna",
    seoDescription: "Come ho costruito una dashboard privata con Garmin, JavaScript e Vercel per confrontare passi, sonno e recupero prima e dopo l’arrivo del mio cane.",
    date: "2026-12-14",
    updatedAt: "2026-12-15",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🐾",
    excerpt: "Il 30 ottobre Rhuna è arrivata a casa. Per capire come sono cambiate le mie giornate ho costruito una dashboard privata con i dati del mio Garmin.",
    tags: ["Case Study", "Garmin", "JavaScript", "Node.js", "Vercel"],
    coverImage: "/projects/dog-wealth-dashboard.webp",
    content: `
![Rhuna cucciola con la pettorina blu tra le foglie](/projects/dog-wealth-rhuna-intro.webp)Il 30 ottobre 2026 è arrivata a casa Rhuna, la mia cucciola di Pastore Belga Malinois. Da quel giorno, per uscire a fare due passi ho avuto un motivo in più. Quanto pesavano quelle uscite sul totale della settimana? Avevo già al polso un Garmin fēnix 8 e una data precisa da cui partire.

Ho costruito **Dog Wealth** per rispondere a una domanda molto semplice. Da quando vivo con Rhuna, quanto cammino in più?

![Dog Wealth in modalità demo con data di arrivo, intervallo di 28 giorni e selezione dei passi](/projects/dog-wealth-dashboard.webp)

*La data è quella vera. Tutti i valori nelle schermate sono simulati con la modalità demo dell’app.*


## Prova la demo e consulta il codice

Ho reso disponibile una versione pubblica della dashboard: mantiene i grafici, il confronto temporale e la sincronizzazione tramite un endpoint Node.js su Vercel. Il backend genera metriche sintetiche, senza collegarsi a Garmin o esporre i miei dati personali. Il codice della demo è consultabile su GitHub; l’app originale resta privata.

**[Prova la demo live](https://dog-wealth-demo.vercel.app/) · [Codice sorgente su GitHub](https://github.com/AlessandroGuelpa/dog-wealth-demo)**

## Perché ho lasciato fuori il 30 ottobre

![Rhuna esplora la terra con la pettorina blu e il guinzaglio arancione](/projects/dog-wealth-rhuna-walk.webp)Confrontare ottobre con novembre sarebbe stato comodo. Avrei però messo le prime due giornate con Rhuna nel mese che doveva rappresentare la mia vita prima di lei. E avrei confrontato due mesi con un numero diverso di giorni.

Ho scelto di centrare il confronto sul giorno del suo arrivo. Con una finestra di 28 giorni, il primo periodo va dal **2 al 29 ottobre**, il secondo dal **31 ottobre al 27 novembre**. Il 30 rimane visibile sul grafico come riferimento, fuori da entrambe le medie.

Così ogni periodo contiene quattro lunedì, quattro martedì e così via. Per me conta parecchio. Una giornata di lavoro e un sabato libero offrono occasioni molto diverse per stare fuori.

## Il primo ostacolo era far arrivare i dati

![Rhuna guarda in alto con il muso vicinissimo all’obiettivo](/projects/dog-wealth-rhuna-close.webp)Durante le prime prove su Vercel mi sono trovato davanti a una dashboard vuota. Garmin non aveva restituito dati utilizzabili. Volevo poter continuare a lavorare sui grafici anche quando la sincronizzazione si fermava.

Ho separato il modo in cui ottengo i dati dal modo in cui li confronto. All’apertura dell’app una funzione Node.js su Vercel interroga Garmin, mantenendo la chiave sul server. In alternativa posso importare un file JSON che il browser legge in locale. Per provare l’interfaccia posso scegliere esplicitamente la demo. Tutti e tre i percorsi portano allo stesso calcolo, senza un database da mantenere.

![Riepilogo demo con medie, giorni disponibili e sette indicatori di movimento e recupero](/projects/dog-wealth-summary.webp)

## Quanto costa uno zero di troppo

Nella demo la media passa da **6.441 a 9.247 passi al giorno**. Sotto quelle cifre c’è un dettaglio che mi interessa altrettanto. Ho 26 giorni di dati su 28 prima dell’arrivo e 27 su 28 dopo.

Prendiamo il primo periodo. Se dividessi i passi registrati per 28, otterrei circa 5.981 passi al giorno. Avrei abbassato la media di circa 460 passi solo perché mancano due misurazioni.

Per questo tengo gli zeri registrati ed escludo le letture assenti. Per esprimere una valutazione su un indicatore richiedo almeno il 70% dei giorni in ciascun periodo. Su quattro settimane servono quindi almeno 20 giorni per parte. È una soglia che ho scelto per l’app.

![Grafico giornaliero dei passi con la data di arrivo al centro, medie settimanali e confronto per giorno della settimana](/projects/dog-wealth-steps.webp)

## Dove guardo dopo la media

![Rhuna in piedi in giardino con un filo d’erba in bocca](/projects/dog-wealth-rhuna-garden.webp)La vista che trovo più utile è quella per giorno della settimana. Se la media sale, posso controllare se sono cambiati anche i giorni lavorativi o se bastano un paio di weekend molto attivi a spiegare la differenza.

Ho aggiunto anche sonno, battito a riposo e variabilità cardiaca. Li leggo insieme agli allenamenti e agli altri impegni. Il Garmin conta anche i passi che faccio senza Rhuna, quindi dal grafico da solo non posso sapere quanti ne abbia fatti con lei.

Con [Rhuna Studio](/blog/rhuna-studio-case-study) ho iniziato a tenere traccia di come cresce Rhuna. Con Dog Wealth ho finito per osservare come cambiano le mie giornate.

## 39 giorni dopo, la mia salute è migliorata?

![Rhuna, la mia cucciola di Pastore Belga Malinois, seduta sul selciato](/projects/dog-wealth-rhuna.webp)

*Rhuna, la ragione per cui ho iniziato a contare i passi. Anche quelli nel cuore della notte.*

Per rispondere sono passato dalla demo ai **dati reali del mio Garmin**. Ho confrontato i 39 giorni dal 21 settembre al 29 ottobre 2026 con i 39 dal 31 ottobre all’8 dicembre. Ho escluso il giorno dell’arrivo di Rhuna, proprio come nell’esempio.

La prima cosa che ho guardato è stata la colonna dei giorni feriali. Dal lunedì al venerdì passo buona parte della giornata davanti a un computer. Eppure, anche in quei giorni, sono passato da 5.231 a 8.146 passi. Sono quasi tremila passi in più in una normale giornata di lavoro.

![Passi medi giornalieri prima e dopo l’arrivo di Rhuna. Totale da 5.650 a 9.147, feriali da 5.231 a 8.146, weekend da 7.012 a 11.400.](/projects/dog-wealth-movement-it.svg)

Considerando anche i weekend, la media è salita del **61,9%**. La mediana è passata da 5.556 a 8.510 passi. È il dato che mi convince di più, perché anche mettendo in ordine le giornate dalla meno alla più attiva, quella al centro è cambiata parecchio.

### Quello che il Garmin non sa

Da ottobre ho smesso di allenarmi. Prima dell’arrivo di Rhuna il confronto include anche alcuni giorni di settembre, quindi le due finestre potrebbero contenere quantità diverse di attività sportiva. Dai passi posso dire che cammino di più. Quanto le passeggiate abbiano compensato gli allenamenti è una domanda ancora aperta.

Poi ho guardato le notti. Da quando Rhuna è a casa dormo su un divano letto più scomodo del mio letto. Spesso è lei a svegliarmi perché ha bisogno di uscire. Quando rientriamo, il Garmin ha qualche passo in più da contare e io ho una notte interrotta.

![Sonno medio da 6 ore e 6 minuti a 5 ore e 32 minuti, punteggio da 80 a 69, battito a riposo da 54,3 a 57,4 bpm, HRV da 53,6 a 51 ms e stress Garmin da 51 a 48.](/projects/dog-wealth-recovery-it.svg)

In media ho dormito **34 minuti in meno a notte**. Il Garmin ha stimato anche il 32,8% di sonno REM in meno. Il battito a riposo è salito di 3,1 battiti al minuto, mentre lo stress stimato è sceso di tre punti. Con così tanti cambiamenti insieme, non posso isolare il peso del divano letto, dei risvegli o della pausa dagli allenamenti.

Anche la copertura conta. Prima dell’arrivo avevo 34 giorni di letture per passi, battito e stress e 32 notti per sonno, punteggio e variabilità cardiaca (HRV). Dopo, avevo 39 giorni per tutti e sei gli indicatori. Ho calcolato le medie sulle sole letture disponibili.

### Cosa voglio verificare fra tre mesi

![Il profilo di Rhuna in controluce davanti all’acqua al tramonto](/projects/dog-wealth-rhuna-sunset.webp)**Cammino di più e dormo di meno.** Per dire se la mia salute sia migliorata, questi dati da soli non bastano. A tre, sei e dodici mesi dall’arrivo di Rhuna voglio ripetere il confronto, annotando anche quando tornerò a dormire nel mio letto, quante volte uscirò di notte e quando riprenderò ad allenarmi.

La prossima volta che aprirò Dog Wealth, oltre a controllare se sono rimasto sopra i novemila passi, guarderò se sono riuscito a recuperare quella mezz’ora di sonno.
`,
  },
  {
    id: "lugre-gps-galileo-luna",
    title: "GPS e Galileo sulla Luna: che cosa ha dimostrato LuGRE",
    date: "2026-12-14",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🛰️",
    excerpt: "Come LuGRE ha ottenuto una posizione sulla Luna con GPS e Galileo e perché la geometria dei satelliti conta quanto la ricezione del segnale.",
    tags: ["Luna", "LuGRE", "GPS", "Galileo", "Navigazione spaziale"],
    content: `
Sì, un ricevitore progettato per questo compito può usare segnali GPS e Galileo sulla Luna. Il 3 marzo 2025, l’esperimento **LuGRE**, sviluppato dalla NASA e dall’Agenzia Spaziale Italiana, ha ricevuto e tracciato segnali GNSS terrestri e ottenuto una soluzione di navigazione dalla superficie lunare. Il ricevitore era sul lander Blue Ghost, arrivato nell’ambito del programma CLPS della NASA. Il risultato dimostra che il metodo può funzionare. Per usarlo durante una missione bisogna anche sapere quanto spesso si ottiene una posizione e con quale incertezza.

## Dal segnale alla posizione

Un satellite di navigazione trasmette informazioni sul proprio orologio e sulla propria orbita. Il ricevitore usa il tempo apparente di viaggio del segnale per stimare una distanza. La misura si chiama *pseudodistanza* perché contiene, fra le altre correzioni, l’errore dell’orologio del ricevitore. Un microsecondo di scarto pesa circa 300 metri su una pseudodistanza. Il ricevitore stima quindi il proprio scarto temporale insieme alla posizione, usando più osservazioni.

Per una soluzione tridimensionale con un solo riferimento temporale, servono in genere almeno quattro satelliti con una geometria utile. Le incognite sono tre coordinate e lo scarto dell’orologio. Quando si combinano costellazioni, bisogna anche gestire la differenza fra i loro riferimenti temporali. Il numero di segnali agganciati dice quante osservazioni hai a disposizione. Per capire quanto siano informative serve conoscere anche la direzione da cui arrivano. La distinzione fra [misure, posizione e orientamento di un veicolo spaziale](/blog/navigazione-spaziale-posizione-orientamento) aiuta a leggere il risultato del ricevitore.

## Una prova di geometria con due direzioni

Immagina un ricevitore che si sposta di **100 metri verso nord**. Per isolare l’effetto della geometria, supponi che l’orologio sia già corretto, che i trasmettitori siano molto lontani e che il moto avvenga su un piano. Per uno spostamento piccolo rispetto alla distanza dal satellite, la variazione della distanza è circa la proiezione dello spostamento sulla direzione del segnale, con segno opposto.

- Un segnale che arriva esattamente da est cambia di circa **zero metri**. Lo spostamento è trasversale alla sua direzione.
- Un secondo segnale a **5° a nord dell’est** accorcia la propria distanza di circa **8,7 metri**. Puoi verificarlo calcolando 100 × sin(5°).
- Se il secondo segnale arriva da nord, la sua distanza si riduce di circa **100 metri**. Lo stesso spostamento lascia una traccia molto più evidente.

Questo esempio confronta la sensibilità in una direzione. Non calcola una posizione completa e i valori non sono misure di LuGRE. Mostra perché un insieme di segnali concentrati in una piccola regione del cielo può rendere difficile distinguere certi spostamenti. A distanza lunare i satelliti delle costellazioni terrestri si vedono in direzioni raccolte attorno alla Terra. La geometria può quindi amplificare gli errori di misura. L’effetto è descritto dalla *diluizione della precisione*, o DOP.

## Quando il dato è utile per una missione

Per valutare un ricevitore guarderei tre risultati su una serie temporale. Il primo è quali segnali riesce a tracciare. Il secondo è in quali intervalli ottiene una posizione. Il terzo è l’incertezza della posizione o, se esiste un riferimento indipendente, lo scarto rispetto a quel riferimento. Una sequenza di posizioni ottenute in una finestra favorevole è un dato utile. Per sapere quanto puoi fare affidamento sul ricevitore, conta anche il tratto più lungo in cui manca una soluzione.

Un caso limite è un sito della faccia nascosta in cui la Luna occulta la Terra e l’intera regione occupata dai satelliti visibili attorno ad essa. In quella geometria il collegamento GNSS terrestre diretto viene meno. Il problema ricorda quello delle [finestre radio di CAPSTONE al polo sud lunare](/blog/orbita-nrho-capstone-comunicazioni-lunari). Per un veicolo serve un requisito misurabile, per esempio un’incertezza massima per la manovra e un tempo massimo senza posizione. Con quei due valori puoi decidere quando usare la stima GNSS e quando serve un’altra fonte di navigazione.

**Fonti**

- [NASA — prima soluzione di navigazione di LuGRE sulla superficie lunare](https://www.nasa.gov/directorates/somd/space-communications-navigation-program/nasa-successfully-acquires-gps-signals-on-moon/)
- [GPS.gov — segnali, tempo e posizione del ricevitore](https://www.gps.gov/gps)
- [ESA Navipedia — pseudodistanze, orologio e geometria nel posizionamento GNSS](https://gssc.esa.int/navipedia/index.php/An_intuitive_approach_to_the_GNSS_positioning)
`,
  },
  {
    id: "react-typescript-unioni-discriminate-stato",
    title: "Unioni discriminate in TypeScript per gestire lo stato in React",
    date: "2026-12-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "⚛️",
    excerpt: "Usa un’unione discriminata per modellare lo stato di un import CSV in React. Verifica dati obbligatori, zero righe e nuovi esiti con never.",
    tags: ["TypeScript", "React", "Frontend", "Unioni discriminate"],
    content: `
Per rappresentare lo stato di un’importazione CSV in React, usa un’unione discriminata in TypeScript. Definisci una variante per ogni esito che l’interfaccia può mostrare e usa un campo comune, come \`status\`, per distinguerle. Quando lo stato è \`success\`, il numero di righe importate è obbligatorio. Quando è \`error\`, serve un messaggio. Il compilatore può così segnalare uno stato incompleto prima che arrivi a schermo.

Con tre flag indipendenti, come \`isRunning\`, \`isSuccess\` e \`hasError\`, puoi rappresentare otto combinazioni. Una di queste ha successo ed errore attivi insieme. Se conservi anche il conteggio in una variabile separata, un nuovo tentativo può mostrare temporaneamente il risultato del precedente. Decidi quali situazioni distinte vuoi mostrare e assegna a ciascuna soltanto i dati di cui ha bisogno.

## Definisci quattro varianti per l’importazione

In questo esempio l’interfaccia mostra un’importazione alla volta. Prima di iniziare è in attesa. Durante l’elaborazione mostra il caricamento. Al termine mostra il conteggio oppure un errore. Il componente riceve lo stato dal chiamante. Il codice si occupa della rappresentazione e del testo, mentre il parsing e l’invio del file restano responsabilità del chiamante.

~~~tsx
export type ImportState =
  | { status: "idle" }
  | { status: "running" }
  | { status: "success"; imported: number }
  | { status: "error"; message: string };

function unhandledState(state: never): never {
  throw new Error("Stato di importazione sconosciuto: " + JSON.stringify(state));
}

export function importLabel(state: ImportState): string {
  switch (state.status) {
    case "idle":
      return "Seleziona un file CSV.";
    case "running":
      return "Importazione in corso…";
    case "success":
      return "Righe importate: " + state.imported;
    case "error":
      return state.message;
    default:
      return unhandledState(state);
  }
}

export function ImportStatus({ state }: { state: ImportState }) {
  return <p role="status">{importLabel(state)}</p>;
}
~~~

Dentro il ramo \`success\`, TypeScript restringe il tipo di \`state\` alla variante con il campo \`imported\`. Puoi leggere quel campo senza un controllo aggiuntivo. Se lo leggi nel ramo \`idle\`, il compilatore lo segnala perché quella variante non lo prevede. Nell’interfaccia puoi ricavare anche lo stato del pulsante dalla stessa informazione, per esempio disabilitandolo con \`state.status === "running"\`. È la stessa scelta alla base del [calcolo del totale del carrello durante il render](/blog/react-stato-derivato-carrello).

## Prova il caso in cui non viene importata alcuna riga

Passa a \`ImportStatus\` lo stato \`{ status: "success", imported: 12 }\`. Il testo atteso è «Righe importate: 12». Ripeti con \`imported: 0\`. L’interfaccia deve mostrare «Righe importate: 0». In questo esempio zero è un risultato valido, per esempio quando un CSV con le sole intestazioni è accettato. Usa il discriminante per riconoscere il successo. Una condizione basata sulla veridicità del conteggio tratterebbe zero come assenza di risultato.

Prova poi a passare \`{ status: "success" }\` senza conteggio. Nel progetto React con TypeScript esegui \`npx tsc --noEmit\` con \`strict\` attivo. Il compilatore deve segnalare che manca \`imported\`. Correggi il dato e ripeti il controllo.

## Aggiungi un nuovo esito e lascia che il compilatore ti indichi dove intervenire

Aggiungi alla union \`{ status: "cancelled" }\` senza toccare lo switch. Il prossimo controllo dei tipi deve fallire su \`unhandledState(state)\`. In quel punto TypeScript sa che può arrivare ancora \`cancelled\`, mentre la funzione accetta solo \`never\`. Aggiungi il ramo esplicito, scegli il testo e verifica il rendering con quello stato.

L’unione descrive gli stati ammessi. Se permetti due tentativi sovrapposti, serve anche una regola per ignorare la risposta vecchia, come nell’esempio sulle [risposte asincrone che arrivano fuori ordine](/blog/fetch-abortcontroller-risposte-obsolete). Se il conteggio arriva da un’API, validalo prima di usarlo: il tipo \`number\` da solo non impone che sia un intero non negativo. Per verificare questa interfaccia, parti da tre prove concrete: successo con zero righe, successo privo di conteggio e introduzione di un esito senza il relativo ramo di rendering.

**Fonti**

- [TypeScript Handbook — narrowing, unioni discriminate e controllo di esaustività](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [React — scegliere la struttura dello state](https://react.dev/learn/choosing-the-state-structure)
`,
  },
  {
    id: "misurare-rendimento-batteria-kwh",
    title: "Come misurare il rendimento di una batteria dai kWh",
    date: "2026-12-09",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "🔋",
    excerpt: "Misura il rendimento di andata e ritorno con i kWh di carica, attesa e scarica. Verifica quali perdite include il contatore e come confrontare più cicli.",
    tags: ["Batterie", "Misure elettriche", "Rendimento", "Accumulo energetico"],
    content: `
Per misurare il rendimento di andata e ritorno di una batteria, dividi i kWh restituiti al carico per i kWh assorbiti in un ciclo che parte e finisce allo stesso stato di carica. Definisci prima dove leggi i kWh e quali fasi conti. Misurare ai morsetti in corrente continua dà un risultato riferito alla batteria a quel confine. Misurare in corrente alternata comprende anche le perdite dei componenti compresi fra il contatore e la batteria, come il convertitore.

Questa scelta conta quando il rendimento entra in una decisione. Nell’articolo su [quando una batteria di rete riduce le emissioni](/blog/batteria-rete-emissioni-rendimento), l’efficienza serve a risalire dai kWh consegnati ai kWh da prelevare. Qui il problema è come ottenere un valore da usare in quel calcolo.

## Registra carica, attesa e scarica

Prendi un sistema ipotetico con un contatore bidirezionale sul collegamento in corrente alternata, dedicato all’accumulo. Il contatore registra separatamente energia in ingresso e in uscita. Nell’esempio tutti gli ausiliari alimentati dall’esterno passano da quel contatore. Usiamo letture già disponibili, senza modificare il cablaggio.

1. Parti dal 20% di stato di carica indicato dal sistema di gestione. Annota l’ora, la temperatura e i due totalizzatori. Carica fino all’80% con un limite di potenza definito. Il registro di ingresso aumenta di **10,00 kWh**.
2. Mantieni il sistema in attesa per due ore. Il registro di ingresso aumenta di altri **0,40 kWh**. Nel nostro esempio questa energia alimenta i servizi dell’accumulo durante l’attesa.
3. Scarica fino al 20% con un limite di potenza definito. Il registro di uscita aumenta di **7,80 kWh**. Supponiamo che durante la scarica il registro di ingresso resti fermo e che il contatore legga l’uscita netta.

Calcola ogni incremento sottraendo la lettura iniziale da quella finale della stessa fase. Il rendimento del ciclo è 7,80 ÷ 10,40, cioè **75%**. Usando soltanto i 10,00 kWh della fase di carica otterresti **78%**. La differenza nasce dalla finestra scelta. Se prevedi sempre due ore di attesa, il 75% rappresenta il ciclo descritto. Per confrontarlo con una misura di targa occorrono le condizioni della prova di riferimento, inclusi confine elettrico, potenza e pause.

## Controlla da dove arrivano i consumi ausiliari

Se la ventilazione ha una linea separata e fuori dal contatore principale, quel dispositivo può consumare energia senza che i tuoi registri lo mostrino. In quel caso usa le letture della linea ausiliaria già misurata e riporta il risultato sul confine che hai dichiarato. Per esempio, un ausiliario esterno che assorbe 0,10 kWh durante la carica porta il denominatore da 10,40 a 10,50 kWh. L’efficienza scende a circa **74,3%**, con uscita invariata.

Se invece l’ausiliario è già alimentato attraverso il contatore durante la carica, i suoi consumi sono già inclusi nell’incremento. Prima di fare somme, annota per ogni lettura il punto del sistema a cui si riferisce e la fase a cui appartiene.

## Indaga un risultato superiore al 100%

Se un altro ciclo sembra restituire 8,4 kWh a fronte di 8,0 kWh in ingresso, controlla per primo lo stato di carica finale. Se il ciclo è partito al 30% ed è terminato al 20%, ha erogato anche energia che era già nella batteria. Verifica inoltre verso dei registri, unità e orari di inizio e fine. Lo stato di carica mostrato dal sistema è una stima. Usa criteri di inizio e fine coerenti e ripeti la prova nelle stesse condizioni di potenza, temperatura e durata delle pause.

Per riassumere più cicli comparabili, dividi il totale dei kWh restituiti per il totale dei kWh assorbiti. Conserva anche il risultato di ogni ciclo. Se le prove divergono, il dato che serve per decidere è quanto varia il rendimento nelle condizioni in cui userai davvero la batteria.

**Fonti**

- [PNNL e Sandia — protocollo per misurare le prestazioni degli accumuli, sezione 5.2.2](https://sandia.gov/ess-ssl/publications/SAND2016-3078R.pdf#page=31)
- [National Laboratory of the Rockies — prove di rendimento e perdite in attesa per accumuli di rete](https://research-hub.nlr.gov/en/publications/performance-and-health-test-procedure-for-grid-energy-storage-sys-4/)
`,
  },
  {
    id: "batteria-rete-emissioni-rendimento",
    title: "Quando una batteria di rete riduce le emissioni",
    date: "2026-12-07",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "🔋",
    excerpt: "Calcola quando una batteria riduce le emissioni della rete, tenendo conto delle perdite del ciclo e dei fattori marginali nelle ore di carica e scarica.",
    tags: ["Energia", "Batterie", "Emissioni", "Rete elettrica"],
    content: `
Una batteria di rete può ridurre le emissioni se l’elettricità con cui si carica è abbastanza pulita da compensare le perdite del ciclo. Per fornire 10 kWh alla sera, una batteria con rendimento dell’80% deve assorbirne 12,5 in precedenza. Se la ricarica aggiunge più emissioni di quante ne evita la scarica, il ciclo aumenta le emissioni anche se sposta il consumo fuori dalle ore di punta.

Qui considero una batteria che si carica dalla rete per fornire energia allo stesso carico più tardi. Il confronto riguarda le emissioni operative del sistema elettrico per un singolo ciclo. Per capire come si attribuiscono emissioni a un consumo, puoi partire dalla guida all’[intensità carbonica dell’elettricità per kWh](/blog/elettricita-intensita-carbonica). Per stimare l’effetto di una decisione sulla rete serve invece capire quale produzione cambia quando la batteria si carica e si scarica.

## Confronta la stessa energia utile

Supponi che un laboratorio abbia bisogno di 10 kWh fra le 19 e le 21. Può prelevarli direttamente dalla rete oppure usare una batteria caricata a mezzogiorno. Assumi rendimento di andata e ritorno dell’80%, misurato come energia erogata divisa per quella assorbita sullo stesso confine elettrico. La batteria parte e finisce il confronto allo stesso stato di carica. I valori che seguono sono ipotetici.

Ipotizza che a mezzogiorno il prelievo aggiuntivo faccia aumentare le emissioni di 240 g CO₂e per kWh e che la scarica serale eviti 350 g CO₂e per kWh. Sono fattori marginali, cioè descrivono la risposta stimata del sistema a una piccola variazione della domanda. Con questi dati il confronto si fa così.

1. Senza batteria, il laboratorio preleva 10 kWh la sera. Le emissioni aggiuntive sono 10 × 350 = 3.500 g CO₂e.
2. Con la batteria, la rete fornisce 10 ÷ 0,80 = 12,5 kWh a mezzogiorno. Le emissioni aggiuntive sono 12,5 × 240 = 3.000 g CO₂e.
3. Il ciclo risparmia quindi **0,5 kg CO₂e** rispetto al prelievo diretto, a parità di energia fornita al laboratorio.

## Trova la soglia prima di programmare la ricarica

Con lo stesso rendimento e lo stesso fattore serale, il pareggio arriva quando il fattore di ricarica vale 0,80 × 350, cioè **280 g CO₂e/kWh**. Sotto quella soglia il ciclo riduce le emissioni operative. Se a mezzogiorno il fattore sale a 300, le emissioni di ricarica diventano 3,75 kg e il ciclo aggiunge **0,25 kg CO₂e**, pur caricando in un’ora con un fattore inferiore a quello serale.

Il risultato può cambiare anche dal lato della scarica. Se i 10 kWh possono essere consumati direttamente in un’altra fascia senza usare la batteria, valuta anche quello scenario. La [guida alla flessibilità della domanda elettrica](/blog/rete-elettrica-flessibilita-domanda) mostra come verificare quando spostare un carico senza perdere il servizio richiesto. Evitare il passaggio attraverso la batteria elimina le perdite di quell’operazione, se il carico può davvero cambiare orario.

## Ripeti la verifica con letture e fattori orari

Crea una riga per intervallo con data, ora, kWh assorbiti per caricare, kWh erogati e fattori marginali della stessa zona e dello stesso intervallo. Moltiplica i kWh assorbiti per il fattore di aumento delle emissioni e i kWh erogati per il fattore delle emissioni evitate, poi sottrai il secondo totale dal primo. Se i fattori sono in grammi, dividi per 1.000 per esprimere il risultato in chilogrammi. Verifica che il ciclo parta e finisca con la stessa carica: altrimenti una parte dell’energia può provenire da fuori del periodo analizzato.

Se hai soltanto fattori medi orari, puoi stimare le emissioni attribuite ai consumi in quelle ore. Per dichiarare un risparmio di sistema serve una stima della produzione che cambia nelle due fasce, come in un modello di dispacciamento. Quando il risultato con fattori marginali è vicino al pareggio, rifai il calcolo con un rendimento più basso e con fattori meno favorevoli. Se il segno cambia, hai individuato le condizioni da verificare prima di attribuire un beneficio al ciclo.

**Fonti**

- [U.S. Energy Information Administration — rendimento di andata e ritorno dei sistemi di accumulo](https://www.eia.gov/todayinenergy/detail.php?id=46756)
- [U.S. Environmental Protection Agency — domande e risposte su AVERT, accumulo e variazioni marginali](https://www.epa.gov/avert/avert-questions-and-answers)
`,
  },
  {
    id: "orbita-nrho-capstone-comunicazioni-lunari",
    title: "Orbita NRHO di CAPSTONE e comunicazioni al polo sud lunare",
    date: "2026-12-04",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🛰️",
    excerpt: "Perché CAPSTONE ha testato una NRHO e come distanza, orizzonte e margine radio determinano le finestre di comunicazione al polo sud lunare.",
    tags: ["CAPSTONE", "Artemis", "Orbite lunari", "Comunicazioni"],
    content: `
CAPSTONE ha provato un’orbita lunare molto allungata, la **NRHO** (*Near-Rectilinear Halo Orbit*). La geometria scelta favorisce la visibilità della Terra e permette di osservare la regione del polo sud lunare per lunghi tratti. Per comunicare con un rover, però, bisogna controllare anche la distanza dal sito e l’orizzonte locale. Una radio può avere il satellite in vista mentre riceve un segnale troppo debole per scaricare le immagini.

CAPSTONE è stato il primo veicolo a operare in una NRHO cislunare. Ha caratterizzato l’orbita e sperimentato tecniche di navigazione e comunicazione per future missioni lunari, riducendo alcune incertezze per Artemis. Il test di volo ha riguardato un piccolo satellite. La disponibilità di un collegamento per uno specifico sito di superficie è un problema da calcolare a parte.

## Che cosa cambia lungo la traiettoria

In una traiettoria NRHO di riferimento pubblicata dalla NASA, il veicolo passa a circa **1.500 km** dalla superficie nel tratto più vicino e arriva a poco più di **70.000 km** nel più lontano. La forma può ricordare un’ellisse molto schiacciata. Nel modello, però, la traiettoria dipende dalla gravità della Terra e della Luna ed è associata alla regione di L2 del sistema Terra–Luna. È un L2 diverso da quello di Webb, come spiego nell’articolo sui [punti di Lagrange e l’orbita di Webb](/blog/punti-lagrange-equilibrio-instabile).

Nella configurazione meridionale studiata per l’esplorazione lunare, il passaggio più vicino avviene dal lato del polo nord e il tratto lontano si estende verso sud. Il veicolo passa una parte consistente del giro nella regione lontana. Per un apparato al polo sud questa geometria può favorire finestre lunghe, anche quando il satellite è molto più lontano rispetto a un passaggio in orbita bassa.

## Quanta potenza arriva al ricevitore?

Prendi un collegamento radio ipotetico in spazio libero. Confronta due distanze effettive **fra le antenne**, 1.500 e 70.000 km. Uso i due valori per rappresentare l’escursione di scala. Le quote della traiettoria NASA sono distanze dalla superficie e, per un rover reale, la distanza fra antenne va calcolata dalle posizioni di entrambi nella stessa istantanea.

Mantieni uguali frequenza, potenza trasmessa e guadagni delle antenne nelle direzioni reciproche. Poi dividi 70.000 per 1.500. Il percorso più lungo è circa **46,7 volte** quello breve. In spazio libero la potenza ricevuta varia con l’inverso del quadrato della distanza. Il rapporto vale quindi circa **2.180 a 1** a favore del collegamento corto, oppure **33,4 dB** di perdita aggiuntiva sul percorso lungo.

Se nel caso vicino hai 40 dB di margine rispetto alla soglia del ricevitore, a parità di tutto il resto te ne restano circa 6,6 nel caso lontano. Se parti con 25 dB, scendi a circa −8,4 dB e il collegamento scende sotto la soglia adottata. Entrambi sono risultati dell’esempio. Per sapere che cosa accadrebbe in missione servono anche dati su antenne, puntamento, rumore, modalità radio e velocità richiesta.

## Una prova prima di fissare la finestra di trasmissione

Parti dalla posizione dell’antenna alla superficie e da una serie temporale delle posizioni del satellite. A ogni istante ricava distanza, azimut ed elevazione. Confronta l’elevazione con l’orizzonte del sito in quella direzione. Se una cresta arriva a 8° e il satellite appare a 5° nello stesso azimut, il collegamento diretto è occultato. Con la stessa cresta, un passaggio a 12° supera il primo controllo. A quel punto calcola il margine radio alla distanza effettiva.

Ripeti il confronto per un giro completo e annota l’intervallo più lungo in cui il satellite è visibile **e** il margine soddisfa il requisito. Un passo temporale più fine attorno ai cambi di stato aiuta a stimare quando comincia e finisce la finestra utile. Se la finestra utile è troppo breve per inviare le immagini, confronta due modalità radio. Una velocità inferiore può estendere la finestra se il ricevitore richiede meno segnale, ma ogni immagine occupa più tempo. Calcola quanti dati riesci a trasferire in ciascun caso. È questa durata utile, insieme alla quantità trasmissibile, che serve per programmare il lavoro di superficie.

**Fonti**

- [NASA — missione CAPSTONE](https://www.nasa.gov/mission/capstone/)
- [NASA — traiettoria NRHO di riferimento](https://fireballs.ndc.nasa.gov/mem_library/nrho.html)
- [NASA Technical Reports Server — geometria della NRHO meridionale](https://ntrs.nasa.gov/citations/20200002475)
- [ITU-R P.525-5 — attenuazione in spazio libero](https://www.itu.int/rec/R-REC-P.525-5-202411-I/en)
`,
  },
  {
    id: "rails-stimulus-outlet-controller",
    title: "Stimulus Outlet in Rails per collegare due controller",
    date: "2026-12-02",
    firstPublishedAt: "2026-12-03",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Collega una toolbar Stimulus alla sua lista di ordini. Seleziona le righe abilitate e verifica cosa succede quando la lista è vuota, assente o sostituita.",
    tags: ["Rails", "Stimulus", "Hotwire", "JavaScript"],
    content: `
Usa uno **Stimulus outlet** quando un controller deve chiamare un metodo di un altro controller e sai quale istanza deve ricevere il comando. Per esempio, una toolbar può selezionare tutti gli ordini in una lista che Rails rende in un’altra parte della pagina. La toolbar decide quando eseguire il comando. La lista decide quali checkbox può modificare.

Un target, invece, identifica un elemento nel perimetro del proprio controller. Nell’esempio il target è la singola checkbox, mentre l’outlet è l’istanza del controller che gestisce la lista. Se ti serve prima un esempio di collegamento tra pulsante, action e target, parti dal [tutorial su controller, target e action di Stimulus in Rails](/blog/rails-stimulus-js-leggero).

## Collega la toolbar alla lista degli ordini da evadere

Nell’esempio ci sono tre ordini da evadere. Il 101 è già selezionato, il 102 è selezionabile e il 103 è disabilitato. C’è anche una seconda lista, con l’ordine 201. In una vista Rails con Stimulus già configurato, inserisci questo markup. La toolbar e le liste sono elementi fratelli.

~~~html
<div data-controller="bulk-toolbar"
     data-bulk-toolbar-order-list-outlet="#pending-orders">
  <button type="button" data-action="click->bulk-toolbar#selectAll">
    Seleziona ordini da evadere
  </button>
  <p role="status" data-bulk-toolbar-target="status"></p>
</div>

<fieldset id="pending-orders" data-controller="order-list">
  <legend>Da evadere</legend>
  <label><input type="checkbox" data-order-list-target="order" checked> 101</label>
  <label><input type="checkbox" data-order-list-target="order"> 102</label>
  <label><input type="checkbox" data-order-list-target="order" disabled> 103</label>
</fieldset>

<fieldset id="archived-orders" data-controller="order-list">
  <legend>Archiviati</legend>
  <label><input type="checkbox" data-order-list-target="order"> 201</label>
</fieldset>
~~~

Salva i due controller in \`app/javascript/controllers\`. Stimulus legge \`data-bulk-toolbar-order-list-outlet\` come un selettore CSS. Il selettore individua \`#pending-orders\`, che deve dichiarare \`data-controller="order-list"\`. Anche la lista degli archiviati usa quel controller, ma il suo ID la lascia fuori dal collegamento.

~~~javascript
// order_list_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["order"]

  selectAll() {
    const selectable = this.orderTargets.filter(
      (checkbox) => !checkbox.matches(":disabled")
    )
    selectable.forEach((checkbox) => {
      checkbox.checked = true
    })
    return selectable.length
  }
}
~~~

~~~javascript
// bulk_toolbar_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static outlets = ["order-list"]
  static targets = ["status"]

  selectAll() {
    if (!this.hasOrderListOutlet) {
      this.statusTarget.textContent = "Lista non disponibile."
      return
    }

    const count = this.orderListOutlet.selectAll()
    this.statusTarget.textContent = \`\${count} ordini selezionabili spuntati.\`
  }
}
~~~

Al clic, il 101 resta spuntato e il 102 si spunta. Il 103 e il 201 rimangono invariati. Il messaggio mostra **2**, il numero di ordini selezionabili che ora risultano spuntati. Include il 101, già spuntato prima del clic. Un secondo clic deve produrre lo stesso risultato. L’esempio modifica le checkbox nel browser. Inviare o salvare la selezione richiederebbe un passaggio esplicito dell’applicazione.

## Verifica cosa succede quando la lista scompare

Dopo aver provato il caso normale, rimuovi il fieldset \`#pending-orders\` dal pannello Elementi degli strumenti di sviluppo. Poi premi di nuovo il pulsante. Devi leggere «Lista non disponibile» senza errori in console. Il 201 deve restare deselezionato. Il controllo \`hasOrderListOutlet\` evita di accedere alla proprietà singolare quando manca l’istanza richiesta.

Ora reinserisci lo stesso markup della lista, con lo stesso ID e con le selezioni iniziali. Attendi che compaia nel DOM e riprova il pulsante. Il 102 deve spuntarsi di nuovo. La toolbar legge l’outlet quando serve, quindi può operare sulla lista appena collegata. Questa prova è utile se una risposta Turbo sostituisce quel blocco durante l’uso della pagina. Se mantieni un riferimento al vecchio controller in una variabile, potresti continuare a operare sui nodi rimossi.

Prova anche una lista presente ma vuota. Lascia il fieldset e il suo controller, poi rimuovi le tre checkbox. Il messaggio atteso è **0**. Il collegamento funziona, semplicemente la lista non contiene righe selezionabili. Se ogni elenco può comparire più volte nella stessa pagina, genera un ID univoco per ciascuna coppia di toolbar e lista e ripeti il test con due istanze.

## Tieni il metodo della lista piccolo

Fai chiamare alla toolbar un metodo come \`selectAll()\`. Così puoi cambiare il markup delle righe, o aggiungere una regola per escluderle, intervenendo nel controller che le gestisce. Assegnare \`checked\` via JavaScript non invia automaticamente un evento \`change\`. Se la pagina dipende da quell’evento per aggiornare altri dati, definisci e verifica anche quell’aggiornamento. Per chiudere la prova, usa tre casi ripetibili: una lista con righe miste, una lista vuota e una lista assente. I risultati attesi sono **2, 0 e «Lista non disponibile»**.

**Fonti**

- [Stimulus — riferimento agli outlet](https://stimulus.hotwired.dev/reference/outlets)
- [Stimulus — riferimento ai target](https://stimulus.hotwired.dev/reference/targets)
- [HTML Living Standard — comportamento delle checkbox](https://html.spec.whatwg.org/multipage/input.html#checkbox-state-(type=checkbox))
`,
  },
  {
    id: "rhuna-studio-case-study",
    title: "RHUNA STUDIO: automazione editoriale Instagram con AI e serverless",
    seoTitle: "RHUNA STUDIO: automazione Instagram con AI e serverless",
    seoDescription: "Case study di RHUNA STUDIO: workflow editoriale con ChatGPT, Supabase, Vercel Cron e Meta Graph API, senza nuove API AI a pagamento.",
    date: "2026-11-30",
    updatedAt: "2026-12-15",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "💻",
    excerpt: "Un caso studio full-stack: fotografie private, AI review strutturata, approvazione umana e pubblicazione Instagram tramite una coda serverless.",
    tags: ["Case Study", "JavaScript", "Supabase", "Serverless", "AI", "Instagram"],
    coverImage: "/projects/rhuna-studio-dashboard.webp",
    content: `
RHUNA STUDIO nasce da un'esigenza concreta: documentare la crescita, l'educazione e le attività all'aperto di Rhuna, la mia femmina di Pastore Belga Malinois, senza trasformare la gestione del profilo Instagram in un secondo lavoro. Volevo organizzare le fotografie, preparare i testi e programmare le pubblicazioni in un unico ambiente, mantenendo la decisione finale su ogni contenuto.

Il risultato è una piattaforma privata full-stack sviluppata con JavaScript, Node.js, Supabase e Vercel, integrata con ChatGPT e Meta Graph API. La prima pubblicazione sul profilo è stata confermata il 30 novembre 2026.

![Piano editoriale di Rhuna Studio con calendario settimanale e pubblicazioni di esempio](/projects/rhuna-studio-dashboard.webp)


## Prova la demo e consulta il codice

La demo pubblica riproduce l’archivio, l’editor, il calendario, il planner, le valutazioni e le statistiche con un backend Node.js su Vercel. Non usa le credenziali dell’app originale, non chiama Meta, Supabase o OpenAI e non pubblica contenuti reali. Lo stato è temporaneo nel browser e viene ripristinato al ricaricamento. Il repository pubblico contiene il codice della demo, non quello dell’ambiente privato.

**[Prova la demo live](https://rhuna-studio-demo.vercel.app/) · [Codice sorgente su GitHub](https://github.com/AlessandroGuelpa/rhuna-studio-demo)**

## Obiettivi e vincoli

Il progetto doveva essere utilizzabile sia da smartphone sia da desktop, gestire le fotografie senza renderle pubbliche prima dell'approvazione e ridurre i passaggi tra strumenti diversi. Un altro vincolo era evitare nuovi abbonamenti o chiamate a pagamento a un'API di intelligenza artificiale.

Ho quindi separato il lavoro editoriale, che richiede giudizio umano, dalle operazioni ripetitive che possono essere affidate al software. La valutazione AI è una proposta, non un'autorizzazione alla pubblicazione.

## Architettura full-stack

Il frontend è realizzato in HTML, CSS e JavaScript senza framework. Le funzioni serverless Node.js su Vercel gestiscono le richieste, l'autenticazione e le operazioni sulle piattaforme esterne. Supabase fornisce PostgreSQL per i metadati editoriali e uno storage privato per i media.

| Componente | Responsabilità |
| --- | --- |
| JavaScript e Node.js | Interfaccia e logica applicativa |
| PostgreSQL e Supabase | Metadati, stati e archivio multimediale |
| ChatGPT | Valutazione delle immagini e proposte editoriali |
| Vercel Cron | Avvio della pubblicazione programmata |
| Meta Graph API | Pubblicazione su Instagram e statistiche disponibili |

L'upload avviene soltanto dopo la selezione esplicita dei file. Per i DNG compatibili, il browser estrae e converte l'anteprima incorporata in JPEG; non è uno sviluppo RAW completo. Le immagini vengono conservate nello storage privato e consultate tramite URL temporanei.

## Integrare l'AI senza un'API a consumo

Il gestionale genera una tavola numerata con un massimo di cinque fotografie e un prompt contenente gli identificativi e le revisioni dei media. Il passaggio a ChatGPT avviene manualmente, utilizzando l'abbonamento già disponibile.

L'output richiesto è un JSON strutturato con punteggio da 0 a 100, motivazione, format editoriale, caption, hook e hashtag. L'importazione verifica che la valutazione corrisponda al contenuto e alla sua revisione. Il risultato rimane una proposta modificabile.

Questo approccio evita una nuova dipendenza da un servizio AI a consumo, al prezzo di un passaggio manuale. Non è un sistema di generazione e pubblicazione autonoma.

## Una coda interna, non la programmazione nativa di Instagram

Il workflow distingue la bozza, l'approvazione e l'autorizzazione alla pubblicazione. Il calendario conserva la data e la coda interna stabilisce quali contenuti possono essere inviati a Meta. Il post non compare nella sezione dei programmati nativi di Instagram: al momento dell'esecuzione, lo scheduler crea il container multimediale e richiede la pubblicazione tramite Graph API.

L'orario configurato è indicativamente le 16:30 italiane, con due esecuzioni stagionali UTC per gestire l'ora legale. Il piano gratuito di Vercel non garantisce il minuto esatto.

## Concorrenza, sicurezza e gestione degli errori

Il contenuto programmato è associato a una revisione approvata. Se la revisione cambia o una pubblicazione è già in corso, l'operazione non deve sovrascrivere uno stato più recente. L'aggiornamento della programmazione utilizza una scrittura condizionata alla versione corrente e un vincolo di unicità per lo slot. È lo stesso tipo di problema affrontato nell'approfondimento sulle [scritture concorrenti di inventario](/blog/shopify-inventario-scritture-concorrenti).

Prima della pubblicazione viene verificata l'identità dell'account di destinazione. Le credenziali rimangono lato server; l'accesso al gestionale usa una sessione firmata con cookie HttpOnly, Secure e SameSite.

Un errore dopo una chiamata esterna non dimostra che l'operazione sia fallita: Meta potrebbe aver ricevuto la richiesta senza restituire la risposta attesa. Per questo gli esiti incerti richiedono verifica manuale, invece di un nuovo tentativo automatico che potrebbe duplicare il post. Il tema è approfondito nell'articolo su [retry, backoff e jitter](/blog/retry-backoff-jitter-integrazioni).

## Risultati e limiti del primo collaudo

La versione 0.9 è stata distribuita in produzione e il primo post Instagram è stato confermato il 30 novembre 2026. L'archivio, il calendario e la pipeline di approvazione sono implementati; la pubblicazione osservata conferma l'esito finale, ma non certifica ancora l'affidabilità dello scheduler nel tempo. I log disponibili non permettono di ricostruire integralmente quella prima esecuzione.

Per l'MVP sono stati utilizzati i piani gratuiti dell'infrastruttura e un abbonamento ChatGPT già esistente, senza chiamate API AI a pagamento. Il costo incrementale previsto è quindi pari a zero entro le quote dei servizi; non comprende il tempo di sviluppo né l'abbonamento esistente.

I prossimi passi sono il registro persistente delle esecuzioni, la riconciliazione degli esiti incerti, la gestione controllata dei tentativi di recupero e la misurazione del tempo realmente risparmiato.

RHUNA STUDIO rimane un progetto privato. Questo caso studio documenta le scelte tecniche e i compromessi, senza esporre credenziali, sorgente dell’ambiente privato o fotografie riservate. Torna alla [scheda progetto](/project#rhuna-studio) per consultare lo stack e gli altri lavori del portfolio.
`,
  },
  {
    id: "circuito-rc-costante-tempo-condensatore",
    title: "Circuito RC: come calcolare il tempo di carica di un condensatore",
    date: "2026-11-30",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "⚡",
    excerpt: "Calcola la costante di tempo di un circuito RC, trova quando il condensatore supera 4 V e verifica come cambia la carica quando colleghi uno strumento.",
    tags: ["Elettrotecnica", "Circuiti RC", "Condensatori", "Misure elettriche"],
    content: `
In un circuito RC, la costante di tempo τ = R × C indica quanto velocemente cambia la tensione ai capi del condensatore. Dopo una costante di tempo, la tensione ha percorso circa il 63,2% della distanza tra il valore iniziale e quello finale. Se vuoi sapere quando il circuito supera una soglia precisa, ti servono anche quei due valori.

## Caricare un condensatore da 100 µF con 5 V

Immagina un interruttore che applichi di colpo 5 V a una resistenza da 10 kΩ, collegata a un condensatore da 100 µF. L’altra armatura del condensatore è a massa e la tensione iniziale è zero. Misuriamo la tensione sul nodo tra resistenza e condensatore. Nel modello ideale il generatore mantiene 5 V, il condensatore non disperde carica e lo strumento ha un’impedenza abbastanza alta da poterla trascurare.

All’inizio tutti i 5 V cadono sulla resistenza. La corrente di carica è quindi 5 V diviso 10 kΩ, cioè 0,5 mA. Mentre la tensione sul condensatore sale, resta sempre meno tensione ai capi della resistenza. La corrente cala e il condensatore si carica più lentamente. Questo spiega la forma della curva.

Converti 10 kΩ in 10.000 Ω e 100 µF in 0,0001 F. Il prodotto fa **1 secondo**. Per calcolare la tensione in un istante qualsiasi, moltiplica il valore finale per la frazione di carica raggiunta. Con il condensatore inizialmente scarico, la formula è:

$$
V_C(t) = 5\\,(1 - e^{-t/\\tau})
$$

| Tempo dall’accensione | Tensione sul condensatore |
| --- | ---: |
| 0,5 s | 1,97 V |
| 1 s | 3,16 V |
| 2 s | 4,32 V |
| 5 s | 4,97 V |

Se un ingresso ideale scatta a 4 V, ti interessa l’80% del valore finale. Risolvendo l’equazione si ottiene t = −τ × ln(0,2), cioè **circa 1,61 s**. Il tempo di attesa dipende dalla soglia scelta.

## Quando lo strumento cambia la curva

Supponi di collegare al nodo uno strumento con resistenza d’ingresso di soli 10 kΩ e di poter trascurare la sua capacità d’ingresso. Quella resistenza si trova in parallelo al condensatore. Quando il transitorio è finito, il condensatore ideale non conduce corrente continua e le due resistenze uguali formano un partitore. Il valore finale diventa **2,5 V**. La soglia di 4 V è quindi irraggiungibile.

Anche la costante di tempo cambia. Per calcolare la resistenza vista dal condensatore nel modello, sostituisci il generatore ideale di tensione con un cortocircuito. Dal nodo verso massa appaiono due resistenze da 10 kΩ in parallelo, che equivalgono a 5 kΩ. Moltiplicando per 100 µF ottieni **0,5 s**. Dopo mezzo secondo il nodo arriva a circa 1,58 V, il 63,2% di 2,5 V. La curva si assesta prima, ma a una tensione più bassa.

## Verifica la stima in due passaggi

In un simulatore, imposta un gradino da 0 a 5 V con il condensatore inizialmente scarico e registra la tensione al nodo per almeno cinque secondi. Fai due prove, prima con il solo condensatore sul nodo e poi con 10 kΩ in parallelo. Usa un passo di simulazione massimo di 10 ms e confronta sia il valore a fine prova sia il tempo in cui la curva supera il 63,2% del valore finale previsto. Dovresti trovare circa 1 s nella prima prova e 0,5 s nella seconda.

Su un circuito reale annota anche la tolleranza dei componenti e l’impedenza dello strumento. Come nell’[analisi dell’incertezza di misura](/blog/misure-incertezza-cifre-decimali), quelle condizioni aiutano a spiegare quanto puoi fidarti dei decimali. Se il tempo misurato diverge dal previsto, controlla prima la tensione a regime. Una differenza lì può segnalare un carico che il calcolo iniziale aveva trascurato.

**Fonti**

- [OpenStax, Rice University — carica del condensatore e costante di tempo nei circuiti RC](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits)
- [Tektronix — come la sonda dell’oscilloscopio modifica la misura](https://www.tek.com/en/documents/application-note/how-oscilloscope-probes-affect-your-measurement)
`,
  },
  {
    id: "rails-stimulus-buone-pratiche",
    title: "Buone pratiche Stimulus in Rails per timer, eventi e Turbo",
    date: "2026-11-25",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Scopri perché un timer continua dopo una visita Turbo. Gestisci connect e disconnect, scegli dove ascoltare Escape e verifica la pulizia in console.",
    tags: ["Rails", "Stimulus", "Hotwire", "JavaScript"],
    content: `
Un orologio nella testata sembra funzionare anche quando perde risorse. Dopo una visita Turbo la nuova testata mostra l’ora corretta, mentre il timer precedente continua ad aggiornare un elemento che nessuno vede. Per accorgersene serve osservare il comportamento anche dopo essere usciti dalla pagina. Per il primo collegamento tra HTML e JavaScript trovi un esempio completo nel [tutorial Stimulus per Rails](/blog/rails-stimulus-js-leggero).

## Abbina ogni timer alla durata del suo elemento

Genera il controller con \`bin/rails generate stimulus clock\` in un progetto Rails già configurato con Stimulus. Inserisci \`<span data-controller="clock"></span>\` nella vista. Il primo aggiornamento deve avvenire appena compare l’elemento, anche se il prossimo intervallo scatterà solo fra un secondo.

\`\`\`javascript
// app/javascript/controllers/clock_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  connect() {
    this.render()
    this.timer = window.setInterval(() => this.render(), 1000)
  }

  disconnect() {
    window.clearInterval(this.timer)
  }

  render() {
    this.element.textContent = new Date().toLocaleTimeString()
  }
}
\`\`\`

Conserva l’identificatore del timer sull’istanza. Se due orologi convivono in pagina, ogni controller può così fermare il proprio. Una variabile condivisa a livello di modulo verrebbe sovrascritta dal secondo orologio e rimuovere il primo potrebbe fermare quello ancora visibile.

## Lascia che Stimulus gestisca gli eventi dichiarati nel markup

Per chiudere un pannello con Escape puoi aggiungere \`data-action="keydown.esc@window->panel#close"\` all’elemento del controller panel che implementa close. Stimulus gestisce l’associazione quando l’elemento entra o esce dal documento. La scelta di window è significativa. Con due pannelli aperti entrambi ricevono Escape. Se vuoi chiudere solo quello che contiene il focus, usa una action locale e prova il comportamento navigando con la tastiera.

## Riproduci il problema durante una visita Turbo

Aggiungi temporaneamente \`console.count("clock render")\` dentro render. Apri una pagina con un solo orologio, lascia passare qualche secondo e segui un link Turbo verso una vista senza orologi. Il conteggio deve fermarsi. Torna indietro e verifica che riparta al ritmo di un aggiornamento al secondo. Ripeti con due orologi e rimuovine uno dagli strumenti di sviluppo. Quello rimasto deve continuare ad aggiornarsi.

Distingui infine due casi. Se reinserisci lo stesso nodo DOM dopo che Stimulus ha osservato la rimozione, la stessa istanza può riconnettersi. Se il server invia nuovo HTML per un [Turbo Frame](/blog/rails-hotwire-turbo), il nuovo nodo può avere lo stesso id e ricevere un’altra istanza. Conserva nelle proprietà del controller soltanto lo stato che puoi ricostruire quando appare il nuovo elemento.

## Un messaggio ricompare quando premi Indietro

Dopo aver aggiornato un indirizzo, Rails mostra una conferma. Apri un’altra pagina e premi Indietro. Se Turbo ripristina una copia della pagina precedente, puoi rivedere «Indirizzo salvato» anche se durante il ritorno non hai inviato alcun modulo. In questo caso cancellare il timer in disconnect risolve un problema diverso. Il messaggio visibile era già presente nell’HTML che Turbo ha copiato.

Per un avviso interamente temporaneo, aggiungi \`data-turbo-temporary\` al contenitore. Turbo lo rimuove prima di memorizzare la pagina. Se invece vuoi conservare il contenitore per mostrare altri messaggi, nascondi il testo al momento della copia. Il controller seguente ascolta turbo:before-cache sul documento, dove il suo elemento può ricevere la notifica prima che la pagina venga salvata.

\`\`\`html
<div data-controller="notice"
     data-action="turbo:before-cache@document->notice#dismiss">
  <p data-notice-target="message">Indirizzo salvato</p>
</div>
\`\`\`

\`\`\`javascript
// app/javascript/controllers/notice_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["message"]

  dismiss() {
    this.messageTarget.hidden = true
  }
}
\`\`\`

Per verificare il risultato, segui un link interno e torna con il pulsante Indietro del browser. Una ricarica completa farebbe una nuova richiesta e proverebbe un percorso diverso. Controlla che il testo iniziale sia visibile dopo il salvataggio, che scompaia al ritorno e che una nuova modifica dell’indirizzo possa ancora produrre un nuovo messaggio.

## Diagnostica un clic che esegue due volte lo stesso metodo

Apri la console e metti un contatore all’inizio del metodo invocato dal pulsante. Se il primo clic vale già due chiamate subito dopo una ricarica completa, ispeziona il pulsante e i suoi antenati. Lo stesso evento può risalire nel DOM e incontrare due action. Controlla anche se connect registra manualmente un listener per un clic che il markup collega già allo stesso metodo.

Se invece il contatore cresce di uno al primo ingresso, di due al secondo e di tre al terzo, ispeziona i listener aggiunti a window o document. Una funzione creata con bind a ogni chiamata è un oggetto nuovo. Passare una seconda chiamata a bind durante la rimozione lascia installato il primo callback. Quando devi registrare un listener manualmente, crea il callback una volta in initialize, aggiungilo in connect e passa lo stesso riferimento a removeEventListener in disconnect. Ripeti tre visite partendo da una ricarica pulita. A ogni clic il contatore deve avanzare di una sola unità.

## Scegli dove conservare lo stato

Per un filtro di catalogo chiediti quale URL dovrebbe poter condividere il cliente. Se riaprendo il link deve ritrovare la taglia selezionata, salva la taglia nei parametri della richiesta e lascia che Rails ricostruisca il filtro. Se serve soltanto ricordare quale pulsante ha aperto un menu per restituirgli il focus, basta una proprietà dell’istanza finché il componente è montato. Questa scelta rende esplicito che cosa aspettarsi quando una navigazione ricrea il controller.

## Fonti

- [Stimulus — lifecycle callbacks](https://stimulus.hotwired.dev/reference/lifecycle-callbacks)
- [Stimulus — actions](https://stimulus.hotwired.dev/reference/actions)
- [Turbo Handbook — Building Your Turbo Application](https://turbo.hotwired.dev/handbook/building)
`,
  },
  {
    id: "luna-distanza-laser-retroriflettori",
    title: "Come si misura la distanza della Luna con un laser",
    date: "2026-11-25",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🌕",
    excerpt: "Un impulso laser, pochi fotoni di ritorno e un cronometro calibrato. Come si ricava la distanza della Luna e quanto incide un nanosecondo di errore.",
    tags: ["Luna", "Telemetria laser", "Retroriflettori", "Apollo", "CLPS"],
    content: `
Un osservatorio invia un impulso laser verso la Luna. Dopo circa due secondi e mezzo, il telescopio può raccogliere appena qualche fotone di ritorno. Cronometrando il viaggio, gli astronomi ricavano una distanza. Il risultato dipende da due cose molto concrete: riconoscere il segnale nel rumore e sapere quanto ritardo introduce lo strumento.

## Che cosa rimanda la luce verso Terra

Le missioni Apollo 11, 14 e 15 hanno lasciato sulla Luna gruppi di retroriflettori. Ognuno usa tre superfici perpendicolari, come l’angolo interno di una scatola. Entro il suo campo di accettazione, il raggio emerge nella direzione da cui è arrivato anche se colpisce il dispositivo un po’ di sbieco. Un normale specchio piano richiederebbe un allineamento molto più preciso. Il retroriflettore è passivo e può essere osservato anche quando il resto dell’equipaggiamento è spento.

Il [tempo di propagazione nelle comunicazioni tra Terra e Luna](/blog/luna-latenza-comunicazioni) si calcola conoscendo la distanza. Nel *lunar laser ranging* il ragionamento procede al contrario. L’osservatorio misura il tempo e lo usa per stimare la distanza fra il telescopio e il retroriflettore.

## Quanto pesa un nanosecondo

Prendiamo un esempio ipotetico: un tempo di andata e ritorno di 2,56 secondi. Usando la velocità della luce nel vuoto, circa 299.792 km/s, e supponendo che i due tratti abbiano la stessa lunghezza, la distanza su una tratta è 299.792 × 2,56 ÷ 2, cioè circa 383.734 km.

Con la stessa formula, un nanosecondo di ritardo nell’elettronica vale circa 15 centimetri di errore sulla distanza. Oltre alla calibrazione di quel ritardo, per una misura reale occorre tenere conto del passaggio della luce nell’atmosfera e del movimento della stazione e del bersaglio durante il viaggio. La geometria da ricostruire parte da una stazione precisa sulla Terra e finisce in un punto preciso sulla superficie lunare.

## Come si riconosce un ritorno così debole

L’osservatorio di Apache Point apre il rivelatore in una breve finestra attorno all’istante di arrivo previsto. Così riduce il numero di fotoni di fondo registrati. Un singolo segnale nella finestra può comunque essere rumore. Ripetendo gli impulsi, i ritorni lunari si concentrano attorno a un ritardo coerente con il modello. Il gruppo di ricerca calibra i tempi e aggrega i rilevamenti in osservazioni sintetiche chiamate *normal points*.

La tecnica continua anche oltre Apollo. Nel 2025 il lander Blue Ghost ha portato sulla Luna il retroriflettore di nuova generazione NGLR-1, nell’ambito delle consegne commerciali CLPS della NASA. Quando leggo una precisione espressa in millimetri, la prima verifica che farei è capire a quale dato si riferisce. Un tempo rilevato per un singolo fotone e un’osservazione ottenuta aggregando più ritorni, dopo la calibrazione, hanno incertezze diverse.

## Fonti

- [International Laser Ranging Service — misure laser lunari e retroriflettori](https://ilrs.cddis.eosdis.nasa.gov/science/scienceContributions/lunar.html)
- [NASA — NGLR-1 e il programma CLPS](https://www.nasa.gov/missions/artemis/nasa-anticipates-lunar-findings-from-next-generation-retroreflector/)
- [NASA Technical Reports Server — elaborazione e calibrazione dei dati di Apache Point](https://ntrs.nasa.gov/citations/20230015735)
- [UC San Diego — descrizione dello strumento e del modello di misura APOLLO](https://physics.ucsd.edu/~tmurphy/apollo/0710.0890v2.pdf)
- [NIST — valore CODATA della velocità della luce nel vuoto](https://physics.nist.gov/cuu/Constants/Value/c.html)
`,
  },
  {
    id: "react-localstorage-sincronizzare-schede",
    title: "React e localStorage: come sincronizzare due schede",
    date: "2026-11-24",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🔄",
    excerpt: "Sincronizza una preferenza fra due schede React con useSyncExternalStore. Gestisci la scrittura locale, l’evento storage e il valore iniziale durante l’idratazione.",
    tags: ["React", "localStorage", "useSyncExternalStore", "Web Storage"],
    content: `
Apri la stessa dashboard in due schede. Nella prima attivi la vista compatta, aggiorni la pagina e la scelta resta salvata. Nella seconda, già aperta, le righe mantengono la spaziatura precedente. La scrittura in localStorage ha funzionato. È la seconda interfaccia che deve rileggere il valore.

## Lo stesso dato, due notifiche

Per una preferenza condivisa fra più schede della stessa origine, puoi usare localStorage come fonte del valore. L’evento nativo \`storage\` arriva agli altri documenti che condividono l’area di archiviazione quando una modifica effettiva cambia il contenuto. La scheda che esegue la scrittura deve aggiornarsi tramite una notifica propria. Il [funzionamento di localStorage e i limiti della persistenza](/blog/javascript-localstorage-persistenza) aiutano a capire quali dati affidare a questa API.

In React, \`useSyncExternalStore\` separa la sottoscrizione dalla lettura. La prima avvisa React che potrebbe esserci una modifica. La seconda restituisce il valore attuale. Per la densità della tabella lo snapshot può essere una stringa, stabile finché la scelta resta la stessa. Se leggessi un oggetto JSON, ricrearlo a ogni chiamata produrrebbe riferimenti diversi anche a contenuto invariato. In quel caso dovresti conservare in cache lo snapshot immutabile.

## Una vista compatta in due schede

Immagina una chiave \`dashboard:density\` con due valori ammessi, \`comfortable\` e \`compact\`. La funzione di lettura restituisce \`compact\` solo se trova esattamente quel valore. Una chiave assente o un valore sconosciuto ripristinano \`comfortable\`. Entrambi i pulsanti passano per la stessa funzione di scrittura, che salva la stringa e poi emette un evento dedicato nella scheda corrente. Se il salvataggio fallisce, mostra un messaggio vicino al controllo e lascia visibile l’ultima preferenza leggibile.

Nella sottoscrizione ascolta quell’evento locale e l’evento \`storage\`. Per quest’ultimo verifica che l’area sia localStorage e che la chiave sia quella della densità oppure sia \`null\`, come accade con \`clear()\`. Anche quando ricevi un evento, leggi lo snapshot attuale. Fra la modifica che ha generato la notifica e il momento in cui la gestisci, un’altra scheda potrebbe aver già scritto un valore più recente. La funzione di sottoscrizione restituisce il cleanup di entrambi i listener.

## Tre prove prima di riusare il meccanismo

Apri due schede della stessa origine e cambia densità nella prima. Verifica che cambino entrambe, poi elimina la chiave nella seconda e controlla il ritorno al valore predefinito. Ripeti la prova cancellando l’intera area in un ambiente di test. Quest’ultimo passaggio intercetta un filtro che accetta solo il nome della chiave.

Se la dashboard genera HTML sul server, usa lo stesso snapshot iniziale sul server e durante l’idratazione, per esempio \`comfortable\`. React potrà poi leggere il valore del browser. Ricarica con \`compact\` già salvato e valuta se il cambio di spaziatura dopo l’idratazione è visibile.

Per una preferenza binaria va bene mostrare l’ultimo valore salvato. Prima di riusare lo schema per bozze o dati editabili da più schede, decidi come preservare due modifiche concorrenti allo stesso contenuto. La notifica aggiorna l’interfaccia, mentre la risoluzione dei conflitti richiede una regola propria.

**Fonti**

- [React — useSyncExternalStore](https://react.dev/reference/react/useSyncExternalStore)
- [WHATWG HTML Standard — Web storage](https://html.spec.whatwg.org/multipage/webstorage.html)
`,
  },
  {
    id: "risonanza-meccanica-rigidita-supporto",
    title: "Risonanza meccanica: quando un supporto più rigido vibra di più",
    seoTitle: "Risonanza meccanica: rigidità, frequenza propria e vibrazioni",
    date: "2026-11-20",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "⚙️",
    excerpt: "Un supporto irrigidito può avvicinarsi alla risonanza. Un modello massa-molla mostra perché a 5 Hz lo spostamento può crescere da 0,17 a 1,10 mm.",
    tags: ["Risonanza meccanica", "Vibrazioni", "Dinamica", "Smorzamento"],
    content: `
Un piccolo gruppo meccanico vibra sul proprio supporto. Aggiungi un rinforzo e, a macchina ferma, la struttura cede meno quando la spingi. Durante il funzionamento, però, in un certo intervallo di velocità il movimento aumenta. Il rinforzo ha modificato anche la frequenza propria del sistema e può averla avvicinata a una delle frequenze che lo sollecitano.

## La frequenza propria dipende da massa e rigidità

Per capire il meccanismo, immaginiamo una massa che si muove lungo una sola direzione, collegata a una base fissa attraverso una molla lineare e uno smorzatore viscoso. La molla rappresenta la rigidità equivalente del supporto. Lo smorzatore dissipa energia con una forza proporzionale alla velocità.

La frequenza propria del modello senza smorzamento è **fₙ = √(k/m) ÷ (2π)**, con massa m in kg e rigidità k in N/m. A parità di massa, una rigidità maggiore alza questa frequenza. Con smorzamento debole, una forza periodica vicina alla frequenza propria può produrre una risposta molto amplificata.

## Un rinforzo che avvicina la risonanza

Prendiamo un esempio ipotetico con massa di **10 kg**, coefficiente di smorzamento c di **8 N·s/m** e una forza sinusoidale di ampiezza **1 N a 5 Hz**. Il rinforzo porta la rigidità da 4.000 a 9.000 N/m. Manteniamo uguali massa, smorzamento e forza, così da isolare l’effetto della rigidità.

| Configurazione | Frequenza propria | Spostamento con 1 N costante | Ampiezza dello spostamento a 5 Hz |
| --- | --- | --- | --- |
| k = 4.000 N/m | 3,18 Hz | 0,25 mm | 0,17 mm |
| k = 9.000 N/m | 4,77 Hz | 0,11 mm | 1,10 mm |

Sotto la forza costante il supporto rinforzato si deforma meno. A 5 Hz, invece, l’ampiezza cresce di circa sei volte e mezzo. La frequenza propria si è spostata da 3,18 a 4,77 Hz, molto più vicina all’eccitazione. La tabella riporta ampiezze di picco dopo l’esaurimento del transitorio.

## Come verificare il calcolo e le sue ipotesi

Nel modello lineare, l’ampiezza a regime X si calcola con questa relazione, ponendo ω = 2πf.

$$
X = \\frac{F_0}{\\sqrt{(k-m\\omega^2)^2+(c\\omega)^2}}
$$

Inserendo i valori in unità SI ottieni X in metri. Lo spostamento statico della tabella è invece F₀/k. In una macchina reale un rinforzo può modificare anche massa e smorzamento, e la struttura può avere più modi di vibrare. Servono quindi misure per verificare quanto il modello descriva il movimento osservato.

Anche la forza può cambiare con la velocità. Nel caso di uno squilibrio rotante, la sua ampiezza cresce con il quadrato della velocità angolare. Per interpretare una prova in cui vari i giri occorre tenere conto anche di questo effetto.

## Confrontare le modifiche sullo stesso banco

In una prova da banco registrerei ampiezza e frequenza del movimento lungo l’intervallo operativo previsto, mantenendo posizione del sensore e condizioni di fissaggio documentate. Se acquisisci un segnale, la [scelta del campionamento e il rischio di aliasing](/blog/campionamento-aliasing-segnali) incidono sulle frequenze che riesci a riconoscere.

Ripeterei la misura dopo la modifica, cercando sia la riduzione del picco precedente sia l’eventuale comparsa di altri picchi. Le vibrazioni possono inoltre produrre [sollecitazioni cicliche rilevanti per la fatica dei metalli](/blog/fatica-metalli-carichi-ciclici).

Prima della prova fisserei il limite di spostamento accettabile e i punti da misurare. Il confronto finale deve coprire anche avviamento e arresto, se attraversano frequenze critiche, oltre alla velocità di lavoro abituale.

**Fonti**

- [University of Alberta — sistema massa-molla e frequenza propria](https://engcourses-uofa.ca/books/vibrations-and-sound/forced-vibrations-of-undamped-single-degree-of-freedom-systems/9155-2/)
- [University of Alberta — risposta armonica smorzata e squilibrio rotante](https://engcourses-uofa.ca/books/vibrations-and-sound/forced-vibrations-of-damped-single-degree-of-freedom-systems/damped-spring-mass-system/)
- [MIT OpenCourseWare — isolamento delle vibrazioni e sistemi con più gradi di libertà](https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/reducing-problem-vibration-and-intro-to-multi-dof-vibration/)
`,
  },
  {
    id: "illuminazione-esterna-lumen-lux",
    title: "Illuminazione esterna: quanti lumen arrivano sul vialetto?",
    seoTitle: "Illuminazione esterna: lumen, lux e inquinamento luminoso",
    date: "2026-11-18",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "💡",
    excerpt: "Due lampade da 800 lumen possono illuminare lo stesso vialetto in modo diverso. Come confrontare i lux sul percorso e limitare la luce dispersa.",
    tags: ["Illuminazione esterna", "Inquinamento luminoso", "Biodiversità", "Efficienza energetica"],
    content: `
Vuoi vedere il gradino fra il cancello e la porta di casa. Monti un faretto più potente, ma dal cancello vedi prima la sorgente luminosa e solo dopo il bordo del gradino. Intanto si illumina anche la siepe. Prima di scegliere più lumen, vale la pena capire dove finiscono quelli che hai già.

## Lumen alla lampada, lux sul percorso

I **lumen** misurano il flusso luminoso. Se il dato è riferito all’apparecchio completo, indica quanta luce esce dall’apparecchio nel complesso. I **lux** misurano l’illuminamento su una superficie. Un lumen distribuito su un metro quadrato dà un lux. La forma del fascio, l’altezza e l’orientamento cambiano quanta luce arriva sul gradino.

Una schermatura verso l’alto e un fascio orientato sul percorso aiutano a limitare la luce che esce dalla zona utile. Conta anche dove finisce la luce dopo aver colpito il terreno. Una pavimentazione chiara può rifletterne una parte verso l’alto, quindi conviene verificare anche il livello di illuminazione, oltre alla direzione del fascio.

## Due apparecchi da 800 lumen, due risultati

Immaginiamo un tratto di vialetto da 10 m² e due apparecchi che emettono entrambi 800 lumen. Nel primo assetto, a fascio largo, supponiamo che arrivino direttamente sul vialetto 200 lumen. Nel secondo, con un fascio più mirato, ne arrivano 400.

- **Fascio largo.** 200 lm ÷ 10 m² = **20 lux medi** di illuminamento diretto.
- **Fascio mirato.** 400 lm ÷ 10 m² = **40 lux medi** di illuminamento diretto.

Sono numeri ipotetici per mostrare il calcolo. Se il secondo apparecchio può dimezzare il flusso mantenendo la stessa distribuzione, torna a 20 lux medi sul vialetto. Prima di abbassarlo, controllerei anche i punti meno illuminati. Un fascio stretto può dare una media alta pur lasciando il gradino in ombra.

## Quanto a lungo resta accesa la luce fuori dal vialetto?

Nelle Prealpi bernesi, un esperimento con lampade installate su alcuni prati ha rilevato il **62% di visite notturne ai fiori in meno** rispetto ai prati lasciati al buio. Il dato riguarda le condizioni di quello studio. Per capire perché conta ciò che succede anche ai margini di un percorso, vale la pena guardare [come gli habitat sostengono le reti di impollinatori](/blog/biodiversita-impollinatori-reti).

Un timer o un sensore può ridurre il tempo di accensione dove l’illuminazione continua non serve. Una lampada da 8 W accesa per dieci ore consuma 80 Wh. Se resta accesa per due ore complessive, ne consuma 16, senza contare l’eventuale assorbimento del controllo a lampada spenta. È un’applicazione diretta della [differenza fra potenza ed energia](/blog/kw-kwh-potenza-energia).

## Una verifica da fare dopo il tramonto

Percorri il vialetto in entrambe le direzioni. Controlla il bordo del gradino, guarda se la sorgente ti abbaglia all’ingresso e osserva quanta luce raggiunge la siepe dal lato del percorso. Se puoi intervenire sull’orientamento, prova prima a puntare il fascio verso la zona utile. Regola poi intensità e durata, e ripeti il giro. Con un sensore, verifica che la luce si accenda **prima** che tu debba affrontare il gradino e che resti accesa per il tempo necessario a raggiungere la porta.

**Fonti**

- [CIE — definizione di flusso luminoso](https://cie.co.at/eilvterm/17-21-039) e [definizione di lux](https://cie.co.at/eilvterm/17-21-085)
- [DarkSky International e Illuminating Engineering Society — principi per l’illuminazione esterna](https://darksky.org/resources/guides-and-how-tos/lighting-principles/)
- [Università di Berna — esperimento di Knop e colleghi su luce artificiale e impollinazione notturna](https://mediarelations.unibe.ch/media_releases/2017_e/media_releases_2017/light_pollution_as_a_new_threat_to_pollination/index_eng.html)
`,
  },
  {
    id: "polo-sud-lunare-ombre-energia-solare",
    title: "Polo sud lunare: come le ombre cambiano l’autonomia delle batterie",
    date: "2026-11-16",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🌗",
    excerpt: "Due siti lunari possono ricevere le stesse ore di luce e richiedere batterie diverse. Un esempio da 250 W mostra come contare ombre e ricariche.",
    tags: ["Spazio", "Luna", "Artemis", "Energia solare", "Batterie"],
    content: `
Immagina due siti al polo sud lunare che ricevono entrambi luce per l’80% del tempo. Sul primo il Sole scompare per otto ore di fila. Sul secondo le stesse otto ore sono distribuite in quattro interruzioni brevi. Per un apparato alimentato da pannelli solari, quella differenza cambia quanta energia deve avere a disposizione quando entra in ombra.

## Perché pochi metri cambiano l’illuminazione

Vicino al polo sud il Sole resta basso sull’orizzonte e il rilievo proietta ombre lunghe. Una cresta può ricevere luce per molto tempo, mentre il fondo di un cratere vicino può restare in ombra permanente. È anche una delle ragioni per cui alcuni crateri possono [conservare ghiaccio lunare](/blog/ghiaccio-lunare-risorsa-utilizzabile).

Per pianificare le operazioni di superficie nel contesto di Artemis, la NASA può simulare come cambiano luce e ombra usando la topografia misurata dall’altimetro laser LOLA del Lunar Reconnaissance Orbiter. Nei modelli NASA di alcuni siti polari, l’illuminazione viene valutata a quote diverse sopra il terreno. La posizione di un pannello è quindi descritta anche dalla sua altezza. E una struttura aggiunta sul posto può a sua volta fare ombra ai pannelli vicini.

## Stessa percentuale di luce, batterie diverse

Prendiamo due siti ipotetici osservati per 40 ore, con 32 ore illuminate ciascuno. In entrambi un apparato deve restare acceso a 250 W. Durante l’ombra assumiamo che la produzione solare scenda a zero.

- **Sito A.** Otto ore consecutive di ombra richiedono 250 W × 8 h, cioè **2 kWh** di energia erogata all’apparato.
- **Sito B.** Quattro ombre da due ore richiedono **0,5 kWh per intervallo**. Se la batteria recupera tutta quell’energia fra un’ombra e l’altra, deve coprire solo due ore alla volta.

In entrambi i casi l’apparato consuma 2 kWh durante le ore al buio. Cambia la riserva utile necessaria fra una ricarica e l’altra. La distinzione fra [potenza in kW ed energia in kWh](/blog/kw-kwh-potenza-energia) aiuta a leggere i due requisiti della batteria. Deve sostenere il carico quando manca il Sole e avere autonomia fino alla ricarica.

## Quando torna il Sole, quanto recuperi?

Supponiamo che, con i pannelli illuminati, restino 500 W per ricaricare la batteria dopo aver alimentato l’apparato. In questo esempio ideale servirebbe un’ora per recuperare 0,5 kWh. Con appena mezz’ora di luce ne rientrerebbero 0,25 kWh. Per superare due ombre da due ore separate da quella mezz’ora, servirebbero quindi 0,75 kWh disponibili all’inizio della prima ombra.

Per confrontare due posizioni partirei da una stima della produzione alla quota dei pannelli e da un profilo dei consumi. Userei un passo di calcolo abbastanza breve da distinguere le finestre di ricarica. Seguendo la carica della batteria attraverso tutti i periodi di ombra e di luce, includerei le perdite di conversione, la capacità utilizzabile al freddo e l’energia necessaria a eventuali riscaldatori. Il dato che cercherei alla fine è la carica minima raggiunta durante le operazioni previste.

**Fonti**

- [NASA — luce, ombra e ambiente del polo sud lunare](https://www.nasa.gov/reference/moonbase-environment/)
- [NASA Scientific Visualization Studio — simulazioni dell’illuminazione al polo sud](https://svs.gsfc.nasa.gov/4930/)
- [NASA Goddard — modelli topografici LOLA e illuminazione a quote diverse](https://pgda.gsfc.nasa.gov/products/78)
`,
  },
  {
    id: "react-key-liste-indice-stato",
    title: "React key nelle liste: perché l’indice sposta lo stato tra le righe",
    date: "2026-11-13",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "⚛️",
    excerpt: "Una nota finisce sulla variante sbagliata dopo un riordino. Riproduci il bug delle key basate sull’indice e verifica quando una chiave stabile conserva lo stato.",
    tags: ["React", "JavaScript", "Frontend", "State management"],
    content: `
Stai modificando le varianti di un prodotto in una lista React. Scrivi «Controllare etichetta» accanto alla variante Rossa e poi inverti l’ordine delle righe. I nomi seguono il nuovo ordine. La nota compare accanto alla variante Nera. Bastano due elementi per riprodurre il problema, anche senza richieste di rete.

## Come l’indice lega lo stato alla posizione

Se usi l’indice come \`key\`, React vede ancora la stessa sequenza di chiavi, \`0\` e \`1\`, dopo il riordino. Il componente che occupava il secondo posto rimane associato alla chiave \`1\`. Il nome cambia perché arriva dalle prop aggiornate. La nota rimane nello stato locale del componente che React ha riutilizzato. Anche inserire o cancellare una riga prima di quella modificata può produrre lo stesso effetto.

## Un esempio con due varianti

Questo esempio usa l’ID della variante come \`key\`. Ogni riga tiene la propria bozza in uno stato locale.

\`\`\`jsx
import { useState } from 'react';

const variants = [
  { id: 'v-101', name: 'Nera' },
  { id: 'v-102', name: 'Rossa' },
];

function VariantRow({ variant }) {
  const [note, setNote] = useState('');

  return (
    <li>
      <label>
        Nota per la variante {variant.name}
        <input value={note} onChange={(event) => setNote(event.target.value)} />
      </label>
    </li>
  );
}

export default function VariantNotes() {
  const [reversed, setReversed] = useState(false);
  const rows = reversed ? [...variants].reverse() : variants;

  return (
    <>
      <button type="button" onClick={() => setReversed((current) => !current)}>
        Inverti ordine
      </button>
      <ul>
        {rows.map((variant) => (
          <VariantRow key={variant.id} variant={variant} />
        ))}
      </ul>
    </>
  );
}
\`\`\`

Per riprodurre il difetto, usa \`(variant, index)\` nella \`map\` e sostituisci \`key={variant.id}\` con \`key={index}\`. Scrivi una nota per la Rossa e premi **Inverti ordine**. La nota finisce accanto alla Nera, che ora occupa la seconda posizione. Ripeti la prova con l’ID e vedrai che la nota segue la Rossa al primo posto.

## Quale ID usare per la chiave

Scegli un valore stabile e univoco fra le righe della stessa lista. Metti la chiave sul componente restituito dalla \`map\`, qui \`VariantRow\`. Se la chiave è il nome della variante, correggere un refuso può ricreare la riga e svuotare la nota. \`Math.random()\` ha un effetto simile a ogni render, perché genera nuove chiavi anche quando i dati sono identici.

Se la stessa variante può comparire due volte, per esempio in un carrello con due personalizzazioni, usa l’ID della singola riga di carrello. Se la riga nasce prima di ricevere un ID dal server, puoi assegnarle un identificatore locale al momento della creazione e mantenerlo come chiave anche dopo il salvataggio. Così la risposta del server può aggiornare i dati della riga senza azzerare un campo ancora in modifica.

## Che cosa cambia quando filtri la lista

Con una chiave stabile, la nota segue la variante finché React mantiene montata la riga. Se un filtro esclude la Rossa dal render, React smonta il componente. Quando togli il filtro, l’input riparte vuoto anche con lo stesso ID. Se devi recuperare la bozza, puoi conservarla in una mappa per ID nel componente che gestisce la lista. È un caso in cui [scegliere dove tenere lo stato in React](/blog/entanglement-quantistico-e-i-disastri-del-global-state) determina quanto a lungo resta disponibile una modifica.

In un editor che consente riordino, rimozione e filtri, scrivi due note diverse e controlla i valori degli input dopo ciascuna operazione. Se il test verifica soltanto i nomi delle varianti, può passare anche quando la nota è sulla riga sbagliata.

**Fonti**

- [Documentazione React sulle chiavi nelle liste](https://react.dev/learn/rendering-lists)
- [Documentazione React sulla conservazione e il reset dello stato](https://react.dev/learn/preserving-and-resetting-state)
`,
  },
  {
    id: "fatica-metalli-carichi-ciclici",
    title: "Perché una staffa può cedere dopo migliaia di cicli",
    date: "2026-11-11",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "🔩",
    excerpt: "La stessa staffa può affrontare 15.000 o 150.000 cicli all’anno. Come passare dal conto degli azionamenti a una prova di fatica.",
    tags: ["Fatica dei materiali", "Carichi ciclici", "Progettazione meccanica"],
    content: `
Una staffa metallica sostiene la leva di una macchina. A ogni azionamento si flette appena e torna nella posizione di partenza. Alla prima prova sembra tutto a posto. Dopo mesi di lavoro, vicino a un foro di fissaggio può comparire una cricca.

Una cricca da fatica dipende anche dalle condizioni di progetto: il calcolo delle [tolleranze e della catena dimensionale](/blog/tolleranze-catena-dimensionale) aiuta a capire perché una dimensione nominale non descrive da sola il comportamento di un componente. La [verifica dei requisiti](/blog/verifica-validazione-requisiti) chiarisce quali prove eseguire.

## Dove può partire una cricca

Si parla di **fatica** quando il danno si accumula sotto sollecitazioni ripetute. Può succedere anche se la tensione nominale resta sotto il limite di snervamento, oltre il quale il metallo comincia a deformarsi in modo permanente. La tensione nominale è calcolata senza includere i picchi locali. Al bordo di un foro o in un cambio brusco di sezione, la tensione effettiva può essere più alta.

Una cricca può partire in uno di quei punti e crescere con i cicli successivi. Quando raggiunge una dimensione critica, che dipende dal carico, dal materiale e dalla geometria, può propagarsi rapidamente fino alla rottura.

## Una staffa, due ritmi di lavoro

Immaginiamo un ciclo completo di carico e scarico per azionamento, per 250 giorni di lavoro all’anno. A 60 azionamenti al giorno la staffa affronta **15.000 cicli all’anno**. A 600 ne affronta **150.000**, a parità di carico per ciclo.

Una prova da 75.000 cicli rappresenterebbe cinque anni nel primo scenario e circa sei mesi nel secondo, assumendo che la macchina mantenga lo stesso ritmo di lavoro.

## Che cosa dice una curva S–N

Le **curve S–N** mettono in relazione l’ampiezza della tensione ciclica con il numero di cicli a rottura misurato sui provini in condizioni definite. L’ampiezza è metà della differenza fra la tensione massima e quella minima.

Un ciclo da 0 a 60 MPa e uno da 30 a 90 MPa hanno entrambi un’ampiezza di 30 MPa. Le tensioni medie sono rispettivamente 30 e 60 MPa. Per stimare la vita a fatica servono dati che tengano conto anche di quella differenza.

Conta anche come è stato realizzato il pezzo. In una serie di prove su lamiera di alluminio 2024-T3, un rapporto tecnico NASA ha documentato durate a fatica diverse per provini con fori lavorati in modi diversi.

## Come imposterei la prova

Sul banco monterei la staffa con i fissaggi previsti e riprodurrei il carico minimo e massimo per il numero di cicli richiesto. Stabilirei prima quando ispezionare il bordo dei fori e come registrare le cricche rilevabili.

Per confrontare due geometrie, per esempio due raggi di raccordo in un cambio di sezione, terrei uguali materiale, lavorazione, montaggio e ciclo di carico. A ogni ispezione annoterei il numero di cicli e il punto in cui è comparsa un’eventuale cricca.

**Fonti**

- [MIT OpenCourseWare — fatica dei materiali e curve S–N](https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/f678e01017186c53d45845ad93c07938_MIT3_11F99_fatigue.pdf)
- [NASA Engineering and Safety Center — fatica dei metalli](https://nescacademy.nasa.gov/video/eb24e80551684a74838ab675cf9fd6be1d)
- [NASA Technical Reports Server — effetto della lavorazione dei fori sulla fatica](https://ntrs.nasa.gov/citations/20040110776)
`,
  },
  {
    id: "giardini-pioggia-deflusso-tetti",
    title: "Dove va la pioggia del tetto? Un giardino può rallentarla",
    date: "2026-11-09",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "🌧️",
    excerpt: "Quindici millimetri di pioggia su un tetto da 80 metri quadrati fanno 1.200 litri. Un giardino della pioggia può trattenerne una parte e darle tempo di infiltrarsi.",
    tags: ["Acque meteoriche", "Drenaggio urbano", "Suolo"],
    content: `
Durante un acquazzone, la grondaia convoglia nel pluviale la pioggia che cade sul tetto. Se il pluviale sbocca su un cortile asfaltato, l’acqua continua a scorrere in superficie. Quando molti tetti e piazzali scaricano in fretta nella stessa rete, la portata può salire rapidamente. Un giardino della pioggia interviene lungo questo percorso.

Il giardino della pioggia interviene sul deflusso, mentre [gli alberi urbani](/blog/alberi-citta-calore-progetto) agiscono anche su ombra e microclima: combinare le due funzioni richiede valutare spazio, suolo e manutenzione. Per leggere correttamente i consumi d'acqua, serve il [contesto dell'impronta idrica](/blog/impronta-idrica-contesto).

## Un’aiuola che riceve acqua

Un giardino della pioggia è una depressione poco profonda, piantumata, verso cui si convoglia il deflusso. La conca trattiene l’acqua e le dà tempo di infiltrarsi. Quanta ne passa nel terreno dipende dalle caratteristiche del suolo e da quanto è già bagnato. Alcune soluzioni prevedono anche un drenaggio sotto lo strato filtrante.

Conta anche il percorso d’ingresso. Se la pendenza del cortile porta l’acqua verso la strada, un’aiuola a fianco può restare quasi asciutta mentre la caditoia riceve tutto.

## Gli stessi 1.200 litri, in due tempi diversi

Immaginiamo un tetto con una superficie di 80 m² vista dall’alto. Un millimetro di pioggia su un metro quadrato equivale a un litro, quindi 15 mm su quel tetto fanno 1.200 litri.

Se tutta l’acqua raggiungesse il pluviale nello stesso intervallo in cui cade, in un’ora arriverebbero in media 20 litri al minuto. In dieci minuti ne arriverebbero 120 al minuto. Il volume è identico, ma nel secondo caso l’acqua può riempire la conca molto più in fretta. Sono portate medie di un esempio semplificato. Per dimensionare l’intervento servono anche le caratteristiche della pioggia locale e la capacità di infiltrazione del terreno.

## Seguire l’acqua fino all’uscita

Partirei da una mappa del cortile. Segnerei dove scarica il pluviale, in che direzione scorre l’acqua e dove potrebbe andare quando la conca è piena. In un progetto serve un troppo pieno che convogli l’eccesso verso un recapito previsto, lontano da ingressi e fondazioni. Dopo una pioggia controllerei che l’imbocco sia libero da foglie e annoterei quanto impiega la conca a svuotarsi. Se l’acqua le passa accanto, ricontrollerei imbocco e pendenza prima di allargarla.

**Fonti**

- [USGS — deflusso superficiale e ciclo dell’acqua](https://www.usgs.gov/water-science-school/science/surface-runoff-and-water-cycle)
- [US EPA — infrastrutture verdi e giardini della pioggia](https://www.epa.gov/green-infrastructure/types-green-infrastructure)
- [US EPA — collocazione e manutenzione dei giardini della pioggia](https://www.epa.gov/system/files/documents/2022-04/green-infrastructure-toolbox_raingardens.pdf)
- [Città metropolitana di Torino e Politecnico di Torino — scheda H.02 sui giardini della pioggia](https://www.cittametropolitana.torino.it/cms/risorse/ambiente/dwd/riqualificazioni-ambientali/pdf/abaco_compensazioni_CMTO_DIST_web.pdf)
`,
  },
  {
    id: "orion-controllo-termico-radiatori-vuoto",
    title: "Orion: nel vuoto il calore non se ne va con una ventola",
    date: "2026-11-06",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🌡️",
    excerpt: "Nel vuoto manca l’aria a cui cedere calore. Il controllo termico di Orion collega apparecchiature, circuiti fluidi e radiatori: un bilancio da chiudere anche quando cambia l’esposizione al Sole.",
    tags: ["Spazio", "Artemis", "Orion", "Controllo termico"],
    content: `
Una ventola raffredda un computer facendo passare aria sui dissipatori. Portare lo stesso schema all'esterno di una navicella non funziona: nel vuoto manca l'aria che trasporta via il calore. Anche lontano dalla Terra, però, elettronica e altri sistemi continuano a produrlo.

Il calore da smaltire durante il viaggio non è lo stesso problema del picco termico al rientro: [lo scudo di Orion](/blog/orion-rientro-scudo-termico) affronta condizioni e tempi differenti. Anche [le finestre di lancio lunari](/blog/finestre-lancio-luna-orbite) impongono vincoli operativi alla missione.

Orion, la capsula del programma Artemis, permette di vedere come si affronta questo vincolo senza confondere raffreddamento interno e scambio con l'ambiente esterno.

## Dal componente al radiatore

Dentro una cabina pressurizzata l'aria può circolare. Verso il vuoto esterno, invece, il veicolo cede calore per irraggiamento: le superfici emettono energia sotto forma di radiazione elettromagnetica.

Il modulo di servizio europeo di Orion raccoglie il calore attraverso piastre di raffreddamento e scambiatori. Un fluido lo trasporta ai radiatori esterni. ESA descrive due circuiti indipendenti, entrambi in funzione, e sei pannelli radianti. Il fluido resta nei circuiti: non viene scaricato nello spazio per raffreddare la capsula.

La pompa sposta il calore fra parti del veicolo; sono i radiatori a permetterne la cessione verso l'esterno. Aumentare soltanto la circolazione non garantisce che la superficie disponibile riesca a smaltire tutto.

## Un bilancio con numeri ipotetici

Immaginiamo un apparato che produca 600 W di calore e un radiatore che, nelle condizioni considerate, ne smaltisca 450. Trascuriamo Sole e altri scambi: restano 150 W che si accumulano nel sistema.

Se quello squilibrio restasse costante per dieci minuti, l'energia accumulata sarebbe 150 × 600 = 90.000 joule, cioè 90 kJ. Per ricavarne l'aumento di temperatura servirebbero anche capacità termica e distribuzione del calore. Questi numeri illustrano un bilancio semplificato; non sono prestazioni dichiarate di Orion.

## Il controllo deve funzionare anche al freddo

Un radiatore assorbe anche energia dall'ambiente. Esposizione al Sole, orientamento e proprietà delle superfici cambiano il bilancio. Nelle condizioni opposte può servire trattenere calore o aggiungerlo: Orion usa anche isolamento multistrato e riscaldatori elettrici.

Per valutare un sistema spaziale chiederei quindi dove nasce il calore, quale percorso segue e quanto può uscire nelle condizioni peggiori. Poi ripeterei il controllo sul caso freddo. La potenza elettrica disponibile dice cosa possiamo accendere; il bilancio termico aiuta a stabilire per quanto tempo e in quali condizioni possiamo tenerlo acceso.

**Fonti**

- [ESA — controllo della temperatura del modulo di servizio europeo](https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Orion/European_Service_Module_Temperature_control)
- [NASA — modulo di servizio europeo, controllo termico](https://www.nasa.gov/reference/european-service-module/)
- [NASA — principi e tecnologie del controllo termico](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/)
`,
  },
  {
    id: "shopify-inventario-scritture-concorrenti",
    title: "Inventario Shopify–ERP: compare-and-swap e riconciliazione delle scorte",
    date: "2026-11-04",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "shopify-integrazioni",
    icon: "📦",
    excerpt: "Gestire le quantità Shopify senza sovrascrivere vendite: fonte autorevole, compare-and-swap, idempotenza e test di concorrenza.",
    tags: ["Shopify", "Inventario", "Concorrenza"],
    content: `
Un job legge 10 pezzi disponibili su Shopify. Il gestionale ha appena registrato una rettifica e vuole portare il totale a 12. Tra la lettura e la scrittura arriva però un ordine, che fa scendere la disponibilità a 9. Se il job scrive comunque 12, quella vendita sparisce dal conteggio delle disponibilità.

La scrittura assoluta delle scorte richiede di conoscere il valore effettivamente letto; il [budget della GraphQL Admin API](/blog/shopify-graphql-budget-query) va considerato quando devi recuperare e riconciliare quantità dopo un conflitto. Se un evento non viene consegnato, [webhook e job periodici](/blog/webhook-riconciliazione-sincronizzazione) coprono un problema distinto dalla concorrenza sulla singola quantità.

## Scrivere solo se il valore di partenza coincide

Nella GraphQL Admin API di Shopify 2026-10, la mutazione \`inventorySetQuantities\` imposta un valore assoluto. Con \`changeFromQuantity\` si indica anche il valore atteso per lo stesso articolo, nella stessa sede e per lo stesso stato di inventario.

Nell'esempio ipotetico il job chiede di impostare la disponibilità a 12 a condizione che sia ancora 10. Shopify trova 9 e restituisce \`CHANGE_FROM_QUANTITY_STALE\`. Il confronto avviene al momento della scrittura. Una lettura separata, anche fatta subito prima, lascerebbe comunque un intervallo in cui può entrare un ordine.

## Gestire il conflitto senza cancellare la vendita

Al rifiuto rileggerei lo stato e cercherei di capire se l'ordine è già stato recepito dal gestionale. Se il 12 rappresentava una rettifica di due pezzi su una base di 10 e l'ordine da un pezzo deve ancora essere contabilizzato, il totale coerente è 11. Se il gestionale ha già recepito l'ordine, sottrarlo di nuovo sarebbe un secondo errore.

Shopify riserva l'impostazione assoluta ai sistemi che fanno da fonte autorevole per le quantità. Se l'integrazione deve registrare una variazione relativa, la mutazione da valutare è \`inventoryAdjustQuantities\`. Per \`inventorySetQuantities\` la versione 2026-10 richiede anche una chiave tramite \`@idempotent\`. Riutilizzerei la chiave se ripeto la stessa richiesta dopo un timeout, mentre un aggiornamento ricalcolato dopo un conflitto richiede una nuova chiave.

## Una prova prima del rilascio

In un negozio di test fermerei il job subito dopo la lettura, cambierei la disponibilità e lascerei ripartire la scrittura. Verificherei che il primo tentativo venga rifiutato, che la quantità intermedia resti intatta e che il job ricalcoli il totale solo dopo aver riconciliato i movimenti.


## Quale sistema può cambiare la quantità?

Prima di scrivere codice, definisci quale sistema è autorevole per ciascun inventory item e location. Una rettifica assoluta proveniente dall'ERP è diversa da un movimento incrementale: se un ordine Shopify ha già ridotto la disponibilità, la rettifica potrebbe essere obsoleta. inventorySetQuantities è concepita per chi imposta una quantità autorevole; inventoryAdjustQuantities applica invece una variazione. La scelta dipende dal dominio, non dalla comodità di inviare un singolo numero.

Nelle versioni Admin API da 2026-04, inventorySetQuantities richiede changeFromQuantity per ogni elemento: il valore corrente viene confrontato con quello atteso prima della scrittura. Disattivare esplicitamente il controllo con null può causare sovrascritture; non è una scorciatoia sicura per gestire conflitti. È inoltre richiesta una chiave idempotente tramite la direttiva @idempotent. Un retry della stessa richiesta deve riusare la stessa chiave, mentre una correzione ricalcolata dopo un conflitto rappresenta un'altra intenzione.

## Esempio: una vendita fra lettura e aggiornamento

La disponibilità su Shopify è 10. Un job vuole impostarla a 12 sulla base della lettura iniziale. Prima dell'invio arriva un ordine e il valore diventa 9: la scrittura con quantità attesa 10 deve essere rifiutata. Il job non dovrebbe limitarsi a ripetere il valore 12 con un controllo disattivato.

La procedura corretta richiede di ricostruire che cosa include la quantità dell'ERP: se il valore è già successivo alla vendita, servirà una nuova lettura e una correzione coerente; se la vendita non è inclusa, occorre riconciliare i movimenti. Aggiungere semplicemente la differenza 2 non è sempre corretto, perché la semantica dipende dal proprietario di ciascuna modifica.

## Test e diagnosi

Per provare questa logica, interrompi il job dopo la lettura, modifica la scorta con un ordine di test e riprendi la scrittura. Controlla che il primo tentativo fallisca senza cancellare la vendita e che il recupero usi uno stato recente. Registra item, location, versione API, quantità letta e stato del conflitto, senza esporre credenziali.

Un [job di riconciliazione](/blog/webhook-riconciliazione-sincronizzazione) è necessario quando una modifica non arriva al sistema opposto: il controllo di concorrenza su una mutation e la rilevazione delle divergenze sono due livelli differenti.

**Documentazione aggiuntiva**

- [Shopify — inventorySetQuantities](https://shopify.dev/docs/api/admin-graphql/latest/mutations/inventorySetQuantities)
- [Shopify — inventoryAdjustQuantities](https://shopify.dev/docs/api/admin-graphql/latest/mutations/inventoryAdjustQuantities)

**Fonti**

- [Shopify — inventorySetQuantities, API 2026-10](https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/inventorySetQuantities)
- [Shopify — richieste idempotenti](https://shopify.dev/docs/api/usage/idempotent-requests)
`,
  },
  {
    id: "osservabilita-log-metriche-tracce",
    title: "Log, metriche e tracce: tre domande sullo stesso guasto",
    date: "2026-11-02",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "🔭",
    excerpt: "Un ordine impiega troppo tempo ad arrivare al gestionale. La dashboard mostra un aumento della latenza, ma non spiega quale passaggio stia rallentando. Cercando nei log…",
    tags: ["Ingegneria", "Monitoraggio", "Backend"],
    content: `
Un ordine impiega troppo tempo ad arrivare al gestionale. La dashboard mostra un aumento della latenza, ma non spiega quale passaggio stia rallentando. Cercando nei log troviamo tanti messaggi corretti, senza un legame evidente fra loro.

Una traccia spiega dove si consuma il tempo, ma per capire quanti utenti sono coinvolti servono [distribuzioni e percentili della latenza](/blog/latenza-percentili-media-p99). Il caso dei [guasti correlati](/blog/ridondanza-guasti-correlati) mostra perché una sola metrica di disponibilità può essere fuorviante.

Raccogliere più dati non risolve automaticamente questa difficoltà. Serve sapere quale domanda può affrontare ciascun segnale.

## La metrica mostra il cambiamento

Contatori, distribuzioni e altre misure aiutano a osservare volume, errori e tempi nel corso del servizio. Nell'esempio, la distribuzione della durata degli invii può mostrare quando il comportamento peggiora.

Non metterei però un identificativo di ordine come etichetta di ogni serie: una cardinalità elevata può rendere la raccolta costosa e poco gestibile. Il dettaglio della singola operazione richiede strumenti coerenti con quel livello.

## Il log descrive un evento

Un evento strutturato può registrare esito, fase e identificativo di correlazione. Campi stabili permettono di cercare e confrontare senza dover interpretare messaggi sempre diversi.

Registrare tutto il payload commerciale non è necessario per ogni diagnosi. Preferisco scegliere i dati utili, considerando anche accesso e conservazione, invece di copiare indiscriminatamente contenuti nei log.

## La traccia collega il percorso

Una traccia distribuita rappresenta l'operazione attraverso span, con relazioni e tempi. Può aiutare a distinguere attesa in coda, lavoro applicativo e chiamata esterna, quando la propagazione del contesto è implementata correttamente.

OpenTelemetry definisce questi segnali e strumenti per raccoglierli ed esportarli. Non è però il sistema che, da solo, decide la causa del guasto o risolve il problema.

Per l'ordine lento vorrei quindi partire dal cambiamento aggregato, raggiungere la singola operazione e ricostruirne i passaggi. Se gli identificativi non collegano quei livelli, tre strumenti separati possono lasciarmi con lo stesso dubbio iniziale. L'osservabilità utile è quella che accorcia una domanda concreta, non quella che riempie più schermate.

Se i log sono tanti ma il guasto rimane difficile da seguire, parti da [quali messaggi di console vale la pena conservare](/blog/radiazione-di-fondo-e-il-cimitero-dei-console-log).

## Fonti

- [OpenTelemetry — segnali](https://opentelemetry.io/docs/concepts/signals/)
- [OpenTelemetry — metriche e cardinalità](https://opentelemetry.io/docs/concepts/signals/metrics/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "raee-elettronica-fine-vita",
    title: "Il cassetto dei vecchi dispositivi è una filiera interrotta",
    date: "2026-10-30",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "📱",
    excerpt: "Un vecchio telefono nel cassetto non è più in uso, ma non è nemmeno entrato in una filiera di recupero. Resta lì insieme a caricabatterie e dispositivi di cui magari non…",
    tags: ["Ambiente", "Elettronica", "Risorse"],
    content: `
Un vecchio telefono nel cassetto non è più in uso, ma non è nemmeno entrato in una filiera di recupero. Resta lì insieme a caricabatterie e dispositivi di cui magari non ricordiamo più il difetto.

Prima di conferire un dispositivo come rifiuto valuta se è [riparabile e progettato per durare](/blog/riparabilita-progetto-prodotti). Se la riparazione non è praticabile, la [qualità dei materiali raccolti](/blog/riciclo-raccolta-qualita-materiale) determina quali recuperi sono realmente possibili.

L'elettronica mette nello stesso oggetto materiali di valore, componenti complessi e informazioni personali. Decidere il suo percorso richiede di distinguere questi aspetti.

## Prima capire se ha ancora una funzione

Un dispositivo funzionante può avere possibilità di riuso o ricondizionamento, a seconda di condizioni, supporto software e bisogno reale. Se non è più utilizzabile, la raccolta appropriata dei rifiuti di apparecchiature elettriche ed elettroniche permette un trattamento specifico.

La Commissione europea evidenzia sia le risorse recuperabili sia le sostanze che rendono importante la gestione corretta dei RAEE. Non sono semplicemente oggetti di plastica con qualche vite.

## Non tutto il recupero è equivalente

Mantenere in uso un prodotto e recuperare alcuni dei suoi materiali sono operazioni diverse. Nel primo caso resta disponibile una funzione; nel secondo servono processi per separare e trattare ciò che compone l'oggetto.

La possibilità di riciclare non rende irrilevanti durata e riparabilità. Ogni nuovo ciclo produttivo continua ad avere fabbisogni e perdite.

## Chiudere anche il percorso dei dati

Prima di cedere un apparecchio considererei backup, disassociazione degli account e procedura di cancellazione prevista dal produttore per quel modello. Non improvviserei una sequenza universale: memoria, cifratura e gestione aziendale possono cambiare il percorso necessario.

Per la consegna come rifiuto seguirei il canale ufficiale locale e le istruzioni relative al dispositivo, senza smontaggi casuali.

La scelta utile è rendere esplicito lo stato: ancora usabile, riparabile oppure da conferire correttamente. Lasciare tutto nel cassetto evita una decisione oggi, ma non conserva automaticamente né la funzione del prodotto né il valore dei materiali per un impiego futuro.

## Fonti

- [Commissione europea — RAEE](https://environment.ec.europa.eu/topics/waste-and-recycling/waste-electrical-and-electronic-equipment-weee_en)
- [EEA — durata dell’elettronica](https://www.eea.europa.eu/en/analysis/publications/europes-consumption-in-a-circular-economy-the-benefits-of-longer-lasting-electronics)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "luna-massa-peso-inerzia",
    seoTitle: "Quanto si pesa sulla Luna? Massa, peso e gravità",
    seoDescription: "La massa sulla Luna non cambia, ma il peso è circa un sesto: esempi in kg e newton, gravità lunare di 1,62 m/s² e inerzia nella frenata.",
    title: "Massa, peso e inerzia sulla Luna",
    updatedAt: "2026-11-27",
    date: "2026-10-28",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "⚖️",
    excerpt: "La massa sulla Luna rimane uguale, il peso diminuisce: esempi per 12 e 70 kg, gravità lunare, inerzia e frenata.",
    tags: ["Spazio", "Fisica", "Luna"],
    content: `
**La massa sulla Luna non cambia; il peso sì.** Una persona che sulla Terra ha una massa di 70 kg conserva 70 kg di massa sulla Luna, ma subisce una forza di gravità molto più piccola. Sostenere un oggetto è più facile; accelerarlo o fermarlo richiede ancora di vincere la sua inerzia.

La distinzione tra peso e massa diventa concreta durante [l'allunaggio e la frenata propulsiva](/blog/allunaggio-paracadute-propulsione): un veicolo richiede ancora forza per cambiare velocità. Nella [navigazione spaziale](/blog/navigazione-spaziale-posizione-orientamento) la massa rientra nel modello dinamico, non nel peso percepito.

Il chilogrammo indica la quantità di massa; per esprimere il peso come forza si usano i newton. Questa differenza spiega perché "pesare un sesto" non significa avere un sesto della massa.

## La forza con cui vieni attirato

Nel modello elementare vicino alla superficie, il peso vale P = mg. La gravità lunare è circa un sesto di quella terrestre, quindi a parità di massa diminuisce la forza peso.

Un oggetto ipotetico da 12 kg mantiene una massa di 12 kg. Con una gravità di circa 1,62 m/s², il suo peso è circa 19,4 N, mentre usando 9,81 m/s² sulla Terra è circa 117,7 N. Per una persona di 70 kg il peso è circa **113,4 N sulla Luna** contro **686,7 N sulla Terra**. Il rapporto è vicino a un sesto, mentre la massa rimane invariata.

## Fermare il movimento è un'altra domanda

Per ottenere la stessa accelerazione di quella massa, nel modello F = ma serve la stessa forza risultante. Se il carico è già in movimento, la sua quantità di moto non scompare perché il peso è diminuito.

Questo non significa che ogni manovra sia identica nei due ambienti. Contatto con il suolo, attrito disponibile e interazione con attrezzature cambiano anch'essi. La [regolite lunare e l'usura dei meccanismi](/blog/polvere-lunare-progettazione) introducono ulteriori requisiti da verificare in un mezzo operativo. È proprio il motivo per cui il solo peso non descrive tutta l'operazione.

## Un esempio da leggere con le condizioni

Immagina un carrello: sostenerne il carico e arrestarne il moto sono requisiti diversi. La gravità ridotta può favorire il primo senza garantire automaticamente il secondo.

Non è un dimensionamento di un mezzo lunare, ma una distinzione utile prima di farlo. Quando leggiamo «sei volte più leggero», dobbiamo sapere quale grandezza è stata confrontata.

Separare massa, peso e condizioni di contatto evita una scorciatoia intuitiva che funziona nella conversazione e smette di funzionare appena dobbiamo progettare un movimento controllato.

## Cosa segnerebbe una bilancia sulla Luna?

Una bilancia a molla misura una forza. Se il display è tarato in chilogrammi sulla Terra e la taratura resta identica, un carico da 12 kg sulla Luna darebbe una lettura di circa 2 kg equivalenti. La massa del carico è sempre 12 kg. Una bilancia a due piatti confronta invece il carico con masse campione. Il fattore di gravità locale moltiplica entrambi i pesi e si semplifica all’equilibrio. Prima di interpretare la lettura, chiediti quale grandezza misura lo strumento.

## Quanto spazio serve per fermare un carrello?

Supponi che la massa totale in movimento sia 12 kg e che la velocità iniziale sia 2 m/s. Per fermarsi in 4 m con decelerazione costante servono 0,5 m/s², quindi una forza netta orizzontale di 6 N. A parità di massa, velocità e spazio questa richiesta è identica sulla Terra e sulla Luna. Se il carrello frena trasmettendo tutta la forza attraverso ruote su un piano, l’aderenza disponibile dipende però dalla forza normale.

Con un coefficiente di aderenza ipotetico pari a 0,25, il modello semplificato dà circa 4,9 N disponibili sulla Luna e 29,4 N sulla Terra. Nel primo caso i 6 N richiesti superano il limite del modello. Ridurre la velocità iniziale o aumentare la distanza di arresto riduce la forza necessaria. Nella pratica il coefficiente dipende dalle ruote e dal terreno, quindi questi numeri illustrano il meccanismo e non descrivono un veicolo lunare reale.

## Fonti

- [NASA Glenn — gravità lunare](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/moon/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "webhook-riconciliazione-sincronizzazione",
    title: "Webhook Shopify e riconciliazione: recuperare modifiche perse",
    date: "2026-10-26",
    updatedAt: "2026-11-11",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "shopify-integrazioni",
    icon: "🔗",
    excerpt: "Architettura Shopify–ERP basata su webhook, checkpoint e job di riconciliazione: eventi duplicati, mancati o fuori ordine.",
    tags: ["Coding", "Shopify", "Integrazioni"],
    content: `
Un webhook avvisa che qualcosa è cambiato. È veloce e permette di evitare molte interrogazioni inutili. Ma cosa succede se il destinatario è indisponibile, un handler fallisce o un evento viene gestito male?

La riconciliazione recupera differenze che il percorso rapido non ha gestito. Prima di aggiungerla, verifica che [l'idempotenza dei webhook](/blog/webhook-idempotenza-ordini) impedisca effetti duplicati: sono protezioni complementari, non alternative.

Una sincronizzazione affidabile deve poter scoprire una differenza anche quando il percorso dell'evento non l'ha risolta.

## Due ruoli distinti

Shopify raccomanda di non dipendere esclusivamente dalla ricezione dei webhook e di predisporre job di riconciliazione. L'evento aiuta ad aggiornare rapidamente; il controllo periodico confronta lo stato e recupera ciò che manca.

Non considererei quindi «webhook oppure polling» una scelta assoluta. Prima definirei il ruolo di ciascun percorso e il ritardo che il servizio può accettare.

## Il cursore deve rappresentare lavoro completato

In uno schema ipotetico salvo un punto di avanzamento e interrogo gli oggetti aggiornati dalla scansione precedente. Se aggiorno il cursore prima di completare tutte le pagine, un arresto può lasciare dati saltati.

Una finestra di sovrapposizione può aiutare a rileggere il bordo temporale, purché l'elaborazione sia idempotente. Cancellazioni e risorse non più visibili possono richiedere strategie aggiuntive: non ogni differenza emerge da un filtro updated_at.

## Stabilire chi decide il valore

Se negozio ed ERP possono modificare lo stesso campo, «sincronizzare» non basta come specifica. Serve sapere quale sistema prevale, come si riconosce un aggiornamento più recente e come viene esposto un conflitto.

Gestirei anche eventi fuori ordine, evitando di applicare ciecamente una versione vecchia sopra una nuova. L'identificativo della consegna protegge dai duplicati, ma non definisce da solo l'ordine commerciale degli stati.

La verifica pratica è interrompere il percorso rapido, lasciare una modifica non allineata e controllare che la riconciliazione la ritrovi. Il risultato atteso è uno stato coerente e spiegabile, non soltanto una lista di chiamate terminate con successo.


## Webhook, coda e recupero hanno ruoli differenti

Un webhook notifica un evento, non dimostra che il sistema destinatario sia allineato all'ultimo stato. Shopify documenta la possibilità di consegne fuori ordine e di eventi che non arrivano. Per questo il ricevitore dovrebbe verificare l'origine, rendere persistente l'intenzione di elaborazione e rispondere velocemente, lasciando il lavoro potenzialmente lento a un processo successivo.

Separerei tre responsabilità: ricezione della consegna, elaborazione idempotente e riconciliazione periodica. Il primo livello riconosce e registra la notifica; il secondo aggiorna i dati senza effetti duplicati; il terzo confronta gli stati reali quando un messaggio è stato perso, elaborato male o superato da una versione più recente.

## Un checkpoint robusto

In un import incrementale il timestamp dell'ultimo record letto non è necessariamente un checkpoint sicuro. Più record possono avere lo stesso updated_at; inoltre un processo può interrompersi fra una pagina e la successiva. Se riparti da un filtro strettamente maggiore, rischi di saltare record ancora pendenti. Quando l'API lo consente, usa un ordinamento stabile, checkpoint aggiornati solo dopo persistenza riuscita e una finestra temporale sovrapposta con upsert idempotenti.

Una finestra sovrapposta è una difesa pratica, non una garanzia assoluta. Definisci anche come gestire cancellazioni, cambi di identificativo e modifiche prodotte da due sistemi differenti. Un semplice confronto fra timestamp non risolve un conflitto in cui Shopify ed ERP possono entrambi scrivere lo stesso campo.

## Prove di affidabilità

Simula la mancata consegna di un evento, poi riavvia il job di recupero e verifica che la divergenza venga individuata. Ripeti con due eventi fuori ordine e con una risposta API limitata temporaneamente: il sistema deve riprendere dal punto corretto senza sovrascrivere dati nuovi.

Misura quanti record risultano incoerenti, quanto a lungo restano tali e quanti tentativi sono ancora in coda. Un HTTP 200 del ricevitore non dimostra che l'ERP abbia applicato la modifica.

La [deduplicazione dei webhook](/blog/webhook-idempotenza-ordini) protegge dall'applicazione ripetuta; il [budget GraphQL](/blog/shopify-graphql-budget-query) limita il ritmo sostenibile con cui ripercorri l'archivio.

**Documentazione aggiuntiva**

- [Shopify — Webhooks](https://shopify.dev/docs/apps/build/webhooks)
- [Shopify — Verify deliveries](https://shopify.dev/docs/apps/build/webhooks/verify-deliveries)

## Fonti

- [Shopify — ordinamento e riconciliazione dei webhook](https://shopify.dev/docs/apps/build/webhooks)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "ridondanza-guasti-correlati",
    title: "Due server non bastano se dipendono dallo stesso interruttore",
    date: "2026-10-23",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "🛡️",
    excerpt: "Due istanze dell'applicazione sembrano più affidabili di una. Poi si scopre che usano lo stesso database, la stessa zona e la stessa configurazione sbagliata. Abbiamo…",
    tags: ["Ingegneria", "Affidabilità", "Architettura"],
    content: `
Due istanze dell'applicazione sembrano più affidabili di una. Poi si scopre che usano lo stesso database, la stessa zona e la stessa configurazione sbagliata. Abbiamo duplicato il processo, ma non tutte le condizioni che gli permettono di funzionare.

Aggiungere istanze senza verificare le dipendenze comuni non rende automaticamente un servizio resiliente. Un [ADR sulle decisioni architetturali](/blog/adr-decisioni-architetturali) aiuta a registrare l'ipotesi di indipendenza, mentre [log, metriche e tracce](/blog/osservabilita-log-metriche-tracce) permettono di metterla alla prova.

La ridondanza ha senso rispetto ai guasti che vogliamo tollerare. Senza definire quel perimetro, «abbiamo due copie» è un'informazione incompleta.

## L'indipendenza è un'ipotesi forte

In un modello didattico, due componenti con probabilità di guasto dell'1% nello stesso intervallo avrebbero una probabilità di guasto simultaneo dello 0,01% se gli eventi fossero indipendenti.

Quel prodotto non è valido quando condividono una causa capace di fermarli entrambi. Un'interruzione comune o un aggiornamento difettoso possono rendere poco significativa l'ipotesi di indipendenza.

## Disegnare i domini di guasto

Le indicazioni Google Cloud distinguono risorse, zone e regioni come livelli utili a ragionare sui domini di guasto. La distribuzione delle copie va scelta in funzione dei requisiti e dei costi, non per ottenere il diagramma con più scatole.

Anche identità, DNS, segreti e procedure di rilascio possono essere dipendenze condivise. Non sono automaticamente risolte spostando una macchina.

## Provare il passaggio, non soltanto la copia

In un ambiente di prova controllato interromperei una delle istanze e osserverei se le richieste raggiungono davvero l'altra, quanto dura il recupero e cosa accade alle operazioni in corso.

Poi verificherei il componente comune che resta più critico. Un failover mai esercitato è una capacità ipotizzata, non una prestazione dimostrata.

Non sceglierei la massima ridondanza per qualunque sito. Definirei prima cosa può fermarsi, per quanto tempo e con quale perdita accettabile di dati. Solo dopo deciderei dove una seconda copia compra un beneficio reale e dove sta semplicemente replicando la stessa fragilità.

## Fonti

- [Google Cloud — ridondanza e disponibilità](https://docs.cloud.google.com/architecture/framework/reliability/build-highly-available-systems?hl=en)
- [Google Cloud — domini di guasto](https://docs.cloud.google.com/architecture/infra-reliability-guide/building-blocks)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "biodiversita-impollinatori-reti",
    title: "La biodiversità non si riassume contando soltanto le api",
    date: "2026-10-21",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "🐝",
    excerpt: "Quando si parla di impollinazione, il simbolo è quasi sempre un'ape. È comprensibile, ma può far sparire dal ragionamento gli altri impollinatori e le condizioni che…",
    tags: ["Ambiente", "Biodiversità", "Ecosistemi"],
    content: `
Quando si parla di impollinazione, il simbolo è quasi sempre un'ape. È comprensibile, ma può far sparire dal ragionamento gli altri impollinatori e le condizioni che permettono loro di vivere.

La presenza di un singolo impollinatore non dimostra che la rete ecologica sia robusta. Nel [progetto degli alberi in città](/blog/alberi-citta-calore-progetto) emergono altri vincoli di habitat e manutenzione che possono rafforzare o indebolire le condizioni locali.

Proteggere una funzione ecologica richiede di guardare anche la rete di relazioni che la rende possibile.

## Una funzione distribuita

L'impollinazione animale coinvolge gruppi diversi e contribuisce alla riproduzione di molte piante spontanee e coltivate. Le specie non svolgono tutte lo stesso ruolo nello stesso luogo e nello stesso periodo.

L'EEA richiama l'importanza degli impollinatori selvatici, oltre a quelli gestiti, e i rischi associati alla loro perdita. Ridurre la questione al numero di alveari può quindi trascurare una parte sostanziale del sistema.

## Il fiore è solo una delle risorse

Per sostenere una popolazione non basta che ci siano fiori durante un singolo evento di piantumazione. Contano continuità delle risorse, siti adatti alle diverse fasi di vita e qualità degli habitat.

Un'area verde va quindi letta anche nel tempo e in relazione alle zone circostanti. Una fotografia esteticamente riuscita non dimostra da sola che sostenga una comunità biologica diversificata.

## Osservare senza inventare una scorciatoia

In un progetto locale chiederei quali specie si vogliono favorire, quali condizioni mancano e come valutare il risultato. Scelta delle piante e gestione dovrebbero essere coerenti con il contesto ecologico, evitando ricette universali.

L'analogia ingegneristica che trovo utile è quella delle dipendenze: vedere la funzione in uscita non significa conoscere tutto ciò che la sostiene. Però un ecosistema non è una macchina con componenti liberamente sostituibili; l'analogia non deve cancellarne la complessità.

Per parlare seriamente di biodiversità servono quindi più domande e meno simboli isolati. Quali organismi ci sono? Quali relazioni possono mantenere? Quali pressioni li stanno riducendo? È da quelle risposte che può partire una tutela concreta.

## Fonti

- [EEA — impollinatori selvatici e habitat](https://www.eea.europa.eu/en/analysis/publications/protecting-and-restoring-europes-wild-pollinators-and-their-habitats)
- [FAO — impollinazione e biodiversità](https://www.fao.org/agriculture/crops/core-themes/theme/biodiversity/pollination/en/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "navigazione-spaziale-posizione-orientamento",
    title: "Sapere dove sei e sapere dove punti sono due problemi diversi",
    date: "2026-10-19",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🧭",
    excerpt: "Immagina di conoscere perfettamente il punto in cui ti trovi, ma di non sapere in quale direzione sia orientata la tua camera. Oppure il contrario: sai dove punti, ma non…",
    tags: ["Spazio", "Navigazione", "Sensori"],
    content: `
Immagina di conoscere perfettamente il punto in cui ti trovi, ma di non sapere in quale direzione sia orientata la tua camera. Oppure il contrario: sai dove punti, ma non quanto sei lontano dalla destinazione.

Posizione e assetto rispondono a domande diverse; anche [l'equilibrio vicino ai punti di Lagrange](/blog/punti-lagrange-equilibrio-instabile) dipende dal sistema di riferimento adottato. Per un veicolo vicino alla Luna, [massa e inerzia](/blog/luna-massa-peso-inerzia) completano il problema del controllo.

Nella navigazione spaziale posizione e orientamento sono informazioni collegate, ma non intercambiabili.

## Le stelle come riferimento di orientamento

Uno star tracker confronta le stelle osservate con un catalogo e contribuisce a determinare l'assetto del veicolo. La documentazione di Orion descrive questo ruolo insieme a quello di altri sensori.

Riconoscere una configurazione di stelle non significa ottenere automaticamente tutte le coordinate e la velocità della capsula. Una misura deve essere letta per ciò che osserva realmente.

## Combinare strumenti diversi

Le misure radio effettuate attraverso i collegamenti con Terra contribuiscono alla stima del moto. La navigazione ottica usa immagini di corpi come Terra e Luna, insieme alla geometria prevista e ai modelli.

Queste informazioni hanno incertezze e condizioni di disponibilità. Un sistema di navigazione le combina nel tempo, invece di trattare un singolo sensore come una risposta perfetta a tutte le domande.

## Un'immagine non contiene tutta la distanza

Da una fotografia posso ricavare direzioni e caratteristiche apparenti, ma il significato geometrico dipende dal modello e da ciò che conosco già. Una superficie osservata più grande nell'immagine può suggerire un avvicinamento; per quantificarlo servono calibrazione e ipotesi coerenti.

È un esempio concettuale, non un algoritmo di navigazione utilizzabile per una missione.

La lezione che porto nei sistemi informatici è chiedere sempre quale variabile sia effettivamente osservata. Un indicatore di connessione non dimostra che il dato sia aggiornato; una misura valida non dimostra da sola che l'intero stato sia noto.

Prima di aggiungere sensori o dashboard, bisogna quindi distinguere ciò che misuriamo, ciò che stimiamo e ciò che stiamo soltanto assumendo.

## Fonti

- [NASA — avionica e software di Orion](https://www.nasa.gov/reference/avionics-and-software/)
- [NASA — strumenti di navigazione di Orion](https://www.nasa.gov/missions/lasers-stars-and-sensors-will-guide-nasas-orion-spacecraft/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "react-prerender-html-metadati",
    title: "React prerendering e SEO: HTML iniziale, canonical e link diretti",
    date: "2026-10-16",
    updatedAt: "2026-11-11",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "📄",
    excerpt: "Come verificare che una pagina React offra HTML prerenderizzato, title, canonical e collegamenti navigabili anche senza JavaScript.",
    tags: ["Coding", "React", "SEO"],
    content: `
Un sito React può funzionare bene dopo la navigazione dalla home e comportarsi diversamente quando qualcuno apre direttamente il link di un articolo. Se il server restituisce sempre la stessa pagina vuota, contenuto e metadati dipendono dall'esecuzione del JavaScript.

Il prerendering riguarda il contenuto consegnato dal server, non il modo in cui React gestisce il carrello: lo [stato derivato](/blog/react-stato-derivato-carrello) resta un problema dell'interazione client. Per l'esplorazione delle pagine è utile anche [progressive enhancement](/blog/progressive-enhancement-funzione-base), che mantiene disponibile la funzione essenziale senza affidarsi a JavaScript.

Per pagine editoriali note al momento della build, il prerender è una possibilità concreta: produrre prima l'HTML di ogni rotta.

## Separare contenuto e interazione

Il testo dell'articolo, il titolo e i metadati possono essere già presenti nella risposta iniziale. Il codice client aggiunge poi navigazione e interazioni previste dall'applicazione.

Non significa che il sito smetta di essere React. Cambia il momento in cui viene prodotto il contenuto iniziale e ciò che il server può consegnare senza attendere il browser.

## Una rotta deve avere una risposta coerente

Nel caso di questo portfolio, la build genera pagine HTML per le rotte e per i singoli articoli. Verificare che il file esista è soltanto un passaggio: il servizio di hosting deve associare l'URL corretto a quel contenuto.

Un rewrite globale alla home può nascondere gli errori e servire una pagina apparentemente valida per indirizzi inesistenti. Per un contenuto mancante voglio una risposta 404 reale e una pagina comprensibile, non soltanto un messaggio disegnato dentro una risposta 200.

## Leggere l'HTML che arriva

Controllerei un link diretto senza navigazione precedente, il titolo, il canonical e i dati strutturati pertinenti. Per una pagina inesistente controllerei anche lo status della risposta.

Google documenta le possibilità e i limiti del trattamento dei siti JavaScript. Il prerender non garantisce un posizionamento: riduce una dipendenza nella consegna del contenuto e permette controlli più espliciti.

La prova utile è fuori dal percorso più comodo dello sviluppatore: aprire una rotta da zero e osservare cosa riceve davvero chi arriva da un link condiviso.


## Il browser vede due momenti diversi

In una SPA il browser può ricevere una shell HTML essenziale e costruire il contenuto dopo aver scaricato ed eseguito JavaScript. Google può effettuare il rendering delle pagine JavaScript, ma la scansione e il rendering sono fasi distinte. Se il contenuto principale è già presente nella prima risposta, riduci la dipendenza da questa seconda elaborazione e rendi più semplice diagnosticare problemi.

Prerendering e SSR non sono sinonimi: nel primo caso l'HTML viene normalmente generato prima delle richieste, per un insieme di route note; nel secondo può essere generato lato server in risposta alla visita. Entrambi possono consegnare testo iniziale, ma la scelta dipende anche da frequenza degli aggiornamenti, autenticazione e dati personalizzati.

## Un controllo riproducibile su una route

Apri direttamente la URL di un articolo in una nuova sessione, senza passare dalla home. Verifica che restituisca HTTP 200 e che l'HTML di risposta contenga H1, titolo, descrizione e link agli altri articoli. Il solo DOM mostrato dopo l'idratazione React non dimostra che gli stessi contenuti fossero presenti nella risposta iniziale.

~~~bash
# Esempio: verificare status e HTML server-side.
curl -I https://alessandroguelpa.it/blog
curl -s https://alessandroguelpa.it/blog | grep -E 'canonical|<title|<h1'
~~~

Il comando è una verifica manuale illustrativa: una pipeline grep semplificata non sostituisce il parsing completo dell'HTML. Controlla che il canonical punti alla URL pubblica desiderata e non alla preview Vercel. La sitemap serve a scoprire le route, ma deve essere accompagnata da link HTML veri.

## Errori che un test di build non vede

Una pagina può compilare e tuttavia avere title duplicati, canonical errati, una route diretta che risponde 404 o contenuto esclusivo del client. Per questo un test completo deve aprire le route prerenderizzate dalla prima visita e ispezionare anche il codice sorgente ricevuto.

Il [progressive enhancement](/blog/progressive-enhancement-funzione-base) aggiunge la prospettiva dell'utente con JavaScript limitato; le [performance del bundle](/blog/equazione-del-razzo-e-il-problema-del-bundle-da-830kb) aiutano a ridurre il costo successivo all'HTML iniziale.

**Documentazione aggiuntiva**

- [Google Search Central — SEO JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [React — Server rendering](https://react.dev/reference/react-dom/server)

## Fonti

- [Google Search Central — siti JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Sorgente del sito — build e prerender](https://github.com/AlessandroGuelpa/Sito-Personale-React/blob/main/scripts/prerender.mjs)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "adr-decisioni-architetturali",
    title: "Fra sei mesi ricorderai perché hai scelto quella soluzione?",
    date: "2026-10-14",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "📝",
    excerpt: "Apri un progetto e trovi una scelta che sembra complicata: una coda, un formato intermedio o una dipendenza insolita. La prima reazione è eliminarla. Poi scopri che serviva…",
    tags: ["Ingegneria", "Architettura", "Documentazione"],
    content: `
Apri un progetto e trovi una scelta che sembra complicata: una coda, un formato intermedio o una dipendenza insolita. La prima reazione è eliminarla. Poi scopri che serviva a gestire un vincolo che il codice, da solo, non racconta più.

Un ADR non è un inventario di scelte: deve spiegare il compromesso verificabile. Il confronto fra [ridondanza e guasti correlati](/blog/ridondanza-guasti-correlati) offre un esempio di assunzione da documentare; [verifica e validazione](/blog/verifica-validazione-requisiti) aiutano a definirne le prove.

La documentazione utile non descrive soltanto cosa esiste. Conserva anche il motivo delle decisioni che sarebbe costoso dover ricostruire.

## Un documento per una scelta

Un Architecture Decision Record registra una decisione significativa e il suo contesto. Non deve diventare un saggio né duplicare tutta la documentazione del sistema.

Per una scelta ipotetica fra chiamata sincrona e job asincrono annoterei il tempo massimo accettabile per l'utente, le caratteristiche del servizio esterno, le alternative considerate e la decisione presa. Poi scriverei le conseguenze, comprese quelle scomode: stato di avanzamento, retry e operazioni di recupero.

## Le condizioni fanno parte della motivazione

«Abbiamo scelto la coda perché scala» dice poco. «La chiamata può durare oltre il tempo di attesa previsto e possiamo mostrare uno stato pendente» permette invece di valutare se il ragionamento sia ancora valido.

Non serve prevedere ogni cambiamento futuro. Serve distinguere le proprietà osservate dalle ipotesi su cui stiamo costruendo.

## Aggiornare senza cancellare il percorso

Se una nuova decisione sostituisce la precedente, conserverei il collegamento e uno stato esplicito. Le indicazioni AWS sugli ADR suggeriscono proprio di mantenere la storia delle decisioni superate.

Questo non rende intoccabile una scelta vecchia. Al contrario, permette di discuterla su basi più precise: è cambiato il requisito, il costo operativo o il comportamento del servizio?

Io scriverei un ADR quando il prossimo manutentore potrebbe altrimenti scambiare una soluzione intenzionale per un errore casuale. Poche righe, vicine al codice e legate a una decisione reale, possono evitare discussioni ripetute e modifiche che reintroducono un problema già risolto.

## Fonti

- [AWS — decisioni architetturali](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/)
- [AWS — gestione degli ADR superati](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/best-practices.html)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "rete-elettrica-flessibilita-domanda",
    title: "Flessibilità della domanda elettrica con esempi",
    updatedAt: "2026-11-26",
    seoTitle: "Flessibilità della domanda elettrica con esempi",
    seoDescription: "Scopri come spostare consumi tra fasce orarie, calcolare i kWh differibili e verificare che il picco non si sposti soltanto.",
    date: "2026-10-12",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "🔋",
    excerpt: "Scopri come spostare consumi tra fasce orarie, calcolare i kWh differibili e verificare che il picco non si sposti soltanto.",
    tags: ["Ambiente", "Energia", "Infrastrutture"],
    content: `
Produrre abbastanza energia nell'arco di un anno non dimostra che un sistema elettrico possa soddisfare la domanda in ogni momento e in ogni luogo. La disponibilità nel tempo e la capacità di trasporto fanno parte del problema.

Prima di parlare di flessibilità conviene distinguere [kW e kWh, potenza ed energia](/blog/kw-kwh-potenza-energia): la domanda istantanea non equivale al consumo complessivo. L'[intensità carbonica dell'elettricità](/blog/elettricita-intensita-carbonica) aggiunge la dimensione temporale delle emissioni.

È per questo che, parlando di transizione energetica, mi interessa anche la flessibilità del sistema.

## Che cos’è la flessibilità della domanda?

È la capacità di cambiare quando o quanto si preleva elettricità rispettando i vincoli del servizio. Una pompa che riempie un serbatoio può anticipare il proprio ciclo se rimane volume disponibile. Una ricarica può partire più tardi se eroga l’energia necessaria entro l’ora di partenza. Per stabilire quanta domanda è flessibile, servono kW spostabili, durata, finestra disponibile e potenza massima durante il recupero.

## Il totale nasconde il profilo

Due impianti con la stessa produzione annuale possono avere profili temporali molto diversi. Allo stesso modo, due consumi annuali uguali possono concentrarsi in ore differenti e creare esigenze diverse sulla rete.

Il rapporto Electricity 2026 dell'IEA mette la flessibilità fra gli elementi necessari per integrare un mix di generazione e domanda in evoluzione. Non esiste un unico intervento che sostituisca automaticamente tutti gli altri.

## L'accumulo ha almeno due dimensioni

Per una batteria contano sia la potenza, espressa per esempio in MW, sia l'energia immagazzinabile, in MWh. Un sistema ipotetico da 1 MW e 4 MWh può sostenere quella potenza per circa quattro ore nel modello ideale, prima di considerare perdite e limiti operativi.

Raddoppiare la potenza non equivale a raddoppiare l'energia disponibile. Sono dimensionamenti che rispondono a esigenze differenti.

## Anche la domanda può adattarsi

Alcune attività possono essere spostate o modulate in risposta alle condizioni del sistema. Questo non significa chiedere indiscriminatamente alle persone di rinunciare a servizi necessari: significa distinguere carichi e vincoli, e usare flessibilità dove esiste.

Reti, accumulo, generazione e gestione della domanda contribuiscono su scale temporali diverse. Valutarli richiede di specificare il problema: picco breve, congestione locale o squilibrio prolungato.

Quando vedo una proposta energetica cerco quindi il profilo, non soltanto il totale. «Quanta energia?» è la prima domanda. «Quando arriva, dove serve e per quanto tempo?» rende il confronto finalmente operativo.

## Calcola lo spostamento con un profilo orario

Una flotta deve ricaricare 24 kWh al punto di prelievo entro le 7. Con 6 kW costanti servono quattro ore. Passare dalle 18–22 alle 2–6 sposta tutti i 24 kWh e riduce di 6 kW la domanda della flotta nella fascia iniziale. Nella seconda fascia aggiunge gli stessi 6 kW. Se molte flotte partono insieme alle 2, il nuovo picco può diventare il collo di bottiglia. Verifica il carico totale del sito e scagliona le partenze quando necessario.

Per valutare l’effetto, confronta il profilo misurato con un riferimento per giorni comparabili. Controlla il picco nella finestra richiesta e quello nelle ore successive, poi verifica che alle 7 le batterie abbiano ricevuto l’energia prevista. Ripeti il confronto separando il beneficio di rete dal costo tariffario e dall’[intensità carbonica dell’elettricità](/blog/elettricita-intensita-carbonica), perché le tre misure dipendono da condizioni diverse.

## Fonti

- [IEA — flessibilità nel sistema elettrico](https://www.iea.org/reports/electricity-2026/flexibility)
- [IEA — glossario di potenza ed energia](https://www.iea.org/glossary)
- [IEA — Scaling Up Demand Flexibility](https://www.iea.org/reports/scaling-up-demand-flexibility/executive-summary)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "deep-space-network-collegamento",
    title: "Le antenne a Terra fanno parte della missione spaziale",
    date: "2026-10-09",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "📡",
    excerpt: "Nelle immagini di una missione vediamo il veicolo, i pannelli e gli strumenti. Una parte essenziale del sistema resta però sulla Terra: antenne, pianificazione dei…",
    tags: ["Spazio", "Comunicazioni", "Infrastrutture"],
    content: `
Nelle immagini di una missione vediamo il veicolo, i pannelli e gli strumenti. Una parte essenziale del sistema resta però sulla Terra: antenne, pianificazione dei collegamenti e persone che gestiscono il flusso dei dati.

La capacità di ricevere dati dipende anche dal tempo impiegato dal segnale a percorrere la distanza: la [latenza delle comunicazioni lunari](/blog/luna-latenza-comunicazioni) illustra perché non si può progettare il controllo come una chiamata HTTP locale. Le [finestre di lancio](/blog/finestre-lancio-luna-orbite) introducono ulteriori vincoli di missione.

Il Deep Space Network della NASA è un esempio di infrastruttura che rende possibile lavorare con mezzi molto lontani.

## Il collegamento è un sistema completo

Il DSN comprende grandi antenne in complessi distribuiti sulla Terra. Questa distribuzione aiuta a seguire le missioni mentre il pianeta ruota. Le capacità disponibili vanno comunque organizzate fra veicoli, attività e opportunità di contatto.

Non basta che un trasmettitore sia acceso. Geometria, potenza del segnale, caratteristiche delle antenne e condizioni del collegamento influenzano ciò che può essere ricevuto.

## Dati scientifici e misure di navigazione

La rete non serve soltanto a consegnare fotografie. Le misure dei segnali radio contribuiscono a stimare moto e posizione del veicolo, insieme agli altri strumenti e ai modelli usati dalla missione.

È importante distinguere una misura da una posizione esatta conosciuta senza incertezza. La navigazione combina osservazioni e calcolo, aggiornando la stima quando arrivano nuove informazioni.

## Una risorsa da pianificare

Immaginiamo uno strumento che produce più dati di quanti il collegamento riesca a trasferire durante una sessione. Servono memoria a bordo, priorità e una strategia di invio. Aumentare la produzione scientifica non aumenta automaticamente la capacità di scaricarla.

Questo esempio è un ragionamento sui vincoli, non una descrizione di una particolare pianificazione del DSN.

Quando valuto un'architettura, cerco anche le risorse lontane dall'oggetto principale. Un veicolo eccellente può dipendere da servizi condivisi che nelle illustrazioni occupano appena una linea tratteggiata. Quella linea, nella realtà, ha capacità, tempi e condizioni d'uso che devono entrare nel progetto fin dall'inizio.

## Fonti

- [NASA — Deep Space Network](https://www.nasa.gov/communicating-with-missions/dsn/)
- [NASA — navigazione spaziale](https://science.nasa.gov/learn/basics-of-space-flight/chapter13-1/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "shopify-graphql-budget-query",
    title: "Shopify GraphQL Admin API: query cost, throttle e paginazione",
    date: "2026-10-07",
    updatedAt: "2026-11-11",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "shopify-integrazioni",
    icon: "🛍️",
    excerpt: "Gestire i limiti GraphQL Shopify con costi richiesti e reali, throttleStatus, budget condiviso per negozio e checkpoint paginati.",
    tags: ["Coding", "Shopify", "API"],
    content: `
Un'integrazione può usare poche richieste e consumare comunque molto budget, se ogni query chiede una grande quantità di dati collegati. Contare soltanto le chiamate non basta per comprendere i limiti della GraphQL Admin API di Shopify.

Quando una lettura deve essere ripetuta dopo un conflitto sull'[inventario Shopify](/blog/shopify-inventario-scritture-concorrenti), il client deve rispettare i costi della GraphQL API. I [job periodici di riconciliazione](/blog/webhook-riconciliazione-sincronizzazione) dovrebbero condividere lo stesso budget senza sovraccaricare le chiamate interattive.

Il modello considera il costo delle query e la combinazione di applicazione e negozio. Anche due worker indipendenti possono quindi competere per la stessa disponibilità.

## Leggere il costo nella risposta

Le risposte possono includere informazioni sotto extensions.cost, fra cui costo richiesto, costo effettivo e throttleStatus. Campi come currentlyAvailable e restoreRate aiutano a capire la capacità residua e il suo recupero.

Non fisserei nel codice un valore universale copiato da un esempio: limiti e condizioni dipendono dal contesto e possono cambiare. Il client deve usare la documentazione della versione adottata e gestire le risposte reali.

## Ridurre il lavoro richiesto

Prima di aumentare i tentativi guarderei i campi selezionati, le connessioni annidate e le dimensioni delle pagine. Se sto esportando soltanto SKU e identificativi, chiedere anche dati che non userò peggiora il lavoro senza migliorare il risultato.

Per grandi esportazioni valuterei le funzionalità bulk disponibili per l'operazione, leggendo i loro limiti specifici. Non sono un sostituto automatico di qualunque query interattiva.

## Coordinare chi chiama

Un esempio ipotetico: due processi vedono una capacità residua sufficiente e partono insieme. Le loro decisioni locali non rappresentano più il carico complessivo. Una coda per negozio o un controllo condiviso della concorrenza può rendere il ritmo più prevedibile.

Gestirei inoltre gli errori GraphQL nel corpo della risposta, senza considerare il solo status HTTP come prova di successo.

Una sincronizzazione ben progettata usa il budget per portare avanti lavoro utile e lascia uno stato recuperabile quando deve attendere. Aggiungere altri retry, da solo, non aumenta la capacità concessa dall'API.


## Leggere il budget dalla risposta

Shopify applica un limite basato sul costo calcolato delle query GraphQL Admin, non soltanto sul numero di richieste. Quando disponibile, extensions.cost include requestedQueryCost, actualQueryCost e throttleStatus. Il primo indica il costo richiesto dalla selezione, il secondo il costo effettivo dell'operazione e il terzo aiuta a capire capacità residua e ripristino. I valori dipendono dal piano e dall'operazione, quindi non conviene codificare un solo limite valido per ogni negozio.

Immagina un throttleStatus con 40 punti disponibili e un tasso di ripristino di 50 punti al secondo. Una query che richiede 90 punti avrebbe bisogno, idealmente, di circa (90 - 40) / 50 = 1 secondo per tornare ammissibile. È una stima: altre richieste concorrenti possono consumare budget prima che tu parta.

## Coordinare worker e pagine

Se più worker sincronizzano lo stesso negozio, devono condividere una politica di consumo. Due processi che osservano separatamente 40 punti disponibili possono entrambi decidere di inviare una query, saturando la capacità. Un dispatcher per negozio o un coordinamento distribuito riduce questa competizione.

Per import estesi usa paginazione cursor-based e salva il progresso soltanto dopo aver persistito la pagina. La ripartenza potrebbe rileggere record già processati: usa identificativi stabili e operazioni idempotenti. Un checkpoint salvato prima della scrittura può lasciare dati assenti, mentre uno salvato dopo permette di recuperare un crash senza inventare lo stato precedente.

## Errori GraphQL diversi da HTTP

Un HTTP 200 non garantisce che tutti i campi siano stati risolti senza errori. Esamina la presenza di errors nella risposta e valida i dati richiesti. Distingui throttling, autenticazione mancante, versione API non compatibile e errore di dominio: riprovare ciecamente lo stesso payload non è sempre una soluzione.

Nelle integrazioni con il magazzino, un budget disponibile non dimostra che una [scrittura assoluta di inventario](/blog/shopify-inventario-scritture-concorrenti) sia corretta: quest'ultima richiede anche una strategia per gli aggiornamenti concorrenti.

**Documentazione aggiuntiva**

- [Shopify — API limits](https://shopify.dev/docs/api/usage/limits)
- [Shopify — GraphQL Admin reference](https://shopify.dev/docs/api/admin-graphql/latest)

## Fonti

- [Shopify — limiti GraphQL Admin API](https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits)
- [Shopify — riferimento GraphQL Admin API](https://shopify.dev/docs/api/admin-graphql/latest)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "progressive-enhancement-funzione-base",
    seoDescription: "Il progressive enhancement parte da HTML comprensibile e mantiene le funzioni essenziali disponibili quando JavaScript o script esterni non arrivano.",
    title: "Se il JavaScript arriva tardi, la pagina sa ancora cosa fare?",
    date: "2026-10-05",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "🧱",
    excerpt: "Una pagina può caricare la struttura e restare comunque inutilizzabile: il pulsante aspetta il bundle, il menu non si apre, il collegamento esiste soltanto dentro un gestore…",
    tags: ["Ingegneria", "Web", "Accessibilità"],
    content: `
Una pagina può caricare la struttura e restare comunque inutilizzabile: il pulsante aspetta il bundle, il menu non si apre, il collegamento esiste soltanto dentro un gestore di click. Il problema non è sempre un errore permanente. A volte basta una connessione lenta o uno script esterno che non arriva.

Partire da HTML comprensibile riduce il rischio che un'interazione mancata nasconda il contenuto. Il [prerendering di React](/blog/react-prerender-html-metadati) affronta lo stesso problema dal lato della consegna, mentre [l'accessibilità dei form](/blog/forza-di-attrito-e-la-ux-dei-form) lo affronta dal lato dell'utente.

Il progressive enhancement propone di costruire una funzione di base e aggiungere miglioramenti quando le capacità necessarie sono disponibili.

## Partire dal comportamento

Un collegamento a un documento può essere un normale elemento a con un href reale. JavaScript può poi aggiungere anteprima, misure o transizioni, ma la destinazione non deve essere inventata soltanto dopo un click.

È un esempio piccolo, e proprio per questo utile. La semantica HTML offre già comportamenti come apertura in una nuova scheda e navigazione da tastiera, senza doverli ricostruire uno per uno.

## La funzione di base va progettata

Non significa promettere che qualunque applicazione complessa funzioni integralmente senza JavaScript. Significa decidere quali funzioni debbano restare disponibili quando un miglioramento non può partire.

Per una ricerca potrebbe essere un form con un endpoint server realmente implementato. Per un contenuto informativo, HTML già leggibile. Scrivere solo l'attributo action senza predisporre il servizio non crea un'alternativa funzionante.

## Provare una dipendenza in meno

Durante la verifica rallenterei il caricamento del bundle e bloccherei un'integrazione non essenziale. Guarderei quali attività restano possibili e quali messaggi spiegano i limiti.

La distinzione che mi interessa è fra funzione necessaria e arricchimento. Se un widget social manca, il collegamento al profilo può ancora servire lo scopo; se manca l'unico percorso per inviare un modulo, il servizio è interrotto.

Progettare questa base rende più chiaro anche il sistema completo. Prima di aggiungere interazioni, costringe a rispondere a una domanda concreta: cosa deve riuscire a fare la persona che arriva qui?

## Fonti

- [MDN — progressive enhancement](https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "lca-confini-unita-funzionale",
    title: "«Più sostenibile» rispetto a cosa? Il confine cambia il confronto",
    date: "2026-10-02",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "🔄",
    excerpt: "Due prodotti vengono confrontati usando un solo numero ambientale. Uno sembra migliore, ma il primo dato comprende produzione, trasporto e fine vita; il secondo soltanto…",
    tags: ["Ambiente", "Ciclo di vita", "Misure"],
    content: `
Due prodotti vengono confrontati usando un solo numero ambientale. Uno sembra migliore, ma il primo dato comprende produzione, trasporto e fine vita; il secondo soltanto l'uso. Il confronto ha una forma numerica e una base incoerente.

Un confronto LCA cambia se l'unità funzionale e il confine sono diversi. La [misurazione dello spreco alimentare](/blog/spreco-alimentare-misurare-prima) offre un caso in cui definire il perimetro prima dei numeri; l'[intensità carbonica dell'energia](/blog/elettricita-intensita-carbonica) evidenzia l'importanza del mix utilizzato.

Una valutazione del ciclo di vita comincia prima del calcolo: dalla definizione di ciò che stiamo confrontando.

## La funzione prima dell'oggetto

Confrontare un contenitore usa e getta con uno riutilizzabile richiede di scegliere una funzione comune, per esempio un certo numero di utilizzi con prestazioni definite. Il singolo oggetto non è sempre un'unità di confronto sufficiente.

Numero di riusi, lavaggio, trasporti e rotture diventano ipotesi del modello. Non esiste un punto di pareggio universale ricavabile dal solo materiale.

## Disegnare il perimetro

Il confine del sistema stabilisce quali processi entrano nello studio. Estrazione delle materie prime, produzione, distribuzione, uso e fine vita possono essere inclusi con livelli diversi di dettaglio secondo l'obiettivo e il metodo adottato.

Il Joint Research Centre sviluppa metodi per la valutazione dell'impronta ambientale lungo il ciclo di vita. Il valore di questo approccio è rendere visibili effetti che una lettura limitata a una sola fase potrebbe spostare altrove.

## Non fermarsi all'indicatore preferito

Il cambiamento climatico è un impatto importante, ma non l'unico. Uso di risorse, acqua e altre categorie possono raccontare conseguenze differenti. Ridurre un indicatore non dimostra automaticamente un miglioramento su tutti gli altri.

In un esempio didattico farei variare almeno l'ipotesi più incerta, come il numero effettivo di riusi. Se la conclusione cambia facilmente, lo scriverei insieme al risultato.

Quando leggo «più sostenibile», cerco quindi funzione, confine e condizioni. Senza queste informazioni posso apprezzare l'intenzione, ma non verificare il confronto. Un numero ambientale diventa utile quando permette di capire anche cosa non sta contando.

## Fonti

- [JRC — Environmental Footprint](https://eplca.jrc.ec.europa.eu/EnvironmentalFootprint.html)
- [Commissione europea — confine del sistema](https://knowledge-for-policy.ec.europa.eu/node/9373_lv)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "finestre-lancio-luna-orbite",
    title: "Perché un lancio verso la Luna non può partire quando vuole",
    date: "2026-09-30",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🕒",
    excerpt: "Terra, Luna e veicolo si muovono. Una finestra di lancio nasce dall’intersezione di vincoli, non dal solo conto alla rovescia.",
    tags: ["Spazio", "Artemis", "Orbite"],
    content: `
Il razzo è pronto sulla rampa. Perché aspettare un'ora precisa, invece di lanciare appena tutto è in ordine? Perché la destinazione si muove, la Terra ruota e la traiettoria deve rispettare più condizioni contemporaneamente.

Una traiettoria deve incontrare la destinazione nel momento corretto, non raggiungere semplicemente la sua posizione presente. Il confronto con [l'allunaggio propulsivo](/blog/allunaggio-paracadute-propulsione) distingue fase di trasferimento e discesa; [i punti di Lagrange](/blog/punti-lagrange-equilibrio-instabile) illustrano un diverso vincolo dinamico.

Il conto alla rovescia organizza le operazioni. La finestra di lancio descrive quando una certa missione può soddisfare i suoi vincoli.

## Mirare a dove sarà la destinazione

Un trasferimento non punta semplicemente alla posizione che la Luna occupa al momento della partenza. Il moto del veicolo deve essere compatibile con quello futuro del sistema.

Nella spiegazione delle opportunità di lancio di Artemis II, l'Agenzia spaziale canadese richiama l'allineamento necessario fra Terra, Luna e Orion e la sequenza delle manovre previste. Qui uso quel caso per spiegare il concetto, senza attribuirgli una nuova data di missione.

## Una finestra contiene più vincoli

Geometria orbitale, capacità del lanciatore, illuminazione e condizioni richieste per il ritorno possono contribuire alla selezione dei periodi utilizzabili. Quali fattori siano decisivi dipende dalla missione specifica.

Anche dentro una giornata adatta può esserci soltanto un intervallo limitato. Se un problema impedisce la partenza in quell'intervallo, non è detto che basti spostare di qualche minuto tutto il programma.

## Ritardare non significa rifare la stessa prova

Il sistema continua a muoversi mentre aspettiamo. Una nuova opportunità può richiedere parametri diversi o una diversa sequenza operativa, secondo il progetto.

È un punto che mi piace ricordare quando una diretta presenta il rinvio come un semplice contrattempo logistico. Le operazioni si svolgono dentro un problema dinamico: il tempo è una variabile della soluzione.

Per capire un annuncio guarderei quindi cosa identifica quella finestra e a quali condizioni si riferisce. La disponibilità del razzo è necessaria, ma non rende automaticamente disponibile anche la traiettoria.

## Fonti

- [Agenzia spaziale canadese — come funzionano le finestre lunari](https://www.asc-csa.gc.ca/eng/news/articles/2026/2026-01-09-artemis-ii-launch-opportunities-announced.asp)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "react-stato-derivato-carrello",
    title: "React: il totale del carrello deve davvero stare nello state?",
    date: "2026-09-28",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "⚛️",
    excerpt: "Un componente conserva le righe del carrello e anche il totale. Ogni modifica alle righe deve aggiornare entrambi. Poi arriva uno sconto, un cambio quantità o una rimozione…",
    tags: ["Coding", "React", "Frontend"],
    content: `
Un componente conserva le righe del carrello e anche il totale. Ogni modifica alle righe deve aggiornare entrambi. Poi arriva uno sconto, un cambio quantità o una rimozione e uno dei percorsi dimentica il secondo aggiornamento.

Quando memorizzi separatamente righe e totale, crei due fonti di verità. Il tema si collega allo [stato condiviso in React](/blog/entanglement-quantistico-e-i-disastri-del-global-state); se mostri una modifica prima della conferma del server, l'[optimistic UI](/blog/dilatazione-temporale-interstellar-e-optimistic-ui) richiede una strategia di rollback.

Abbiamo creato due rappresentazioni della stessa informazione e adesso dobbiamo mantenerle d'accordo.

## Una fonte di verità sufficiente

Se il totale dipende soltanto dai dati già disponibili, posso ricavarlo durante il render. Esempio dimostrativo, con prezzi rappresentati in centesimi interi:

\`\`\`javascript
function CartTotal({ items }) {
  const totalCents = items.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0
  );

  const formatted = new Intl.NumberFormat('it-IT', {
    style: 'currency', currency: 'EUR'
  }).format(totalCents / 100);

  return <output>{formatted}</output>;
}
\`\`\`

Qui ipotizziamo quantità intere, prezzi validati e una sola valuta. Non è un motore completo per imposte, arrotondamenti e sconti.

## Un Effect aggiungerebbe un passaggio

Calcolare il totale in un Effect e salvarlo in un altro state può introdurre un render con il valore precedente seguito da un aggiornamento. La documentazione React consiglia di evitare Effects per trasformazioni dei dati che possono avvenire durante il render.

Se il calcolo fosse davvero costoso, valuterei una memoizzazione dopo averlo misurato. useMemo rimane un'ottimizzazione: la correttezza non dovrebbe dipendere dal fatto che il calcolo venga eseguito una sola volta.

## Il confine commerciale resta sul server

Il totale visualizzato è utile per l'interfaccia. Non autorizza il browser a decidere l'importo di un pagamento: il sistema che conclude l'ordine deve verificare prezzi e regole applicabili.

La domanda che mi faccio quando aggiungo state è quindi: sto memorizzando una scelta indipendente oppure una copia di qualcosa che posso già derivare? Eliminare la copia riduce i percorsi che possono divergere e rende il componente più semplice da ragionare.

Se ogni riga del carrello ha anche uno stato locale, verifica [come le chiavi React preservano l’identità quando cambia l’ordine](/blog/react-key-liste-indice-stato).

## Fonti

- [React — quando un Effect non serve](https://react.dev/learn/you-might-not-need-an-effect)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "latenza-percentili-media-p99",
    title: "La media dice che va bene. Quel cinque per cento aspetta ancora",
    date: "2026-09-25",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "📊",
    excerpt: "Un servizio ha un tempo medio di risposta accettabile, ma alcune persone segnalano attese molto lunghe. Le due cose possono essere vere contemporaneamente. Una media…",
    tags: ["Ingegneria", "Prestazioni", "Monitoraggio"],
    content: `
Un servizio ha un tempo medio di risposta accettabile, ma alcune persone segnalano attese molto lunghe. Le due cose possono essere vere contemporaneamente. Una media riassume la distribuzione senza mostrarne la coda.

Un p99 elevato può colpire pochi utenti in modo grave anche con una media accettabile. Il [monitoraggio con log, metriche e tracce](/blog/osservabilita-log-metriche-tracce) serve a trovare il punto del flusso che genera la coda; la [legge di Little](/blog/legge-little-code-tempi-attesa) collega invece volume, throughput e attesa.

Per capire l'esperienza reale guarderei anche percentili, numero di richieste ed errori.

## Cosa dice un percentile

Il cinquantesimo percentile, o mediana, separa la metà inferiore da quella superiore dei valori osservati. Il p95 indica una soglia sotto cui ricade circa il 95% delle osservazioni, secondo il metodo di stima utilizzato.

Il restante 5% non è necessariamente trascurabile. Su un volume ipotetico di centomila richieste, corrisponde a circa cinquemila esperienze nella coda superiore. Il percentile da solo non dice quanto siano lente quelle richieste.

## Il numero richiede un perimetro

Un p99 calcolato su pochissime richieste può essere instabile o poco informativo. Cambia inoltre il significato se mescolo endpoint veloci e lenti, successi ed errori, o periodi di traffico differenti.

Non farei la media dei p95 di più server aspettandomi di ottenere il p95 complessivo. Per aggregare correttamente servono dati o distribuzioni compatibili, non un'operazione aritmetica su riassunti già calcolati.

## Dalla dashboard a una domanda

Separerei le rotte principali e chiederei: quali richieste finiscono nella coda? Dipendono da input grandi, cache fredde o servizi esterni? Gli errori rapidi stanno abbassando una media che sembra migliorare?

Il materiale SRE di Google insiste proprio sul valore delle distribuzioni e dei segnali legati all'esperienza del servizio.

Non sceglierei un percentile soltanto perché suona professionale. Lo collegherei a una decisione: quale comportamento stiamo cercando di garantire e quale parte degli utenti stiamo osservando? Una metrica diventa utile quando permette di individuare il problema che la media stava nascondendo.

## Fonti

- [Google SRE — obiettivi del servizio e distribuzioni](https://sre.google/sre-book/service-level-objectives/)
- [Google SRE — monitoraggio](https://sre.google/workbook/monitoring/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "alberi-citta-calore-progetto",
    title: "Un albero in città è anche un’infrastruttura termica",
    date: "2026-09-23",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "🌳",
    excerpt: "Ombra ed evapotraspirazione influenzano il microclima. Il beneficio dipende anche da spazio, acqua e manutenzione.",
    tags: ["Ambiente", "Città", "Clima"],
    content: `
In estate bastano pochi metri per passare da un marciapiede esposto a uno spazio molto più vivibile sotto una chioma. Non è soltanto una sensazione estetica: l'albero modifica le condizioni di esposizione e il bilancio energetico dell'ambiente vicino.

L'ombra riduce parte dell'esposizione al calore, ma un progetto urbano deve considerare anche l'acqua disponibile. I [giardini della pioggia](/blog/giardini-pioggia-deflusso-tetti) affrontano il deflusso, mentre l'[impronta idrica](/blog/impronta-idrica-contesto) ricorda che il consumo va letto nel suo contesto.

Per questo considero il verde urbano una parte del progetto della città, non il riempitivo da aggiungere dove avanza spazio.

## L'ombra agisce prima del condizionatore

Una chioma può intercettare parte della radiazione solare che raggiungerebbe persone e superfici. L'evapotraspirazione contribuisce inoltre agli scambi di energia e acqua. Sono meccanismi diversi, con effetti che dipendono da specie, dimensioni e condizioni locali.

La temperatura dell'aria, quella delle superfici e l'esposizione radiativa delle persone non sono intercambiabili. Un solo numero misurato in un punto può non descrivere bene il comfort di chi cammina.

## Piantare è soltanto un passaggio

Per ottenere un beneficio nel tempo servono condizioni perché l'albero cresca: volume di suolo, disponibilità idrica, spazio per le radici e manutenzione coerente. Un progetto che conta soltanto quante piante vengono installate rischia di perdere la funzione che dovrebbe ottenere.

Guarderei anche la distribuzione. Ombreggiare un percorso pedonale usato ogni giorno può rispondere a un bisogno diverso rispetto a concentrare tutto il verde in un'area lontana dalle persone esposte.

## Misurare la funzione

In un confronto ipotetico annoterei orario, condizioni meteo e posizione delle misure, distinguendo aree ombreggiate ed esposte. Valuterei inoltre chi può accedere a quegli spazi e quando.

L'EEA include verde e soluzioni basate sulla natura fra gli strumenti per affrontare il raffrescamento urbano insieme alle caratteristiche degli edifici.

La domanda progettuale è quindi più concreta di «quanti alberi?»: quale ombra, per quali persone, in quali ore e con quali risorse per mantenerla? È così che un intervento decorativo può diventare un servizio durevole.

Per uno spazio pubblico utilizzato anche la sera, misurare i [lux effettivi sul percorso](/blog/illuminazione-esterna-lumen-lux) aiuta a confrontare la luce ricevuta nei punti di passaggio.

## Fonti

- [EEA — raffrescamento sostenibile degli edifici e contesto urbano](https://www.eea.europa.eu/en/analysis/publications/cooling-buildings-sustainably-in-europe-exploring-the-links-between-climate-change-mitigation-and-adaptation-and-their-social-impacts)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "allunaggio-paracadute-propulsione",
    title: "Perché sulla Luna il paracadute non ti aiuta",
    date: "2026-09-21",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🪂",
    excerpt: "Un paracadute funziona interagendo con un fluido. Aumenta la superficie che offre resistenza al moto nell'aria, trasformando una caduta rapida in una discesa più lenta nelle…",
    tags: ["Spazio", "Luna", "Propulsione"],
    content: `
Un paracadute funziona interagendo con un fluido. Aumenta la superficie che offre resistenza al moto nell'aria, trasformando una caduta rapida in una discesa più lenta nelle condizioni previste dal progetto.

Una discesa lunare non può sfruttare un paracadute come sulla Terra: [massa, peso e inerzia](/blog/luna-massa-peso-inerzia) aiutano a separare gravità e difficoltà di frenata. Le [finestre orbitali](/blog/finestre-lancio-luna-orbite) mostrano che la discesa arriva dopo vincoli già imposti alla traiettoria.

Sulla Luna manca un'atmosfera abbastanza densa da svolgere questo lavoro. È uno di quei dettagli ambientali che cambiano completamente l'architettura di una missione.

## Un'esosfera non è un cuscino d'aria

La Luna possiede un'esosfera estremamente tenue. Questa precisazione è importante scientificamente, ma non rende praticabile una normale frenata con ali o paracadute come sulla Terra.

ESA descrive quindi la propulsione come uno strumento necessario per frenare la discesa lunare. Il veicolo deve modificare attivamente la propria velocità, invece di affidare il rallentamento a un'atmosfera densa.

## Non si parte da una caduta verticale

Un mezzo in orbita ha anche una grande componente di velocità orizzontale. Per raggiungere il suolo in modo controllato occorre gestire il moto complessivo, non soltanto diminuire la distanza dalla superficie.

La scelta della traiettoria influenza il propellente necessario, il tempo disponibile e le condizioni con cui il lander osserva il terreno. Il punto di contatto finale arriva al termine di questa sequenza, non al posto della sequenza.

## L'ambiente entra nelle prove

In un progetto concettuale chiederei come si verificano navigazione, controllo della spinta e riconoscimento degli ostacoli. Poi guarderei cosa succede se una misura arriva in ritardo o il terreno differisce da quello previsto.

Non sono istruzioni per dimensionare un lander: sono domande sui requisiti da dimostrare. La soluzione reale dipende da massa, sensori, motori e profilo della missione.

È il motivo per cui copiare una soluzione terrestre può fallire anche quando il principio sembra semplice. Prima di scegliere il componente, bisogna verificare se nell'ambiente di destinazione esiste ancora il meccanismo fisico che lo fa funzionare.

## Fonti

- [ESA — discesa e risalita lunari](https://lunarexploration.esa.int/explore/technology/226?ia=291)
- [NASA — esosfera lunare](https://science.nasa.gov/moon/lunar-atmosphere/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "rails-find-each-batch-memoria",
    title: "Rails find_each e find_in_batches: import massivi senza saturare la memoria",
    date: "2026-09-18",
    updatedAt: "2026-11-11",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "📦",
    excerpt: "Come elaborare grandi cataloghi Rails a batch: memoria, cursori, record modificati durante il job, retry e checkpoint di ripartenza.",
    tags: ["Coding", "Rails", "Prestazioni"],
    content: `
Un ciclo che funziona con cento prodotti può diventare un problema quando il catalogo cresce. Il punto non è soltanto quanto tempo impiega: se istanzia tutti i record insieme, può consumare molta memoria prima ancora di completare il primo lavoro utile.

Elaborare a lotti limita le istanze in memoria, ma non rende automaticamente sicura una scrittura ripetuta: la [concorrenza e i vincoli di unicità](/blog/rails-unicita-database-concorrenza) richiedono controlli separati. Per leggere il lavoro SQL effettivo serve capire le [query di Active Record](/blog/rails-activerecord-le-basi).

Active Record mette a disposizione metodi di elaborazione a lotti proprio per evitare questo caricamento indiscriminato.

## Un lotto alla volta

Con find_each Rails recupera gruppi di record e li consegna al blocco uno per volta. Nell'esempio seguente Product e CatalogExporter sono componenti dimostrativi:

\`\`\`ruby
Product.where(active: true).find_each(batch_size: 500) do |product|
  CatalogExporter.call(product)
end
\`\`\`

Il valore 500 non è una raccomandazione universale. Va scelto osservando dimensione dei record, memoria, query e costo dell'elaborazione. Ridurre il lotto non risolve automaticamente un exporter che conserva tutti gli oggetti in un array.

## Attenzione a ordine e modifiche

La scansione a lotti usa un cursore e ha regole specifiche sull'ordinamento, che dipendono anche dalla versione di Rails. Non darei per scontato che un order applicato alla relation venga seguito come in una normale each.

Se altri processi modificano i dati durante la scansione, serve inoltre definire cosa debba rappresentare l'esportazione. Non è automaticamente una fotografia immutabile dell'intero catalogo.

## Memoria e recuperabilità sono problemi diversi

Se il processo si interrompe all'ultimo lotto, voglio sapere cosa accade al riavvio. Un identificativo di avanzamento, un filtro temporale coerente o un'operazione idempotente possono essere necessari secondo il flusso.

Misurerei anche record completati, errori e durata per lotto, evitando di registrare contenuti sensibili senza motivo.

find_each risolve un problema preciso: non istanziare tutto il risultato in una volta. Un'importazione affidabile nasce quando a quel meccanismo aggiungiamo confini chiari, gestione degli errori e una strategia di ripartenza verificata.


## Che cosa risolve davvero find_each

Quando carichi tutti i record con to_a o each dopo aver materializzato una relazione, la memoria può crescere in proporzione al catalogo. find_each e find_in_batches elaborano gruppi di record senza instanziare l'intero risultato nello stesso momento. Il primo produce un record per volta al chiamante, il secondo consegna un array per ogni batch. Entrambi richiedono comunque che ciascun gruppo venga letto dal database; non eliminano il costo della query.

~~~ruby
Product.where(active: true).find_each(batch_size: 500) do |product|
  # Elaborazione illustrativa: deve essere sicura se ripetuta.
  ProductExporter.call(product)
end
~~~

Lo snippet presuppone che ProductExporter sia una classe applicativa esistente. Non fornisce una politica di idempotenza, né garantisce che le righe viste rimangano immutate durante l'intera elaborazione.

## Concorrenza e cursori

Un batch usa un ordinamento basato su un cursore. Se il dataset viene modificato mentre il job procede, puoi incontrare risultati differenti da una fotografia immutabile del database. Scegli un cursore stabile e, quando necessario, definisci un confine temporale o di identificativo per il lavoro. Aggiornare proprio il campo usato come cursore può introdurre nuove condizioni di corsa.

Con più worker, suddividi il lavoro in intervalli disgiunti o usa una coda con identificativi dei record da processare. Non affidarti alla semplice creazione di due job identici per aumentare il throughput: potrebbero elaborare gli stessi elementi. La pagina del catalogo e la transazione commerciale sono due problemi diversi, da modellare separatamente.

## Ripartenza dopo un errore

Se il job si interrompe dopo aver esportato parte di un lotto, il prossimo tentativo può ripetere quegli elementi. Una strategia affidabile conserva un checkpoint solo dopo la persistenza dell'esito, mentre il destinatario protegge i duplicati. In altri flussi è sufficiente un upsert idempotente per identificativo esterno.

Misura righe elaborate, durata e memoria per batch, errori e record rimasti in sospeso. Un batch_size elevato riduce alcuni round trip ma aumenta l'uso di memoria; il valore corretto va misurato con dati realistici.

Il problema di [unicità sotto concorrenza](/blog/rails-unicita-database-concorrenza) riemerge quando più batch tentano di inserire lo stesso identificativo.

**Documentazione aggiuntiva**

- [Rails — Active Record Batches](https://api.rubyonrails.org/classes/ActiveRecord/Batches.html)
- [Rails — Active Record Querying](https://guides.rubyonrails.org/active_record_querying.html)

## Fonti

- [Rails — elaborazione a lotti](https://api.rubyonrails.org/classes/ActiveRecord/Batches.html)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "tolleranze-catena-dimensionale",
    title: "Tre pezzi corretti possono non entrare nello spazio previsto",
    date: "2026-09-16",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "🧩",
    excerpt: "Tre distanziali devono occupare insieme uno spazio di 30 millimetri. Ciascuno è indicato come 10 ± 0,2 mm. Il fornitore consegna pezzi conformi al disegno, eppure il…",
    tags: ["Ingegneria", "Misure", "Progettazione"],
    content: `
Tre distanziali devono occupare insieme uno spazio di 30 millimetri. Ciascuno è indicato come 10 ± 0,2 mm. Il fornitore consegna pezzi conformi al disegno, eppure il montaggio può non comportarsi come suggeriscono i valori nominali.

Una catena di tolleranze va confrontata con i limiti di funzionamento: [margine e budget di progetto](/blog/margine-progetto-budget-capacita) aiutano a esplicitare quanto spazio resta. L'[incertezza di misura](/blog/misure-incertezza-cifre-decimali) chiarisce perché una lettura con molte cifre non prova precisione reale.

Il motivo è che il sistema vede la combinazione delle dimensioni, non tre controlli di conformità separati.

## Fare il conto ai limiti

Nel nostro esempio, se tutti e tre i pezzi sono al limite superiore, la somma è 30,6 mm. Se sono al limite inferiore, è 29,4 mm. Il valore nominale di 30 mm è soltanto il centro dell'intervallo ottenuto con questa combinazione peggiore.

Il calcolo è intenzionalmente semplice: una catena lineare di tre lunghezze. Un assieme reale può includere giochi, deformazioni, geometrie e condizioni termiche che richiedono un modello più completo.

## Non sommare concetti diversi

Una tolleranza definisce un intervallo ammesso per una caratteristica. L'incertezza di misura riguarda invece ciò che possiamo attribuire al risultato di una misurazione. Non sono la stessa quantità, anche se entrambe influenzano come giudichiamo il pezzo.

Anche un approccio statistico richiede ipotesi dichiarate: distribuzioni, indipendenza ed eventuali correlazioni. Non sostituirei il caso peggiore con una formula più favorevole soltanto perché produce un numero piccolo.

## Progettare il collegamento

Prima di stringere tutte le tolleranze, chiederei quale dimensione funzionale deve essere garantita. Potrebbe essere più sensato introdurre una regolazione, cambiare il riferimento o ridurre il numero di elementi della catena.

Nelle integrazioni software ritrovo un principio simile: componenti singolarmente corretti possono essere incompatibili quando si incontrano. L'analogia riguarda l'interfaccia, non il metodo di calcolo.

Il controllo utile si fa quindi anche sull'assieme. Il fatto che ogni parte rispetti la propria specifica è necessario, ma non dimostra da solo che il risultato finale soddisfi il requisito.

## Fonti

- [NIST — incertezza e terminologia delle misure](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-d1-terminology)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "riciclo-raccolta-qualita-materiale",
    title: "Metterlo nel contenitore giusto è l’inizio del riciclo",
    date: "2026-09-14",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "♻️",
    excerpt: "Un imballaggio finisce nella raccolta differenziata e sparisce dalla nostra vista. È facile pensare che il suo percorso sia concluso. In realtà è appena entrato in una…",
    tags: ["Ambiente", "Materiali", "Riciclo"],
    content: `
Un imballaggio finisce nella raccolta differenziata e sparisce dalla nostra vista. È facile pensare che il suo percorso sia concluso. In realtà è appena entrato in una catena che deve selezionarlo, trattarlo e trovare un impiego per il materiale recuperato.

La qualità del materiale recuperato dipende da ciò che entra nel processo: il [fine vita dei RAEE](/blog/raee-elettronica-fine-vita) mostra un flusso con componenti molto diversi. La [riparabilità dei prodotti](/blog/riparabilita-progetto-prodotti) può ridurre la necessità stessa di trattamento.

Separare questi passaggi aiuta a capire perché «raccolto» e «riciclato» non siano la stessa cosa.

## Un processo con requisiti in ingresso

Un impianto riceve materiali con proprietà diverse. Oggetti estranei, combinazioni difficili da separare e contaminazioni possono ostacolare la selezione o ridurre la qualità dell'uscita.

È un problema che riconosco nelle integrazioni software: se due sistemi interpretano diversamente lo stesso campo, il fatto che il file sia arrivato non prova che il dato sia utilizzabile. L'analogia riguarda la qualità dell'ingresso, non l'equivalenza dei processi.

## Il simbolo non decide tutto

La riciclabilità di un materiale in certe condizioni non garantisce che ogni servizio locale accetti ogni oggetto fatto con quel materiale. Forma, composizione e filiera disponibile contano.

Per la pratica quotidiana userei le indicazioni aggiornate del gestore locale, senza dedurre la destinazione dal solo aspetto. Le regole operative di un territorio non si ricavano automaticamente da una guida generale internazionale.

## Guardare anche ciò che viene dopo

Per valutare un sistema mi interessano quantità raccolte, scarti di selezione e materiale effettivamente recuperato. Aggiungerei la qualità e la possibilità di sostituire materie prime in un nuovo utilizzo.

Il riciclo rimane utile, ma non cancella automaticamente le risorse impiegate per produrre l'oggetto. Prevenzione dei rifiuti, riuso e durata dei prodotti intervengono in punti diversi della catena.

Il contenitore giusto è una nostra responsabilità concreta. Per giudicare il risultato ambientale, però, dobbiamo seguire il materiale anche oltre il momento in cui il camion lo porta via.

## Fonti

- [EPA — fasi e benefici del riciclo](https://www.epa.gov/recycle/recycling-basics-and-benefits)
- [EEA — economia circolare](https://www.eea.europa.eu/en/topics/in-depth/circular-economy)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "punti-lagrange-equilibrio-instabile",
    title: "Lagrange L2: un buon posto dove stare non è un parcheggio immobile",
    date: "2026-09-11",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🛰️",
    excerpt: "I punti di Lagrange dipendono da una coppia di corpi. Intorno a L1 e L2 servono orbite e correzioni.",
    tags: ["Spazio", "Orbite"],
    content: `
Quando si sente parlare di un telescopio «a L2», viene naturale immaginare un oggetto fermo in un punto speciale. L'immagine è comoda, ma nasconde sia il movimento del sistema sia il lavoro necessario a mantenere la missione nella regione prevista.

Un punto di equilibrio nel modello non coincide sempre con una posizione che il veicolo mantiene senza controllo. La [navigazione fra posizione e orientamento](/blog/navigazione-spaziale-posizione-orientamento) serve anche a distinguere la stima dello stato dalle manovre, mentre le [finestre lunari](/blog/finestre-lancio-luna-orbite) riguardano trasferimenti diversi.

Prima domanda: L2 di quale coppia di corpi?

## Il riferimento conta

Nel modello del problema ristretto dei tre corpi, due masse principali orbitano e un terzo corpo molto meno massiccio non ne modifica significativamente il moto. I punti di Lagrange sono posizioni di equilibrio nel riferimento che ruota con le due masse.

Il sistema Sole–Terra e quello Terra–Luna hanno quindi punti distinti. Dire soltanto «L2» senza specificare il contesto può creare un equivoco enorme sulle distanze.

## Equilibrio non significa stabilità

L1, L2 e L3 sono instabili nel modello: una piccola perturbazione può far crescere lo scostamento. Le missioni nelle loro vicinanze impiegano correzioni di mantenimento e possono seguire orbite attorno alla regione del punto, anziché occupare una posizione immobile.

L4 e L5 hanno caratteristiche di stabilità differenti, sotto condizioni legate anche al rapporto fra le masse principali. Non estenderei quindi la stessa descrizione a tutti e cinque i punti.

## Perché scegliere quella regione

Webb opera vicino al punto L2 del sistema Sole–Terra. La geometria aiuta a mantenere Sole e Terra dalla stessa parte dello scudo termico e a organizzare le osservazioni, ma non elimina controllo e vincoli operativi.

La conseguenza che trovo interessante è questa: in ingegneria un ambiente favorevole non equivale a un ambiente che si gestisce da solo. Una regione orbitale può ridurre alcuni costi e contemporaneamente imporre attività di mantenimento.

Quando vedo un disegno con un satellite appoggiato su un puntino, lo leggo quindi come una mappa concettuale. Per capire il funzionamento reale servono riferimento, traiettoria e modalità di controllo.

## Fonti

- [NASA — punti di Lagrange](https://science.nasa.gov/solar-system/resources/faq/what-are-lagrange-points/)
- [NASA — orbita di Webb](https://science.nasa.gov/mission/webb/orbit/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "http-etag-cache-rivalidazione",
    seoDescription: "ETag permette al client di rivalidare una risorsa e ricevere una risposta 304 senza scaricarne di nuovo il corpo invariato.",
    title: "ETag: chiedere se è cambiato prima di scaricarlo di nuovo",
    date: "2026-09-09",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🏷️",
    excerpt: "Un browser possiede già una risorsa, ma non sa se la copia sia ancora utilizzabile. Deve scaricarla tutta ogni volta? Non necessariamente. Può chiedere al server se la…",
    tags: ["Coding", "HTTP", "Prestazioni"],
    content: `
Un browser possiede già una risorsa, ma non sa se la copia sia ancora utilizzabile. Deve scaricarla tutta ogni volta? Non necessariamente. Può chiedere al server se la rappresentazione che conosce è cambiata.

Un ETag è un identificatore di versione della rappresentazione, non un meccanismo per risolvere conflitti di stato React. La [gestione del caching HTTP](/blog/velocita-della-luce-ping-e-content-delivery-network) affronta durata e convalida delle risposte; il [prerendering React](/blog/react-prerender-html-metadati) riguarda invece il documento iniziale consegnato al browser.

ETag è uno dei meccanismi che rendono possibile questo dialogo.

## Una versione da confrontare

Il server associa alla rappresentazione un identificativo e lo invia nell'header ETag. Quando serve rivalidare, il client può restituirlo con If-None-Match.

\`\`\`http
GET /catalogo.json HTTP/1.1
Host: example.com
If-None-Match: "catalogo-v7"
\`\`\`

Se la rappresentazione coincide e le condizioni della richiesta sono soddisfatte, il server può rispondere 304 Not Modified, senza ritrasmettere il corpo. Il client usa allora la copia memorizzata secondo le regole della cache.

## no-cache non vuol dire non conservare

Cache-Control: no-cache permette la memorizzazione ma richiede una rivalidazione prima del riuso nei casi disciplinati dalla cache HTTP. no-store indica invece di non memorizzare la risposta.

La differenza è pratica. Un documento che deve essere controllato prima del riuso può beneficiare di un 304; vietarne la memorizzazione elimina quella possibilità. La navigazione nella cronologia e la back/forward cache hanno però regole proprie, quindi non tratterei questi header come un controllo universale dello stato del browser.

## Scegliere in base alla risorsa

Per un asset statico con nome contenente un hash del contenuto, una durata lunga può essere appropriata: quando cambia il file cambia anche l'URL. Per HTML aggiornabile mantenendo lo stesso indirizzo serve una politica diversa.

Nelle risposte personalizzate bisogna valutare inoltre chi può conservarle e quali varianti esistono. Copiare un header da un tutorial senza guardare autenticazione e cache condivise può creare problemi.

Il vantaggio di ETag è preciso: evitare di ritrasmettere un corpo invariato quando una rivalidazione è sufficiente. Non serve promettergli il compito di risolvere ogni problema di freschezza.

## Fonti

- [MDN — ETag](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/ETag)
- [MDN — cache HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "campionamento-aliasing-segnali",
    title: "Un campione al secondo può farti vedere un segnale che non esiste",
    date: "2026-09-07",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "〰️",
    excerpt: "Nei video una ruota può sembrare ferma o girare al contrario. Non è cambiata la meccanica: stiamo osservando il movimento attraverso una sequenza di immagini discrete. Fra…",
    tags: ["Ingegneria", "Segnali", "Audio"],
    content: `
Nei video una ruota può sembrare ferma o girare al contrario. Non è cambiata la meccanica: stiamo osservando il movimento attraverso una sequenza di immagini discrete. Fra un fotogramma e il successivo perdiamo informazioni.

Campionare un segnale significa scegliere quali informazioni sono osservabili. L'[incertezza nelle misure](/blog/misure-incertezza-cifre-decimali) aiuta a evitare una falsa precisione, mentre la [visualizzazione dello spettro con Web Audio](/blog/web-audio-analyser-visualizzare) mostra un'applicazione pratica del dominio delle frequenze.

È un modo intuitivo per avvicinarsi all'aliasing, un problema che riguarda audio, immagini e acquisizione di segnali.

## Punti identici, storie differenti

Se misuro una sinusoide soltanto in certi istanti, frequenze diverse possono produrre gli stessi campioni. Una volta raccolti quei punti, non posso scegliere la storia corretta senza ipotesi aggiuntive sul segnale.

Il teorema del campionamento dice che un segnale limitato in banda può essere ricostruito idealmente campionando a una frequenza superiore al doppio della sua frequenza massima. Le condizioni «limitato in banda» e «idealmente» fanno parte dell'enunciato.

## Il filtro viene prima della perdita

Nell'acquisizione reale serve gestire le componenti oltre la banda utile prima del campionamento, con un filtraggio anti-alias appropriato. Tentare di separarle dopo che si sono sovrapposte in frequenza non recupera automaticamente l'informazione originale.

È uno dei motivi per cui non basta scegliere una frequenza di campionamento sulla base del solo numero più alto che vogliamo mostrare a schermo.

## Un esempio per chi misura software

Immaginiamo un processo che alterna brevi picchi di attività e pause. Una lettura molto rada della CPU può cadere sempre nelle pause e suggerire un carico basso. Non sto applicando senza condizioni il teorema a una dashboard: il punto comune è che il metodo di osservazione limita ciò che possiamo concludere.

Prima di fidarmi di un grafico cerco quindi frequenza di acquisizione, aggregazione e filtri. La linea può essere pulita anche quando l'osservazione è insufficiente. Un dato ben disegnato non diventa, per questo, una rappresentazione completa del fenomeno.

## Fonti

- [MIT — campionamento e aliasing](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/resources/lecture-16-sampling/)
- [MIT — ricostruzione e aliasing](https://visionbook.mit.edu/sampling_and_aliasing.html)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "impronta-idrica-contesto",
    title: "Acqua virtuale: il numero di litri non racconta tutta la storia",
    date: "2026-09-04",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "💧",
    excerpt: "Origine dell’acqua, luogo e periodo cambiano il significato dell’impronta idrica. Una classifica senza contesto può ingannare.",
    tags: ["Ambiente", "Acqua", "Risorse"],
    content: `
Un prodotto può richiedere acqua molto prima di arrivare nelle nostre mani: coltivazione delle materie prime, trasformazione e altri passaggi della filiera. Il concetto di acqua virtuale aiuta a rendere visibile questa parte del consumo.

Un numero totale di litri è poco informativo senza sapere dove e quando l'acqua viene consumata. La [misura dello spreco alimentare](/blog/spreco-alimentare-misurare-prima) mostra un altro caso di denominatore e confini; i [giardini della pioggia](/blog/giardini-pioggia-deflusso-tetti) introducono l'uso locale delle precipitazioni.

Ma appena compare una classifica in litri mi viene da chiedere: quale acqua, dove e in quale periodo?

## Dietro il totale ci sono componenti diverse

Nella metodologia dell'impronta idrica si distinguono comunemente acqua verde, blu e grigia. La verde riguarda l'acqua piovana utilizzata nel processo produttivo; la blu le risorse superficiali e sotterranee consumate. La componente grigia è un indicatore del volume teorico necessario ad assimilare un carico inquinante entro criteri definiti.

Quest'ultima non va letta come una quantità fisicamente prelevata e versata nel prodotto. Le definizioni contano prima ancora del confronto numerico.

## Un litro non ha sempre lo stesso contesto

Un consumo in un bacino con disponibilità abbondante e uno durante una fase di scarsità non hanno necessariamente la stessa conseguenza ambientale. Provenienza e stagionalità aggiungono informazioni che il totale aggregato può nascondere.

Per questo non userei due numeri raccolti con metodi diversi per proclamare un vincitore assoluto fra prodotti. Controllerei unità, confini della filiera e luogo cui si riferiscono i dati.

## Rendere utile la misura

In un confronto ipotetico fra forniture dello stesso materiale, chiederei almeno la ripartizione delle componenti, il bacino interessato e l'anno dei dati. Poi valuterei la relazione con la disponibilità locale.

Il punto non è rendere impossibile ogni scelta. È evitare una semplificazione che perde proprio l'informazione necessaria per decidere.

L'impronta idrica è interessante quando ci porta a guardare oltre il rubinetto. Diventa molto meno utile se sostituisce una filiera complessa con un numero isolato da condividere senza leggerne la definizione.

## Fonti

- [Arpae — impronta idrica e sue componenti](https://www.arpae.it/it/temi-ambientali/sostenibilita/strumenti-di-sostenibilita/altri-strumenti/water-footprint)
- [USGS — scambi e impatti dell’acqua virtuale](https://www.usgs.gov/publications/trends-and-environmental-impacts-virtual-water-trade)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "radiazioni-luna-protezione-massa",
    title: "Radiazioni sulla Luna: la protezione entra nel bilancio di massa",
    date: "2026-09-02",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "☀️",
    excerpt: "Sulla Terra l'atmosfera e il campo magnetico contribuiscono alla protezione dall'ambiente spaziale. Quando ragioniamo su missioni oltre l'orbita bassa, non possiamo assumere…",
    tags: ["Spazio", "Luna", "Ingegneria"],
    content: `
Sulla Terra l'atmosfera e il campo magnetico contribuiscono alla protezione dall'ambiente spaziale. Quando ragioniamo su missioni oltre l'orbita bassa, non possiamo assumere che quelle condizioni ci seguano.

Progettare una schermatura significa bilanciare protezione e massa trasportata. Il [ghiaccio lunare come possibile risorsa](/blog/ghiaccio-lunare-risorsa-utilizzabile) aggiunge il problema della disponibilità locale; il [controllo termico di Orion](/blog/orion-controllo-termico-radiatori-vuoto) riguarda invece un'altra forma di energia da gestire.

Il tema delle radiazioni mostra bene quanto una scelta locale possa cambiare il progetto di un'intera missione.

## Non esiste un solo tipo di esposizione

Occorre distinguere fenomeni come gli eventi di particelle solari dal contributo dei raggi cosmici galattici. Cambiano caratteristiche, variabilità e strategie di mitigazione. Anche durata e profilo della missione influenzano la valutazione.

Per questo «quanto deve essere spesso lo scudo?» non ha una risposta universale ricavabile da una sola proprietà del materiale. Servono analisi specifiche dell'ambiente e della geometria del sistema.

## La massa fa parte del problema

NASA descrive, per Orion, strategie che sfruttano materiali già a bordo per aumentare la schermatura in una zona di riparo durante eventi solari. L'idea ingegneristica è usare una risorsa per più funzioni, invece di pensare soltanto ad aggiungere massa dedicata.

Ogni chilogrammo trasportato influenza infatti altre parti del progetto. Nel ragionamento complessivo bisogna tenere insieme protezione, struttura, propulsione e organizzazione degli spazi.

## Una mitigazione non è una garanzia assoluta

Da sviluppatore trovo familiare il principio: la protezione non coincide con un singolo componente acquistato alla fine. Dipende da architettura, misure, procedure e condizioni operative.

L'analogia si ferma qui; la dosimetria e la sicurezza di una missione richiedono competenze e modelli specifici. Non si possono dedurre prestazioni reali da un esempio divulgativo.

Quando leggo una proposta di permanenza lunare, cerco quindi il collegamento fra ambiente previsto e soluzione verificata. Un disegno con una parete spessa dice poco. Sapere quale esposizione considera, per quanto tempo e con quali limiti permette invece di iniziare una valutazione tecnica.

## Fonti

- [NASA — protezione dalle radiazioni alla Luna](https://science.nasa.gov/science-research/heliophysics/how-nasa-will-protect-astronauts-from-space-radiation-at-the-moon/)
- [NASA — tecnologie di Orion](https://www.nasa.gov/missions/artemis/orion/top-five-technologies-needed-for-a-spacecraft-to-survive-deep-space/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "transactional-outbox-invio-erp",
    title: "Transactional outbox Rails–ERP: invii affidabili e idempotenza",
    date: "2026-08-31",
    updatedAt: "2026-11-11",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "shopify-integrazioni",
    icon: "📤",
    excerpt: "Pattern transactional outbox per integrazioni Rails–ERP: commit atomico, pubblicazione asincrona, deduplicazione e osservabilità.",
    tags: ["Coding", "Database", "Integrazioni"],
    content: `
Salvo un ordine nel database e poi mando un messaggio al gestionale. Se il processo si arresta fra le due operazioni, l'ordine esiste ma il destinatario non lo sa. Invertire la sequenza sposta il problema: il messaggio potrebbe partire anche se il salvataggio fallisce.

L'outbox conserva l'intenzione d'invio, ma la consegna successiva può comunque fallire: la politica di [retry con backoff](/blog/retry-backoff-jitter-integrazioni) decide quando ritentare. Anche il destinatario deve proteggersi dagli eventi duplicati, come nel caso dell'[idempotenza degli ordini](/blog/webhook-idempotenza-ordini).

È il problema della doppia scrittura su sistemi distinti. Una transazione del database locale non si estende magicamente alla rete.

## Conservare dato e intenzione insieme

Il transactional outbox propone di salvare la modifica commerciale e un evento da inviare nella stessa transazione locale. Un processo separato legge l'outbox e prova a consegnare l'evento.

Schema dimostrativo, con modelli ipotetici nello stesso database:

\`\`\`ruby
Order.transaction do
  order = Order.create!(order_attributes)
  OutboxEvent.create!(
    event_type: 'order.created',
    aggregate_id: order.id,
    payload: { order_id: order.id }
  )
end
\`\`\`

Se il commit riesce, rimangono entrambi. Se fallisce, nessuno dei due deve essere considerato completato. Il worker deve poi poter ritrovare gli eventi non consegnati.

## Non promette una consegna unica

Il processo può inviare il messaggio e arrestarsi prima di registrare la conferma. Al riavvio potrebbe inviarlo ancora. Il destinatario deve quindi gestire i duplicati, per esempio attraverso un identificativo stabile dell'evento e un'elaborazione idempotente.

Anche concorrenza fra worker, ordine degli eventi e pulizia della tabella richiedono una scelta esplicita. Il frammento illustra il punto di atomicità, non implementa da solo tutto il protocollo.

## Rendere visibile il ritardo

Misurerei numero ed età degli eventi pendenti, oltre ai tentativi falliti. Un database pieno di intenzioni mai consegnate non è una sincronizzazione riuscita.

Mi piace l'outbox perché rende persistente un passaggio che altrimenti vive fra due righe di codice. Non cancella i guasti: crea le condizioni per recuperarli senza dover indovinare cosa il processo stesse facendo prima di fermarsi.


## Una transazione locale non include l'ERP

Se una transazione SQL modifica un ordine, non può garantire automaticamente che anche una chiamata HTTP remota vada a buon fine. L'outbox registra, nella stessa transazione locale, sia la modifica commerciale sia l'intenzione di inviare un evento. Un worker legge successivamente gli eventi pendenti. Questo evita la finestra in cui il database è aggiornato ma il programma si interrompe prima di registrare l'invio da effettuare.

Un modello minimo può includere event_id, aggregate_id, kind, payload, created_at, tentativi, next_attempt_at e stato. L'ID immutabile dell'evento permette al destinatario di riconoscere i tentativi ripetuti.

~~~ruby
# Esempio illustrativo: richiede modelli, tabelle e vincoli reali.
Order.transaction do
  order.save!
  OutboxEvent.create!(
    event_id: SecureRandom.uuid,
    aggregate_id: order.id,
    kind: "order.changed",
    payload: { order_id: order.id }
  )
end
~~~

Questo frammento mostra il confine atomico, non implementa da solo consegna, serializzazione, locking o retry.

## Quando la risposta si perde

Il worker invia l'evento, l'ERP lo applica, ma il processo si arresta prima di salvare l'esito locale. Alla ripartenza lo stesso evento può essere consegnato una seconda volta. Il modello è quindi almeno-una-volta, non esattamente-una-volta. La protezione decisiva è il riconoscimento dell'identificativo da parte del destinatario o un'altra regola di idempotenza sul dominio commerciale.

Un lock locale impedisce a due worker di processare contemporaneamente la stessa riga, ma non elimina la finestra tra l'effetto remoto e la registrazione del risultato. È utile misurare eventi pendenti, età del più vecchio, numero di tentativi e errori definitivi, distinguendo timeout da payload invalidi.

## Collegare outbox e riconciliazione

Un evento segnato come inviato non dimostra necessariamente che lo stato dell'ERP sia quello atteso. Quando il sistema remoto espone un identificativo o uno stato interrogabile, una [riconciliazione periodica](/blog/webhook-riconciliazione-sincronizzazione) può individuare divergenze residue.

**Documentazione aggiuntiva**

- [AWS — Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- [Rails — Transactions](https://api.rubyonrails.org/classes/ActiveRecord/Transactions/ClassMethods.html)

## Fonti

- [AWS — transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "legge-little-code-tempi-attesa",
    title: "La coda cresce? Conta anche il tempo che il lavoro passa dentro",
    date: "2026-08-28",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "🚦",
    excerpt: "La legge di Little collega lavoro in corso, throughput e tempo medio. Aggiungere processi non elimina ogni collo di bottiglia.",
    tags: ["Ingegneria", "Prestazioni"],
    content: `
Una coda contiene molti job e la tentazione è aumentare subito i worker. Prima mi farei una domanda più semplice: quanto lavoro entra, quanto ne esce e quanto tempo rimane nel sistema?

La legge di Little aiuta a collegare capacità, numero di richieste presenti e tempo di permanenza. I [percentili di latenza](/blog/latenza-percentili-media-p99) spiegano ciò che la sola media nasconde; il [budget di capacità](/blog/margine-progetto-budget-capacita) serve a valutare l'avvicinarsi alla saturazione.

La legge di Little collega proprio queste grandezze. In un sistema stabile, con confini e medie coerenti, il numero medio di elementi presenti è uguale al tasso medio di attraversamento moltiplicato per il tempo medio trascorso dentro: **L = λW**.

## Un conto con le unità

Immaginiamo un processo stabile che completa in media 12 job al minuto. Ogni job trascorre nel sistema, attesa compresa, una media di 5 minuti. Il lavoro medio in corso è 12 × 5 = 60 job.

Non significa che ogni fotografia della coda debba mostrare esattamente sessanta elementi. Stiamo collegando medie, non descrivendo tutti gli istanti del processo.

## Il confine cambia il significato

Se conto sia i job in attesa sia quelli in esecuzione, il tempo deve comprendere entrambi. Se misuro soltanto la fila prima del worker, devo usare il tempo di attesa in quella fila. Mischiare i due perimetri rende il conto fuorviante.

Anche l'ipotesi di stabilità conta. Una coda che cresce senza controllo perché gli arrivi superano stabilmente la capacità non si descrive assegnandole una media di equilibrio inventata.

## Dalla formula alla diagnosi

Se il tempo totale aumenta, distinguerei attesa, esecuzione e dipendenze esterne. Più worker possono ridurre l'attesa soltanto se la risorsa condivisa regge il carico aggiuntivo.

La relazione non sceglie la soluzione al posto nostro. Aiuta a controllare se numeri e ragionamento stanno insieme. Prima di discutere quanti processi avviare, preferisco avere una definizione leggibile di ciò che sto misurando: evita di ottimizzare una parte mentre il resto del lavoro continua ad accumularsi altrove.

## Fonti

- [MIT — modelli di coda e legge di Little](https://ocw.mit.edu/courses/15-763j-manufacturing-system-and-supply-chain-design-spring-2005/568c857501f6785e7b328a3cf3990705_reviw_of_que_mol.pdf)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "spreco-alimentare-misurare-prima",
    title: "Spreco alimentare: prima del consiglio, guarda cosa finisce nel cestino",
    date: "2026-08-26",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "🥕",
    excerpt: "«Bisogna sprecare meno cibo» è un obiettivo facile da condividere. Il problema operativo comincia dopo: stiamo comprando troppo, cucinando porzioni grandi o dimenticando…",
    tags: ["Ambiente", "Risorse", "Misure"],
    content: `
«Bisogna sprecare meno cibo» è un obiettivo facile da condividere. Il problema operativo comincia dopo: stiamo comprando troppo, cucinando porzioni grandi o dimenticando prodotti che avevamo già?

Misurare scarti e porzioni è una condizione per capire quale intervento funziona. L'[impronta idrica](/blog/impronta-idrica-contesto) aggiunge l'acqua incorporata nella produzione, mentre il [metodo LCA](/blog/lca-confini-unita-funzionale) chiarisce come delimitare un confronto ambientale.

Sono cause diverse. Dare a tutte lo stesso consiglio significa rischiare di non correggerne nessuna.

## Trasformare un'impressione in un dato

Il Food Waste Index di UNEP distingue ambiti come famiglie, ristorazione e vendita al dettaglio e dedica attenzione alla misurazione. Io ne ricavo un principio applicabile anche in piccolo: prima definire cosa osserviamo, poi confrontare i risultati.

Un diario dimostrativo potrebbe annotare alimento, quantità, motivo dello scarto e se la parte fosse commestibile. Separare bucce o altri scarti inevitabili dal cibo ancora utilizzabile evita di attribuire lo stesso significato a tutto il peso del cestino.

## Collegare il problema all'azione

Se ricorrono prodotti dimenticati, proverei a rendere visibili quelli da usare prima e a controllare le scorte prima della spesa. Se ricorrono porzioni avanzate, rivedrei le quantità preparate.

Queste sono ipotesi operative, non risultati di un esperimento personale. Per capire se aiutano occorre osservare un altro periodo comparabile, tenendo conto anche del numero di pasti e delle persone presenti.

## Non farsi ingannare dal totale

Due settimane possono avere lo stesso peso di scarti e raccontare storie differenti. In una si cucina di più; nell'altra si buttano prodotti interi. Un unico numero perde queste informazioni.

Non serve registrare per sempre ogni grammo. Basta una misura sufficientemente chiara da suggerire una modifica e verificare se sta andando nella direzione desiderata.

Mi interessa questo passaggio perché sostituisce un generico senso di colpa con una decisione concreta. Un sistema migliore di acquisto, conservazione e preparazione può rendere la scelta utile anche quella più semplice da ripetere.

## Fonti

- [UNEP — Food Waste Index Report 2024](https://www.unep.org/resources/publication/food-waste-index-report-2024)
- [UNEP — definizioni e misurazione](https://sdgs.unep.org/article/2a5-food-waste-index)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "polvere-lunare-progettazione",
    title: "La polvere lunare non è un problema da risolvere con una spazzata",
    date: "2026-08-24",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🌑",
    excerpt: "Una superficie grigia coperta di polvere può sembrare un ambiente semplice. Nessuna pioggia, nessun fango, nessuna vegetazione. Poi provi a immaginare una guarnizione, un…",
    tags: ["Spazio", "Luna", "Materiali"],
    content: `
Una superficie grigia coperta di polvere può sembrare un ambiente semplice. Nessuna pioggia, nessun fango, nessuna vegetazione. Poi provi a immaginare una guarnizione, un giunto o un tessuto che devono funzionare dopo ogni uscita.

La polvere lunare può alterare superfici e meccanismi: non basta valutarne il peso. Il problema si aggiunge alla [protezione dalle radiazioni](/blog/radiazioni-luna-protezione-massa) e alla possibile [estrazione di ghiaccio lunare](/blog/ghiaccio-lunare-risorsa-utilizzabile), che richiede attrezzature esposte all'ambiente.

La regolite lunare rende molto meno banale l'idea di lavorare sulla Luna per periodi prolungati.

## Non è sabbia levigata dall'acqua

La NASA descrive la polvere lunare come abrasiva, con particelle che non hanno subito gli stessi processi di erosione tipici di molti ambienti terrestri. Le proprietà elettrostatiche contribuiscono inoltre alla sua adesione alle superfici.

Questo significa che la polvere può diventare parte del comportamento del sistema: usura, contaminazione delle superfici e difficoltà di pulizia entrano nelle condizioni operative da considerare.

## Proteggere l'interfaccia

Se dovessi impostare uno schema concettuale, separerei tre problemi: evitare l'ingresso, tollerare la presenza e rimuovere il materiale depositato. Sono strategie complementari, con costi e limiti differenti.

Una copertura può proteggere una connessione, ma deve potersi aprire e richiudere. Un sistema di pulizia può funzionare su un pannello senza essere adatto a tutte le geometrie. Non darei per scontata una soluzione universale.

## Anche la prova deve essere rappresentativa

NASA studia tecniche come l'Electrodynamic Dust Shield, che usa campi elettrici per spostare particelle. La sua esistenza non elimina la necessità di verificare materiali, superfici e condizioni d'uso del singolo sistema.

Per valutare una proposta chiederei quante esposizioni sopporta, quale polvere viene usata nelle prove e quali prestazioni conserva dopo la pulizia. «Ha rimosso la polvere una volta» è un'evidenza diversa da «mantiene la funzione durante la missione».

Il dettaglio apparentemente secondario può decidere la disponibilità dell'intero mezzo. È una ragione in più per progettare manutenzione e ambiente insieme all'hardware, fin dall'inizio.

## Fonti

- [NASA — protezione dalla polvere lunare](https://www.nasa.gov/centers-and-facilities/kennedy/nasa-technology-helps-guard-against-lunar-dust/)
- [NASA — dimostrazione dello scudo elettrodinamico](https://www.nasa.gov/image-article/nasas-dust-shield-successfully-repels-lunar-regolith-on-moon/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "retry-backoff-jitter-integrazioni",
    title: "Retry: riprovare subito può essere il problema",
    date: "2026-08-21",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "shopify-integrazioni",
    icon: "⏳",
    excerpt: "Un servizio risponde lentamente. Cento client vanno in timeout e riprovano nello stesso istante. Il servizio, già in difficoltà, riceve un'altra ondata di lavoro. Ogni…",
    tags: ["Coding", "API", "Integrazioni"],
    content: `
Un servizio risponde lentamente. Cento client vanno in timeout e riprovano nello stesso istante. Il servizio, già in difficoltà, riceve un'altra ondata di lavoro. Ogni singolo client sta cercando di recuperare; tutti insieme peggiorano il guasto.

Riprovare una richiesta senza classificare l'errore può moltiplicare gli effetti. Un [outbox transazionale](/blog/transactional-outbox-invio-erp) conserva il lavoro ancora da inviare, mentre l'[idempotenza dei webhook](/blog/webhook-idempotenza-ordini) impedisce che due tentativi creino due ordini.

Un retry è una nuova richiesta, con un costo reale. Non è una parentesi gratuita attorno all'errore.

## Prima decidere se riprovare

Un errore temporaneo può meritare un nuovo tentativo. Un payload non valido, invece, non diventa corretto aspettando. Prima distinguerei le categorie di errore previste dall'API e rispetterei le sue indicazioni, compreso Retry-After quando pertinente.

Per un'operazione con effetti esterni c'è un'altra domanda: il timeout significa davvero che non è stata eseguita? Potrebbe essere andata a buon fine mentre si perdeva soltanto la risposta. Senza idempotenza un retry può duplicare l'effetto.

## Distribuire i tentativi nel tempo

Il backoff aumenta l'attesa fra i tentativi. Il jitter aggiunge una componente casuale per evitare che tutti ripartano insieme. AWS descrive entrambi come strumenti per contenere le conseguenze dei guasti temporanei.

Un esempio di sola attesa, da usare dentro una politica con tentativi limitati:

\`\`\`javascript
const capMs = Math.min(30_000, 500 * 2 ** attempt);
const delayMs = Math.random() * capMs;
await new Promise(resolve => setTimeout(resolve, delayMs));
\`\`\`

Qui attempt è un intero non negativo. Il frammento non decide quali errori ritentare, non applica una scadenza complessiva e non rende idempotente l'operazione: quelle sono responsabilità separate.

## Il recupero deve avere una fine

Imposterei timeout della singola chiamata, numero massimo di tentativi e durata massima dell'intera operazione. Eviterei anche politiche indipendenti a ogni livello dello stack: i tentativi possono moltiplicarsi.

Quando esaurisco il budget, salvo uno stato recuperabile e rendo visibile il problema. Un'integrazione affidabile sa riprovare, ma sa anche quando smettere di martellare il sistema da cui dipende.

## Fonti

- [AWS Builders’ Library — timeout, retry e jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "feedback-controllo-ritardi-oscillazioni",
    title: "Il termostato e il deploy: correggere troppo può far oscillare il sistema",
    date: "2026-08-19",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "🌡️",
    excerpt: "La stanza sembra fredda, quindi alzi molto il riscaldamento. Dopo poco non percepisci ancora il cambiamento e lo alzi di nuovo. Quando il calore arriva, la temperatura…",
    tags: ["Ingegneria", "Controllo"],
    content: `
La stanza sembra fredda, quindi alzi molto il riscaldamento. Dopo poco non percepisci ancora il cambiamento e lo alzi di nuovo. Quando il calore arriva, la temperatura supera quella desiderata. Allora spegni tutto e ricominci il ciclo.

Un regolatore che agisce su misure ritardate può sovracorreggere e generare oscillazioni. La [legge di Little](/blog/legge-little-code-tempi-attesa) descrive un altro effetto di capacità e attesa, mentre il [margine di progetto](/blog/margine-progetto-budget-capacita) rende esplicita la distanza dalle condizioni limite.

È un esempio intuitivo del perché un controllo basato sul feedback deve considerare anche i tempi del sistema.

## Il valore misurato racconta il passato

In un controllo ad anello chiuso confrontiamo una misura con un obiettivo e usiamo la differenza per scegliere un'azione. Ma misura, attuatore e processo possono introdurre ritardi e inerzia.

Correggere energicamente uno scostamento che sta già scomparendo può produrre una sovracorrezione. Le dispense sul controllo della temperatura dell'Università di Exeter mostrano anche come un termine integrale possa accumularsi e contribuire al superamento dell'obiettivo.

## Un'analogia operativa, con i suoi limiti

Penso a una coda di job che cresce. Aumentare i worker sembra sensato, ma se il vincolo è il database, più processi possono aumentare la contesa. Quando la nuova configurazione produce effetti, abbiamo magari già effettuato altre tre modifiche.

Non sto dicendo che una coda e un impianto termico abbiano la stessa dinamica. L'analogia utile è più circoscritta: prima di un'altra correzione devo sapere quale risposta aspettarmi e con quale ritardo.

## Osservare una modifica alla volta

In un esperimento controllato annoterei istante dell'intervento, variabile modificata e segnali da seguire. Aspetterei una finestra coerente con il processo, senza scambiarla per un tempo universale.

Se cambio insieme concorrenza, query e limiti di memoria, un miglioramento finale mi dice poco su cosa abbia funzionato. Il feedback richiede una relazione leggibile fra azione e risposta.

Correggere rapidamente è utile quando la rapidità è compatibile con ciò che stiamo controllando. Altrimenti rischia di diventare soltanto un modo più veloce di inseguire le oscillazioni.

Se l’oscillazione osservata è meccanica, il caso di [risonanza di un supporto rigido](/blog/risonanza-meccanica-rigidita-supporto) mostra come la rigidezza possa amplificare lo spostamento.

## Fonti

- [Università di Exeter — feedback e controllo della temperatura](https://newton.ex.ac.uk/teaching/CDHW/Feedback/PracticalMatters.html)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "elettricita-intensita-carbonica",
    title: "Intensità carbonica dell’elettricità per kWh",
    updatedAt: "2026-11-26",
    seoTitle: "Intensità carbonica dell’elettricità per kWh",
    seoDescription: "Calcola le emissioni da kWh e g CO₂e/kWh. Scegli un fattore coerente con luogo, orario e tipo di consumo.",
    date: "2026-08-17",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "🌍",
    excerpt: "Calcola le emissioni da kWh e g CO₂e/kWh. Scegli un fattore coerente con luogo, orario e tipo di consumo.",
    tags: ["Ambiente", "Energia", "Misure"],
    content: `
Due elaborazioni consumano la stessa energia elettrica. Possiamo concludere che abbiano anche le stesse emissioni associate? Non senza sapere con quali dati stiamo facendo il conto.

Le emissioni associate a un kWh possono cambiare in funzione del momento e del mix di produzione. Per interpretare correttamente il calcolo bisogna prima distinguere [potenza ed energia](/blog/kw-kwh-potenza-energia) e considerare la [flessibilità della domanda](/blog/rete-elettrica-flessibilita-domanda).

Il consumo in kWh descrive una quantità di energia. L'intensità delle emissioni associa a ogni unità di elettricità una quantità di gas serra, espressa per esempio in grammi di CO₂ equivalente per kWh.

## Che cos’è l’intensità carbonica dell’energia elettrica?

È la quantità di emissioni di gas serra associata a un’unità di elettricità entro un perimetro definito. Un valore di 250 g CO₂e/kWh significa che a ogni kWh il fattore attribuisce 250 grammi di CO₂ equivalente. Per stimare le emissioni, moltiplica i kWh misurati per il fattore e dividi per 1.000 per ottenere chilogrammi. Se la fonte pubblica g CO₂ invece di g CO₂e, conserva quella dicitura e verifica quali gas rientrano nella misura.

## Il prodotto è semplice, il dato meno

In un esempio puramente didattico, 10 kWh moltiplicati per 100 g CO₂e/kWh danno 1 kg CO₂e. Con un fattore di 400 g, il risultato è 4 kg. Non sono valori attribuiti a un paese o a un fornitore: servono a mostrare il ruolo del fattore.

L'Agenzia europea dell'ambiente pubblica un indicatore sull'intensità delle emissioni della generazione elettrica. Per usarlo occorre leggere anche metodologia, periodo e perimetro.

## Una media non descrive ogni ora

Un dato annuale è utile per alcuni confronti, ma non permette da solo di dichiarare quale fosse il valore di una specifica ora. Anche generazione nazionale e consumo elettrico hanno confini differenti quando entrano in gioco gli scambi fra paesi.

E una stima delle emissioni operative non coincide automaticamente con una valutazione dell'intero ciclo di vita di impianti e apparecchiature. Cambiare confine senza dirlo può rendere incomparabili due risultati apparentemente identici.

## Come leggere un numero ambientale

Quando incontro una stima controllo energia misurata, origine del fattore e anno di riferimento. Poi cerco le esclusioni: cosa è stato contato e cosa è rimasto fuori?

Non serve trasformare ogni attività quotidiana in un modello complesso. Serve evitare che una cifra molto precisa nasconda ipotesi vaghe. Il conto diventa utile quando posso ripeterlo con gli stessi dati e capire quali condizioni lo farebbero cambiare.

## Calcola le emissioni con letture orarie

Supponi che una ricarica consumi 2 kWh in un’ora a 150 g CO₂e/kWh e 6 kWh nell’ora successiva a 450 g CO₂e/kWh. Somma 300 e 2.700 grammi. Le emissioni attribuite sono 3 kg e l’intensità ponderata è 375 g CO₂e/kWh. La media aritmetica dei due fattori darebbe 300, ignorando che la seconda ora pesa tre volte tanto. In un foglio di calcolo tieni una riga per intervallo e somma i prodotti tra energia e fattore.

## Scegli il fattore in base alla domanda

Per una stima annua con la sola bolletta puoi partire da un fattore medio annuo coerente con quel consumo. Per confrontare due orari di ricarica servono invece kWh e fattori allineati sullo stesso intervallo e sulla stessa area. Se vuoi stimare quanto cambiano le emissioni del sistema spostando il carico, ti serve un’analisi marginale o uno scenario che modelli quali impianti cambiano produzione. Una media oraria può servire per attribuire emissioni al consumo, ma da sola non identifica la centrale che risponde al carico aggiuntivo.

## Fonti

- [EEA — intensità delle emissioni della generazione elettrica](https://www.eea.europa.eu/en/analysis/indicators/greenhouse-gas-emission-intensity-of-1)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "ghiaccio-lunare-risorsa-utilizzabile",
    title: "Ghiaccio sulla Luna: trovare una risorsa non significa poterla usare",
    date: "2026-08-14",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🧊",
    excerpt: "«Sulla Luna c'è acqua» è una notizia affascinante. Il passaggio successivo, però, non è automaticamente «allora possiamo rifornirci lì». Fra riconoscere una risorsa e…",
    tags: ["Spazio", "Luna", "Risorse"],
    content: `
«Sulla Luna c'è acqua» è una notizia affascinante. Il passaggio successivo, però, non è automaticamente «allora possiamo rifornirci lì». Fra riconoscere una risorsa e trasformarla in un servizio affidabile c'è un intero problema ingegneristico.

Individuare un deposito non significa aver già ottenuto acqua utilizzabile. La [polvere lunare e i vincoli di progettazione](/blog/polvere-lunare-progettazione) possono complicare l'estrazione; la [schermatura dalle radiazioni](/blog/radiazioni-luna-protezione-massa) introduce un possibile utilizzo alternativo delle risorse.

È la parte che trovo più interessante quando si parla di esplorazione e permanenza lunare.

## Prima capire dove e in quale forma

Le osservazioni hanno mostrato acqua e ghiaccio lunari in condizioni differenti. Alcune regioni polari permanentemente in ombra offrono temperature molto basse, favorevoli alla conservazione del ghiaccio. Questo non equivale a immaginare un lago sotterraneo facile da raggiungere.

Contano distribuzione, concentrazione, profondità e proprietà del materiale che contiene l'acqua. Una rilevazione scientifica e una mappa utile a un impianto di estrazione rispondono a domande diverse.

## L'ombra è anche un vincolo

Un luogo freddo e buio può conservare una risorsa e, contemporaneamente, rendere complicate alimentazione, comunicazioni e operazioni dei mezzi. L'ambiente favorevole al deposito non è necessariamente favorevole all'attrezzatura.

In uno schema ipotetico distinguerei ricerca del deposito, raccolta del materiale, separazione dell'acqua, trattamento e stoccaggio. Ogni passaggio richiede energia e introduce perdite o manutenzione. Non basta dimostrare che il primo sia possibile per considerare risolta l'intera catena.

## La domanda è quanta ne ottieni davvero

Per valutare un processo vorrei conoscere la quantità recuperata per unità di materiale trattato e per energia utilizzata, oltre alla continuità operativa. Senza questi dati è difficile confrontare alternative.

Non sto attribuendo prestazioni a un impianto esistente: è il tipo di verifica che chiederei a qualunque proposta di utilizzo della risorsa.

La scoperta apre una possibilità. Il progetto deve poi mostrare come mantenerla disponibile nel tempo. È lì che una risorsa naturale comincia a diventare un'infrastruttura.

Per alimentare un impianto vicino a un deposito in ombra, bisogna conoscere anche [durata dell’ombra e disponibilità di energia al polo sud](/blog/polo-sud-lunare-ombre-energia-solare).

## Fonti

- [NASA — fatti e acqua lunare](https://science.nasa.gov/moon/facts/)
- [NASA — ambiente termico della Luna](https://science.nasa.gov/moon/weather-on-the-moon/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "rails-unicita-database-concorrenza",
    title: "Rails validates uniqueness e concorrenza: vincoli unici nel database",
    date: "2026-08-12",
    updatedAt: "2026-11-11",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🔐",
    excerpt: "Perché validates uniqueness non basta con due richieste simultanee; vincoli SQL, chiavi composte e test concorrenti in Rails.",
    tags: ["Coding", "Rails", "Database"],
    content: `
Due processi cercano lo stesso codice esterno. Nessuno dei due lo trova, quindi entrambi provano a creare il record. Se la protezione è soltanto una ricerca prima del salvataggio, tutti e due possono aver ragione nello stesso momento.

La validazione applicativa migliora il messaggio d'errore, ma il [vincolo di unicità del database](/blog/rails-validazioni-dati-puliti) protegge anche dalle richieste simultanee. Nelle [elaborazioni Rails a lotti](/blog/rails-find-each-batch-memoria) la differenza conta quando più worker incontrano lo stesso identificativo.

È il limite della validazione di unicità a livello applicativo: il controllo e la scrittura non diventano automaticamente un'unica operazione indivisibile.

## Il vincolo vive nel database

In Rails terrei la validazione per dare un errore leggibile, ma aggiungerei anche un indice univoco coerente con l'identità del dato. In una tabella ipotetica di ordini importati, il codice può essere unico dentro un negozio senza esserlo globalmente.

\`\`\`ruby
# Nel modello ImportedOrder
validates :external_id, presence: true,
  uniqueness: { scope: :shop_id }

# Dentro la migrazione
add_index :imported_orders,
  [:shop_id, :external_id],
  unique: true
\`\`\`

Prima di applicare la migrazione controllerei duplicati esistenti e valori nulli. L'indice non decide da solo quali campi siano obbligatori: i vincoli NOT NULL vanno progettati separatamente quando necessari.

## Gestire la collisione prevista

Sotto concorrenza il database può rifiutare l'inserimento e Rails può sollevare ActiveRecord::RecordNotUnique. Non trasformerei automaticamente questa eccezione in un errore generico né la ignorerei.

Il comportamento dipende dall'operazione. Per un'importazione idempotente potrei recuperare il record già presente e verificare che corrisponda all'oggetto atteso. Per una creazione interattiva potrebbe essere giusto chiedere un valore diverso. Se c'è una transazione, il recupero deve rispettarne lo stato e le regole dell'adapter.

## Provare il caso difficile

Un test sequenziale con due create controlla solo una parte della storia. Il caso interessante sono due connessioni che tentano contemporaneamente lo stesso inserimento.

L'obiettivo è che l'invariante resti vero: una sola identità commerciale, anche quando il codice viene eseguito da più worker. Il messaggio applicativo aiuta le persone; il vincolo protegge il sistema.


## Due richieste, un solo identificativo

Immagina due worker che ricevono lo stesso ordine esterno. Entrambi verificano che il record non esista: senza un vincolo sul database, potrebbero creare due righe. validates uniqueness fornisce un messaggio applicativo utile, ma esegue una verifica separata dalla scrittura e non elimina la race condition.

Quando il requisito è «un ordine esterno per negozio», la chiave reale potrebbe essere composta da shop_id ed external_id. Un indice univoco sulla sola external_id potrebbe invece impedire a due negozi diversi di usare identificativi legittimamente uguali.

~~~ruby
# Esempio di migrazione per un dominio con identità composta.
add_index :external_orders,
  [:shop_id, :external_id],
  unique: true,
  name: "idx_external_orders_on_shop_and_external_id"
~~~

Questo frammento presume che esista la tabella, che le colonne abbiano i tipi adeguati e che i dati correnti rispettino già l'unicità. Prima di aggiungere l'indice a una tabella popolata devi rilevare e risolvere i duplicati.

## Creare o recuperare in modo coerente

create_or_find_by può essere una scelta appropriata quando il database possiede davvero il vincolo richiesto. Non usarlo come garanzia universale: la creazione può fallire per altri motivi e l'operazione deve essere compatibile con la transazione e con la semantica del record. Una violazione di unicità può essere recuperabile; una collisione fra payload discordanti deve invece essere investigata.

Valuta anche normalizzazione e confronto case-insensitive. Se «ABC» e «abc» rappresentano la stessa identità, un indice binario tradizionale potrebbe non esprimere correttamente il requisito. La scelta dell'indice deve corrispondere alle regole di business.

## Un test che prova la concorrenza

Il test interessante usa due connessioni che tentano lo stesso inserimento prima che una delle due possa osservare l'esito dell'altra. L'invariante è una sola riga con quella chiave, indipendentemente da quale richiesta abbia prevalso. Verifica inoltre la risposta applicativa del processo perdente e l'assenza di effetti remoti duplicati.

Per i grandi import il [batching Rails](/blog/rails-find-each-batch-memoria) limita la memoria, ma non sostituisce questo vincolo: i due problemi devono essere protetti separatamente.

**Documentazione aggiuntiva**

- [Rails Guides — Active Record Validations](https://guides.rubyonrails.org/active_record_validations.html)
- [Rails Guides — Active Record Querying](https://guides.rubyonrails.org/active_record_querying.html)

## Fonti

- [Rails — validazioni e unicità](https://api.rubyonrails.org/classes/ActiveRecord/Validations/ClassMethods.html)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "margine-progetto-budget-capacita",
    title: "Se il progetto usa già il 100%, il margine è finito",
    date: "2026-08-10",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "📐",
    excerpt: "Un sistema ha un limite di memoria di 1 GB. Durante una prova ne usa 990 MB e qualcuno conclude: «Ci stiamo dentro». Formalmente è vero in quella prova. Progettualmente…",
    tags: ["Ingegneria", "Progettazione"],
    content: `
Un sistema ha un limite di memoria di 1 GB. Durante una prova ne usa 990 MB e qualcuno conclude: «Ci stiamo dentro». Formalmente è vero in quella prova. Progettualmente, però, restano dieci megabyte per tutto ciò che non abbiamo ancora osservato.

Il margine di una risorsa va confrontato con la variabilità delle richieste e degli errori di misura. Le [catene di tolleranza](/blog/tolleranze-catena-dimensionale) mostrano un caso fisico, mentre [feedback e ritardi](/blog/feedback-controllo-ritardi-oscillazioni) mostrano perché il limite operativo può essere dinamico.

Per questo mi interessa il margine: la distanza dichiarata fra una risorsa disponibile e quella prevista o misurata nelle condizioni considerate.

## Scrivere anche il denominatore

Nel nostro esempio semplificato restano 10 MB, cioè l'1% del limite. Se un altro team esprime il margine rispetto al consumo anziché alla capacità disponibile, ottiene una percentuale diversa. Senza definire il calcolo, persino due numeri corretti possono creare confusione.

Il Systems Engineering Handbook della NASA descrive i margini come riserve rispetto a incertezze e rischi in parametri quali massa, potenza e memoria. Non sono una risorsa immaginaria da aggiungere quando qualcosa va storto.

## Il budget deve avere condizioni

Per un processo software distinguerei almeno avvio, funzionamento ordinario e picco rappresentativo. Un file grande, più richieste concorrenti o una cache in riempimento possono cambiare il fabbisogno.

Annoterei limite, scenario, misura e riserva residua. Poi stabilirei cosa fare quando il margine si riduce: ottimizzare, limitare la concorrenza, cambiare una configurazione o rivedere un requisito.

## Nessuna percentuale magica

Non esiste un valore universale valido per ogni progetto. La riserva necessaria dipende da variabilità, conseguenze del superamento e possibilità di recupero. Un esempio numerico non sostituisce un dimensionamento reale.

La domanda utile non è «abbiamo ancora spazio?», ma «quanto spazio resta nelle condizioni che dobbiamo sostenere, e quanto sono attendibili le stime?». Un progetto che risponde a questa domanda permette decisioni; uno che si limita a non superare il limite vive di speranza.

## Fonti

- [NASA — definizione di margine](https://www.nasa.gov/reference/system-engineering-handbook-appendix/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "kw-kwh-potenza-energia",
    title: "kW e kWh a confronto con esempi di consumo",
    updatedAt: "2026-11-26",
    seoTitle: "kW e kWh a confronto con esempi di consumo",
    seoDescription: "Calcola il consumo in kWh partendo da kW e ore. Leggi la bolletta e confronta apparecchi che cambiano potenza durante il ciclo.",
    date: "2026-08-07",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "⚡",
    excerpt: "Calcola il consumo in kWh partendo da kW e ore. Leggi la bolletta e confronta apparecchi che cambiano potenza durante il ciclo.",
    tags: ["Ambiente", "Energia"],
    content: `
«Questo apparecchio consuma 800 watt all'ora». È una frase che si sente spesso, ma mescola grandezze diverse. Per capire un consumo non basta leggere una potenza: serve sapere anche per quanto tempo viene assorbita.

Un carico da molti kW non consuma necessariamente molti kWh se dura poco. Il problema diventa concreto quando si considera la [flessibilità della rete elettrica](/blog/rete-elettrica-flessibilita-domanda) e il modo in cui cambia l'[intensità carbonica dell'elettricità](/blog/elettricita-intensita-carbonica).

Separare kW e kWh permette di ragionare meglio su elettrodomestici, computer e batterie.

## Il ritmo e il totale

Il watt è un'unità di potenza, cioè di energia trasferita nell'unità di tempo. Un kilowatt vale mille watt. Il kilowattora misura invece energia: è quella associata a una potenza costante di un kilowatt mantenuta per un'ora.

Prendiamo un carico ipotetico costante da 800 W acceso per tre ore. Il conto è 0,8 kW × 3 h = 2,4 kWh. Qui «costante» è una condizione del problema, non un dettaglio da saltare.

## La targa non è una registrazione

Un apparecchio può modulare, alternare fasi attive e pause oppure assorbire una potenza diversa in base all'uso. Il valore nominale non descrive automaticamente tutto il suo funzionamento.

Per un dispositivo con assorbimento variabile, l'energia totale si ottiene accumulando la potenza nel tempo. Un misuratore adatto può fornire quel totale; un singolo valore istantaneo racconta soltanto un momento.

## Confrontare la stessa attività

Se due computer hanno potenze diverse, non deduco il consumo di un'elaborazione guardando soltanto i watt. Mi interessa anche quanto tempo impiegano a completarla e in quali condizioni sono stati misurati.

Lo stesso vale per una batteria: la capacità energetica in Wh e la potenza erogabile rispondono a domande diverse. Una indica quanta energia può fornire nelle condizioni specificate, l'altra quanto rapidamente.

Prima di fare qualunque confronto controllo quindi tre cose: unità, durata e lavoro svolto. È meno spettacolare di uno slogan sul risparmio, ma rende il numero finalmente utilizzabile.

## Leggi potenza e consumo nella stessa bolletta

Se trovi 3 kW di potenza impegnata e 240 kWh di consumo, il primo dato riguarda la potenza contrattuale e il secondo l’energia registrata nel periodo. Per ottenere la potenza media, dividi l’energia per le ore. In 30 giorni, 240 kWh divisi per 720 ore danno circa 0,33 kW. Quella media comprende la notte e i momenti in cui gli apparecchi sono spenti. Una punta mentre forno e lavatrice sono attivi può quindi risultare molto più alta.

## Calcola il consumo di un ciclo a due fasi

Un apparecchio ipotetico assorbe 2 kW per 15 minuti e poi 0,4 kW per 45 minuti. Converti i minuti in ore e moltiplica fase per fase. Ottieni 0,5 kWh nel primo tratto e 0,3 nel secondo. In totale sono 0,8 kWh. Se la quota variabile ipotetica è 0,25 € per kWh, quel ciclo vale 0,20 € per la componente considerata. Per una stima ripetibile, annota quali voci tariffarie hai incluso e usa il prezzo della fascia in cui hai consumato, quando varia.

Puoi verificare il calcolo confrontando due letture cumulative di un misuratore prima e dopo lo stesso ciclo. Per un apparecchio che parte da freddo, confronta prove con temperatura iniziale e programma paragonabili. Una schermata del misuratore con un valore in watt descrive solo la potenza di quell’istante.

## Fonti

- [EIA — misurare l’elettricità](https://www.eia.gov/energyexplained/electricity/measuring-electricity.php)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "luna-latenza-comunicazioni",
    title: "Parlare con la Luna: quel secondo che il software non può togliere",
    date: "2026-08-05",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "📡",
    excerpt: "Quando una videochiamata risponde in ritardo pensiamo subito alla connessione. Ma fra Terra e Luna una parte dell'attesa esiste anche immaginando apparati perfetti. Il…",
    tags: ["Spazio", "Comunicazioni"],
    content: `
Quando una videochiamata risponde in ritardo pensiamo subito alla connessione. Ma fra Terra e Luna una parte dell'attesa esiste anche immaginando apparati perfetti. Il segnale deve attraversare lo spazio, e non può farlo istantaneamente.

Anche una piccola richiesta di controllo richiede un tempo di propagazione non eliminabile con software più veloce. La [Deep Space Network](/blog/deep-space-network-collegamento) mostra come l'infrastruttura gestisca il collegamento; la [navigazione di un veicolo](/blog/navigazione-spaziale-posizione-orientamento) deve prevedere autonomia locale.

La latenza è un buon punto d'incontro fra fisica e progettazione del software.

## Andata e ritorno sono due viaggi

Alla distanza media Terra–Luna la propagazione della luce richiede circa 1,3 secondi in una direzione. Il valore cambia con la distanza. Una domanda seguita da una risposta richiede quindi circa 2,6 secondi di sola propagazione, prima di aggiungere elaborazione, trasmissione e altri ritardi.

È una stima fisica, non la promessa di un tempo di risposta operativo. Una rete reale deve gestire anche visibilità delle antenne, disponibilità del collegamento e protocolli.

## Più banda non significa meno distanza

Immagino il trasferimento di una fotografia. Aumentare il bitrate riduce il tempo necessario a immettere tutti i suoi bit sul collegamento. Non elimina il tempo che il primo bit impiega ad attraversare lo spazio.

Questo distingue la capacità del canale dalla latenza. Sono entrambe importanti, ma risolvono problemi diversi: una strada con più corsie non accorcia automaticamente il percorso.

## Progettare intorno all'attesa

In uno scenario ipotetico di controllo remoto eviterei un'interfaccia che richiede una conferma terrestre per ogni microazione. Preferirei comandi di livello più alto, stato chiaramente datato e procedure locali per gestire gli eventi previsti.

È una conseguenza progettuale del ritardo, non una descrizione delle procedure di una missione specifica. Per capire quelle servono i documenti del relativo sistema.

Il limite fisico resta. Il buon progetto decide cosa fare durante l'attesa, quali informazioni rendere visibili e quali operazioni possono procedere senza un dialogo continuo con chi è dall'altra parte.

Il percorso inverso del calcolo, dal tempo misurato alla distanza, è l’oggetto della [telemetria laser lunare](/blog/luna-distanza-laser-retroriflettori).

## Fonti

- [ESA — comunicazione oltre l’orbita bassa](https://nebula.esa.int/4000136202)
- [NASA — tempo di viaggio della luce](https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-does-webb-see-back-in-time/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "fetch-abortcontroller-risposte-obsolete",
    title: "Fetch e AbortController: evitare risultati obsoleti in React",
    date: "2026-08-03",
    updatedAt: "2026-11-11",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "⏹️",
    excerpt: "Gestire ricerche asincrone React con AbortController, cleanup degli Effect, response.ok e stato di caricamento coerente.",
    tags: ["Coding", "JavaScript", "Browser"],
    content: `
Scrivi «Roma», poi correggi subito in «Romania». La seconda ricerca termina prima della prima. Per un istante vedi il risultato giusto, poi la risposta più lenta lo sovrascrive. Il server non ha necessariamente sbagliato: il frontend ha confuso l'ordine di arrivo con l'intenzione più recente.

Annullare una richiesta non garantisce da solo che ogni callback venga ignorata: per questo il codice deve identificare l'operazione corrente. Il confronto con [debounce e throttle](/blog/javascript-debounce-throttle) distingue la riduzione del numero di richieste dalla correttezza delle risposte; la [Fetch API](/blog/javascript-fetch-api) chiarisce come trattare HTTP e abort.

Questo è uno dei casi in cui aggiungere un caricamento animato non risolve niente.

## Due protezioni complementari

AbortController permette di interrompere una fetch attraverso il suo signal. Un identificativo progressivo permette invece di ignorare una risposta che non appartiene più alla ricerca corrente.

Ecco una funzione dimostrativa: restituisce i dati soltanto se la richiesta è ancora attuale. Chi la chiama deve gestire gli errori reali e ignorare il risultato undefined.

\`\`\`javascript
let controller;
let latest = 0;

async function search(query) {
  const request = ++latest;
  controller?.abort();
  const current = new AbortController();
  controller = current;

  try {
    const response = await fetch(
      '/api/search?q=' + encodeURIComponent(query),
      { signal: current.signal }
    );
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    if (request === latest) return data;
  } catch (error) {
    if (request === latest && !current.signal.aborted) throw error;
  }
}
\`\`\`

## Cancellare non annulla il passato

Interrompere la richiesta dal browser non garantisce che il server abbia fermato un'operazione già ricevuta. Per una ricerca è soprattutto una gestione del lavoro e delle risposte; per pagamenti o scritture servono garanzie applicative diverse.

Anche lo stato di caricamento deve seguire l'identificativo corrente. Altrimenti il finally di una richiesta superata può spegnere lo spinner mentre quella nuova è ancora attiva.

## Il test utile

Simula due risposte con ritardi invertiti e verifica che resti visibile quella associata all'ultimo input. Prova anche un errore della richiesta vecchia: non deve cancellare il risultato nuovo né mostrare un allarme fuori contesto.

La regola è piccola ma decisiva: la UI deve rappresentare l'intenzione corrente, non l'ultimo pacchetto arrivato.


## La richiesta corrente è un concetto di UI

Se una persona scrive prima «Roma» e subito dopo «Romania», le due richieste possono terminare nell'ordine opposto a quello di partenza. Il problema non è necessariamente la rete: è l'interfaccia che applica una risposta relativa a un'intenzione ormai superata. Il debounce riduce quante richieste partono, ma non elimina questa race condition.

Un AbortController permette di segnalare alla Fetch API che una richiesta non è più necessaria. Tuttavia è prudente verificare anche che il risultato appartenga ancora all'Effect corrente, perché potrebbero esistere trasformazioni asincrone ulteriori.

## Un Effect con cleanup esplicito

L'esempio seguente assume che query, setResults, setLoading e setError siano già definiti nel componente React; è intenzionalmente circoscritto al flusso della ricerca.

~~~tsx
useEffect(() => {
  const controller = new AbortController();
  let active = true;

  setLoading(true);
  setError(null);

  fetch("/api/search?q=" + encodeURIComponent(query), {
    signal: controller.signal,
  })
    .then(async (response) => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then((data) => {
      if (active) setResults(data);
    })
    .catch((error) => {
      if (active && error.name !== "AbortError") {
        setError(error.message);
      }
    })
    .finally(() => {
      if (active) setLoading(false);
    });

  return () => {
    active = false;
    controller.abort();
  };
}, [query]);
~~~

Una richiesta può essere completata mentre il suo parsing del body è ancora in corso: annullamento e guardia active coprono aspetti complementari. In Strict Mode l'Effect può ricevere setup e cleanup aggiuntivi in sviluppo, per aiutare a individuare proprio queste risorse non rilasciate.

## Testare il caso peggiore

Simula due risposte con ritardi invertiti e verifica che lo schermo mostri sempre il risultato dell'ultima query. Poi fallisci intenzionalmente la prima richiesta: non deve nascondere lo spinner della seconda né mostrare un errore ormai irrilevante. Verifica infine la navigazione via dalla pagina mentre fetch è attiva.

Approfondisci la differenza fra riduzione delle richieste e correttezza in [debounce e throttle](/blog/javascript-debounce-throttle), e la distinzione fra errori HTTP e network in [Fetch API](/blog/javascript-fetch-api).

**Documentazione aggiuntiva**

- [MDN — AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
- [React — useEffect](https://react.dev/reference/react/useEffect)

## Fonti

- [MDN — AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "misure-incertezza-cifre-decimali",
    title: "Quattro decimali non rendono una misura più affidabile",
    date: "2026-07-31",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "📏",
    excerpt: "Una dashboard mostra 23,1472 millisecondi. Il numero sembra serio: quattro decimali danno immediatamente l'impressione di una misura precisa. Ma come è stato ottenuto?…",
    tags: ["Ingegneria", "Misure"],
    content: `
Una dashboard mostra 23,1472 millisecondi. Il numero sembra serio: quattro decimali danno immediatamente l'impressione di una misura precisa. Ma come è stato ottenuto? Quante volte è stata ripetuta la prova? E quanto cambia il risultato se la macchina sta facendo altro?

Mostrare sei cifre decimali non equivale a misurare sei cifre affidabili. Nelle [catene di tolleranze](/blog/tolleranze-catena-dimensionale) il limite diventa un vincolo di progetto, mentre la [verifica dei requisiti](/blog/verifica-validazione-requisiti) definisce quanto precisa debba essere la misura.

Prima di confrontare numeri, preferisco capire cosa permettono davvero di affermare.

## Visualizzare non significa conoscere

La risoluzione descrive la più piccola variazione distinguibile da uno strumento o dalla sua rappresentazione. La ripetibilità riguarda quanto concordano misure ripetute in condizioni specificate. L'incertezza caratterizza la dispersione dei valori ragionevolmente attribuibili alla grandezza misurata.

Queste idee non sono intercambiabili. Un sensore può restituire molte cifre e avere uno scostamento sistematico; un cronometro software può essere finissimo mentre l'ambiente introduce variazioni molto maggiori.

## Un confronto onesto

Prendiamo due funzioni ipotetiche. Una esecuzione dura 20 ms, l'altra 19 ms. Se nelle ripetizioni entrambe oscillano fra 15 e 30 ms, il singolo millisecondo non dimostra da solo un miglioramento stabile.

Fisserei prima carico, dimensione degli input e condizioni della macchina. Ripeterei le misure e osserverei la distribuzione, distinguendo le prove a freddo da quelle a caldo. Solo dopo sceglierei come riassumerle.

## Scrivere anche le condizioni

Il NIST dedica indicazioni specifiche alla valutazione e alla comunicazione dell'incertezza. Il messaggio operativo che ricavo è questo: un risultato numerico ha bisogno delle sue condizioni e dei suoi limiti.

In un report preferisco leggere «tempo mediano su cento esecuzioni, con questi dati» piuttosto che un numero pieno di decimali senza metodo. Non perché la seconda misura sia necessariamente sbagliata, ma perché non ho abbastanza informazioni per giudicarla.

Arrotondare non è nascondere dettagli: quando è coerente con la misura, evita di fingere una conoscenza che non abbiamo.

## Fonti

- [NIST — terminologia delle misure](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-d1-terminology)
- [NIST — incertezza](https://www.nist.gov/itl/sed/topic-areas/measurement-uncertainty)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "riparabilita-progetto-prodotti",
    title: "La riparabilità si decide prima del primo guasto",
    date: "2026-07-29",
    firstPublishedAt: "2026-11-03",
    category: "ambiente",
    hub: "scienza-passioni",
    icon: "🪛",
    excerpt: "Un dispositivo può funzionare bene per anni e diventare improvvisamente inutilizzabile per un componente economico. La domanda interessante non è soltanto quanto duri la…",
    tags: ["Ambiente", "Progettazione", "Riparabilità"],
    content: `
Un dispositivo può funzionare bene per anni e diventare improvvisamente inutilizzabile per un componente economico. La domanda interessante non è soltanto quanto duri la batteria o il connettore. È cosa succede quando quel pezzo smette di funzionare.

La facilità di sostituire un componente influenza il tempo di vita utile del prodotto. Il [fine vita dei dispositivi elettronici](/blog/raee-elettronica-fine-vita) chiarisce cosa accade quando non è più riparabile; la [qualità della raccolta](/blog/riciclo-raccolta-qualita-materiale) condiziona il recupero successivo.

La riparabilità è una caratteristica del progetto, non un favore da chiedere a prodotto rotto.

## Il guasto piccolo che diventa grande

Immaginiamo due apparecchi con lo stesso difetto al connettore di alimentazione. Nel primo il componente è accessibile e sostituibile. Nel secondo è inglobato in un gruppo costoso, difficile da aprire senza danneggiare altro.

Il problema elettrico può essere identico, mentre cambiano tempi, costi e probabilità che qualcuno tenti la riparazione. Anche la disponibilità di ricambi e istruzioni influenza il risultato: poter smontare qualcosa non significa poterlo ripristinare.

## Guardare il sistema di manutenzione

Il Joint Research Centre europeo collega la riparabilità a scelte concrete di progettazione e supporto. Quando valuto questa qualità guardo la sequenza necessaria per raggiungere le parti soggette a usura, gli attrezzi richiesti e la possibilità di richiudere correttamente il prodotto.

Poi considero il software. Un componente sostituibile perde utilità se il dispositivo smette di ricevere il supporto necessario alle sue funzioni. Durata fisica e durata del servizio vanno lette insieme.

## Una domanda prima dell'acquisto

Non trasformerei tutto in «riparare conviene sempre». Un confronto serio considera il difetto, la vita residua, l'efficienza e l'impatto della sostituzione. Però partire direttamente dal nuovo elimina un'opzione prima ancora di valutarla.

La domanda che mi interessa è semplice: se si rompe il pezzo più prevedibile, devo buttare anche quelli che funzionano? Se la risposta è sì, il prezzo sullo scaffale racconta soltanto una parte del costo del prodotto.

## Fonti

- [JRC — perché conta la riparabilità](https://joint-research-centre.ec.europa.eu/jrc-explains/why-repairability-matters-future-tech-products_en)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "orion-rientro-scudo-termico",
    title: "Orion: il viaggio non finisce quando rivedi la Terra",
    date: "2026-07-27",
    firstPublishedAt: "2026-11-03",
    category: "spazio",
    hub: "scienza-passioni",
    icon: "🚀",
    excerpt: "Guardando una missione lunare è facile concentrarsi sul lancio. Il razzo sale, le telecamere seguono la scia e sembra che la parte difficile sia tutta lì. A me interessa…",
    tags: ["Spazio", "Artemis", "Ingegneria"],
    content: `
Guardando una missione lunare è facile concentrarsi sul lancio. Il razzo sale, le telecamere seguono la scia e sembra che la parte difficile sia tutta lì. A me interessa anche il problema opposto: riportare una capsula verso terra senza trasformare la sua energia di movimento in un disastro.

Lo scudo termico fronteggia il rientro nell'atmosfera, mentre i [radiatori di Orion nel vuoto](/blog/orion-controllo-termico-radiatori-vuoto) gestiscono il calore durante altre fasi della missione. I due sistemi rispondono a vincoli fisici diversi, pur appartenendo alla stessa architettura.

Orion è un buon esempio per ragionare sul rientro, senza confondere i principi fisici con il calendario delle missioni Artemis.

## L'energia cresce con il quadrato

L'energia cinetica è proporzionale alla massa e al quadrato della velocità: E = ½mv². In un confronto ideale, a parità di massa, raddoppiare la velocità significa quadruplicare l'energia da gestire.

Il ritorno da una traiettoria lunare impone condizioni più impegnative di un rientro dall'orbita terrestre bassa. La NASA ha incluso la dimostrazione dello scudo termico fra gli obiettivi centrali di Artemis I.

## Non basta un materiale resistente

Davanti alla capsula l'aria viene fortemente compressa e riscaldata. La protezione termica deve limitare il calore che raggiunge la struttura; la traiettoria determina come la decelerazione e il riscaldamento si distribuiscono nel tempo.

Lo scudo ablativo di Orion sfrutta una trasformazione controllata del materiale. Non è una coperta da conservare intatta: una parte della protezione viene consumata nel processo previsto dal progetto.

## Un sistema, non un singolo pezzo

Per capire il rientro tengo insieme tre elementi: l'energia iniziale, la forma del veicolo e il percorso nell'atmosfera. Valutare soltanto la temperatura massima lascia fuori una parte importante della storia, compresa la durata dell'esposizione.

È una lezione che porto anche nei problemi più piccoli: un componente eccellente non compensa automaticamente condizioni d'uso sbagliate. La missione riesce quando materiali, controllo e profilo operativo sono progettati insieme.

## Fonti

- [NASA — Artemis I, obiettivi e rientro](https://www.nasa.gov/specials/artemis-i-press-kit/)
- [NASA — Orion](https://www.nasa.gov/missions/meet-nasas-orion-spacecraft/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "webhook-idempotenza-ordini",
    title: "Webhook Shopify duplicati: idempotenza e vincoli unici",
    date: "2026-07-24",
    updatedAt: "2026-11-11",
    firstPublishedAt: "2026-11-03",
    category: "sviluppo-software",
    hub: "shopify-integrazioni",
    icon: "🔁",
    excerpt: "Come gestire webhook Shopify ripetuti verificando HMAC, delivery ID e unicità degli ordini senza introdurre effetti doppi.",
    tags: ["Coding", "Integrazioni", "Shopify"],
    content: `
Un ordine arriva dal negozio, l'integrazione lo salva e inoltra la conferma. La risposta si perde. Il mittente riprova: il server riceve di nuovo una richiesta che sembra perfettamente valida. Se ogni consegna crea un ordine nuovo, il problema è già nel database.

Deduplicare una consegna protegge la singola operazione, ma non dimostra che tutti gli eventi siano arrivati: servono [riconciliazione e job periodici](/blog/webhook-riconciliazione-sincronizzazione). Quando un errore è temporaneo, il [backoff con jitter](/blog/retry-backoff-jitter-integrazioni) riduce i tentativi simultanei.

I webhook possono essere duplicati. Shopify lo documenta e fornisce identificativi delle consegne. Io parto da qui: **ricevere due volte non deve significare eseguire due volte lo stesso effetto**.

## L'identificativo non basta da solo

Memorizzare l'ID della consegna permette di riconoscere un duplicato, ma il controllo deve reggere due richieste contemporanee. Un semplice «cerco, non trovo, inserisco» lascia una finestra di gara.

Serve un vincolo univoco nel database e una gestione coerente della transazione. Inoltre distinguerei l'identità della consegna da quella dell'operazione commerciale: due eventi diversi possono riguardare lo stesso ordine. Per quest'ultimo può servire una chiave composta da negozio e ID esterno.

## Il punto delicato è il confine

Se l'effetto è una scrittura nello stesso database, registrare ricezione e modifica nella stessa transazione rende più semplice il recupero. Se bisogna chiamare un ERP, il commit locale non rende atomica anche quella chiamata.

In quel caso occorre un protocollo aggiuntivo: per esempio una chiave idempotente accettata dal destinatario, oppure uno stato persistente da riconciliare. Segnare «completato» prima dell'invio può perdere il lavoro; farlo dopo senza protezioni può duplicarlo.

## Una prova concreta

Invia la stessa consegna due volte, poi inviala contemporaneamente da due processi. Interrompi anche il flusso dopo il salvataggio e prima della risposta.

Il risultato atteso resta un solo ordine commerciale, con una traccia comprensibile dei tentativi. L'affidabilità si vede proprio quando la rete smette di collaborare.


## Delivery ID ed evento commerciale

Shopify espone X-Shopify-Webhook-Id per distinguere le consegne e X-Shopify-Event-Id per correlare notifiche derivate dalla stessa azione del merchant. Non sono equivalenti: sottoscrizioni diverse possono generare consegne diverse dello stesso evento. Oltre a deduplicare le consegne, serve una chiave commerciale stabile, per esempio la coppia negozio e ordine esterno, quando il dominio la prevede.

La deduplicazione per header non deve mascherare lavoro interrotto. Se registri una consegna come completata prima di aver reso persistente la successiva elaborazione, un crash potrebbe impedire la ripartenza. Distingui stati come ricevuto, in elaborazione e completato, oppure conserva l'intenzione in coda transazionale.

## Verifica HMAC e vincolo database

Per le consegne HTTPS verifica l'HMAC sulla sequenza originale di byte del body, prima che un parser la trasformi. La firma conferma l'origine del messaggio; non risolve né duplicazioni né ordine degli aggiornamenti.

Per proteggere il dato commerciale sotto concorrenza, usa un indice univoco sulla chiave scelta. Un controllo applicativo che cerca prima il record non basta con due worker: entrambi possono vedere l'ordine assente e tentare di inserirlo.

~~~sql
-- Adattare nomi e semantica al proprio database.
CREATE UNIQUE INDEX idx_external_orders_identity
  ON external_orders (shop_id, shopify_order_id);
~~~

Gestisci poi esplicitamente il conflitto: recupera il record esistente se la richiesta corrisponde allo stesso evento, oppure segnala il caso se il payload è incompatibile. Un vincolo unico non sostituisce la logica di business.

## Tre test che fanno emergere i bug

Invia lo stesso webhook due volte, avvia due richieste contemporanee con la stessa chiave e interrompi il processo dopo il salvataggio ma prima dell'invio a ERP. Il risultato atteso è un solo ordine commerciale, con gli effetti remoti ancora tracciabili. Per l'ultimo scenario è utile il [pattern outbox](/blog/transactional-outbox-invio-erp).

**Documentazione aggiuntiva**

- [Shopify — Verify webhook deliveries](https://shopify.dev/docs/apps/build/webhooks/verify-deliveries)
- [Shopify — Delivery structure](https://shopify.dev/docs/apps/build/webhooks/delivery-structure)

## Fonti

- [Shopify — verifica delle consegne](https://shopify.dev/docs/apps/build/webhooks/verify-deliveries)
- [Rails — unicità e concorrenza](https://api.rubyonrails.org/classes/ActiveRecord/Validations/ClassMethods.html)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  {
    id: "verifica-validazione-requisiti",
    seoDescription: "L'articolo distingue verifica e validazione con l'esempio di un esportatore CSV conforme alla specifica ma inadatto al flusso di lavoro.",
    title: "Passa tutti i test. Ma risolve il problema giusto?",
    date: "2026-07-22",
    firstPublishedAt: "2026-11-03",
    category: "ingegneria",
    hub: "scienza-passioni",
    icon: "🔎",
    excerpt: "Un esportatore genera il CSV senza errori. Le colonne sono quelle richieste, il file si apre e tutti i test passano. Poi chi deve usarlo scopre che gli identificativi non…",
    tags: ["Ingegneria", "Requisiti"],
    content: `
Un esportatore genera il CSV senza errori. Le colonne sono quelle richieste, il file si apre e tutti i test passano. Poi chi deve usarlo scopre che gli identificativi non coincidono con quelli del gestionale. Il software è conforme alla specifica, ma il lavoro resta manuale.

Una verifica può dimostrare che un componente rispetta le specifiche, senza dimostrare che quelle specifiche risolvono il bisogno reale. L'[incertezza delle misure](/blog/misure-incertezza-cifre-decimali) influisce sulla prima domanda, mentre la [documentazione di decisioni architetturali](/blog/adr-decisioni-architetturali) aiuta a rendere esplicita la seconda.

Questo esempio ipotetico spiega una distinzione dell'ingegneria dei sistemi che trovo utile anche nello sviluppo web: **verifica** e **validazione**.

## Due domande da tenere separate

Verificare significa raccogliere evidenze che il prodotto rispetta i requisiti. Validare significa controllare che, nelle condizioni previste, soddisfi il bisogno per cui è stato costruito. La NASA distingue esplicitamente questi due passaggi nel suo Systems Engineering Handbook.

Un test sul separatore del CSV verifica un requisito. Fare completare l'importazione a un operatore, con dati rappresentativi e nel suo ambiente, aiuta a validare il flusso. Entrambe le attività servono: una non sostituisce automaticamente l'altra.

## Partire dal risultato osservabile

Per l'esportatore scriverei due criteri distinti. Il primo: il file contiene tutte le righe e i campi concordati. Il secondo: l'operatore importa gli ordini senza ricopiare identificativi o modificare colonne a mano.

Così emergono prima domande che il solo codice non può risolvere. Quale sistema assegna il codice cliente? Come vengono rappresentati gli ordini annullati? Chi interviene quando un record viene rifiutato?

## La prova che conta

Non serve organizzare una simulazione enorme per ogni modifica. Serve scegliere un caso realistico, definire cosa dovrebbe accadere e guardare se accade davvero.

Quando dico «funziona», voglio sapere quale delle due cose ho dimostrato: che ho costruito ciò che era scritto, oppure che qualcuno riesce a raggiungere il proprio obiettivo. Per consegnare bene, mi servono entrambe.

Un testo generato richiede a sua volta un controllo delle evidenze. Il pezzo sulle [allucinazioni dei modelli linguistici](/blog/gatto-di-schrodinger-e-allucinazioni-ia) sviluppa questo caso.

## Fonti

- [NASA — verifica e validazione](https://www.nasa.gov/reference/2-4-distinctions-between-product-verification-and-product-validation/)

*Recupero editoriale luglio–novembre 2026.*
`,
  },
  /*
  {
    id: "overshoot-day-trogloditi",
    title: "Earth Overshoot Day: Trogloditi al volante e debiti incolmabili",
    date: "2026-04-22",
    icon: "🤬",
    content: `
Oggi sono incazzato nero. Non c'è spazio per le solite riflessioni sull'ingegneria del software o per le digressioni affascinanti sull'astrofisica. Oggi c'è solo spazio per il disgusto.

Stavo guidando e ascoltavo un episodio del podcast di Geopop sull'Earth Overshoot Day. Per chi vivesse sotto un sasso, è il giorno in cui l'umanità esaurisce ufficialmente tutte le risorse naturali che la Terra è in grado di rigenerare in un anno. In Italia cade circa il 3 maggio. Significa che dal 4 maggio in poi stiamo letteralmente rubando risorse al futuro. Stiamo raschiando il fondo del barile.

E proprio mentre ascolto dati allarmanti su come stiamo prosciugando il pianeta, si materializza davanti ai miei occhi l'apoteosi dell'ignoranza: l'energumeno nell'auto davanti a me abbassa il finestrino e lancia un mozzicone di sigaretta acceso in terra.

Vi giuro, mi è salito il sangue al cervello.

Siamo una specie di parassiti con la presunzione di essere padroni di casa. Ci facciamo venire gli attacchi di panico per l'inflazione, lo spread, le rate del mutuo, e sudiamo freddo se il bancomat ci rifiuta un prelievo da venti euro. Ma quando si tratta del nostro "conto corrente" biologico e planetario, agiamo come dei perfetti decerebrati.

> *"Tanto è solo una sigaretta, mica sto appiccando un incendio."*

Questa è la mentalità del troglodita medio. Quello che mi fa salire il veleno è la totale disconnessione tra il macro-disastro che stiamo vivendo e i micro-gesti da imbecille del signor Nessuno. Il tizio del finestrino non è un'eccezione, è il sintomo. È la personificazione di una società che non capisce il concetto di "limite". 

Se non riesci a concepire che accumulare questo ritardo ecologico anno dopo anno significa inevitabilmente schiantarsi a 200 all'ora contro un muro, non sei solo parte del problema: sei il muro stesso.

Oggi è così. L'unico "drop" che vorrei fare è prendere queste persone e buttarle direttamente nel cestino dell'umido. E probabilmente non andrebbero bene neanche come compost.
`
},*/
  {
    id: "principio-di-archimede-e-i-container-docker",
    title: "Docker: container, immagini e dipendenze isolate",
    date: "2026-03-31",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🐳",
    excerpt: "Come funzionano i container Docker, cosa isolano davvero e come creare un'immagine riproducibile senza confonderla con una macchina virtuale.",
    tags: ["Docker","Container","DevOps","Node.js"],
    content: `
Un progetto funziona sul computer di sviluppo e fallisce quando passa su un'altra macchina. Spesso la differenza è nell'ambiente: versione del runtime, dipendenze, variabili di configurazione o librerie di sistema. Docker permette di distribuire un'applicazione insieme a una parte definita di questo ambiente.

L'immagine definisce l'ambiente di esecuzione, ma non garantisce che i segreti e le impostazioni siano corretti: le [variabili tra sviluppo e produzione](/blog/quando-luniverso-ti-cambia-le-variabili-in-produzione) restano da validare. Le [gem Ruby](/blog/ruby-creare-una-gem) sono un esempio di dipendenze da dichiarare e versionare.

## Container e macchine virtuali non sono la stessa cosa

Un container esegue processi isolati condividendo il kernel dell'host, dove l'architettura lo consente. Una macchina virtuale esegue invece un proprio sistema operativo guest. L'isolamento dei container non è assoluto: permessi, rete, file montati e gestione dei segreti richiedono configurazione. La metafora della nave che galleggia è utile solo fino a un certo punto: il container non elimina tutte le differenze tra ambienti.

## Come rendere riproducibile una build

Un Dockerfile definisce l'immagine a partire da un'immagine base, copia i file necessari e installa le dipendenze. Per Node.js è utile fissare una versione di runtime supportata, mantenere un lockfile e preferire un'installazione deterministica con **npm ci**. Un file .dockerignore evita di copiare node_modules, credenziali e artefatti locali.

L'immagine andrebbe costruita nella CI e testata prima del rilascio. In produzione, i segreti vanno forniti dall'ambiente di esecuzione, non inseriti nell'immagine. I volumi servono quando i dati devono sopravvivere al ciclo di vita del container.

## Quando ha senso usarlo

Docker è utile per uniformare sviluppo, test e deploy, ma introduce un livello di configurazione da mantenere. Un semplice progetto statico può non averne bisogno. Prima di adottarlo, verifica cosa devi riprodurre: dipendenze, servizi collegati, versione del database o strumenti di build.

**Fonti**

- [Docker Docs — panoramica dei container](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)
- [Docker Docs — best practice per Dockerfile](https://docs.docker.com/build/building/best-practices/)
`
  },
  {
    id: "forza-di-attrito-e-la-ux-dei-form",
    title: "Form UX: ridurre l'abbandono e gli errori",
    date: "2026-04-15",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🛹",
    excerpt: "Etichette chiare, campi essenziali, messaggi di errore e accessibilità: come migliorare un form senza affidarsi a trucchi visivi.",
    tags: ["UX","Form","Accessibilità","Conversione"],
    content: `
Ogni campo aggiuntivo chiede tempo, attenzione e informazioni. In un modulo di contatto o durante il checkout, la complessità può aumentare gli errori e scoraggiare la compilazione. Non basta però ridurre il numero dei campi: occorre chiedere le informazioni corrette, nel momento opportuno.

La riduzione dei campi serve solo se il form mantiene chiarezza ed errori recuperabili. Nella [Fetch API](/blog/javascript-fetch-api) trovi come distinguere un invio fallito da una risposta non valida; lo [stato ottimistico](/blog/dilatazione-temporale-interstellar-e-optimistic-ui) non deve far credere che una richiesta sia già stata accettata.

## Prima il compito dell'utente

Identifica lo scopo del form. Per un primo contatto possono bastare un recapito e una descrizione della richiesta; per una spedizione sono indispensabili altri dati. Evita i campi obbligatori che non servono al completamento del compito e spiega chiaramente quali informazioni sono necessarie.

Un placeholder non sostituisce un'etichetta visibile. Usa label associate ai controlli, suggerimenti persistenti quando la compilazione è complessa e tipi di input appropriati. Il comportamento deve funzionare anche da tastiera e con tecnologie assistive.

## Errori che aiutano a correggere

Un messaggio generico come «Dati non validi» costringe a indovinare. Meglio indicare il campo interessato e il vincolo violato, conservando quanto già inserito. La validazione nel browser migliora l'esperienza, ma non sostituisce la validazione lato server.

## Come misurare il risultato

Definisci un evento di avvio, uno di invio e uno di errore. Confronta completamenti ed errori prima e dopo la modifica, tenendo conto di dispositivo, traffico e intenzione dell'utente. Una modifica esteticamente gradevole non è automaticamente un miglioramento: servono osservazioni e test.

## Prova un invio con due errori e la tastiera

Compila il modulo con una via valida, un CAP non ammesso e un indirizzo email incompleto. Invia usando soltanto la tastiera. La pagina dovrebbe conservare la via, spiegare entrambi gli errori e permetterti di raggiungere ciascun campo. In un modulo lungo, un riepilogo con collegamenti ai controlli interessati evita di cercare a vista il primo campo evidenziato. Vicino al controllo, collega il testo dell’errore con aria-describedby e aggiorna lo stato con aria-invalid quando il problema è presente.

Fai un secondo tentativo in cui correggi soltanto il CAP. Il suo errore deve sparire, mentre quello dell’email deve restare e il valore corretto va preservato. La guida ai [messaggi d’errore utili](/blog/i-messaggi-di-errore-non-ti-stanno-giudicando) approfondisce come spiegare il prossimo passo a chi deve correggere un dato.

**Fonti**

- [W3C WAI — istruzioni per i form](https://www.w3.org/WAI/tutorials/forms/instructions/)
- [W3C WAI — identificazione degli errori](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)
`
  },
  {
    id: "principio-di-inerzia-e-la-sindrome-del-non-toccare",
    title: "Legacy code: come intervenire senza regressioni",
    date: "2026-04-17",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🍏",
    excerpt: "Strategia per modificare codice legacy con test di caratterizzazione, piccoli cambiamenti e osservabilità, senza riscrivere tutto.",
    tags: ["Legacy code","Refactoring","Testing","Manutenzione software"],
    content: `
Il codice legacy non è necessariamente vecchio o scritto male: è soprattutto codice che oggi è difficile modificare con sicurezza. Può contenere regole di business che nessuno ha documentato o dipendenze che emergono soltanto quando si cambia un comportamento.

Un refactoring del codice legacy è più sicuro quando parti da un comportamento riproducibile: il [rubber duck debugging](/blog/la-paperella-di-gomma-e-larte-di-sentirsi-stupidi) aiuta a formulare le ipotesi, mentre i [conflitti del CSS globale](/blog/teoria-del-caos-effetto-farfalla-e-css-globale) mostrano come una modifica locale possa avere effetti lontani.

## Prima di modificare, capire

Parti dal flusso visibile all'utente o dal processo che devi correggere. Individua ingressi, uscite, effetti collaterali e sistemi esterni. Se non hai test, introduci piccoli test di caratterizzazione: descrivono il comportamento attuale, anche quando non è quello ideale. Servono come rete di sicurezza per una modifica mirata.

## Ridurre la superficie del cambiamento

Preferisci interventi piccoli e verificabili a una riscrittura totale. Isola le dipendenze complesse dietro interfacce esplicite, conserva un percorso di rollback e misura gli effetti. Una nuova architettura che replica gli stessi bug senza monitoraggio non ha risolto il problema.

Le revisioni del codice dovrebbero distinguere refactoring e cambiamento funzionale. Quando vengono mescolati, è più difficile capire cosa ha causato una regressione.

## Quando riscrivere

Una riscrittura può essere giustificata se costi di manutenzione, rischi o vincoli tecnologici sono documentati. Prima, considera una migrazione graduale: sostituisci un comportamento alla volta e confronta gli output. L'obiettivo non è avere codice «nuovo», ma un sistema che si possa evolvere e verificare.


## Scegliere una modifica piccola e verificabile

Se una funzione legacy calcola prezzi e sconti, una riscrittura totale può cambiare condizioni poco documentate. Prima crea un insieme di esempi che descrivano il comportamento attuale, inclusi casi limite con importi zero, sconti multipli e dati mancanti. Poi isola un solo problema, come una dipendenza da un servizio esterno o una duplicazione di calcolo, e verifica che l'output non cambi al termine del refactoring. Se il requisito di business è realmente cambiato, separa il test del nuovo comportamento da quello di caratterizzazione. L'obiettivo non è conservare ogni bug, ma sapere quali differenze sono intenzionali. Una modifica che riesci a spiegare e invertire è più sicura di una riscrittura senza misure.

**Fonti**

- [Martin Fowler — Strangler Fig Application](https://martinfowler.com/bliki/StranglerFigApplication.html)
- [GitHub Docs — code review](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests)
`
  },
  {
    id: "dilatazione-temporale-interstellar-e-optimistic-ui",
    title: "Optimistic UI: gestire latenza e rollback",
    date: "2026-04-18",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "⏳",
    excerpt: "Interfacce ottimistiche: aggiornare lo stato prima della risposta server, gestire gli errori e riconciliare i dati senza mostrare successi falsi.",
    tags: ["React","Optimistic UI","Latenza","Frontend"],
    content: `
Un'interfaccia può sembrare lenta anche quando il server impiega soltanto qualche centinaio di millisecondi. Un aggiornamento ottimistico mostra subito il risultato previsto di un'azione mentre la richiesta di rete è ancora in corso.

Se lo stato provvisorio deriva da un carrello, il [totale calcolato da React](/blog/react-stato-derivato-carrello) dovrebbe restare coerente anche durante il rollback. Le [risposte asincrone fuori ordine](/blog/fetch-abortcontroller-risposte-obsolete) sono un altro rischio per la correttezza dell'interfaccia.

## La differenza fra intenzione e conferma

Quando un utente mette «Mi piace», l'interfaccia può aggiornarsi immediatamente. Ma il dato sul server non è ancora stato confermato. Devi quindi distinguere uno stato provvisorio da uno definitivo. Se l'operazione fallisce, ripristina il valore precedente e spiega il problema senza perdere il contesto.

L'aggiornamento ottimistico non è adatto a ogni azione. Pagamenti, eliminazioni irreversibili e operazioni con effetti importanti richiedono conferme esplicite.

## Concorrenza e richieste fuori ordine

Immagina due modifiche successive allo stesso elemento. La seconda richiesta può terminare prima della prima: applicare semplicemente ogni risposta può riportare l'interfaccia a uno stato precedente. Associa ogni risposta all'operazione che l'ha prodotta, gestisci le versioni e definisci una politica di riconciliazione.

## Verificare l'esperienza

Simula una rete lenta, errori HTTP e richieste contemporanee. Controlla il comportamento con tastiera e screen reader, le indicazioni di caricamento e l'eventuale rollback. La percezione di rapidità è utile soltanto se non compromette la fiducia nell'interfaccia.


## Quando non mostrare un successo anticipato

Un pulsante per aggiungere un elemento ai preferiti può aggiornare il conteggio subito, salvo ripristinarlo se la richiesta fallisce. È un'azione generalmente reversibile e relativamente semplice da riconciliare. Un pagamento o l'eliminazione definitiva di dati richiedono invece una conferma del server e messaggi espliciti sullo stato dell'operazione. Anche nelle interfacce ottimistiche devi identificare quale richiesta ha prodotto un aggiornamento: due click rapidi possono generare operazioni che terminano in ordine inverso. Prova un errore HTTP, una rete lenta e l'annullamento della navigazione. Se la correzione dello stato arriva dopo molti secondi, comunica che il risultato mostrato era provvisorio. La velocità percepita non deve trasformarsi in un'informazione falsa.

**Fonti**

- [React — useOptimistic](https://react.dev/reference/react/useOptimistic)
- [MDN — Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
`
  },
  {
    id: "radiazione-di-fondo-e-il-cimitero-dei-console-log",
    title: "Logging JavaScript: cosa registrare e cosa evitare",
    date: "2026-04-19",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "📡",
    excerpt: "I log possono chiarire un guasto, ma una quantità indiscriminata di messaggi rende più difficile individuare il problema. La console del browser è utile in sviluppo; in…",
    tags: ["JavaScript","Logging","Debugging","Osservabilità"],
    content: `
I log possono chiarire un guasto, ma una quantità indiscriminata di messaggi rende più difficile individuare il problema. La console del browser è utile in sviluppo; in produzione servono segnali intenzionali e una politica di raccolta.

Un log strutturato serve a correlare operazioni, non ad accumulare messaggi senza criterio. La [diagnosi di race condition](/blog/effetto-osservatore-fisica-quantistica-e-l-arte-del-debugging) illustra quali eventi registrare; le [metriche di latenza](/blog/latenza-percentili-media-p99) aiutano a distinguere un caso isolato da un problema sistematico.

## Un log deve rispondere a una domanda

Registra l'evento, il contesto minimo necessario e l'esito. Per esempio, un errore nella sincronizzazione di un ordine dovrebbe identificare l'operazione e la tipologia di errore, non riportare l'intero payload con dati personali o segreti.

Distingui i livelli: debug per l'indagine locale, info per eventi significativi, warn per condizioni anomale ma recuperabili, error per guasti che richiedono attenzione. Evita che una procedura periodica produca migliaia di messaggi identici.

## Correlare senza esporre dati

Un identificativo di richiesta permette di seguire un'operazione tra frontend, backend e servizio esterno. Non usare token, cookie o credenziali come identificatori. Per i messaggi destinati a sistemi di raccolta, preferisci campi strutturati rispetto a stringhe create concatenando oggetti.

## Dal log al monitoraggio

Una metrica aggregata può segnalare un aumento degli errori; i log servono per analizzare casi specifici. Definisci soglie e periodi di conservazione. Quando aggiungi un nuovo evento, verifica anche quanto può costare raccoglierlo e se davvero aiuta durante un incidente.


## Log che permettono di seguire una richiesta

Quando un utente segnala che un ordine non è stato sincronizzato, un messaggio generico «errore sync» offre poche informazioni. Inserisci un identificativo correlabile, il tipo di operazione, il sistema chiamato e una categoria di errore, evitando dettagli personali o credenziali. Se il processo avviene in più job, usa lo stesso correlation ID lungo il percorso per ricostruire l'evento. I log non sostituiscono le metriche: un aumento del numero di retry dovrebbe emergere da un contatore e, quando rilevante, da un alert. Prova il percorso con una richiesta riuscita e una fallita, verificando che le informazioni siano sufficienti per una diagnosi senza esporre token. Definisci anche una durata di conservazione adeguata.

**Fonti**

- [OpenTelemetry — log e correlazione](https://opentelemetry.io/docs/concepts/signals/logs/)
- [OWASP — Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
`
  },
  {
    id: "entanglement-quantistico-e-i-disastri-del-global-state",
    seoTitle: "Stato globale in React e quando usare Context",
    seoDescription: "Decidi fra stato locale, Context e stato globale. Con l’esempio di un carrello, separa lo stato condiviso dai valori derivati e dai dati delle API.",
    title: "React state: evitare dipendenze globali inutili",
    date: "2026-04-20",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🔗",
    excerpt: "Quando usare stato locale, Context e store condivisi in React, distinguendo dati derivati, server state e aggiornamenti concorrenti.",
    tags: ["React","State management","Context","Architettura frontend"],
    content: `
Quando molti componenti dipendono dallo stesso stato, una modifica può produrre effetti inattesi. Il problema non è la condivisione in sé, ma la proprietà poco chiara dei dati e l'accoppiamento fra componenti che non dovrebbero conoscersi.

Prima di spostare uno stato in alto, chiediti se è realmente condiviso o se può essere calcolato: il [totale del carrello in React](/blog/react-stato-derivato-carrello) mostra questo confine. Un [effect senza cleanup](/blog/conservazione-della-massa-e-memory-leaks-in-react) aggiunge un diverso rischio quando lo stato globale coordina listener esterni.

## Conserva lo stato vicino a chi lo usa

Una selezione temporanea o l'apertura di una finestra possono restare nello stato locale. Sposta lo stato verso un antenato comune quando più componenti devono sincronizzarsi. Context distribuisce un valore nella gerarchia, ma non è automaticamente un database né sostituisce una strategia per gli aggiornamenti.

Evita di salvare valori che puoi calcolare dai dati già disponibili: il totale di un carrello è spesso derivabile dalle righe e dalle quantità. Duplicare le informazioni obbliga a mantenerle coerenti.

## Distinguere stato client e server

Dati provenienti da API possono diventare obsoleti, fallire o arrivare fuori ordine. Definisci invalidazione, gestione degli errori e riconciliazione. Non copiare indiscriminatamente ogni risposta di rete in uno store globale.

## Come decidere

Scrivi chi modifica ciascun dato, chi lo legge e quanto deve vivere. Se più aggiornamenti concorrenti sono possibili, scegli un modello di transizione prevedibile. Le librerie aggiuntive possono aiutare, ma una gerarchia di stato chiara vale più dell'aggiunta precoce di un nuovo strumento.


## Quando evitare di duplicare lo stato

Un totale di carrello può essere calcolato a partire dalle righe e dalle quantità: memorizzarlo anche come valore globale introduce una seconda fonte di verità. Ogni aggiornamento deve allora mantenere coerenti due dati, anche quando una richiesta fallisce o arriva in ritardo. Prima di introdurre Context o una libreria di state management, elenca chi legge e chi modifica ciascuna informazione. Mantieni locale lo stato temporaneo di una finestra di dialogo e sposta verso l'alto soltanto quello condiviso realmente. Un test utile aggiorna una quantità, rimuove una riga e verifica il totale senza interventi manuali di sincronizzazione. Per i dati server-side definisci una strategia di aggiornamento e invalidazione distinta da quella dello stato locale.

**Fonti**

- [React — Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)
- [React — Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)
`
  },
  {
    id: "velocita-della-luce-ping-e-content-delivery-network",
    title: "CDN e latenza: perché la distanza conta",
    date: "2026-04-21",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "⚡",
    excerpt: "Una richiesta HTTP attraversa una rete fatta di tratte, apparati e server. La velocità di propagazione impone un limite fisico, ma la latenza reale comprende anche…",
    tags: ["CDN","Latenza","Caching","Web Performance"],
    content: `
Una richiesta HTTP attraversa una rete fatta di tratte, apparati e server. La velocità di propagazione impone un limite fisico, ma la latenza reale comprende anche instradamento, code, negoziazione della connessione e tempo di elaborazione.

Una CDN riduce alcuni tempi di rete, ma non elimina l'elaborazione JavaScript necessaria dopo il download: per questo conta il [peso del bundle iniziale](/blog/equazione-del-razzo-e-il-problema-del-bundle-da-830kb). Anche [ETag e rivalidazione](/blog/http-etag-cache-rivalidazione) cambiano quali risorse richiedono una nuova risposta.

## Cosa può fare una CDN

Una Content Delivery Network distribuisce copie di risorse cacheabili su nodi più vicini agli utenti. File statici, immagini e asset versionati sono candidati naturali. Una cache hit evita il percorso completo fino al server di origine; una cache miss continua invece a richiederlo.

La CDN non velocizza automaticamente tutte le API. Endpoint personalizzati, contenuti privati e pagine dinamiche hanno regole diverse e possono non essere cacheabili.

## Configurazione e rischi

Le intestazioni Cache-Control determinano per quanto tempo una risposta può essere riutilizzata. Un asset immutabile con nome versionato può avere una durata lunga; un documento HTML che cambia spesso richiede una politica differente.

Prima di aggiungere caching, chiarisci cosa deve succedere quando pubblichi una modifica. Una configurazione aggressiva senza invalidazione può distribuire informazioni obsolete.

## Misura l'effetto

Confronta TTFB, hit ratio e tempi osservati da regioni diverse. Distingui laboratorio e utenti reali. Se il tempo dominante è nel database o nell'elaborazione del backend, avvicinare i file statici non risolve quel collo di bottiglia.


## Quando la CDN non accelera la risposta

Un file CSS con nome versionato è un ottimo candidato alla cache distribuita: cambia URL quando cambia il contenuto e può essere conservato a lungo. Un endpoint che restituisce un carrello personalizzato, invece, richiede una politica molto più prudente. Se la cache riutilizza la risposta fra utenti, l'ottimizzazione diventa un errore di correttezza e potenzialmente di privacy. Prima di configurare Cache-Control, identifica quali dati dipendono dall'identità e quale sistema deve invalidarli. Confronta TTFB e tempi di trasferimento da regioni diverse, distinguendo cache hit e miss. Se il collo di bottiglia è una query database lenta, spostare gli asset più vicino all'utente non risolve il costo della risposta dinamica.

**Fonti**

- [MDN — HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching)
- [web.dev — Time to First Byte](https://web.dev/articles/ttfb)
`
  },
  {
    id: "gatto-di-schrodinger-e-allucinazioni-ia",
    title: "AI coding assistant: verificare codice e suggerimenti",
    date: "2026-04-16",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🐈",
    excerpt: "Come controllare le risposte degli assistenti AI nel coding con test, documentazione, review e verifiche di sicurezza.",
    tags: ["AI coding","Testing","Code review","Sicurezza"],
    content: `
Un assistente AI può accelerare la scrittura di bozze, test o spiegazioni, ma non conosce automaticamente i vincoli reali del progetto. Un suggerimento plausibile può contenere API inesistenti, errori di compatibilità o assunzioni sbagliate sui dati.

Una proposta di codice generata dall'AI va verificata come qualsiasi altra modifica: il [controllo del diff e dei merge Git](/blog/principio-di-esclusione-di-pauli-e-i-conflitti-git) protegge dalle regressioni, mentre i [request spec Rails](/blog/rails-request-specs-testare-api) possono mostrare se il comportamento promesso esiste davvero.

## Trattare l'output come una proposta

Prima di integrare codice generato, verifica che le librerie esistano nella versione in uso e che i metodi citati siano documentati. Controlla gli input limite, i percorsi di errore e le operazioni che modificano dati. Una risposta formulata con sicurezza non è una prova.

## Un processo minimo di validazione

Prepara un test che riproduca il requisito. Esegui typecheck, test unitari e integrazioni pertinenti. Confronta l'implementazione con le guide ufficiali e fai code review delle modifiche, soprattutto quando coinvolgono autorizzazioni, query, accesso a file o chiamate esterne.

I test sono necessari ma non sufficienti: una suite incompleta può confermare una soluzione che implementa il requisito sbagliato.

## Dati e responsabilità

Non inviare credenziali, dati personali o codice riservato a strumenti senza una valutazione delle regole di utilizzo. Mantieni tracciabili le decisioni tecniche e attribuisci agli sviluppatori la verifica finale.


## Verificare un esempio prima di integrarlo

Un assistente AI può proporre una funzione di libreria che sembra plausibile ma appartiene a una versione differente o non esiste. Prima di copiarla, controlla la documentazione ufficiale e il lockfile del progetto. Se l'esempio modifica dati, prepara un test con un caso ordinario e almeno un errore; se usa una API esterna, verifica autorizzazioni e gestione dei limiti. Non considerare il superamento del typecheck una prova di correttezza semantica: i tipi possono essere troppo permissivi e i test possono non coprire l'operazione reale. Nelle richieste all'assistente non inserire token, credenziali o dati aziendali riservati. Registra la decisione architetturale e usa la review per discutere il comportamento prodotto, non soltanto la forma del codice.

**Fonti**

- [GitHub Docs — responsible use of Copilot](https://docs.github.com/en/copilot/responsible-use)
- [OWASP — Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
`
},
  {
    id: "shopify-custom-fields-app-vs-codice-nativo",
    title: "Shopify line item properties: campi personalizzati",
    date: "2026-04-14",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "shopify-integrazioni",
    icon: "💸",
    excerpt: "Aggiungere campi personalizzati nel form prodotto Shopify con line item properties, distinguendoli dagli attributi del carrello.",
    tags: ["Shopify","Liquid","Line item properties","Product form"],
    content: `
Un prodotto può richiedere un testo da incidere, una dedica o un'informazione specifica per la singola riga d'ordine. Prima di installare un'app aggiuntiva, verifica se le **line item properties** native di Shopify risolvono il requisito.

Le line item properties nascono nel form prodotto, ma devono restare correttamente associate alla riga d'ordine: l'articolo sull'[idempotenza dei webhook](/blog/webhook-idempotenza-ordini) chiarisce cosa verificare quando quell'ordine viene inoltrato a un sistema esterno. Per un dato stabile di catalogo servono invece meccanismi differenti, come quelli della [sincronizzazione ERP](/blog/webhook-riconciliazione-sincronizzazione).

## Come acquisire una proprietà nel product form

Shopify riconosce i campi con un attributo name nel formato **properties[Nome proprietà]** quando sono inviati insieme al form prodotto. Ecco un esempio essenziale per un tema Liquid:

~~~liquid
{% form 'product', product %}
  <label for="engraving">Testo da incidere</label>
  <input
    id="engraving"
    type="text"
    name="properties[Incisione]"
    maxlength="20"
  >
  <button type="submit">Aggiungi al carrello</button>
{% endform %}
~~~

Questo snippet è illustrativo: in un tema reale il form deve anche gestire la variante selezionata e le altre funzioni previste dalla sezione prodotto. La proprietà riguarda la singola riga; gli **attributes** del carrello hanno uno scopo diverso.

## Quando basta la funzionalità nativa

Per un campo semplice, la soluzione nativa può evitare una dipendenza esterna. Non significa che ogni app sia superflua: regole complesse, anteprime, sovrapprezzi, validazioni avanzate o integrazioni con sistemi produttivi richiedono una valutazione tecnica.

## Verifiche prima di pubblicare

Prova più varianti, quantità, carrelli AJAX e passaggi di checkout. Verifica che il dato sia visibile nella riga dell'ordine e disponibile ai processi downstream che devono usarlo. Il limite HTML maxlength migliora la UX, ma i controlli importanti non devono affidarsi soltanto al browser.


## Verificare il passaggio dal form all'ordine

Una line item property associata al prodotto può raccogliere un testo di personalizzazione, ma devi verificare dove il valore viene mostrato e a quali sistemi arriva. Prova il form con più varianti, un carrello AJAX e un ordine di test, controllando che la proprietà rimanga associata alla riga corretta. Se un sistema esterno usa quel dato per una lavorazione, definisci un limite di lunghezza e una validazione applicativa, non soltanto maxlength nel browser. Una funzionalità nativa è preferibile a un'app aggiuntiva quando soddisfa l'intero requisito, non semplicemente perché richiede meno dipendenze. Se servono anteprime, calcoli di sovrapprezzo o workflow complessi, valuta un'implementazione differente e documentane i limiti.

**Fonti**

- [Shopify Developer — line item properties](https://shopify.dev/docs/api/liquid/objects/line_item)
- [Shopify Developer — product template e form](https://shopify.dev/docs/storefronts/themes/architecture/templates/product/overview)
`
},
  {
    id: "principio-di-esclusione-di-pauli-e-i-conflitti-git",
    title: "Git merge conflict: come risolverlo senza perdere codice",
    date: "2026-04-12",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🔀",
    excerpt: "Che cosa causa un merge conflict in Git, come risolverlo e come evitare force push pericolosi sui branch condivisi.",
    tags: ["Git","Merge conflict","Branch","Code review"],
    content: `
Un conflitto di merge non significa che due sviluppatori hanno modificato lo stesso file nello stesso momento. Si verifica quando Git non riesce a combinare automaticamente modifiche concorrenti, per esempio sulle stesse righe o dopo una modifica strutturale.

Risolvere un conflitto significa integrare due intenzioni, non scegliere meccanicamente una versione. Il metodo di [debugging basato su ipotesi e test](/blog/effetto-osservatore-fisica-quantistica-e-l-arte-del-debugging) è utile dopo il merge, soprattutto quando cambiano [integrazioni API esterne](/blog/rails-consumare-api-esterne).

## Che cosa mostra Git

Durante il merge, Git può inserire marcatori che separano le due versioni in conflitto. Non devi conservarli nel sorgente finale: confronta il comportamento desiderato, scegli o combina le modifiche e risolvi eventuali dipendenze fra file.

Prima di procedere, controlla **git status** e il diff. Dopo la risoluzione, esegui i test e verifica che la versione risultante mantenga entrambe le funzionalità necessarie.

## Branch e aggiornamenti

I feature branch isolano il lavoro fino alla review, ma non eliminano i conflitti. Integrare regolarmente il branch principale può ridurne la dimensione. Un rebase riscrive la cronologia del branch: evita di farlo senza coordinamento su branch condivisi.

## Perché non forzare main

Un force push su un branch condiviso può sovrascrivere riferimenti a commit su cui altre persone stanno lavorando. Usa protezioni, pull request e controlli automatici dove possibile. La strategia migliore non è «mai avere conflitti», ma saperli risolvere in modo verificabile e senza perdere lavoro.


## Una risoluzione senza perdere i due cambiamenti

Supponi che un branch modifichi la validazione di un form mentre un altro aggiorna la gestione degli errori nella stessa funzione. Accettare interamente una delle due versioni può eliminare lavoro valido. Leggi entrambi i diff e ricostruisci il comportamento finale desiderato, poi rimuovi i marker di conflitto e riesegui i test. Se una modifica introduce una nuova dipendenza, controlla anche i file vicini: Git può risolvere automaticamente un merge che è comunque semanticamente errato. Evita force push sul branch condiviso senza una procedura concordata. Una pull request piccola e aggiornata spesso è più semplice da verificare di una lunga sequenza di modifiche divergenti.

**Fonti**

- [GitHub Docs — About merge conflicts](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts)
- [Git — git-merge](https://git-scm.com/docs/git-merge)
`
  },
  {
    id: "conservazione-della-massa-e-memory-leaks-in-react",
    title: "React memory leak: cleanup di effetti e listener",
    date: "2026-04-11",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "💧",
    excerpt: "Come riconoscere risorse non liberate nei componenti React e correggerle con cleanup, AbortController e verifiche nel browser.",
    tags: ["React","Memory leak","useEffect","Performance"],
    content: `
Un componente React può registrare listener, avviare timer o aprire una connessione. Se queste risorse restano attive quando non servono più, aumentano il lavoro del browser e talvolta il consumo di memoria.

Una richiesta non più pertinente deve essere annullata o ignorata quando l'Effect termina: l'articolo su [AbortController e risposte obsolete](/blog/fetch-abortcontroller-risposte-obsolete) mostra il lato asincrono. Il [modello dello stato React](/blog/entanglement-quantistico-e-i-disastri-del-global-state) aiuta a capire perché un riferimento può restare raggiungibile.

## Che cosa significa memory leak

Non ogni aggiornamento dopo uno smontaggio è una perdita di memoria. Il problema nasce quando riferimenti ancora attivi trattengono oggetti o avviano lavoro non necessario. Un listener registrato su window e mai rimosso può causare callback duplicate.

## Il cleanup degli effetti

Un effetto che crea risorse esterne dovrebbe restituire una funzione di pulizia: rimuovere gli eventi, chiudere le connessioni e cancellare gli intervalli. Una richiesta fetch può essere annullata con AbortController quando la risposta non è più pertinente.

In sviluppo React Strict Mode può aggiungere un ciclo di setup e cleanup per evidenziare comportamenti errati. La soluzione non è nascondere l'avviso, ma rendere l'effetto sicuro quando viene riavviato.

## Verifica nel browser

Usa il pannello Memory, controlla listener duplicati e ripeti la navigazione fra pagine. Osserva se le risorse tornano a stabilizzarsi. Ridurre i componenti non corregge una connessione aperta senza cleanup.


## Una prova con eventi duplicati

Considera un componente che registra un listener resize sul window quando viene montato. Se non lo rimuove al cleanup, navigare avanti e indietro può lasciare più callback attive, ciascuna con riferimenti allo stato del componente precedente. Prova a montare e smontare la pagina ripetutamente, osservando il numero di listener e l'attività del browser. In Strict Mode React può eseguire un ciclo extra di setup e cleanup durante lo sviluppo proprio per aiutarti a scoprire risorse non rilasciate. Non risolvere il sintomo disabilitando indiscriminatamente quel controllo. Se un effetto avvia una richiesta, valuta AbortController e gestisci la risposta che arriva quando l'input è già cambiato. La memoria che cresce temporaneamente non è automaticamente una perdita: cerca riferimenti che rimangono raggiungibili inutilmente.

**Fonti**

- [React — useEffect](https://react.dev/reference/react/useEffect)
- [MDN — Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)
`
  },
  {
    id: "relativita-del-tempo-e-timezone-nei-database",
    title: "Date e timezone nei database: UTC e ora locale",
    date: "2026-04-10",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🕰️",
    excerpt: "Differenza fra istanti UTC, orari locali e zone IANA; come evitare bug con data e ora legale tra database, API e browser.",
    tags: ["Database","Timezone","UTC","JavaScript"],
    content: `
Le date sono una fonte frequente di bug: un evento alle 09:00 può apparire a un'ora diversa quando passa fra browser, API e database. Serve distinguere un istante preciso da un orario civile locale.

Le zone orarie hanno conseguenze concrete su schedulazioni e query: quando interroghi dati temporali tramite [Active Record](/blog/rails-activerecord-le-basi), distingui l'istante memorizzato dalla data locale. Le [migrazioni Rails](/blog/rails-migrazioni-versionare-il-database) diventano delicate se cambi la semantica dei campi esistenti.

## Istanti e appuntamenti ricorrenti

Un timestamp di un evento passato identifica un istante. Un appuntamento «ogni lunedì alle 09:00 a Roma» richiede invece una zona geografica, perché l'offset UTC cambia con l'ora legale. Conserva la zona IANA, come Europe/Rome, quando l'intenzione dipende dall'orario locale.

## Due errori frequenti

Una stringa senza offset può essere interpretata diversamente da parser e ambienti. Aggiungere 24 ore a un istante non equivale sempre a passare al giorno successivo del calendario locale. Non confondere il formato visualizzato con il dato conservato.

## Test di confine

Verifica le transizioni dell'ora legale, gli utenti in zone differenti e i round-trip tra API e database. Nei log usa istanti non ambigui; nell'interfaccia formatta la data nella zona prevista dal requisito.


## Un appuntamento durante il cambio d'ora

Un evento ricorrente alle 09:00 Europe/Rome non può essere rappresentato per sempre da un singolo offset UTC: l'offset cambia quando entra o termina l'ora legale. Per una ricorrenza conserva la zona IANA e la regola in orario civile, calcolando gli istanti effettivi quando generi le occorrenze. Per un log di un evento già accaduto, conserva invece un istante non ambiguo, generalmente in UTC, e formatta soltanto in fase di visualizzazione. Prova le date vicine ai cambi d'ora, compresi gli orari locali che non esistono o si ripetono. Evita di aggiungere sempre 24 ore a un timestamp quando il requisito è «domani alla stessa ora locale»: sono operazioni differenti.

Dopo aver scelto come salvare l’istante, puoi [formattarlo in JavaScript con locale e fuso espliciti](/blog/javascript-intl-formattazione).

**Fonti**

- [MDN — Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)
- [MDN — Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
`
  },
  {
    id: "teoria-del-caos-effetto-farfalla-e-css-globale",
    seoTitle: "CSS globale: cascade, specificità e regressioni",
    seoDescription: "Scopri perché una regola CSS cambia più componenti. Usa DevTools per trovare la dichiarazione vincente e verifica focus, hover e modalità scura.",
    title: "CSS globale: specificità e regressioni",
    date: "2026-04-08",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🦋",
    excerpt: "Una modifica a un selettore CSS può cambiare componenti lontani dalla pagina su cui stai lavorando. Non è caos matematico, ma il comportamento prevedibile della cascade…",
    tags: ["CSS","Cascade","Specificità","Frontend"],
    content: `
Una modifica a un selettore CSS può cambiare componenti lontani dalla pagina su cui stai lavorando. Non è caos matematico, ma il comportamento prevedibile della cascade quando le regole sono troppo ampie.

Quando una regola generica cambia un componente inatteso, il problema è la superficie della cascade. Il [progressive enhancement](/blog/progressive-enhancement-funzione-base) offre una prospettiva su HTML e stati essenziali; la [UX dei form](/blog/forza-di-attrito-e-la-ux-dei-form) mostra perché focus ed errori devono restare leggibili.

## Perché una modifica si propaga

Regole come button o article agiscono su molti elementi. Specificità, ordine delle dichiarazioni, origine degli stili e cascade layers determinano quale proprietà prevale. Aggiungere selettori sempre più specifici può nascondere il problema anziché risolverlo.

## Isolare gli stili

Preferisci classi con responsabilità riconoscibili e componenti con convenzioni coerenti. CSS Modules e altre tecniche di isolamento possono ridurre le collisioni, ma non sostituiscono una buona organizzazione. Un reset globale va mantenuto solo quando è intenzionale.

## Verificare il risultato

Prova componenti riutilizzati in pagine differenti, inclusi pulsanti, campi e dialoghi. Screenshot comparison e test visuali aiutano a intercettare variazioni inattese; DevTools permette di capire quale regola ha prevalso.


## Diagnosticare la regola vincente

Quando un pulsante cambia improvvisamente aspetto dopo una modifica al layout, apri DevTools e controlla le regole effettivamente applicate. La dichiarazione vincente dipende da origine, layer, specificità e ordine, non soltanto dall'ultimo file modificato. Se un selettore generico raggiunge molte pagine, restringine lo scope invece di aggiungere !important a ogni componente che si rompe. Un test visuale con screenshot del pulsante in più stati, compresi hover, focus e disabled, può rendere visibile una regressione prima del deploy. Per i componenti riutilizzati verifica anche le dimensioni mobili e la modalità scura. Le regole di base possono restare globali, ma gli stili che appartengono a un componente dovrebbero essere riconoscibili e verificabili localmente.

**Fonti**

- [MDN — Cascade](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Cascade)
- [MDN — Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Specificity)
`
  },
  {
    id: "legge-di-gravitazione-universale-e-i-legacy-code",
    title: "Legacy code e accoppiamento tra moduli",
    date: "2026-04-13",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🪐",
    excerpt: "Individuare le dipendenze e introdurre confini testabili per ridurre la complessità del codice legacy.",
    tags: ["Legacy code","Coupling","Refactoring","Architettura"],
    content: `
Quando una modifica richiede interventi su molti moduli non correlati, il costo della manutenzione cresce. La metafora della gravità descrive la sensazione di essere trascinati nel sistema, ma il problema ingegneristico è l'accoppiamento.

Ridurre l'accoppiamento richiede identificare i confini delle responsabilità, non creare classi a caso. L'articolo sul [debito tecnico](/blog/entropia-del-codice) propone come valutare il rischio, mentre i [service object Rails](/blog/rails-service-objects) illustrano un possibile confine da testare.

## Individuare le dipendenze

Segui il percorso di una richiesta fino agli effetti sui dati. Elenca import, chiamate esterne, accessi al database e side effect. Distingui dipendenze necessarie da quelle introdotte per comodità.

## Introdurre confini

Un adapter può isolare una chiamata esterna; un test di integrazione verifica il contratto tra due moduli. Non creare astrazioni solo per ridurre il numero di import: verifica se consentono effettivamente di cambiare una parte senza romperne altre.

## Refactoring graduale

Prima di intervenire, proteggi il comportamento con un test. Scegli una modifica piccola e verificabile. Un monolite ben strutturato può essere più semplice di microservizi che introducono contratti e guasti distribuiti.


## Un confine concreto per isolare una dipendenza

Immagina una funzione che salva un ordine e invia immediatamente un messaggio a un sistema remoto. Se la chiamata fallisce, potresti non sapere quale parte è stata completata. Separare l'accesso alla rete da quello al database rende più chiari i test, ma il confine deve avere un contratto preciso: quali dati riceve, quali errori restituisce e che cosa può essere ripetuto? Inizia da un test di caratterizzazione che copra il comportamento attuale. Introduci un adapter per il sistema remoto e verifica che il risultato visibile non cambi. Solo dopo valuta refactoring ulteriori. L'obiettivo non è moltiplicare classi o layer, ma ridurre il numero di ragioni per cui una modifica in un modulo richiede di toccarne molti altri.

Quando il motivo di una scelta resta oscuro, prova a [ricostruire il contesto del codice ereditato](/blog/chi-ha-scritto-questa-roba) prima di cambiarla.

**Fonti**

- [Martin Fowler — Refactoring](https://martinfowler.com/books/refactoring.html)
- [GitHub Docs — code review](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests)
`
},
  {
    id: "non-puoi-negoziare-con-la-gravita-space-force-e-le-scadenze-assurde",
    title: "Stime software: scadenze, rischi e compromessi",
    date: "2026-04-09",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🚀",
    excerpt: "Come stimare un progetto software considerando dipendenze, incertezza, test e ambito senza nascondere il rischio.",
    tags: ["Stime software","Project management","Testing","Rischi"],
    content: `
Una scadenza può essere negoziabile, ma il lavoro necessario a garantire un risultato affidabile dipende da vincoli reali: integrazioni, test, revisioni e distribuzione. Promettere una data senza valutarli non rende il lavoro più breve.

Le stime diventano più affidabili quando includono le attività di verifica e il rischio dei sistemi esistenti. La gestione del [debito tecnico](/blog/entropia-del-codice) rende visibile parte del lavoro nascosto; un [debugging riproducibile](/blog/effetto-osservatore-fisica-quantistica-e-l-arte-del-debugging) evita di trasformare ogni problema in una correzione dell'ultimo minuto.

## Una stima ha assunzioni

Scomponi il risultato in attività verificabili. Separa lavoro noto da incognite come API poco documentate o dipendenze da fornitori. Comunica esplicitamente intervalli, vincoli e rischi invece di presentare una cifra come certezza.

## Ridurre l'ambito in sicurezza

Quando il tempo cambia, chiarisci quali funzioni sono indispensabili. Saltare test o controlli di deploy aumenta il rischio. Un MVP resta utile soltanto se soddisfa i requisiti minimi del suo scopo.

## Comunicare i cambiamenti

Rendi visibili gli impedimenti non appena emergono: ambienti non disponibili, requisiti incompleti, sistemi esterni in errore. Aggiorna le previsioni quando cambiano i fatti, anziché difendere la prima stima.


## Separare ambito, data e livello di rischio

Quando il tempo è fissato, il lavoro non si riduce automaticamente: bisogna ridiscutere l'ambito e la qualità richiesta. Per una migrazione ecommerce elenca i flussi indispensabili, come catalogo, ordini, pagamenti e redirect, poi distingue quelli che possono essere rimandati senza rompere il servizio. Una data stimata senza accesso ai sistemi esterni o senza un ambiente di test contiene un'incertezza non risolta. Documenta le dipendenze e assegna a ciascuna una verifica concreta. Se il tempo diminuisce, conserva i controlli che proteggono la correttezza dei dati e riduci funzionalità secondarie. Un rilascio limitato ma verificato è spesso preferibile a un rilascio completo che non permette di riconoscere errori o tornare indietro. Aggiorna le stime quando emergono informazioni nuove.

**Fonti**

- [Atlassian — Agile estimation](https://www.atlassian.com/agile/project-management/estimation)
- [Google SRE — Embracing Risk](https://sre.google/sre-book/embracing-risk/)
`
  },
  {
    id: "entropia-del-codice",
    title: "Debito tecnico: come migliorare la manutenibilità",
    date: "2026-04-06",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🔑",
    excerpt: "Il software non si deteriora fisicamente come un componente meccanico. Aumentano però le dipendenze, cambiano le librerie e diventano più difficili da ricostruire le…",
    tags: ["Technical debt","Refactoring","Manutenibilità","Testing"],
    content: `
Il software non si deteriora fisicamente come un componente meccanico. Aumentano però le dipendenze, cambiano le librerie e diventano più difficili da ricostruire le decisioni precedenti. «Entropia del codice» è una metafora, non una legge tecnica.

Prima di decidere un refactoring misura i punti dove il software cambia più spesso. Le [dipendenze nel legacy code](/blog/legge-di-gravitazione-universale-e-i-legacy-code) spiegano il costo dell'accoppiamento, mentre le [stime software](/blog/non-puoi-negoziare-con-la-gravita-space-force-e-le-scadenze-assurde) devono includere il tempo necessario a ridurlo.

## Come cresce il debito tecnico

Una scorciatoia può introdurre una seconda fonte di verità o un caso speciale. Se ogni modifica aggiunge un'eccezione, aumentano i percorsi da verificare. L'assenza di ownership rende più difficile decidere quali comportamenti conservare.

## Come intervenire

Proteggi con test i componenti che cambiano spesso, documenta le decisioni importanti e riduci le dipendenze inutili. Il refactoring deve mantenere il comportamento esterno mentre migliora la struttura interna.

## Indicatori utili

Tempi di risoluzione dei bug, frequenza delle regressioni e tempi di review possono aiutare a capire dove intervenire. Non trasformare il numero di righe in un obiettivo: meno codice non significa necessariamente meno complessità.


## Misurare il rischio del debito tecnico

Un modulo lungo non è necessariamente il più rischioso del progetto. Una piccola funzione invocata da molti servizi può avere un costo di modifica maggiore se il contratto non è documentato. Mappa quindi dipendenze, frequenza delle modifiche, regressioni e tempo necessario a verificare una nuova release. Se un componente genera errori ricorrenti, prepara prima test che descrivano il comportamento desiderato e poi riduci i punti in cui lo stato viene modificato. Un refactoring ampio senza criteri di uscita può introdurre nuovo debito sotto un nome diverso. Definisci un risultato misurabile, per esempio meno duplicazioni nella logica o una regressione riproducibile ora coperta da test. Non trasformare il numero di righe o di classi in un indicatore isolato della manutenibilità.

**Fonti**

- [Martin Fowler — Technical Debt Quadrant](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html)
- [Google Engineering Practices](https://google.github.io/eng-practices/review/)
`
  },
  {
    id: "equazione-del-razzo-e-il-problema-del-bundle-da-830kb",
    title: "Bundle JavaScript: ridurre il peso iniziale",
    date: "2026-04-05",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🧮",
    excerpt: "Come ottimizzare il bundle JavaScript con code splitting, import dinamici e misurazioni di rete e CPU.",
    tags: ["JavaScript","Bundle size","Code splitting","Web Performance"],
    content: `
Un bundle grande può aumentare download, parsing ed esecuzione, soprattutto su dispositivi mobili meno potenti. Il peso trasferito non è l'unico costo: uno script compresso richiede comunque lavoro sul dispositivo.

Per ridurre il JavaScript iniziale conviene separare moduli critici da codice caricato soltanto all'occorrenza: [ES Modules e import dinamici](/blog/javascript-moduli-es-import-export) spiegano il meccanismo. Il [prerendering React](/blog/react-prerender-html-metadati) rende il contenuto disponibile prima dell'idratazione.

## Misurare prima

Controlla risorse iniziali, dipendenze e tempi di esecuzione con DevTools e un bundle analyzer. Un rallentamento può dipendere dal JavaScript, ma anche dalla rete, dal server o dalle immagini.

## Caricare il codice quando serve

Route-based code splitting e import dinamici rimandano funzionalità non necessarie alla pagina corrente. Evita di includere nel bundle iniziale librerie utilizzate soltanto in sezioni secondarie. Verifica però che il lazy loading non peggiori il passaggio fra pagine.

## HTML e indicizzazione

Il prerendering rende disponibile il contenuto importante senza aspettare tutta l'esecuzione React. Per valutare l'intervento misura tempi di rendering, LCP e INP, non soltanto i kilobyte generati dalla build.


## Separare il peso scaricato dal costo eseguito

Un bundle può essere piccolo dopo la compressione ma comunque costoso da analizzare ed eseguire su un dispositivo lento. Nel pannello Performance confronta attività del main thread, tempi di scripting e momenti in cui l'utente prova a interagire. Se una libreria viene usata soltanto su una pagina secondaria, prova l'import dinamico e verifica l'effetto sulla navigazione iniziale. Il caricamento differito introduce comunque un'attesa quando quella funzione viene richiesta: misura entrambi i percorsi e mostra uno stato di caricamento comprensibile. Nel caso di contenuti SEO importanti, l'HTML prerenderizzato riduce la dipendenza dal lavoro JavaScript del browser, ma non elimina la necessità di ottimizzare gli script. Considera anche il costo di download delle immagini e la latenza del server prima di attribuire tutto il ritardo al bundle.

**Fonti**

- [web.dev — JavaScript performance](https://web.dev/learn/performance/optimize-javascript)
- [web.dev — code splitting](https://web.dev/articles/reduce-javascript-payloads-with-code-splitting)
`
  },
  {
    id: "effetto-osservatore-fisica-quantistica-e-l-arte-del-debugging",
    title: "Debugging: metodo per trovare bug riproducibili",
    date: "2026-04-07",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "⚛",
    excerpt: "Durante il debugging un log può cambiare il timing, e un breakpoint può nascondere una race condition. Non serve invocare la fisica quantistica: stai modificando il sistema…",
    tags: ["Debugging","Testing","Logging","Software engineering"],
    content: `
Durante il debugging un log può cambiare il timing, e un breakpoint può nascondere una race condition. Non serve invocare la fisica quantistica: stai modificando il sistema mentre lo osservi.

Un bug intermittente può dipendere da concorrenza o ordine delle richieste. Il [controllo di unicità in Rails](/blog/rails-unicita-database-concorrenza) offre un caso da riprodurre sotto carico, mentre il [debito tecnico](/blog/entropia-del-codice) mostra perché gli errori si accumulano quando mancano test di regressione.

## Riprodurre il problema

Registra input, ambiente, versione e risultato atteso. Riduci il caso alla sequenza minima che provoca il difetto. Confronta permessi, dipendenze e dati se accade solo in produzione, senza esporre informazioni sensibili.

## Verificare un'ipotesi alla volta

Cambia una variabile per volta. Log, metriche e tracce possono aiutare a individuare un errore, ma il componente che lo segnala non è sempre quello che lo genera. Distinguere correlazione e causa evita correzioni casuali.

## Chiudere il ciclo

Inserisci un test di regressione, controlla scenari vicini e conserva le informazioni diagnostiche utili. Una patch non è completa se non sai dimostrare che il difetto è stato corretto.


## Riprodurre una race condition

Una race condition può sparire quando inserisci un breakpoint: fermando il programma modifichi l'ordine temporale delle operazioni. Per indagarla registra identificativi, timestamp e sequenza degli eventi invece di usare soltanto console.log senza struttura. Costruisci un test che avvii due richieste concorrenti e verifichi quale stato deve prevalere, includendo il caso in cui la seconda termini prima della prima. Se modifichi contemporaneamente retry, timeout e logica di salvataggio, non saprai quale intervento ha eliminato il difetto. Cambia una variabile per volta e conserva la versione che riproduce l'errore. La correzione va confermata anche in un ambiente simile alla produzione, dove rete e carico possono produrre tempi molto diversi da localhost.

Se il problema compare in un solo ambiente, confronta [le differenze che causano il classico «sulla mia macchina funziona»](/blog/la-sindrome-del-funzionava-sulla-mia-macchina).

**Fonti**

- [Chrome DevTools — Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript/)
- [OpenTelemetry — traces](https://opentelemetry.io/docs/concepts/signals/traces/)
`
  },
  {
    id: "la-sindrome-del-funzionava-sulla-mia-macchina",
    title: "Funziona in locale ma non in produzione: come diagnosticare il deploy",
    icon: "🤖",
    date: "2026-04-04",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    excerpt: "Una checklist tecnica per distinguere errori di configurazione, build, routing e API tra sviluppo e produzione.",
    tags: ["Deploy","Configurazione","Debugging","Ambienti"],
    content: `
Quando un'applicazione funziona in locale ma non in produzione, il primo errore è attribuire il problema al codice che abbiamo appena scritto. La differenza può dipendere da configurazioni, versione del runtime, permessi, asset o accesso ai servizi esterni. Conviene raccogliere prove prima di cambiare componenti.

## Localhost e produzione non condividono tutti i vincoli

In sviluppo un server Vite può gestire le richieste di navigazione in modo diverso da un hosting statico. Un percorso valido dopo aver cliccato un link interno può restituire 404 quando lo si apre direttamente. Verifica prima la risposta HTTP della route e la configurazione del rewrite. Controlla anche URL di base, case sensitivity dei nomi dei file e presenza effettiva degli asset generati dalla build.

Le variabili d'ambiente sono un altro punto critico. Alcune vengono lette durante la build e incorporate nel bundle, altre durante l'esecuzione del servizio. Non presumere che una variabile disponibile in locale lo sia nel deploy.

## Una procedura di verifica ripetibile

Riproduci la build con la stessa versione Node e le stesse dipendenze dichiarate nel lockfile. Controlla typecheck, log di build e asset generati. Poi verifica la Network tab su una navigazione diretta, separando richieste fallite per 404, errori 401/403 e problemi CORS.

Se un'applicazione dipende da un'API esterna, testa il comportamento con una risposta valida, una risposta di errore e una rete lenta. Non inserire chiavi private nel frontend: tutto ciò che arriva al browser deve essere considerato pubblico. Registra errori utili, ma non segreti.

## Confermare la correzione

Dopo la modifica esegui lo stesso test sul dominio di preview e poi sul dominio di produzione. Una preview corretta non dimostra automaticamente che l'ambiente production abbia gli stessi permessi e le stesse variabili.

Puoi approfondire [la gestione delle variabili d'ambiente](/blog/quando-luniverso-ti-cambia-le-variabili-in-produzione) e [le immagini Docker riproducibili](/blog/principio-di-archimede-e-i-container-docker).

**Fonti**

- [Vite — Env Variables and Modes](https://vite.dev/guide/env-and-mode)
- [Vercel — Build and Deployment](https://vercel.com/docs/deployments)
`,
  },
  {
    id: "chi-ha-scritto-questa-roba",
    title: "Debito tecnico: documentare il codice per facilitarne la manutenzione",
    icon: "📝",
    date: "2026-03-30",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    excerpt: "Quando documentare le decisioni e come separare comportamento, vincoli e implementazione senza accumulare commenti inutili.",
    tags: ["Debito tecnico","Documentazione","Refactoring","Manutenibilità"],
    content: `
Il debito tecnico si manifesta quando una scelta rapida rende le modifiche future più costose. Non basta contare i commenti assenti o i nomi di variabili poco espressivi: è importante capire quali decisioni non sono più ricostruibili e quali dipendenze impediscono di evolvere il sistema in sicurezza.

## Commenti e documentazione hanno scopi diversi

Un commento utile spiega una decisione non evidente: perché un retry è limitato, perché una chiamata avviene dopo un commit o perché una determinata validazione è duplicata nel database. Ripetere in italiano ciò che fa un'istruzione leggibile può diventare rumore.

Documenta invece i contratti pubblici, le assunzioni sugli input e gli effetti collaterali. Per una sincronizzazione ordini servono almeno identificativi, stati previsti, criteri di idempotenza e gestione del fallimento. Un nome chiaro è importante, ma non sostituisce un contratto che coinvolge più sistemi.

## Un esempio di manutenzione

Immagina un controller che importa un ordine da un'API e poi aggiorna il magazzino. Se normalizzazione, persistenza e invio remoto sono mescolati nello stesso metodo, è difficile verificare quali passaggi possano essere ripetuti. Prima di riscrivere il controller, elenca i comportamenti da proteggere e aggiungi test di caratterizzazione. Poi isola soltanto il confine che crea problemi.

Quando introduci un servizio dedicato, documenta input, output, errori recuperabili e quando l'operazione produce effetti esterni. Evita di trasformare ogni singola riga in un'astrazione.

## Tenere il debito sotto controllo

Collega la manutenzione al lavoro ordinario: ogni modifica dovrebbe lasciare i moduli toccati un po' più comprensibili, senza nascondere un cambiamento funzionale dentro un refactoring enorme. Usa piccoli pull request e verifica il comportamento con test e log.

Per approfondire leggi [il refactoring del codice legacy](/blog/principio-di-inerzia-e-la-sindrome-del-non-toccare) e [i service object Rails](/blog/rails-service-objects).

**Fonti**

- [Martin Fowler — Technical Debt Quadrant](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html)
- [Google Engineering Practices — Code Review](https://google.github.io/eng-practices/review/)
`,
  },
  {
    id: "i-messaggi-di-errore-non-ti-stanno-giudicando",
    title: "Leggere errori JavaScript: stack trace, causa e riproduzione",
    icon: "⚠️",
    date: "2026-03-15",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    excerpt: "Come leggere uno stack trace, riprodurre un TypeError e verificare la correzione senza riscrivere componenti alla cieca.",
    tags: ["JavaScript","Debugging","Stack trace","React"],
    content: `
Una schermata bianca in React può dipendere da un'eccezione JavaScript, da una richiesta fallita o da un problema di rendering. Il primo passo non è aggiungere console.log ovunque: è identificare che cosa dice davvero l'errore e quando si verifica.

## Partire dal messaggio concreto

Considera \`TypeError: Cannot read properties of undefined (reading 'map')\`. Il programma ha tentato di accedere a map su un valore undefined. Questo non prova che il problema sia Array.map: indica soltanto il punto in cui un'assunzione sui dati si è rivelata falsa.

Verifica quindi da dove proviene il valore. Una prop non è stata passata? L'API restituisce una struttura diversa? Il componente renderizza prima della conclusione della richiesta? Una possibile soluzione è rappresentare esplicitamente loading, error e success, ma la scelta dipende dal contratto della funzione e dei dati.

## Leggere lo stack trace

Individua la prima riga utile del codice applicativo, separandola dai frame della libreria. Se il bundle di produzione è minificato, source map adeguate possono collegare l'errore ai file originali. Non pubblicare source map contenenti informazioni riservate senza valutare l'esposizione.

Per diagnosticare, riproduci il problema con un input noto. Poi usa breakpoint, watch expressions e Network tab per osservare il valore prima dell'operazione che fallisce. Modifica una variabile alla volta.

## Trasformare il bug in un test

Se il componente richiede un array, definisci cosa deve fare quando riceve un valore assente: mostrare uno stato vuoto, un errore o rifiutare l'input. Un fallback silenzioso con ?? [] è appropriato soltanto se l'assenza è prevista; altrimenti può nascondere una regressione nell'API.

Aggiungi un test per il caso che falliva e verifica anche l'interfaccia dopo una navigazione diretta. Per ampliare il ragionamento consulta [il debugging riproducibile](/blog/effetto-osservatore-fisica-quantistica-e-l-arte-del-debugging) e [la gestione dello stato React](/blog/entanglement-quantistico-e-i-disastri-del-global-state).

**Fonti**

- [MDN — JavaScript error reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors)
- [Chrome DevTools — Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript/)
`,
  },
  {
    id: "la-paperella-di-gomma-e-larte-di-sentirsi-stupidi",
    title: "Rubber duck debugging con un esempio e un test",
    icon: "🦆",
    excerpt: "Spiega un bug passo per passo, trova l’ipotesi sbagliata e scrivi un test di regressione a partire da un caso limite.",
    tags: ["Debugging","Problem solving","Rubber duck debugging","Testing"],
    seoTitle: "Rubber duck debugging con un esempio e un test",
    seoDescription: "Spiega un bug passo per passo, trova l’ipotesi sbagliata e scrivi un test di regressione a partire da un caso limite.",
    date: "2026-04-03",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "react-frontend",
    content: `
Quando un bug resiste a molti tentativi, descriverlo ad alta voce può aiutare a individuare assunzioni nascoste. Nel rubber duck debugging la paperella è un ascoltatore simbolico, non uno strumento tecnico.

Descrivere il bug ad alta voce è utile quando produce un caso riproducibile. Il [debugging basato su ipotesi](/blog/effetto-osservatore-fisica-quantistica-e-l-arte-del-debugging) struttura quella prova; i [test su codice legacy](/blog/principio-di-inerzia-e-la-sindrome-del-non-toccare) impediscono di rompere comportamenti già esistenti.

## Spiegare il comportamento

Quale input riceve il sistema? Quale output dovrebbe produrre? Che cosa accade invece? Esplicitare il flusso aiuta a vedere condizioni omesse o passaggi che sembravano ovvi.

## Un esempio

Una funzione calcola il prezzo finale del carrello. Spiegandone il flusso si nota che applica uno sconto prima di verificare la soglia minima, mentre il requisito prevede l'ordine opposto. Il codice è valido, ma implementa una regola differente.

## Dalla spiegazione al test

La tecnica aiuta a formulare ipotesi, non sostituisce log, test o profiler. Dopo aver individuato il passaggio sospetto, prepara un caso minimo che distingua comportamento corretto ed errato.


## Una sequenza di domande utile

Quando descrivi una funzione alla paperella, non limitarti a raccontare il codice nell'ordine in cui appare. Comincia dal contratto: quale input è valido e quale risultato deve essere restituito? Poi indica le trasformazioni e gli effetti esterni. Se il bug compare soltanto con una lista vuota, spiega perché quel caso è stato considerato oppure escluso. Questa tecnica aiuta a individuare ipotesi nascoste, ma non offre da sola una prova della correzione. Dopo la spiegazione prepara un test con input minimo che riproduca l'errore e verifica che la modifica non rompa il comportamento normale. Se il guasto dipende da concorrenza o rete, aggiungi osservabilità e simulazioni specifiche: una spiegazione orale non sostituisce il controllo degli eventi reali.

## Prova con una soglia al centesimo

Supponi che la spedizione sia gratuita a partire da 50 € di imponibile merce prima dello sconto. Con un subtotale di 50 € e 5 € di sconto, il cliente paga 45 € di merce e ha ancora diritto alla spedizione gratuita. Spiegando il flusso ad alta voce puoi isolare il passaggio dubbio: quale dei due importi arriva al confronto con la soglia? Metti un breakpoint esattamente lì e leggi il valore osservato.

Scrivi i dati del test in centesimi. Con 5.000 centesimi di subtotale e 500 di sconto ti aspetti spedizione gratuita. Con 4.999 centesimi e lo stesso sconto ti aspetti che la spedizione sia a pagamento. Il primo caso cattura l’ordine sbagliato e il secondo impedisce che una correzione allarghi la soglia per errore.

## Fermati sulla prima frase che non puoi dimostrare

Se dici «qui arriva sempre un prezzo valido», prova a risalire al punto in cui viene validato o convertito. Se dici «questo callback viene eseguito una volta», aggiungi un contatore e prova a ripetere l’azione. Quando l’osservazione smentisce la frase, riduci l’esempio finché riesci a riprodurlo con il minor numero di elementi. Conserva i valori attesi e quelli osservati nel report del bug. Chi rilegge può così ripetere la verifica senza ricostruire tutta la conversazione con la paperella.

**Approfondimenti**

- [Chrome DevTools — debugging JavaScript](https://developer.chrome.com/docs/devtools/javascript/)
`,
  },
  {
    id: "quando-luniverso-ti-cambia-le-variabili-in-produzione",
    title: "Variabili d'ambiente: evitare errori in produzione",
    icon: "🚀",
    excerpt: "Come gestire configurazione, segreti e differenze di ambiente fra sviluppo, staging e produzione.",
    tags: ["DevOps","Environment variables","Deploy","Configuration"],
    date: "2026-04-02",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    content: `
Un'applicazione può funzionare in locale e fallire dopo il deploy senza cambiamenti al codice. Possibili cause includono configurazioni diverse, versioni dei servizi, permessi e dati non rappresentativi.

Se il deploy funziona ma l'applicazione fallisce, confronta le configurazioni prima di modificare la logica. Un'[immagine Docker riproducibile](/blog/principio-di-archimede-e-i-container-docker) riduce le differenze di dipendenze; la [gestione degli errori Ruby](/blog/ruby-gestione-errori) aiuta a non nascondere il vero guasto.

## Separare configurazione e codice

Endpoint, flag e credenziali devono essere espliciti. Non inserire segreti nel repository; valida la presenza e il formato delle variabili obbligatorie all'avvio.

## Riprodurre gli ambienti

Dichiara le versioni delle dipendenze e usa build riproducibili. La presenza di una chiave non garantisce che il suo valore sia corretto: credenziali di test non devono finire in produzione.

## Rilasciare con controllo

Esegui test, controlli delle route e verifiche di configurazione. Dopo il deploy monitora errori e latenze e prevedi un rollback. Una procedura ripetibile è più affidabile di modifiche manuali dell'ultimo minuto.


## Una checklist per un deploy fallito

Supponi che l'applicazione compili, ma la prima richiesta a un'API ritorni 401. Prima di cambiare codice, verifica quale ambiente ha eseguito il deploy e se la credenziale usata in quel contesto è valida per l'endpoint. Una variabile disponibile durante la build non è necessariamente disponibile in runtime; allo stesso modo una variabile Vite destinata al browser non deve contenere segreti. Registra il tipo di errore e il contesto della richiesta, evitando di mostrare token e valori sensibili nei log. Se invece la pagina restituisce 404 quando la apri direttamente, controlla il routing del server e la presenza del documento HTML prerenderizzato. Sono due guasti diversi: trattarli insieme porterebbe a tentativi inutili. Una volta risolta la causa, documenta una verifica automatica che fallisca prima del rilascio.

**Fonti**

- [The Twelve-Factor App — Config](https://12factor.net/config)
- [OWASP — Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
`,
  },
  {
    id: "il-caffe-luniversita-e-la-magia-del-codice-asincrono",
    title: "JavaScript asincrono: quando fetch e await non bloccano la pagina",
    icon: "☕️",
    date: "2026-04-01",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    excerpt: "Cosa succede quando una fetch restituisce una Promise, quando usare await e come gestire risultati e stati del rendering.",
    tags: ["JavaScript","Fetch API","Promise","Async await"],
    content: `
Quando una funzione JavaScript chiama fetch, non riceve immediatamente il corpo della risposta. Riceve una Promise che rappresenta il risultato futuro della richiesta. Comprendere questa differenza evita errori nel rendering e nella gestione dello stato.

## La Promise rappresenta un risultato futuro

Una chiamata HTTP può impiegare tempo per motivi di rete o di elaborazione sul server. JavaScript può avviare la richiesta e continuare a eseguire altre istruzioni. Questo non significa che ogni operazione del browser sia parallela: un calcolo sincrono lungo può comunque bloccare il main thread.

La parola chiave await sospende la prosecuzione della funzione async fino al completamento della Promise, ma non blocca da sola l'intero thread. Quando due richieste sono indipendenti, Promise.all consente di attenderle insieme; quando la seconda richiede il risultato della prima, usa una sequenza esplicita.

## Un esempio con fetch

\`\`\`javascript
async function loadArticle(id) {
  const response = await fetch(\`/api/articles/\${encodeURIComponent(id)}\`);
  if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
  return response.json();
}
\`\`\`

Lo snippet assume che l'endpoint restituisca JSON valido in caso di successo. Se può restituire una risposta senza corpo, il parsing va gestito in modo differente. Una Promise rifiutata deve essere intercettata dove il programma può reagire all'errore.

## Gestire gli stati nel frontend

Un componente dovrebbe distinguere caricamento, errore e risultato disponibile. Se la persona cambia pagina o query mentre la richiesta è in corso, annulla o ignora la risposta precedente quando non è più pertinente. Evita che una risposta lenta sovrascriva dati più recenti.

Per approfondire leggi [Promise e async/await](/blog/javascript-promise-async-await) e [le richieste obsolete con AbortController](/blog/fetch-abortcontroller-risposte-obsolete).


## Attenzione agli errori di parsing

Una Promise di fetch può risolversi anche quando il server restituisce un errore HTTP: devi controllare response.ok o lo status prima di utilizzare i dati. Una risposta 204, per esempio, può non avere un corpo JSON da interpretare. Nel frontend considera quindi tre percorsi distinti: risposta valida, HTTP non riuscito e problema di rete o parsing. Un test con dati fittizi evita che l'interfaccia mostri undefined durante il caricamento. Se l'utente cambia rapidamente ricerca, collega la risposta alla richiesta che l'ha generata oppure annulla quella precedente. La parte asincrona non è soltanto scrivere await, ma progettare cosa vede la persona mentre l'operazione è ancora incerta.

**Fonti**

- [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [MDN — Async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
`,
  },
  {
    id: "sonic-pi-primo-suono-play-sleep",
    title: "Sonic Pi: play e sleep per iniziare",
    date: "2026-04-22",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎛️",
    excerpt: "Con play e sleep bastano due righe per far suonare il computer. Ecco da dove inizia il live coding.",
    tags: ["Sonic Pi", "Live Coding", "Musica"],
    content: `
Sonic Pi trasforma il computer in uno strumento che si suona scrivendo codice. Tutto parte da due comandi: \`play\`, che emette una nota, e \`sleep\`, che scandisce il tempo.

Prima di costruire un live set conviene capire il rapporto tra play e avanzamento del tempo: i [live_loop di Sonic Pi](/blog/sonic-pi-live-loop-cuore-del-live-coding) riutilizzano la stessa sequenza, mentre [cue e sync](/blog/sonic-pi-sync-cue) servono a coordinare le parti.

\`\`\`ruby
play 60      # Do centrale (numero MIDI)
sleep 0.5    # aspetta mezzo secondo
play 64      # Mi
sleep 0.5
play 67      # Sol
\`\`\`

\`play\` accetta i numeri MIDI oppure i nomi delle note come \`:c4\`, \`:e4\`, \`:g4\`. \`sleep\` non è una pausa "morta": è il metronomo del programma. Togli i \`sleep\` e le tre note suoneranno tutte insieme, come un accordo.

Premi Run: hai appena fatto musica con tre righe di codice. Da qui in poi è tutto un gioco di stratificazione.


## Da provare e verificare

Il comando play genera una nota usando il synth corrente; sleep controlla il tempo musicale prima dell'istruzione successiva. Non corrisponde a un'attesa bloccante dell'intera applicazione: Sonic Pi organizza gli eventi musicali nel proprio sistema temporale. Per iniziare prova due note a distanze diverse e confronta il risultato cambiando soltanto sleep, poi aggiungi un ciclo quando il pattern è stabile.


## Un esercizio ritmico ripetibile

Imposta un BPM costante e crea una sequenza di due note separate da sleep. Prima di introdurre loop, conta le pulsazioni e verifica se la nota successiva inizia esattamente quando previsto. Cambia soltanto sleep: un valore più piccolo riduce la distanza temporale, ma non obbliga il suono precedente a interrompersi. La durata percepita dipende anche dall'inviluppo e dal synth selezionato. Dopo questa prova introduci quattro note con la stessa distanza e registra il risultato. Un errore comune è scrivere molti comandi play senza avanzare il tempo: gli eventi possono sovrapporsi invece di formare una melodia. Scegli una nota fondamentale e una quinta, poi modifica un elemento alla volta per comprendere la relazione tra codice e ritmo.


**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-tutto-e-un-oggetto",
    title: "Ruby: oggetti, metodi e classi",
    date: "2026-04-23",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "In Ruby anche i numeri e nil rispondono a metodi. Capirlo cambia il modo in cui scrivi codice.",
    tags: ["Ruby", "Programmazione", "OOP"],
    content: `
La prima cosa che spiazza chi arriva a Ruby da JavaScript è che *tutto* è un oggetto. Non "quasi tutto": proprio tutto, numeri e \`nil\` compresi.

Capire identità e metodi degli oggetti prepara al passaggio di comportamento tramite [blocchi, Proc e lambda](/blog/ruby-blocchi-proc-lambda). Quando lavori con collezioni, [Enumerable](/blog/ruby-enumerable-map-select-reduce) mostra come applicare gli stessi messaggi a elementi differenti.

\`\`\`ruby
42.class          # => Integer
42.even?          # => true
(-5).abs          # => 5
"ciao".upcase     # => "CIAO"
nil.to_a          # => []
3.times { print "yo " }   # => yo yo yo
\`\`\`

Non esistono "funzioni globali" appiccicate ai tipi primitivi: chiami sempre un metodo su un oggetto. Anche \`3.times\` è un metodo dell'oggetto \`3\`.

Il bello è la coerenza: una volta capito il modello, esplori qualsiasi valore con \`.methods\` e scopri cosa sa fare. Ruby premia la curiosità.


## Da tenere a mente

In Ruby numeri, stringhe e simboli sono oggetti che rispondono a metodi. Non significa però che ogni operazione abbia lo stesso costo o che il linguaggio nasconda automaticamente tutti i dettagli della memoria. Usa classi per descrivere responsabilità coerenti ed evita gerarchie profonde quando basta una composizione di oggetti.


## Oggetti e identità

Un numero intero risponde a metodi come next, mentre una stringa supporta trasformazioni che non sono disponibili sugli stessi tipi. Questo non significa che tutti gli oggetti debbano essere trattati allo stesso modo. Considera due istanze con valori uguali: il loro confronto tramite == non è necessariamente una verifica dell'identità dell'oggetto. Il metodo equal? serve a un obiettivo diverso. Comprendere la distinzione aiuta quando si condividono riferimenti tra funzioni e quando si mutano strutture dati. Un piccolo esercizio consiste nel creare due stringhe con lo stesso testo, modificarne una e confrontare nuovamente contenuto e identità. Evita di fondare la logica applicativa sulla rappresentazione interna di un oggetto.

## Misura l’effetto di una modifica attraverso due riferimenti

Assegna la stessa stringa mutabile a due variabili. Aggiungi un carattere tramite la prima con << e osserva la seconda. Poi riparti e usa + per costruire una nuova stringa, assegnandola soltanto alla prima variabile. Nel primo caso entrambe vedono il testo aggiornato, nel secondo la variabile che conserva il vecchio riferimento vede ancora il testo iniziale.

Questo controllo è utile quando una funzione riceve un nome da una configurazione condivisa. Se la funzione usa strip! sul valore, può cambiare anche ciò che leggeranno gli altri chiamanti. Definisci se la funzione possiede il valore e può mutarlo, quindi scrivi un test che controlli l’argomento dopo la chiamata oltre al risultato.

**Documentazione**

- [Ruby — Documentazione del linguaggio](https://www.ruby-lang.org/en/documentation/)`,
  },
  {
    id: "rails-mvc-in-tre-minuti",
    title: "Rails MVC: Model, View e Controller",
    date: "2026-04-24",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Model, View, Controller: chi fa cosa in Rails e perché tenerli separati ti salva il progetto.",
    tags: ["Ruby on Rails", "Architettura", "MVC"],
    content: `
Rails è costruito attorno al pattern **MVC**. Tre responsabilità separate, ognuna con un compito solo.

MVC delimita il ruolo del controller, ma un'operazione che coinvolge più servizi può richiedere un [service object testabile](/blog/rails-service-objects). Per un'applicazione che restituisce JSON, il [modello API-only](/blog/rails-api-only-mode) cambia parte della rappresentazione, non le responsabilità di dominio.

- **Model**: parla col database e contiene le regole di business (\`app/models\`).
- **View**: mostra i dati all'utente (\`app/views\`).
- **Controller**: riceve la richiesta, chiede i dati al Model e sceglie la View (\`app/controllers\`).

\`\`\`ruby
class LaunchesController < ApplicationController
  def index
    @launches = Launch.upcoming.limit(10)  # Model
  end                                      # la view mostra @launches
end
\`\`\`

La regola d'oro: **fat model, skinny controller**. La logica vive nel Model, il Controller coordina soltanto. Se un controller inizia a gonfiarsi di \`if\`, è il segnale che quella logica deve traslocare altrove.


## Da verificare nella pratica

Il controller riceve una richiesta HTTP, coordina le operazioni e seleziona una risposta. Il model rappresenta dati e regole del dominio, mentre la view genera la rappresentazione destinata all'utente. Non tutto deve stare in queste tre classi: logiche di integrazione o processi complessi possono richiedere componenti dedicati. Quando una modifica è difficile da testare, controlla se il controller sta mescolando validazione, accesso ai dati e formattazione.


## Separare HTTP, dati e rappresentazione

Immagina una pagina che mostra gli ordini di un utente. Il controller identifica la risorsa richiesta e verifica l'accesso; il model incapsula query e regole legate ai dati; la view produce il markup. Se il controller comincia a orchestrare decine di chiamate a servizi esterni, non è più chiaro chi sia responsabile degli errori. Un punto di partenza è descrivere quali dati entrano e quali effetti osservabili vengono prodotti dalla request. Testa il comportamento HTTP e, separatamente, le regole che devono funzionare anche fuori dal controller. Il pattern MVC è utile proprio quando impedisce che il codice dipenda dal punto in cui viene chiamato.

Se devi ordinare risultati per pertinenza testuale, approfondisci la [ricerca full-text in PostgreSQL](/blog/rails-full-text-search-postgres).

**Documentazione**

- [Rails Guides — Getting Started](https://guides.rubyonrails.org/getting_started.html)`,
  },
  {
    id: "javascript-closure-spiegate-bene",
    title: "JavaScript closure: scope e variabili catturate",
    date: "2026-04-25",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Una funzione che 'ricorda' le variabili in cui è nata. Ecco cosa sono davvero le closure.",
    tags: ["JavaScript", "Fondamentali"],
    content: `
Una **closure** è semplicemente una funzione che continua ad avere accesso alle variabili del contesto in cui è stata creata, anche dopo che quel contesto è terminato.

Una closure cattura variabili dell'ambiente lessicale, mentre [this e il binding delle funzioni](/blog/javascript-this-binding) dipendono dalla modalità di chiamata. Per distinguere i due modelli, confronta anche [prototipi ed ereditarietà](/blog/javascript-prototipi-ereditarieta).

\`\`\`javascript
function contatore() {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
}

const next = contatore();
next(); // 1
next(); // 2  <- 'count' sopravvive tra le chiamate
\`\`\`

La funzione interna "chiude" sopra la variabile \`count\`: non è globale, non si azzera, resta privata. È il meccanismo alla base di stato incapsulato, moduli e hook di React.

Se ti sei mai chiesto perché \`useState\` funziona, la risposta breve è: closure.


## Limiti e applicazione pratica

Una closure conserva accesso all'ambiente lessicale in cui la funzione è stata creata. Non è una copia immutabile dei valori: se la variabile catturata cambia, il comportamento può riflettere il nuovo valore. Usa le closure per incapsulare stato locale o creare callback, ma controlla i riferimenti trattenuti quando una funzione rimane registrata a lungo.


## Una closure utile, ma da controllare

Una funzione che incrementa un contatore può mantenere privata la variabile count all'interno di una closure. Due contatori creati da due chiamate alla factory non condividono automaticamente quello stato. Se invece due callback catturano lo stesso oggetto, possono osservare le stesse modifiche. Un test utile crea due istanze indipendenti, incrementa soltanto la prima e confronta i valori restituiti. Considera anche il ciclo di vita: una callback registrata su un oggetto globale può mantenere in memoria dati non più necessari. La closure non perde validità quando esce la funzione esterna, ma i riferimenti che conserva hanno un costo quando restano raggiungibili.

**Documentazione**

- [MDN — Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)`,
  },
  {
    id: "web-audio-primo-oscillatore-audiocontext",
    title: "Web Audio API: AudioContext e primo oscillatore",
    date: "2026-04-26",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🔊",
    excerpt: "AudioContext e OscillatorNode: fare musica in JavaScript senza librerie, solo con il browser.",
    tags: ["Web Audio", "JavaScript", "Musica"],
    content: `
Il browser ha un sintetizzatore integrato: la **Web Audio API**. Il punto di partenza è l'\`AudioContext\`, il motore che genera e connette i suoni.

Dopo il primo oscillatore, il confronto fra [forme d'onda](/blog/web-audio-oscillatore-forme-onda) chiarisce il timbro; un [GainNode con inviluppo](/blog/web-audio-gainnode-volume-envelope) permette invece di trasformare il tono continuo in una nota controllata.

\`\`\`javascript
const ctx = new AudioContext();
const osc = ctx.createOscillator();
osc.type = "sine";          // onda sinusoidale
osc.frequency.value = 440;  // La (A4)
osc.connect(ctx.destination);
osc.start();
osc.stop(ctx.currentTime + 1); // spegni dopo 1 secondo
\`\`\`

Crei nodi e li connetti in un grafo: un oscillatore produce un'onda, la colleghi a \`destination\` (le casse) e parte. Per sicurezza l'\`AudioContext\` va avviato dopo un gesto dell'utente (un click), altrimenti il browser lo tiene sospeso.

È lo stesso concetto di Sonic Pi, ma dentro una pagina web.


## Cosa verificare

AudioContext gestisce il grafo audio del browser. Un OscillatorNode produce un segnale periodico, ma deve essere collegato a una destinazione e avviato esplicitamente. Le politiche di autoplay possono richiedere un gesto dell'utente prima che il contesto passi allo stato running. Chiudi o riutilizza correttamente il contesto, anziché crearne uno a ogni click.


## Primo test: avvio, arresto e volume

Per verificare un oscillatore nel browser, collega la sorgente a un GainNode e poi alla destination del contesto. Imposta inizialmente un gain molto basso, perché l'uscita digitale può risultare intensa. La riproduzione deve partire da un'azione dell'utente: su molti browser occorre riprendere un AudioContext sospeso dentro il gestore del click. Ogni OscillatorNode può essere avviato una sola volta; per suonare una nuova nota crea un nuovo nodo, senza ricreare tutto il contesto. Programma stop dopo una durata breve e controlla che la sorgente venga disconnessa quando non serve più. Se non senti nulla, osserva AudioContext.state prima di cambiare frequenza o parametri casualmente. Questa verifica separa problemi di permessi del browser da errori del grafo audio.

**Documentazione**

- [MDN — AudioContext](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext)`,
  },
  {
    id: "sonic-pi-live-loop-cuore-del-live-coding",
    seoTitle: "Sonic Pi live_loop per creare un beat dal vivo",
    seoDescription: "Crea due live_loop per cassa e hi-hat, aggiorna i pattern durante il playback e verifica l’allineamento di loop con durate diverse.",
    title: "Sonic Pi live_loop: scrivere musica in tempo reale",
    date: "2026-04-27",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🔁",
    excerpt: "I live_loop girano in parallelo e li modifichi mentre suonano. È qui che nasce l'improvvisazione.",
    tags: ["Sonic Pi", "Live Coding"],
    content: `
Se \`play\` e \`sleep\` sono le note, il \`live_loop\` è ciò che rende Sonic Pi uno strumento *dal vivo*. È un ciclo infinito che puoi riscrivere mentre la musica suona: premi Run e il loop si aggiorna al giro successivo, senza fermarsi.

Quando due live_loop hanno durate o partenze diverse, [cue e sync](/blog/sonic-pi-sync-cue) possono imporre riferimenti condivisi. Se stai iniziando, riparti dal rapporto elementare fra [play e sleep](/blog/sonic-pi-primo-suono-play-sleep).

\`\`\`ruby
live_loop :beat do
  sample :bd_haus
  sleep 0.5
end

live_loop :hats do
  sample :drum_cymbal_closed, amp: 0.6
  sleep 0.25
end
\`\`\`

Due \`live_loop\` girano in parallelo, ognuno col suo tempo. Cambia un valore, premi Run, ascolti la differenza all'istante. Questa immediatezza è ciò che negli algorave chiamano "suonare il codice": aggiungi un layer, ne togli un altro, tutto dal vivo.


## Da provare e verificare

live_loop ripete una sequenza identificata da un nome e permette di modificarla durante l'esecuzione. Ogni iterazione deve avere un avanzamento temporale adeguato: un loop privo di sleep o di un altro meccanismo di temporizzazione può produrre errori. Dai nomi significativi ai loop, come kick o hats, e mantieni una responsabilità musicale distinta per ciascuno.


## Aggiornare un loop mentre il set continua

Per un live semplice separa kick e hi-hat in due live_loop con nomi differenti. All'inizio usa soltanto un campione e una durata esplicita; quando entrambi sono stabili, cambia uno dei pattern e ascolta il risultato alla ripetizione successiva. Un ciclo senza un avanzamento temporale rischia di eseguire troppi eventi e interrompere la sessione. Per mantenere allineate le sezioni, ragiona in battute: se un loop dura quattro beat e un altro tre, gli accenti torneranno insieme soltanto dopo più ripetizioni. Registra una prova di un minuto per verificare l'allineamento, non fidarti esclusivamente della visualizzazione dei comandi. Se vuoi fermare un solo elemento, usa la struttura prevista dal programma anziché cancellare indiscriminatamente gli altri loop.


**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-blocchi-proc-lambda",
    title: "Ruby blocchi, Proc e lambda: differenze",
    date: "2026-04-28",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "do...end, Proc e lambda sembrano uguali ma non lo sono. Le differenze che contano davvero.",
    tags: ["Ruby", "Fondamentali"],
    content: `
I **blocchi** sono ovunque in Ruby: quel \`do...end\` (o le graffe) che passi a un metodo.

La scelta tra blocco inline e lambda conta quando riutilizzi una trasformazione con [Enumerable](/blog/ruby-enumerable-map-select-reduce). La scorciatoia [simbolo-e-commerciale](/blog/ruby-ampersand-symbol-shorthand) è appropriata solo per invocazioni semplici, non per ogni callback.

\`\`\`ruby
[1, 2, 3].each { |n| puts n }

quadrato = ->(x) { x * x }   # lambda
quadrato.call(5)             # => 25

somma = Proc.new { |a, b| a + b }
somma.call(2, 3)             # => 5
\`\`\`

Blocco, \`Proc\` e \`lambda\` sono tutti "pezzi di codice trasportabili", ma con due differenze chiave: la \`lambda\` controlla il numero di argomenti (errore se sbagli), la \`Proc\` no; e un \`return\` dentro una \`lambda\` esce dalla lambda, dentro una \`Proc\` esce dal metodo che la contiene.

Regola pratica: usa la \`lambda\` quando vuoi qualcosa che si comporta come una funzione vera.


## Da tenere a mente

Un blocco è una porzione di codice passata a un metodo. Proc permette di conservarlo in un oggetto; lambda introduce regole più simili a un metodo per il numero di argomenti e per il comportamento di return. Prova i casi con yield, blocco opzionale e chiamata da più punti prima di scegliere una forma per un'API pubblica.


## Un caso di riutilizzo

Immagina un'operazione che filtra numeri e riutilizza la regola in due punti. Un blocco inline è sufficiente se viene eseguito una sola volta; un Proc può rendere quella regola un valore passabile tra metodi. Una lambda, invece, segue controlli sugli argomenti e sul return differenti rispetto a un Proc creato con Proc.new. Queste differenze si notano soprattutto in metodi che restituiscono valori anticipatamente. Per verificarle, crea due callable con gli stessi argomenti, usa call e osserva il comportamento con un argomento mancante. Scegli la forma più chiara per chi leggerà il codice, non quella con meno caratteri.

Quando inizi a combinare più trasformazioni, gli [esempi di programmazione funzionale in Ruby](/blog/ruby-programmazione-funzionale) mostrano dove tenere gli effetti esterni.

**Documentazione**

- [Ruby Core — Proc](https://docs.ruby-lang.org/en/master/Proc.html)`,
  },
  {
    id: "rails-activerecord-le-basi",
    title: "Active Record in Rails con modelli e query",
    seoTitle: "Active Record in Rails con modelli e query",
    seoDescription: "Impara a costruire query Active Record con where, find, pluck e limit. Controlla SQL, righe caricate e casi senza risultati.",
    date: "2026-04-29",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Impara a costruire query Active Record con where, find, pluck e limit. Controlla SQL, righe caricate e casi senza risultati.",
    tags: ["Ruby on Rails", "ActiveRecord", "Database"],
    content: `
ActiveRecord è l'ORM di Rails: mappa una classe Ruby su una tabella del database e ti fa lavorare con oggetti invece che con stringhe SQL.

Una query Active Record è un'interfaccia verso SQL: le [associazioni belongs_to e has_many](/blog/rails-associazioni-has-many-belongs-to) determinano come percorri le relazioni. Prima di aggiungere una colonna per ottimizzare, valuta il ciclo di vita delle [migrazioni Rails](/blog/rails-migrazioni-versionare-il-database).

\`\`\`ruby
class Launch < ApplicationRecord
end

Launch.create(name: "Falcon 9", provider: "SpaceX")
Launch.where(provider: "SpaceX").order(:date)
Launch.find(1)

launch = Launch.first
launch.update(status: "success")
\`\`\`

Ogni metodo genera SQL sotto il cofano, ma tu ragioni in Ruby. \`where\`, \`order\`, \`limit\` restituiscono relazioni concatenabili e "lazy": la query parte solo quando i dati servono davvero.

Il rischio? Dimenticarsi che c'è un database sotto e sparare mille query senza accorgersene. Ma quello è un discorso per un altro giorno.


## Da verificare nella pratica

Active Record non elimina SQL: costruisce query SQL e le invia al database. Una relazione restituita da where può rimanere lazy finché non viene materializzata; find e metodi simili possono invece eseguire immediatamente una query. Controlla il log SQL durante lo sviluppo e usa explain per capire query costose. Le colonne usate spesso nei filtri potrebbero richiedere indici verificati sul carico reale.


## Capire quando una relazione interroga il database

Scrivere where non significa necessariamente che una query sia già stata eseguita. Una relazione può essere ulteriormente filtrata e materializzata soltanto quando serve leggerne i record. In un elenco paginato verifica quali condizioni vengono realmente inviate a SQL e quali operazioni vengono fatte in memoria. Una chiamata a all o limit non equivale a una query immediata in ogni contesto; controlla il log per vedere cosa accade. Anche la scelta degli indici dipende dalle condizioni e dall'ordinamento utilizzati. Prima di ottimizzare una chiamata Ruby, usa explain o strumenti equivalenti per individuare il costo della query che il database sta eseguendo.

## Interroga lo stesso modello per due schermate diverse

Una pagina di dettaglio conosce l’id del lancio. Può usare find e lasciare che Rails gestisca RecordNotFound come pagina 404 quando il record manca. Un filtro facoltativo può usare find_by e gestire nil per mostrare uno stato vuoto. Una pagina di riepilogo invece potrebbe aver bisogno solo dei nomi degli ultimi dieci lanci. Costruisci la selezione con una relazione e usa pluck quando ti servono solo valori.

~~~ruby
recent = Launch.where(provider: "SpaceX").order(date: :desc, id: :desc).limit(10)
puts recent.to_sql
names = recent.pluck(:name)
~~~

L’id come secondo criterio rende prevedibile l’ordine quando più lanci hanno la stessa data. to_sql mostra la query della relazione, mentre per vedere le colonne realmente selezionate da pluck consulta il log della chiamata. Se poi la vista deve invocare metodi del modello o leggere associazioni, tieni la relazione e carica i record quando servono.

## Controlla quante query produce la pagina

Apri una lista con dieci lanci e conta nel log le query che recuperano il provider, se nel tuo modello è un’associazione. Se con venti lanci raddoppiano anche quelle query, misura il caso [N+1](/blog/rails-problema-n-piu-1). Un caricamento anticipato mirato può aiutare. Ripeti la prova includendo i filtri e l’ordinamento effettivi. Confronta sia il numero di query sia le righe restituite, perché un’unica query che produce molte righe duplicate può comunque essere costosa.

**Documentazione**

- [Rails Guides — Active Record Querying](https://guides.rubyonrails.org/active_record_querying.html)`,
  },
  {
    id: "javascript-promise-async-await",
    title: "JavaScript Promise e async/await: errori comuni",
    date: "2026-04-30",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Dal callback hell alle Promise, fino ad async/await: gestire l'asincronia con eleganza.",
    tags: ["JavaScript", "Async"],
    content: `
Una **Promise** rappresenta un valore che arriverà in futuro: una risposta di rete, un file, un timer. Ha tre stati: pending, fulfilled, rejected.

Quando due chiamate indipendenti partono insieme, Promise.all cambia i tempi di attesa ma non risolve i problemi di una risposta non più pertinente. La [Fetch API e i controlli HTTP](/blog/javascript-fetch-api) aiutano a gestire il risultato; [AbortController](/blog/fetch-abortcontroller-risposte-obsolete) gestisce richieste che non servono più.

\`\`\`javascript
async function caricaUtente(id) {
  try {
    const res = await fetch("/api/users/" + id);
    const user = await res.json();
    return user;
  } catch (err) {
    console.error("Richiesta fallita", err);
  }
}
\`\`\`

\`async/await\` è solo zucchero sintattico sulle Promise: \`await\` mette in pausa la funzione finché la Promise non si risolve, senza bloccare il resto della pagina. Il codice si legge dall'alto in basso come se fosse sincrono.

Ricorda: \`await\` funziona solo dentro una funzione \`async\`, e avvolgere tutto in \`try/catch\` è ciò che ti salva quando la rete fa i capricci.


## Limiti e applicazione pratica

async/await rende più leggibile il codice basato su Promise, ma non trasforma automaticamente operazioni sequenziali in operazioni parallele. Due await consecutivi possono introdurre attese non necessarie quando le richieste sono indipendenti. Gestisci gli errori con try/catch dove puoi davvero reagire e usa Promise.all solo quando ha senso fallire insieme alle operazioni concorrenti.


## Sequentiale o concorrente?

Supponi di richiedere in parallelo informazioni su un prodotto e un elenco di categorie, perché le due risposte non dipendono l'una dall'altra. Due await consecutivi possono introdurre un'attesa inutile, mentre Promise.all avvia entrambe le operazioni e raccoglie i risultati quando sono pronti. Se una richiesta dipende dall'ID restituito dall'altra, l'esecuzione sequenziale è invece corretta. In caso di errore, decidi se una risposta parziale è utilizzabile: Promise.all fallisce quando uno degli elementi rifiuta, mentre allSettled permette di esaminare gli esiti indipendentemente. Prova artificialmente timeout e fallimenti per verificare cosa vede l'utente.

Quando l’ordine dei log sorprende, la guida all’[event loop di JavaScript](/blog/javascript-event-loop-come-funziona) segue separatamente task e microtask.

**Documentazione**

- [MDN — Async Function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)`,
  },
  {
    id: "web-audio-oscillatore-forme-onda",
    title: "Web Audio OscillatorNode: sine, square e sawtooth",
    date: "2026-05-01",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "〰️",
    excerpt: "sine, square, sawtooth, triangle: come cambia il timbro e perché il suono grezzo è più ricco.",
    tags: ["Web Audio", "Sintesi", "Musica"],
    content: `
Un \`OscillatorNode\` produce quattro forme d'onda predefinite, e ognuna ha un carattere sonoro diverso.

La scelta della forma d'onda determina le armoniche di partenza, ma non la durata della nota: per questo occorre controllare [gain e inviluppo](/blog/web-audio-gainnode-volume-envelope). La [prima configurazione di AudioContext](/blog/web-audio-primo-oscillatore-audiocontext) descrive il percorso minimo del segnale.

\`\`\`javascript
osc.type = "sine";     // pulito, dolce (flauto)
osc.type = "square";   // cavo, retro (chiptune 8-bit)
osc.type = "sawtooth"; // ricco, tagliente (bassi e lead)
osc.type = "triangle"; // morbido ma corposo
\`\`\`

Il motivo è nella fisica: la sinusoide è una frequenza pura, mentre \`square\` e \`sawtooth\` contengono molte armoniche sovrapposte. Più armoniche significa timbro più ricco da scolpire poi con i filtri.

Vuoi un basso acido? Parti da \`sawtooth\` e togli le alte con un filtro passa-basso. Vuoi un suono da Game Boy? \`square\` e sei a casa. La sintesi sottrattiva è tutta qui: parti da un'onda ricca e togli ciò che non serve.


## Cosa verificare

Un oscillatore genera onde periodiche. Le forme sine, square, sawtooth e triangle hanno contenuti armonici differenti, ma la percezione dipende anche da volume, frequenza, filtri e dispositivo di ascolto. OscillatorNode emette un segnale finché non viene arrestato: per una nota musicale serve anche un inviluppo di ampiezza, di solito tramite GainNode.


## Ascoltare un confronto corretto

Prepara quattro pulsanti che usano la stessa nota e lo stesso inviluppo, cambiando soltanto type dell'OscillatorNode fra sine, triangle, square e sawtooth. Tieni basso il livello e confronta a volume percepito simile: una forma ricca di armoniche può sembrare più forte anche se il gain numerico non cambia. Collega poi un filtro lowpass e ascolta come cambiano le armoniche superiori. Una forma d'onda non è una melodia e un oscillatore continuo non definisce da solo un'articolazione musicale. Per ottenere note distinte, usa un GainNode che applichi un breve attacco e rilascio. Verifica che ogni sorgente venga terminata dopo il suono, così più click non accumulano oscillatori attivi.

Per usare lo stesso oscillatore come elemento di uno strumento che suona più note, vedi [come gestire le voci di un synth polifonico](/blog/web-audio-synth-polifonico).

**Documentazione**

- [MDN — OscillatorNode](https://developer.mozilla.org/en-US/docs/Web/API/OscillatorNode)`,
  },
  {
    id: "sonic-pi-sample-libreria-integrata",
    title: "Sonic Pi sample: scegliere e trasformare i suoni",
    date: "2026-05-02",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🥁",
    excerpt: "Sonic Pi ha decine di campioni integrati. Con sample inneschi drum e texture in una riga.",
    tags: ["Sonic Pi", "Campioni", "Ritmo"],
    content: `
Oltre a sintetizzare note, Sonic Pi include una libreria di **campioni** pronti: batterie, texture, effetti. Li richiami con \`sample\` seguito da un simbolo.

Prima di assemblare una [drum machine](/blog/sonic-pi-drum-machine) è utile conoscere i campioni e la loro durata. Lo [slicing dei sample](/blog/sonic-pi-slicing-campioni) mostra come usare frammenti dello stesso suono per creare variazioni.

\`\`\`ruby
sample :bd_haus                  # cassa
sample :sn_dolf                  # rullante
sample :loop_amen                # break storico
sample :ambi_choir, rate: 0.5    # più lento e più grave
sample :bd_haus, amp: 2, rpan: -1 # più forte, a sinistra
\`\`\`

I parametri sono la parte divertente: \`rate\` cambia velocità e intonazione, \`amp\` il volume, \`pan\` la posizione stereo, \`start\` e \`finish\` tagliano il campione (da 0 a 1).

Scrivi \`sample\` e usa l'autocompletamento per esplorare le famiglie: \`:drum_\`, \`:ambi_\`, \`:loop_\`, \`:elec_\`. È una miniera per costruire ritmi in pochi secondi.


## Da provare e verificare

sample riproduce un campione dalla libreria disponibile o da un percorso supportato. Amp controlla l'ampiezza, rate modifica velocità e altezza e beat_stretch adatta un campione a una durata musicale. Queste opzioni non hanno sempre lo stesso effetto percettivo: valori estremi possono produrre artefatti. Controlla la durata effettiva del sample rispetto al tuo pattern.


## Confrontare un sample prima e dopo le trasformazioni

Scegli un campione di cassa dalla libreria e riproducilo prima senza effetti, poi con un rate diverso e infine con beat_stretch. Il primo confronto modifica velocità e altezza, mentre beat_stretch tenta di adattare la durata: l'esito dipende dal materiale originale e può introdurre artefatti. Controlla quanto dura effettivamente il sample per evitare che la coda invada la battuta successiva. Se imposti un amp molto alto su campioni già compressi, la somma dei colpi può diventare eccessiva. Per un pattern stabile definisci un BPM e una griglia di sleep, poi cambia un parametro per ascoltarne l'effetto. Evita di applicare tutte le trasformazioni insieme, perché diventa difficile capire quale ha prodotto il risultato.


**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-enumerable-map-select-reduce",
    title: "Ruby Enumerable: map, select e reduce",
    date: "2026-05-03",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "In Ruby raramente scrivi un ciclo for. Il modulo Enumerable ti dà metodi espressivi che dicono cosa vuoi, non come ottenerlo.",
    tags: ["Ruby", "Enumerable"],
    content: `
In Ruby raramente scrivi un ciclo \`for\`. Il modulo \`Enumerable\` ti dà metodi espressivi che dicono *cosa* vuoi, non *come* ottenerlo.

Per capire map, select e reduce serve distinguere la funzione passata al metodo dal risultato della trasformazione: [blocchi e lambda](/blog/ruby-blocchi-proc-lambda) esplicitano quella differenza. Se lavori su hash di riepilogo, i [metodi di Hash](/blog/ruby-hash-metodi-utili) completano il percorso.

\`\`\`ruby
numeri = [1, 2, 3, 4, 5, 6]

numeri.map { |n| n * 2 }               # => [2, 4, 6, 8, 10, 12]
numeri.select { |n| n.even? }          # => [2, 4, 6]
numeri.reduce(0) { |sum, n| sum + n }  # => 21
numeri.sum                             # => 21 (scorciatoia)
\`\`\`

\`map\` trasforma, \`select\` filtra, \`reduce\` aggrega. Si concatenano: \`numeri.select(&:even?).map { |n| n ** 2 }\`.

Quel \`&:even?\` è la forma compatta di \`{ |n| n.even? }\`. Una volta presa la mano, i cicli manuali ti sembreranno rumore inutile.


## Da tenere a mente

map trasforma ogni elemento, select ne filtra una parte e reduce accumula un risultato. Le tre operazioni non sono equivalenti e possono richiedere allocazioni differenti. Per elaborare raccolte molto grandi valuta Enumerator e lazy; per operazioni che accedono al database controlla se una query SQL potrebbe evitare di materializzare tutti i record in memoria.


## Tre risultati differenti

Prendi un elenco di importi. Con map puoi convertire ciascun importo in centesimi; con select puoi conservare solo gli importi positivi; con reduce puoi calcolarne il totale. Concatenare tre trasformazioni rende il flusso espressivo, ma può allocare raccolte intermedie. Se il risultato finale è soltanto un totale, considera una singola aggregazione oppure un enumeratore lazy quando serve elaborare una sequenza grande. Un test utile parte da array vuoto, valori negativi e numeri decimali, verificando anche quale tipo viene restituito. In ambito finanziario conviene definire precisione e arrotondamento prima di applicare questi metodi.


Quando il risultato deve essere restituito da una API, verifica anche la semantica dell'array vuoto: una collezione senza elementi non corrisponde necessariamente a un errore di elaborazione.

## Ferma una sequenza quando hai abbastanza risultati

Supponi di voler vedere soltanto i primi tre numeri pari di una sequenza molto lunga. Con select su un array, Ruby prepara l’intero risultato prima di prendere i primi tre elementi. Una pipeline lazy può invece fermarsi quando li ha trovati.

~~~ruby
matches = (1..1_000_000).lazy.select(&:even?).take(3).force
# [2, 4, 6]
~~~

Metti temporaneamente una stampa dentro il blocco di select e ripeti con un intervallo da 1 a 20. Nella versione lazy i controlli si fermano a 6. Se lo schema di filtro rende impossibile trovare abbastanza risultati, un intervallo finito si esaurisce comunque. Con un generatore senza fine, stabilisci un limite esplicito sugli elementi che accetti di esaminare.

Per ordinare istanze che definiscono un proprio confronto, approfondisci [come funziona Comparable in Ruby](/blog/ruby-comparable-enumerable-custom).

**Documentazione**

- [Ruby Core — Enumerable](https://docs.ruby-lang.org/en/master/Enumerable.html)`,
  },
  {
    id: "rails-migrazioni-versionare-il-database",
    title: "Rails migrations: cambiare lo schema in sicurezza",
    date: "2026-05-04",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Le migrazioni descrivono lo schema in Ruby e lo versionano nel tempo. Niente più ALTER TABLE a mano.",
    tags: ["Ruby on Rails", "Database", "Migrazioni"],
    content: `
Una **migrazione** è un file Ruby che descrive una modifica allo schema del database. È versionata, reversibile e condivisa col team: il "git" della struttura dati.

Una migrazione modifica lo schema che [Active Record interroga](/blog/rails-activerecord-le-basi), ma non garantisce la compatibilità con tutte le versioni dell'app. Se introduci chiavi esterne o vincoli, verifica anche le [associazioni Rails](/blog/rails-associazioni-has-many-belongs-to).

\`\`\`ruby
class CreateLaunches < ActiveRecord::Migration[7.1]
  def change
    create_table :launches do |t|
      t.string :name, null: false
      t.string :provider
      t.datetime :net       # No Earlier Than
      t.timestamps
    end
    add_index :launches, :provider
  end
end
\`\`\`

Lanci \`rails db:migrate\` e la tabella nasce; \`rails db:rollback\` la annulla. Il metodo \`change\` è abbastanza intelligente da sapere come invertire la maggior parte delle operazioni.

La regola: mai modificare una migrazione già eseguita in produzione. Ne crei una nuova. Lo storico deve restare fedele a ciò che è successo davvero.


## Da verificare nella pratica

Le migrazioni versionano le trasformazioni dello schema, ma non sono una copia del database e non ripristinano automaticamente i dati persi. Su tabelle grandi, aggiungere un indice o una colonna con vincoli può avere impatti operativi. Prima del deploy valuta compatibilità con il codice ancora in esecuzione e separa le modifiche incompatibili in passaggi progressivi. Verifica migrazione e rollback su un ambiente rappresentativo.


## Migrazioni compatibili con il deploy

Aggiungere una colonna è spesso semplice; rinominarne una usata dal codice già distribuito può essere molto più rischioso. Se durante il deploy circolano contemporaneamente due versioni dell'applicazione, entrambe devono funzionare sullo schema disponibile. Una strategia graduale consiste nell'introdurre il nuovo campo, aggiornare il codice affinché lo legga e lo scriva quando necessario, migrare i dati e rimuovere il vecchio campo solo dopo la transizione. Testa la procedura su dati rappresentativi, specialmente per tabelle grandi. Un rollback dell'applicazione non annulla automaticamente modifiche distruttive già applicate al database: pianifica esplicitamente la reversibilità prima di avviare la migrazione.

**Documentazione**

- [Rails Guides — Active Record Migrations](https://guides.rubyonrails.org/active_record_migrations.html)`,
  },
  {
    id: "javascript-event-loop-come-funziona",
    title: "Event loop JavaScript: task e microtask",
    date: "2026-05-05",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Un solo thread ma tutto sembra parallelo. Come JavaScript gestisce l'asincronia con la coda degli eventi.",
    tags: ["JavaScript", "Runtime", "Async"],
    content: `
JavaScript ha **un solo thread**: esegue una cosa alla volta. Allora come fa a gestire timer, click e richieste di rete senza congelarsi? Grazie all'**event loop**.

Un callback non esegue prima che il main thread lo consenta: l'uso di [Promise e async/await](/blog/javascript-promise-async-await) modifica la composizione dell'attesa, non rende gratuito il calcolo. I [Web Worker](/blog/javascript-web-workers) sono un'alternativa quando il lavoro è realmente CPU-bound.

\`\`\`javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// Output: 1, 4, 3, 2
\`\`\`

Il codice sincrono gira per primo (1, 4). Poi l'event loop svuota la **microtask queue** (le Promise, quindi 3) e solo dopo la **macrotask queue** (i timer, quindi 2).

Ecco perché un \`setTimeout(fn, 0)\` non è davvero immediato: si mette in coda. E perché un ciclo pesante e sincrono blocca l'intera pagina: finché non finisce, l'event loop non gira. Spezza i lavori lunghi, o passali a un Web Worker.


## Limiti e applicazione pratica

L'event loop non impedisce che il main thread venga bloccato: una funzione sincrona lunga può ritardare input e rendering. Le callback di Promise entrano nella coda delle microtask, mentre i callback di timer sono task che non possono essere eseguiti prima della fine del lavoro corrente. setTimeout con ritardo zero non garantisce un'esecuzione immediata; per calcoli pesanti valuta i Web Worker.


## Priorità dei task e fluidità della UI

Un setTimeout a zero millisecondi non interrompe il codice sincrono che sta già eseguendo. Allo stesso modo, un lungo ciclo di microtask può ritardare il rendering se continua ad aggiungere lavoro senza lasciare spazio al browser. Un esempio concreto è una ricerca che elabora migliaia di risultati mentre l'utente prova a digitare: il problema non è soltanto la rete, ma il lavoro sul main thread. Misura i long task con DevTools e valuta chunk di lavoro più piccoli o Web Worker per calcoli pesanti. Lo scheduler non garantisce che una callback venga eseguita a un istante preciso, perciò evita di usarlo come orologio rigoroso.

Per un esempio introduttivo che parte da una richiesta in attesa, leggi [come ragionare sul codice asincrono](/blog/il-caffe-luniversita-e-la-magia-del-codice-asincrono).

**Documentazione**

- [MDN — Execution Model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)`,
  },
  {
    id: "web-audio-gainnode-volume-envelope",
    title: "GainNode e ADSR: controllare l'ampiezza",
    date: "2026-05-06",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎚️",
    excerpt: "Il volume non è un numero fisso: con il GainNode disegni attacco e rilascio per suoni naturali.",
    tags: ["Web Audio", "Sintesi"],
    content: `
Se colleghi un oscillatore direttamente alle casse, senti un "click" fastidioso all'accensione e allo spegnimento. Serve un **GainNode** per controllare il volume nel tempo: l'inviluppo.

L'inviluppo rende musicalmente utilizzabili le [forme d'onda dell'oscillatore](/blog/web-audio-oscillatore-forme-onda), e un [filtro biquad](/blog/web-audio-biquadfilter) permette di modificarne le armoniche senza confondere timbro e volume.

\`\`\`javascript
const gain = ctx.createGain();
osc.connect(gain);
gain.connect(ctx.destination);

const now = ctx.currentTime;
gain.gain.setValueAtTime(0, now);
gain.gain.linearRampToValueAtTime(1, now + 0.02); // attacco
gain.gain.linearRampToValueAtTime(0, now + 0.5);  // rilascio
osc.start(now);
\`\`\`

Invece di accendere e spegnere di colpo, fai salire e scendere il volume con delle rampe: è l'inviluppo di ampiezza (il classico ADSR: Attack, Decay, Sustain, Release).

È la differenza tra un beep da sveglia e una nota di pianoforte. Il timbro non sta solo nell'onda: sta anche in *come* il suono nasce e muore.


## Cosa verificare

GainNode moltiplica il segnale in ingresso e può essere automatizzato tramite AudioParam. Per evitare click, non interrompere bruscamente l'onda: programma rampe con setTargetAtTime o linearRampToValueAtTime, rispettando i tempi degli eventi. Un inviluppo musicale completo può includere attack, decay, sustain e release, ma i valori dipendono dal suono desiderato.


## Evitare click tra una nota e l'altra

Se interrompi bruscamente un segnale mentre la forma d'onda ha ampiezza diversa da zero, puoi introdurre una discontinuità udibile. Per evitarla applica un inviluppo con una breve rampa di attacco e una di rilascio tramite i metodi di AudioParam. Non tutti gli strumenti hanno bisogno dello stesso ADSR: una cassa usa tempi molto diversi da un pad. Prepara una nota di test e cambia soltanto release, osservando quando la coda si sovrappone alla nota successiva. Ricorda che GainNode controlla l'ampiezza, non i decibel in maniera lineare. Anche con singole voci moderate, la somma di più oscillatori può saturare il mix: controlla il livello del bus finale.

**Documentazione**

- [MDN — GainNode](https://developer.mozilla.org/en-US/docs/Web/API/GainNode)`,
  },
  {
    id: "sonic-pi-use-synth-scegliere-sintetizzatori",
    title: "Sonic Pi use_synth: timbri e parametri",
    date: "2026-05-07",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎹",
    excerpt: "Da :prophet a :tb303: con use_synth scegli il sintetizzatore e trasformi completamente il suono.",
    tags: ["Sonic Pi", "Sintesi"],
    content: `
La stessa nota cambia completamente a seconda del sintetizzatore che la produce. In Sonic Pi lo scegli con \`use_synth\`.

Scegliere un synth modifica la risposta del suono: una [bassline TB-303](/blog/sonic-pi-bassline-tb303) chiarisce l'effetto della risonanza, mentre i [sample](/blog/sonic-pi-sample-libreria-integrata) mostrano un'alternativa alla sintesi.

\`\`\`ruby
use_synth :prophet
play :e3, release: 2

use_synth :tb303      # il synth acid per eccellenza
play :e2, release: 0.3, cutoff: 90

use_synth :dsaw       # detuned saw, grasso
play :e3, release: 1
\`\`\`

Ogni synth ha i suoi parametri: \`cutoff\` (quanto è aperto il filtro), \`release\` (quanto dura la coda), \`sustain\`, \`attack\`. Il \`:tb303\` con un \`cutoff\` che si muove è la firma della musica acid.

Prova a suonare la stessa sequenza cambiando solo \`use_synth\`: è il modo più veloce per capire quanto il timbro conti più delle note.


## Da provare e verificare

use_synth sceglie il sintetizzatore usato dalle chiamate play successive nello stesso contesto. Due synth possono avere parametri differenti e rispondere diversamente a cutoff, release e inviluppo. Non scegliere un timbro soltanto dal nome: confronta più synth sulla stessa nota e durata, regolando il livello per evitare di confondere volume e carattere sonoro.


## Timbro e inviluppo sono due scelte differenti

Confronta due sintetizzatori suonando la stessa nota e usando la stessa durata. Prima lascia i valori di default, poi intervieni su attack, sustain o release quando il synth supporta queste opzioni. Alcuni suoni hanno code lunghe e possono sovrapporsi se ripeti il pattern rapidamente. La differenza fra un timbro percussivo e un pad non dipende soltanto dal nome del sintetizzatore: conta la risposta nel tempo e il contenuto armonico. Se introduci un filtro, regola la risonanza con prudenza e abbassa il volume durante il confronto. Una buona prova registra quattro battute con un synth e quattro con l'altro, senza cambiare note o BPM. Solo così il contrasto timbrico diventa evidente.


**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-symbol-vs-string",
    title: "Ruby symbol vs string: quando usarli",
    date: "2026-05-08",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "In Ruby vedi ovunque cose come :name e ti chiedi perché non una stringa \"name\". La differenza è concreta.",
    tags: ["Ruby", "Fondamentali"],
    content: `
In Ruby vedi ovunque cose come \`:name\` e ti chiedi perché non una stringa \`"name"\`. La differenza è concreta.

Una chiave String e una chiave Symbol non sono intercambiabili: nel lavoro con [Hash](/blog/ruby-hash-metodi-utili) questa differenza causa spesso dati mancanti. La [scorciatoia &:method](/blog/ruby-ampersand-symbol-shorthand) usa i simboli per un altro scopo, cioè creare una callback.

\`\`\`ruby
"ciao".object_id   # => cambia ogni volta (nuovo oggetto)
"ciao".object_id
:ciao.object_id    # => sempre lo stesso
:ciao.object_id
\`\`\`

Un **symbol** è immutabile e unico in memoria: esiste una sola istanza di \`:ciao\` in tutto il programma. Una **string** è mutabile e ogni letterale crea un nuovo oggetto.

Per questo i simboli sono perfetti come chiavi di hash e nomi/identificatori (\`user[:email]\`, \`validates :name\`), mentre le stringhe servono per il testo che manipoli o mostri all'utente. Regola spannometrica: se è un'etichetta, usa un simbolo; se è contenuto, usa una stringa.


## Da tenere a mente

Una String è una sequenza di caratteri modificabile, salvo congelamento; un Symbol rappresenta un identificatore immutabile. Non sostituire tutte le stringhe con simboli per presunte ottimizzazioni: scegli il tipo in base al significato dei dati. Per input provenienti dall'esterno, valida sempre i valori consentiti prima di trasformarli in chiavi di logica applicativa.


## Chiavi e dati provenienti dall'esterno

Un Hash di configurazione può usare simboli come :timeout o :host perché rappresentano nomi stabili controllati dal programma. Un valore inserito da una persona, invece, non diventa automaticamente un identificatore valido solo perché lo si converte in simbolo. Se ricevi JSON da un'API, chiarisci se le chiavi sono stringhe e applica una normalizzazione in un solo punto. Il test più semplice verifica cosa accade quando accedi allo stesso Hash tramite "name" e :name: in Ruby sono chiavi distinte. Preferire una convenzione coerente è più importante di una presunta differenza di prestazioni non misurata.

Quando il valore serve come testo da riconoscere o trasformare, usa gli [esempi di sostituzione con String e Regexp](/blog/ruby-stringhe-gsub-regex).

**Documentazione**

- [Ruby Core — Symbol](https://docs.ruby-lang.org/en/master/Symbol.html)`,
  },
  {
    id: "rails-associazioni-has-many-belongs-to",
    title: "Rails associations: belongs_to e has_many",
    date: "2026-05-09",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "has_many e belongs_to collegano le tabelle e ti regalano metodi comodi per navigarle.",
    tags: ["Ruby on Rails", "ActiveRecord", "Database"],
    content: `
Le **associazioni** dicono a Rails come i modelli sono collegati, e in cambio ti danno metodi per muoverti tra i dati senza scrivere join a mano.

Una belongs_to rende più semplice navigare il modello, ma il numero di query dipende da come carichi i record: il [problema N+1](/blog/rails-problema-n-piu-1) si manifesta spesso proprio qui. Quando aggiungi vincoli alla relazione, usa [migrazioni compatibili](/blog/rails-migrazioni-versionare-il-database).

\`\`\`ruby
class Provider < ApplicationRecord
  has_many :launches, dependent: :destroy
end

class Launch < ApplicationRecord
  belongs_to :provider
end

spacex = Provider.find_by(name: "SpaceX")
spacex.launches.count          # tutti i lanci del provider
launch.provider.name           # dal lancio al provider
spacex.launches.create(name: "Starship")
\`\`\`

\`belongs_to\` vuole la colonna \`provider_id\` sulla tabella dei lanci (la crei in migrazione con \`t.references :provider\`). Da lì Rails costruisce le query giuste.

Aggiungi \`dependent: :destroy\` e cancellando un provider elimini anche i suoi lanci: comodo, ma usalo con la testa.


## Da verificare nella pratica

Le associazioni descrivono le relazioni tra modelli, ma vanno mantenute coerenti con i vincoli del database. Una belongs_to non implica automaticamente che ogni record esistente abbia una riga collegata: dipende da validazioni, nullability e dati. Evita di risolvere la presenza con query dentro ogni ciclo; una lista di record che carica le associazioni una per volta produce il problema N+1. Per le operazioni distruttive definisci esplicitamente le dipendenze.


## Modellare relazioni e cancellazioni

Considera un ordine con più righe. Una associazione has_many rende comodo esplorare le righe, ma non determina da sola cosa deve succedere quando l'ordine viene eliminato. Devi definire vincoli sulle chiavi esterne, regole di dipendenza e politica di conservazione dei dati. La relazione inversa belongs_to può avere requisiti di presenza differenti a seconda del dominio. Per evitare query ripetute in un elenco usa un caricamento anticipato adeguato, ma controlla anche quante righe vengono materializzate. Un test utile crea un ordine con due righe, tenta la cancellazione e verifica che il risultato corrisponda alla regola applicativa e al vincolo database.

**Documentazione**

- [Rails Guides — Association Basics](https://guides.rubyonrails.org/association_basics.html)`,
  },
  {
    id: "javascript-metodi-array-essenziali",
    title: "JavaScript Array: map, filter, reduce e find",
    date: "2026-05-10",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "map, filter, reduce, find, some: il coltellino svizzero per lavorare con le liste senza cicli.",
    tags: ["JavaScript", "Array"],
    content: `
Come in Ruby, anche in JavaScript i cicli \`for\` sono quasi sempre sostituibili da metodi più espressivi.

La scelta fra map, filter e reduce dipende dal risultato richiesto. Il [destructuring](/blog/javascript-destructuring) rende più chiara la lettura degli oggetti trasformati, mentre [Set e Map](/blog/javascript-set-e-map) aiutano quando devi costruire un indice o deduplicare record.

\`\`\`javascript
const nums = [1, 2, 3, 4, 5];

nums.map((n) => n * 2);        // [2, 4, 6, 8, 10]
nums.filter((n) => n % 2 === 0); // [2, 4]
nums.reduce((acc, n) => acc + n, 0); // 15
nums.find((n) => n > 3);       // 4
nums.some((n) => n > 4);       // true
nums.every((n) => n > 0);      // true
\`\`\`

Sono tutti **immutabili** (tranne pochi come \`sort\` e \`reverse\`): non modificano l'array originale, ne restituiscono uno nuovo. Questo li rende perfetti in React, dove mutare lo stato è vietato.

Si concatenano leggendosi come una frase: \`utenti.filter(attivo).map(nome)\`. Il codice diventa una pipeline di trasformazioni, non un labirinto di indici.


## Limiti e applicazione pratica

map crea un nuovo array, filter seleziona elementi e find restituisce il primo corrispondente. Non tutte le operazioni sono innocue: sort modifica l'array originale, mentre toSorted produce una copia. Quando lavori con oggetti annidati, copiare l'array non clona automaticamente ogni elemento. Controlla i casi vuoti e valuta la leggibilità prima di concatenare molte trasformazioni.


## Scegliere il metodo secondo il risultato

Per trovare il primo elemento che soddisfa una condizione usa find, non filter seguito dall'accesso alla prima posizione, se non ti serve l'intera lista. Per sapere se esiste almeno una corrispondenza, some descrive meglio l'intenzione. Ricorda che map produce un nuovo array ma non clona automaticamente gli oggetti contenuti: se il callback modifica un oggetto esistente, altre parti del programma possono osservare il cambiamento. Un test utile verifica input vuoto, duplicati e oggetti condivisi. Se l'elenco proviene da una chiamata API, controlla anche che il tipo atteso sia effettivamente un array prima di invocare questi metodi.

Se gli elementi arrivano uno alla volta o il chiamante può fermarsi presto, vedi [come produrre valori con i generatori JavaScript](/blog/javascript-generatori).

**Documentazione**

- [MDN — Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)`,
  },
  {
    id: "web-audio-grafo-nodi-connect",
    title: "Web Audio graph: connect e catena del segnale",
    date: "2026-05-11",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🕸️",
    excerpt: "Sorgenti, effetti, destinazione: l'audio nel browser è un grafo di nodi che colleghi con connect.",
    tags: ["Web Audio", "Architettura"],
    content: `
La Web Audio API ragiona come una pedaliera per chitarra: hai delle **sorgenti**, dei nodi di **elaborazione** e una **destinazione**, e li colleghi con \`connect\`.

Una connessione diretta genera un percorso, ma un [GainNode](/blog/web-audio-gainnode-volume-envelope) o un [BiquadFilterNode](/blog/web-audio-biquadfilter) introdotto nel mezzo ne cambia comportamento e controllabilità.

\`\`\`javascript
// sorgente -> filtro -> volume -> casse
osc.connect(filter);
filter.connect(gain);
gain.connect(ctx.destination);
\`\`\`

Il segnale scorre da sinistra a destra lungo le connessioni. Un nodo può alimentarne più di uno (splitti il segnale) e più nodi possono confluire nello stesso (li mixi).

Questo modello dichiarativo è potente: costruisci una catena una volta, poi ti limiti a cambiare i parametri (frequenza del filtro, volume) nel tempo. Capito il grafo, tutto il resto della Web Audio API sono solo nodi diversi da incastrare.


## Cosa verificare

Nel Web Audio API i nodi formano un grafo: una sorgente passa attraverso filtri, gain ed effetti prima di raggiungere la destinazione. connect crea collegamenti che possono sdoppiare o sommare segnali; una connessione non prevista può far percepire il suono due volte. Controlla il percorso dry e wet degli effetti e usa disconnect quando cambi struttura in modo dinamico.


## Controllare i percorsi dry e wet

Un effetto collegato in parallelo alla sorgente può creare due percorsi, uno diretto e uno processato. È una struttura utile per riverbero e delay, ma se entrambi arrivano alla destination senza controllo del livello possono aumentare il volume. Disegna prima il percorso del segnale, indicando sorgenti, gain, effetti e uscita. Poi attiva e disattiva i rami uno alla volta, assicurandoti che disconnect non rimuova connessioni necessarie ad altri strumenti. Quando cambi preset, verifica che non vengano aggiunti nuovi collegamenti senza eliminare quelli precedenti. Un buon test consiste nel ripetere il cambio effetto molte volte e confrontare il livello iniziale e finale. Se cresce progressivamente, il grafo può contenere duplicazioni.

**Documentazione**

- [MDN — AudioNode.connect](https://developer.mozilla.org/en-US/docs/Web/API/AudioNode/connect)`,
  },
  {
    id: "sonic-pi-with-fx-effetti",
    title: "Sonic Pi with_fx: riverbero e delay",
    date: "2026-05-12",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🌫️",
    excerpt: "Riverbero, echo, distorsione: with_fx avvolge un blocco di codice in un effetto. Anche annidati.",
    tags: ["Sonic Pi", "Effetti"],
    content: `
Gli effetti in Sonic Pi si applicano con \`with_fx\`, che avvolge un blocco di codice: tutto ciò che suoni al suo interno passa attraverso l'effetto.

Un effetto modifica anche il carattere del [sintetizzatore scelto](/blog/sonic-pi-use-synth-scegliere-sintetizzatori); con [scale e accordi](/blog/sonic-pi-scale-accordi) puoi capire se la coda riverberata sostiene l'armonia o copre le note successive.

\`\`\`ruby
with_fx :reverb, mix: 0.6 do
  play :e3
  sleep 0.5
  play :g3
end

with_fx :echo, phase: 0.25, decay: 4 do
  with_fx :distortion, distort: 0.4 do
    play :e2, release: 0.2
  end
end
\`\`\`

Puoi **annidarli**: nel secondo esempio la nota passa prima nella distorsione, poi nell'echo. I parametri (\`mix\`, \`phase\`, \`decay\`, \`room\`) plasmano l'effetto.

Il riverbero dà profondità, l'echo crea il ritmo, la distorsione aggiunge grinta. Con \`with_fx\` lo spazio sonoro diventa un altro strumento da programmare.


## Da provare e verificare

with_fx applica un effetto al codice eseguito nel blocco. Puoi annidare più effetti, ma l'ordine cambia il risultato: un delay prima del riverbero non è equivalente a un riverbero seguito da delay. Mantieni un equilibrio tra segnale diretto e processato tramite mix e verifica che le code degli effetti non invadano i colpi successivi.


## Ordine degli effetti e percorso del segnale

Inserire un delay prima del riverbero può produrre una coda diversa dall'ordine inverso, perché ogni ripetizione viene elaborata in modo differente. Inizia con una singola nota e un effetto alla volta; regola mix e livello prima di aggiungerne un secondo. Su una parte ritmica, un riverbero eccessivo può coprire gli attacchi dei colpi successivi e ridurre la definizione del groove. Per studiare l'effetto, alterna quattro battute dry e quattro wet mantenendo gli stessi eventi musicali. Quando annidi più with_fx, considera il consumo di risorse e le code che restano udibili dopo l'ultimo trigger. Evita l'idea che ogni brano debba avere più effetti: spesso una semplice gestione dei volumi rende il mix più comprensibile.

## Confronta le due catene con la stessa sorgente

Per rendere udibile la differenza, parti da un solo colpo corto e lascia due battute tra i trigger. Usa risonanza e livelli moderati per evitare che la differenza di volume domini il confronto. Prima applica un’eco breve e poi aggiungi il riverbero all’esterno del blocco. Ascolta le ripetizioni che entrano nel riverbero. Scambia l’ordine delle due chiamate e riascolta quando il colpo secco è già finito.

Una volta scelto l’ordine, alza il mix gradualmente e reinserisci la cassa. Se il colpo successivo si perde soltanto quando entrano le code, prova a ridurre mix o decay tenendo fisso il tempo. Nella pratica il passaggio più rivelatore è spesso quello dal fill alla ripartenza: registra due tentativi e confronta la prima cassa dopo il fill.

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-hash-metodi-utili",
    title: "Ruby Hash: chiavi, default e trasformazioni",
    date: "2026-05-13",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "fetch, dig, each_with_object, transform_values: l'hash di Ruby è molto più di un dizionario.",
    tags: ["Ruby", "Collezioni"],
    content: `
L'hash è la struttura dati che userai di più in Ruby. Oltre a \`[]\`, ha metodi che risolvono problemi ricorrenti.

Quando una chiave manca, nil, fetch e il default di un Hash hanno comportamenti differenti: la scelta dipende anche da [simboli e stringhe](/blog/ruby-symbol-vs-string). Il [pattern matching Ruby](/blog/ruby-pattern-matching) è utile se la struttura dei dati deve seguire un contratto esplicito.

\`\`\`ruby
config = { host: "localhost", port: 3000 }

config.fetch(:port)             # 3000
config.fetch(:timeout, 30)      # 30 (default se manca)
config.dig(:db, :name)          # nil, senza esplodere su chiavi annidate

prezzi = { pane: 2, latte: 1 }
prezzi.transform_values { |v| v * 1.1 }  # aumento del 10%
prezzi.sum { |_, v| v }         # 3
\`\`\`

\`fetch\` con un default evita i \`nil\` a sorpresa; \`dig\` naviga strutture annidate senza mille controlli; \`transform_values\` e \`each_with_object\` costruiscono nuovi hash in modo pulito.

Conoscere questi metodi significa scrivere meno \`if key\`, e lasciare che sia l'hash a gestire i casi limite.


## Da tenere a mente

Un Hash associa chiavi a valori e conserva l'ordine d'inserimento. fetch è utile quando una chiave mancante deve essere distinguibile da un valore nil. Non usare un default mutabile condiviso senza capire i riferimenti: un array riutilizzato accidentalmente può contaminare chiavi diverse. Verifica merge, transform_values e dig sui casi limite.


## Default mutabili e chiavi mancanti

Se scrivi Hash.new([]), più chiavi mancanti possono restituire lo stesso array predefinito. Modificarlo può creare risultati sorprendenti, senza aver inserito davvero la chiave nel contenitore. Per costruire gruppi indipendenti è più sicuro usare un blocco che inizializzi un array per ogni nuova chiave. Distinguere fetch da un accesso con [] aiuta anche a non trattare un campo assente come un valore nil intenzionale. Prova una struttura annidata in cui un campo manca: dig può restituire nil, mentre un controllo più rigoroso potrebbe richiedere un errore esplicito. L'API scelta deve riflettere il contratto dei dati.

## Distingui un dato mancante da un dato non ancora noto

Supponi che un import possa contenere la chiave tracking con valore nil per un ordine che non ha ancora un codice. In quel caso fetch(:tracking, "pending") restituisce nil. Restituisce pending quando la chiave è assente. Se un record deve includere sempre quella chiave, usa fetch senza valore predefinito per rendere visibile una riga fuori contratto. Se devi conservare entrambi i casi in un report, usa key? per riconoscere la presenza e tratta nil secondo la regola di dominio.

Prova un hash vuoto, uno con tracking uguale a nil e uno con un valore reale. Prima di serializzare il record verifica che i tre casi restino distinguibili quando l’API ne ha bisogno. Il test deve controllare il valore esposto al chiamante, non soltanto che la lettura termini.

**Documentazione**

- [Ruby Core — Hash](https://docs.ruby-lang.org/en/master/Hash.html)`,
  },
  {
    id: "rails-validazioni-dati-puliti",
    title: "Validazioni Rails e vincoli del database",
    date: "2026-05-14",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "presence, uniqueness, format: le validazioni tengono fuori dal database i dati sbagliati.",
    tags: ["Ruby on Rails", "ActiveRecord"],
    content: `
Le **validazioni** vivono nel Model e bloccano il salvataggio se i dati non rispettano le regole. Sono la garanzia che nel database non finisca spazzatura.

Una validazione applicativa descrive un requisito, ma [due richieste concorrenti](/blog/rails-unicita-database-concorrenza) possono superarla contemporaneamente. Le [migrazioni Rails](/blog/rails-migrazioni-versionare-il-database) permettono di aggiungere vincoli coerenti sul database.

\`\`\`ruby
class Launch < ApplicationRecord
  validates :name, presence: true
  validates :name, uniqueness: true
  validates :provider, presence: true
  validates :status, inclusion: { in: %w[scheduled success failure] }
end

launch = Launch.new
launch.save          # => false
launch.errors.full_messages # => ["Name can't be blank", ...]
launch.save!         # solleva un'eccezione invece di restituire false
\`\`\`

\`save\` restituisce \`false\` se una validazione fallisce; \`save!\` solleva un'eccezione. In \`errors\` trovi i messaggi da mostrare all'utente.

Attenzione: le validazioni proteggono a livello applicativo. Per garanzie ferree (unicità sotto concorrenza) aggiungi anche un indice unico nel database.


## Da verificare nella pratica

Le validazioni di Active Record migliorano feedback e coerenza applicativa, ma non sono una barriera sufficiente contro modifiche concorrenti. Due richieste possono superare contemporaneamente una validazione di unicità. Per i vincoli importanti usa anche indici unici e vincoli sul database, gestendo l'eventuale errore in applicazione. Testa valori nil, input vuoti e stati intermedi della transazione.


## Concorrenza e responsabilità del database

Supponi che due richieste provino a registrare contemporaneamente lo stesso identificativo. Entrambe possono superare validates uniqueness prima che una delle due righe venga salvata. Per questo motivo un vincolo unico nel database è indispensabile quando l'unicità è un requisito del dominio. La validazione applicativa continua a servire per offrire un messaggio comprensibile, ma devi gestire anche l'eccezione che il database restituisce quando la concorrenza produce un conflitto. Prova il percorso con due richieste simultanee, non soltanto con due salvataggi sequenziali. Per i valori opzionali considera la semantica di null del database e verifica che il vincolo rifletta esattamente il requisito.


Prima di introdurre un indice univoco su una tabella già popolata, cerca eventuali duplicati storici: una migrazione non deve fallire in produzione perché i dati precedenti violano il nuovo requisito.
**Documentazione**

- [Rails Guides — Active Record Validations](https://guides.rubyonrails.org/active_record_validations.html)`,
  },
  {
    id: "javascript-destructuring",
    title: "JavaScript destructuring: default e valori undefined",
    date: "2026-05-15",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Il destructuring estrae valori da oggetti e array assegnandoli a variabili in una sola riga.",
    tags: ["JavaScript", "Sintassi"],
    content: `
Il **destructuring** estrae valori da oggetti e array assegnandoli a variabili in una sola riga.

Un valore di default nel destructuring non ha la stessa semantica di un fallback su null: [optional chaining e nullish coalescing](/blog/javascript-optional-chaining-nullish) spiegano la differenza. I [metodi Array](/blog/javascript-metodi-array-essenziali) tornano utili quando la struttura estratta è una raccolta.

\`\`\`javascript
const user = { name: "Ale", role: "dev", city: "Torino" };
const { name, role } = user;

const { theme = "light" } = {}; // default se manca
const { name: nome } = user;    // rinomina

const [first, second, ...rest] = [10, 20, 30, 40];
// first=10, second=20, rest=[30, 40]

function saluta({ name }) {     // direttamente nei parametri
  return "Ciao " + name;
}
\`\`\`

Funziona con default, rinominazione e rest. È onnipresente in React (\`const { data } = useQuery()\`) e negli import.

Meno \`const x = obj.x\` ripetuti, più codice che dice subito quali dati ti servono. Piccola sintassi, grande pulizia.


## Limiti e applicazione pratica

Il destructuring estrae valori da oggetti e array con una sintassi compatta. Un valore di default si applica quando quello estratto è undefined, non quando è null. Per dati provenienti da API controlla prima la struttura: destrutturare direttamente un valore null può generare un errore. Usa alias quando nomi uguali provengono da oggetti differenti.


## Default e contratti API

Considera la risposta di un endpoint che dovrebbe restituire un oggetto con settings. Se il campo esiste ma vale null, il destructuring con un default impostato su {} non sostituisce quel null: il default viene usato soltanto in presenza di undefined. Una funzione che destruttura parametri direttamente nella firma dovrebbe quindi gestire esplicitamente il caso dell'argomento assente o nullo, se previsto. Un piccolo test confronta {}, {theme: undefined}, {theme: null} e {theme: "dark"}. Il destructuring rende il codice breve, ma non è un meccanismo di validazione: quando arrivano dati non attendibili serve un controllo del contratto prima dell'uso.

## Estrai una preferenza senza perdere lo zero

Un’API può restituire un oggetto con le preferenze già salvate oppure omettere tutta la sezione. Questo esempio tratta un valore mancante o nullo come assenza e conserva un volume impostato a zero. Prima dell’estrazione, controlla che il valore alla radice abbia la forma prevista se proviene da input esterno.

~~~javascript
function readVolume(settings) {
  const { audio } = settings ?? {}
  const { volume } = audio ?? {}
  return volume ?? 0.5
}
~~~

Prova readVolume con null, con un oggetto vuoto, con audio impostato a null e con volume uguale a zero. I primi tre casi restituiscono 0,5, l’ultimo restituisce zero. Se sostituisci il valore predefinito con un’espressione basata su OR, anche zero attiva il fallback. Se la funzione accetta solo numeri tra zero e uno, aggiungi la validazione del valore estratto prima di usarlo.

**Documentazione**

- [MDN — Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)`,
  },
  {
    id: "web-audio-biquadfilter",
    title: "BiquadFilterNode: lowpass, highpass e cutoff",
    date: "2026-05-16",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎛️",
    excerpt: "Il BiquadFilterNode taglia o esalta le frequenze. È il cuore della sintesi sottrattiva.",
    tags: ["Web Audio", "Sintesi"],
    content: `
Il **BiquadFilterNode** è il filtro della Web Audio API: decide quali frequenze passano e quali no. È lo stesso \`cutoff\` che in Sonic Pi rende acido un basso.

Il filtro lavora sullo spettro della [forma d'onda in ingresso](/blog/web-audio-oscillatore-forme-onda), mentre [gain e inviluppo](/blog/web-audio-gainnode-volume-envelope) determinano se l'energia rimane controllata durante le automazioni.

\`\`\`javascript
const filter = ctx.createBiquadFilter();
filter.type = "lowpass";     // lascia passare i bassi
filter.frequency.value = 800; // taglia sopra 800 Hz
filter.Q.value = 12;          // risonanza: enfatizza attorno al taglio

osc.connect(filter);
filter.connect(ctx.destination);

// movimento del filtro nel tempo = suono "vivo"
filter.frequency.linearRampToValueAtTime(3000, ctx.currentTime + 1);
\`\`\`

I tipi principali: \`lowpass\`, \`highpass\`, \`bandpass\`. \`frequency\` è il punto di taglio, \`Q\` la risonanza (troppo alta e "fischia").

Automatizzare \`frequency\` nel tempo è ciò che dà vita ai suoni: un filtro che si apre e si chiude trasforma un'onda statica in qualcosa che respira.


## Cosa verificare

BiquadFilterNode offre filtri comuni e parametri di frequenza, Q e guadagno. Non tutti i tipi utilizzano gli stessi parametri allo stesso modo; per esempio il gain riguarda filtri come lowshelf o highshelf. Modifiche brusche alla frequenza possono creare artefatti. Prima di aggiungere più filtri valuta la risposta complessiva e il livello finale del segnale.


## Automatizzare cutoff con prudenza

Per confrontare lowpass e highpass, usa una sorgente ricca di armoniche e mantieni costanti frequenza fondamentale e volume. Muovi cutoff gradualmente: spostamenti bruschi possono creare artefatti che non dipendono dal timbro della sorgente. Il parametro Q influisce sulla risposta intorno alla frequenza di taglio; un valore elevato può produrre picchi, perciò abbassa il livello durante le prove. Non tutti i tipi di BiquadFilterNode interpretano Q e gain nello stesso modo. Se colleghi più filtri in serie, la risposta complessiva dipende da tutta la catena. Verifica con un AnalyserNode come cambiano le frequenze, ma non considerare quella rappresentazione una misura calibrata del suono.

## Confronta il taglio con due toni noti

Somma due oscillatori della stessa ampiezza, uno a 250 Hz e uno a 4 kHz. Collega un passa-basso con cutoff a 1 kHz e confronta il segnale a monte con quello a valle. Con un’impostazione di risonanza moderata, il tono a 4 kHz dovrebbe diventare molto meno evidente, mentre il tono a 250 Hz resta presente. Ripeti scambiando il passa-basso con un passa-alto e osserva quale tono perde energia.

Metti un [analizzatore di spettro](/blog/web-audio-analyser-visualizzare) dopo il filtro per seguire entrambe le bande senza affidarti soltanto alla percezione del volume. Tieni uguali il livello di ingresso e la scala del grafico nei due esperimenti. Puoi ripetere il confronto con un solo tono vicino al cutoff per ascoltare quanto cambia il risultato quando aumenti la risonanza.

**Documentazione**

- [MDN — BiquadFilterNode](https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode)`,
  },
  {
    id: "sonic-pi-scale-accordi",
    title: "Sonic Pi scale e chord: costruire melodie",
    date: "2026-05-17",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎼",
    excerpt: "scale e chord generano le note giuste al posto tuo. La teoria musicale diventa una funzione.",
    tags: ["Sonic Pi", "Teoria musicale"],
    content: `
Non serve conoscere la teoria musicale a memoria: Sonic Pi ha \`scale\` e \`chord\` che restituiscono le note giuste come una lista.

La [scelta del sintetizzatore](/blog/sonic-pi-use-synth-scegliere-sintetizzatori) modifica il timbro di una progressione, ma è la [griglia della drum machine](/blog/sonic-pi-drum-machine) a darle un riferimento ritmico stabile.

\`\`\`ruby
scale(:e3, :minor_pentatonic)
# => (ring 52, 55, 57, 59, 62, 64)

chord(:e3, :minor)
# => (ring 52, 55, 59)

# arpeggio: suona le note della scala una a una
scale(:e3, :minor_pentatonic).each do |n|
  play n
  sleep 0.2
end

play chord(:a3, :major7)  # accordo suonato insieme
\`\`\`

\`scale\` prende una tonica e un tipo (\`:minor\`, \`:major\`, \`:minor_pentatonic\`, \`:dorian\`...) e ti dà le note; \`chord\` fa lo stesso per gli accordi.

Combinali con \`.choose\` per melodie casuali sempre "in chiave", o con \`.tick\` per scorrerle in ordine. La teoria musicale diventa un'API.


## Da provare e verificare

scale genera note appartenenti a una scala, chord note di un accordo. Il fatto che due note siano nella stessa scala non garantisce automaticamente una melodia efficace: contano ritmo, registro e progressione armonica. Usa una scala limitata all'inizio e varia una nota alla volta. Se compaiono ottave troppo alte o basse, definisci esplicitamente il registro desiderato.


## Costruire una progressione limitata

Parti da una scala semplice e scegli un registro di note che rimanga udibile senza sovrapporsi completamente alla cassa. Usa chord per costruire un accordo, ma non suonare tutte le note simultaneamente per forza: prova un arpeggio, distribuendole nel tempo. Registra un ciclo di quattro battute e ascolta se la prima nota della ripetizione si collega in modo chiaro all'ultima. Il fatto che tutte le note appartengano alla stessa scala non garantisce automaticamente tensione o risoluzione musicale. Per migliorare la struttura limita inizialmente il numero di note e varia ritmo e durata. Confronta due versioni cambiando un solo grado della progressione, in modo da capire quale scelta ha modificato davvero il risultato.

## Cambia rivolto e ascolta la nota in cima

Suona E3, G3 e B3 insieme, poi G3, B3 ed E4. Le due sonorità contengono le stesse classi di altezza, ma la seconda ha il Sol al basso e il Mi in cima. Usa la stessa durata e lo stesso synth. Sovrapponi una linea di basso in Mi e riascolta quale nota del pad spicca. Se la melodia è bilanciata in un rivolto ma diventa difficile da distinguere nell’altro, prova ad alzare solo la melodia di un’ottava. Conserva il ritmo durante il confronto per isolare l’effetto del registro.

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-metaprogrammazione-basi",
    title: "Ruby metaprogrammazione: quando evitarla",
    date: "2026-05-18",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "La metaprogrammazione è la capacità di Ruby di definire metodi a runtime. È la magia dietro tante comodità di Rails.",
    tags: ["Ruby", "Metaprogrammazione"],
    content: `
La **metaprogrammazione** è la capacità di Ruby di definire metodi a runtime. È la magia dietro tante comodità di Rails.

I metodi dinamici complicano il debugging se non conosci il contratto degli oggetti. Il [duck typing](/blog/ruby-duck-typing) aiuta a distinguere comportamento richiesto da tipo concreto; i [moduli Ruby](/blog/ruby-moduli-mixin) offrono spesso un'alternativa più esplicita alla generazione di metodi.

\`\`\`ruby
class Configurazione
  [:host, :port, :user].each do |campo|
    define_method(campo) { instance_variable_get("@#{campo}") }
    define_method("#{campo}=") { |v| instance_variable_set("@#{campo}", v) }
  end
end

c = Configurazione.new
c.host = "localhost"
c.host            # => "localhost"
\`\`\`

Con \`define_method\` crei metodi in un ciclo invece di scriverli a mano uno per uno. Con \`method_missing\` intercetti chiamate a metodi che non esistono e reagisci al volo.

È potentissima, ma va dosata: codice generato dinamicamente è più difficile da leggere e da debuggare. Usala quando elimina ripetizione reale, non per fare colpo.


## Da tenere a mente

La metaprogrammazione consente di definire metodi e comportamenti dinamicamente. È potente ma rende meno immediato capire da dove provenga una chiamata. Usa define_method e method_missing soltanto quando il vantaggio è concreto; documenta la superficie pubblica ed evita di nascondere errori di battitura dietro fallback generici. Test e introspezione diventano particolarmente importanti.


## Metodi dinamici con responsabilità esplicita

Creare metodi con define_method può essere utile quando molte proprietà condividono una regola uniforme. Ma se la lista cambia spesso o dipende da input esterni, il codice dinamico diventa difficile da analizzare. Una parte del programma potrebbe chiamare un metodo che non compare nella ricerca testuale del progetto. Prima di introdurre metaprogrammazione, chiediti se una tabella di configurazione o un metodo esplicito renderebbe più semplice il debug. Prova respond_to?, l'elenco degli instance_methods e il comportamento di un metodo non previsto. Un sistema che gestisce le assenze con method_missing deve offrire errori coerenti, non assorbire ogni chiamata sconosciuta.

**Documentazione**

- [Ruby Core — Module](https://docs.ruby-lang.org/en/master/Module.html)`,
  },
  {
    id: "rails-api-only-mode",
    title: "Rails API-only: controller e JSON",
    date: "2026-05-19",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "rails new --api crea un backend snello che parla JSON. Niente view, solo endpoint.",
    tags: ["Ruby on Rails", "API"],
    content: `
Quando il frontend è separato (React, un'app mobile), non ti serve tutto lo strato delle view. Rails offre la modalità **API-only**.

Un'API Rails deve documentare input e risultati, non soltanto restituire JSON. Le [request spec](/blog/rails-request-specs-testare-api) verificano il contratto HTTP, mentre la [gestione delle API esterne](/blog/rails-consumare-api-esterne) introduce timeout e altri errori da rappresentare.

\`\`\`bash
rails new launch-tracker-api --api
\`\`\`

Il controller risponde in JSON invece di renderizzare HTML:

\`\`\`ruby
class LaunchesController < ApplicationController
  def index
    launches = Launch.upcoming.limit(20)
    render json: launches
  end

  def show
    render json: Launch.find(params[:id])
  end
end
\`\`\`

Rispetto a un'app classica, la modalità \`--api\` rimuove middleware inutili (cookie, sessioni, view) e alleggerisce lo stack. Ottieni un backend snello che espone dati, perfetto da consumare con \`fetch\` da un frontend separato.

È esattamente l'architettura dietro un progetto come Launch Tracker: Rails serve i dati, il frontend li disegna.


## Da verificare nella pratica

La modalità API-only parte da una configurazione più leggera per servizi che espongono API, ma non impone automaticamente un buon contratto HTTP. Definisci formato degli errori, autorizzazioni, paginazione, timeout e versioni delle risposte. La serializzazione deve esporre soltanto i campi necessari. Testa separatamente successo, validazione fallita, risorsa assente e accesso non autorizzato.


## Definire un contratto HTTP verificabile

Un'API che restituisce JSON deve offrire più della serializzazione di un model. Specifica quali campi sono pubblici, quali sono obbligatori in input e quali status HTTP corrispondono a creazione, validazione fallita o risorsa mancante. Evita di esporre indiscriminatamente colonne del database: aggiungerne una in futuro potrebbe modificare la risposta senza intenzione. Per endpoint paginati definisci cursor o pagina, ordinamento stabile e limiti ragionevoli. Prepara request spec per una richiesta autorizzata, una senza permessi e una con un parametro inatteso. Se il client dipende da una struttura particolare, mantieni il contratto documentato e valuta l'impatto delle modifiche prima di rilasciare.

Se la risorsa accetta anche file, la guida ad [Active Storage per upload e allegati](/blog/rails-active-storage-allegati) mostra come collegarli ai modelli.

**Documentazione**

- [Rails Guides — Api App](https://guides.rubyonrails.org/api_app.html)`,
  },
  {
    id: "javascript-moduli-es-import-export",
    seoTitle: "Moduli JavaScript ES con import ed export",
    seoDescription: "Prova import ed export in due file JavaScript. Risolvi gli errori di caricamento e verifica i moduli dalla scheda Network.",
    title: "Moduli JavaScript ES con import ed export",
    date: "2026-05-20",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Prova import ed export in due file JavaScript. Risolvi gli errori di caricamento e verifica i moduli dalla scheda Network.",
    tags: ["JavaScript", "Moduli"],
    content: `
I **moduli ES** dividono il codice in file, ognuno con la sua interfaccia pubblica dichiarata con \`export\` e \`import\`.

Gli import dinamici sono uno strumento per distribuire il costo dell'applicazione: il [bundle JavaScript iniziale](/blog/equazione-del-razzo-e-il-problema-del-bundle-da-830kb) mostra dove misurare il vantaggio. Le [closure](/blog/javascript-closure-spiegate-bene) chiariscono come mantenere lo stato di un modulo senza esporlo globalmente.

\`\`\`javascript
// math.js
export const PI = 3.14159;
export function area(r) { return PI * r * r; }
export default function saluta() { return "hi"; }

// app.js
import saluta, { PI, area } from "./math.js";
\`\`\`

C'è una differenza importante: gli **export nominati** (\`{ PI, area }\`) hanno un nome fisso e si possono importare selettivamente; l'**export default** è uno solo per file e lo rinomini come vuoi in import.

Preferire i named export aiuta il **tree-shaking**: il bundler può scartare le funzioni che non importi, alleggerendo il file finale. Un dettaglio che, moltiplicato per decine di librerie, fa la differenza sul peso della pagina.


## Limiti e applicazione pratica

Gli ES modules definiscono dipendenze esplicite, ma non ogni import è gratuito: un modulo può eseguire codice durante l'inizializzazione. Gli import dinamici consentono di caricare funzionalità quando servono; valuta come il bundler gestisce code splitting e side effect. Per evitare dipendenze circolari, mantieni una direzione chiara fra livelli e componenti.


## Dipendenze e codice che parte all'import

Importare un modulo può eseguire il codice presente al suo livello superiore. Se una libreria inizializza connessioni, listener o configurazioni al momento dell'import, lo stato dell'applicazione può dipendere dall'ordine di inizializzazione. Preferisci funzioni esplicite quando l'avvio ha effetti collaterali importanti. Un import dinamico è utile per caricare un editor o una funzionalità pesante soltanto quando l'utente la richiede, ma l'utente deve ricevere un indicatore di caricamento e un percorso di errore. Dopo aver introdotto code splitting controlla che i bundle risultanti non duplicano inutilmente librerie e che le navigazioni dirette alle pagine secondarie funzionino.

## Avvia l’esempio nel browser

Salva math.js e app.js nella stessa cartella e aggiungi a index.html il tag \`<script type="module" src="./app.js"></script>\`. Se hai Python, esegui \`python3 -m http.server 8000 --bind 127.0.0.1\` da quella cartella e apri http://127.0.0.1:8000/. Aggiungi console.log(area(2)) al file applicativo. Dovresti vedere un valore vicino a 12,57. L’esperimento usa il caricamento nativo via HTTP, quindi puoi osservare ogni richiesta senza un bundler.

## Diagnostica tre errori di import

Nella scheda Network cerca app.js e math.js. Se math.js risponde 404, controlla il percorso rispetto ad app.js, comprese estensione e maiuscole. Se vedi stato 200 ma la risposta è HTML, controlla se il server ha restituito una pagina di fallback al posto del modulo. Se i due file arrivano ma il browser segnala un export mancante, confronta le parentesi graffe nell’import con la dichiarazione effettiva. Un default si importa senza graffe, un export con nome richiede il nome esposto. Infine prova a rimuovere type="module". La sintassi import ora viene interpretata nel contesto di uno script classico e genera un errore.

**Documentazione**

- [MDN — Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)`,
  },
  {
    id: "web-audio-convolver-riverbero",
    title: "ConvolverNode: riverbero a convoluzione",
    date: "2026-05-21",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🏛️",
    excerpt: "Il ConvolverNode usa la 'impronta' acustica di un luogo reale per far suonare il tuo audio lì dentro.",
    tags: ["Web Audio", "Effetti"],
    content: `
Il riverbero più realistico nel browser si ottiene con il **ConvolverNode**, che applica al suono l'impronta acustica di un luogo reale: una chiesa, una stanza, un garage.

La convoluzione usa una risposta all'impulso, mentre un [delay con feedback](/blog/web-audio-delay-feedback) crea ripetizioni: confrontare i due permette di capire la differenza fra spazio percepito ed eco.

\`\`\`javascript
const convolver = ctx.createConvolver();

// carica una "impulse response": la firma acustica di un ambiente
const res = await fetch("/ir/hall.wav");
const buf = await res.arrayBuffer();
convolver.buffer = await ctx.decodeAudioData(buf);

osc.connect(convolver);
convolver.connect(ctx.destination);
\`\`\`

Il trucco è la **impulse response**: un breve file audio che cattura come un ambiente risponde a un impulso secco. Il convolver "moltiplica" il tuo suono per quella firma, e improvvisamente sembra registrato in quella cattedrale.

È più pesante di un riverbero algoritmico, ma il realismo non ha paragoni. Trovi impulse response gratuite online per ambienti di ogni tipo.


## Cosa verificare

ConvolverNode elabora il segnale usando una risposta all'impulso caricata in AudioBuffer. La qualità del riverbero dipende dal file e dal mix dry/wet; non è sufficiente collegare un nodo senza dati validi. File più lunghi richiedono più memoria ed elaborazione. Per applicazioni interattive prevedi gestione del caricamento, fallback e volume dell'effetto.


## Una risposta all'impulso non è un preset magico

ConvolverNode elabora il segnale usando un AudioBuffer che rappresenta una risposta all'impulso. Per una prova controllata carica un campione valido, decodificalo e separa il percorso asciutto dal percorso processato. Regola il bilanciamento dei due rami, perché una risposta molto lunga può far sembrare sfocate anche le note brevi. Se il caricamento fallisce, mostra un errore e lascia utilizzabile il percorso dry. Gli impulsi lunghi occupano memoria e richiedono calcolo: prova sul dispositivo target e non soltanto sul computer di sviluppo. Prima di distribuire un'applicazione assicurati di poter usare legalmente il campione e indica quando l'asset viene scaricato.

**Documentazione**

- [MDN — ConvolverNode](https://developer.mozilla.org/en-US/docs/Web/API/ConvolverNode)`,
  },
  {
    id: "sonic-pi-drum-machine",
    title: "Sonic Pi drum machine: kick, snare e hi-hat",
    date: "2026-05-22",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🥁",
    excerpt: "Il groove nasce da pochi elementi ben incastrati. Con tre liveloop costruisci una drum machine completa.",
    tags: ["Sonic Pi", "Ritmo"],
    content: `
Il groove nasce da pochi elementi ben incastrati. Con tre \`live_loop\` costruisci una drum machine completa.

Una drum machine nasce dalla scelta di [sample coerenti](/blog/sonic-pi-sample-libreria-integrata) e dal loro posizionamento nel tempo. Le [scale e gli accordi](/blog/sonic-pi-scale-accordi) entrano dopo, quando il groove deve sostenere una parte melodica.

\`\`\`ruby
use_bpm 120

live_loop :kick do
  sample :bd_haus, amp: 2
  sleep 1
end

live_loop :snare do
  sleep 1               # sfasa di un tempo
  sample :sn_dolf
  sleep 1
end

live_loop :hats do
  sample :drum_cymbal_closed, amp: 0.5
  sleep 0.25
end
\`\`\`

La cassa sul battere, il rullante in levare, il charleston a scandire i sedicesimi: è lo schema di mezza musica elettronica. Cambia i \`sleep\` e cambi il groove.

Per irrobustire, aggiungi variazione: \`sample :sn_dolf if one_in(4)\` fa scattare il rullante solo a volte, e il ritmo smette di suonare meccanico.


## Da provare e verificare

Una drum machine programmata in Sonic Pi combina eventi di sample con una griglia di sleep. Prima di aggiungere casualità, costruisci un pattern ripetibile su quattro battute e verifica l'allineamento tra kick, snare e hi-hat. Regola amp e la distanza tra colpi per evitare sovrapposizioni che mascherano i transienti. Solo dopo introduci variazioni ritmiche.


## Un pattern a sedici step

Definisci una battuta suddivisa in sedicesimi e inserisci i colpi di cassa sugli accenti principali, lasciando volutamente alcune caselle vuote. Aggiungi hi-hat con un livello inferiore alla cassa e poi una snare in una posizione riconoscibile. Conta gli step prima di introdurre un secondo live_loop: due pattern con durate diverse possono creare poliritmi involontari. Una variazione ogni quarta battuta può rendere interessante il groove, ma deve essere verificata prima di aggiungere casualità. Registra qualche ciclo e ascolta il rapporto tra transienti e code, perché alcuni sample possono sovrapporsi. Un pattern musicale non migliora semplicemente aumentando il numero di eventi; pause e differenze di dinamica sono parte essenziale del ritmo.


**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-pattern-matching",
    title: "Ruby pattern matching: case/in",
    date: "2026-05-23",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "Destrutturare e far match su struttura dei dati con case/in. Elegante per JSON e API.",
    tags: ["Ruby", "Ruby 3"],
    content: `
Ruby 3 ha portato il **pattern matching**: con \`case/in\` fai match sulla *struttura* dei dati, non solo sul valore.

Il pattern matching rende espressivi i controlli sulla forma di un [Hash](/blog/ruby-hash-metodi-utili). Con [blocchi e lambda](/blog/ruby-blocchi-proc-lambda) puoi poi separare il riconoscimento della struttura dalla trasformazione dei valori.

\`\`\`ruby
response = { status: "ok", data: { name: "Falcon 9", provider: "SpaceX" } }

case response
in { status: "ok", data: { name:, provider: } }
  puts "#{name} di #{provider}"
in { status: "error", message: }
  puts "Errore: #{message}"
else
  puts "Formato sconosciuto"
end
\`\`\`

Nota la potenza: \`name:\` e \`provider:\` non solo verificano che le chiavi esistano, ma **estraggono** i valori in variabili locali. Puoi fare match su array, tipi (\`in Integer\`), condizioni (\`in n if n > 0\`).

È perfetto per gestire risposte di API con forme diverse: descrivi la forma che ti aspetti e Ruby ti dà i dati già spacchettati.


## Da tenere a mente

Il pattern matching permette di verificare struttura e contenuto di array e hash con case/in. È utile con payload eterogenei, ma il pattern non convalida automaticamente l'intero contratto dei dati. Definisci una gestione esplicita per i casi non previsti e prova differenze fra chiavi mancanti, valori nil e tipi incompatibili.


## Pattern parziali e input non attendibili

Un payload API potrebbe contenere un hash con status e data. Un pattern può verificare entrambi i campi e assegnare nomi locali, ma l'assenza di una chiave o un valore di tipo imprevisto deve essere gestita. Non confondere un match riuscito con una validazione completa del documento: il payload potrebbe avere altri campi malformati. Un test utile passa un hash valido, uno senza status e uno con status nullo. Prevedi un ramo else che produca un risultato comprensibile, soprattutto quando i dati arrivano da servizi esterni. È preferibile rifiutare esplicitamente i casi non supportati anziché farli procedere per errore.

## Decidi se ammettere le chiavi aggiuntive di un payload

Con il pattern { status: "paid" } un evento Ruby può fare match anche se contiene altre chiavi. È comodo per leggere il campo che ti interessa da un payload evolutivo. Se invece stai verificando una forma chiusa, prova { status: "paid", **nil }. Quel pattern accetta la chiave richiesta e rifiuta chiavi ulteriori.

Scrivi tre prove con status paid, con status paid più source, e con status pending. Il secondo caso distingue i due contratti. Prima di passare al codice di dominio, controlla anche se le chiavi arrivano come simboli o come stringhe. Un hash ottenuto direttamente da JSON.parse usa stringhe per impostazione predefinita e richiede che tu decida dove rendere coerente la forma.

**Documentazione**

- [Ruby Core — Pattern Matching](https://docs.ruby-lang.org/en/master/syntax/pattern_matching_rdoc.html)`,
  },
  {
    id: "rails-consumare-api-esterne",
    title: "Rails: chiamare API esterne senza perdere affidabilità",
    date: "2026-05-24",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Come un backend Rails interroga un'API pubblica (Launch Library 2), la elabora e la ripubblica migliore.",
    tags: ["Ruby on Rails", "API", "Faraday"],
    content: `
Un pattern classico: il tuo backend interroga un'API pubblica, salva e arricchisce i dati, e li ri-espone in un formato migliore. È il cuore di un progetto come Launch Tracker.

Una chiamata remota può fallire indipendentemente dalla validità del controller: usa [request spec Rails](/blog/rails-request-specs-testare-api) per proteggere gli errori restituiti al client e [Active Job](/blog/rails-background-job-active-job) quando l'elaborazione va differita.

\`\`\`ruby
require "faraday"
require "json"

class LaunchLibrary
  BASE = "https://ll.thespacedevs.com/2.2.0"

  def self.upcoming
    res = Faraday.get("#{BASE}/launch/upcoming/", { limit: 20 })
    JSON.parse(res.body)["results"].map do |l|
      { name: l["name"], provider: l.dig("launch_service_provider", "name"),
        net: l["net"] }
    end
  end
end
\`\`\`

Interroghi la fonte con \`Faraday\`, ne estrai solo i campi che ti servono con \`dig\` (che non esplode sulle chiavi mancanti), e li normalizzi.

In produzione: fai girare questa chiamata in un **job in background** e salva i risultati in tabella, così i tuoi utenti leggono dal tuo database veloce, non dall'API lenta di qualcun altro.


## Da verificare nella pratica

Un esempio che scarica e normalizza JSON è utile per capire il flusso, ma in produzione non basta verificare che il body sia presente. Controlla status HTTP, timeout, schema dei dati e limiti di richiesta. Differenzia errori temporanei da quelli permanenti; un retry senza limiti può saturare l'API. Se devi persistere i risultati, registra l'ultimo aggiornamento riuscito e proteggi gli utenti da dati parziali.


## Gestire i fallimenti di un servizio remoto

Interrogare un provider esterno può funzionare durante una demo e produrre dati incompleti in presenza di timeout o risposte parziali. Prima del parsing controlla lo status HTTP e il formato dichiarato, applica limiti di tempo ragionevoli e distingui errori permanenti da quelli temporanei. Un retry senza backoff può peggiorare un servizio già sovraccarico. Quando salvi record ricavati da quell'API, usa identificativi stabili e stabilisci che cosa succede ai campi assenti o nulli. Un controllo utile simula una risposta valida, una vuota e una 429. La logica deve impedire che un singolo fallimento venga scambiato per un catalogo definitivamente privo di dati.

## Controlla una sincronizzazione interrotta a metà

Prepara una risposta valida per la prima pagina e un timeout per la seconda. Se pubblichi l’elenco dopo ogni pagina, il lettore potrebbe vedere per qualche minuto soltanto una parte dei dati. Quando l’interfaccia richiede un aggiornamento coerente, prepara la nuova versione e rendila visibile solo a importazione completata. Mantieni disponibile l’ultima versione completa se il prelievo fallisce.

Registra l’ora dell’ultimo aggiornamento riuscito e la pagina o il cursore su cui si è fermata l’esecuzione. Ripeti la prova facendo rispondere entrambe le pagine. Il nuovo elenco deve sostituire il precedente una volta sola, senza duplicare i record già incontrati. Per i guasti temporanei, la guida al [backoff con jitter](/blog/retry-backoff-jitter-integrazioni) mostra come distanziare i tentativi.

Se importi un catalogo Shopify, decidi quali attributi aggiuntivi importare dopo aver valutato [come sono gestiti i campi personalizzati in Shopify](/blog/shopify-custom-fields-app-vs-codice-nativo).

**Documentazione**

- [Rails Guides — Active Job Basics](https://guides.rubyonrails.org/active_job_basics.html)`,
  },
  {
    id: "javascript-fetch-api",
    title: "Fetch API: errori HTTP, timeout e abort",
    date: "2026-05-25",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "GET, POST, header e gestione errori: tutto quello che serve per chiamare un'API con fetch.",
    tags: ["JavaScript", "Networking"],
    content: `
\`fetch\` è il modo nativo per fare richieste HTTP dal browser. Restituisce una Promise che si risolve in un oggetto \`Response\`.

Un status HTTP non riuscito non causa automaticamente il reject di fetch: nel caso di ricerche veloci devi anche gestire le [risposte fuori ordine con AbortController](/blog/fetch-abortcontroller-risposte-obsolete). Il modello di [Promise e async/await](/blog/javascript-promise-async-await) permette di separare attesa, errori e parsing.

\`\`\`javascript
// GET
const res = await fetch("/api/launches");
if (!res.ok) throw new Error("HTTP " + res.status);
const data = await res.json();

// POST
await fetch("/api/launches", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Starship" }),
});
\`\`\`

L'insidia numero uno: \`fetch\` **non** rifiuta la Promise sugli errori HTTP (404, 500). Rifiuta solo se la rete cade. Per questo controlli sempre \`res.ok\` prima di leggere il corpo.

Ricorda anche che \`res.json()\` è a sua volta asincrono (va awaitato). Due \`await\` per una risposta: uno per la risposta, uno per il parsing del corpo.


## Limiti e applicazione pratica

Una Promise restituita da fetch normalmente non viene rifiutata per una risposta HTTP 404 o 500: controlla Response.ok o status. Può invece fallire per problemi di rete o essere annullata. Anche leggere e interpretare il body può generare errori separati. Prevedi AbortController per cancellare richieste non più utili e gestisci esplicitamente eventuali risposte senza JSON.


## Risposte senza body e tipi inattesi

Un endpoint può restituire uno status di successo ma nessun JSON, ad esempio una risposta 204. Chiamare sempre res.json() può quindi produrre un errore di parsing anche quando la richiesta HTTP è andata bene. In altri casi il server può restituire HTML per una pagina di errore, rendendo il parsing ugualmente impossibile. Controlla status e content-type quando il contratto lo richiede, poi differenzia errori di rete, HTTP e parsing. Una richiesta annullata tramite AbortController deve essere trattata in modo distinto da un vero guasto. Prepara test con 200 JSON, 204 vuota, 404 e un timeout. Il codice robusto gestisce tutti questi esiti senza presentare un risultato falso all'utente.

**Documentazione**

- [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)`,
  },
  {
    id: "web-audio-metronomo-preciso",
    title: "Web Audio metronomo: scheduling preciso",
    date: "2026-05-26",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "⏱️",
    excerpt: "setInterval sbanda. Il trucco è schedulare in anticipo sull'orologio audio, preciso al campione.",
    tags: ["Web Audio", "Timing"],
    content: `
Fare un metronomo con \`setInterval\` è la strada per la frustrazione: l'event loop non è puntuale e il click sbanda. La soluzione è schedulare i suoni **in anticipo** usando l'orologio dell'\`AudioContext\`, che è preciso al campione.

Lo scheduling del metronomo è il riferimento temporale anche per una [drum machine Web Audio](/blog/web-audio-drum-machine-browser). In uno [step sequencer](/blog/web-audio-sequencer-step) la griglia va tradotta in eventi sullo stesso orologio audio.

\`\`\`javascript
let nextNote = ctx.currentTime;
const interval = 0.5; // 120 BPM

function scheduler() {
  // guarda 100 ms nel futuro e prenota i click
  while (nextNote < ctx.currentTime + 0.1) {
    const osc = ctx.createOscillator();
    osc.frequency.value = 1000;
    osc.connect(ctx.destination);
    osc.start(nextNote);
    osc.stop(nextNote + 0.03);
    nextNote += interval;
  }
  setTimeout(scheduler, 25);
}
scheduler();
\`\`\`

L'idea: un \`setTimeout\` impreciso fa da "sveglia" ogni 25 ms, ma i suoni vengono prenotati con \`osc.start(tempoPreciso)\` sull'orologio audio. Il timing lo decide la scheda audio, non JavaScript.

È il pattern "lookahead scheduler", la base di ogni sequencer serio nel browser.


## Cosa verificare

Un metronomo affidabile non dovrebbe affidare ogni colpo al solo setInterval, perché il main thread può ritardare le callback. Usa l'orologio audioContext.currentTime per programmare gli eventi con un piccolo anticipo. Il timer JavaScript può limitarsi a riempire una finestra di scheduling. Verifica il comportamento durante rallentamenti della pagina e quando il tab passa in background.


## Separare timer dell'interfaccia e orologio audio

Un timer JavaScript non è una sorgente temporale perfetta: il main thread può essere occupato e i tab inattivi possono subire limitazioni. Invece di generare un click esattamente quando scatta setInterval, usa il timer per programmare una piccola finestra di eventi futuri basata su audioContext.currentTime. Mantieni un indice dei beat già pianificati e aggiorna la finestra a intervalli regolari. Se il tempo cambia durante la riproduzione, definisci da quale battuta applicare il nuovo BPM per evitare trigger duplicati. Prova a rallentare deliberatamente l'interfaccia con DevTools: l'animazione grafica può saltare un frame, ma i colpi già schedulati devono rimanere corretti. Verifica anche lo stop e la ripartenza.

**Documentazione**

- [MDN — CurrentTime](https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/currentTime)`,
  },
  {
    id: "sonic-pi-randomizzazione-controllata",
    title: "Sonic Pi use_random_seed: pattern riproducibili",
    date: "2026-05-27",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎲",
    excerpt: "rrand e choose danno varietà; use_random_seed rende la casualità riproducibile. Il paradosso del caso controllato.",
    tags: ["Sonic Pi", "Generative"],
    content: `
La casualità rende la musica viva, ma in Sonic Pi è **deterministica**: con lo stesso seme, la stessa sequenza "casuale". Un paradosso utilissimo.

Una variazione non deve cambiare arbitrariamente tutti gli eventi: i [ring con tick](/blog/sonic-pi-generative-ring-tick) offrono sequenze deterministiche, mentre una [drum machine stabile](/blog/sonic-pi-drum-machine) dà un riferimento alla casualità.

\`\`\`ruby
use_random_seed 42

live_loop :melodia do
  play choose([:e3, :g3, :a3, :b3]), release: 0.3
  sleep [0.25, 0.5].choose
  play scale(:e3, :minor_pentatonic).choose if one_in(2)
  sleep 0.25
end
\`\`\`

\`choose\` pesca da una lista, \`rrand(1, 5)\` dà un numero casuale, \`one_in(4)\` è vero una volta su quattro. Ma \`use_random_seed 42\` "riavvolge" il generatore: ogni giro del loop riparte dalla stessa sequenza, così il tuo pattern casuale suona sempre uguale.

Cambia il seme e ottieni una variazione completamente diversa, ma altrettanto ripetibile. È il modo per improvvisare e poi "salvare" il caso che ti piaceva.


## Da provare e verificare

use_random_seed inizializza una sequenza pseudocasuale riproducibile, utile quando vuoi conservare lo stesso groove durante un live. La riproducibilità dipende anche dall'ordine in cui vengono consumati i valori casuali: aggiungere una chiamata rand può cambiare i risultati successivi. Imposta il seed in punti coerenti del ciclo e annota i valori che producono sequenze interessanti.


## Conservare le variazioni migliori

Se una scelta casuale produce un pattern interessante, annota il seed usato per renderlo ripetibile durante le prove successive. Il seed da solo non basta se cambi l'ordine delle chiamate random: aggiungere una nuova estrazione può spostare tutta la sequenza. Per un groove stabile imposta il seed nel punto coerente della struttura e limita le variazioni a un sottoinsieme di note o durate. Puoi lasciare fissi kick e basso e variare soltanto alcuni hi-hat, evitando che la casualità disgreghi il tempo principale. Registra più versioni con seed differenti e confronta densità, ripetizione e dinamica. L'obiettivo è usare la randomizzazione per produrre alternative controllabili, non per sostituire ogni decisione musicale.

## Proteggi la sequenza da una nuova estrazione

Registra otto battute con il seed impostato prima della frase. Aggiungi una scelta casuale del pan subito prima della scelta della nota e ripeti con lo stesso seed. Se le due decisioni consumano valori dallo stesso generatore, la linea melodica può cambiare anche se il seed è identico.

Per variare soltanto il pan, prova a salvare prima l’intera frase melodica e poi aggiungi il movimento stereo come passaggio distinto. Ascolta che gli stessi attacchi cadano sugli stessi battiti. Quando vuoi ritrovare una take, annota seed, versione dello script e struttura dei loop. Il numero da solo descrive il punto di partenza, mentre il codice decide quando estrarre i valori.

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-duck-typing",
    title: "Ruby duck typing e protocolli impliciti",
    date: "2026-05-28",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "Se cammina come un'anatra... In Ruby conta cosa un oggetto sa fare, non a quale classe appartiene.",
    tags: ["Ruby", "Design"],
    content: `
In Ruby non chiedi "di che tipo sei?", chiedi "sai fare questo?". È il **duck typing**: se un oggetto risponde ai metodi che ti servono, va bene, indipendentemente dalla sua classe.

Il duck typing richiede un protocollo comportamentale riconoscibile. I [mixin Ruby](/blog/ruby-moduli-mixin) possono condividere un'implementazione, mentre [RSpec](/blog/ruby-rspec-testare) permette di verificare lo stesso contratto su oggetti diversi.

\`\`\`ruby
def stampa_tutto(collezione)
  collezione.each { |x| puts x }   # basta che risponda a each
end

stampa_tutto([1, 2, 3])
stampa_tutto({ a: 1 })
stampa_tutto(1..3)
\`\`\`

Nessuno di questi è "un Array", ma tutti rispondono a \`each\`, quindi funzionano. Invece di \`if x.is_a?(Array)\`, ti fidi dell'interfaccia.

Se proprio devi controllare, usa \`respond_to?(:each)\` invece della classe: verifichi il comportamento, non l'etichetta. Questo rende il codice flessibile e facile da estendere: aggiungi una nuova classe che risponde a \`each\` e tutto continua a funzionare.


## Da tenere a mente

Il duck typing si basa sui metodi supportati da un oggetto più che sull'appartenenza a una classe specifica. Un oggetto che risponde a un metodo non garantisce però che restituisca il risultato atteso. Per API condivise documenta argomenti, eccezioni e valori di ritorno e scrivi test di contratto sui diversi oggetti che devono sostituirsi a vicenda.


## Definire un contratto senza ereditarietà

Due oggetti possono esporre entrambi un metodo calculate e comportarsi diversamente. Il duck typing facilita la sostituzione di implementazioni, ma funziona bene soltanto quando i chiamanti conoscono il significato degli argomenti e dell'output. Per esempio, una classe potrebbe restituire un numero e un'altra un hash: la semplice presenza del metodo non evita un errore successivo. Prepara un set di test condiviso che eserciti entrambe le implementazioni sugli stessi input. Il contratto deve includere anche gli errori che i chiamanti possono gestire. Non è necessario introdurre una superclasse per documentare aspettative chiare.

Per seguire cosa succede al valore passato tra due metodi, parti da [oggetti, riferimenti e identità in Ruby](/blog/ruby-tutto-e-un-oggetto).

**Documentazione**

- [Ruby — Documentazione del linguaggio](https://www.ruby-lang.org/en/documentation/)`,
  },
  {
    id: "rails-background-job-active-job",
    title: "Active Job: job asincroni e retry",
    date: "2026-05-29",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Se durante una request fai qualcosa di lento (mandare una mail, chiamare un'API esterna, elaborare dati), l'utente aspetta. La soluzione è spostare quel lavoro in un job in…",
    tags: ["Ruby on Rails", "Background Jobs"],
    content: `
Se durante una request fai qualcosa di lento (mandare una mail, chiamare un'API esterna, elaborare dati), l'utente aspetta. La soluzione è spostare quel lavoro in un **job in background**.

Un job che riparte deve riconoscere il lavoro già eseguito: il [pattern transactional outbox](/blog/transactional-outbox-invio-erp) rende persistente l'intenzione di invio, mentre [retry e backoff](/blog/retry-backoff-jitter-integrazioni) descrivono come gestire i guasti temporanei.

\`\`\`ruby
class SyncLaunchesJob < ApplicationJob
  queue_as :default

  def perform
    LaunchLibrary.upcoming.each do |data|
      Launch.upsert(data, unique_by: :name)
    end
  end
end

# nel controller: rispondi subito, lavora dopo
SyncLaunchesJob.perform_later
\`\`\`

\`perform_later\` mette il job in coda e restituisce il controllo immediatamente; un worker separato (Sidekiq, Solid Queue) lo esegue in background.

Così la sincronizzazione dei lanci da un'API lenta non blocca nessuno: la request torna in millisecondi, il lavoro pesante avviene fuori scena. È il modo giusto per tenere l'app reattiva.


## Da verificare nella pratica

Un job asincrono sposta lavoro fuori dal ciclo della richiesta HTTP, ma non garantisce esecuzione immediata né esattamente una volta. L'adapter scelto, le policy di retry e la disponibilità dei worker influiscono sul risultato. Progetta i job in modo idempotente quando possibile, conserva identificativi utili al monitoraggio e gestisci l'errore che si ripete senza creare elaborazioni duplicate.


## Progettare job ripetibili

Un job che invia un evento a un gestionale potrebbe essere interrotto dopo la chiamata remota ma prima del salvataggio locale dell'esito. Al riavvio, un retry può inviare nuovamente lo stesso evento. Progetta quindi una chiave idempotente o un meccanismo di deduplicazione, invece di assumere che il worker esegua ogni task una sola volta. Registra tentativi, errori e identificativo della risorsa; gestisci separatamente i guasti temporanei e quelli che richiedono una correzione dei dati. In un test prova l'esecuzione duplicata e l'interruzione a metà del processo. La coda è una forma di esecuzione differita, non una garanzia automatica di integrità.

**Documentazione**

- [Rails Guides — Active Job Basics](https://guides.rubyonrails.org/active_job_basics.html)`,
  },
  {
    id: "javascript-this-binding",
    title: "JavaScript this: call, bind e arrow function",
    date: "2026-05-30",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Il valore di this dipende da come chiami la funzione, non da dove la scrivi. call, bind e arrow function.",
    tags: ["JavaScript", "Fondamentali"],
    content: `
La confusione su \`this\` nasce da un equivoco: il suo valore dipende da **come** chiami la funzione, non da dove è scritta.

Estrarre un metodo può cambiare il suo this anche quando il codice è identico. Le [closure](/blog/javascript-closure-spiegate-bene) mostrano invece lo scope lessicale, mentre la [catena dei prototipi](/blog/javascript-prototipi-ereditarieta) spiega dove vengono trovati i metodi.

\`\`\`javascript
const user = {
  name: "Ale",
  saluta() { return "Ciao " + this.name; },
};

user.saluta();            // "Ciao Ale"  -> this = user
const f = user.saluta;
f();                      // "Ciao undefined" -> this perso

f.call(user);             // "Ciao Ale" -> this forzato
const legato = user.saluta.bind(user);
legato();                 // "Ciao Ale" -> this legato per sempre
\`\`\`

Chiamata come metodo (\`user.saluta()\`): \`this\` è l'oggetto. Chiamata "sciolta" (\`f()\`): \`this\` si perde. Con \`call\`/\`apply\`/\`bind\` lo imposti tu.

Le **arrow function** sono l'eccezione salvavita: non hanno un proprio \`this\`, ereditano quello del contesto in cui sono definite. Per questo nei callback (\`setTimeout(() => this.x)\`) risolvono metà dei problemi.


## Limiti e applicazione pratica

Il valore di this dipende da come una funzione viene invocata; nelle arrow function deriva invece dall'ambiente circostante. Estrarre un metodo e passarne il riferimento come callback può perdere il contesto desiderato. bind crea una nuova funzione con un contesto fissato. Usa esempi con oggetti, event listener e funzioni standalone per distinguere comportamento lessicale e dinamico.


## Callback e perdita del contesto

Un oggetto può esporre un metodo increment che usa this.value. Se passi direttamente il metodo come callback a un altro componente, il valore di this potrebbe non essere più quello dell'oggetto originario. Puoi preservare il contesto usando bind, una funzione wrapper o un'altra struttura che non dipende da this dinamico. Una arrow function definita all'interno di un metodo eredita il contesto lessicale appropriato, mentre una arrow usata come metodo non crea automaticamente un proprio this. Prova a invocare il metodo normalmente, poi estrailo in una variabile e confronta il comportamento. Questo chiarisce perché bug apparentemente casuali compaiono quando si passano funzioni tra moduli.

**Documentazione**

- [MDN — This](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)`,
  },
  {
    id: "web-audio-drum-machine-browser",
    title: "Web Audio drum machine: sample e timing",
    date: "2026-05-31",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🥁",
    excerpt: "Non servono file audio per fare una batteria: la sintetizzi con oscillatori e rumore. Una cassa è un'onda che scende di frequenza e volume in fretta.",
    tags: ["Web Audio", "Ritmo", "Sintesi"],
    content: `
Non servono file audio per fare una batteria: la sintetizzi con oscillatori e rumore. Una **cassa** è un'onda che scende di frequenza e volume in fretta.

Ogni trigger di campione deve essere programmato come evento musicale: lo [step sequencer](/blog/web-audio-sequencer-step) definisce quali colpi suonano e il [metronomo Web Audio](/blog/web-audio-metronomo-preciso) come mantenerli allineati.

\`\`\`javascript
function kick(time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain).connect(ctx.destination);

  osc.frequency.setValueAtTime(150, time);
  osc.frequency.exponentialRampToValueAtTime(50, time + 0.1);
  gain.gain.setValueAtTime(1, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);

  osc.start(time);
  osc.stop(time + 0.15);
}
\`\`\`

Il segreto della cassa è la **pitch envelope**: la frequenza crolla da 150 a 50 Hz in un lampo, e l'orecchio la legge come un "tonf". Un charleston, invece, è rumore bianco filtrato passa-alto con un inviluppo cortissimo.

Sintetizzare la batteria dà controllo totale sul timbro, e pesa zero byte in download.


## Cosa verificare

Una drum machine può usare AudioBufferSourceNode distinti per ogni colpo, programmati sul tempo audio. Ogni AudioBufferSourceNode è pensato per un singolo avvio: dopo start non va riutilizzato per riprodurre un nuovo evento. Conserva il buffer decodificato e crea una nuova sorgente quando serve. Distingui il pattern musicale dal motore di scheduling per non accumulare drift.


## Riutilizzare buffer, non sorgenti

Per la cassa di una drum machine puoi caricare e decodificare il sample una volta, quindi conservarne l'AudioBuffer. A ogni colpo devi creare una nuova istanza AudioBufferSourceNode: un nodo già avviato non può essere riavviato. Programma gli eventi su una griglia di tempo audio, non facendo affidamento esclusivamente sulla precisione del rendering React. Quando l'utente modifica uno step, stabilisci se il cambiamento interessa i colpi già schedulati o solo i successivi. Prepara uno stop che non lasci campioni suonare all'infinito e gestisci lo stato del caricamento dei file. Il livello sommato di kick, snare e hi-hat può superare quello di ogni singolo sample: verifica il bus finale.

## Programma due colpi dello stesso campione

Una volta decodificato un campione della cassa, tieni il buffer e crea una nuova sorgente per ogni colpo. Per provare, programma i due start alla stessa distanza temporale usata dal pattern, usando come riferimento currentTime del contesto. Se chiami start due volte sulla stessa sorgente ottieni un errore. Se ricrei anche il buffer, ripeti un lavoro che potevi svolgere una sola volta. La guida su [AudioBufferSourceNode](/blog/web-audio-audiobuffersource-campioni) mostra come separare i dati audio dalla singola riproduzione.

Premi Stop quando il secondo colpo è già programmato ma deve ancora suonare. Decidi se il pulsante deve interrompere subito la sequenza. In quel caso, conserva i riferimenti alle sorgenti future per poterle fermare insieme al ciclo di scheduling.

**Documentazione**

- [MDN — AudioBufferSourceNode](https://developer.mozilla.org/en-US/docs/Web/API/AudioBufferSourceNode)`,
  },
  {
    id: "sonic-pi-sync-cue",
    title: "Sonic Pi sync e cue: sincronizzare i loop",
    date: "2026-06-01",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🔗",
    excerpt: "Loop con tempi diversi tendono a sfasarsi. cue lancia un segnale, sync lo aspetta: ritmo bloccato.",
    tags: ["Sonic Pi", "Live Coding"],
    content: `
Più \`live_loop\` con durate diverse tendono a sfasarsi nel tempo. Per tenerli agganciati usi la coppia \`cue\` (manda un segnale) e \`sync\` (lo aspetta).

Per capire che cosa sincronizzare, parti da [live_loop indipendenti](/blog/sonic-pi-live-loop-cuore-del-live-coding); il [controllo MIDI](/blog/sonic-pi-midi-controllo) aggiunge input esterni, ma non deve sostituire una pulsazione condivisa.

\`\`\`ruby
live_loop :metronomo do
  cue :tick            # a ogni giro manda un segnale
  sleep 1
end

live_loop :basso do
  sync :tick           # aspetta il segnale prima di partire
  use_synth :tb303
  play :e2, release: 0.4
end
\`\`\`

Il loop \`:metronomo\` fa da direttore d'orchestra: a ogni battuta emette \`cue :tick\`. Gli altri loop iniziano il giro solo quando ricevono quel segnale con \`sync :tick\`, restando perfettamente allineati.

È il modo giusto per costruire un brano a più strati che non "scivola": un loop guida, tutti gli altri lo seguono. Il groove resta bloccato anche dopo minuti.


## Da provare e verificare

cue emette un evento temporizzato e sync può attendere un evento specifico, rendendo possibile il coordinamento tra thread e live loop. Una dipendenza circolare, in cui due loop attendono entrambi un evento che nessuno invia, può bloccare la progressione musicale. Scegli un loop master per la pulsazione, dai nomi distinti ai segnali e testa l'avvio da zero.


## Un segnale master per avviare le sezioni

Immagina due live_loop, uno dedicato alla cassa e uno al basso. Se entrambi partono in momenti diversi, potrebbero mantenere uno sfasamento. Una strategia consiste nel definire un evento master a ogni battuta e fare attendere i loop dipendenti tramite sync. Occorre però evitare dipendenze circolari: se due loop aspettano un evento che nessuno invia, non succederà nulla. Dai nomi distinti ai cue e prova la sessione partendo da uno stato vuoto. Quando un loop viene modificato durante l'esecuzione, verifica che mantenga la stessa durata rispetto all'evento master. Aggiungere un cue a ogni singolo colpo non è sempre necessario; sincronizza le unità musicali significative.


**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-moduli-mixin",
    title: "Ruby module e mixin: include, prepend, extend",
    date: "2026-06-02",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "include ed extend aggiungono comportamenti condivisi a classi diverse, senza gerarchie rigide.",
    tags: ["Ruby", "Design"],
    content: `
Ruby ha ereditarietà singola: una classe ha un solo genitore. I **moduli** aggirano il limite condividendo comportamenti tra classi diverse tramite \`include\`.

Un mixin introduce comportamento lungo la catena dei metodi: confrontalo con [duck typing](/blog/ruby-duck-typing), che dipende dal contratto osservabile e non dall'ereditarietà. [RSpec](/blog/ruby-rspec-testare) aiuta a bloccare regressioni quando cambia l'ordine dei moduli.

\`\`\`ruby
module Tracciabile
  def log(evento)
    puts "[#{Time.now}] #{self.class}: #{evento}"
  end
end

class Launch
  include Tracciabile
end

class Payload
  include Tracciabile
end

Launch.new.log("creato")   # entrambe hanno .log
\`\`\`

Con \`include\` i metodi del modulo diventano metodi di istanza; con \`extend\` diventano metodi di classe. È il pattern dei **mixin**: componi comportamenti come mattoncini invece di ereditare da una super-classe gigante.

Rails ne è pieno (\`Comparable\`, \`Enumerable\`, i \`Concern\`). Un modulo per responsabilità, incluso dove serve: codice condiviso senza gerarchie fragili.


## Da tenere a mente

I moduli permettono di condividere comportamento senza costruire una lunga catena di ereditarietà. include, prepend ed extend agiscono in modi diversi sulla ricerca dei metodi. Se due mixin definiscono lo stesso metodo, controlla l'ordine degli antenati e il comportamento di super. Preferisci moduli con responsabilità limitate e nomi chiari.


## Capire l'ordine di risoluzione dei metodi

Una classe può includere due moduli che definiscono metodi con lo stesso nome. Quale implementazione viene usata dipende dalla catena degli antenati; prepend modifica ulteriormente il percorso. Prima di inserire un modulo in una libreria esistente, stampa la lista ancestors e controlla le chiamate a super. Un test utile crea una classe minima con include e prepend, poi osserva l'ordine delle chiamate. Questo esercizio evita di attribuire i risultati a una precedenza intuitiva che non corrisponde al linguaggio. I moduli sono più facili da mantenere quando espongono poche responsabilità e non modificano silenziosamente comportamento non correlato.

## Controlla quale implementazione risponde a un metodo

Se due moduli definiscono label per lo stesso oggetto, osserva l’ordine restituito da ancestors e usa object.method(:label).owner per capire quale implementazione risponde. Cambia temporaneamente l’ordine delle due inclusioni e riesegui la chiamata. Se il risultato cambia, la composizione dipende da un dettaglio che chi legge la classe deve poter trovare facilmente.

Un caso diverso è uno strato che aggiunge un prefisso e poi delega con super. Provalo assieme a una classe il cui label restituisce un valore noto. Il risultato atteso deve contenere sia il prefisso sia il valore della classe. Se il modulo serve solo a trasformare un valore e non ha bisogno dell’istanza, una funzione richiamata esplicitamente evita di introdurre un secondo metodo label nella stessa catena.

Se il modulo deve creare metodi in base a una configurazione, i [casi di metaprogrammazione Ruby](/blog/ruby-metaprogrammazione-basi) aiutano a valutarne l’impatto sul debug.

**Documentazione**

- [Ruby Core — Module](https://docs.ruby-lang.org/en/master/Module.html)`,
  },
  {
    id: "rails-hotwire-turbo",
    title: "Hotwire in Rails con Turbo Frames, Streams e Stimulus",
    seoTitle: "Hotwire in Rails con Turbo Frames, Streams e Stimulus",
    seoDescription: "Scopri la differenza tra Stimulus, Turbo e Ruby on Rails con un esempio che combina interazione locale e HTML dal server.",
    date: "2026-06-03",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Scopri la differenza tra Stimulus, Turbo e Ruby on Rails con un esempio che combina interazione locale e HTML dal server.",
    tags: ["Ruby on Rails", "Hotwire"],
    content: `
**Hotwire** è la scommessa di Rails: interfacce reattive inviando HTML invece di JSON, con pochissimo JavaScript. Il pezzo centrale è **Turbo**.

Turbo interviene sul ciclo di navigazione; [Stimulus](/blog/rails-stimulus-js-leggero) fornisce un punto prevedibile per inizializzare e ripulire le interazioni. Un [job in background](/blog/rails-background-job-active-job) è invece indicato quando il lavoro non deve occupare la richiesta HTTP.

\`\`\`erb
<%# la lista si aggiorna da sola quando cambia %>
<turbo-frame id="launches">
  <%= render @launches %>
</turbo-frame>
\`\`\`

\`\`\`ruby
# il controller trasmette un aggiornamento a chi guarda
def create
  @launch = Launch.create!(launch_params)
  render turbo_stream: turbo_stream.prepend("launches", @launch)
end
\`\`\`

I **Turbo Frame** isolano porzioni di pagina che si aggiornano da sole; i **Turbo Stream** spingono frammenti di HTML dal server (anche via WebSocket) e il DOM si aggiorna senza reload.

Il vantaggio: ottieni gran parte della reattività di una SPA restando in Rails, scrivendo view invece di componenti. Per molte app CRUD è più che sufficiente, e ti risparmi un intero frontend separato.


## Da verificare nella pratica

Turbo permette aggiornamenti e navigazione efficienti sfruttando HTML inviato dal server. Non equivale a eliminare JavaScript: lo utilizza internamente e può essere affiancato a Stimulus. Verifica link, form, stato di caricamento e interazioni con script terzi durante i cambi di pagina. Scegli Turbo quando un'applicazione server-rendered trae beneficio da navigazione reattiva senza una SPA completa.


## Navigazione e lifecycle degli elementi

Quando Turbo sostituisce il contenuto della pagina, gli script che erano legati a un nodo precedente possono non funzionare più come previsto. Per un menu espandibile o un campo con validazione dinamica, verifica inizializzazione e cleanup a ogni navigazione. Stimulus consente di descrivere quel ciclo di vita tramite controller collegati al markup, senza costruire necessariamente una SPA. Controlla i link che richiedono una navigazione completa e i form con risposte di validazione. Prima di adottare Turbo per un'interfaccia complessa, prova i componenti di terze parti che modificano direttamente il DOM, perché potrebbero richiedere un'integrazione specifica.

## Stimulus vs Turbo in una lista ordini

Immagina un archivio in cui il cliente filtra gli ordini per stato. Il controller Ruby riceve la richiesta, applica il filtro agli ordini visibili per quell’utente e renderizza la lista. Turbo Frames può inserire nella pagina il frammento con i risultati. Stimulus può aprire i filtri avanzati oppure inviare il modulo dopo una pausa mentre il cliente digita. Il filtro può funzionare con un normale pulsante di invio anche se togli l’invio automatico.

Per scegliere come aggiornare l’interfaccia, guarda quante aree cambiano. Una ricerca che sostituisce soltanto la lista è un buon candidato per un frame. Quando il salvataggio deve aggiungere una riga e aggiornare anche un contatore esterno, una risposta Turbo Stream può contenere più operazioni con target distinti. Se il cliente apre un pannello il cui contenuto è già presente in pagina, è sufficiente una piccola interazione locale come nel [tutorial Stimulus](/blog/rails-stimulus-js-leggero).

## Segui la richiesta quando manca il contenuto

Apri la scheda Network e invia il filtro. Verifica quale frame lo ha richiesto e cerca nella risposta un turbo-frame con lo stesso id. Se invece ottieni una pagina di accesso, controlla l’autenticazione e il comportamento desiderato in caso di sessione scaduta. Poi ripeti con un link che deve uscire dal frame, per esempio verso il dettaglio completo. Dopo più visite, verifica che un clic invochi una sola volta il metodo associato. La guida alle [best practice Stimulus](/blog/rails-stimulus-buone-pratiche) mostra come diagnosticare listener duplicati.

**Documentazione**

- [Documentazione tecnica — Introduction](https://turbo.hotwired.dev/handbook/introduction)`,
  },
  {
    id: "javascript-prototipi-ereditarieta",
    title: "Prototipi JavaScript: inheritance e class",
    date: "2026-06-04",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Le class sono zucchero: sotto c'è la catena dei prototipi. Capirla spiega perché tutto funziona.",
    tags: ["JavaScript", "Fondamentali"],
    content: `
Le \`class\` in JavaScript sono zucchero sintattico: sotto, l'ereditarietà è basata su **prototipi**. Ogni oggetto ha un collegamento a un altro oggetto (il suo prototipo) da cui eredita metodi.

Una proprietà ereditata non è equivalente a una proprietà presente sull'oggetto: il comportamento di [this nei metodi](/blog/javascript-this-binding) completa la lettura delle chiamate. [Proxy e Reflect](/blog/javascript-proxy-reflect) permettono di intercettare alcune operazioni, ma richiedono di rispettarne gli invarianti.

\`\`\`javascript
const animale = {
  parla() { return "..."; },
};

const cane = Object.create(animale);
cane.parla = function () { return "Bau"; };

cane.parla();          // "Bau" (proprio)
cane.hasOwnProperty("parla"); // true
Object.getPrototypeOf(cane) === animale; // true
\`\`\`

Quando chiami un metodo, JavaScript lo cerca sull'oggetto; se non c'è, risale la **catena dei prototipi** finché lo trova (o arriva a \`null\`). È così che \`[].map\` funziona: \`map\` vive su \`Array.prototype\`.

Capire la catena spiega tanti misteri: perché \`class extends\` funziona, perché aggiungere a \`Array.prototype\` è pericoloso, e perché \`Object.create\` è ereditarietà allo stato puro.


## Limiti e applicazione pratica

Le classi JavaScript sono una sintassi costruita sopra il sistema dei prototipi. La ricerca di una proprietà attraversa la prototype chain quando il valore non è presente nell'oggetto corrente. Evita di modificare prototipi globali di oggetti built-in in applicazioni condivise: può creare collisioni. Preferisci composizione e funzioni esplicite quando l'ereditarietà aggiunge più complessità che valore.


## Ombreggiare una proprietà

Se un oggetto eredita una proprietà dal prototipo e poi definisce una proprietà omonima direttamente su sé stesso, l'accesso restituisce il valore proprio dell'oggetto. La catena dei prototipi non viene modificata: cambia il punto in cui la ricerca si ferma. Un test utile usa Object.hasOwn per distinguere una proprietà locale da una ereditata e confronta Object.getPrototypeOf su oggetti creati da una classe. Evita di estendere Object.prototype in un'applicazione: un cambiamento globale può interferire con librerie e cicli che enumerano proprietà. Quando non ti serve davvero ereditarietà, la composizione può ridurre dipendenze nascoste.

**Documentazione**

- [MDN — Inheritance And The Prototype Chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)`,
  },
  {
    id: "web-audio-sequencer-step",
    title: "Step sequencer JavaScript: tempo e note",
    date: "2026-06-05",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎚️",
    excerpt: "Un sequencer a step è, in fondo, un array di booleani letto in loop: a ogni passo, se è acceso, suoni.",
    tags: ["Web Audio", "Ritmo"],
    content: `
Un sequencer a step è, in fondo, un array di booleani letto in loop: a ogni passo, se è acceso, suoni.

Il sequencer descrive le posizioni musicali, mentre la [drum machine nel browser](/blog/web-audio-drum-machine-browser) produce il suono. Per allineare davvero gli step serve un [sistema di scheduling preciso](/blog/web-audio-metronomo-preciso).

\`\`\`javascript
const pattern = [1, 0, 0, 1, 0, 0, 1, 0]; // 8 step
let step = 0;
let nextTime = ctx.currentTime;
const stepDur = 0.15;

function scheduler() {
  while (nextTime < ctx.currentTime + 0.1) {
    if (pattern[step]) kick(nextTime); // suona se lo step e' acceso
    step = (step + 1) % pattern.length;
    nextTime += stepDur;
  }
  setTimeout(scheduler, 25);
}
scheduler();
\`\`\`

Unisci due idee viste prima: il **lookahead scheduler** per il timing preciso e la funzione \`kick\` che sintetizza il suono. Il \`pattern\` è lo spartito.

Da qui a una drum machine completa il passo è breve: più array (uno per strumento), una UI di caselle cliccabili che accendono e spengono gli step, e hai ricostruito una Roland TR nel browser.


## Cosa verificare

Uno step sequencer rappresenta una griglia temporale di eventi. Per convertirla in secondi occorre considerare BPM, suddivisioni e swing eventuale. La UI può aggiornarsi con requestAnimationFrame, mentre l'audio dovrebbe essere programmato sull'orologio del contesto. Se modifichi il pattern in esecuzione, scegli quando applicare il cambiamento per non creare note duplicate.


## Definire lo step in battute

Un sequencer a sedici step può rappresentare una battuta suddivisa in sedicesimi oppure un'altra lunghezza: non esiste una corrispondenza obbligatoria fra step e secondi. Conserva tempo, griglia e pattern come dati separati, così un cambio di BPM modifica la durata degli eventi senza alterare la struttura musicale. Usa l'orologio audio per programmare il suono e un'animazione leggera per mostrare la posizione corrente. Se un utente modifica uno step mentre il sequencer suona, definisci una regola chiara per applicare la modifica. Verifica che il trasporto riparta dallo step atteso e che i loop non producano trigger doppi. Confronta il comportamento con una rete o CPU rallentata, senza confondere fluidità grafica e precisione audio.

## Calcola il confine tra due eventi

A 120 BPM ogni battito dura mezzo secondo e un sedicesimo dura 0,125 secondi. Se la misura parte a currentTime 5,000, il secondo sedicesimo va programmato a 5,125. Un callback che si sveglia a 5,090 può ancora accodarlo al momento giusto. Se esegui direttamente la nota quando si sveglia il callback, l’anticipo diventa parte del ritmo.

Per verificare lo scheduler, registra per ogni passo il tempo previsto e quello in cui lo accodi. In una finestra di anticipo corretta il secondo valore precede il primo. Se alcuni eventi vengono accodati dopo l’istante previsto, traccia l’interruzione del thread e decidi se saltare il passo scaduto. Accumulare tutti i colpi arretrati nello stesso istante può produrre un raddoppio improvviso.

**Documentazione**

- [MDN — Advanced Techniques](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Advanced_techniques)`,
  },
  {
    id: "sonic-pi-bassline-tb303",
    title: "Sonic Pi TB-303: bassline acid e cutoff",
    date: "2026-06-06",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎚️",
    excerpt: "Il cutoff che si muove è la firma dell'acid. Ricostruiamo quel basso ipnotico in poche righe.",
    tags: ["Sonic Pi", "Sintesi"],
    content: `
Il suono "acid" nasce da un sintetizzatore leggendario, il Roland TB-303, e dal suo filtro che si apre e chiude di continuo. In Sonic Pi lo ricrei con \`:tb303\` e un \`cutoff\` che si muove.

La bassline acid dipende dal [synth selezionato](/blog/sonic-pi-use-synth-scegliere-sintetizzatori) ma deve convivere con una pulsazione: i [cue di sincronizzazione](/blog/sonic-pi-sync-cue) diventano utili nei set con più loop.

\`\`\`ruby
use_bpm 128

live_loop :acid, sync: :drums do
  use_synth :tb303
  notes = (ring :e1, :e2, :g1, :a1)
  play notes.tick,
    release: 0.2,
    cutoff: rrand(60, 120),   # il filtro balla a ogni nota
    res: 0.85                 # risonanza alta = miele acido
  sleep 0.25
end
\`\`\`

Le chiavi: \`cutoff\` casuale a ogni nota fa "cantare" il filtro, \`res\` alta enfatizza la frequenza di taglio, \`.tick\` scorre le note in ordine. Cambia il \`ring\` di note e cambi la linea di basso.

Aggiungi un \`with_fx :distortion\` attorno e ottieni quel ringhio sporco tipico dell'acid techno.


## Da provare e verificare

Il synth tb303 richiama un carattere acid attraverso risonanza, cutoff, inviluppo e note ripetute. Il risultato dipende anche dal registro e dalla durata delle note, non soltanto dalla velocità del pattern. Evita livelli eccessivi quando aumenti la risonanza e confronta variazioni sullo stesso groove. Prima costruisci una sequenza stabile, poi automatizza il filtro.


## Accenti e filtro prima di aggiungere note

Una linea acid efficace può utilizzare poche note in ottave vicine, ripetute con durata e accenti differenti. Inizia senza effetti esterni, poi controlla cutoff e risonanza del synth tb303 per riconoscere il carattere del filtro. Un'elevata risonanza può rendere certe frequenze molto prominenti, quindi lavora con volumi prudenti. Confronta un pattern di otto step con una variante che cambia soltanto il ritmo di una nota: spesso la differenza musicale è maggiore che aggiungere altre armonie. Inserisci poi un filtro che evolve lentamente su più battute e registra l'automazione. Evita cambiamenti casuali a ogni colpo finché non riesci a riprodurre consapevolmente un groove stabile.

## Fai sentire l’accento senza cambiare le note

Mantieni il pattern iniziale e aggiungi un ring di otto livelli, per esempio 0,45, 0,25, 0,27, 0,38, 0,25, 0,42, 0,26 e 0,24. Leggilo una volta per passo con un contatore dedicato e passa il valore ad amp. Parti con cutoff costante e registra due battute al livello di ascolto abituale. Riattiva poi il movimento del cutoff e confronta la stessa posizione nella battuta.

Per inserire una pausa, avanza tutti i [ring e i loro contatori](/blog/sonic-pi-generative-ring-tick) prima di decidere se chiamare play. Lascia comunque sleep 0.25 fuori dal ramo. Se salti tick insieme alla nota, il filtro e l’intonazione possono spostarsi rispetto al pattern iniziale. Se salti anche sleep, gli eventi successivi si stringono. Prova a tacere al quarto passo e controlla che il quinto rimanga allineato alla cassa.

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-gestione-errori",
    title: "Ruby begin/rescue/ensure: gestione degli errori",
    date: "2026-06-07",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "Sollevare, catturare e ripulire. E perché rescue senza classe è quasi sempre un errore.",
    tags: ["Ruby", "Errori"],
    content: `
In Ruby gli errori sono oggetti (\`Exception\`) che si sollevano con \`raise\` e si catturano con \`rescue\`.

Rescue non dovrebbe confondere un errore di rete con dati assenti. Il tema ricompare nel [consumo di API da Rails](/blog/rails-consumare-api-esterne); con [RSpec](/blog/ruby-rspec-testare) puoi verificare che le eccezioni recuperabili restino distinguibili dalle altre.

\`\`\`ruby
def leggi_config(path)
  File.read(path)
rescue Errno::ENOENT
  puts "File non trovato, uso i default"
  "{}"
rescue JSON::ParserError => e
  raise "Config non valida: #{e.message}"
ensure
  puts "Tentativo di lettura completato"
end
\`\`\`

Cattura **classi specifiche**, non tutto: un \`rescue\` nudo (senza classe) prende anche errori che non ti aspetti e nasconde bug veri. \`ensure\` gira sempre, con o senza errore: perfetto per chiudere file e connessioni.

Puoi anche usare \`retry\` dentro un \`rescue\` per ritentare (utile con le reti instabili). Ma metti un contatore, o rischi un loop infinito. La regola: cattura solo ciò che sai gestire, lascia esplodere il resto.


## Da tenere a mente

rescue dovrebbe intercettare gli errori che il codice sa realmente gestire. Catturare tutto e continuare può nascondere condizioni gravi. ensure è utile per rilasciare risorse anche quando un'operazione fallisce; non sostituisce transazioni o meccanismi di retry. Registra il contesto minimo necessario senza esporre segreti e mantieni visibile l'errore originale.


## Non intercettare ciò che non sai correggere

Una chiamata HTTP può fallire per timeout, autorizzazione o dati non validi. Mettere ogni operazione dentro rescue StandardError e restituire sempre un array vuoto nasconde questi casi e rende impossibile distinguere assenza di dati e guasto. Identifica prima le eccezioni recuperabili, definisci un risultato per chi chiama e lascia propagare quelle inattese. Se apri un file o una risorsa, ensure può essere necessario per la chiusura; quando esiste un blocco di gestione automatica della risorsa, valutane l'utilizzo. Prova che cosa accade con errori diversi e verifica che i log non contengano token o payload sensibili.

## Verifica che il guasto conservi le informazioni necessarie

Immagina un import che apre un file e interpreta ogni riga. In una prova fai fallire l’apertura. In un’altra lascia aprire il file e inserisci un valore che fallisce durante la conversione. Le due eccezioni richiedono azioni diverse: nel primo caso serve sapere quale percorso non era accessibile, nel secondo quale riga correggere. Se entrambe diventano un valore vuoto, chi chiama rischia di interpretarle come un import riuscito senza record.

Se registri il contesto dentro rescue e poi vuoi propagare l’errore originale, usa raise senza argomenti. Verifica nel test che l’errore inatteso arrivi al chiamante e che il file venga comunque chiuso. La [misura delle chiamate esterne](/blog/osservabilita-log-metriche-tracce) aiuta poi a individuare dove si accumulano errori e attese.

**Documentazione**

- [Ruby Core — Exceptions](https://docs.ruby-lang.org/en/master/syntax/exceptions_rdoc.html)`,
  },
  {
    id: "rails-stimulus-js-leggero",
    title: "Come usare Stimulus in Rails passo dopo passo",
    date: "2026-06-08",
    updatedAt: "2026-11-25",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Crea un pannello espandibile in Rails con un controller Stimulus. Collega pulsante e target, prova due istanze e individua gli errori di collegamento.",
    tags: ["Rails", "Stimulus", "Hotwire", "JavaScript"],
    content: `
In una pagina prodotto vogliamo mostrare i tempi di spedizione quando qualcuno preme un pulsante. Rails ha già inviato il testo nella pagina. Stimulus deve soltanto aprire e chiudere il pannello e comunicare lo stato del pulsante a chi usa un lettore di schermo.

## 1. Genera il controller nella tua app Rails

Parti da una pagina ERB funzionante in un progetto con stimulus-rails già configurato. Dalla radice del progetto esegui \`bin/rails generate stimulus disclosure\`. Apri il file generato e sostituisci il contenuto con questo controller.

\`\`\`javascript
// app/javascript/controllers/disclosure_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["panel"]

  toggle(event) {
    const panel = this.panelTarget
    panel.hidden = !panel.hidden
    event.currentTarget.setAttribute("aria-expanded", String(!panel.hidden))
  }
}
\`\`\`

## 2. Collega il pulsante al pannello

Inserisci questo blocco nella vista, apri la pagina nel browser e premi due volte il pulsante. Al primo clic deve apparire il tempo di consegna. Al secondo deve sparire. Con la tastiera puoi raggiungere il pulsante con Tab e attivarlo con Invio o Spazio.

\`\`\`html
<section data-controller="disclosure">
  <button type="button" aria-expanded="false"
          data-action="click->disclosure#toggle">Dettagli spedizione</button>
  <p hidden data-disclosure-target="panel">Consegna in due giorni.</p>
</section>
\`\`\`

## 3. Segui il percorso di un clic

L’attributo \`data-controller\` associa il nome disclosure alla sezione. La action sul pulsante indica l’evento da ascoltare e il metodo da chiamare. Dentro quel metodo, \`this.panelTarget\` individua il paragrafo contrassegnato come panel. Il browser aggiorna la visibilità e il pulsante espone il nuovo stato attraverso aria-expanded.

Duplica l’intera sezione e apri il secondo pannello. Il primo deve restare chiuso perché ciascuna sezione ha la propria istanza del controller. È una prova utile prima di riutilizzare il componente in una lista di prodotti.

## Se il pulsante resta fermo

Aggiungi temporaneamente \`connect() { console.debug("disclosure connected") }\` alla classe e ricarica. Se manca il messaggio, verifica il caricamento del bundle e la corrispondenza tra nome del file e identificatore HTML. Se compare il messaggio ma il clic produce un errore sul target, ispeziona il paragrafo nella pagina renderizzata. Deve trovarsi dentro la sezione e avere lo stesso nome dichiarato in targets.

Quando il pannello viene sostituito da un [Turbo Frame](/blog/rails-hotwire-turbo), il ciclo di vita entra di nuovo in gioco. La [guida alle buone pratiche Stimulus](/blog/rails-stimulus-buone-pratiche) mostra come verificare cosa succede a timer e listener durante la navigazione.

## Riusa il pannello in una lista di prodotti

Immagina che il catalogo mostri due prodotti con tempi di consegna diversi. Se il metodo toggle cerca il paragrafo con document.querySelector, il primo pannello della pagina può aprirsi anche quando premi il secondo pulsante. Mantieni la ricerca entro il controller con this.panelTarget e passa il prodotto alla partial Rails. Nell’esempio il prodotto è un record salvato e shipping_estimate restituisce il testo da mostrare.

\`\`\`erb
<% panel_id = dom_id(product, :shipping) %>
<section data-controller="disclosure">
  <button type="button" aria-expanded="false"
          aria-controls="<%= panel_id %>"
          data-action="click->disclosure#toggle">Dettagli spedizione</button>
  <p id="<%= panel_id %>" hidden data-disclosure-target="panel">
    <%= product.shipping_estimate %>
  </p>
</section>
\`\`\`

Ci sono due collegamenti distinti. Stimulus trova il paragrafo tramite il target. Il pulsante usa aria-controls per identificare lo stesso paragrafo attraverso il suo id. Se copi un id fisso in tutte le schede, il clic può continuare a funzionare mentre il riferimento accessibile diventa ambiguo. dom_id genera un identificatore diverso per ciascun record. Se visualizzi lo stesso prodotto due volte, aggiungi anche un prefisso che distingua le due posizioni.

## Trasforma il secondo clic in un test di sistema

Salva questo test in test/system/shipping_details_test.rb. L’esempio presume che products_path renda almeno due schede tramite la partial precedente. Prepara due prodotti nei dati di test e usa il driver con JavaScript configurato in ApplicationSystemTestCase. Avvia il singolo file con \`bin/rails test test/system/shipping_details_test.rb\`.

\`\`\`ruby
require "application_system_test_case"

class ShippingDetailsTest < ApplicationSystemTestCase
  test "aprire la seconda scheda lascia chiusa la prima" do
    visit products_path
    first_card, second_card = all('[data-controller="disclosure"]', minimum: 2).first(2)

    within(second_card) do
      click_button "Dettagli spedizione"
      assert_selector 'button[aria-expanded="true"]'
      assert_selector '[data-disclosure-target="panel"]', visible: true
    end

    within(first_card) do
      assert_selector 'button[aria-expanded="false"]'
      assert_no_selector '[data-disclosure-target="panel"]', visible: true
    end
  end
end
\`\`\`

Perché premere il secondo pulsante? Una selezione globale sbagliata potrebbe superare un test sulla prima scheda. Qui il test osserva sia il prodotto selezionato sia quello vicino. Inoltre controlla separatamente lo stato esposto dal pulsante e la visibilità del contenuto. Se dimentichi di aggiornare aria-expanded, un controllo puramente visivo continuerebbe a passare.

## Decidi cosa deve succedere senza JavaScript

Con il markup di questo esercizio il testo parte nascosto. Se il bundle tarda a caricarsi, il cliente può premere un pulsante ancora inattivo. Quando i tempi di consegna sono essenziali per la scelta, valuta un elemento HTML details con summary per il caso di sola apertura e chiusura. Se invece il progetto richiede quel controller, puoi renderizzare la stima visibile e mostrare il pulsante solo quando Stimulus si collega. Prova la pagina con JavaScript disattivato: il cliente dovrebbe comunque poter leggere quando riceverà il prodotto.

## Fonti

- [Stimulus — installing](https://stimulus.hotwired.dev/handbook/installing)
- [Stimulus — targets](https://stimulus.hotwired.dev/reference/targets)
- [Stimulus — actions](https://stimulus.hotwired.dev/reference/actions)
- [Rails Guides — System Testing](https://guides.rubyonrails.org/testing.html#system-testing)
`,
  },
  {
    id: "javascript-debounce-throttle",
    title: "Debounce vs throttle in JavaScript: differenze",
    date: "2026-06-09",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Ricerca live, scroll, resize: eventi che sparano centinaia di volte. Debounce e throttle li tengono a bada.",
    tags: ["JavaScript", "Performance"],
    content: `
Eventi come \`input\`, \`scroll\` e \`resize\` scattano decine di volte al secondo. Chiamare un'API o un calcolo pesante a ogni scatto è uno spreco. Due tecniche lo risolvono.

Debounce evita chiamate inutili, ma non protegge dai risultati che arrivano fuori ordine: [AbortController e identità della richiesta](/blog/fetch-abortcontroller-risposte-obsolete) affrontano quel caso. Per operazioni costose, i [Web Worker](/blog/javascript-web-workers) possono liberare il main thread.

\`\`\`javascript
function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

// esegue solo 300ms DOPO l'ultimo carattere digitato
input.addEventListener("input", debounce(cerca, 300));
\`\`\`

Il **debounce** aspetta che l'utente smetta (ideale per la ricerca live: chiami l'API una volta, non a ogni tasto). Il **throttle**, invece, esegue al massimo una volta ogni X ms a prescindere (ideale per lo scroll: aggiorni la UI a ritmo costante).

Debounce = "aspetta la pausa". Throttle = "a intervalli regolari". Sceglierne uno giusto trasforma una UI che arranca in una fluida.


## Limiti e applicazione pratica

Il debounce rimanda l'esecuzione fino a una pausa degli eventi; il throttle limita la frequenza delle esecuzioni. Per una ricerca live, debounce non basta a impedire che una risposta vecchia arrivi dopo quella nuova: abbinalo a cancellazione o controllo dell'identità della richiesta. Per scroll e resize valuta anche requestAnimationFrame e la possibilità di usare API come IntersectionObserver.


## Ricerca live senza risultati obsoleti

Immagina che l'utente digiti prima "rea" e poi "react". Il debounce può ridurre il numero di chiamate, ma non garantisce che il risultato della prima richiesta arrivi prima di quello della seconda. Se entrambe partono, una risposta tardiva può mostrare dati non più pertinenti. Aggiungi un identificativo di ricerca o annulla esplicitamente la richiesta precedente. Per lo scroll, invece, il throttle limita l'aggiornamento nel tempo e può essere preferibile a un ritardo dopo la fine degli eventi. Verifica in DevTools le richieste effettive e prova una rete lenta, non soltanto una connessione locale veloce.

**Documentazione**

- [MDN — RequestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)`,
  },
  {
    id: "web-audio-web-midi-api",
    title: "Web MIDI API: note e accesso ai dispositivi",
    date: "2026-06-10",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎹",
    excerpt: "La Web MIDI API collega controller hardware alla pagina. Ogni tasto premuto diventa un evento JS.",
    tags: ["Web Audio", "MIDI"],
    content: `
La **Web MIDI API** collega un controller hardware (una tastiera MIDI, dei pad) direttamente al browser. Ogni tasto premuto arriva come un evento JavaScript.

MIDI fornisce eventi di controllo, non audio: uno [step sequencer](/blog/web-audio-sequencer-step) può tradurre quei messaggi in note, mentre l'[AnalyserNode](/blog/web-audio-analyser-visualizzare) permette di visualizzare il risultato sonoro.

\`\`\`javascript
const access = await navigator.requestMIDIAccess();

for (const input of access.inputs.values()) {
  input.onmidimessage = (msg) => {
    const [status, note, velocity] = msg.data;
    if (status === 144 && velocity > 0) {
      suonaNota(note);   // 144 = "note on"
    }
  };
}
\`\`\`

Il messaggio MIDI sono tre byte: il tipo di evento (144 = note on, 128 = note off), il numero di nota e la velocity (quanto forte). Da lì converti la nota MIDI in frequenza e la passi a un \`OscillatorNode\`.

In poche righe hai un synth suonabile con hardware vero, dentro una pagina web. È lo stesso protocollo MIDI che collega Sonic Pi a una tastiera: linguaggio universale della musica digitale.


## Cosa verificare

Web MIDI API permette di ricevere e inviare messaggi MIDI su browser compatibili. Accesso e permessi dipendono dal contesto e dal browser; non devi presumere disponibilità universale. Gestisci il collegamento o scollegamento delle periferiche e distingui noteOn con velocity zero da un evento noteOff quando necessario. MIDI trasporta eventi di controllo, non audio digitale.


## Porte MIDI e differenze fra browser

L'accesso ai dispositivi MIDI dipende dal supporto del browser, dal contesto sicuro e dai permessi. Prima di mostrare un elenco di controlli, verifica che requestMIDIAccess sia disponibile e gestisci esplicitamente il rifiuto. Un dispositivo può essere scollegato mentre l'applicazione è in uso, perciò aggiorna l'elenco delle porte e non presumere che rimanga valido l'ID salvato in precedenza. I messaggi di controllo contengono valori numerici da mappare sui range dei parametri audio: evita movimenti improvvisi del filtro quando un controller invia dati rumorosi. MIDI non trasporta il segnale audio; per produrre suono devi collegare l'evento a un sintetizzatore o ad una sorgente Web Audio.

**Documentazione**

- [MDN — Web MIDI API](https://developer.mozilla.org/en-US/docs/Web/API/Web_MIDI_API)`,
  },
  {
    id: "sonic-pi-slicing-campioni",
    title: "Sonic Pi sample slicing: start, finish e stretch",
    date: "2026-06-11",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "✂️",
    excerpt: "start, finish e beat_stretch trasformano un break in materiale nuovo. Il cuore del campionamento.",
    tags: ["Sonic Pi", "Campioni"],
    content: `
Un singolo campione può diventare infinito materiale se lo **affetti**. Con \`start\` e \`finish\` suoni solo una porzione, con \`beat_stretch\` lo sincronizzi al tempo.

Prima di tagliare un file, verifica il ruolo del [sample originale](/blog/sonic-pi-sample-libreria-integrata); la nuova sequenza di frammenti può poi entrare in una [drum machine programmata](/blog/sonic-pi-drum-machine).

\`\`\`ruby
use_bpm 120

live_loop :chop do
  fetta = (line 0, 1, steps: 8).tick   # 8 fette
  sample :loop_amen,
    start: fetta,
    finish: fetta + 0.125,
    beat_stretch: 2
  sleep 0.25
end
\`\`\`

\`start\` e \`finish\` vanno da 0 a 1 (inizio e fine del campione): qui prendo una fetta da 1/8 per volta. \`.tick\` avanza a ogni giro, così scorro tutto il break un pezzo alla volta. \`beat_stretch\` allunga o comprime il campione per farlo stare in un numero di battute.

Rimescola l'ordine delle fette (con \`choose\` invece di \`tick\`) e lo stesso break Amen diventa un ritmo completamente nuovo. È l'arte del chopping, in una manciata di righe.


## Da provare e verificare

Puoi isolare sezioni di un sample con parametri di inizio e fine e adattare la durata con opzioni di stretch. La frazione selezionata si riferisce al campione originale: cambiare i punti di taglio modifica anche il contenuto ritmico. Usa campioni di durata conosciuta e verifica che i confini non generino click. Quando serve, applica inviluppi brevi ai frammenti.


## Scegliere i punti di taglio all'ascolto

Tagliare un campione al 25 o al 50 per cento della durata non garantisce che il taglio coincida con un evento ritmico. Ascolta prima il materiale originale, individua gli attacchi interessanti e prova start e finish su una regione breve. Un frammento che inizia nel mezzo di una forma d'onda può produrre un click: un inviluppo breve può ridurre il problema. Valuta anche se la coda del frammento termina prima della nota successiva. Se usi beat_stretch insieme al slicing, confronta il risultato con il campione originale per individuare artefatti. Una sequenza di quattro frammenti diversi può generare un nuovo ritmo anche senza sintetizzatori aggiuntivi, purché gli eventi rispettino una griglia chiara.

## Riconosci il clic prodotto da un taglio

Prendi una porzione che inizi mentre il segnale è ancora forte. Ripetila più volte senza effetti e ascolta l’attacco. Un taglio netto può partire da un valore lontano dallo zero e produrre un clic. Sposta l’inizio leggermente oppure prova un attacco molto breve. Se rimuovi insieme anche il transiente della cassa o del rullante, la slice può perdere la funzione ritmica che ti serviva.

Fai la stessa prova alla fine del segmento. Una coda troncata può cliccare anche quando l’attacco è pulito. Registra tre prove con lo stesso volume e ascoltale nel pattern: il taglio da conservare è quello che si incastra nella griglia e lascia riconoscibile il colpo.

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-creare-una-gem",
    title: "Ruby gem: packaging, dipendenze e versioni",
    date: "2026-06-12",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "Una gem è un pacchetto Ruby riutilizzabile. Crearne una è sorprendentemente semplice: Bundler impalca tutto per te.",
    tags: ["Ruby", "Gem", "Open Source"],
    content: `
Una **gem** è un pacchetto Ruby riutilizzabile. Crearne una è sorprendentemente semplice: Bundler impalca tutto per te.

Una gem è un contratto distribuito a progetti diversi: [RSpec](/blog/ruby-rspec-testare) aiuta a proteggerne l'API pubblica, e la [gestione degli errori](/blog/ruby-gestione-errori) chiarisce quali fallimenti i chiamanti devono aspettarsi.

\`\`\`bash
bundle gem saluti
\`\`\`

Ti genera struttura, test, licenza e il file \`.gemspec\`. Il codice va in \`lib/\`:

\`\`\`ruby
# lib/saluti.rb
module Saluti
  def self.ciao(nome)
    "Ciao, #{nome}!"
  end
end
\`\`\`

Poi costruisci e pubblichi:

\`\`\`bash
gem build saluti.gemspec
gem push saluti-0.1.0.gem   # su rubygems.org
\`\`\`

I punti chiave: versiona con cura (segui il semantic versioning nel file \`version.rb\`), scrivi un README chiaro e aggiungi qualche test. Da quel momento chiunque installa il tuo codice con \`gem install saluti\`.

È il modo con cui l'ecosistema Ruby cresce: piccoli mattoni condivisi. La tua prima gem può essere anche solo un'utility che usi in più progetti.


## Da tenere a mente

Una gem distribuisce codice Ruby e metadati di dipendenza. Prima della pubblicazione verifica file inclusi, licenza, versione e compatibilità con i runtime supportati. Non pubblicare credenziali o artefatti locali nel pacchetto. Usa versioning coerente e test di installazione da un progetto distinto, non soltanto dall'ambiente di sviluppo.


## Versioni e distribuzione affidabile

Quando una gem espone una classe pubblica, altre applicazioni iniziano a dipendere dal suo comportamento. Una modifica incompatibile può rompere progetti anche se i test locali passano. Prima della prima release definisci gli entry point, la dipendenza minima da Ruby e la struttura dei file inclusi nel pacchetto. Controlla il contenuto effettivo dell'archivio costruito e prova l'installazione in un progetto separato. Un piccolo CHANGELOG aiuta a spiegare cosa è cambiato fra versioni. Se la libreria legge configurazioni o segreti, non includere file di sviluppo personali nell'artefatto pubblicato.

## Installa il pacchetto in un ambiente pulito

Esegui gem build sul file gemspec e copia il file generato fuori dal repository. Installa quel file in un ambiente Ruby di prova e verifica require da una directory vuota. Se i test funzionano dalla radice del progetto ma require fallisce dopo l’installazione, controlla il nome del file sotto lib e l’elenco dei file incluso nel pacchetto.

Fai poi funzionare la più piccola chiamata pubblica mostrata nel README. Quella prova intercetta anche dipendenze disponibili nell’ambiente di sviluppo ma assenti nei metadati di runtime. Se la libreria offre un comando, avvialo dall’esterno del checkout con gli stessi argomenti che mostri all’utente.

**Documentazione**

- [Documentazione tecnica — Make Your Own Gem](https://guides.rubygems.org/make-your-own-gem/)`,
  },
  {
    id: "rails-caching-basi",
    title: "Rails caching: invalidazione e dati coerenti",
    date: "2026-06-13",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Rails.cache.fetch memorizza risultati costosi. La regola: se è lento e cambia poco, mettilo in cache.",
    tags: ["Ruby on Rails", "Performance", "Cache"],
    content: `
Il modo più semplice per rendere un'app Rails veloce è **non rifare** il lavoro costoso. \`Rails.cache.fetch\` calcola una volta e ricorda.

Una cache può evitare query ripetute ma non sostituisce la correzione di un [problema N+1](/blog/rails-problema-n-piu-1). Il [budget delle query GraphQL](/blog/shopify-graphql-budget-query) offre un esempio diverso di risorsa limitata che richiede misura e invalidazione coerente.

\`\`\`ruby
def statistiche_lanci
  Rails.cache.fetch("stats/launches", expires_in: 1.hour) do
    {
      totale: Launch.count,
      per_anno: Launch.group_by_year(:net).count,
      successi: Launch.success.count,
    }
  end
end
\`\`\`

La prima chiamata esegue il blocco (le query pesanti) e salva il risultato; le successive, per un'ora, restituiscono il valore memorizzato in millisecondi. Alla scadenza si ricalcola.

La domanda giusta è: "questo dato è costoso da produrre e cambia di rado?". Se sì, è un candidato perfetto per la cache. Statistiche, classifiche, risposte di API esterne.

Attento a due cose: scegliere una **chiave** che identifichi bene il dato, e invalidare la cache quando i dati cambiano davvero. Il caching è potente, ma dati vecchi mostrati come nuovi sono un bug.


## Da verificare nella pratica

Una cache riduce letture o calcoli ripetuti, ma introduce il problema di quando invalidare un valore. La chiave dovrebbe dipendere dai dati che influenzano il risultato e, dove opportuno, da una versione. Non inserire dati personali in cache condivise senza una politica esplicita. Misura hit ratio, dimensione della cache e latenza prima di concludere che il caching sia efficace.


## Una cache deve avere una politica di invalidazione

Immagina la scheda di un prodotto con prezzo e disponibilità. Se la cache usa una chiave che cambia solo quando aggiorni il testo descrittivo, il prezzo potrebbe rimanere obsoleto dopo una sincronizzazione. Stabilisci quali dati compongono il risultato e quali eventi devono aggiornare o invalidare la chiave. Per un contenuto differente fra utenti, verifica che la cache non condivida informazioni private. Misura latenza, hit ratio e costo dell'invalidazione: una cache troppo aggressiva può ridurre le query ma peggiorare la correttezza. Nei test controlla sia il caso di cache hit sia quello in cui un aggiornamento richiede una nuova lettura.

**Documentazione**

- [Rails Guides — Caching With Rails](https://guides.rubyonrails.org/caching_with_rails.html)`,
  },
  {
    id: "javascript-generatori",
    title: "Generator function JavaScript: yield e iterazione",
    date: "2026-06-14",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "function* e yield producono valori uno alla volta, anche infiniti. Sequenze pigre e su richiesta.",
    tags: ["JavaScript", "Avanzato"],
    content: `
Un **generatore** è una funzione che può mettersi in pausa e riprendere, producendo valori uno alla volta con \`yield\`.

Un generator produce valori a richiesta, ma non sposta automaticamente il calcolo fuori dal main thread come fanno i [Web Worker](/blog/javascript-web-workers). Se trasformi quei risultati in collezioni, i [metodi degli Array](/blog/javascript-metodi-array-essenziali) permettono di gestirne i dati.

\`\`\`javascript
function* contatore() {
  let n = 1;
  while (true) {
    yield n++;   // produce un valore e si ferma qui
  }
}

const gen = contatore();
gen.next().value; // 1
gen.next().value; // 2

// sequenza infinita, ma calcolata su richiesta
function* primiN(n) {
  for (let i = 0; i < n; i++) yield i * i;
}
[...primiN(4)]; // [0, 1, 4, 9]
\`\`\`

Ogni \`next()\` esegue fino al prossimo \`yield\` e si ferma, ricordando lo stato. Questo permette sequenze **infinite** ma **pigre**: calcoli un valore solo quando lo chiedi.

Sono la base degli iteratori personalizzati e delle librerie di streaming di dati. Un concetto di nicchia, ma quando serve (dati infiniti, pipeline lazy) non ha rivali per eleganza.


## Limiti e applicazione pratica

Una funzione generator produce valori gradualmente attraverso yield, mantenendo il proprio stato tra un passo e l'altro. Non equivale automaticamente a esecuzione asincrona: un generator sincrono che compie calcoli lunghi blocca il thread durante next. Per flussi asincroni esistono async generator e for await...of. Gestisci l'interruzione dell'iterazione quando il generator controlla risorse esterne.


## Quando serve produrre valori a richiesta

Un generator può attraversare una sequenza di grandi dimensioni restituendo un elemento per volta, senza costruire necessariamente un array completo. Ma se chi lo consuma richiama next in un ciclo sincrono molto lungo, il browser continua comunque a lavorare sul main thread. I generator asincroni sono adatti ad altri scenari, per esempio il consumo progressivo di dati da una sorgente asincrona. Verifica che cosa accade quando chi consuma interrompe l'iterazione con break e se occorre chiudere una risorsa sottostante. Scegli un generator quando rende più comprensibile la gestione della sequenza, non perché il termine lazy sembri automaticamente più performante.

**Documentazione**

- [MDN — Function*](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*)`,
  },
  {
    id: "web-audio-analyser-visualizzare",
    title: "AnalyserNode: spettro e waveform nel browser",
    date: "2026-06-15",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "📊",
    excerpt: "L'AnalyserNode estrae forma d'onda e spettro in tempo reale. Da lì a un visualizer su canvas è un attimo.",
    tags: ["Web Audio", "Visualizzazione"],
    content: `
L'**AnalyserNode** ti dà i dati grezzi del suono in tempo reale: la forma d'onda e lo spettro delle frequenze. È il ponte tra audio e grafica.

L'[AudioWorklet](/blog/web-audio-audioworklet) permette elaborazioni personalizzate, ma per visualizzare una [forma d'onda](/blog/web-audio-oscillatore-forme-onda) spesso basta l'AnalyserNode già disponibile.

\`\`\`javascript
const analyser = ctx.createAnalyser();
analyser.fftSize = 2048;
source.connect(analyser);
analyser.connect(ctx.destination);

const dati = new Uint8Array(analyser.frequencyBinCount);

function disegna() {
  requestAnimationFrame(disegna);
  analyser.getByteFrequencyData(dati); // riempi con lo spettro attuale
  // ...disegna 'dati' su un <canvas> come barre
}
disegna();
\`\`\`

\`getByteFrequencyData\` riempie un array con l'intensità di ogni banda di frequenza; \`getByteTimeDomainData\` ti dà invece la forma d'onda. Leggi questi valori dentro un loop di \`requestAnimationFrame\` e li disegni su un canvas.

Bassi a sinistra, alti a destra: ecco lo spettro che pulsa a ritmo. È il classico visualizer, e sono meno di venti righe. L'audio smette di essere invisibile.


## Cosa verificare

AnalyserNode espone dati nel dominio del tempo e della frequenza senza modificare necessariamente il segnale. getByteFrequencyData restituisce valori scalati, non un'analisi scientifica della pressione sonora. Scegli fftSize e smoothingTimeConstant in funzione della visualizzazione e limita la frequenza di redraw per non occupare inutilmente la CPU.


## Uno spettro non è un fonometro

AnalyserNode permette di leggere valori di frequenza o campioni nel dominio temporale, ma i numeri restituiti non equivalgono automaticamente a decibel acustici calibrati. Imposta fftSize secondo il compromesso fra dettaglio spettrale e aggiornamento visivo; una FFT molto grande può essere inutile per una semplice animazione. Limita il redraw con requestAnimationFrame e sospendi il lavoro quando la visualizzazione non è visibile. Confronta una sinusoide a frequenza nota con un segnale ricco di armoniche e osserva come cambia la rappresentazione. Se aggiungi smoothing, ricorda che una transizione più fluida può nascondere variazioni rapide. La visualizzazione serve a comprendere il segnale, non a dimostrare che il mix è sicuro per l'ascolto.

## Trasforma l’indice di un bin in una frequenza

Leggi sampleRate dal contesto per calcolare la distanza tra i bin con sampleRate diviso fftSize. Per esempio, a 48 kHz con una FFT da 2.048 punti la distanza è 23,4375 Hz. Il bin 32 è centrato a 750 Hz. Se il contesto usa 44,1 kHz, lo stesso indice corrisponde a circa 689 Hz. Calcola quindi le etichette a partire dalla configurazione effettiva.

Per verificare il grafico, collega un oscillatore a 750 Hz e leggi la barra più evidente nella configurazione a 48 kHz. Puoi osservare energia anche nelle barre circostanti. Sposta poi l’analizzatore dopo un [filtro passa-basso](/blog/web-audio-biquadfilter) e abbassa il cutoff ben sotto i 750 Hz. La stessa barra dovrebbe calare. Se il filtro cambia il suono ma il grafico resta identico, ricostruisci il [percorso dei nodi](/blog/web-audio-grafo-nodi-connect) e controlla quale punto stai misurando.

**Documentazione**

- [MDN — AnalyserNode](https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode)`,
  },
  {
    id: "sonic-pi-generative-ring-tick",
    title: "Sonic Pi ring e tick: sequenze generative",
    date: "2026-06-16",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🌱",
    excerpt: "Un ring è una lista circolare; tick la scorre all'infinito. La base per pattern che si evolvono da soli.",
    tags: ["Sonic Pi", "Generative"],
    content: `
La musica generativa è codice che compone al posto tuo. In Sonic Pi il mattone è il \`ring\`: una lista circolare che scorri con \`.tick\`.

I [ring di Sonic Pi](/blog/sonic-pi-randomizzazione-controllata) rendono ripetibili alcune variazioni; quando vuoi usarli su [frammenti di campioni](/blog/sonic-pi-slicing-campioni), separa il contatore dalla scelta del suono.

\`\`\`ruby
notes = (ring :c4, :e4, :g4, :b4, :a4)

live_loop :arp do
  play notes.tick, release: 0.2   # avanza a ogni giro, poi ricomincia
  sleep 0.25
end

# due ring di lunghezza diversa creano pattern che si spostano
durate = (ring 0.25, 0.25, 0.5)
live_loop :ritmo do
  sample :bd_haus
  sleep durate.tick
end
\`\`\`

\`.tick\` avanza di uno a ogni chiamata e torna all'inizio quando finisce; \`.look\` guarda il valore corrente senza avanzare. La magia nasce quando combini \`ring\` di lunghezze diverse: le note e le durate si sfasano, generando pattern che si evolvono per decine di battute prima di ripetersi.

Poca scrittura, tanta musica: è il fascino del generativo.


## Da provare e verificare

ring crea una sequenza ciclica, mentre tick avanza lungo i valori nel contesto di esecuzione. È utile per note, durate e filtri che seguono pattern ripetuti. Quando due parti usano lo stesso contatore senza nomi distinti possono influenzarsi nel modo di avanzare: separa i contatori per responsabilità. Un pattern generativo diventa musicale se limiti scelta delle note, ritmo e densità.


## Contatori indipendenti per parti diverse

Un ring può contenere quattro note e un altro ring quattro durate. Se i due pattern avanzano usando lo stesso tick, il risultato dipende dall'ordine in cui i valori vengono letti: aggiungere un'istruzione può cambiare la sequenza. Per ridurre questa dipendenza, separa i contatori per la melodia e per il ritmo quando il codice lo richiede. Prova a costruire una frase di otto step con tre valori di cutoff e ascolta dopo quanti cicli torna la stessa combinazione. La generazione può essere deterministica anche quando il risultato sembra variabile. Scrivi prima una versione senza casualità, registrala, poi introduci cambiamenti controllati. Se tutto cambia a ogni beat, il risultato può perdere un punto di riferimento musicale.

## Calcola quando il motivo torna sul primo battito

Il motivo di esempio si ripete ogni 15 sedicesimi. Una battuta in 4/4 ne contiene 16. Alla fine della prima battuta le due sequenze hanno completato un ciclo e percorso ancora un passo, quindi il loro punto di ritorno scorre rispetto alla griglia. Per ritrovare insieme inizio del motivo e inizio battuta serve il minimo comune multiplo di 15 e 16, cioè 240 passi o 15 battute.

Registra quattro battute con una cassa sul primo battito per sentire lo spostamento. Se vuoi mantenere l’effetto dentro una sezione breve, puoi scegliere ring le cui lunghezze dividono 16 o impostare un reset all’inizio della sezione, agganciato a un [cue della batteria](/blog/sonic-pi-sync-cue). Controlla che il reset avvenga nel loop che usa i contatori. Ascolta il confine della sezione, dove un salto di nota o di dinamica può diventare udibile.

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-rspec-testare",
    title: "RSpec in Ruby: test affidabili e leggibili",
    date: "2026-06-17",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "describe, it, expect: RSpec rende i test leggibili come frasi. Scrivere test è progettare meglio.",
    tags: ["Ruby", "Testing", "RSpec"],
    content: `
**RSpec** è il framework di test più amato in Ruby. La sua forza è la leggibilità: un test si legge quasi come una frase in inglese.

Un test di comportamento deve sopravvivere a un refactoring innocuo: l'articolo su [creare una gem](/blog/ruby-creare-una-gem) mostra il contratto da tutelare. Se il codice gestisce [eccezioni Ruby](/blog/ruby-gestione-errori), verifica anche i percorsi negativi.

\`\`\`ruby
RSpec.describe Launch do
  describe "#successful?" do
    it "e' true quando lo status e' success" do
      launch = Launch.new(status: "success")
      expect(launch.successful?).to be true
    end

    it "e' false altrimenti" do
      expect(Launch.new(status: "failure").successful?).to be false
    end
  end
end
\`\`\`

\`describe\` raggruppa, \`it\` descrive un comportamento, \`expect(...).to ...\` fa l'asserzione. Lanci \`rspec\` e hai la conferma (o la smentita) che il codice fa ciò che dici.

Il valore vero non è "trovare bug": è **progettare meglio**. Se un metodo è difficile da testare, di solito è mal disegnato. Scrivere il test prima ti costringe a pensare all'interfaccia. E quando rifattorizzi, i test ti dicono se hai rotto qualcosa.


## Da tenere a mente

Un test utile descrive un comportamento e fallisce se il requisito viene violato. Evita aspettative che replicano l'implementazione riga per riga: diventano fragili durante il refactoring. Prepara esempi per input validi, valori limite ed errori; isola chiamate esterne e tempo quando rendono l'esecuzione non deterministica.


## Test di comportamento, non di implementazione

Un test che si aspetta una chiamata a un metodo privato può fallire dopo un refactoring innocuo. Un test che verifica l'output pubblico rimane valido se il comportamento non cambia. Prepara esempi chiari per il caso ordinario, gli input limite e gli errori. Dove il tempo influenza il risultato, inietta un orologio controllabile o usa il supporto di test per congelare il tempo. Dove il codice invoca un'API esterna, un mock è utile per il contratto locale, ma non può garantire che il servizio remoto sia rimasto compatibile. Mantieni almeno una verifica di integrazione appropriata quando il sistema lo richiede.

**Documentazione**

- [RSpec — Documentazione ufficiale](https://rspec.info/documentation/)`,
  },
  {
    id: "rails-service-objects",
    title: "Rails service objects: responsabilità e test",
    date: "2026-06-18",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Quando un'azione non è di nessun model in particolare, un service object la incapsula pulita e testabile.",
    tags: ["Ruby on Rails", "Architettura"],
    content: `
Con la crescita dell'app, certe operazioni non appartengono a nessun model in particolare: coinvolgono più oggetti, chiamate esterne, passaggi. Metterle nel controller lo gonfia; metterle in un model lo snatura. La risposta è un **service object**.

Un service object è utile solo se rende leggibili confini e fallimenti rispetto al [controller MVC](/blog/rails-mvc-in-tre-minuti). Se orchestra chiamate esterne, il [transactional outbox](/blog/transactional-outbox-invio-erp) mostra perché una semplice transazione SQL non copre il servizio remoto.

\`\`\`ruby
class SyncLaunches
  def initialize(source: LaunchLibrary)
    @source = source
  end

  def call
    @source.upcoming.map do |data|
      Launch.upsert(data, unique_by: :name)
    end
  end
end

# nel controller, una riga:
SyncLaunches.new.call
\`\`\`

Un service object è una semplice classe Ruby con un metodo pubblico (di solito \`call\`) che fa **una** cosa. Riceve le dipendenze nel costruttore (comodo per i test), incapsula il flusso, restituisce un risultato.

Vantaggi: controller magri, logica testabile in isolamento, nomi che raccontano cosa fa l'app (\`SyncLaunches\`, \`RegisterUser\`, \`ChargeOrder\`). Non è magia di Rails: è solo buon design a oggetti applicato con disciplina.


## Da verificare nella pratica

I service object non sono un componente obbligatorio di Rails. Sono semplici classi Ruby utili quando un'operazione coordina più modelli o sistemi esterni. Specifica input, output, errori e transazioni; una classe con un metodo call non risolve automaticamente i problemi architetturali. Se il servizio effettua richieste esterne dentro una transazione lunga, valuta il rischio di lock e di fallimenti parziali.


## Risultati ed errori espliciti

Un servizio che sincronizza un ordine deve chiarire se restituisce l'ordine aggiornato, un oggetto risultato o un errore. Se inizia una transazione database e poi invoca un'API remota lenta, rischia di tenere aperti lock inutilmente. Se invece chiama prima l'API e poi il database, un fallimento di persistenza può lasciare effetti remoti già eseguiti. La scelta del confine transazionale richiede dunque un modello dei fallimenti, non soltanto un metodo call. Prepara test con dati validi, risposta remota negativa e fallimento di scrittura. Il servizio è utile quando rende più visibile questo flusso, non quando sposta semplicemente molte righe fuori dal controller.

**Documentazione**

- [Rails Guides — Active Record Callbacks](https://guides.rubyonrails.org/active_record_callbacks.html)`,
  },
  {
    id: "javascript-proxy-reflect",
    title: "JavaScript Proxy e Reflect: intercettare operazioni",
    date: "2026-06-19",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Un Proxy avvolge un oggetto e intercetta letture e scritture. La magia dietro la reattività di Vue.",
    tags: ["JavaScript", "Avanzato"],
    content: `
Un **Proxy** avvolge un oggetto e intercetta le operazioni su di esso: letture, scritture, cancellazioni. È come mettere un guardiano davanti a ogni proprietà.

Un Proxy modifica le operazioni osservabili, ma non riscrive le regole della [prototype chain](/blog/javascript-prototipi-ereditarieta). Quando serve soltanto trasformare dati, [Array e metodi di collezione](/blog/javascript-metodi-array-essenziali) sono spesso più trasparenti.

\`\`\`javascript
const target = { nome: "Ale", eta: 30 };

const p = new Proxy(target, {
  get(obj, prop) {
    console.log("Letto:", prop);
    return obj[prop];
  },
  set(obj, prop, val) {
    if (prop === "eta" && val < 0) throw new Error("età non valida");
    obj[prop] = val;
    return true;
  },
});

p.nome;        // logga "Letto: nome" -> "Ale"
p.eta = -5;    // Error: età non valida
\`\`\`

Le "trap" (\`get\`, \`set\`, \`has\`, \`deleteProperty\`) ti fanno agganciare logica a ogni operazione: validazione, logging, valori calcolati, proprietà virtuali.

È il meccanismo dietro la reattività di Vue 3 e di molte librerie di stato: quando leggi una proprietà, il Proxy registra la dipendenza; quando la scrivi, notifica chi la osserva. Potente, ma con un piccolo costo in performance: usalo dove serve davvero.


## Limiti e applicazione pratica

Un Proxy intercetta operazioni come lettura, scrittura o eliminazione delle proprietà. I trap devono rispettare gli invarianti del linguaggio; un comportamento incompatibile può generare TypeError. Reflect permette di delegare l'operazione standard senza reinventarla. Preferisci proxy solo quando la trasparenza del wrapper è un requisito: nel codice applicativo comune possono complicare debug e ottimizzazione.


## Trap e invarianti da rispettare

Un Proxy può registrare gli accessi a un oggetto o applicare una logica di validazione alle scritture, ma non deve violare i vincoli delle proprietà non configurabili. Se un trap get restituisce un valore incompatibile con un'invariante del target, JavaScript può sollevare un TypeError. Reflect.get e Reflect.set consentono spesso di delegare il comportamento standard mantenendo il corretto receiver. Crea un oggetto con una proprietà non configurabile e prova un Proxy che intercetta la lettura: verifica la differenza fra un handler trasparente e uno che altera il contratto. Per logica applicativa ordinaria, un metodo esplicito può essere più facile da testare e mantenere.

**Documentazione**

- [MDN — Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy)`,
  },
  {
    id: "web-audio-audioworklet",
    title: "AudioWorklet: DSP fuori dal main thread",
    date: "2026-06-20",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "⚙️",
    excerpt: "Quando i nodi predefiniti non bastano, l'AudioWorklet ti fa scrivere l'elaborazione campione per campione.",
    tags: ["Web Audio", "Avanzato", "DSP"],
    content: `
I nodi predefiniti coprono molto, ma se vuoi un tuo effetto o sintetizzatore campione-per-campione ti serve l'**AudioWorklet**: codice che gira nel thread audio, ad alta priorità.

Prima di scrivere un processore custom chiediti se un [AnalyserNode](/blog/web-audio-analyser-visualizzare) o un [filtro biquad](/blog/web-audio-biquadfilter) già risolve il requisito: il worklet ha costi di manutenzione e vincoli real-time.

\`\`\`javascript
// noise-processor.js (gira nel thread audio)
class Noise extends AudioWorkletProcessor {
  process(inputs, outputs) {
    const out = outputs[0];
    for (const channel of out) {
      for (let i = 0; i < channel.length; i++) {
        channel[i] = Math.random() * 2 - 1; // rumore bianco
      }
    }
    return true; // continua a girare
  }
}
registerProcessor("noise", Noise);
\`\`\`

\`\`\`javascript
// nel thread principale
await ctx.audioWorklet.addModule("noise-processor.js");
const noise = new AudioWorkletNode(ctx, "noise");
noise.connect(ctx.destination);
\`\`\`

Il metodo \`process\` riceve i buffer di input e output e li riempie campione per campione. Girando in un thread dedicato, non soffre dei blocchi dell'event loop: niente glitch audio.

È il livello più basso della Web Audio API, quello dove scrivi vero DSP. Sintetizzatori custom, distorsioni particolari, algoritmi tuoi: qui non hai limiti.


## Cosa verificare

AudioWorklet permette elaborazione audio personalizzata nel thread di rendering audio, con AudioWorkletProcessor caricato tramite addModule. Il codice deve rispettare vincoli di tempo real-time: operazioni bloccanti o allocazioni eccessive possono causare glitch. La comunicazione con l'interfaccia avviene tramite MessagePort. Usa AudioWorklet quando i nodi standard non bastano e verifica supporto e contesto sicuro.


## Vincoli della produzione audio in tempo reale

Un AudioWorkletProcessor esegue elaborazione custom in un contesto separato dal main thread, ma ha comunque una finestra di tempo limitata per restituire il blocco audio. Operazioni bloccanti, allocazioni continue e gestione inefficiente dei messaggi possono causare glitch. Definisci prima che cosa deve calcolare il processore e quali parametri cambiano in tempo reale. Mantieni il codice di interfaccia nel thread principale e comunica attraverso MessagePort quando necessario. Per iniziare prova un semplice controllo di gain o un effetto minimo, confrontando il risultato con un nodo Web Audio standard. Se i nodi integrati soddisfano il requisito, introdurre un worklet potrebbe aggiungere complessità senza un beneficio reale.

**Documentazione**

- [MDN — AudioWorklet](https://developer.mozilla.org/en-US/docs/Web/API/AudioWorklet)`,
  },
  {
    id: "sonic-pi-midi-controllo",
    title: "Sonic Pi MIDI: input e controllo dal vivo",
    date: "2026-06-21",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎛️",
    excerpt: "sync con eventi MIDI e get/set per le manopole: trasforma un controller in un'interfaccia dal vivo.",
    tags: ["Sonic Pi", "MIDI", "Live Coding"],
    content: `
Sonic Pi riceve MIDI da qualsiasi controller collegato. Puoi suonare le note con una tastiera o mappare le manopole ai parametri del codice, dal vivo.

Un controllo MIDI può modificare parametri di più loop: usa [cue e sync](/blog/sonic-pi-sync-cue) per conservarne l'allineamento e un [BPM esplicito](/blog/sonic-pi-use-bpm-tempo) per rendere prevedibili le variazioni.

\`\`\`ruby
# suona quando premi un tasto della tastiera MIDI
live_loop :tastiera do
  note, velocity = sync "/midi:*/note_on"
  synth :piano, note: note, amp: velocity / 127.0
end

# usa una manopola per pilotare il cutoff
live_loop :basso do
  cutoff = (get(:knob) || 70)
  synth :tb303, note: :e2, cutoff: cutoff, release: 0.3
  sleep 0.25
end
\`\`\`

Ogni evento MIDI diventa un messaggio che intercetti con \`sync "/midi:.../note_on"\`. I valori delle manopole li leggi con \`get\`/\`set\`, aggiornandoli mentre suoni.

Il risultato: un'esibizione dove la tastiera controlla le note e le manopole plasmano il suono, mentre il codice resta il motore. Hardware ed editing dal vivo che si fondono: l'essenza di un set di live coding.


## Da provare e verificare

Sonic Pi può ricevere eventi MIDI, ma i nomi delle porte e dei dispositivi dipendono dalla configurazione locale. Prima di assegnare un controller a un parametro, controlla gli eventi in ingresso e il formato dei messaggi. Gestisci input mancanti e valori fuori intervallo. Un controller fisico rende comodo il live coding, ma la traccia dovrebbe poter funzionare anche senza periferiche.


## Mappare un controllo fisico a un parametro

Un controller MIDI può inviare valori da trasformare in intervalli appropriati per cutoff, ampiezza o altri parametri. Prima di collegarlo al live set verifica nella console il nome del dispositivo, il canale e il tipo dei messaggi ricevuti. Un knob potrebbe inviare salti o dati non continui; smussa le variazioni quando il parametro audio produce artefatti evidenti. Prevedi il caso in cui il dispositivo venga scollegato e non lasciare la traccia dipendere completamente da un evento che non arriverà più. Per una prima prova collega una sola manopola a un filtro, controlla il range e confronta valori minimo e massimo. Solo dopo aggiungi più controller per la performance.

Per leggere eventi di una tastiera direttamente da una pagina, vedi [come ricevere messaggi con la Web MIDI API](/blog/web-audio-web-midi-api).

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-ractor-concorrenza",
    title: "Ruby Ractor: isolamento e concorrenza",
    date: "2026-06-22",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "I Ractor eseguono codice Ruby in parallelo davvero, senza condividere stato mutabile. Addio GIL, con regole.",
    tags: ["Ruby", "Ruby 3", "Concorrenza"],
    content: `
Storicamente il GIL di Ruby impediva l'esecuzione parallela di thread. Ruby 3 ha introdotto i **Ractor**, che eseguono codice davvero in parallelo isolando lo stato.

Parallelizzare non significa rendere automaticamente più breve un'operazione. Prima misura la versione sequenziale con [Benchmark Ruby](/blog/ruby-benchmark-misurare), poi verifica che i protocolli fra oggetti rispettino i vincoli di [duck typing](/blog/ruby-duck-typing).

\`\`\`ruby
lavoratori = 4.times.map do |i|
  Ractor.new(i) do |n|
    # calcolo pesante, in parallelo su piu' core
    (1..1_000_000).sum { |x| x * n }
  end
end

risultati = lavoratori.map(&:take)  # raccogli gli esiti
\`\`\`

La regola d'oro: i Ractor **non condividono** stato mutabile. Comunicano solo passando messaggi (\`send\`/\`take\`), e gli oggetti condivisi devono essere immutabili (\`freeze\`). Questo elimina alla radice le race condition.

È un modello alla "actor" (come Erlang): isolamento invece di lock. In cambio dell'assenza di stato condiviso, ottieni parallelismo reale per lavori CPU-bound.

Ancora sperimentale in alcuni aspetti, ma è la direzione di Ruby per sfruttare i core moderni senza il caos dei thread condivisi.


## Da tenere a mente

Ractor permette un modello di concorrenza basato sull'isolamento di oggetti e messaggi. Non rende automaticamente ogni programma parallelo o più veloce: trasferimento dei dati, API supportate e carichi di lavoro incidono sul risultato. Misura l'overhead e verifica la compatibilità delle librerie prima di usarlo in una pipeline di produzione.


## Misurare prima di parallelizzare

Un calcolo CPU-bound può trarre beneficio dal parallelismo, ma la suddivisione del lavoro introduce costi di creazione, comunicazione e raccolta dei risultati. Con Ractor, inoltre, i dati non liberamente condivisibili vanno trasferiti o copiati seguendo le regole del modello. Se il lavoro dura pochi millisecondi, l'overhead potrebbe superare il beneficio. Confronta una versione sequenziale e una concorrente usando lo stesso dataset, poi valuta anche memoria e variabilità dei tempi. Il vantaggio non è garantito e dipende dalla versione di Ruby e dalle librerie coinvolte. Se il collo di bottiglia è la rete, servono strategie diverse.

**Documentazione**

- [Ruby Core — Ractor](https://docs.ruby-lang.org/en/master/Ractor.html)`,
  },
  {
    id: "rails-problema-n-piu-1",
    title: "Rails N+1: includes, preload, eager_load e analisi delle query",
    date: "2026-06-23",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Diagnosticare e risolvere N+1 in Rails con associazioni Active Record, caricamento anticipato e misure di query e memoria.",
    tags: ["Ruby on Rails", "Performance", "ActiveRecord"],
    content: `
Il bug di performance più comune in Rails è il **problema N+1**: una query per prendere la lista, più una query per ogni elemento. Con 100 lanci, 101 query.

Un caricamento anticipato può ridurre le query, ma se il risultato cambia spesso, la [cache Rails](/blog/rails-caching-basi) introduce un problema aggiuntivo di invalidazione. Per capire la causa dell'N+1 riparti dalle [associazioni Active Record](/blog/rails-associazioni-has-many-belongs-to).

\`\`\`ruby
# MALE: 1 query per i lanci + N query per i provider
Launch.limit(100).each do |launch|
  puts launch.provider.name   # <- una query a ogni giro!
end

# BENE: 2 query in totale
Launch.includes(:provider).limit(100).each do |launch|
  puts launch.provider.name   # provider gia' caricato
end
\`\`\`

\`includes\` dice a Rails di caricare in anticipo le associazioni (eager loading): fa una query per i lanci e una sola per tutti i provider, invece di N.

Il problema è insidioso perché in sviluppo, con pochi dati, non lo noti; in produzione, con migliaia di righe, la pagina crolla. Strumenti come il gem \`bullet\` te lo segnalano in tempo reale.

Regola: ogni volta che in un ciclo accedi a un'associazione, chiediti se serve un \`includes\`. Due query battono sempre centouno.


## Da verificare nella pratica

includes può evitare le query ripetute caricando preventivamente le associazioni, ma non garantisce sempre esattamente due query. In base alla query e ai filtri Rails può usare preload o join. Verifica il numero di query nei log e valuta la quantità di dati caricati: anticipare associazioni inutili può peggiorare consumo di memoria. Il criterio è ridurre il lavoro complessivo, non massimizzare l'uso di includes.


## Confrontare numero di query e memoria

In una pagina di ordini con il nome del cliente, senza preload il caricamento può produrre una query iniziale più una query per ogni cliente. Con includes la quantità di chiamate può diminuire, ma il piano esatto dipende dalla query e dai filtri. Un join ampio può duplicare righe e far crescere il volume trasferito. Misura un caso con pochi record e uno con molti, confrontando numero di query, tempo e memoria. Se l'associazione viene letta soltanto in una pagina specifica, caricarla indiscriminatamente in ogni endpoint può essere uno spreco. L'obiettivo non è usare includes ovunque, ma eliminare lavoro ripetuto dove serve.


## Perché includes non equivale sempre a due query

Una relazione con includes può risolvere un N+1 tramite query separate per gli oggetti associati; a seconda dei filtri e delle join richieste, Rails può scegliere una strategia differente. preload richiede esplicitamente il caricamento separato, mentre eager_load costruisce un LEFT OUTER JOIN. Il numero effettivo di query dipende dalle associazioni coinvolte e dalla forma della relazione.

Per questo una regola come «includes riduce sempre a due query» è troppo assoluta. Controlla i log SQL e verifica che non vengano introdotte righe duplicate, oggetti inutilmente materializzati o filtri applicati in memoria anziché nel database.

## Misurare il costo reale

Prendi una lista di cento ordini che mostra cliente e righe d'ordine. La prima implementazione potrebbe eseguire una query per gli ordini, una per ogni cliente e altre query per le righe. Dopo il preload, confronta il numero totale di round trip, il tempo trascorso e la memoria allocata. È possibile eliminare un N+1 e peggiorare comunque la risposta se carichi migliaia di associazioni che la pagina non mostra.

Una vista che elenca solo nome del cliente e totale può non aver bisogno di materializzare ogni riga. In alcuni casi un'aggregazione SQL o una proiezione più piccola è più adatta del caricamento di oggetti completi.

## Proteggere il miglioramento

Prepara un test o una misurazione che fallisca se il numero di query cresce linearmente al numero di record. strict_loading può aiutare a intercettare accessi alle associazioni non caricati dove è opportuno, ma non sostituisce l'analisi degli endpoint reali.

Distingui i problemi di query da quelli della [cache Rails](/blog/rails-caching-basi): memorizzare una risposta lenta non corregge la causa di un N+1. Se devi percorrere un catalogo esteso, considera [find_each e batching](/blog/rails-find-each-batch-memoria) per controllare anche la memoria.

**Documentazione aggiuntiva**

- [Rails Guides — Eager Loading Associations](https://guides.rubyonrails.org/active_record_querying.html)
- [Rails API — ActiveRecord::Relation](https://api.rubyonrails.org/classes/ActiveRecord/Relation.html)

**Documentazione**

- [Rails Guides — Active Record Querying](https://guides.rubyonrails.org/active_record_querying.html)`,
  },
  {
    id: "javascript-intl-formattazione",
    seoTitle: "JavaScript Intl per date, numeri e valute",
    seoDescription: "Formatta date e valute con Intl. Scegli il fuso orario e testa i componenti del valore con formatToParts.",
    title: "JavaScript Intl per date, numeri e valute",
    date: "2026-06-24",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Formatta date e valute con Intl. Scegli il fuso orario e testa i componenti del valore con formatToParts.",
    tags: ["JavaScript", "i18n"],
    content: `
Per formattare date, numeri e valute non serve una libreria: il browser ha l'oggetto nativo **Intl**, che conosce le convenzioni di ogni lingua.

Intl cambia il modo in cui date e numeri vengono mostrati, non il loro significato interno. Per i calendari serve distinguere [timezone e istanti persistiti](/blog/relativita-del-tempo-e-timezone-nei-database); nelle strutture di dati, [Map e Set](/blog/javascript-set-e-map) mantengono valori non formattati.

\`\`\`javascript
new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
}).format(1234.5); // "1.234,50 €"

new Intl.DateTimeFormat("it-IT", {
  dateStyle: "long",
}).format(new Date()); // "24 giugno 2026"

new Intl.RelativeTimeFormat("it").format(-2, "day"); // "2 giorni fa"
\`\`\`

Cambi la stringa della lingua (\`"en-US"\`, \`"de-DE"\`) e la formattazione si adatta da sola: separatore delle migliaia, posizione del simbolo di valuta, nome del mese. Nessun \`if lingua === ...\`.

C'è anche \`Intl.Collator\` per ordinare le stringhe rispettando gli accenti, e \`Intl.PluralRules\` per i plurali. È uno degli angoli più sottovalutati della piattaforma: risolve gratis problemi che intere librerie affrontano a fatica.


## Limiti e applicazione pratica

Intl formatta dati secondo locale e opzioni esplicite. La stessa cifra può usare separatori differenti, ma il valore numerico sottostante non deve essere archiviato come stringa formattata. Per le date, specifica timeZone quando il requisito lo richiede; altrimenti l'ambiente può influenzare il risultato. Per la valuta conserva importo e codice ISO separati dal formato mostrato.


## Separare dati numerici e presentazione

Un importo archiviato come 1234.50 non dovrebbe essere inviato al database nella forma "1.234,50 €" soltanto perché la UI usa il locale italiano. La rappresentazione dipende dalla lingua e dalla valuta, mentre il dato deve mantenere una semantica coerente. Intl.NumberFormat è utile per visualizzare un valore, ma un parser di input deve stabilire regole esplicite per separatori e precisione. Per le date, imposta timeZone quando la visualizzazione deve riferirsi a una zona specifica. Prova la stessa cifra e lo stesso istante in it-IT ed en-US e verifica che cambino soltanto le etichette mostrate, non il valore logico.

## Verifica il cambio di data con lo stesso istante

Un ordine registrato alle 23:30 UTC il 5 gennaio è già del 6 gennaio a Roma. Se il server renderizza in UTC e il browser usa il fuso locale, la data mostrata può cambiare tra la risposta HTML e l’avvio dell’app. Decidi il fuso in base alla schermata e passalo a entrambi gli ambienti.

~~~javascript
const orderTime = new Date("2026-01-05T23:30:00Z")
const formatIn = (timeZone) =>
  new Intl.DateTimeFormat("it-IT", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit"
  })

console.log(formatIn("UTC").format(orderTime)) // 05/01/2026
console.log(formatIn("Europe/Rome").format(orderTime)) // 06/01/2026
~~~

Se il dato è una data di calendario, come una scadenza fissata per un giorno intero, conserva anno, mese e giorno come tali. Convertirlo subito in un istante a mezzanotte UTC può mostrare la data precedente per chi legge da un fuso più a ovest.

## Controlla i campi che contano per l’interfaccia

Per mostrare la valuta in uno stile diverso, usa formatToParts per identificare la parte con type uguale a currency. Conserva l’ordine delle parti e gli spazi restituiti dal formatter. Questo evita di dover dividere per un separatore che può cambiare con la lingua. Per un test portabile, verifica il giorno o la parte della valuta che ti interessa. Spazi e segni tipografici possono differire tra ambienti. Verifica inoltre che dopo la formattazione il carrello continui a sommare gli importi originali, tenendo separate le valute.

**Documentazione**

- [MDN — Intl](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl)`,
  },
  {
    id: "web-audio-tone-js",
    title: "Tone.js: transport e scheduling musicale",
    date: "2026-06-25",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎵",
    excerpt: "Synth, sequencer e trasporto pronti all'uso. Tone.js ti fa comporre invece di gestire i nodi a mano.",
    tags: ["Web Audio", "Tone.js", "Musica"],
    content: `
La Web Audio API è potente ma verbosa. **Tone.js** ci costruisce sopra un livello musicale: sintetizzatori, effetti e un "trasporto" con un tempo, pronti all'uso.

Tone.js astrae parte dello scheduling; per capirne il valore confronta uno [step sequencer scritto con Web Audio](/blog/web-audio-sequencer-step) e una [sintesi generativa nel browser](/blog/web-audio-generative-browser).

\`\`\`javascript
import * as Tone from "tone";

const synth = new Tone.PolySynth().toDestination();

// una sequenza sincronizzata al tempo globale
const seq = new Tone.Sequence((time, note) => {
  synth.triggerAttackRelease(note, "8n", time);
}, ["C4", "E4", "G4", "B4"], "4n");

Tone.Transport.bpm.value = 120;
Tone.Transport.start();
seq.start(0);
\`\`\`

\`Tone.Transport\` è un orologio musicale globale al quale agganci tutto; le durate le scrivi in notazione musicale (\`"8n"\` = un ottavo). Il timing preciso al campione, che con la Web Audio nuda dovresti gestire a mano, qui è automatico.

Se la Web Audio API è l'assembly del suono nel browser, Tone.js è il linguaggio ad alto livello. Perfetto quando vuoi comporre, non reimplementare uno scheduler.


## Cosa verificare

Tone.js fornisce strumenti musicali ad alto livello sopra Web Audio, come sintetizzatori, sequencer e transport. Il transport mantiene un tempo musicale condiviso, ma la riproduzione dipende comunque dalle restrizioni del browser sull'avvio dell'audio. Gestisci smaltimento degli strumenti e arresto dei pattern quando il componente viene rimosso; evita istanze duplicate a ogni render.


## Il transport è condiviso, le risorse no

Tone.js fornisce una struttura musicale utile per sincronizzare pattern, synth e automazioni, ma non elimina le restrizioni del browser sull'avvio dell'audio. La prima interazione dell'utente deve gestire l'attivazione del contesto. Se un componente React crea uno strumento a ogni render senza liberare il precedente, possono accumularsi risorse e callback. Prepara un test che monti e smonti la sezione musicale più volte, verificando che gli strumenti vengano dismessi quando non servono. Mantieni il transport coordinato quando più componenti partecipano allo stesso brano: avviarne diversi senza una gerarchia chiara può generare ritmi fuori fase. Per una semplice riproduzione di un file, considera se l'API browser base sarebbe sufficiente.

## Usa il tempo della callback per l’attacco

Nel pattern, la callback può partire prima dell’istante previsto per la nota. Passa il parametro time alla chiamata che suona lo strumento. Se lasci che il sintetizzatore usi l’istante della callback, il tempo effettivo degli attacchi può seguire il lavoro del thread JavaScript. Per ascoltare l’effetto, prova la stessa figura con una nota breve e aggiungi una cassa sullo stesso battito. Le due sorgenti dovrebbero restare allineate.

Verifica anche il passaggio tra schermate. Avvia il pattern, lascia la pagina e torna due volte. Se al terzo avvio senti note sovrapposte, controlla quali oggetti della sequenza sono stati rimossi. Lo stop della timeline, la cancellazione delle callback e il rilascio dello strumento sono operazioni con responsabilità distinte.

**Documentazione**

- [Documentazione tecnica — Guide](https://tonejs.github.io/)`,
  },
  {
    id: "sonic-pi-use-bpm-tempo",
    title: "Sonic Pi use_bpm: battute e suddivisioni",
    date: "2026-06-26",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🕰️",
    excerpt: "Di default in Sonic Pi sleep 1 dura un secondo. Ma con usebpm cambi l'unità di misura: sleep 1 diventa \"un beat\", e la velocità del brano la decidi in battiti al minuto.",
    tags: ["Sonic Pi", "Timing"],
    content: `
Di default in Sonic Pi \`sleep 1\` dura un secondo. Ma con \`use_bpm\` cambi l'unità di misura: \`sleep 1\` diventa "un beat", e la velocità del brano la decidi in battiti al minuto.

Cambiare BPM modifica la durata dei beat ma non trasforma automaticamente i sample: le [tecniche di registrazione](/blog/sonic-pi-registrare-esportare) permettono di verificare il risultato, mentre i [cue](/blog/sonic-pi-sync-cue) mantengono in fase i loop.

\`\`\`ruby
use_bpm 128   # da qui, sleep conta in beat, non in secondi

live_loop :beat do
  sample :bd_haus
  sleep 1       # un movimento
end

live_loop :hats do
  sample :drum_cymbal_closed
  sleep 0.25    # un sedicesimo
end
\`\`\`

A 128 BPM, \`sleep 1\` dura circa 0,47 secondi. Il vantaggio è enorme: ragioni in **termini musicali** (movimenti, sedicesimi) invece che in secondi. Cambia il \`use_bpm\` e tutto il brano accelera o rallenta restando in sync.

Puoi anche usare \`use_bpm_mul 2\` per raddoppiare localmente il tempo di un loop. Pensare in beat invece che in secondi è il passaggio mentale che ti fa smettere di calcolare e iniziare a comporre.


## Da provare e verificare

use_bpm modifica la relazione tra beat e tempo reale. sleep 1 rappresenta normalmente un beat nel contesto attivo; valori frazionari permettono suddivisioni come ottavi e sedicesimi. Cambiare BPM senza rivedere le durate dei sample può produrre disallineamenti, soprattutto con loop preregistrati. Per pattern complessi documenta la lunghezza in battute, non soltanto in secondi.


## Lo stesso pattern a velocità diverse

Un valore sleep espresso in beat cambia durata reale quando modifichi BPM. Per esempio, un quarto di beat occupa meno millisecondi a 160 BPM che a 120 BPM, pur mantenendo la stessa posizione relativa nella battuta. Costruisci una sequenza di quattro beat e registrala prima a un tempo moderato e poi a uno più alto, senza modificare le attese. Se inserisci campioni preregistrati, considera che la loro durata originale non segue automaticamente il metronomo: potrebbe servirti una trasformazione o un punto di trigger differente. Verifica la ripartenza del loop dopo un cambio tempo e assicurati che tutte le sezioni seguano lo stesso riferimento temporale.


**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-ampersand-symbol-shorthand",
    title: "Ruby &:method: sintassi e limiti",
    date: "2026-06-27",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "Prima o poi in Ruby incontri map(&:upcase) e ti chiedi cosa diavolo sia quel &:. È una delle sintassi più eleganti del linguaggio.",
    tags: ["Ruby", "Fondamentali"],
    content: `
Prima o poi in Ruby incontri \`map(&:upcase)\` e ti chiedi cosa diavolo sia quel \`&:\`. È una delle sintassi più eleganti del linguaggio.

La scorciatoia &:method è leggibile quando la callback invoca un solo metodo: [map e select](/blog/ruby-enumerable-map-select-reduce) mostrano quando usarla. I [Symbol in Ruby](/blog/ruby-symbol-vs-string) servono però anche come chiavi, con una semantica diversa.

\`\`\`ruby
%w[ciao mondo].map(&:upcase)   # => ["CIAO", "MONDO"]

# è esattamente equivalente a:
%w[ciao mondo].map { |s| s.upcase }
\`\`\`

Il meccanismo: \`&\` converte l'oggetto che segue in un blocco. Quando lo applichi a un simbolo, Ruby chiama \`Symbol#to_proc\`, che genera un blocco del tipo \`{ |x| x.upcase }\`. In pratica, "chiama questo metodo su ogni elemento".

Funziona con qualsiasi metodo senza argomenti: \`.map(&:to_i)\`, \`.select(&:even?)\`, \`.reject(&:nil?)\`, \`.each(&:save)\`.

Puoi usare \`&\` anche per passare un blocco già pronto: \`def stampa(&blocco); blocco.call; end\`. Ma il caso d'uso quotidiano è quello: trasformare "chiama questo metodo su tutti" in tre caratteri. Idiomatico, conciso, ovunque nel codice Ruby.


## Da tenere a mente

La forma &:method converte un simbolo in un blocco che invoca il metodo indicato su ciascun elemento. È una scorciatoia leggibile per trasformazioni semplici, non una sostituzione universale dei blocchi: quando occorrono argomenti o logica condizionale un blocco esplicito è spesso più chiaro. Valuta la leggibilità prima di ogni micro-ottimizzazione.


## Leggibilità di una pipeline Enumerable

Nella trasformazione users.map(&:name), la scorciatoia evita di scrivere un blocco che invoca soltanto name. Se però la logica richiede di gestire elementi nil, formattare una stringa o passare parametri, una lambda esplicita può essere più chiara. Una pipeline con molte abbreviazioni non diventa migliore soltanto perché è più corta. Verifica il comportamento quando gli elementi non implementano il metodo richiesto: la conversione da Symbol non fornisce un fallback automatico. Durante una code review privilegia una forma immediatamente comprensibile, soprattutto quando il codice verrà modificato da persone che non conoscono ancora tutte le scorciatoie del linguaggio.

**Documentazione**

- [Ruby Core — Symbol](https://docs.ruby-lang.org/en/master/Symbol.html)`,
  },
  {
    id: "rails-strong-parameters",
    title: "Rails Strong Parameters: input e mass assignment",
    date: "2026-06-28",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Quando salvi i dati di un form, non ti puoi fidare di ciò che arriva. Gli strong parameters impongono una whitelist: solo i campi che permetti esplicitamente passano.",
    tags: ["Ruby on Rails", "Sicurezza"],
    content: `
Quando salvi i dati di un form, non ti puoi fidare di ciò che arriva. Gli **strong parameters** impongono una whitelist: solo i campi che permetti esplicitamente passano.

Strong Parameters limita gli attributi assegnabili, non decide chi possa modificare una risorsa: il [routing RESTful](/blog/rails-routing-restful) riguarda ancora un altro livello. Le [validazioni e i vincoli database](/blog/rails-validazioni-dati-puliti) proteggono infine la consistenza dei valori.

\`\`\`ruby
class LaunchesController < ApplicationController
  def create
    @launch = Launch.create!(launch_params)
    redirect_to @launch
  end

  private

  def launch_params
    params.require(:launch).permit(:name, :provider, :net)
  end
end
\`\`\`

\`require(:launch)\` pretende che ci sia la chiave giusta; \`permit(...)\` lascia passare solo i campi elencati. Tutto il resto viene scartato silenziosamente.

Perché è vitale: senza questa barriera, un utente malintenzionato potrebbe inviare nel form un campo non previsto, per esempio \`admin: true\` o \`role: "superadmin"\`, e ritrovarsi privilegi che non doveva avere. È il famoso "mass assignment", una vulnerabilità classica.

La regola: permetti solo ciò che l'utente deve davvero poter impostare. Il buttafuori all'ingresso decide chi entra, non chi bussa.


## Da verificare nella pratica

Strong Parameters controlla quali attributi del payload possono essere assegnati in massa a un model. Non equivale ad autorizzare un utente a modificare la risorsa: i permessi vanno verificati separatamente. Evita di permettere campi sensibili come ruoli amministrativi soltanto perché presenti nel form. Testa payload con chiavi inattese e strutture annidate per identificare differenze tra il contratto previsto e quello accettato.


## Mass assignment e permessi sono problemi diversi

Supponi che un form permetta di cambiare indirizzo e telefono di un utente. Strong Parameters limita i campi accettati dal controller, ma non dimostra che la persona autenticata sia autorizzata a modificare quel particolare record. Le due verifiche devono essere separate: prima individua la risorsa accessibile, poi filtra i campi scrivibili per l'operazione. Non permettere parametri come role, admin o owner_id solo perché presenti nel payload. Un test deve provare anche a cambiare l'identificativo della risorsa e a inviare campi non previsti. La sicurezza dipende dal contratto dell'endpoint completo, non da un singolo metodo params.permit.

**Documentazione**

- [Rails Guides — Action Controller Overview](https://guides.rubyonrails.org/action_controller_overview.html)`,
  },
  {
    id: "javascript-web-workers",
    title: "Web Workers: lavoro in background e limiti",
    date: "2026-06-29",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Un thread separato per il lavoro pesante. La pagina resta fluida mentre il worker macina i numeri.",
    tags: ["JavaScript", "Performance"],
    content: `
JavaScript ha un solo thread, quindi un calcolo pesante congela l'interfaccia. I **Web Worker** eseguono codice in un thread separato: la UI resta fluida.

Un worker sposta il calcolo, ma il trasferimento dei dati può essere costoso: [structuredClone e le copie profonde](/blog/javascript-immutabilita-structuredclone) spiegano parte del problema. [Debounce e throttle](/blog/javascript-debounce-throttle) risolvono invece la frequenza degli eventi, non la CPU consumata.

\`\`\`javascript
// main.js
const worker = new Worker("worker.js");
worker.postMessage({ numeri: grandeArray });
worker.onmessage = (e) => console.log("Risultato:", e.data);

// worker.js
onmessage = (e) => {
  const somma = e.data.numeri.reduce((a, b) => a + b, 0);
  postMessage(somma); // rimanda il risultato al thread principale
};
\`\`\`

I due mondi non condividono memoria: comunicano solo con messaggi (\`postMessage\`) e li ricevono con \`onmessage\`. Il worker non può toccare il DOM, ma può fare qualsiasi calcolo, chiamare \`fetch\`, elaborare dati.

Quando usarli: parsing di file enormi, elaborazione di immagini, crittografia, qualsiasi cosa impieghi più di qualche decina di millisecondi. Sposti il carico fuori dal thread principale e l'utente continua a scrollare e cliccare senza scatti. La reattività ringrazia.


## Limiti e applicazione pratica

I Web Worker eseguono JavaScript su un thread separato dal main thread, ma non hanno accesso diretto al DOM. La comunicazione avviene tramite messaggi e dati clonabili o trasferibili. Creare troppi worker o spostare oggetti grandi può costare più del calcolo stesso. Misura prima l'effetto sul tempo di risposta dell'interfaccia e gestisci la terminazione dei worker non più necessari.


## Trasferire dati costa

Spostare un calcolo in un worker libera il main thread dall'elaborazione pesante, ma i dati devono attraversare il confine fra thread. Un oggetto complesso può essere clonato, mentre alcuni buffer possono essere trasferiti per evitare copie costose. Se il problema è piccolo e l'avvio del worker richiede più tempo del calcolo, l'ottimizzazione può peggiorare le prestazioni. Misura l'esperienza durante una digitazione o animazione mentre il task è in corso. Un worker non manipola direttamente il DOM, quindi il risultato deve essere comunicato al thread principale e applicato lì. Gestisci anche l'uscita anticipata dalla pagina per non lasciare processi inutili.

**Documentazione**

- [MDN — Using Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers)`,
  },
  {
    id: "web-audio-audiobuffersource-campioni",
    title: "AudioBufferSourceNode: riprodurre campioni",
    date: "2026-06-30",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎙️",
    excerpt: "Carica un file, decodificalo e suonalo con AudioBufferSourceNode: velocità e loop inclusi.",
    tags: ["Web Audio", "Campioni"],
    content: `
Per suonare un file audio nel browser lo carichi, lo decodifichi in un buffer e lo riproduci con un **AudioBufferSourceNode**.

Una sorgente di campioni è il mattone di una [drum machine nel browser](/blog/web-audio-drum-machine-browser); lo [step sequencer](/blog/web-audio-sequencer-step) definisce quando istanziare i singoli trigger.

\`\`\`javascript
const res = await fetch("/samples/break.wav");
const buffer = await ctx.decodeAudioData(await res.arrayBuffer());

function suona(rate = 1) {
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.playbackRate.value = rate; // 2 = doppia velocità e ottava sopra
  src.loop = true;
  src.connect(ctx.destination);
  src.start();
  return src; // per fermarlo poi con src.stop()
}
\`\`\`

Nota una peculiarità: un \`AudioBufferSourceNode\` è **usa e getta**: dopo \`start()\` non si può riavviare, ne crei uno nuovo ogni volta. In cambio è leggerissimo.

\`playbackRate\` cambia velocità e intonazione insieme (come in Sonic Pi con \`rate\`), \`loop\` fa ripetere il campione, \`start(time)\` lo schedula preciso. Da qui costruisci sampler, loop station e drum machine basate su file veri.


## Cosa verificare

I file audio vengono scaricati e decodificati in AudioBuffer prima di poter essere usati efficacemente nel grafo. Una nuova riproduzione richiede una nuova istanza AudioBufferSourceNode, non un secondo start sullo stesso nodo. playbackRate e detune modificano l'altezza o velocità; il cambio può alterare la durata. Considera memoria, caching e fallback se un sample non è disponibile.


## Caricamento, decoding e memoria

Un AudioBuffer è un insieme di dati audio già decodificati, quindi occupa memoria anche se il file originale era compresso. Per molti campioni lunghi, caricare tutto in anticipo può diventare oneroso. Distingui asset critici per il primo suono da quelli necessari soltanto in una sezione secondaria. Una riproduzione richiede una nuova istanza AudioBufferSourceNode con il buffer già disponibile. Cambiare playbackRate modifica anche l'altezza delle note in modo diverso da un algoritmo dedicato di time stretching. Testa l'assenza del sample, il rifiuto del download e la navigazione via prima del completamento del decoding. Un fallback chiaro evita che l'interfaccia sembri guasta quando il problema è un asset.

**Documentazione**

- [MDN — AudioBufferSourceNode](https://developer.mozilla.org/en-US/docs/Web/API/AudioBufferSourceNode)`,
  },
  {
    id: "sonic-pi-registrare-esportare",
    title: "Sonic Pi recording: registrare e controllare il livello",
    date: "2026-07-01",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "💾",
    excerpt: "Improvvisare è bello, ma prima o poi vuoi salvare un brano. Sonic Pi ha un registratore integrato (il tasto Rec): premi Rec, fai partire i loop, premi di nuovo e ottieni un…",
    tags: ["Sonic Pi", "Produzione"],
    content: `
Improvvisare è bello, ma prima o poi vuoi **salvare** un brano. Sonic Pi ha un registratore integrato (il tasto Rec): premi Rec, fai partire i loop, premi di nuovo e ottieni un file WAV.

La registrazione fa emergere problemi di struttura che un loop breve può nascondere. Segui la [composizione di una traccia techno](/blog/sonic-pi-brano-techno-passo-passo) e confronta versioni con [BPM controllati](/blog/sonic-pi-use-bpm-tempo).

Il segreto è strutturare il codice perché parta pulito e cresca in modo controllato:

\`\`\`ruby
use_bpm 124

live_loop :drums do
  sample :bd_haus if (tick % 4) == 0
  sample :drum_cymbal_closed, amp: 0.4
  sleep 0.25
end

live_loop :bass, sync: :drums do
  use_synth :tb303
  play (ring :e1, :e2, :g1).look, release: 0.2, cutoff: rrand(70, 110)
  sleep 0.5
end
\`\`\`

Per un take ordinato: avvia con pochi elementi, poi introduci i layer uno alla volta (commenta e scommenta i loop mentre registri). Usa \`sync\` per tenere tutto agganciato, così il file esportato non ha loop che scivolano.

Il WAV che ottieni lo porti in qualsiasi editor per il mastering. Il codice diventa lo spartito, la registrazione il disco.


## Da provare e verificare

La registrazione del set permette di riascoltare transizioni, livelli e durata effettiva delle sequenze. Prima della cattura definitiva prepara un breve test e controlla che il segnale non saturi. Registra una versione riproducibile dello script e annota BPM e parametri critici. L'editing e il mastering richiedono strumenti separati quando vuoi distribuire un brano rifinito.


## Registrare una prova prima del set completo

Prima di registrare un brano lungo, cattura trenta secondi e riascoltali su cuffie e diffusori diversi a volume moderato. Controlla che nessuna parte saturi, che gli effetti non coprano il kick e che il silenzio iniziale non sia eccessivo. Se modifichi live_loop durante il set, salva una versione dello script che descriva il punto di partenza e annota le variazioni principali: la registrazione audio da sola non rende riproducibile la performance. Per un'uscita destinata alla distribuzione, una DAW può essere utile per editing e mastering, ma la qualità della sorgente resta fondamentale. Mantieni copie dei file registrati e assegna nomi che permettano di identificare versione, BPM e data.

## Ascolta i confini del file esportato

Per una traccia con riverbero, indica nello script il punto in cui cessano i nuovi eventi e lascia correre la registrazione finché la coda si è abbassata. Importa il file in un editor e ascolta gli ultimi due secondi. Se il volume si interrompe bruscamente, ripeti la take con più spazio in chiusura o prepara una dissolvenza nel montaggio. Per un loop da ripetere, verifica invece il punto di giunzione fra fine e inizio in una riproduzione ciclica.

Controlla anche l’inizio a volume moderato. Se hai premuto Record dopo l’attacco della cassa, il transiente mancante può essere poco evidente durante il set e diventare evidente nel file. Fai partire la registrazione prima della prima battuta e rimuovi in seguito soltanto il silenzio iniziale di cui puoi fare a meno.

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-comparable-enumerable-custom",
    title: "Ruby Comparable: implementare <=>",
    date: "2026-07-02",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "Definisci l'operatore <=> e includi Comparable: i tuoi oggetti sanno ordinarsi, confrontarsi e trovare il massimo.",
    tags: ["Ruby", "Design"],
    content: `
Vuoi che i tuoi oggetti si ordinino e si confrontino come i numeri? Basta definire l'operatore "astronave" \`<=>\` e includere il modulo **Comparable**.

Un ordinamento affidabile richiede confronti coerenti: prima di aggiungere Comparable a una classe, verifica il suo [contratto di duck typing](/blog/ruby-duck-typing). Le [trasformazioni Enumerable](/blog/ruby-enumerable-map-select-reduce) possono usare quell'ordinamento senza conoscere la rappresentazione interna.

\`\`\`ruby
class Launch
  include Comparable
  attr_reader :net

  def initialize(net) = @net = net

  # <=> restituisce -1, 0 o 1
  def <=>(other)
    net <=> other.net
  end
end

lanci = [Launch.new(3), Launch.new(1), Launch.new(2)]
lanci.sort          # ordinati per data!
lanci.min           # il piu' imminente
lanci.max
Launch.new(1) < Launch.new(2)  # true
\`\`\`

Definendo un solo metodo (\`<=>\`), \`Comparable\` te ne regala una decina: \`<\`, \`>\`, \`==\`, \`between?\`, \`clamp\`. Allo stesso modo, includere \`Enumerable\` e definire \`each\` ti dà gratis \`map\`, \`select\`, \`sort\`, \`min\`, \`max\` su una tua classe collezione.

È il potere dei mixin: implementi il metodo minimo (\`<=>\` o \`each\`) e Ruby costruisce tutto il resto. I tuoi oggetti si comportano come quelli nativi.


## Da tenere a mente

Comparable usa il risultato dell'operatore <=> per offrire confronti come < e >=. La funzione deve rispettare un ordinamento coerente; se due oggetti non sono confrontabili può restituire nil. Testa transitività, uguaglianza e valori limite. Un confronto incoerente può rendere ordinamenti e ricerche difficili da prevedere.


## Ordinamenti coerenti in presenza di valori mancanti

Se confronti prodotti per prezzo, devi decidere cosa accade quando uno dei due prezzi non è disponibile. Un operatore <=> che restituisce risultati incompatibili tra confronti diversi rende l'ordinamento imprevedibile. Non sostituire i valori mancanti con zero senza un requisito: potrebbe cambiare il significato del confronto. Scrivi test con valori uguali, crescenti e nulli e verifica la transitività. Quando il dominio ammette solo ordinamenti parziali, può essere più sicuro usare una funzione di ordinamento esplicita per la singola vista, anziché dichiarare che tutti gli oggetti sono universalmente comparabili.

## Verifica che due record distinti possano risultare uguali

Due lanci diversi possono avere la stessa ora. Nell’esempio, confrontare due istanze create con Launch.new(1) usando == restituisce true perché Comparable trova zero tramite <=>. Se usi una regola simile per modelli con un proprio identificatore, verifica che i chiamanti intendano davvero l’uguaglianza in quel senso. In una lista ordinata può essere sufficiente esplicitare una chiave di ordinamento, mantenendo la semantica di uguaglianza già prevista dal modello.

Prova a ordinare tre elementi con chiavi [ora, id], per esempio [3, 9], [1, 8] e [1, 2]. L’ordine atteso termina con l’id 9 e inizia con l’id 2. La seconda chiave interviene solo quando coincidono le ore. Per ottenere questo comportamento in una singola vista Ruby usa sort_by con un array di chiavi. Controlla separatamente i lanci senza orario, decidendo se escluderli o mostrarli in fondo.

**Documentazione**

- [Ruby Core — Comparable](https://docs.ruby-lang.org/en/master/Comparable.html)`,
  },
  {
    id: "rails-routing-restful",
    title: "Routing RESTful in Rails con resources",
    date: "2026-07-03",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Una riga, resources :launches, genera sette rotte convenzionali. Convenzione sopra configurazione al suo meglio.",
    tags: ["Ruby on Rails", "Routing", "REST"],
    content: `
Il routing di Rails abbraccia le convenzioni REST: una risorsa, sette azioni standard. E una riga le genera tutte.

La dichiarazione resources espone i percorsi, ma [Strong Parameters](/blog/rails-strong-parameters) definisce quali campi possono essere assegnati. Per provare permessi e codici HTTP servono [request spec Rails](/blog/rails-request-specs-testare-api).

\`\`\`ruby
# config/routes.rb
resources :launches
\`\`\`

Questo crea sette rotte con i verbi HTTP giusti:

\`\`\`text
GET    /launches          index    (lista)
GET    /launches/new      new      (form nuovo)
POST   /launches          create   (salva)
GET    /launches/:id      show     (dettaglio)
GET    /launches/:id/edit edit     (form modifica)
PATCH  /launches/:id      update   (aggiorna)
DELETE /launches/:id      destroy  (elimina)
\`\`\`

Verbo + URL mappano su un'azione del controller in modo prevedibile. Puoi limitare (\`only: [:index, :show]\`), annidare (\`resources :providers do resources :launches end\`) o aggiungere rotte custom con \`member\` e \`collection\`.

Il valore è la **prevedibilità**: chiunque conosca Rails sa già come sono fatte le tue rotte, senza leggere il file. Lanci \`rails routes\` e vedi la mappa completa. Convenzione sopra configurazione: meno decisioni, meno sorprese.


## Da verificare nella pratica

La dichiarazione resources genera una serie convenzionale di route per elenco, creazione, lettura, aggiornamento ed eliminazione. Non è sempre necessario esporle tutte: limita le azioni a quelle richieste. Controlla l'ordine delle route speciali, il matching dei parametri e le risposte per risorse mancanti. La chiarezza degli URL facilita documentazione e test, ma non sostituisce l'autorizzazione.


## Metodi HTTP e risorse, non solo URL

Una route per aggiornare una risorsa usa convenzioni diverse da quella destinata a leggerla. Prima di aggiungere una route custom, verifica se un'azione standard di resources descrive già il comportamento. Esporre create, update e destroy quando non servono aumenta la superficie da proteggere; usa only oppure except dove opportuno. Le nested routes possono chiarire la relazione fra risorse, ma livelli eccessivi rendono gli URL difficili da gestire. Prepara test che distinguano metodo HTTP errato, id assente e permessi insufficienti. Il file di routing definisce come raggiungere un controller; non è una policy di autorizzazione e non valida automaticamente l'input.

## Controlla una collisione con la rotta show

Una dichiarazione generica per mostrare un lancio accetta un segmento dinamico dopo /launches. Se aggiungi una rotta separata per /launches/upcoming in fondo al file, una richiesta GET può essere riconosciuta come show con id uguale a upcoming. Puoi osservare l’azione selezionata nel log Rails accanto alla richiesta.

~~~ruby
resources :launches, only: %i[index show] do
  get :upcoming, on: :collection
end
~~~

Verifica il risultato con bin/rails routes -g upcoming e usa il nome riportato da Rails per generare il percorso. Poi aggiungi due richieste al test: una per l’elenco dei prossimi lanci e una per un singolo lancio. Il primo caso deve raggiungere l’azione di collezione, il secondo deve ancora cercare l’id corretto. Se gli identificatori possono includere parole arbitrarie, riserva il segmento upcoming per evitare che diventi uno slug di un record.

**Documentazione**

- [Rails Guides — Routing](https://guides.rubyonrails.org/routing.html)`,
  },
  {
    id: "javascript-optional-chaining-nullish",
    title: "Optional chaining e nullish coalescing in JS",
    date: "2026-07-04",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "?. evita i crash su proprietà mancanti, ?? dà default solo su null e undefined. Due operatori, meno bug.",
    tags: ["JavaScript", "Sintassi"],
    content: `
Due operatori moderni eliminano intere righe di controlli difensivi.

L'operatore ?? preserva valori validi come zero e false, mentre un default nel [destructuring](/blog/javascript-destructuring) si applica con condizioni specifiche. Se la struttura arriva da un endpoint, la [Fetch API](/blog/javascript-fetch-api) non garantisce da sola la validità del JSON.

\`\`\`javascript
const user = { profilo: { social: null } };

// optional chaining: si ferma a undefined invece di crashare
user?.profilo?.social?.twitter;   // undefined (niente errore)

// nullish coalescing: default SOLO se null o undefined
const conteggio = user.visite ?? 0;   // 0 se null/undefined
const nome = user.nome ?? "Anonimo";
\`\`\`

\`?.\` (optional chaining) interrompe la catena appena trova \`null\`/\`undefined\`, restituendo \`undefined\` invece di lanciare "Cannot read properties of null". Perfetto per dati annidati e incerti (risposte di API, oggetti opzionali).

\`??\` (nullish coalescing) somiglia a \`||\`, ma con una differenza cruciale: \`||\` scatta anche su \`0\`, \`""\` e \`false\`, mentre \`??\` scatta **solo** su \`null\`/\`undefined\`. Quindi \`0 ?? 5\` è \`0\`, mentre \`0 || 5\` è \`5\`.

Insieme risolvono una montagna di \`if (x && x.y && x.y.z)\`. Codice più corto e, soprattutto, meno crash a runtime.


## Limiti e applicazione pratica

L'operatore ?. interrompe l'accesso quando il valore a sinistra è null o undefined. L'operatore ?? usa un fallback soltanto in questi due casi, a differenza di || che considera anche zero, stringa vuota e false. Non usare optional chaining per nascondere proprietà obbligatorie del contratto API: i dati mancanti possono meritare una validazione esplicita.


## Un fallback che non cancella dati validi

In un form, il valore 0 può essere una quantità valida e false può rappresentare una preferenza esplicita. Usare || per scegliere un default in questi casi rischia di sostituire informazioni corrette. L'operatore ?? applica il fallback soltanto a null e undefined. L'optional chaining evita errori quando un oggetto intermedio manca, ma può anche nascondere una risposta API che avrebbe dovuto essere obbligatoria. Prova i valori undefined, null, 0, false e stringa vuota per chiarire le differenze. Se il requisito richiede che una proprietà esista sempre, preferisci una validazione esplicita a una catena di accessi che restituisce silenziosamente undefined.

**Documentazione**

- [MDN — Nullish Coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)`,
  },
  {
    id: "web-audio-chrome-music-lab-lezioni",
    title: "Chrome Music Lab: idee per audio interattivo",
    date: "2026-07-05",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🌈",
    excerpt: "Esperimenti giocosi costruiti con Web Audio: la lezione è rendere visibile e tangibile ciò che è astratto.",
    tags: ["Web Audio", "Design", "Musica"],
    content: `
**Chrome Music Lab** è una raccolta di esperimenti musicali nel browser, pensati per la didattica. Sono tutti costruiti con la Web Audio API, e per chi programma audio sono una miniera di lezioni.

Gli esperimenti di Chrome Music Lab suggeriscono interfacce sonore accessibili: i [generatori musicali nel browser](/blog/web-audio-generative-browser) mostrano come introdurre regole, mentre le [forme d'onda](/blog/web-audio-oscillatore-forme-onda) spiegano la parte acustica.

La più importante: **rendere visibile l'invisibile**. In "Spectrogram" vedi le frequenze dipingersi, in "Oscillators" trascini il mouse e senti l'onda cambiare, in "Sound Waves" le particelle mostrano la pressione dell'aria. Concetti astratti (frequenza, armoniche, timbro) diventano tangibili.

La seconda: **feedback immediato**. Ogni interazione produce suono all'istante. Nessun pulsante "genera", nessuna attesa. È lo stesso principio del live coding in Sonic Pi: il ciclo tra azione e risultato deve essere cortissimo.

La terza: **poche regole, tanto spazio di gioco**. "Song Maker" è una griglia di caselle, eppure ci componi melodie vere.

La lezione per noi sviluppatori: quando costruisci uno strumento musicale sul web, non pensare all'API. Pensa a quanto è breve la distanza tra un gesto dell'utente e il suono. Lì sta la magia.


## Cosa verificare

Gli esperimenti di Chrome Music Lab mostrano relazioni tra ritmo, frequenza, intervalli e rappresentazioni visive del suono. Sono utili come riferimento didattico, non come API di programmazione. Se vuoi costruire strumenti equivalenti, separa il modello musicale dal rendering e usa Web Audio per la sintesi e lo scheduling. Verifica accessibilità e riduzione del movimento nelle interfacce interattive.


## Dall'esperimento a un'interfaccia propria

Un esperimento musicale visivo è utile quando collega un gesto a una conseguenza udibile in modo immediato. Se vuoi riprodurre questo approccio nel browser, separa le regole musicali dalla rappresentazione grafica: le note e le durate sono dati, mentre animazione e colore aiutano a comprenderli. Definisci un controllo di avvio e arresto accessibile anche da tastiera e comunica il risultato senza affidarti solo al colore. Un piccolo esempio può avere una griglia di quattro colpi e un cursore che evidenzia la posizione, ma la temporizzazione del suono deve restare indipendente dagli aggiornamenti del DOM. Verifica il comportamento su mobile, dove gesture e policy di autoplay differiscono spesso dall'ambiente desktop.

Dopo l’esercizio visuale, la guida alla [didattica musicale con Sonic Pi](/blog/sonic-pi-didattica-codice-e-musica) propone un passaggio a pattern scritti in codice.

**Documentazione**

- [Documentazione tecnica — Guide](https://musiclab.chromeexperiments.com/)`,
  },
  {
    id: "sonic-pi-ambient-pad-riverbero",
    title: "Sonic Pi ambient pad: inviluppo e spazio",
    date: "2026-07-06",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🌌",
    excerpt: "Non tutta la musica è ritmo. L'ambient vive di texture e spazio: note lunghe, attacchi morbidi, riverberi profondi. Sonic Pi lo fa benissimo.",
    tags: ["Sonic Pi", "Ambient"],
    content: `
Non tutta la musica è ritmo. L'ambient vive di **texture** e spazio: note lunghe, attacchi morbidi, riverberi profondi. Sonic Pi lo fa benissimo.

La coda di un pad deve lasciare spazio alla struttura: nella [composizione techno](/blog/sonic-pi-brano-techno-passo-passo) gli elementi possono entrare progressivamente, e la [registrazione del set](/blog/sonic-pi-registrare-esportare) aiuta a verificare densità e sovrapposizioni.

\`\`\`ruby
use_bpm 60

with_fx :reverb, room: 1, mix: 0.8 do
  live_loop :pad do
    use_synth :hollow
    notes = chord(:e3, :minor7)
    play notes.choose, attack: 4, release: 8, amp: 0.6
    sleep 4
  end

  live_loop :texture do
    sample :ambi_lunar_land, rate: 0.4, amp: 0.5
    sleep 8
  end
end
\`\`\`

Le chiavi dell'ambient: \`attack\` lungo (il suono entra piano, niente percussione), \`release\` lungo (le note si sovrappongono e sfumano), \`room: 1\` per un riverbero enorme, e campioni allungati con \`rate\` basso.

Niente \`sample :bd_haus\`, niente sedicesimi: qui il tempo si dilata. Aggiungi un secondo pad su un accordo diverso e ottieni armonie che si incrociano lentamente. La musica smette di scandire il tempo e inizia a creare uno spazio.


## Da provare e verificare

Un pad ambient nasce spesso da note lunghe con attacco graduale, filtri dolci e una coda di riverbero controllata. Se release supera il tempo tra note, più voci restano sovrapposte: può essere desiderato, ma aumenta densità e livello. Prova a ridurre il numero di note prima di alzare il riverbero. Gli spazi fra gli eventi sono parte della composizione.


## Lasciare spazio tra le voci

Un pad ambient usa spesso attacchi lenti, note sostenute e riverbero. Quando il release è lungo, più note rimangono attive contemporaneamente e aumentano la densità del mix: non sempre è desiderabile. Prova una progressione di tre note distanti e confronta un riverbero leggero con uno più ampio senza cambiare le note. Controlla che il basso non diventi confuso a causa delle code degli effetti. Se vuoi creare movimento, automatizza lentamente il cutoff o varia il registro, invece di aggiungere continuamente nuove voci. Un esercizio utile consiste nel registrare due minuti con gli stessi suoni e soltanto tre cambiamenti graduali: puoi valutare se ogni intervento è udibile e musicalmente giustificato.

## Prova una transizione che lascia decadere l’accordo

Suona quattro note di un accordo, una ogni quattro battiti come nell’esempio. Con attacco di quattro battiti e release di otto, una voce iniziata al dodicesimo battito può continuare fino al ventiquattresimo già prima della coda del riverbero. Se fai entrare il nuovo accordo al sedicesimo, le due armonie avranno diversi battiti in comune. Bastano anche due note distanti che restano in primo piano per rendere ambiguo il cambio.

Registra una seconda versione lasciando vuoto l’ultimo trigger dell’accordo. Mantieni l’ingresso del prossimo allo stesso punto e confronta quanto chiaramente si sente il cambio. La guida all’[ordine degli effetti Sonic Pi](/blog/sonic-pi-with-fx-effetti) approfondisce come separare la coda dagli altri processi della catena.

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-stringhe-gsub-regex",
    title: "Ruby String gsub e regex: casi limite",
    date: "2026-07-07",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "gsub, scan, match: Ruby tratta le espressioni regolari come cittadini di prima classe. Testo domato.",
    tags: ["Ruby", "Stringhe", "Regex"],
    content: `
Ruby ha un rapporto splendido con le stringhe e le espressioni regolari: sono integrate nel linguaggio, non una libreria a parte.

Una regex su input reale deve distinguere testo letterale e pattern: il [pattern matching Ruby](/blog/ruby-pattern-matching) affronta invece la struttura dei dati. Se confronti prestazioni delle sostituzioni, usa [Benchmark](/blog/ruby-benchmark-misurare) su casi rappresentativi.

\`\`\`ruby
testo = "Contattami: ale@mail.it oppure info@site.com"

# estrarre tutte le email
testo.scan(/[\\w.]+@[\\w.]+/)
# => ["ale@mail.it", "info@site.com"]

# sostituire con un blocco
"prezzo: 100 euro".gsub(/\\d+/) { |n| (n.to_i * 1.1).round.to_s }
# => "prezzo: 110 euro"

# slug da un titolo
"Il Mio Post!".downcase.gsub(/[^a-z0-9]+/, "-").chomp("-")
# => "il-mio-post"
\`\`\`

\`gsub\` sostituisce tutte le occorrenze e accetta un blocco per trasformazioni dinamiche; \`scan\` raccoglie tutti i match in un array; \`match\` e \`=~\` verificano la presenza di un pattern.

I gruppi di cattura tornano comodi: \`"2026-07-07".match(/(\\d+)-(\\d+)-(\\d+)/)\` ti dà anno, mese e giorno separati. Con una manciata di metodi domini qualsiasi elaborazione di testo: parsing, pulizia, validazione, generazione di slug.


## Da tenere a mente

gsub sostituisce tutte le occorrenze che corrispondono a una regex o stringa. Prima di usarlo su dati reali valuta Unicode, escaping e caratteri speciali. Una regex troppo permissiva può alterare testo non previsto; su input non attendibile considera anche il costo di pattern complessi. Scrivi test per stringhe vuote, sequenze ripetute e caratteri accentati.


## Espressioni regolari e input reale

Una sostituzione gsub può sembrare corretta su una stringa semplice e fallire con caratteri accentati, punteggiatura o testo multilinea. Se il pattern contiene contenuto proveniente dall'utente, verifica che venga trattato come testo quando questo è il requisito, evitando di interpretarlo involontariamente come sintassi regex. Gli esempi di test dovrebbero includere un testo senza corrispondenze, uno con più occorrenze e uno con caratteri non ASCII. Per elaborazioni ripetute su input molto lunghi misura il costo del pattern e valuta se una trasformazione più semplice potrebbe essere sufficiente.

## Distingui la sostituzione letterale dalle catture

Supponi di dover sostituire la sigla A+B in un’etichetta. La stringa passata direttamente a gsub cerca quei tre caratteri. In una regex, il più ha invece un significato proprio e può far corrispondere stringhe diverse. Prova con «A+B / AAB» e verifica che resti AAB dopo la sostituzione del primo termine.

~~~ruby
label = "A+B / AAB"
label.gsub("A+B") { "Promo" }                # "Promo / AAB"
label.gsub(/#{Regexp.escape("A+B")}/) { "Promo" }
~~~

Usa la seconda forma quando il testo letterale deve essere integrato in un’espressione più ampia. La forma a blocco torna utile anche quando il testo sostitutivo arriva da un file e contiene sequenze come barra inversa seguita da 1. Il blocco restituisce direttamente il nuovo testo. Se invece vuoi riutilizzare parti del match, conserva esplicitamente le catture e verifica che siano presenti nelle forme di input supportate.

**Documentazione**

- [Ruby Core — String](https://docs.ruby-lang.org/en/master/String.html)`,
  },
  {
    id: "rails-active-storage-allegati",
    title: "Active Storage: upload e sicurezza dei file",
    date: "2026-07-08",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "Un metodo, has_one_attached, e il tuo model gestisce upload, storage e varianti immagine. Cloud incluso.",
    tags: ["Ruby on Rails", "File"],
    content: `
Gestire upload di file (avatar, allegati, immagini) a mano è tedioso. **Active Storage** lo fa per te con una riga nel model.

Un upload non finisce con il salvataggio: può richiedere elaborazioni che conviene affidare a [Active Job](/blog/rails-background-job-active-job). Le [migrazioni Rails](/blog/rails-migrazioni-versionare-il-database) chiariscono come evolvere lo schema senza compromettere gli allegati già esistenti.

\`\`\`ruby
class Provider < ApplicationRecord
  has_one_attached :logo
end

# nel controller
provider.logo.attach(params[:logo])

# nella view
<%= image_tag provider.logo.variant(resize_to_limit: [200, 200]) %>
\`\`\`

\`has_one_attached\` (o \`has_many_attached\`) collega i file al model. Active Storage salva i metadati nel database e il file vero dove vuoi: disco in sviluppo, poi S3, Google Cloud o Azure in produzione, cambiando solo la configurazione.

La chicca sono le **varianti**: \`variant(resize_to_limit: [200, 200])\` genera al volo una versione ridimensionata dell'immagine (serve la libreria di image processing), e la memorizza per le volte successive.

Niente più codice di upload custom, niente gestione manuale dei percorsi. Ti concentri sul dominio, Active Storage si occupa dei bit. Dallo sviluppo locale al cloud, senza cambiare una riga del model.


## Da verificare nella pratica

Active Storage gestisce associazioni e archiviazione dei file, ma l'upload comporta rischi operativi. Limita dimensioni e formati quando necessario, verifica i permessi per visualizzare e rimuovere allegati e considera la scansione antivirus per file non attendibili. Non usare il nome originale del file come unico identificativo affidabile. Definisci retention e gestione dei file orfani.


## File caricati e confini di fiducia

Un file allegato può avere un'estensione plausibile e contenere dati diversi da quelli dichiarati. Prima di renderlo disponibile ad altre persone verifica vincoli sul tipo, dimensione e autorizzazioni, in base al contesto. Per documenti pubblici e privati le politiche di accesso potrebbero essere diverse. Se generi anteprime o varianti di immagini, considera i processi di elaborazione e i limiti di risorse per i file molto grandi. Un test dovrebbe tentare un upload valido, uno troppo grande e l'accesso all'allegato da un utente non autorizzato. Pianifica anche la cancellazione degli allegati abbandonati quando vengono rimossi i record applicativi.

**Documentazione**

- [Rails Guides — Active Storage Overview](https://guides.rubyonrails.org/active_storage_overview.html)`,
  },
  {
    id: "javascript-set-e-map",
    title: "JavaScript Set e Map: struttura e uguaglianza",
    date: "2026-07-09",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Set elimina i duplicati in una riga, Map è un dizionario con chiavi di qualsiasi tipo. Struttura giusta, codice pulito.",
    tags: ["JavaScript", "Strutture dati"],
    content: `
Oggetti e array coprono molto, ma **Set** e **Map** risolvono in modo pulito problemi ricorrenti.

Set deduplica primitive ma non oggetti distinti con lo stesso contenuto: [structuredClone](/blog/javascript-immutabilita-structuredclone) chiarisce la differenza fra riferimento e copia. I [metodi Array](/blog/javascript-metodi-array-essenziali) permettono di trasformare le raccolte in input per una Map.

\`\`\`javascript
// Set: valori unici
const tag = new Set(["react", "js", "react", "css"]);
tag.size;             // 3 (duplicati rimossi)
[...new Set([1, 1, 2, 3])]; // [1, 2, 3] -> dedupe in una riga

// Map: dizionario con chiavi di qualsiasi tipo
const cache = new Map();
cache.set("utente", { id: 1 });
cache.set(domElement, "dati"); // anche un oggetto come chiave!
cache.get("utente");
cache.has("utente");           // true
\`\`\`

Un **Set** contiene solo valori unici: perfetto per deduplicare o verificare l'appartenenza (\`.has()\` è più veloce di \`array.includes\` su grandi liste). Un **Map** è come un oggetto, ma con due vantaggi: le chiavi possono essere di **qualsiasi** tipo (non solo stringhe) e mantiene l'ordine di inserimento, oltre a offrire \`.size\` e l'iterabilità diretta.

Regola pratica: se ti serve un insieme di valori unici, \`Set\`; se ti serve una mappa chiave-valore con chiavi non-stringa o iterazione ordinata, \`Map\`. La struttura dati giusta rende il codice più chiaro e spesso più veloce.


## Limiti e applicazione pratica

Set mantiene valori unici secondo una semantica di confronto che non esegue una deep equality degli oggetti. Map permette chiavi di qualsiasi tipo, comprese referenze a oggetti. Scegli Set per membership e deduplicazione di valori adatti; per oggetti che rappresentano la stessa entità, può essere necessario deduplicare per ID invece che per riferimento. Map non sostituisce ogni oggetto JSON.


## Identità degli oggetti e deduplicazione

Due oggetti JavaScript distinti con lo stesso campo id non vengono trattati da Set come lo stesso valore: il confronto usa il riferimento dell'oggetto. Per deduplicare elementi provenienti da un'API puoi costruire una Map indicizzata per l'ID stabile, decidendo quale record conservare quando ci sono duplicati. Se invece la collezione contiene stringhe o numeri, Set può essere sufficiente. Un test utile confronta due riferimenti allo stesso oggetto e due oggetti separati ma uguali nel contenuto. Ricorda anche che Map consente chiavi che un semplice oggetto JSON non rappresenta nello stesso modo, come i riferimenti a oggetti.

**Documentazione**

- [MDN — Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)`,
  },
  {
    id: "web-audio-generative-browser",
    title: "Web Audio generativo: vincoli e casualità",
    date: "2026-07-10",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🌀",
    excerpt: "Poche regole e un pizzico di casualità: il browser compone all'infinito. Come in Sonic Pi, ma in JavaScript.",
    tags: ["Web Audio", "Generative", "Musica"],
    content: `
La stessa idea generativa di Sonic Pi vive anche nella Web Audio API: poche regole più casualità uguale musica infinita.

La casualità può controllare note, durate o timbri, ma la [forma d'onda scelta](/blog/web-audio-oscillatore-forme-onda) limita il materiale di partenza. Il confronto con [Tone.js](/blog/web-audio-tone-js) mostra quali strutture musicali una libreria può già gestire.

\`\`\`javascript
const scala = [220, 261.6, 293.7, 329.6, 392]; // La minore pentatonica

function nota(time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.value = scala[Math.floor(Math.random() * scala.length)];
  gain.gain.setValueAtTime(0.3, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 1.5);
  osc.connect(gain).connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 1.5);
}

let t = ctx.currentTime;
setInterval(() => {
  if (Math.random() > 0.3) nota(t); // a volte silenzio
  t += 0.5;
}, 400);
\`\`\`

L'ingrediente segreto è vincolare il caso: pescando solo da una **scala** pentatonica, ogni nota casuale suona comunque "giusta". Il silenzio occasionale (\`Math.random() > 0.3\`) dà respiro e rende il flusso meno meccanico.

Aggiungi un secondo strato più lento per i bassi, un riverbero, e hai un generatore ambient che non si ripete mai. Zero file, musica perpetua.


## Cosa verificare

Un sistema generativo produce variazioni secondo regole: scale, intervalli, probabilità, densità e ripetizioni. Senza limiti, la casualità può generare sovrapposizioni troppo forti o sequenze poco ascoltabili. Introduci un seed riproducibile quando vuoi confrontare versioni e definisci un limite di voci contemporanee. L'audio deve essere avviabile e arrestabile esplicitamente dall'utente.


## La casualità ha bisogno di limiti

Un generatore che sceglie note completamente a caso può produrre intervalli poco coerenti, troppi eventi simultanei e picchi di volume. Definisci una scala, una densità massima, un registro e una politica per la durata delle voci. Un seed riproducibile permette di confrontare modifiche all'algoritmo senza cambiare ogni volta il materiale musicale. Se il generatore può funzionare a lungo, inserisci un limite alle sorgenti attive e una procedura di stop. Per valutare il risultato registra alcune iterazioni e verifica se le variazioni rispettano il carattere desiderato. Un sistema generativo è utile quando crea differenze controllate, non quando nasconde la struttura dietro valori casuali non verificati.

## Salva le decisioni che producono la frase

Per ricreare otto battute, annota per ogni passo il numero di battuta, il MIDI note number, il livello e l’eventuale pausa. Riproduci quella lista attraverso lo stesso scheduler, con lo stesso synth. Se il ritmo cambia, puoi controllare gli istanti programmati senza dover attribuire la differenza al caso.

Per un confronto controllato, tieni fisse note e orari e rigenera solo gli accenti. Da una registrazione all’altra la frase deve mantenere la stessa posizione rispetto al metronomo. Se utilizzi un seed, conserva anche l’ordine con cui il generatore viene chiamato. Una nuova estrazione all’inizio della battuta può cambiare la sequenza di valori usati per tutte le battute successive.

**Documentazione**

- [MDN — Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)`,
  },
  {
    id: "sonic-pi-brano-techno-passo-passo",
    title: "Sonic Pi techno: struttura di un brano",
    date: "2026-07-11",
    updatedAt: "2026-11-26",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎚️",
    excerpt: "Cassa dritta, hi-hat, bassline e stab: assembliamo una traccia techno completa, un layer alla volta.",
    tags: ["Sonic Pi", "Techno", "Produzione"],
    content: `
Mettiamo insieme tutto in una traccia techno completa. Il segreto è stratificare: ogni \`live_loop\` è un elemento, e tutti restano agganciati con \`sync\`.

Una traccia ha bisogno di sezioni, non soltanto di un groove: usa la [registrazione](/blog/sonic-pi-registrare-esportare) per ascoltare le transizioni e valuta quando un [pad ambient](/blog/sonic-pi-ambient-pad-riverbero) aggiunge spazio senza coprire il ritmo.

\`\`\`ruby
use_bpm 130

live_loop :kick do
  sample :bd_tek, amp: 2.5
  sleep 1                     # cassa dritta, "four on the floor"
end

live_loop :hats, sync: :kick do
  sleep 0.5
  sample :drum_cymbal_closed, amp: 0.6
  sleep 0.5
end

live_loop :bass, sync: :kick do
  use_synth :tb303
  play (ring :e1, :e1, :g1, :e1).tick, release: 0.3, cutoff: rrand(70, 110)
  sleep 0.5
end

live_loop :stab, sync: :kick do
  use_synth :prophet
  play chord(:e3, :minor7), release: 0.2, amp: 0.5 if one_in(4)
  sleep 1
end
\`\`\`

La ricetta: la cassa detta il tempo, l'hi-hat riempie gli off-beat, il basso acido dà il movimento ipnotico, lo stab di accordo (solo \`one_in(4)\`) aggiunge tensione a sorpresa.

Registra partendo dalla sola cassa e aggiungi i loro uno a uno commentando/scommentando: è così che si costruisce un arrangiamento dal vivo.


## Da provare e verificare

Una traccia techno leggibile può essere costruita per livelli: kick, hi-hat, basso e variazioni. Parti da un groove stabile, introduce un elemento alla volta e mantieni allineate le sezioni con durate esplicite. Automazioni troppo rapide dei parametri possono rendere confuso il mix; usa cambiamenti progressivi e verifica le transizioni registrando il set. Un buon loop non basta: serve anche una struttura nel tempo.


## Dalla ripetizione alla struttura musicale

Un loop di quattro battute è un punto di partenza, non un brano finito. Scrivi una sezione iniziale con kick e pochi elementi, una seconda in cui entra il basso e una fase di sottrazione prima del ritorno del groove completo. La durata delle sezioni può essere espressa in battute, così il set resta coerente anche quando cambia BPM. Per una traccia veloce, evita che ogni elemento abbia sempre la stessa densità: alterna pause, transienti e automazioni brevi. Registra la progressione completa e riascolta senza guardare il codice. Se non percepisci differenze fra le sezioni, riduci il numero di suoni o cambia davvero un parametro strutturale invece di introdurre decorazioni continue.

## Scrivi un rientro che si senta anche a volume fisso

In una frase di otto battute lascia la cassa per le prime sette, poi togli quella dell’ultimo battito. Fai entrare il bass pattern sul primo battito della frase successiva. Registra le stesse battute due volte: nella seconda lascia la cassa sempre attiva. Mantieni costanti suoni e volumi. Se il rientro si distingue solo con il vuoto prima del cambio, la transizione sta funzionando grazie alla struttura ritmica.

Ripeti con una coda di delay sul fill e ascolta il primo colpo della frase nuova. Se la coda rende la ripartenza meno netta, programma l’ultimo trigger prima o riduci il decay dell’effetto. Controlla il punto esatto in cui il nuovo loop si aggancia al [cue della batteria](/blog/sonic-pi-sync-cue).

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-benchmark-misurare",
    title: "Ruby Benchmark con prove ripetibili",
    seoTitle: "Ruby Benchmark con prove ripetibili",
    seoDescription: "Confronta due implementazioni Ruby, ripeti le misure e separa warm-up, variabilità e costi della richiesta completa.",
    date: "2026-07-12",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "Confronta due implementazioni Ruby, ripeti le misure e separa warm-up, variabilità e costi della richiesta completa.",
    tags: ["Ruby", "Performance"],
    content: `
La regola d'oro dell'ottimizzazione: **misura, non indovinare**. Ruby ha il modulo \`Benchmark\` integrato per confrontare approcci diversi con dati reali.

Un micro-benchmark non dimostra da solo un miglioramento applicativo: confronta il costo di [Enumerable](/blog/ruby-enumerable-map-select-reduce) su input reali e la gestione dei thread in [Ractor](/blog/ruby-ractor-concorrenza) prima di interpretare le differenze.

\`\`\`ruby
require "benchmark"

array = (1..100_000).to_a

Benchmark.bm(10) do |x|
  x.report("each+push") do
    r = []
    array.each { |n| r << n * 2 }
  end
  x.report("map") do
    array.map { |n| n * 2 }
  end
end
\`\`\`

\`Benchmark.bm\` esegue ogni blocco e stampa il tempo impiegato, così vedi nero su bianco quale strada è più veloce. Per confronti più rigorosi (con riscaldamento e statistica) c'è la gem \`benchmark-ips\`, che misura le iterazioni al secondo.

Perché conta: le intuizioni sulle performance sbagliano di continuo. Quella che "sembra" più veloce spesso non lo è, e l'ottimizzazione prematura complica il codice senza guadagni. Prima misuri, poi ottimizzi solo ciò che i numeri indicano come lento davvero. Il resto lascialo leggibile.


## Da tenere a mente

Una misurazione va ripetuta su dati rappresentativi e in condizioni comparabili. Il primo avvio può includere costi di inizializzazione, cache e compilazione che alterano il confronto. Distingui tempo CPU, memoria e attesa I/O. Se il collo di bottiglia è nel database, ottimizzare una piccola funzione Ruby potrebbe non avere alcun effetto sull'esperienza dell'utente.


## Misure ripetibili e variabili esterne

Per confrontare due implementazioni devi usare lo stesso input e ridurre il rumore dovuto a inizializzazione, garbage collector e processi concorrenti. Una singola misura isolata non dimostra che una soluzione sia più veloce. Ripeti le prove, osserva distribuzione e differenze relative, poi verifica che l'ottimizzazione abbia effetto nel percorso reale dell'applicazione. Un metodo Ruby più rapido di qualche microsecondo non migliora una request dominata da una query lenta. Formula prima l'ipotesi e scegli una misura pertinente al requisito, come tempo totale o memoria allocata.

## Ripeti il confronto e alterna l’ordine

Prendi i due blocchi di esempio e trasformali in due callable che accettano lo stesso array. Verifica prima che producano lo stesso risultato per un array vuoto e uno rappresentativo. Poi esegui qualche chiamata fuori misura per rispondere alla domanda sulle prestazioni a regime. In una prova successiva misura separatamente la prima chiamata, se per il tuo caso è quella che interessa.

Esegui, per esempio, nove round con lo stesso numero di chiamate per blocco. Misura il tempo trascorso con Benchmark.realtime e alterna chi parte per primo. Salva la mediana e gli estremi per ciascun blocco. Se le mediane sono vicine e le misure si sovrappongono ampiamente, raccogli altri dati o considera il risultato inconcludente. Conserva anche la dimensione dell’input e la versione Ruby, così un collega può eseguire la stessa prova.

## Distingui preparazione e lavoro misurato

Se vuoi confrontare soltanto la trasformazione, prepara l’array prima di iniziare il cronometro. Se vuoi misurare il costo complessivo di una richiesta che costruisce sempre l’array, includi anche quella fase. Quando un’implementazione modifica l’input, ricrealo per entrambe le prove con una procedura coerente. In caso contrario, il secondo blocco potrebbe ricevere dati già trasformati e il confronto perderebbe significato.

**Documentazione**

- [Ruby Core — Benchmark](https://docs.ruby-lang.org/en/master/Benchmark.html)`,
  },
  {
    id: "rails-full-text-search-postgres",
    title: "PostgreSQL full-text search con Rails",
    date: "2026-07-13",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "PostgreSQL sa cercare nel testo con ranking e pesi. Rails lo espone senza servizi esterni come Elasticsearch.",
    tags: ["Ruby on Rails", "PostgreSQL", "Search"],
    content: `
Per una ricerca testuale seria non serve subito Elasticsearch: **PostgreSQL** ha il full-text search integrato, con ranking e gestione delle lingue. Rails lo espone con eleganza.

La ricerca full-text va valutata con query e dati realistici: gli [indici e le query di Active Record](/blog/rails-activerecord-le-basi) influenzano il costo, mentre [request spec Rails](/blog/rails-request-specs-testare-api) permettono di proteggere il contratto dell'endpoint di ricerca.

\`\`\`ruby
class Launch < ApplicationRecord
  # con la gem pg_search
  include PgSearch::Model
  pg_search_scope :search,
    against: { name: "A", description: "B" }, # pesi diversi
    using: { tsearch: { prefix: true } }
end

Launch.search("falcon")   # ordinati per rilevanza
\`\`\`

Sotto il cofano, Postgres trasforma il testo in \`tsvector\` (parole normalizzate) e la query in \`tsquery\`, poi le confronta. I **pesi** (\`name\` conta più di \`description\`) governano il ranking, e \`prefix: true\` fa trovare "fal" dentro "falcon".

Il vantaggio: nessun servizio esterno da mantenere, i dati restano nel tuo database, e per la maggior parte delle app la qualità è più che sufficiente. Aggiungi un indice GIN sulla colonna \`tsvector\` e resta veloce anche su tabelle grandi.

Elasticsearch è potente, ma spesso è un cannone per uccidere una mosca. Parti da Postgres: la ricerca del tuo Launch Tracker probabilmente non chiede di più.


## Da verificare nella pratica

La ricerca full-text di PostgreSQL permette tokenizzazione, ranking e indici dedicati, ma la qualità dei risultati dipende dalla lingua e dalla configurazione. Una ricerca che funziona su poche righe può diventare lenta senza un indice coerente. Confronta tsquery, normalizzazione dei termini e risultati attesi prima di aggiungere fuzzy matching. Se i dati contengono lingue diverse, verifica le strategie di stemming.


## Ranking e lingua nella ricerca

Una ricerca full-text non confronta soltanto le stringhe carattere per carattere: tokenizzazione e dizionari possono cambiare la corrispondenza dei termini. Se i documenti sono in italiano, una configurazione di lingua non appropriata può alterare stemming e risultati. Prepara un piccolo insieme di articoli con titoli simili ma contenuti diversi e confronta le query di test più frequenti. Valuta la presenza di un indice GIN se il volume lo giustifica, ma verifica anche il piano di esecuzione. La qualità della ricerca dipende da ranking, filtri e gestione delle parole non riconosciute: ottimizzare soltanto l'indice non garantisce risultati migliori.

**Documentazione**

- [PostgreSQL — Textsearch Intro](https://www.postgresql.org/docs/current/textsearch-intro.html)`,
  },
  {
    id: "javascript-immutabilita-structuredclone",
    title: "structuredClone JavaScript: copie profonde e limiti",
    date: "2026-07-14",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "Lo spread copia in superficie, structuredClone copia in profondità. Sapere la differenza evita bug subdoli.",
    tags: ["JavaScript", "Fondamentali"],
    content: `
In JavaScript gli oggetti si passano per riferimento: assegnarli non li copia. Modificarne uno "condiviso" causa bug subdoli, specie in React dove lo stato va trattato come immutabile.

Un clone profondo crea copie ma non rende i dati immutabili. Confrontalo con [Set e Map](/blog/javascript-set-e-map), che conservano chiavi e valori con regole proprie; nei [Web Worker](/blog/javascript-web-workers) il trasferimento dei dati introduce altri costi.

\`\`\`javascript
const stato = { user: { nome: "Ale" }, tag: ["a", "b"] };

// copia SUPERFICIALE: il primo livello è nuovo, l'interno è condiviso
const copia = { ...stato };
copia.user.nome = "Bob";
stato.user.nome; // "Bob" <- ops, mutato anche l'originale!

// copia PROFONDA: tutto duplicato davvero
const clone = structuredClone(stato);
clone.user.nome = "Bob";
stato.user.nome; // "Ale" <- l'originale è salvo
\`\`\`

Lo **spread** (\`{ ...obj }\`) e \`Object.assign\` copiano solo il primo livello: gli oggetti annidati restano condivisi. Per una copia profonda affidabile c'è \`structuredClone\`, ora nativo, che duplica anche strutture annidate, array, Map e Set.

La regola: se aggiorni uno stato annidato in modo immutabile, ricorda che lo spread è superficiale. Per casi semplici copi livello per livello (\`{ ...stato, user: { ...stato.user, nome } }\`); per casi profondi, \`structuredClone\`. Conoscere la differenza ti risparmia ore di caccia al bug.


## Limiti e applicazione pratica

structuredClone copia molte strutture complesse, ma non ogni valore JavaScript può essere clonato: funzioni, alcuni oggetti speciali e risorse non serializzabili generano errori. Non preserva necessariamente comportamenti personalizzati o metodi prototipali. Nei componenti React valuta aggiornamenti immutabili mirati prima di clonare interi alberi di dati, che può essere costoso.


## Quando una copia profonda non basta

Una copia profonda può proteggere una struttura da mutazioni accidentali, ma non trasforma automaticamente ogni oggetto in un valore immutabile. Se dopo structuredClone modifichi il clone, il clone resta mutabile. In React, clonare uno stato molto grande a ogni input può introdurre lavoro evitabile: spesso basta ricostruire i rami modificati mantenendo invariati i riferimenti delle parti non toccate. Verifica anche quali tipi possono essere clonati e cosa accade con funzioni o riferimenti speciali. Un test confronta shallow copy e clone profondo su un array di oggetti annidati, modificando una proprietà interna e osservando quali strutture condividono ancora dati.

**Documentazione**

- [MDN — StructuredClone](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)`,
  },
  {
    id: "web-audio-synth-polifonico",
    title: "Sintetizzatore polifonico: gestione delle voci",
    date: "2026-07-15",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎹",
    excerpt: "Un synth monofonico suona una nota per volta. Per suonare accordi serve la polifonia: ogni nota è una \"voce\" indipendente, con il suo oscillatore e il suo inviluppo.",
    tags: ["Web Audio", "Sintesi"],
    content: `
Un synth monofonico suona una nota per volta. Per suonare **accordi** serve la polifonia: ogni nota è una "voce" indipendente, con il suo oscillatore e il suo inviluppo.

La gestione delle voci dipende dagli inviluppi: [GainNode e ADSR](/blog/web-audio-gainnode-volume-envelope) aiutano a liberare le note, mentre i [filtri Web Audio](/blog/web-audio-biquadfilter) ne modellano il timbro.

\`\`\`javascript
const voci = new Map();

function noteOn(midi) {
  const freq = 440 * Math.pow(2, (midi - 69) / 12); // MIDI -> Hz
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.02);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  voci.set(midi, { osc, gain }); // ricorda la voce per spegnerla
}

function noteOff(midi) {
  const v = voci.get(midi);
  if (!v) return;
  v.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.1);
  v.osc.stop(ctx.currentTime + 0.1);
  voci.delete(midi);
}
\`\`\`

Il cuore è la **gestione delle voci**: una \`Map\` che associa ogni nota premuta alla sua coppia oscillatore/gain, così a \`noteOff\` sai quale spegnere. La formula \`440 * 2^((midi-69)/12)\` converte il numero di nota MIDI in frequenza.

Collega tutto alla Web MIDI API e hai un synth polifonico suonabile con una tastiera vera. Da qui aggiungi filtri, detune, più oscillatori per voce: la strada verso un vero strumento software.


## Cosa verificare

Ogni nota può usare una o più sorgenti con il proprio inviluppo. Un sintetizzatore polifonico deve allocare e rilasciare le voci, evitare nodi lasciati attivi e decidere cosa succede quando si supera il limite di note simultanee. Una politica di voice stealing può interrompere la nota più vecchia o più debole. Verifica noteOn e noteOff ripetuti e l'uso del pedale sustain se previsto.


## Gestire la voce che non può più suonare

In un sintetizzatore polifonico ogni nota può avere la propria sorgente e il proprio inviluppo. Se l'utente tiene premuti molti tasti, raggiungerai un numero massimo di voci contemporanee. Decidi in anticipo come gestirlo: puoi interrompere la nota più vecchia, quella con il livello minore o rifiutare l'evento nuovo, ma la scelta ha conseguenze musicali. Associa ogni noteOn al suo noteOff e prevedi una protezione quando un dispositivo si disconnette senza inviare la fine della nota. Testa note ripetute, sustain e cambio rapido di preset. Controlla inoltre il guadagno complessivo: molte voci individualmente moderate possono produrre un mix eccessivo.

**Documentazione**

- [MDN — Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)`,
  },
  {
    id: "sonic-pi-didattica-codice-e-musica",
    title: "Imparare a programmare con Sonic Pi",
    date: "2026-07-16",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎓",
    excerpt: "Sonic Pi è nato all'Università di Cambridge come strumento didattico, e non è un caso: fa toccare concetti di programmazione in un modo che pochi ambienti eguagliano.",
    tags: ["Sonic Pi", "Didattica"],
    content: `
Sonic Pi è nato all'Università di Cambridge come strumento **didattico**, e non è un caso: fa toccare concetti di programmazione in un modo che pochi ambienti eguagliano.

Per spiegare i cicli in modo udibile, torna ai comandi [play e sleep](/blog/sonic-pi-primo-suono-play-sleep). Il [confronto tra Sonic Pi e Web Audio](/blog/sonic-pi-e-web-audio-stessa-idea) aiuta a distinguere uno strumento didattico da un'API del browser.

Il primo motivo è il **feedback immediato e musicale**. Un bug non è un messaggio d'errore astratto: è una nota stonata, un ritmo che zoppica. Sbagli un \`sleep\` e lo *senti*. Questo ciclo cortissimo tra codice e risultato è esattamente ciò che tiene motivati i principianti.

Il secondo: i concetti diventano **tangibili**. Un ciclo? Un ritmo che si ripete. Una variabile? Il tempo del brano. La casualità? Una melodia diversa a ogni giro. L'astratto diventa concreto perché produce qualcosa che vuoi ascoltare.

\`\`\`ruby
4.times do          # un ciclo che senti
  play :e4
  sleep 0.25
end
\`\`\`

Il terzo: il **basso costo dell'errore**. Non rompi niente, non c'è compilazione, premi Run e riprovi. Sperimentare è gratis, e sperimentare è il modo in cui si impara davvero.

La lezione va oltre la musica: qualsiasi strumento didattico dovrebbe puntare a un feedback rapido, concreto e a un basso costo dell'errore. Sonic Pi lo fa suonando.


## Da provare e verificare

Sonic Pi rende osservabili cicli, condizioni, variabili e temporizzazione attraverso il suono. L'immediatezza del feedback aiuta nell'apprendimento, ma non garantisce da sola la comprensione dei concetti: conviene chiedere di prevedere cosa accadrà prima di premere Run. Modifica una sola istruzione per volta e confronta risultato atteso e risultato ascoltato.


## Prevedere il risultato prima di ascoltarlo

Per imparare i cicli con Sonic Pi, prepara un pattern di quattro note e chiedi di descrivere quante volte verrà riprodotto prima di premere Run. Modifica poi un valore di sleep e verifica se il cambiamento riguarda numero di note o distanza temporale. Questo separa la sintassi dal comportamento osservabile. Le condizioni possono controllare l'inserimento di un colpo ogni quarto giro; le variabili possono conservare note o durate. Non è necessario partire da un brano complesso: esercizi piccoli rendono più semplice capire gli errori. Dopo ogni modifica annota previsione e risultato, così la pratica musicale diventa anche un metodo per verificare un'ipotesi di programmazione.

Per un primo esercizio in cui gli studenti possano osservare il suono nel browser, prova [una lezione con Chrome Music Lab](/blog/web-audio-chrome-music-lab-lezioni).

**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  },
  {
    id: "ruby-programmazione-funzionale",
    title: "Ruby then, curry e composizione di funzioni",
    date: "2026-07-17",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "💎",
    excerpt: "then concatena trasformazioni, curry fissa gli argomenti a poco a poco. Ruby non è solo a oggetti.",
    tags: ["Ruby", "Funzionale"],
    content: `
Ruby è a oggetti fino al midollo, ma ha strumenti funzionali eleganti per comporre trasformazioni in modo leggibile.

La composizione di funzioni è utile quando rende chiaro il percorso dei dati. Gli [Enumerable di Ruby](/blog/ruby-enumerable-map-select-reduce) offrono trasformazioni dichiarative, mentre il [Benchmark](/blog/ruby-benchmark-misurare) aiuta a capire quando una lunga catena ha un costo significativo.

\`\`\`ruby
# then (o yield_self): incanala un valore in una pipeline
risultato = "  ale@Mail.IT "
  .then(&:strip)
  .then(&:downcase)
  .then { |s| s.split("@").first }
# => "ale"

# curry: fissa gli argomenti uno alla volta
somma = ->(a, b, c) { a + b + c }.curry
somma[1][2][3]        # => 6
aggiungi10 = somma[10]
aggiungi10[5][5]      # => 20
\`\`\`

\`then\` (alias \`yield_self\`) passa l'oggetto a un blocco e ne restituisce il risultato: incatena trasformazioni senza variabili intermedie, leggendosi come una pipeline. \`curry\` trasforma una funzione a più argomenti in una serie di funzioni a un argomento, così puoi "pre-caricare" alcuni valori e riusare il resto.

Non trasformano Ruby in Haskell, ma per pulire una stringa o costruire funzioni specializzate sono comodissimi. La programmazione funzionale non è un dogma: sono strumenti da tenere nella cassetta, da tirare fuori quando rendono il codice più chiaro.


## Da tenere a mente

then permette di concatenare trasformazioni leggibili e curry adatta funzioni con più argomenti in applicazioni parziali. Non sono automaticamente preferibili al codice imperativo: una catena troppo lunga nasconde stati intermedi ed errori. Preferisci funzioni con effetti collaterali espliciti e verifica che i nomi rendano comprensibile il flusso.


## Effetti collaterali e funzioni composte

Una catena con then è facile da seguire quando ogni passaggio restituisce un valore ben definito. Diventa più difficile da comprendere se alcune funzioni modificano oggetti esterni o sollevano eccezioni senza un contratto chiaro. Prima di comporre trasformazioni su dati API, decidi dove validare la struttura e dove gestire gli errori. Prova un input vuoto, un valore inatteso e un caso in cui una funzione intermedia fallisce. La composizione è utile quando rende esplicito il percorso dei dati; non è un obiettivo di stile da applicare a ogni metodo.

**Documentazione**

- [Ruby Core — Method](https://docs.ruby-lang.org/en/master/Method.html)`,
  },
  {
    id: "rails-request-specs-testare-api",
    seoTitle: "Rails request spec con RSpec per testare le API",
    seoDescription: "Esempi GET e POST con RSpec per verificare status HTTP, JSON, permessi e modifiche al database nei test di un’API Rails.",
    title: "Rails request specs: contratti HTTP e casi limite",
    date: "2026-07-18",
    updatedAt: "2026-11-11",
    category: "sviluppo-software",
    hub: "rails-backend",
    icon: "🛤️",
    excerpt: "I request spec colpiscono gli endpoint veri e controllano status e JSON. La rete di sicurezza di un backend.",
    tags: ["Ruby on Rails", "Testing", "API"],
    content: `
Per un backend API, i test più utili sono i **request spec**: fanno una vera richiesta HTTP a un endpoint e verificano la risposta, dallo status code al corpo JSON.

Un request spec protegge status, body ed effetti persistenti, ma richiede un contratto di endpoint ben definito come quello di una [API Rails](/blog/rails-api-only-mode). Le [chiamate a servizi esterni](/blog/rails-consumare-api-esterne) richiedono anche simulazioni di timeout e errori remoti.

\`\`\`ruby
RSpec.describe "Launches API", type: :request do
  describe "GET /launches" do
    before { create_list(:launch, 3) }

    it "restituisce 200 e la lista in JSON" do
      get "/launches"

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.size).to eq(3)
      expect(json.first).to include("name", "provider")
    end
  end

  describe "POST /launches" do
    it "rifiuta dati non validi con 422" do
      post "/launches", params: { launch: { name: "" } }
      expect(response).to have_http_status(:unprocessable_entity)
    end
  end
end
\`\`\`

Un request spec esercita l'intero stack (routing, controller, model, serializzazione) come farebbe un client reale. Verifichi lo status (\`:ok\`, \`:unprocessable_entity\`), la struttura del JSON e i casi d'errore.

Sono la rete di sicurezza ideale per un'API: se rompi un endpoint durante un refactor, il test te lo dice subito. Testi il **contratto** che offri al frontend, non i dettagli interni. E un contratto testato è un contratto di cui ti puoi fidare.


## Da verificare nella pratica

I request spec verificano il comportamento della richiesta attraverso il routing e il controller. Oltre al caso di successo, includi autenticazione, autorizzazione, input invalido e risorsa inesistente. Non controllare soltanto il codice HTTP: verifica la forma del JSON, le modifiche persistite e gli effetti collaterali. Stub delle API esterne possono rendere i test ripetibili, ma serve anche un controllo di integrazione del contratto.


## Verificare il contratto e gli effetti

Un endpoint POST può restituire 201 senza avere scritto correttamente tutti i dati necessari. Un buon request spec controlla sia risposta HTTP sia effetti persistenti e, quando richiesto, eventi generati. Per una risorsa con permessi, confronta richiesta autorizzata, anonima e autenticata ma non autorizzata. Quando invii un payload errato, verifica la struttura degli errori e l'assenza di effetti parziali. Evita che ogni test dipenda da un servizio esterno reale, ma non affidarti soltanto ai mock per la compatibilità con quell'API. Prepara una verifica separata dell'integrazione del contratto quando è una parte critica del sistema.

**Documentazione**

- [RSpec — Documentazione ufficiale](https://rspec.info/documentation/)`,
  },
  {
    id: "javascript-localstorage-persistenza",
    seoTitle: "localStorage in JavaScript per salvare dati nel browser",
    seoDescription: "Salva preferenze e bozze con localStorage, setItem e JSON. Gestisci valori mancanti o corrotti, limiti di spazio e dati sensibili.",
    title: "localStorage: persistenza e sicurezza nel browser",
    date: "2026-07-19",
    updatedAt: "2026-11-26",
    category: "sviluppo-software",
    hub: "react-frontend",
    icon: "🟨",
    excerpt: "localStorage salva dati nel browser che sopravvivono a refresh e riavvii, senza alcun backend. Perfetto per preferenze, temi, bozze, carrelli.",
    tags: ["JavaScript", "Browser"],
    content: `
\`localStorage\` salva dati nel browser che sopravvivono a refresh e riavvii, senza alcun backend. Perfetto per preferenze, temi, bozze, carrelli.

Prima di salvare stato nel browser verifica se deve davvero sopravvivere alla navigazione. La [struttura dei dati con Map e Set](/blog/javascript-set-e-map) non coincide automaticamente con JSON; [optional chaining e nullish coalescing](/blog/javascript-optional-chaining-nullish) aiutano a gestire proprietà facoltative dopo il parsing.

\`\`\`javascript
// salva (solo stringhe!)
localStorage.setItem("tema", "dark");
localStorage.setItem("utente", JSON.stringify({ id: 1, nome: "Ale" }));

// leggi
const tema = localStorage.getItem("tema") ?? "light";
const utente = JSON.parse(localStorage.getItem("utente") || "null");

localStorage.removeItem("tema");
\`\`\`

Due insidie da ricordare. Primo: memorizza **solo stringhe**, quindi per oggetti e array passi da \`JSON.stringify\` in scrittura e \`JSON.parse\` in lettura. Secondo: è **sincrono** e limitato (circa 5 MB), quindi non ci metti dati enormi.

E soprattutto: **niente segreti**. Token di sessione, password, dati sensibili non vanno in \`localStorage\`: è leggibile da qualsiasi script sulla pagina, e una vulnerabilità XSS li esporrebbe. Per quelli servono i cookie con flag \`HttpOnly\`.

Per il resto è oro: un tema che resta scelto, un form che non perde i dati al refresh, una preferenza ricordata. Piccola API, grande comodità.


## Limiti e applicazione pratica

localStorage conserva stringhe per origine e offre un'API sincrona. Non usarlo per segreti, credenziali o token sensibili: gli script eseguiti sulla pagina possono accedere ai dati. Gestisci assenza di spazio, modalità privata e formati non validi. Per dati strutturati più grandi e operazioni asincrone valuta IndexedDB; per uno stato temporaneo spesso basta la memoria dell'applicazione.


## Gestire versioni e dati corrotti

Un valore scritto in localStorage mesi prima può avere una struttura diversa da quella che l'applicazione si aspetta oggi. Non basta JSON.parse: devi validare il tipo e stabilire un comportamento di fallback quando il formato è obsoleto o malformato. Se una preferenza può essere ripristinata, potresti eliminarla e usare il default; se si tratta di dati importanti serve una strategia di migrazione più prudente. localStorage è sincrono e accessibile agli script della stessa origine, perciò non è adatto a credenziali segrete. Prova l'assenza della chiave, JSON invalido, un valore vecchio e un ambiente dove la scrittura fallisce per quota o restrizioni.

## Recupera una preferenza da un formato precedente

Immagina di aver salvato il tema come stringa semplice e di voler aggiungere altre preferenze. Prima di aggiornare tutti i dati, fai in modo che il lettore accetti sia il formato iniziale sia il nuovo oggetto. Una preferenza salvata da una versione precedente può ancora comparire aprendo il sito da una scheda rimasta inattiva per settimane.

~~~javascript
function loadTheme() {
  try {
    const raw = localStorage.getItem("site.preferences")
    if (raw === "dark" || raw === "light") return raw

    const saved = JSON.parse(raw ?? "null")
    return saved?.theme === "dark" ? "dark" : "light"
  } catch {
    return "light"
  }
}
~~~

Per provare i casi, usa la sezione Storage degli strumenti di sviluppo del tuo sito. Imposta la chiave prima a dark, poi a un oggetto JSON con theme uguale a dark, infine a un JSON incompleto. Dopo ogni modifica ricarica e controlla il tema applicato. Il terzo caso deve mostrare il valore predefinito. Mantieni la scrittura separata dalla lettura: la prima visita dopo un aggiornamento può verificare il nuovo formato senza sovrascrivere subito il valore precedente.

## Verifica cosa accade tra due schede

Apri due schede dello stesso sito e cambia il tema dalla prima. La modifica in memoria aggiorna subito la prima scheda. La seconda può reagire all’evento storage, se lo ascolta e se filtra la chiave giusta. Prova anche a rimuovere la chiave e a ricaricare. Se il sito usa React, l’esempio di [sincronizzazione tra due schede](/blog/react-localstorage-sincronizzare-schede) mostra come coordinare aggiornamenti locali e notifiche esterne.

**Documentazione**

- [MDN — LocalStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)`,
  },
  {
    id: "web-audio-delay-feedback",
    seoTitle: "Delay con feedback nella Web Audio API",
    seoDescription: "Crea un eco con DelayNode e GainNode. Regola tempo, feedback e mix dry/wet, verifica il livello in uscita e prova il cambio di preset.",
    title: "Web Audio delay e feedback: controllo della stabilità",
    date: "2026-07-20",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🔊",
    excerpt: "Un'eco nasce da un'idea semplice: ritardare il suono e rimandarne una parte all'ingresso. In Web Audio è un DelayNode con un anello di feedback.",
    tags: ["Web Audio", "Effetti"],
    content: `
Un'eco nasce da un'idea semplice: ritardare il suono e rimandarne una parte all'ingresso. In Web Audio è un **DelayNode** con un anello di **feedback**.

Un delay costruisce ripetizioni temporali, a differenza della risposta ambientale di un [riverbero a convoluzione](/blog/web-audio-convolver-riverbero). Nei [sistemi generativi](/blog/web-audio-generative-browser) il feedback va limitato per non sommare code in modo incontrollato.

\`\`\`javascript
const delay = ctx.createDelay();
delay.delayTime.value = 0.3;      // 300 ms di ritardo

const feedback = ctx.createGain();
feedback.gain.value = 0.4;        // quanto rimandare indietro

// l'anello: uscita del delay -> feedback -> di nuovo nel delay
source.connect(delay);
delay.connect(feedback);
feedback.connect(delay);          // <- il loop che crea gli echi
delay.connect(ctx.destination);
source.connect(ctx.destination);  // segnale diretto
\`\`\`

Il cuore è l'anello: l'uscita del delay torna al suo ingresso attraverso un gain. Ogni giro il suono si ripete più debole (perché il gain è < 1), creando echi che svaniscono.

Attenzione al valore del feedback: sotto 1 gli echi decadono, ma a **1 o più** l'anello si auto-alimenta all'infinito e il volume esplode. Tienilo tra 0.3 e 0.6 per un'eco musicale.

Cambia \`delayTime\` a ritmo di beat e l'eco diventa parte del groove: è l'effetto che dà spazio e movimento a un synth altrimenti secco.


## Cosa verificare

DelayNode ritarda il segnale; aggiungendo un collegamento di feedback puoi produrre echi successivi. Il gain del percorso di feedback deve restare sotto condizioni che evitino crescita incontrollata del livello: filtri, altri nodi e segnali influenzano il comportamento reale. Inserisci un controllo di volume a valle e verifica che il percorso wet non venga sommato involontariamente due volte.


## Echi e stabilità del circuito

Collegare l'uscita di un delay al suo ingresso tramite un gain produce ripetizioni successive. Se il livello di feedback è troppo alto, il segnale può persistere o crescere in modo indesiderato; filtri e altri effetti cambiano ulteriormente il comportamento. Per una prima prova imposta un valore prudente e verifica il livello dopo diversi secondi. Il controllo del tempo del delay va automatizzato con attenzione, perché cambiamenti improvvisi possono produrre variazioni di altezza o artefatti. Prevedi un percorso dry separato e un controllo sul bus finale per impedire saturazioni. Testa l'arresto del playback e il cambio preset: vecchie connessioni non devono rimanere attive all'insaputa dell'utente.

**Documentazione**

- [MDN — DelayNode](https://developer.mozilla.org/en-US/docs/Web/API/DelayNode)`,
  },
  {
    id: "sonic-pi-e-web-audio-stessa-idea",
    title: "Sonic Pi vs Web Audio: somiglianze e differenze",
    date: "2026-07-21",
    updatedAt: "2026-11-11",
    category: "musica-audio",
    hub: "scienza-passioni",
    icon: "🎧",
    excerpt: "Codice che diventa suono. Che sia Ruby in Sonic Pi o JavaScript nel browser, il pensiero è identico. E qui si chiude il cerchio.",
    tags: ["Sonic Pi", "Web Audio", "Musica"],
    content: `
Dopo tre mesi tra Sonic Pi, Ruby, Rails, JavaScript e Web Audio, chiudo il cerchio con l'idea che li lega tutti: **il codice può diventare suono**.

La prima differenza emerge già dal [primo suono scritto in Sonic Pi](/blog/sonic-pi-primo-suono-play-sleep) rispetto alla [creazione di un AudioContext](/blog/web-audio-primo-oscillatore-audiocontext): il concetto musicale è simile, ma l'ambiente di esecuzione cambia.

Sonic Pi lo fa in Ruby, con \`play\`, \`sample\`, \`live_loop\`. La Web Audio API lo fa in JavaScript, con oscillatori, gain e grafi di nodi. Linguaggi e ambienti diversi, ma lo stesso pensiero: descrivi la musica come istruzioni, e la macchina la esegue.

\`\`\`ruby
# Sonic Pi (Ruby)
use_synth :saw
play :e3, cutoff: 90, release: 0.3
\`\`\`

\`\`\`javascript
// Web Audio (JavaScript) - la stessa nota
const osc = ctx.createOscillator();
osc.type = "sawtooth";
osc.frequency.value = 164.81; // E3
// ...gain e filtro, come abbiamo visto
\`\`\`

Cambiano la sintassi e le API, ma i concetti sono gli stessi: forme d'onda, filtri, inviluppi, tempo, ripetizione, casualità controllata. Impararli in un ambiente li rende trasferibili nell'altro.

È esattamente lo spirito del mio progetto **Dj_QBIT**: fare musica scrivendo codice, e trattare la programmazione come uno strumento creativo, non solo come lavoro. Da sviluppatore, è la cosa più naturale del mondo — e la più divertente.

Grazie per aver seguito questi tre mesi di articoli quotidiani. Ci si sente in cuffia.


## Da provare e verificare

Sonic Pi è pensato per la composizione e il live coding musicale con un linguaggio vicino a Ruby. Web Audio è un'API del browser per costruire grafi audio programmabili in JavaScript. Condividono concetti come oscillatori, inviluppi e timing, ma hanno obiettivi e interfacce diverse. Scegli Sonic Pi per sperimentare rapidamente con un set; scegli Web Audio quando il suono deve essere integrato in un'applicazione web.


## Quando scegliere l'uno o l'altro

Se l'obiettivo è costruire un set dal vivo scrivendo codice progressivamente, Sonic Pi fornisce comandi musicali e un ambiente orientato alla performance. Se vuoi inserire un sintetizzatore interattivo dentro un sito React, Web Audio permette di collegare nodi e controllarli dal browser. Il contesto è diverso anche per distribuzione: uno script Sonic Pi richiede il relativo ambiente, mentre un'applicazione Web Audio dipende dal browser e dalle sue policy. Entrambi usano concetti come tempo, frequenza, ampiezza e inviluppi, ma non sono intercambiabili. Prima di scegliere valuta dove deve suonare la musica, chi deve controllarla e quali risorse sono disponibili. Un prototipo in uno strumento può ispirare l'altro senza imporne l'architettura.


**Documentazione ufficiale**

- [Sonic Pi — tutorial](https://sonic-pi.net/tutorial.html)`,
  }
];
