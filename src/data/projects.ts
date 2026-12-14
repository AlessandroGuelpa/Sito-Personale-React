interface ProjectCopy {
  kind: string;
  description: string;
  problem: string;
  approach: string;
  outcome: string;
}

export interface Project extends ProjectCopy {
  id: string;
  title: string;
  english: ProjectCopy & { title?: string };
  stack: string[];
  categories: string[];
  cover: "mapper" | "fenix" | "launch" | "ballerini" | "portfolio" | "vehrt" | "tenstepsdown" | "rhuna" | "dog-wealth";
  featured?: boolean;
  caseStudy?: { it: string; en: string };
  links: { label: string; englishLabel: string; href: string }[];
}

export const projects: Project[] = [
  {
    id: "dog-wealth",
    title: "Dog Wealth",
    kind: "Progetto privato · Analisi dati",
    description: "Quanto cammino in più da quando c’è Rhuna? Una dashboard che confronta i dati del mio Garmin prima e dopo il suo arrivo.",
    problem: "Distinguere un cambiamento nelle abitudini quotidiane dall’effetto di qualche weekend particolarmente attivo.",
    approach: "Confronto due periodi di pari durata, escludo la data di arrivo dalle medie e mostro quanti giorni sono disponibili per ogni indicatore.",
    outcome: "Sincronizzazione Garmin all’apertura, importazione JSON locale e grafici per giorno della settimana. Le schermate mostrano dati simulati.",
    english: {
      kind: "Private project · Data analysis",
      description: "How much more do I walk since Rhuna came home? A dashboard comparing Garmin readings before and after her arrival.",
      problem: "Distinguish a change in daily habits from a few unusually active weekends.",
      approach: "I compare two equal windows, exclude the arrival day from both averages and show how many days are available for each metric.",
      outcome: "Garmin sync on opening, local JSON import and charts by day of the week. Screenshots use simulated data.",
    },
    stack: ["JavaScript", "Node.js", "Garmin API", "Vercel"],
    categories: ["fullstack", "web"],
    cover: "dog-wealth",
    featured: true,
    caseStudy: { it: "/blog/dog-wealth-case-study", en: "/en/blog/dog-wealth-case-study" },
    links: [],
  },
  {
    id: "rhuna-studio",
    title: "RHUNA STUDIO",
    kind: "Progetto privato · Full stack & automazione",
    description:
      "Gestionale editoriale privato per Instagram: archivio multimediale, valutazione assistita da ChatGPT, calendario e pubblicazione programmata.",
    problem:
      "Organizzare fotografie, caption e date senza perdere il controllo editoriale e senza introdurre costi per API AI.",
    approach:
      "Frontend JavaScript responsive, funzioni serverless su Vercel, PostgreSQL e storage privato Supabase. Il workflow integra ChatGPT tramite esportazione e importazione manuale, sessioni firmate e approvazione esplicita prima della pubblicazione via Meta Graph API.",
    outcome:
      "Il workspace è online e riservato. La coda interna, il calendario e il monitoraggio degli stati sono implementati; il primo post Instagram è stato confermato il 30 novembre 2026; l’affidabilità dello scheduler nel tempo resta da misurare. La copertina è una rappresentazione grafica, non uno screenshot di dati privati.",
    english: {
      kind: "Private project · Full stack & automation",
      description:
        "A private Instagram editorial workspace with a media library, ChatGPT-assisted review, a calendar and scheduled publishing.",
      problem:
        "Organise photographs, captions and publication dates while retaining editorial control and avoiding paid AI API calls.",
      approach:
        "A responsive JavaScript frontend, Vercel serverless functions, PostgreSQL and private Supabase storage. Manual ChatGPT export/import, signed sessions and explicit approval precede publishing through the Meta Graph API.",
      outcome:
        "The workspace is live and access-restricted. The internal queue, calendar and status monitoring are implemented; the first Instagram post was confirmed on 30 November 2026; long-term scheduler reliability remains to be measured. The cover is an illustrative graphic, not a screenshot containing private data.",
    },
    stack: ["JavaScript", "Node.js", "Supabase", "PostgreSQL", "Meta Graph API", "Vercel"],
    categories: ["fullstack", "web"],
    cover: "rhuna",
    featured: true,
    caseStudy: { it: "/blog/rhuna-studio-case-study", en: "/en/blog/rhuna-studio-case-study" },
    links: [],
  },
  {
    id: "shopify-mapper",
    title: "Shopify Mapper",
    kind: "Strumento gratuito · Shopify",
    description:
      "Prepara i dati dei prodotti, controllali e genera un CSV da importare su Shopify. Uno strumento nato da un’attività concreta del mio lavoro.",
    problem:
      "Preparare a mano un catalogo su un foglio di calcolo richiede tempo e rende facile sbagliare campi, handle o SKU.",
    approach:
      "Un’interfaccia guidata per compilare i prodotti, generare handle e SKU, rivedere la lista e scaricare il CSV. L’app è sviluppata con Next.js e TypeScript.",
    outcome:
      "Puoi provare gratuitamente l’app pubblicata e generare un CSV per prodotti semplici, con una sola variante per prodotto.",
    english: {
      kind: "Free Shopify tool",
      description:
        "Prepare and validate product data, then export a CSV to import into Shopify. I built it to simplify a task that came up in my work.",
      problem:
        "Building a catalogue in a spreadsheet takes time, and it’s easy to make mistakes in fields, handles or SKUs.",
      approach:
        "A guided interface for entering product data, generating handles and SKUs, reviewing the list and exporting the CSV. Built with Next.js and TypeScript.",
      outcome:
        "The free app currently exports CSV files for products with one variant per product.",
    },
    stack: ["Shopify", "Next.js", "TypeScript", "CSV"],
    categories: ["shopify", "react", "web"],
    cover: "mapper",
    featured: true,
    links: [
      {
        label: "Prova l’app",
        englishLabel: "Try the app",
        href: "https://shopifymapper.vercel.app/",
      },
    ],
  },
  {
    id: "fenix-x-concept",
    title: "fēnix X — Oltre la traccia",
    kind: "Concept indipendente · E-commerce",
    description:
      "Una pagina prodotto per un orologio GPS multisport immaginario, con configuratore, nove render e carrello laterale.",
    problem:
      "Far scegliere finitura e cinturino mostrando subito l’anteprima e il prezzo della combinazione selezionata.",
    approach:
      "HTML, CSS e JavaScript senza framework. Il configuratore aggiorna immagini e prezzo, mentre il carrello dimostrativo gestisce quantità, accessori e persistenza nel browser.",
    outcome:
      "La demo su Vercel permette di provare tre finiture, tre cinturini e il carrello.",
    english: {
      title: "fēnix X — Beyond the Trail",
      kind: "Independent e-commerce concept",
      description:
        "A product page for a fictional multisport GPS watch, with a configurator, nine renders and a side cart.",
      problem:
        "Help shoppers choose a finish and strap by showing the preview and price of each combination immediately.",
      approach:
        "Built with vanilla HTML, CSS and JavaScript. The configurator updates the preview and price, and the demo cart handles quantities, accessories and browser storage.",
      outcome:
        "The Vercel demo lets you try three finishes, three straps and the cart.",
    },
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    categories: ["web"],
    cover: "fenix",
    links: [
      {
        label: "Prova la demo",
        englishLabel: "Try the demo",
        href: "https://fenix-x-concept.vercel.app/",
      },
    ],
  },
  {
    id: "tenstepsdown",
    title: "TENSTEPSDOWN",
    kind: "Sito artistico · Creative development",
    description:
      "Un sito immersivo per un progetto di techno underground sperimentale, tra macchine Elektron, Ableton Live e ricerca sonora.",
    problem:
      "Tradurre l'identità visiva e sonora del progetto in un'esperienza web riconoscibile, lontana dai classici siti musicali.",
    approach:
      "HTML, CSS e JavaScript senza framework, con tunnel geometrico animato in Canvas, sfumature radiali, layout responsive e integrazione SoundCloud.",
    outcome:
      "Il sito è pubblicato su Vercel e raccoglie il manifesto, la musica e il processo creativo del progetto.",
    english: {
      kind: "Artist website · Creative development",
      description:
        "An immersive website for an experimental underground techno project exploring Elektron hardware, Ableton Live and sound design.",
      problem:
        "Translate the project's visual and sonic identity into a distinctive web experience rather than a conventional music website.",
      approach:
        "Vanilla HTML, CSS and JavaScript with an animated Canvas tunnel, radial gradients, responsive layout and SoundCloud integration.",
      outcome:
        "The website is hosted on Vercel and brings together the project's manifesto, music and creative process.",
    },
    stack: ["HTML", "CSS", "JavaScript", "Canvas", "Vercel"],
    categories: ["web", "creative"],
    cover: "tenstepsdown",
    links: [
      {
        label: "Visita il sito",
        englishLabel: "Visit the website",
        href: "https://tenstepsdown.vercel.app/",
      },
    ],
  },
  {
    id: "launch-tracker",
    title: "Launch Tracker",
    kind: "Progetto personale · Full stack",
    description:
      "Un’app per seguire i lanci orbitali: countdown, ricerca, filtri e statistiche. Un unico progetto, dal frontend alle API.",
    problem:
      "Riunire i dati dei lanci in un’interfaccia consultabile e arricchirli con ricerca e statistiche.",
    approach:
      "Frontend React e TypeScript collegato a una REST API Rails. L’API importa i dati da Launch Library 2 in PostgreSQL e li espone con filtri e job in background.",
    outcome:
      "Due repository pubblici mostrano il lavoro sull’interfaccia e sul servizio API. È il progetto con cui approfondisco React e Rails.",
    english: {
      kind: "Personal project · Full stack",
      description:
        "Track orbital launches with countdowns, search, filters and statistics. I built both the frontend and the API.",
      problem:
        "Bring launch data into one interface so it’s easy to browse, search and compare.",
      approach:
        "A React and TypeScript frontend backed by a Rails REST API. The API imports Launch Library 2 data into PostgreSQL through background jobs and exposes it with filters.",
      outcome:
        "Both repositories are public and show how I linked the interface to the data and API.",
    },
    stack: ["React", "TypeScript", "Ruby on Rails", "PostgreSQL"],
    categories: ["react", "fullstack"],
    cover: "launch",
    featured: true,
    links: [
      {
        label: "Codice frontend",
        englishLabel: "Frontend code",
        href: "https://github.com/AlessandroGuelpa/launch-tracker-frontend",
      },
      {
        label: "Codice API",
        englishLabel: "API code",
        href: "https://github.com/AlessandroGuelpa/launcher-tracker-api",
      },
    ],
  },
  {
    id: "ballerini-sapori",
    title: "Ballerini & Sapori",
    kind: "Sito vetrina · WordPress",
    description:
      "Un sito per presentare i servizi di catering per eventi aziendali, matrimoni e feste private.",
    problem:
      "Presentare l’offerta di catering e dare alle persone un punto di contatto per organizzare il proprio evento.",
    approach:
      "Un sito WordPress che raccoglie servizi, immagini e informazioni per il contatto.",
    outcome:
      "Il sito è consultabile online: puoi esplorare direttamente le pagine e il percorso verso la richiesta di informazioni.",
    english: {
      kind: "WordPress website",
      description:
        "A website for a catering business serving corporate events, weddings and private parties.",
      problem:
        "Show what the business offers and make it easy for people to enquire about their event.",
      approach:
        "A WordPress site that brings services, photography and contact information together.",
      outcome:
        "The site is live. You can browse the services and see how visitors can contact the business.",
    },
    stack: ["WordPress"],
    categories: ["web"],
    cover: "ballerini",
    featured: true,
    links: [
      {
        label: "Visita il sito",
        englishLabel: "Visit the website",
        href: "https://balleriniesapori.com/",
      },
    ],
  },
  {
    id: "vehrt",
    title: "VEHRT",
    kind: "Progetto personale · Musica",
    description:
      "Il mio progetto techno: live coding con Sonic Pi, produzione in Ableton e un catalogo su SoundCloud.",
    problem:
      "Unire la sperimentazione con il codice e la produzione musicale in uno spazio dedicato.",
    approach:
      "Un’identità visiva distinta e una pagina per ascoltare la musica e conoscere il processo creativo.",
    outcome:
      "La pagina raccoglie il catalogo SoundCloud e un esempio del lavoro con Sonic Pi.",
    english: {
      kind: "Personal project · Music",
      description:
        "My techno project, combining live coding in Sonic Pi, production in Ableton and a catalogue on SoundCloud.",
      problem: "Give the music and live coding experiments a dedicated place.",
      approach:
        "A distinct visual identity and a page for listening to the music and exploring how it’s made.",
      outcome:
        "The page collects the SoundCloud catalogue and shows an example of my work in Sonic Pi.",
    },
    stack: ["Sonic Pi", "Ableton", "React"],
    categories: ["creative"],
    cover: "vehrt",
    links: [
      { label: "Scopri VEHRT", englishLabel: "Explore VEHRT", href: "/vehrt" },
    ],
  },
];
