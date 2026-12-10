/* Portfolio Corina Sina — applicazione senza dipendenze o build. */
(() => {
  'use strict';
  const NAME = "Corina Sina";
  const tr = text => window.I18N ? window.I18N.t(text) : text;
  // Palette dark dedicata: tinte profonde con testi colorati a luminosità moderata.
  const DARK_PALETTE = {
    '#1a26e0': { bg: '#182b62', fg: '#82cdb2' }, // Blu / menta
    '#f1eeff': { bg: '#302151', fg: '#dfac86' }, // Viola / pesca
    '#ffffff': { bg: '#302151', fg: '#dfac86' },
    '#ffd23f': { bg: '#123f49', fg: '#b8d477' }, // Petrolio / lime
    '#12123a': { bg: '#111c35', fg: '#d694ba' }, // Blu notte / rosa
    '#ff5fb2': { bg: '#4e2047', fg: '#82cdb2' }, // Magenta / menta
    '#ff9b5f': { bg: '#512b37', fg: '#e3bc6d' }, // Lampone / giallo
    '#b6f36f': { bg: '#123f49', fg: '#b8d477' },
    '#7cf5c9': { bg: '#163b50', fg: '#83cbbd' },
    '#c3a8ff': { bg: '#302151', fg: '#dfac86' },
    '#7a3cff': { bg: '#302151', fg: '#dfac86' },
    '#ff6d6a': { bg: '#512b37', fg: '#e3bc6d' },
    '#087f8c': { bg: '#163b50', fg: '#83cbbd' },
    '#c8321a': { bg: '#512b37', fg: '#e3bc6d' },
    '#1a5ee0': { bg: '#163b50', fg: '#83cbbd' },
    '#7a1ae0': { bg: '#302151', fg: '#dfac86' },
    '#2a2a6a': { bg: '#111c35', fg: '#d694ba' }
  };
  const darkPair = color => DARK_PALETTE[color.toLowerCase()] || DARK_PALETTE['#1a26e0'];
  // Come in light, forma e testo hanno ruoli cromatici indipendenti.
  const DARK_PROJECT_INKS = {
    '#ff5fb2': { shape:'#ad7298', text:'#82cdb2' },
    '#b6f36f': { shape:'#88ad61', text:'#e3bc6d' },
    '#7cf5c9': { shape:'#56a88f', text:'#dfac86' },
    '#c3a8ff': { shape:'#9c83c9', text:'#83cbbd' },
    '#ff6d6a': { shape:'#c47c78', text:'#83cbbd' }
  };
  function projectTheme(element, project) {
    const pair = darkPair(project.b);
    const inks = DARK_PROJECT_INKS[project.a.toLowerCase()];
    element.style.setProperty('--dark-bg', pair.bg);
    element.style.setProperty('--dark-fg', inks ? inks.text : pair.fg);
    element.style.setProperty('--dark-accent', inks ? inks.shape : project.a);
  }
  // La palette e le forme del Lab alimentano anche le animazioni e le anteprime.
  const SITE_COLORS = ['#ff5fb2', '#ffd23f', '#1a26e0', '#ff9b5f', '#12123a', '#f1eeff', '#7cf5c9', '#7a3cff', '#b6f36f', '#ff6d6a', '#c3a8ff', '#087f8c'];
  const SITE_SHAPES = ['Cerchio', 'Quadrato', 'Arco', 'Stella', 'Anello', 'Triangolo', 'Croce', 'Onda', 'Fiore', 'Rombo', 'Esagono', 'Cuore', 'Goccia'];
  const PROJECT_SHAPES = [9, 10, 11, 12, 4];
  const PROJECTS = [
  {
    "t": "MOETE",
    "k": "web",
    "c": "App e identità visiva",
    "d": "Con MOETE si possono scoprire gli eventi in zona e prenotare un posto. Il team mi ha affidato l’identità visiva e le interfacce dell’app. La sfida era far capire a colpo d’occhio dove si svolge ogni evento, quanto costa e se ci sono ancora posti.",
    "book": "moete",
    "slug": "moete",
    "stores": [
      ["App Store", "https://apps.apple.com/it/app/moete-eventi/id6800903686"],
      ["Google Play", "https://play.google.com/store/apps/details?id=net.moete"]
    ],
    "programs": "Adobe Illustrator, Figma",
    "y": "2026",
    "media": [
      {
        "src": "assets/images/projects/moete/anteprima-smartphone.webp",
        "width": 1500,
        "height": 960,
        "alt": "Mappa, prenotazione e biglietto sui tre smartphone MOETE",
        "caption": "App · Dalla mappa al biglietto",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/moete/map.webp",
        "width": 786,
        "height": 1704,
        "alt": "Un segnaposto giallo spicca sulla mappa. La scheda di Sunset Frequency mostra distanza, sconto e pulsante per i dettagli.",
        "caption": "Mappa · Sunset Frequency selezionato"
      },
      {
        "src": "assets/images/projects/moete/anteprima-smartphone.webp",
        "width": 1500,
        "height": 960,
        "alt": "Mappa, prenotazione e biglietto sui tre smartphone MOETE",
        "caption": "App · Dalla mappa al biglietto",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/moete/manifesti.webp",
        "width": 1800,
        "height": 1349,
        "alt": "Tre manifesti affiancati sul muro alternano fondi bordeaux, crema e giallo. Ciascuno porta un titolo grande e un codice QR.",
        "caption": "Manifesti · La campagna in città",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/moete/sottobicchieri.webp",
        "width": 1800,
        "height": 1349,
        "alt": "Sottobicchieri · Marchio e accesso all’app",
        "caption": "Locale · Sottobicchieri",
        "layout": "half"
      }
    ],
    "a": "#ff5fb2",
    "b": "#1a26e0",
    "storyTitle": "Distanza e posti disponibili sulla mappa",
    "story": "Per decidere cosa mostrare sulla mappa sono partita da una scelta concreta: vale la pena spostarsi fin lì? Ho tenuto distanza e disponibilità nella scheda che si apre toccando il locale. Il segno giallo riprende quello sulla mappa, così si capisce a quale evento si riferisce lo sconto.",
    "result": "Il percorso inizia sulla mappa e si conclude all’ingresso dell’evento. Si può prenotare il posto e presentare il biglietto dal telefono. Fuori dall’app la stessa identità accompagna gli inviti agli eventi di zona, dai manifesti al QR sui sottobicchieri.",
    "preview": {
      "src": "assets/images/projects/moete/anteprima-smartphone.webp",
      "alt": "Tre smartphone mostrano la mappa degli eventi MOETE, la prenotazione di Sunset Frequency e il biglietto con QR",
      "background": "#371625",
      "fit": "contain",
      "artBackground": "#650c2f"
    },
    "chapters": [
      {
        "title": "Luogo e orario per decidere se partecipare",
        "text": "Aperta la scheda, la domanda diventa concreta: riesco a esserci? Ho riunito le informazioni pratiche e chiarito, accanto al pulsante, che si paga sul posto. Chi prenota sa così quale impegno sta prendendo.",
        "media": [
          {
            "src": "assets/images/projects/moete/evento.webp",
            "width": 786,
            "height": 1704,
            "caption": "Sunset Frequency · Dettaglio e pulsante di prenotazione",
            "alt": "Data, orario e indirizzo di Sunset Frequency precedono il pulsante giallo «Prenotati»."
          }
        ]
      },
      {
        "title": "Confrontare i prezzi prima di prenotare",
        "text": "Prima di chiedere una conferma, ho voluto che si potesse verificare quanto si risparmia davvero. Ho lasciato accanto all’importo il nome della persona che prenota e il numero di posti, così l’ultimo controllo si fa tutto qui.",
        "media": [
          {
            "src": "assets/images/projects/moete/reserve.webp",
            "width": 786,
            "height": 1704,
            "alt": "Il riepilogo indica un posto e il prezzo scontato di 14,40 €. In fondo c’è il pulsante di conferma.",
            "caption": "Prenotazione personale · Riepilogo"
          }
        ]
      },
      {
        "title": "Il QR in primo piano per entrare",
        "text": "All’ingresso cambia la priorità. Chi ha già prenotato deve poter porgere il telefono per la scansione. Ho dato spazio al codice QR e tenuto sul biglietto le due informazioni ancora utili all’ingresso, il nome dell’evento e l’importo da pagare.",
        "emphasis": "codice QR",
        "media": [
          {
            "src": "assets/images/projects/moete/qr.webp",
            "alt": "Il codice QR occupa il centro del biglietto, tra i dati di Sunset Frequency e l’importo da pagare.",
            "caption": "Prenotazione confermata · Il tuo QR",
            "width": 786,
            "height": 1704,
            "layout": "wide"
          }
        ]
      },
      {
        "title": "Un’identità comune per eventi diversi",
        "text": "Il volto e i colori passano dall’app allo spazio urbano. Ogni manifesto invita a scoprire l’app o presenta un evento, mantenendo la firma MOETE e il collegamento all’app.",
        "media": [
          {
            "src": "assets/images/projects/moete/manifesti.webp",
            "width": 1800,
            "height": 1349,
            "alt": "Tre manifesti affiancati sul muro alternano fondi bordeaux, crema e giallo. Ciascuno porta un titolo grande e un codice QR.",
            "caption": "MOETE · Campagna di affissione"
          }
        ]
      },
      {
        "title": "Un messaggio per post, in qualunque ordine",
        "text": "In strada posso contare sul fatto che titolo e firma vengano letti insieme. Nel feed qualcuno può incontrare soltanto il post con il nome dell’evento. Ho ripreso il giallo e il bordeaux in ogni composizione perché anche quel singolo incontro rimandi a MOETE.",
        "emphasis": "nome dell’evento",
        "media": [
          {
            "src": "assets/images/projects/moete/social.webp",
            "width": 1800,
            "height": 1181,
            "alt": "Sunset Frequency e Ci sei? · Post social",
            "caption": "Instagram · Serie di lancio"
          }
        ]
      },
      {
        "title": "Dal tavolo del locale all’app con un QR",
        "text": "Dal tavolo del locale si può aprire MOETE direttamente dal sottobicchiere. Su una faccia c’è la firma di MOETE, sull’altra il QR da inquadrare con il telefono.",
        "media": [
          {
            "src": "assets/images/projects/moete/sottobicchieri.webp",
            "width": 1800,
            "height": 1349,
            "alt": "Sottobicchieri · Marchio e accesso all’app",
            "caption": "Sottobicchieri · Fronte e retro"
          }
        ],
        "featured": true
      }
    ],
    "visual": {
      "title": "Un segnaposto che ha un volto",
      "notes": [
        [
          "Due modi di leggere MOETE",
          "Nel simbolo, le lettere di MOETE diventano i tratti di un volto. Accanto, le stesse lettere si leggono in ordine e per esteso: anche chi vede il marchio per la prima volta può dare un nome a quel volto."
        ]
      ],
      "colors": [
        [
          "Bordeaux",
          "#650C2F"
        ],
        [
          "Giallo",
          "#FFDA39"
        ],
        [
          "Crema",
          "#FFF8EA"
        ],
        [
          "Prugna",
          "#300C20"
        ]
      ],
      "image": {
        "src": "assets/images/projects/moete/firma.svg",
        "width": 566,
        "height": 231,
        "alt": "Le lettere formano un volto dentro un segnaposto bordeaux. A destra, MOETE è scritto in stampatello.",
        "caption": "Il volto e il nome MOETE"
      }
    },
    "emphasis": {
      "d": "scoprire gli eventi in zona e prenotare un posto",
      "story": "distanza e disponibilità",
      "result": "prenotare il posto e presentare il biglietto dal telefono"
    },
    "resultStart": 2
  },
  {
    "t": "Somnia",
    "k": "web",
    "c": "Interaction design",
    "d": "Somnia è un progetto personale di app per chi vuole prepararsi al sonno e ricordare i propri sogni. Mi interessavano due momenti in cui si ha poca voglia o poco tempo per usare il telefono: la sera, quando si cerca di rallentare, e il risveglio, quando basta una distrazione per perdere il filo di un sogno.",
    "book": "somnia",
    "slug": "somnia",
    "programs": "Adobe Illustrator, Figma",
    "y": "In corso",
    "media": [
      {
        "src": "assets/images/projects/somnia/routine.webp",
        "alt": "Cinque schede in colonna, da Yoga & Stretching a Digital Detox, mostrano la durata di ogni attività sotto il nome.",
        "caption": "La sera si prepara la routine, al mattino si raccoglie un sogno nel diario.",
        "width": 999,
        "height": 2163,
        "layout": "wide",
        "companion": {
          "src": "assets/images/projects/somnia/sogno.webp",
          "width": 871,
          "height": 1885,
          "alt": "Sotto il titolo «La casa sconosciuta» compaiono il racconto del sogno, tre etichette per le emozioni e il pulsante per rivedere la notte completa."
        }
      },
      {
        "src": "assets/images/projects/somnia/routine.webp",
        "alt": "Cinque schede in colonna, da Yoga & Stretching a Digital Detox, mostrano la durata di ogni attività sotto il nome.",
        "caption": "Routine serale · Cinque attività",
        "width": 999,
        "height": 2163,
        "layout": "wide"
      },
      {
        "src": "assets/images/projects/somnia/mockup-routine.webp",
        "alt": "Cinque schede in colonna, da Yoga & Stretching a Digital Detox, mostrano la durata di ogni attività sotto il nome.",
        "caption": "Sera · La routine",
        "width": 804,
        "height": 1690,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/somnia/mockup-risveglio.webp",
        "width": 804,
        "height": 1690,
        "caption": "Mattino · Il risveglio",
        "alt": "Buongiorno · Voto alla notte e accesso al diario",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/somnia/mockup-sogno.webp",
        "width": 804,
        "height": 1690,
        "alt": "Diario · La casa sconosciuta",
        "caption": "Diario · Il ricordo del sogno",
        "layout": "half"
      }
    ],
    "a": "#c3a8ff",
    "b": "#2a2a6a",
    "storyTitle": "Scegliere la routine in base al tempo che si ha",
    "story": "Prima di avviare una routine si è ancora in tempo per accorciarla o cambiare l’ordine dei rituali. È in quel momento che serve sapere quanto dura ciascuno. Ho quindi affiancato i minuti al nome dell’attività, proprio nella lista in cui si prepara la serata.",
    "result": "Nel prototipo di Somnia ho dato a ogni notte una storia che si può rileggere. La routine scelta la sera acquista un contesto quando, al mattino, la si ritrova accanto alla sensazione del risveglio. Con il tempo, il diario conserva anche la parte più personale del riposo, quella che resta di un sogno.",
    "preview": {
      "src": "assets/images/projects/somnia/quadrante.webp",
      "alt": "Quadrante, routine serale e costellazioni di Somnia",
      "background": "#211e38",
      "companions": [
        "assets/images/projects/somnia/routine.webp",
        "assets/images/projects/somnia/orione.webp"
      ]
    },
    "chapters": [
      {
        "title": "Sapere a colpo d’occhio quanto resta da dormire",
        "text": "Durante la routine si segue un’attività alla volta. Di notte, invece, anche un piccolo calcolo richiede più attenzione di quella che si vuole dare al telefono. Per questo l’app mostra già il tempo che manca alla sveglia.",
        "media": [
          {
            "src": "assets/images/projects/somnia/study-1-1.webp",
            "width": 721,
            "height": 1560,
            "alt": "Modalità notte · Tempo alla sveglia",
            "caption": "Sessione notturna · 00:53"
          }
        ],
        "emphasis": "il tempo che manca alla sveglia"
      },
      {
        "title": "Accanto alle ore dormite, come ci si sente",
        "text": "Al risveglio il riepilogo riunisce ore dormite e attività completate. «Come hai dormito?» aggiunge la valutazione personale a quei dati. Dalla stessa schermata si può registrare un sogno appena ricordato.",
        "media": [
          {
            "src": "assets/images/projects/somnia/risveglio.webp",
            "width": 935,
            "height": 2026,
            "caption": "Buongiorno! · Riepilogo della notte e voto",
            "alt": "Buongiorno · Voto alla notte e accesso al diario"
          }
        ],
        "featured": true
      },
      {
        "title": "Ricordare un sogno anche dalle emozioni",
        "text": "Di un sogno può restare una sensazione precisa anche quando si è già persa la trama. Per questo ho lasciato che a una stessa voce si possano associare più emozioni. Quando si torna nel diario, anche una parola può bastare per ritrovare quel ricordo.",
        "media": [
          {
            "src": "assets/images/projects/somnia/sogno.webp",
            "width": 871,
            "height": 1885,
            "alt": "Sotto il titolo «La casa sconosciuta» compaiono il racconto del sogno, tre etichette per le emozioni e il pulsante per rivedere la notte completa.",
            "caption": "Diario · La casa sconosciuta"
          }
        ]
      },
      {
        "title": "Ritrovare le voci del diario anche sulla carta",
        "text": "Stampare il diario cambia il modo di rileggerlo. Ho raccolto i sogni in ordine di data e mantenuto le emozioni accanto ai racconti. Sfogliando le pagine si può ripercorrere una notte dopo l’altra, anche lontano dal telefono.",
        "media": [
          {
            "src": "assets/images/projects/somnia/diario-stampa.webp",
            "width": 719,
            "height": 1560,
            "alt": "Su una pagina bianca, i sogni si susseguono in una sola colonna. Titoli in grassetto e linee sottili separano i racconti.",
            "caption": "Anteprima di stampa · Diario dei sogni"
          }
        ]
      },
      {
        "title": "Le costellazioni rendono visibili i progressi",
        "text": "Completare una routine, annotare un sogno o finire una pratica fa guadagnare punti esperienza. Nel cielo personale quei punti accendono le stelle. Quando una delle costellazioni è completa, si può aprire la sua storia.",
        "emphasis": "costellazioni",
        "media": [
          {
            "alt": "Nella schermata «Il mio cielo» è selezionato Orione. Sotto il nome, punti luminosi uniti da linee tracciano la costellazione sul fondo scuro.",
            "caption": "Il mio cielo · La costellazione di Orione",
            "src": "assets/images/projects/somnia/orione.webp",
            "width": 742,
            "height": 1608
          }
        ]
      }
    ],
    "visual": {
      "title": "Partire dalle ore di sonno per impostare la notte",
      "notes": [
        [
          "Il quadrante mette al centro la durata",
          "Per preparare la notte si può partire da una domanda semplice: quante ore riuscirò a dormire? Ho dato più spazio alla durata, lasciando gli orari di sonno e sveglia come riferimenti per capire da dove viene quel totale."
        ],
        [
          "Il lilla distingue i giorni con la sveglia attiva",
          "Le impostazioni riuniscono l’ora e i giorni di ripetizione della sveglia. Il colore distingue i giorni selezionati, così si può leggere l’intera settimana nello stesso punto."
        ]
      ],
      "colors": [
        [
          "Fondo notte",
          "#1C1830"
        ],
        [
          "Lilla",
          "#C9B8FF"
        ],
        [
          "Ciano",
          "#8FF0FF"
        ],
        [
          "Azzurro",
          "#ACD4FF"
        ]
      ],
      "image": {
        "src": "assets/images/projects/somnia/quadrante.webp",
        "alt": "Orologio del sonno · dalle 23:00 alle 07:00",
        "caption": "Quadrante · Notte feriale",
        "width": 736,
        "height": 1594,
        "layout": "wide"
      }
    },
    "emphasis": {
      "d": "prepararsi al sonno e ricordare i propri sogni",
      "story": "i minuti al nome dell’attività",
      "result": "ogni notte una storia che si può rileggere"
    },
    "resultStart": 2
  },
  {
    "t": "Tokyo Project",
    "k": "web",
    "c": "Web e interaction design",
    "d": "Il sito di Tokyo Project è pensato per chi ascolta la musica di Giulio Tosi, anche quando incontra l’artista per la prima volta. Ogni brano appartiene a un mondo di luoghi e personaggi. Come permettere a chi arriva per una canzone di entrare nella sua storia, anche senza conoscere il resto dell’universo narrativo?",
    "book": "tokyo",
    "slug": "tokyo-project",
    "programs": "Adobe Illustrator, Figma",
    "y": "In corso",
    "media": [
      {
        "src": "assets/images/projects/tokyo-project/detail-1.webp",
        "alt": "Discografia · Le copertine di Silhouette e The Fae sotto i filtri delle uscite",
        "caption": "Discografia · Silhouette e The Fae",
        "width": 1800,
        "height": 1013,
        "layout": "wide"
      },
      {
        "src": "assets/images/projects/tokyo-project/atlante.webp",
        "width": 1800,
        "height": 1013,
        "alt": "Atlante · Elenco dei territori a sinistra del globo",
        "caption": "Universo · Cartografia dei territori",
        "layout": "spread"
      },
      {
        "src": "assets/images/projects/tokyo-project/detail-1.webp",
        "alt": "Discografia · Le copertine di Silhouette e The Fae sotto i filtri delle uscite",
        "caption": "Musica · Le uscite",
        "width": 1800,
        "height": 1013,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/tokyo-project/atlante.webp",
        "width": 1800,
        "height": 1013,
        "alt": "Atlante · Elenco dei territori a sinistra del globo",
        "caption": "Universo · I territori",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/tokyo-project/3.webp",
        "alt": "Clouds · Ritratto e barra di riproduzione con comando di pausa",
        "caption": "Clouds · Il brano nel dossier",
        "width": 1760,
        "height": 990,
        "layout": "half"
      }
    ],
    "a": "#b6f36f",
    "b": "#c8321a",
    "storyTitle": "Una mappa per esplorare, un elenco per cercare",
    "story": "Chiedere subito il nome di un territorio avrebbe presupposto che chi visita il sito lo conoscesse già. Nell’Atlante ho dato due modi di scegliere un luogo: si può seguire sul globo una forma che incuriosisce oppure cercare nell’elenco un nome già incontrato.",
    "result": "Nel sito che sto progettando per Giulio Tosi, un personaggio può diventare il motivo per ascoltare un brano. Ci si può fermare su un passaggio della sua storia e ascoltare lì un’anteprima. La musica dà così un contesto al racconto, anche per chi è entrato da un luogo dell’Atlante e ancora non conosce il singolo.",
    "preview": {
      "src": "assets/images/projects/tokyo-project/archivio-silhouette.webp",
      "alt": "Silhouette nell’archivio illustrato di Tokyo Project",
      "background": "#101516",
      "fit": "contain"
    },
    "chapters": [
      {
        "media": [
          {
            "src": "assets/images/projects/tokyo-project/2.webp",
            "width": 1760,
            "height": 990,
            "alt": "Archivio · Vicious selezionata nella colonna di sinistra",
            "caption": "Archivio Villains · Vicious",
            "layout": "spread"
          }
        ],
        "title": "Il ritratto cambia, l’archivio resta a portata di mano",
        "text": "Dall’Atlante si raggiunge l’archivio passando per i personaggi recenti. Nell’indice, il ritratto selezionato cambia al focus e le altre tessere restano visibili. Il dossier si apre sotto la descrizione del personaggio.",
        "emphasis": "ritratto selezionato"
      },
      {
        "title": "Una scheda accanto al racconto per ritrovare i dettagli",
        "text": "Quando si apre un dossier, si è già deciso a chi dedicare tempo. Ho usato due colonne per lasciare ai capitoli una lettura continua. Se nel racconto compare un riferimento alla fazione o al luogo d’origine, basta spostare lo sguardo per ritrovarlo e riprendere dalla stessa frase.",
        "media": [
          {
            "src": "assets/images/projects/tokyo-project/racconto-clouds.webp",
            "width": 1800,
            "height": 1013,
            "caption": "Clouds · Dal capitolo «L’amico che prese tutto»",
            "alt": "Clouds · Scheda personaggio accanto al capitolo «L’amico che prese tutto»"
          }
        ],
        "emphasis": "due colonne"
      }
    ],
    "visual": {
      "title": "Ascoltare il singolo sulla piattaforma che si preferisce",
      "notes": [
        [
          "La copertina resta visibile durante la scelta",
          "Nella discografia si sceglie prima il brano, poi il servizio su cui ascoltarlo. Ho tenuto questo secondo passaggio in una finestra che si apre sul posto, così la scelta della piattaforma rimane legata al disco che ha incuriosito chi ascolta."
        ]
      ],
      "colors": [],
      "image": {
        "src": "assets/images/projects/tokyo-project/silhouette-ascolto.webp",
        "width": 1800,
        "height": 1013,
        "caption": "Silhouette · Selettore di ascolto",
        "alt": "Silhouette · Copertina del singolo e collegamenti ai servizi di ascolto"
      }
    },
    "resultStart": 2,
    "emphasis": {
      "d": "entrare nella sua storia",
      "story": "due modi di scegliere un luogo",
      "result": "un personaggio può diventare il motivo per ascoltare un brano"
    }
  },
  {
    "t": "Musicultura",
    "k": "id",
    "c": "Grafica per il festival",
    "d": "Il pubblico di Musicultura può incontrare il festival per strada prima ancora di conoscere gli artisti in programma. Come far intuire il carattere di un festival di canzone d’autore quando la musica ancora non si sente? Quella prima impressione doveva avere senso anche per chi aveva già deciso di partecipare e cercava informazioni sulle serate.",
    "book": "musicultura",
    "slug": "musicultura",
    "programs": "Adobe Illustrator, Adobe InDesign, Adobe Photoshop, Blender (per alcuni mockup)",
    "y": "",
    "media": [
      {
        "src": "assets/images/projects/musicultura/detail-1.webp",
        "alt": "Sopra una bicicletta, il manifesto bianco accosta grandi segni musicali neri alla scritta rossa «Audizioni live» disposta in verticale.",
        "caption": "Audizioni live · Affissione",
        "width": 1800,
        "height": 1200,
        "layout": "wide"
      },
      {
        "src": "assets/images/projects/musicultura/1.webp",
        "alt": "Nel manifesto orizzontale, «Serate» attraversa «Finali» come in un cruciverba. Segni musicali neri incorniciano le lettere rosse.",
        "caption": "Serate finali · Manifesto 6 × 3",
        "width": 1760,
        "height": 881,
        "layout": "wide"
      },
      {
        "src": "assets/images/projects/musicultura/detail-1.webp",
        "alt": "Sopra una bicicletta, il manifesto bianco accosta grandi segni musicali neri alla scritta rossa «Audizioni live» disposta in verticale.",
        "caption": "Direzione A · Manifesto delle audizioni",
        "width": 1800,
        "height": 1200,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/musicultura/2.webp",
        "alt": "Programma · Fronte e retro del pieghevole",
        "caption": "Direzione A · Programma pieghevole",
        "width": 1760,
        "height": 990,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/musicultura/affissione-alternativa.webp",
        "width": 928,
        "height": 1296,
        "alt": "Direzione alternativa · I generi musicali in affissione",
        "caption": "Direzione B · Serate finali",
        "layout": "half"
      }
    ],
    "a": "#7cf5c9",
    "b": "#1a5ee0",
    "storyTitle": "Lettere da riconoscere anche a distanza",
    "story": "Sul manifesto da sei metri il nome della rassegna doveva potersi leggere anche passando. Ho spostato le note ai margini per lasciare al titolo tutta la larghezza. Il gioco musicale rimane nelle lettere e si scopre quando ci si sofferma.",
    "result": "Ho esplorato due direzioni creative per Musicultura. Ho sviluppato la prima, basata sulle note che emergono dalle parole, dall’affissione fino all’editoria e agli oggetti. La seconda è una proposta alternativa per i manifesti, in cui i nomi sovrapposti dei generi raccontano la varietà musicale del festival.",
    "preview": {
      "src": "assets/images/projects/musicultura/detail-1.webp",
      "alt": "Il manifesto delle audizioni di Musicultura in strada",
      "background": "#33251f"
    },
    "chapters": [
      {
        "title": "Adattare le lettere al cerchio del disco",
        "text": "Per portare il festival sul disco ho ripreso le grandi forme tipografiche dell’affissione. Funzionano anche quando se ne vede solo un frammento. Questo mi ha permesso di adattare il disegno al cerchio del CD e alla custodia quadrata conservando un legame con i manifesti in città.",
        "media": [
          {
            "src": "assets/images/projects/musicultura/study-1-1.webp",
            "width": 1800,
            "height": 1350,
            "alt": "Sul disco bianco e sulla custodia in carta si ripetono gli stessi segni musicali neri, ingranditi fino a uscire dai bordi.",
            "caption": "CD e custodia · Grafica coordinata"
          }
        ],
        "emphasis": "le grandi forme tipografiche dell’affissione"
      },
      {
        "title": "I ritratti scandiscono la lettura del libretto",
        "text": "Nel libretto, il formato stretto accompagna il programma della serata e le pagine dedicate agli artisti. I ritratti introducono gli interpreti, mentre i segni tipografici mantengono il legame con l’identità delle affissioni.",
        "media": [
          {
            "src": "assets/images/projects/musicultura/study-2-1.webp",
            "width": 1800,
            "height": 1013,
            "alt": "Le pagine aperte a ventaglio lasciano intravedere una serie di ritratti. Accanto al libretto, la copertina riprende i segni musicali in bianco e nero.",
            "caption": "Libretto del festival · Copertina e pagine"
          }
        ]
      },
      {
        "title": "Da una parte gli artisti, dall’altra gli appuntamenti",
        "media": [
          {
            "src": "assets/images/projects/musicultura/2.webp",
            "alt": "Programma · Fronte e retro del pieghevole",
            "caption": "Programma a fisarmonica · Fronte e retro",
            "width": 1760,
            "height": 990,
            "layout": "wide"
          }
        ],
        "text": "I ritratti degli artisti accompagnano il pubblico dal libretto al pieghevole. Qui il foglio si può usare in due momenti diversi: prima per scoprire chi partecipa, poi, girandolo, per organizzare la propria serata.",
        "emphasis": "ritratti degli artisti",
        "featured": true
      },
      {
        "title": "Seguire le pieghe per trovare gli orari",
        "media": [
          {
            "src": "assets/images/projects/musicultura/study-2-2.webp",
            "width": 1800,
            "height": 1137,
            "alt": "Programma disteso · Le colonne degli appuntamenti",
            "caption": "La Controra · Programma disteso"
          }
        ],
        "text": "Il programma raccoglie luoghi, orari e protagonisti. Sul foglio disteso le colonne strette scandiscono gli appuntamenti. Le pieghe separano i contenuti e gli accenti di colore aiutano a ritrovare titoli e sezioni.",
        "emphasis": "colonne strette"
      }
    ],
    "visual": {
      "title": "Nascondere le note nelle parole del festival",
      "notes": [
        [
          "Le stesse lettere si leggono anche come note",
          "Volevo che il festival si potesse quasi ascoltare leggendo. Ho cercato nelle parole delle audizioni le coppie di lettere che formano FA, DO e MI. Chi si sofferma sull’annuncio può così scoprirvi una seconda lettura musicale."
        ],
        [
          "Cinque linee danno ritmo al manifesto",
          "Nel manifesto delle audizioni convivono due riferimenti musicali. Gli innesti nelle parole formano i nomi delle note, mentre le cinque linee e i segni neri richiamano la notazione su pentagramma."
        ]
      ],
      "colors": [
        [
          "Arancio",
          "#E84D0F"
        ],
        [
          "Rosso",
          "#E21518"
        ],
        [
          "Nero",
          "#1D1D1B"
        ],
        [
          "Bianco",
          "#FFFFFF"
        ]
      ],
      "image": {
        "src": "assets/images/projects/musicultura/audizioni-tipografia.webp",
        "width": 920,
        "height": 1312,
        "alt": "Audizioni live · Gli innesti FA, DO e MI nel manifesto",
        "caption": "Manifesto per le audizioni · Composizione verticale"
      }
    },
    "emphasis": {
      "d": "far intuire il carattere di un festival di canzone d’autore",
      "story": "le note ai margini",
      "result": "due direzioni creative"
    },
    "resultStart": 2
  },
  {
    "t": "Ragione e sentimento",
    "k": "editorial",
    "c": "Design editoriale",
    "d": "In Ragione e sentimento chi legge deve spesso intuire ciò che le sorelle Dashwood non dicono. Elinor tende a trattenersi, Marianne lascia trasparire quello che prova. Per questa edizione illustrata di Jane Austen mi sono chiesta come accompagnare il lettore in quelle sfumature, lasciandogli spazio per interpretare da sé una scena.",
    "book": "austen",
    "slug": "ragione-e-sentimento",
    "programs": "Adobe InDesign, Adobe Illustrator, Adobe Photoshop",
    "y": "",
    "media": [
      {
        "src": "assets/images/projects/ragione-e-sentimento/3.webp",
        "alt": "La sovraccoperta distesa mostra fronte e retro verde scuro tra due alette rosa. Sul fronte, due profili si guardano dentro un ovale.",
        "caption": "La sovraccoperta aperta",
        "width": 1760,
        "height": 998,
        "layout": "wide"
      },
      {
        "src": "assets/images/projects/ragione-e-sentimento/detail-2.webp",
        "alt": "Illustrazione in blu",
        "caption": "Tavola illustrata · Alla finestra",
        "width": 1099,
        "height": 1560,
        "layout": "wide"
      },
      {
        "src": "assets/images/projects/ragione-e-sentimento/3.webp",
        "alt": "La sovraccoperta distesa mostra fronte e retro verde scuro tra due alette rosa. Sul fronte, due profili si guardano dentro un ovale.",
        "caption": "Sovraccoperta distesa",
        "width": 1760,
        "height": 998,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/ragione-e-sentimento/2.webp",
        "alt": "A sinistra, due figure di profilo sono racchiuse in un ovale su fondo bordeaux. A destra il capitolo si apre con un nastro e una grande B.",
        "caption": "Interni · Apertura di capitolo",
        "width": 1760,
        "height": 1408,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/ragione-e-sentimento/mappa-personaggi.webp",
        "width": 2000,
        "height": 1600,
        "alt": "La mappa dei personaggi nel volume aperto",
        "caption": "Apparati · Mappa delle famiglie",
        "layout": "half"
      }
    ],
    "a": "#ff6d6a",
    "b": "#7a1ae0",
    "storyTitle": "Raccontare un incontro con la distanza fra due volti",
    "story": "Per scegliere quali scene illustrare ho cercato i momenti in cui un gesto suggerisce più di una battuta di dialogo. Nell’incontro alla finestra mi interessava lo spazio che separa le figure. L’ho racchiuso in un ovale, prendendo a riferimento l’intimità dei ritratti in miniatura.",
    "result": "Ho costruito una lettura per immagini che accompagna quella del romanzo. Il blu di Elinor e il corallo di Marianne diventano familiari fin dalla copertina. Quando il testo tace su ciò che provano, una postura o la distanza fra due volti offre al lettore un indizio da portare con sé nella pagina successiva.",
    "preview": {
      "src": "assets/images/projects/ragione-e-sentimento/2.webp",
      "alt": "Il volume aperto con un ritratto e l’inizio di un capitolo",
      "background": "#36302e"
    },
    "chapters": [
      {
        "title": "Lasciare che sia la postura a raccontare",
        "media": [
          {
            "src": "assets/images/projects/ragione-e-sentimento/detail-3.webp",
            "alt": "Illustrazione in corallo",
            "caption": "Tavola illustrata · La lettera",
            "width": 1099,
            "height": 1560,
            "layout": "wide"
          }
        ],
        "text": "Nella scena della lettera, il viso chino e la mano sul foglio raccontano il gesto della scrittura. Il disegno vettoriale lo rende essenziale e il corallo identifica Marianne, secondo il codice cromatico che accompagna le sorelle nel volume."
      },
      {
        "title": "Un piccolo ritratto per segnare l’inizio del capitolo",
        "text": "I capilettera riprendono l’intreccio vegetale del volume. Ho creato un pennello per le foglie appositamente per il progetto: lo stesso motivo costruisce un ritmo comune attorno a iniziali diverse.",
        "media": [
          {
            "src": "assets/images/projects/ragione-e-sentimento/study-1-1.webp",
            "width": 1800,
            "height": 1273,
            "alt": "Tre iniziali rosa su fondo verde, ciascuna racchiusa in una cornice di foglioline: la M in alto, la A e la E sotto.",
            "caption": "Capilettera · M, A ed E"
          }
        ],
        "emphasis": "pennello per le foglie"
      },
      {
        "title": "Dal gesto illustrato alla voce di Jane Austen",
        "text": "In apertura, le prime righe seguono il profilo del capolettera prima di tornare alla larghezza della colonna. In InDesign ho allineato il testo alla griglia delle linee di base e rivisto gli a capo per mantenere regolare il ritmo della lettura.",
        "media": [
          {
            "src": "assets/images/projects/ragione-e-sentimento/2.webp",
            "alt": "A sinistra, due figure di profilo sono racchiuse in un ovale su fondo bordeaux. A destra il capitolo si apre con un nastro e una grande B.",
            "caption": "Il volume aperto all’inizio del capitolo",
            "width": 1760,
            "height": 1408,
            "layout": "wide"
          }
        ],
        "featured": true
      },
      {
        "title": "Un solo ovale per due sorelle, un colore per ciascuna",
        "text": "Chiudendo il volume si torna a vedere le sorelle insieme. Ho portato sulla coperta il blu di Elinor e il corallo di Marianne perché il contrasto incontrato nelle pagine resti leggibile anche nel ritratto che le riunisce.",
        "media": [
          {
            "src": "assets/images/projects/ragione-e-sentimento/study-2-1.webp",
            "width": 1800,
            "height": 1440,
            "alt": "Il libro chiuso mostra il titolo sopra un ritratto ovale: una figura blu e una dai capelli rossi si fronteggiano sulla copertina verde.",
            "caption": "Copertina rigida · Il volume chiuso"
          }
        ]
      }
    ],
    "visual": {
      "title": "Il contrasto del romanzo comincia dal titolo",
      "notes": [
        [
          "Il colore rivela il disegno delle iniziali",
          "Per il titolo sono partita dal Geotica Three. Ho colorato solo alcuni tratti delle iniziali R e S per far emergere il disegno interno delle lettere anche sulla campitura scura della sovraccoperta."
        ],
        [
          "Due righe danno pari peso a ragione e sentimento",
          "Nel titolo, «Ragione» e «Sentimento» occupano ciascuna una riga. Nei tratti delle lettere il verde del fondo riaffiora tra le campiture piene, dando rilievo ai contorni delle iniziali."
        ]
      ],
      "colors": [],
      "image": {
        "src": "assets/images/projects/ragione-e-sentimento/titolo.webp",
        "alt": "Nel titolo rosa su verde scuro, la R di «Ragione» e la S di «Sentimento» si alzano sopra le altre lettere. Sottili motivi vegetali percorrono i tratti.",
        "caption": "Il titolo sulla campitura verde",
        "width": 1800,
        "height": 1273
      }
    },
    "emphasis": {
      "d": "ciò che le sorelle Dashwood non dicono",
      "story": "un gesto suggerisce più di una battuta di dialogo",
      "result": "una lettura per immagini che accompagna quella del romanzo"
    },
    "resultStart": 2
  },
  {
    "t": "Floravie",
    "k": "id",
    "c": "Identità visiva",
    "d": "Floravie è un atelier immaginato a Madrid per chi ama i fiori, sia in un mazzo appena composto sia in un profumo da portare con sé. La difficoltà era far percepire il legame tra il bouquet e la fragranza anche a chi entra in bottega per uno solo dei due. Che cosa racconta la stessa origine quando il fiore si può soltanto annusare?",
    "book": "floravie",
    "slug": "floravie",
    "programs": "Adobe Illustrator, Figma",
    "y": "",
    "media": [
      {
        "src": "assets/images/projects/floravie/logo.svg",
        "width": 511,
        "height": 99,
        "alt": "Floravie · Il lettering originale",
        "caption": "Logotipo · Lettering derivato da Stardom"
      },
      {
        "src": "assets/images/projects/floravie/study-2-2.webp",
        "width": 1536,
        "height": 1024,
        "alt": "A sinistra, una fotografia ravvicinata di fiori bianchi e viola riempie la pagina. A destra, fiori geometrici circondano il testo su fondo viola.",
        "caption": "Annuncio editoriale · Doppia pagina"
      },
      {
        "src": "assets/images/projects/floravie/1.webp",
        "alt": "Bouquet avvolto nella carta Floravie",
        "caption": "Bouquet · Carta e cartellino",
        "width": 1086,
        "height": 1448,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/floravie/study-2-2.webp",
        "width": 1536,
        "height": 1024,
        "alt": "A sinistra, una fotografia ravvicinata di fiori bianchi e viola riempie la pagina. A destra, fiori geometrici circondano il testo su fondo viola.",
        "caption": "Rivista · Annuncio illustrato",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/floravie/detail-3.webp",
        "alt": "Accanto a fiori bianchi e viola, il flacone rettangolare ha un tappo nero e un’etichetta con il nome «My memory» sopra una fila di fiori stilizzati.",
        "caption": "Fragranza · Flacone",
        "width": 1536,
        "height": 1024,
        "layout": "half"
      }
    ],
    "a": "#ff5fb2",
    "b": "#1a26e0",
    "storyTitle": "Dal fiore fotografato al fiore immaginato",
    "story": "Nell’annuncio la fotografia conserva il dettaglio dei petali. Sulla pagina illustrata i fiori, il calderone e i piccoli flaconi evocano la bottega immaginata a Madrid. Il testo associa le fragranze alla magia e alla memoria.",
    "result": "Per Floravie ho ricavato dalla curva di uno stelo un modo di disegnare che appartiene all’atelier. Può diventare una lettera, ripetersi sulla carta o suggerire l’origine di un profumo. Anche quando il fiore vero e proprio scompare, chi tiene in mano una fragranza ritrova un segno della bottega che compone i bouquet.",
    "resultStart": 2,
    "chapters": [
      {
        "title": "Alternare fiori e lettere per dare ritmo alla carta",
        "media": [
          {
            "src": "assets/images/projects/floravie/motivo-botanico.svg",
            "width": 1166,
            "height": 824,
            "alt": "Carta distesa · Il ritmo del lettering e dei motivi botanici",
            "caption": "Carta da involto · Disegno in piano"
          }
        ],
        "text": "Il disegno in piano alterna il lettering e i fiori in file diagonali. Sulla carta da bouquet il modulo prosegue oltre i bordi: il nome ritorna anche sul mazzo avvolto.",
        "emphasis": "file diagonali"
      },
      {
        "title": "Un motivo che si legge anche tra le pieghe",
        "media": [
          {
            "src": "assets/images/projects/floravie/1.webp",
            "alt": "Bouquet avvolto nella carta Floravie",
            "caption": "Confezione per fiori recisi",
            "width": 1086,
            "height": 1448,
            "layout": "wide"
          }
        ],
        "text": "Avvolgendo un mazzo si perde sempre una parte del disegno. Con motivi piccoli e ripetuti, la firma può riaffiorare su un lembo diverso indipendentemente da dove si chiude la carta.",
        "emphasis": "motivi piccoli e ripetuti"
      },
      {
        "title": "Affidare il nome al cartellino per tenerlo in vista",
        "media": [
          {
            "src": "assets/images/projects/floravie/2.webp",
            "alt": "Il motivo sulla scatola chiusa",
            "caption": "Pacco regalo con cartellino",
            "width": 1536,
            "height": 1024,
            "layout": "wide"
          }
        ],
        "text": "Sul pacco regalo è il nastro a interrompere la trama. Il cartellino con il nome si lega al fiocco e offre un punto di lettura anche quando la carta viene piegata in un modo diverso per ogni regalo.",
        "emphasis": "cartellino con il nome",
        "featured": true
      },
      {
        "title": "Il monogramma firma il grembiule, i rami la tasca",
        "media": [
          {
            "src": "assets/images/projects/floravie/study-2-1.webp",
            "width": 1536,
            "height": 1024,
            "alt": "Grembiule · Monogramma e tasca",
            "caption": "Abbigliamento da lavoro · Grembiule"
          }
        ],
        "text": "L’identità dell’atelier si applica anche agli abiti da lavoro. Sul grembiule, il monogramma sul petto porta la firma in forma abbreviata. Il motivo botanico ritorna sulla tasca.",
        "emphasis": "monogramma sul petto"
      },
      {
        "title": "Dare spazio al nome anche su un piccolo flacone",
        "media": [
          {
            "src": "assets/images/projects/floravie/detail-3.webp",
            "alt": "Accanto a fiori bianchi e viola, il flacone rettangolare ha un tappo nero e un’etichetta con il nome «My memory» sopra una fila di fiori stilizzati.",
            "caption": "Flacone di fragranza",
            "width": 1536,
            "height": 1024,
            "layout": "wide"
          }
        ],
        "text": "Il flacone è il punto in cui l’identità di Floravie deve raccontare un fiore anche quando si ha in mano un profumo. Ho tenuto insieme nome e fiori sull’etichetta. Gli steli riprendono le curve del lettering e fanno riconoscere nel profumo la stessa mano che firma il bouquet.",
        "emphasis": "nome e fiori"
      },
      {
        "title": "Una striscia basta per riconoscere l’atelier",
        "text": "Provando una fragranza, si separa la striscia dalla custodia. Ho riservato a quest’ultima il disegno più ricco e lasciato sulla parte che si tiene in mano il monogramma FV. In questo formato ridotto le due lettere bastano a conservare il riferimento a Floravie.",
        "emphasis": "monogramma FV",
        "media": [
          {
            "src": "assets/images/projects/floravie/detail-4.webp",
            "alt": "Cinque strisce color crema sono disposte a ventaglio accanto alla custodia viola. Il monogramma Fv compare all’estremità di ogni striscia.",
            "caption": "Strisce olfattive con monogramma",
            "width": 1536,
            "height": 1024,
            "layout": "wide"
          }
        ]
      }
    ],
    "visual": {
      "title": "Portare gli steli nella corrispondenza dell’atelier",
      "notes": [
        [
          "Gli steli segnano il margine per chi scrive",
          "Per passare dal marchio alla corrispondenza ho ripreso la curva degli steli che aveva ispirato il lettering. Sul foglio quel segno diventa utile a chi scrive: indica dove iniziare la lettera e lascia libera la pagina per il messaggio."
        ],
        [
          "I fiori sul retro lasciano spazio all’indirizzo",
          "Sul retro della busta ho potuto infittire i fiori. Il fronte resta libero per l’indirizzo, mentre il lembo viola e il disegno rendono riconoscibile l’atelier nel gesto di aprire la lettera."
        ]
      ],
      "colors": [
        [
          "Blu notte",
          "#0C222D"
        ],
        [
          "Verde botanico",
          "#79B28A"
        ],
        [
          "Bianco nebbia",
          "#E1E7F5"
        ],
        [
          "Violetto",
          "#6970B3"
        ]
      ],
      "image": {
        "src": "assets/images/projects/floravie/study-1-1.webp",
        "width": 1536,
        "height": 1024,
        "alt": "Sulla carta da lettera gli steli geometrici salgono lungo il margine sinistro. Sulla busta formano un bordo fiorito sotto la patta viola.",
        "caption": "Carta intestata e buste Floravie"
      }
    },
    "preview": {
      "src": "assets/images/projects/floravie/2.webp",
      "alt": "Carta botanica e cartellino Floravie su un pacco regalo",
      "background": "#28342b"
    },
    "emphasis": {
      "d": "far percepire il legame tra il bouquet e la fragranza",
      "story": "fotografia",
      "result": "un modo di disegnare che appartiene all’atelier"
    }
  },
  {
    "t": "Gran Sasso",
    "k": "id",
    "c": "Brand design",
    "d": "Chi visita il Parco Nazionale del Gran Sasso e Monti della Laga deve capire dove può andare e come muoversi in un’area protetta. Chi incontra il parco attraverso un miele locale ha un’altra domanda: da dove viene? Per il nostro gruppo la sfida era rendere leggibile il legame con il territorio in entrambe le situazioni.",
    "book": "gran-sasso",
    "researchBook": "gran-sasso-ricerca",
    "slug": "gran-sasso",
    "programs": "Adobe Illustrator, Adobe InDesign, Adobe Photoshop, Blender (per alcuni mockup)",
    "y": "",
    "media": [
      {
        "src": "assets/images/projects/gran-sasso/gigante.svg",
        "width": 321,
        "height": 208,
        "alt": "Sopra la scritta «Gran Sasso Parco Nazionale», forme bianche spigolose compongono una montagna con un volto di profilo.",
        "caption": "Gran Sasso · Il Gigante che dorme"
      },
      {
        "src": "assets/images/projects/gran-sasso/miele-etichetta.webp",
        "width": 546,
        "height": 561,
        "alt": "Dalla fascia rettangolare con il nome «Miele Castagno» sale una linguetta stretta che termina nel sigillo rotondo del produttore.",
        "caption": "Miele di castagno · Fascia e sigillo distesi"
      },
      {
        "src": "assets/images/projects/gran-sasso/marchio.webp",
        "width": 1700,
        "height": 1202,
        "alt": "Quattro versioni dello stesso marchio alternano il contrasto: nero o bordeaux su bianco, bianco su fondo scuro o bordeaux.",
        "caption": "Identità · Il marchio del parco",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/gran-sasso/study-2-2.webp",
        "width": 1800,
        "height": 1013,
        "alt": "Accanto alle frecce marroni per Arsita, il pannello delle regole distingue con cerchi verdi e bordeaux i due gruppi di pittogrammi.",
        "caption": "Visita · Regole e direzioni",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/gran-sasso/miele-vasetti.webp",
        "width": 1626,
        "height": 1215,
        "alt": "Tre vasetti di dimensioni diverse riportano Castagno, Millefiori e Tarassaco al centro della fascia. Una striscia verticale raggiunge ogni coperchio.",
        "caption": "Prodotti locali · I mieli",
        "layout": "half"
      }
    ],
    "a": "#c3a8ff",
    "b": "#2a2a6a",
    "storyTitle": "Un’unica etichetta fa da fascia e da sigillo",
    "story": "Sul vasetto contavano due informazioni diverse: da quale territorio arriva il miele e di quale varietà si tratta. Abbiamo riservato il fronte al marchio del parco e al nome del miele. Da lì abbiamo prolungato la carta fino al coperchio con una linguetta che fa da sigillo, lasciando ai lati i dati del prodotto.",
    "result": "Con il gruppo abbiamo progettato un’identità stagionale per il parco. Il profilo del Gigante che dorme unisce la comunicazione per chi visita il territorio alle proposte di confezionamento dei suoi prodotti locali. Il miele fa parte del lavoro sulle etichette insieme a legumi e cereali.",
    "chapters": [
      {
        "title": "Il nome del miele si trova sempre nello stesso punto",
        "media": [
          {
            "src": "assets/images/projects/gran-sasso/miele-vasetti.webp",
            "width": 1626,
            "height": 1215,
            "alt": "Tre vasetti di dimensioni diverse riportano Castagno, Millefiori e Tarassaco al centro della fascia. Una striscia verticale raggiunge ogni coperchio.",
            "caption": "La stessa etichetta sui mieli del parco"
          }
        ],
        "text": "Dal disegno disteso siamo passati a vasetti di dimensioni diverse. Sulla fascia frontale abbiamo mantenuto costante l’ordine di lettura: prima il parco da cui proviene il miele, poi la varietà che distingue un vasetto dall’altro. Così si possono confrontare anche due formati diversi.",
        "emphasis": "fascia frontale"
      },
      {
        "title": "Un colore per versante per scegliere da dove entrare",
        "media": [
          {
            "src": "assets/images/projects/gran-sasso/study-1-1.webp",
            "width": 1800,
            "height": 1350,
            "alt": "Come si arriva al parco? · Tavola della mappa",
            "caption": "Accessi al parco · Tavola grafica"
          }
        ],
        "text": "Sui prodotti il marchio dice da dove viene il miele. Per chi si prepara a visitare il parco, la prima domanda è da dove arrivare. Abbiamo messo la legenda accanto alla mappa per permettere di confrontare i versanti prima di scegliere un accesso.",
        "emphasis": "legenda accanto alla mappa",
        "featured": true
      },
      {
        "title": "Farsi trovare da lontano, orientare da vicino",
        "media": [
          {
            "src": "assets/images/projects/gran-sasso/1.webp",
            "width": 1078,
            "height": 1500,
            "alt": "Davanti agli alberi, una carta del territorio poggia su due montanti. Una fascia verticale bianca e bordeaux occupa il lato sinistro del pannello.",
            "caption": "La mappa montata all’ingresso"
          }
        ],
        "text": "Lungo il sentiero la mappa si incontra prima da lontano e poi da vicino. Abbiamo usato il riquadro bordeaux per segnalare dove fermarsi e riservato la parte più ampia del pannello a chi si avvicina per scegliere il percorso.",
        "emphasis": "riquadro bordeaux"
      },
      {
        "title": "Indicare dove cominciano i divieti",
        "media": [
          {
            "src": "assets/images/projects/gran-sasso/detail-2.webp",
            "alt": "Zona 1 · Pannello informativo",
            "caption": "Segnaletica di confine · Zona 1",
            "width": 1560,
            "height": 1560,
            "layout": "wide"
          }
        ],
        "text": "Una mappa degli accessi aiuta a scegliere un percorso. Al confine di una zona protetta bisogna poter capire se una regola vale già nel punto in cui ci si trova. Abbiamo quindi tenuto i pittogrammi barrati accanto al perimetro a cui si riferiscono.",
        "emphasis": "pittogrammi barrati"
      },
      {
        "title": "Il verde collega la zona alle attività consentite",
        "media": [
          {
            "src": "assets/images/projects/gran-sasso/detail-3.webp",
            "alt": "Zona 2 · Pannello informativo",
            "caption": "Segnaletica di confine · Zona 2",
            "width": 1560,
            "height": 1560,
            "layout": "wide"
          }
        ],
        "text": "Passando da una zona all’altra cambiano le regole. Abbiamo mantenuto lo stesso modo di consultare il cartello, così chi ha già incontrato il primo può usare i simboli per capire quali attività sono ammesse qui."
      },
      {
        "title": "Inclinare il piano per chi si ferma a leggere",
        "media": [
          {
            "src": "assets/images/projects/gran-sasso/study-2-1.webp",
            "width": 1800,
            "height": 1013,
            "alt": "Due leggii inclinati affiancati nel prato mostrano un paesaggio illustrato e un pannello di testo, entrambi bordati di bordeaux.",
            "caption": "Leggio interpretativo sul percorso"
          }
        ],
        "text": "Nei punti panoramici il progetto prevede leggii di 90 × 60 cm. Le superfici inclinate permettono di consultare le informazioni sul luogo lasciando libera la vista sul paesaggio.",
        "emphasis": "superfici inclinate"
      },
      {
        "title": "Separare le regole dalle indicazioni al bivio",
        "media": [
          {
            "src": "assets/images/projects/gran-sasso/study-2-2.webp",
            "width": 1800,
            "height": 1013,
            "alt": "Accanto alle frecce marroni per Arsita, il pannello delle regole distingue con cerchi verdi e bordeaux i due gruppi di pittogrammi.",
            "caption": "Pannello delle regole e direzioni"
          }
        ],
        "text": "Dopo una sosta, chi riparte ha bisogno di un’indicazione leggibile anche in movimento. Abbiamo tenuto sul pannello le informazioni che richiedono tempo. Alla freccia abbiamo lasciato soltanto ciò che serve per prendere una direzione."
      },
      {
        "title": "Una riga per ogni svolta",
        "text": "Per le frecce abbiamo tenuto il nome della destinazione e i simboli sulla stessa riga. Anche quando più indicazioni condividono il palo, ogni riga si legge fino alla propria punta: chi cammina può collegare il luogo alla svolta da prendere.",
        "emphasis": "il nome della destinazione e i simboli",
        "media": [
          {
            "src": "assets/images/projects/gran-sasso/3.webp",
            "alt": "Tre esempi di segnaletica marrone mostrano frecce singole e gruppi di indicazioni sovrapposte. Il nome Arsita è scritto in bianco.",
            "caption": "Frecce direzionali sul percorso",
            "width": 1760,
            "height": 990,
            "layout": "wide"
          }
        ]
      }
    ],
    "visual": {
      "title": "Il profilo del massiccio diventa il volto del parco",
      "notes": [
        [
          "Una sagoma riconoscibile anche a un colore",
          "Abbiamo verificato il profilo anche in bianco e nero. Se le fenditure restano aperte, il volto si riconosce dalla sola sagoma e il marchio può funzionare anche su un supporto stampato a un colore."
        ],
        [
          "Invertire il contrasto per leggere simbolo e nome",
          "Su un fondo chiaro il bordeaux dà peso al massiccio. Sul campo bordeaux abbiamo lasciato emergere in bianco anche il nome del parco, per mantenere leggibili insieme simbolo e firma."
        ]
      ],
      "colors": [],
      "image": {
        "src": "assets/images/projects/gran-sasso/marchio.webp",
        "width": 1700,
        "height": 1202,
        "alt": "Quattro versioni dello stesso marchio alternano il contrasto: nero o bordeaux su bianco, bianco su fondo scuro o bordeaux.",
        "caption": "Il Gigante che dorme · Varianti del marchio"
      }
    },
    "preview": {
      "src": "assets/images/projects/gran-sasso/gigante.svg",
      "alt": "Il Gigante che dorme nel marchio del parco",
      "background": "#792e48",
      "fit": "contain"
    },
    "emphasis": {
      "d": "rendere leggibile il legame con il territorio",
      "story": "una linguetta che fa da sigillo",
      "result": "un’identità stagionale per il parco"
    },
    "resultStart": 2
  },
  {
    "t": "Timeless with Chupa Chups",
    "k": "art",
    "c": "Direzione artistica",
    "d": "Per Chupa Chups volevo parlare sia a chi ricorda una scena perché ha visto il film, sia a chi la conosce soltanto come meme. Come far ridere persone che partono da ricordi diversi? La battuta doveva funzionare per entrambe e avere un motivo preciso per appartenere a una marca di lecca-lecca.",
    "book": "chupa",
    "slug": "timeless-with-chupa-chups",
    "programs": "Adobe Illustrator, Figma",
    "y": "",
    "media": [
      {
        "src": "assets/images/projects/timeless-with-chupa-chups/detail-3.webp",
        "width": 1581,
        "height": 1185,
        "alt": "Tre manifesti di Timeless with Chupa Chups affissi fianco a fianco",
        "caption": "Timeless · Affissione della campagna"
      },
      {
        "src": "assets/images/projects/timeless-with-chupa-chups/detail-2.webp",
        "alt": "Il manifesto blu divide la scena di Shining in due vignette: sopra compare un lecca-lecca, sotto un volto si affaccia dalla porta socchiusa.",
        "caption": "Shining · Anni Ottanta, cola",
        "width": 1026,
        "height": 1452,
        "layout": "wide"
      },
      {
        "src": "assets/images/projects/timeless-with-chupa-chups/detail-1.webp",
        "alt": "Su fondo giallo e arancione, Batman colpisce una figura di spalle in una scena a fumetti. Un lecca-lecca giallo compare accanto ai personaggi.",
        "caption": "Batman · Limone",
        "width": 1026,
        "height": 1452,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/timeless-with-chupa-chups/detail-2.webp",
        "alt": "Il manifesto blu divide la scena di Shining in due vignette: sopra compare un lecca-lecca, sotto un volto si affaccia dalla porta socchiusa.",
        "caption": "Shining · Cola",
        "width": 1026,
        "height": 1452,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/timeless-with-chupa-chups/study-1-1.webp",
        "width": 1026,
        "height": 1452,
        "alt": "Nella scena sulla prua del Titanic, la figura con le braccia aperte ha un lecca-lecca al posto della testa. Il manifesto è sui toni dell’arancio.",
        "caption": "Titanic · Arancia",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/timeless-with-chupa-chups/study-2-1.webp",
        "width": 1026,
        "height": 1452,
        "alt": "Sul manifesto rosso, tre Spider-Man si indicano a vicenda. Quello a sinistra tiene un lecca-lecca e un fumetto chiede «Who ate the CHUPA CHUPS?».",
        "caption": "Spider-Man · Fragola",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/timeless-with-chupa-chups/inside-out-anguria.webp",
        "width": 1343,
        "height": 1900,
        "alt": "Inside Out 2 · Il manifesto all’anguria",
        "caption": "Inside Out 2 · Anguria",
        "layout": "half"
      }
    ],
    "a": "#b6f36f",
    "b": "#c8321a",
    "storyTitle": "Il lecca-lecca cambia il genere della scena",
    "story": "Il punto di partenza è un gesto che si riconosce anche fuori dal film. Nella scena della porta di Shining, il lecca-lecca gigante trasforma la tensione in una battuta sulla voglia di dolce. Le due vignette separano il gesto dalla reazione.",
    "result": "Con Timeless ho costruito una serie in cui il prodotto fa scattare la battuta. Il ricordo della scena dà al pubblico un’aspettativa precisa e il Chupa Chups la cambia. Questo meccanismo tiene insieme cinque epoche anche quando si incontra un solo manifesto per strada o una sola scena nel feed.",
    "preview": {
      "src": "assets/images/projects/timeless-with-chupa-chups/detail-3.webp",
      "alt": "Tre manifesti della campagna Chupa Chups affissi insieme",
      "background": "#302725"
    },
    "chapters": [
      {
        "title": "Ridisegnare il cinema per tenere insieme cinque epoche",
        "text": "Nei fotomontaggi bastava cambiare il personaggio sulla prua perché la scena assumesse un altro senso. Nel passaggio al disegno ho conservato la posa a braccia aperte: è l’indizio che permette di riconoscere il film anche quando l’abbraccio è tutto per il gusto preferito.",
        "media": [
          {
            "src": "assets/images/projects/timeless-with-chupa-chups/study-1-1.webp",
            "width": 1026,
            "height": 1452,
            "alt": "Nella scena sulla prua del Titanic, la figura con le braccia aperte ha un lecca-lecca al posto della testa. Il manifesto è sui toni dell’arancio.",
            "caption": "Titanic · Anni Novanta, arancia"
          }
        ],
        "emphasis": "posa a braccia aperte"
      },
      {
        "title": "Costruire la battuta a partire dal gesto",
        "text": "Nello schizzo di Spider-Man abbiamo tre personaggi che si indicano a vicenda. Lo studio verifica la distanza tra le figure e colloca il lecca-lecca dove conducono le mani. La domanda su chi l’abbia mangiato dà un nuovo motivo al loro scambio di accuse.",
        "media": [
          {
            "src": "assets/images/projects/timeless-with-chupa-chups/study-2-1.webp",
            "width": 1026,
            "height": 1452,
            "alt": "Sul manifesto rosso, tre Spider-Man si indicano a vicenda. Quello a sinistra tiene un lecca-lecca e un fumetto chiede «Who ate the CHUPA CHUPS?».",
            "caption": "Spider-Man · Anni Duemila, fragola"
          }
        ],
        "featured": true
      },
      {
        "title": "Chiudere la serie con una notifica",
        "text": "Le accuse di Spider-Man funzionano come uno scambio di battute. Per l’ultimo episodio mi serviva una frase che si potesse leggere tutta d’un fiato. «New emotion unlocked» prende in prestito il tono del telefono e dà al gusto anguria un posto tra le emozioni del film.",
        "media": [
          {
            "src": "assets/images/projects/timeless-with-chupa-chups/inside-out-anguria.webp",
            "width": 1343,
            "height": 1900,
            "alt": "Inside Out 2 · Il manifesto all’anguria",
            "caption": "Inside Out 2 · Tavola di campagna"
          }
        ]
      }
    ],
    "visual": {
      "title": "Far entrare il gusto nella scena del film",
      "notes": [
        [
          "Dal ricordo di un film al linguaggio dei meme",
          "Chi ha visto Batman in televisione e chi ha incontrato lo schiaffo di Batman in un meme possono riconoscere lo stesso gesto. È da questa sovrapposizione che nasce Timeless. Ho riscritto lo scambio come una breve chat sul desiderio di un altro Chupa Chups."
        ],
        [
          "Un gusto per ogni epoca",
          "Ho abbinato ogni decennio a un gusto e ho usato il suo colore per unire il disegno al collage di fondo. Il giallo limone tiene insieme Batman e le copertine a fumetti degli anni Sessanta. Anche da lontano il colore distingue questo episodio dagli altri quattro."
        ]
      ],
      "colors": [],
      "image": {
        "src": "assets/images/projects/timeless-with-chupa-chups/detail-1.webp",
        "alt": "Su fondo giallo e arancione, Batman colpisce una figura di spalle in una scena a fumetti. Un lecca-lecca giallo compare accanto ai personaggi.",
        "caption": "Batman · Anni Sessanta, limone",
        "width": 1026,
        "height": 1452,
        "layout": "wide"
      }
    },
    "emphasis": {
      "d": "far ridere persone che partono da ricordi diversi",
      "story": "il gesto dalla reazione",
      "result": "una serie in cui il prodotto fa scattare la battuta"
    },
    "resultStart": 2
  },
  {
    "t": "Il Piccolo Principe",
    "k": "art",
    "c": "Direzione artistica",
    "d": "Per i 125 anni dalla nascita di Saint-Exupéry, la nostra campagna accademica per Lindor si rivolgeva agli adulti. Volevamo invitarli a riconoscere qualcosa di sé nei personaggi del Piccolo Principe. Come far convivere lo sguardo curioso del bambino sui desideri degli adulti e il piccolo piacere quotidiano a cui si associa una pralina?",
    "book": "principito",
    "slug": "il-piccolo-principe",
    "programs": "Adobe Illustrator, Adobe Photoshop",
    "y": "",
    "media": [
      {
        "src": "assets/images/projects/il-piccolo-principe/manifesti-in-cornice.webp",
        "width": 1600,
        "height": 960,
        "alt": "I manifesti del Lampionaio, del Vanitoso e del Geografo affiancati in cornice",
        "caption": "Lindor × Il Piccolo Principe · Tre manifesti della serie"
      },
      {
        "src": "assets/images/projects/il-piccolo-principe/detail-1.webp",
        "alt": "Lampionaio · La pralina sul set",
        "caption": "Lampionaio · Dettaglio della pralina",
        "width": 1800,
        "height": 1200,
        "layout": "wide"
      },
      {
        "src": "assets/images/projects/il-piccolo-principe/study-2-1.webp",
        "width": 1110,
        "height": 1560,
        "alt": "Reinado clásico · Manifesto del Re",
        "caption": "Re · Cioccolato al latte",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/il-piccolo-principe/vanitoso.webp",
        "alt": "Il Vanitoso · Il pianeta rosa e la pralina alla fragola",
        "caption": "Vanitoso · Fragola",
        "width": 1067,
        "height": 1500,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/il-piccolo-principe/uomo-affari.webp",
        "width": 1109,
        "height": 1560,
        "alt": "Il manifesto dell’uomo d’affari con la pralina fondente",
        "caption": "Uomo d’affari · Fondente 70%",
        "layout": "half"
      },
      {
        "src": "assets/images/projects/il-piccolo-principe/detail-3.webp",
        "alt": "Il manifesto del Lampionaio",
        "caption": "Lampionaio · Nocciola",
        "width": 1110,
        "height": 1560,
        "layout": "half"
      },
      {
        "src": "assets/images/projects/il-piccolo-principe/study-1-2.webp",
        "width": 1110,
        "height": 1560,
        "alt": "Mundo a bocados · Manifesto",
        "caption": "Geografo · Latte e cocco",
        "layout": "half"
      }
    ],
    "a": "#7cf5c9",
    "b": "#1a5ee0",
    "storyTitle": "Perché Lindor?",
    "story": "Nella ricerca abbiamo associato Lindor a un piccolo lusso quotidiano, una tentazione familiare attraverso cui leggere i desideri degli adulti. La confezione evoca il gesto del regalo. Forma, incarto e marchio tengono insieme i cinque mondi anche quando cambia il gusto.",
    "result": "Nella nostra campagna accademica per Lindor, la stessa pralina assume cinque ruoli diversi. A darle significato è il mondo di carta che le abbiamo costruito intorno. Visti insieme, i manifesti diventano cinque ritratti degli adulti del Piccolo Principe: di ciascuno si intuisce ciò a cui tiene dal posto che il cioccolatino occupa nel suo pianeta.",
    "preview": {
      "src": "assets/images/projects/il-piccolo-principe/detail-3.webp",
      "alt": "Tre manifesti incorniciati su una parete chiara: il Lampionaio, il Vanitoso e il Geografo",
      "companions": [
        "assets/images/projects/il-piccolo-principe/vanitoso.webp",
        "assets/images/projects/il-piccolo-principe/study-1-2.webp"
      ],
      "background": "#37220c",
      "fit": "framed"
    },
    "chapters": [
      {
        "title": "La corona del Re trasforma il cioccolato in potere",
        "text": "Nel primo mondo abbiamo dato alla pralina al latte il posto che in un ritratto regale spetterebbe al sovrano. La corona stabilisce quel ruolo già sul set. Per portare la stessa solennità nel manifesto, abbiamo ripreso intorno alla fotografia il rosso e l’oro dell’incarto.",
        "emphasis": "corona",
        "media": [
          {
            "src": "assets/images/projects/il-piccolo-principe/2.webp",
            "width": 1760,
            "height": 1173,
            "alt": "Una piccola corona dorata poggia sopra i cartoncini rossi e oro. Al centro dei ritagli concentrici si vede la pralina nell’incarto rosso.",
            "caption": "Il Re · Fotografia del set",
            "layout": "half"
          },
          {
            "src": "assets/images/projects/il-piccolo-principe/study-2-1.webp",
            "width": 1110,
            "height": 1560,
            "alt": "Reinado clásico · Manifesto del Re",
            "caption": "Il Re · Manifesto finale",
            "layout": "half"
          }
        ]
      },
      {
        "title": "Gli specchi del Vanitoso mettono in scena l’apparenza",
        "text": "Nel mondo del Vanitoso, specchi, perle e nastri alludono al bisogno di ammirazione. Il rosa lega la scenografia alla pralina alla fragola e l’argento dei riflessi richiama l’attenzione sul prodotto.",
        "emphasis": "specchi, perle e nastri",
        "media": [
          {
            "src": "assets/images/projects/il-piccolo-principe/set-vanitoso.webp",
            "width": 1800,
            "height": 1200,
            "alt": "Nel set rosa, un’apertura rotonda incornicia la pralina tra specchietti, nastri arricciati e un filo di perle.",
            "caption": "Il Vanitoso · Fotografia del set",
            "layout": "half"
          },
          {
            "src": "assets/images/projects/il-piccolo-principe/vanitoso.webp",
            "alt": "Il Vanitoso · Il pianeta rosa e la pralina alla fragola",
            "caption": "Il Vanitoso · Manifesto finale",
            "width": 1067,
            "height": 1500,
            "layout": "half"
          }
        ]
      },
      {
        "title": "L’uomo d’affari conta le stelle come in un registro",
        "text": "Dopo i riflessi e gli ornamenti del Vanitoso, abbiamo ridotto il pianeta a forme rigide e toni scuri. Costruirlo come un registro contabile ci ha permesso di raccontare il desiderio di possesso attraverso l’ordine imposto alle stelle attorno alla pralina fondente.",
        "emphasis": "un registro contabile",
        "media": [
          {
            "src": "assets/images/projects/il-piccolo-principe/set-uomo-affari.webp",
            "width": 1800,
            "height": 1200,
            "alt": "Un’apertura circolare chiara spicca sul fondo nero. Al centro c’è la pralina, circondata da stelle scure e file di piccole sfere lucide.",
            "caption": "L’uomo d’affari · Fotografia del set",
            "layout": "half"
          },
          {
            "src": "assets/images/projects/il-piccolo-principe/uomo-affari.webp",
            "width": 1109,
            "height": 1560,
            "alt": "Il manifesto dell’uomo d’affari con la pralina fondente",
            "caption": "L’uomo d’affari · Manifesto finale",
            "layout": "half"
          }
        ]
      },
      {
        "title": "La pralina dà luce alla lanterna del Lampionaio",
        "text": "Il gesto quotidiano del Lampionaio è accendere e spegnere il lume. Nel set, il giallo e l’illuminazione calda collegano questa dedizione al piacere quotidiano del Lindor alla nocciola. La pralina diventa la luce della lanterna.",
        "emphasis": "la luce della lanterna",
        "media": [
          {
            "src": "assets/images/projects/il-piccolo-principe/pianeta-lampionaio.webp",
            "width": 2000,
            "height": 1333,
            "alt": "Una lanterna di cartoncino pende al centro del cerchio illuminato. Dove ci si aspetta la fiamma compare la pralina dorata.",
            "caption": "Il Lampionaio · Fotografia del set",
            "layout": "half"
          },
          {
            "src": "assets/images/projects/il-piccolo-principe/detail-3.webp",
            "alt": "Il manifesto del Lampionaio",
            "caption": "Il Lampionaio · Manifesto finale",
            "width": 1110,
            "height": 1560,
            "layout": "half"
          }
        ]
      },
      {
        "title": "La pralina fa da perno alla bussola del Geografo",
        "text": "Per l’ultimo pianeta cercavamo uno strumento che raccontasse il Geografo anche senza mostrarlo. La rosa dei venti ci offriva sia un riferimento alla cartografia sia una composizione per il set: seguendo le punte verso il centro, lo sguardo arriva alla pralina.",
        "emphasis": "rosa dei venti",
        "media": [
          {
            "src": "assets/images/projects/il-piccolo-principe/study-1-1.webp",
            "width": 1800,
            "height": 1200,
            "alt": "Quattro punte di cartoncino formano una rosa dei venti sul fondo azzurro. La pralina nell’incarto turchese ne occupa il centro.",
            "caption": "Il Geografo · Fotografia del set",
            "layout": "half"
          },
          {
            "src": "assets/images/projects/il-piccolo-principe/study-1-2.webp",
            "width": 1110,
            "height": 1560,
            "alt": "Mundo a bocados · Manifesto",
            "caption": "Il Geografo · Manifesto finale",
            "layout": "half"
          }
        ]
      }
    ],
    "visual": {
      "title": "Strati di carta per dare profondità ai pianeti",
      "notes": [
        [
          "Distanziare i cartoncini per costruire i piani",
          "Abbiamo ritagliato a mano le sagome nel cartoncino e le abbiamo disposte sul banco, su più piani attorno alla pralina. Per ogni manifesto abbiamo regolato la distanza tra gli strati e fotografato il set con la macchina fotografica."
        ],
        [
          "Lasciare entrare la luce per separare le sagome",
          "Lo spazio fra i fogli serve anche alla luce. Le ombre che cadono sul piano sottostante staccano una sagoma dall’altra, così il bordo di ciascun ritaglio rimane leggibile nella fotografia."
        ]
      ],
      "colors": [],
      "image": {
        "src": "assets/images/projects/il-piccolo-principe/3.webp",
        "alt": "Visto di lato, il set rivela i sostegni tra i fogli di cartoncino. Attraverso l’apertura circolare del primo foglio si intravedono le sagome sottostanti.",
        "caption": "Costruzione del set · Vista laterale",
        "width": 1760,
        "height": 1173,
        "layout": "wide"
      }
    },
    "emphasis": {
      "d": "riconoscere qualcosa di sé nei personaggi del Piccolo Principe",
      "story": "piccolo lusso quotidiano",
      "result": "la stessa pralina assume cinque ruoli diversi"
    },
    "resultStart": 2
  }
];
  // Gli ID sono stabili. Non si memorizzano ricerche senza risultato.
  const domById = new Map();
  const $ = selector => {
    if (!/^#[\w-]+$/.test(selector)) return document.querySelector(selector);
    const id = selector.slice(1), cached = domById.get(id);
    if (cached && cached.isConnected) return cached;
    const element = document.getElementById(id);
    if (element) domById.set(id, element);
    return element;
  };
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  let reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileBand = matchMedia('(max-width:760px), (hover:none)');
  const hoverInput = matchMedia('(hover: hover) and (pointer: fine)');
  let touch = !hoverInput.matches;
  hoverInput.addEventListener('change', () => {
    touch = !hoverInput.matches;
    $('#prev').classList.remove('on');
    act = false;
    document.querySelectorAll('.fc > .mv').forEach(f => {
      f.classList.remove('mv');
      ['--rx', '--ry', '--px', '--py'].forEach(v => f.style.removeProperty(v));
    });
  });
  const rl = $('#rl'), rc = rl.getContext('2d');
  let TOT = 0, RW = 64, RH = 400, RDPR = 1, SITE_READY = false;
  // Nome
  const h1 = $('#name'), letters = [], words = [];
  NAME.split(' ').forEach(wd => {
    const w = document.createElement('span');
    w.className = 'w';
    w.setAttribute('aria-hidden', 'true');
    [...wd].forEach(ch => {
      const l = document.createElement('span');
      l.className = 'l';
      l.textContent = ch;
      l.style.setProperty('--i', letters.length);
      w.appendChild(l);
      letters.push({
        el: l, a: 200, b: 75
      })
    });
    h1.appendChild(w);
    words.push(w)
  });
  function startSite() {
    document.body.classList.add('loaded');
    setTimeout(() => h1.classList.add('free'), 1100 + letters.length * 55)
  }
  // Manifesto
  const mt = $('#mt'), mw = [];
  const manifesto = mt.textContent;
  mt.dataset.i18nAnimated = '';
  function renderManifesto() {
    mw.length = 0;
    mt.textContent = '';
    tr(manifesto).split(' ').forEach(x => {
    const s = document.createElement('span');
    s.textContent = x;
    mw.push(s)
    });
    mw.forEach(s => mt.appendChild(s));
  }
  renderManifesto();
  // Progetti
  const track = $('#track'), cards = [];
  function previewArt(cover, lazy = false) {
    const art = document.createElement('div');
    art.className = 'preview-art';
    art.style.setProperty('--preview-bg', cover.artBackground || cover.background || '#211e28');
    if (cover.fit === 'contain') art.classList.add('preview-contain');
    if (cover.fit === 'framed') art.classList.add('preview-framed');
    const sources = [cover.src, ...(cover.companions || [])];
    if (sources.length > 1 && cover.fit !== 'framed') art.classList.add('preview-series');
    for (const src of sources) {
      const img = document.createElement('img');
      img.alt = '';
      img.loading = lazy ? 'lazy' : 'eager';
      img.src = src;
      art.appendChild(img);
    }
    return art;
  }
  PROJECTS.forEach((p, i) => {
    const c = document.createElement('a');
    c.className = 'card';
    c.href = 'progetto-' + p.slug + '.html';
    c.style.setProperty('--a', p.a);
    c.style.setProperty('--b', p.b);
    projectTheme(c, p);
    const preview = p.preview || p.media[0];
    c.innerHTML = `<div class="shape s${PROJECT_SHAPES[i % PROJECT_SHAPES.length]}"></div><div class="ct"><h3>${p.t}</h3><p><span>${p.c}</span><span>${p.y}</span></p></div>`;
    if (preview?.src) {
      c.style.setProperty('--preview-bg', preview.background || '#211e28');
      c.prepend(previewArt(preview, true));
    }
    track.appendChild(c);
    cards.push({
      el: c, sh: c.querySelector('.shape'), ct: c.querySelector('.ct')
    })
  });
  let page = 'home';
  // Misure
  const M = {
  };
  let secs = [...document.querySelectorAll('#p-home>section, #contatti')];
  let vh, vw, tw, maxScroll;
  function measure() {
    vh = innerHeight;
    vw = innerWidth;
    document.documentElement.style.setProperty('--header-height', Math.ceil($('header').getBoundingClientRect().height) + 'px');
    if (page === 'home') {
      tw = track.scrollWidth;
      $('.proj').style.height = (tw - vw + vh) + 'px'
    }
    secs.forEach(s => {
      const r = s.getBoundingClientRect();
      s._t = r.top + scrollY;
      s._h = r.height
    });
    maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    M.hero = $('.hero');
    M.man = $('.man');
    M.proj = $('.proj');
    M.about = $('.about');
    M.contact = $('.contact');
    rulerSize()
  }
  // Raggruppa resize, load e caricamento font nello stesso aggiornamento.
  let measureRequest = 0;
  function scheduleMeasure() {
    if (measureRequest) return;
    measureRequest = requestAnimationFrame(() => {
      measureRequest = 0;
      measure();
    });
  }
  measure();
  addEventListener('resize', scheduleMeasure);
  addEventListener('load', scheduleMeasure);
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(scheduleMeasure);
    document.querySelectorAll('header,.pg,.site-footer').forEach(el => observer.observe(el));
  }
  document.fonts && document.fonts.ready.then(scheduleMeasure);
  const stickP = s => clamp((sy - s._t) / (s._h - vh));
  // Input
  let mx = -999, my = -999, act = false, cx = 0, cy = 0;
  addEventListener('pointermove', e => {
    if (touch || e.pointerType === 'touch') {
      act = false;
      return;
    }
    mx = e.clientX;
    my = e.clientY;
    act = true
  });
  document.addEventListener('pointerleave', () => act = false);
  const cur = $('#cur');
  document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.card,.prow,.fc,label')));
  // Loop
  let sy = scrollY, last = scrollY, x1 = 0, curBg = '';
  let orbEntry = 0, orbProgress = 0, orbLastTime = null;
  const hs = $('#hs'), r1 = $('#r1'), pb = $('#pb'), orb = $('#orb'), big = $('#big'), band = $('#band');
  let bandTouched = false, bandResumeAt = 0, bandLastFrame = 0, bandRemainder = 0;
  r1.addEventListener('touchstart', () => { bandTouched = true; }, {passive:true});
  function releaseBand(event) {
    bandTouched = event.touches.length > 0;
    bandResumeAt = performance.now() + 1200;
  }
  r1.addEventListener('touchend', releaseBand, {passive:true});
  r1.addEventListener('touchcancel', releaseBand, {passive:true});
  mobileBand.addEventListener('change', () => { r1.scrollLeft = 0; });

  function scrollMobileBand(t, dy) {
    const elapsed = Math.min(t - bandLastFrame, 50);
    bandLastFrame = t;
    if (reduce || bandTouched || t < bandResumeAt || sy + vh < band._t || sy > band._t + band._h) return;
    const period = r1.firstElementChild.firstElementChild.getBoundingClientRect().width;
    if (!period) return;
    const distance = elapsed * .075 + Math.min(Math.abs(dy), 120) * .4 + bandRemainder;
    const step = Math.floor(distance);
    bandRemainder = distance - step;
    if (step) r1.scrollLeft = (r1.scrollLeft + step) % period;
  }
  const aboutCopy = $('.about-intro-copy');
  let lastPalette = '';
  function channels(hex) {
    return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  }
  function luminance(rgb) {
    const linear = rgb.map(channel => {
      const v = channel / 255;
      return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
    });
    return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
  }
  function blendPalette(from, to, amount) {
    if (!amount) return from;
    if (amount === 1) return to;
    const a = channels(from.bg), b = channels(to.bg);
    const rgb = a.map((v, i) => Math.round(v + (b[i] - v) * amount));
    const light = luminance(rgb);
    const contrast = fg => {
      const ink = luminance(channels(fg));
      return (Math.max(light, ink) + .05) / (Math.min(light, ink) + .05);
    };
    let fg = contrast(from.fg) >= contrast(to.fg) ? from.fg : to.fg;
    if (contrast(fg) < 4.5) fg = light > .179 ? '#000000' : '#ffffff';
    return {bg:'rgb(' + rgb.join(',') + ')', fg};
  }
  function updateScrollPalette(y) {
    if (!secs.length) return;
    // Alle estremità anche una sezione più corta di mezza finestra raggiunge il suo colore.
    const half = vh / 2;
    const mid = y + half + Math.max(0, half - (maxScroll - y)) - Math.max(0, half - y);
    let from = secs[0], to = from, amount = 0;
    for (let i = 1; i < secs.length; i++) {
      const next = secs[i];
      const radius = reduce ? 0 : Math.min(vh * .4, from._h / 2, next._h / 2);
      if (mid < next._t - radius) break;
      if (radius && mid < next._t + radius) {
        to = next;
        amount = (mid - next._t + radius) / (2 * radius);
        break;
      }
      from = to = next;
    }
    const key = [from.dataset.bg, from.dataset.fg, to.dataset.bg, to.dataset.fg, amount].join('/');
    if (key === lastPalette) return;
    lastPalette = key;
    curBg = amount < .5 ? from.dataset.bg : to.dataset.bg;
    const light = blendPalette(from.dataset, to.dataset, amount);
    const dark = blendPalette(darkPair(from.dataset.bg), darkPair(to.dataset.bg), amount);
    const style = document.body.style;
    style.setProperty('--bg', light.bg);
    style.setProperty('--fg', light.fg);
    style.setProperty('--dark-section-bg', dark.bg);
    style.setProperty('--dark-section-fg', dark.fg);
  }
  function frame(t) {
    const y = scrollY, dy = y - last;
    last = y;
    sy += (y - sy) * (reduce ? 1: .085);
    const vel = y - sy;
    try {
      drawRuler()
    } catch (_) {
    }
    if (page === 'lab') {
      try {
        labDraw(t);
        labHole()
      } catch (_) {
      }
    }
    updateScrollPalette(y);
    drawLabIcons();
    if (page === 'home') {
      // hero: le due parole si aprono, le lettere si accendono
      const hp = reduce ? 0 : stickP(M.hero);
      words.forEach((w, i) => {
        const d = i % 2 ? 1: -1;
        w.style.transform = `translateX(${d*hp*46}vw) scale(${1+hp*.3})`
      });
      hs.style.opacity = 1 - clamp((hp - .65) / .35);
      letters.forEach((o, i) => {
        let k;
        if (reduce) k = .3;
        else if (act && !touch) {
          const r = o.el.getBoundingClientRect();
          k = clamp(1 - Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2)) / (vw * .22))
        } else k = reduce ? .3: (Math.sin(t / 900 - i * .6) + 1) / 2 * .85;
        k = clamp(k + hp * .9);
        o.a += (200 + k * 600 - o.a) * (reduce ? 1 : .12);
        o.b += (75 + k * 25 - o.b) * (reduce ? 1 : .12);
        o.el.style.fontVariationSettings = `'wght' ${o.a|0},'wdth' ${o.b.toFixed(1)}`
      });
      // manifesto: parola per parola
      const mp = stickP(M.man), n = mw.length;
      mw.forEach((w, i) => {
        w.style.opacity = reduce ? 1 : .14 + .86 * clamp((mp * 1.25 - i / n) * 9)
      });
      // fascia scorrevole, guidata dalla velocità di scroll
      if (!reduce && !mobileBand.matches) {
        const sp = 1.4 + dy * .5;
        const w1 = r1.firstElementChild.scrollWidth / 2;
        if (w1 > 0) {
          x1 = (((x1 - sp) % w1) - w1) % w1;
          r1.style.transform = `translateX(${x1}px)`;
        }
        band.style.transform = `skewY(${clamp(vel*.03,-6,6)}deg)`
      } else {
        r1.style.transform = '';
        band.style.transform = '';
        if (mobileBand.matches) scrollMobileBand(t, dy);
      }
      // progetti: scroll orizzontale con parallasse
      const pp = stickP(M.proj), dist = tw - vw;
      track.style.transform = `translateX(${-pp*dist}px)`;
      pb.style.transform = `scaleX(${pp})`;
      cards.forEach(c => {
        const e = c.el, d = clamp((e.offsetLeft + e.offsetWidth / 2 - pp * dist - vw / 2) / vw, -1.2, 1.2);
        e.style.transform = reduce ? '' : `scale(${1-Math.min(Math.abs(d),1)*.1})`;
        c.sh.style.transform = reduce ? '' : `translate(${d*-28}%,${d*14}%) rotate(${d*90}deg)`;
        c.ct.style.transform = reduce ? '' : `translateX(${d*-14}%)`
      });
      // chi sono: ingresso graduale del cerchio e parallasse
      const ab = M.about, ap = clamp((sy + vh - ab._t) / (ab._h + vh));
      const orbTarget = clamp((y + vh - ab._t) / (vh * 1.2));
      const orbDelta = orbLastTime === null ? 0 : Math.min(t - orbLastTime, 64);
      orbLastTime = t;
      const orbBlend = 1 - Math.exp(-orbDelta / 700);
      orbEntry += (orbTarget - orbEntry) * orbBlend;
      orbProgress += (ap - orbProgress) * orbBlend;
      const orbEase = orbEntry * orbEntry * (3 - 2 * orbEntry);
      orb.style.opacity = reduce ? '1' : `${orbEase}`;
      orb.style.transform = reduce ? '' : `translateY(${48 * (1 - orbEase) - 40 * orbProgress}px)`;
      aboutCopy.style.setProperty('--about-copy-y', `${reduce ? 0 : 24 * (1 - orbEase)}px`);
      fcs.forEach((c, i) => {
        const k = reduce ? 1: clamp((vh * .98 - c.getBoundingClientRect().top + (i % 3) * .05 * vh) / (vh * .3));
        c.style.opacity = k;
        c.style.transform = k < 1 ? `translateY(${(1-k)*90}px) rotate(${(1-k)*(i%2?5:-5)}deg)`: ''
      });

    } else if (page === 'progetti') projFrame(t, vel);
    else if (page === 'chi-sono') aboutFrame(t, vel);
    // contatti: il titolo si compone
    const cp = clamp((sy + vh - M.contact._t) / (vh * 1.1));
    big.style.letterSpacing = reduce ? '-.04em' : `${(1-cp)*.35-.04}em`;
    big.style.opacity = reduce ? 1 : .2 + cp * .8;
    if (sy + vh > M.contact._t) mailFrame(t);
    // cursore
    cx += (mx - cx) * .35;
    cy += (my - cy) * .35;
    cur.style.transform = `translate(${cx}px,${cy}px)`;
    requestAnimationFrame(frame)
  }

  // ====== Pagine, transizioni, progetti, chi sono ======
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function mk(el, text) {
    text = tr(text);
    el.dataset.i18nAnimated = '';
    const arr = [];
    let n = 0;
    el.textContent = '';
    el.setAttribute('aria-label', text);
    text.split(' ').forEach(w => {
      const s = document.createElement('span');
      s.className = 'pw';
      s.setAttribute('aria-hidden', 'true');
      [...w].forEach(ch => {
        const l = document.createElement('span');
        l.className = 'l2';
        l.textContent = ch;
        l.style.setProperty('--i', n++);
        s.appendChild(l);
        arr.push({
          el: l, a: 200, b: 75
        })
      });
      el.appendChild(s)
    });
    return arr
  }
  function pump(arr, t, boost = 0) {
    arr.forEach((o, i) => {
      let k;
      if (reduce) k = .3;
      else if (act && !touch) {
        const r = o.el.getBoundingClientRect();
        k = clamp(1 - Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2)) / (vw * .22))
      } else k = reduce ? .3: (Math.sin(t / 900 - i * .6) + 1) / 2 * .7;
      k = clamp(k + (reduce ? 0 : boost));
      o.a += (200 + k * 600 - o.a) * (reduce ? 1 : .12);
      o.b += (75 + k * 25 - o.b) * (reduce ? 1 : .12);
      o.el.style.fontVariationSettings = `'wght' ${o.a|0},'wdth' ${o.b.toFixed(1)}`
    })
  }
  const pt = mk($('#pt'), 'Progetti'), at = mk($('#at'), 'Ciao, sono ' + NAME.split(' ')[0] + '.');
  const plist = $('#plist'), prev = $('#prev'), rows = [];
  let px = 0, py = 0, eggN = 0, eggT = 0;
  PROJECTS.forEach(p => {
    const b = document.createElement('a');
    b.className = 'prow';
    b.href = 'progetto-' + p.slug + '.html';
    b.dataset.k = p.k;
    b.innerHTML = `<span class="rt">${p.t}</span><span class="rm">${p.c}${p.y ? ', ' + p.y : ''}</span>`;
    plist.appendChild(b);
    rows.push(b);
    b.addEventListener('pointerenter', e => {
      if (touch || e.pointerType === 'touch') return;
      prev.classList.remove('on');
      const cover = p.preview || p.media[0];
      const hasImage = !!cover?.src;
      const oldArt = prev.querySelector('.preview-art');
      if (oldArt) oldArt.remove();
      $('#prevplaceholder').hidden = hasImage;
      $('#prevtitle').textContent = p.t;
      if (hasImage) prev.prepend(previewArt(cover));
      prev.classList.add('on')
    });
    b.addEventListener('pointerleave', () => prev.classList.remove('on'));
  });
  const chips = [...document.querySelectorAll('.chips button')];
  chips.forEach(x => x.setAttribute('aria-pressed', x.classList.contains('on')));
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => {
      x.classList.toggle('on', x === c);
      x.setAttribute('aria-pressed', x === c)
    });
    let n = 0;
    rows.forEach(r => {
      const off = c.dataset.f !== 'all' && r.dataset.k !== c.dataset.f;
      r.classList.toggle('off', off);
      r.inert = off;
      if (!off) n++
    });
    say(n + (n === 1 ? ' progetto': ' progetti') + ' mostrati')
  }));
  function projFrame(t) {
    pump(pt, t);
    rows.forEach(r => {
      const b = r.getBoundingClientRect(), k = reduce ? .5 : clamp(1 - Math.abs(b.top + b.height / 2 - vh / 2) / (vh / 2));
      r.firstElementChild.style.fontVariationSettings = `'wght' ${(250+k*550)|0},'wdth' ${(75+k*25)|0}`
    });
    px += (mx - px) * (reduce ? 1 : .12);
    py += (my - py) * (reduce ? 1 : .12);
    prev.style.transform = `translate(${px+40}px,${py}px) translate(-50%,-50%) rotate(${reduce ? 0 : clamp((mx-px)*.06,-14,14)}deg)`;
  }
  const SC = [...document.querySelectorAll('.sc')], TR = [...document.querySelectorAll('.tr')], face = $('#face'), eyes = [...document.querySelectorAll('.eye')],
  mouth = $('.mouth');
  let touchLookUntil = 0;
  let touchX = 0, touchY = 0;
  function followFinger(event) {
    if (reduce || !event.touches.length) return;
    touchX = event.touches[0].clientX;
    touchY = event.touches[0].clientY;
    touchLookUntil = performance.now() + 1200;
  }
  for (const type of ['touchstart', 'touchmove']) {
    face.closest('.ah').addEventListener(type, followFinger, {passive:true});
  }
  function aboutFrame(t, vel) {
    pump(at, t);
    const finger = touch && !reduce && t < touchLookUntil;
    const fr = face.getBoundingClientRect(), fx = fr.left + fr.width / 2, fy = fr.top + fr.height / 2;
    const tx = finger ? touchX : act ? mx : fx + Math.cos(t / 1050) * fr.width;
    const ty = finger ? touchY : act ? my : fy + Math.sin(t / 1550) * fr.height * .65;
    eyes.forEach(e => {
      const r = e.getBoundingClientRect(), a = Math.atan2(ty - (r.top + r.height / 2), tx - (r.left + r.width / 2)), d = r.width * .25;
      e.firstElementChild.style.transform = reduce ? '' : `translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px)`;
    });
    if (reduce) face.style.transform = '';
    else if (touch) face.style.transform = `translate(${Math.sin(t/1100)*14}px,${Math.cos(t/850)*10}px) rotate(${Math.sin(t/1100)*10}deg)`;
    else face.style.transform = `translateY(${Math.sin(t/900)*8}px) rotate(${clamp(sy/vh)*35}deg)`;
    mouth.style.height = (reduce ? 6 : 6 + clamp(Math.abs(vel) * .12, 0, 26)) + '%';
    SC.forEach((c, i) => {
      const nx = SC[i + 1];
      if (!nx) return;
      const k = clamp(1 - (nx.getBoundingClientRect().top - (vh * .12 + (i + 1) * 26)) / (vh * .55));
      c.style.transform = reduce ? '' : `scale(${1-k*.07})`;
      c.style.filter = reduce ? '' : `brightness(${1-k*.25})`
    });
    TR.forEach(r => {
      const year = r.firstElementChild;
      const progress = reduce ? 1 : clamp((vh * .85 - r.getBoundingClientRect().top) / (vh * .4));
      year.style.setProperty('--p', progress * 100 + '%');
      // Il colore pieno copre anche i bordi dei glifi oltre la larghezza del background.
      year.classList.toggle('is-filled', progress === 1)
    })
  }
  // card "Cosa faccio": inclinazione 3D + parallasse della forma
  const fcs = [...document.querySelectorAll('.fc')];
  fcs.forEach(c => {
    const f = c.firstElementChild;
    c.addEventListener('pointermove', e => {
      if (touch || reduce || e.pointerType === 'touch') return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      f.classList.add('mv');
      f.style.setProperty('--rx', (-y * 9).toFixed(2) + 'deg');
      f.style.setProperty('--ry', (x * 11).toFixed(2) + 'deg');
      f.style.setProperty('--px', x.toFixed(2));
      f.style.setProperty('--py', y.toFixed(2))
    });
    c.addEventListener('pointerleave', () => {
      f.classList.remove('mv');
      ['--rx', '--ry', '--px', '--py'].forEach(v => f.style.removeProperty(v))
    })
  });
  // contatti: email gigante che reagisce al cursore, copia con scoppio di forme
  const MAIL = 'corinasina.design@gmail.com', mailB = $('#mail'), hint = $('#hint'), ML = [];
  const HINT0 = 'Tocca l\u2019indirizzo per copiarlo.';
  mailB.hidden = !MAIL;
  hint.innerHTML = HINT0;
  [...MAIL].forEach(ch => {
    const l = document.createElement('span');
    l.className = 'ml';
    l.textContent = ch;
    mailB.firstElementChild.appendChild(l);
    ML.push({
      el: l, a: 300, b: 75
    })
  });
  function mailFrame(t) {
    ML.forEach((o, i) => {
      let k;
      if (reduce) k = .2;
      else if (act && !touch) {
        const r = o.el.getBoundingClientRect();
        k = clamp(1 - Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2)) / (vw * .16))
      } else k = reduce ? .2: (Math.sin(t / 900 - i * .6) + 1) / 2 * .5;
      o.a += (300 + k * 500 - o.a) * (reduce ? 1 : .12);
      o.b += (75 + k * 25 - o.b) * (reduce ? 1 : .12);
      o.el.style.fontVariationSettings = `'wght' ${o.a|0},'wdth' ${o.b.toFixed(1)}`
    })
  }
  function burst(x, y) {
    if (reduce) return;
    const cols = SITE_COLORS.filter(c => c !== '#12123a' && c !== '#1a26e0')
      .map(c => document.documentElement.dataset.theme === 'dark' ? darkPair(c).fg : c);
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('i'), s = 14 + Math.random() * 30, an = Math.random() * Math.PI * 2, d = 100 + Math.random() * 240,
      k = i % 3;
      p.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${s}px;height:${s}px;margin:${-s/2}px 0 0 ${-s/2}px;background:${cols[i%cols.length]};pointer-events:none;z-index:55;` + (k === 0 ? 'border-radius:50%': k === 1 ? 'border-radius:18%': 'clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)');
      document.body.appendChild(p);
      p.animate([{
        transform: 'translate(0,0) scale(.2) rotate(0deg)', opacity: 1
      }, {
        transform: `translate(${Math.cos(an)*d}px,${Math.sin(an)*d+70}px) scale(1) rotate(${Math.random()*360-180}deg)`, opacity: 0
      }], {
        duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.8,.2,1)'
      }).onfinish = () => p.remove()
    }
  }
  let hT;
  mailB.addEventListener('click', async e => {
    if (!MAIL) return;
    try {
      await navigator.clipboard.writeText(MAIL)
    } catch (_) {
      const x = document.createElement('textarea');
      x.value = MAIL;
      document.body.appendChild(x);
      x.select();
      document.execCommand('copy');
      x.remove()
    }
    const r = mailB.getBoundingClientRect();
    burst(e.detail ? e.clientX: r.left + r.width / 2, e.detail ? e.clientY: r.top + r.height / 2);
    mailB.classList.add('done');
    hint.textContent = 'Copiato. Scrivimi quando vuoi.';
    clearTimeout(hT);
    hT = setTimeout(() => {
      mailB.classList.remove('done');
      hint.innerHTML = HINT0
    }, 2600)
  });
  // Router
  const PG = {
    home: $('#p-home'), progetti: $('#p-progetti'), 'chi-sono': $('#p-chi-sono'), lab: $('#p-lab'), now: $('#p-now'), progetto: $('#p-progetto'), book: $('#p-book'), '404': $('#p-404')
  }, TIT = {
    home: 'Home', progetti: 'Progetti', 'chi-sono': 'Chi sono', now: 'Now', lab: 'Lab', contatti: 'Contatti', '404': 'Pagina non trovata'
  };
  const cv = $('#cv'), cvt = $('#cvt'), pageOf = r => r === 'contatti' ? 'home': r.split('/')[0];
  const bookTitles = new Map([['book/portfolio','Portfolio'], ...PROJECTS.map(p => ['book/' + p.book,p.t])]);
  for (const p of PROJECTS.filter(p => p.researchBook)) {
    bookTitles.set('book/' + p.book, p.t + ' · Book di progetto');
    bookTitles.set('book/' + p.researchBook, p.t + ' · Book di ricerca');
  }
  let route0 = 'home', busy = false, pendingRoute = null;
  const ROUTES = ['home', 'progetti', 'chi-sono', 'lab', 'contatti', '404'];
  // Now resta nel codice per un uso futuro; i vecchi link aprono la home.
  const normR = t => !t || t === 'now' ? 'home': ROUTES.includes(t) || bookTitles.has(t) || (t.startsWith('progetto/') && PROJECTS.some(p => 'progetto/' + p.slug === t)) ? t: '404';
  // Gli anchor del collegamento "Vai al contenuto" non sono nuove pagine.
  function routeNow() {
    const hash = location.hash;
    if (hash === '#contatti' || Object.values(PG).some(el => hash === '#' + el.id)) return route0;
    if (hash) return normR(hash.replace(/^#\/?/, ''));
    return document.body.dataset.project ? 'progetto/' + document.body.dataset.project : 'home';
  }
  const titleOf = r => bookTitles.get(r) || TIT[r] || PROJECTS.find(p => 'progetto/' + p.slug === r)?.t || '';
  function setActive(r) {
    route0 = r;
    const k = r.startsWith('progetto/') || r.startsWith('book/') ? 'progetti': r;
    document.querySelectorAll('header nav a').forEach(a => {
      const on = a.getAttribute('href') === '#/' + k;
      a.classList.toggle('on', on);
      on ? a.setAttribute('aria-current', 'page'): a.removeAttribute('aria-current')
    });
    document.title = (r === 'home' ? '': titleOf(r) + ' | ') + 'Corina Sina — Graphic e digital designer'
  }
  const projectEntries = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      const isMedia = entry.target.matches('.csgmedia, .cscover');
      if (!entry.isIntersecting || (isMedia && entry.intersectionRatio < .15)) {
        if (isMedia) entry.target.classList.add('project-entry-pending');
        continue;
      }
      entry.target.classList.remove('project-entry-pending');
      entry.target.classList.add('project-entered');
      projectEntries.unobserve(entry.target);
    }
  }, {threshold:[0,.05,.15]}) : null;
  function openBook(r) {
    const reader = $('#book-reader');
    const key = r.slice(5);
    const project = PROJECTS.find(p => p.book === key || p.researchBook === key);
    const backRoute = project ? 'progetto/' + project.slug : reader.dataset.origin || 'home';
    const back = $('#book-back');
    back.href = project ? 'progetto-' + project.slug + '.html' : '#/' + backRoute;
    const en = document.documentElement.lang === 'en';
    back.textContent = project ? (en ? 'Back to project' : 'Torna al progetto') : (en ? 'Close book' : 'Chiudi il book');
    const src = 'book.html?embedded=1&book=' + key + '&lang=' + document.documentElement.lang;
    if (reader.firstElementChild?.getAttribute('src') === src) return;
    const frame = document.createElement('iframe');
    frame.title = 'Book · ' + tr(titleOf(r));
    frame.src = src;
    reader.replaceChildren(frame);
  }
  function show(r) {
    prev.classList.remove('on');
    page = pageOf(r);
    $('#skip').setAttribute('href', '#' + PG[page].id);
    if (page === 'progetto') fillCase(r);
    if (page === 'book') {
      if (!route0.startsWith('book/')) $('#book-reader').dataset.origin = route0;
      document.body.dataset.book = r.slice(5);
      openBook(r);
    } else {
      delete document.body.dataset.book;
      $('#book-reader').replaceChildren();
    }
    for (const k in PG) PG[k].hidden = k !== page;
    document.documentElement.classList.toggle('lab-on', page === 'lab');
    if (page !== 'lab') labHoleClr();
    secs = [...PG[page].querySelectorAll('section[data-bg]')];
    if (page !== 'lab') secs.push(M.contact);
    scrollTo(0, 0);
    if (projectEntries) {
      projectEntries.disconnect();
      const targets = page === 'progetti' ? '.prow' : page === 'progetto'
        ? '.cscover,.csgmedia' : '';
      if (targets) PG[page].querySelectorAll(targets).forEach(el => {
        el.classList.remove('project-entered', 'project-entry-pending');
        projectEntries.observe(el);
      });
    }
    sy = 0;
    last = 0;
    lastPalette = '';
    measure();
    if (r === 'contatti') {
      scrollTo(0, M.contact._t);
      sy = last = scrollY
    }
    if (r === 'lab' && labReady) {
      labMix();
      openLabIntro()
    } else if (r !== 'lab') closeLabIntro(false);
    setActive(r)
  }
  async function go(r) {
    if (reduce) {
      show(r);
      a11yFocus(r);
      return;
    }
    busy = true;
    labHoleClr();
    const project = PROJECTS.find(p => r === 'progetto/' + p.slug || r === 'book/' + p.book || (p.researchBook && r === 'book/' + p.researchBook));
    try {
      if (project) cv.dataset.project = project.slug;
      cvt.textContent = tr(titleOf(r));
      cv.classList.remove('out');
      cv.classList.add('in');
      await wait(1000);
      show(r);
      a11yFocus(r);
      cv.classList.remove('in');
      cv.classList.add('out');
      await wait(900)
    } finally {
      cv.classList.remove('in', 'out');
      delete cv.dataset.project;
      busy = false;
      if (pendingRoute !== null) {
        const next = pendingRoute;
        pendingRoute = null;
        navigate(next)
      }
    }
  }
  function navigate(r) {
    if (busy) { pendingRoute = r; return; }
    if (r === route0) return;
    if (pageOf(r) === page) {
      if (page === 'progetto' || page === 'book') show(r);
      scrollTo({
        top: r === 'contatti' ? M.contact._t: 0, behavior: reduce ? 'auto' : 'smooth'
      });
      setActive(r);
      a11yFocus(r)
    } else go(r)
  }
  addEventListener('hashchange', () => navigate(routeNow()));
  addEventListener('popstate', () => navigate(routeNow()));
  // i link interni non dipendono dall'hash del browser: funzionano anche in anteprime e iframe
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#/"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (a.getAttribute('href') === '#/contatti' && page !== 'lab') {
      e.preventDefault();
      M.contact.focus({preventScroll:true});
      M.contact.scrollIntoView({block:'start', behavior:reduce ? 'instant' : 'smooth'});
      return;
    }
    if (a === $('header>a')) {
      eggN = (Date.now() - eggT < 2500) ? eggN + 1: 1;
      eggT = Date.now();
      if (eggN >= 5) {
        eggN = 0;
        e.preventDefault();
        egg();
        return
      }
    }
    e.preventDefault();
    const t = a.getAttribute('href').slice(2), r = normR(t);
    if (document.body.dataset.project && r !== 'progetto/' + document.body.dataset.project) {
      location.assign((location.protocol === 'file:' ? 'index.html' : './') + location.search + '#/' + r);
      return;
    }
    try {
      history.pushState(null, '', '#/' + r)
    } catch (_) {
    }
    navigate(r)
  });

  // ===== Righello tipografico: percentuali di scroll, scala fissa nelle pagine senza scroll =====
  function rulerSize() {
    RDPR = Math.min(2, devicePixelRatio || 1);
    RW = innerWidth <= 720 ? 30: 64;
    RH = innerHeight;
    rl.style.width = RW + 'px';
    rl.style.height = RH + 'px';
    const bw = Math.round(RW * RDPR), bh = Math.round(RH * RDPR);
    if (rl.width !== bw || rl.height !== bh) {
      rl.width = bw;
      rl.height = bh
    }
    TOT = Math.max(0, document.documentElement.scrollHeight - RH);
  }
  function drawRuler() {
    const W = RW, Ht = RH, pad = Math.min(24, Ht / 8), usable = Math.max(1, Ht - pad * 2), c = Ht / 2;
    // La lunghezza cambia anche quando si filtrano i progetti o cambia il contenuto.
    TOT = Math.max(0, document.documentElement.scrollHeight - Ht);
    const moving = TOT > 1, span = Math.max(TOT, usable), unit = span / 100;
    const step = [1, 2, 5, 10, 20, 25, 50, 100].find(v => v * unit >= 56) || 100;
    const minor = step / 10, pitch = minor * unit, progress = moving ? clamp(sy / TOT) * 100: 0;
    const origin = moving ? c - progress * unit: pad;
    const i0 = Math.max(0, Math.ceil((pad - origin) / pitch)), i1 = Math.min(Math.round(100 / minor), Math.floor((Ht - pad - origin) / pitch));
    rc.setTransform(rl.width / W, 0, 0, rl.height / Ht, 0, 0);
    rc.clearRect(0, 0, W, Ht);
    rc.strokeStyle = rc.fillStyle = '#fff';
    rc.textAlign = 'right';
    rc.textBaseline = 'middle';
    rc.lineWidth = 1;
    rc.font = '700 11px "Bricolage Grotesque",sans-serif';
    let labelY = -Infinity;
    for (let i = i0; i <= i1; i++) {
      const y = origin + i * pitch, d = (y - c) / 90, mag = 1 + .9 * Math.exp(-d * d), major = i % 10 === 0;
      const len = (major ? 11: i % 5 === 0 ? 7: 4) * mag;
      rc.globalAlpha = major ? 1: .6;
      rc.beginPath();
      rc.moveTo(W - 1, y);
      rc.lineTo(W - 1 - len, y);
      rc.stroke();
      if (major && W > 40 && y - labelY >= 40) {
        rc.globalAlpha = .6 + .4 * Math.exp(-d * d);
        rc.fillText(Math.round(i * minor) + '%', W - len - 6, y);
        labelY = y;
      }
    }
    rc.globalAlpha = 1;
  }

  // ===== Carta: bordi frastagliati su card, schede e anteprima =====
  let dsd = 11;
  const drnd = () => (dsd = (dsd * 16807) % 2147483647) / 2147483647;
  function deckle(el, amp) {
    const Hn = 44, Vn = 26, p = [];
    for (let i = 0; i <= Hn; i++) p.push((i / Hn * 100).toFixed(2) + '% ' + (drnd() * amp).toFixed(1) + 'px');
    for (let j = 1; j < Vn; j++) p.push('calc(100% - ' + (drnd() * amp).toFixed(1) + 'px) ' + (j / Vn * 100).toFixed(2) + '%');
    for (let i = Hn; i >= 0; i--) p.push((i / Hn * 100).toFixed(2) + '% calc(100% - ' + (drnd() * amp).toFixed(1) + 'px)');
    for (let j = Vn - 1; j > 0; j--) p.push((drnd() * amp).toFixed(1) + 'px ' + (j / Vn * 100).toFixed(2) + '%');
    el.style.clipPath = 'polygon(' + p.join(',') + ')';
    el.style.borderRadius = '0'
  }
  document.querySelectorAll('.card,.fi,.sc,#prev,.profile-skill-card').forEach(el => deckle(el, 7));

  // ===== Modalita' AFK: dopo 40 secondi lo schermo si riempie di forme =====
  const afkEl = $('#afk'), afkCv = $('#afkc'), afkX = afkCv.getContext('2d'), AFK_MS = 40000;
  let afkIs = false, afkRun = false, afkRaf = 0, afkT0 = 0, afkLast = 0, afkTm, afkShapes = [], afkDpr = 1, afkFocus = null;
  const AFK_COL = SITE_COLORS.filter(c => c !== '#12123a'), STAR = [[50, 0], [61, 35], [98, 35], [68, 57],
  [79, 91], [50, 70], [21, 91], [32, 57], [2, 35], [39, 35]];
  function afkBuild() {
    afkDpr = Math.min(2, devicePixelRatio || 1);
    afkCv.width = innerWidth * afkDpr;
    afkCv.height = innerHeight * afkDpr;
    const n = Math.round(clamp(innerWidth * innerHeight / 26000, 24, 90)), mx0 = Math.min(innerWidth, innerHeight) * .26;
    afkShapes = [];
    for (let i = 0; i < n; i++) afkShapes.push({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight, s: 70 + Math.random() * mx0, r: Math.random() * 6.28, vr: (Math.random() - .5) * .6,
      vx: (Math.random() - .5) * 30, vy: (Math.random() - .5) * 30, c: AFK_COL[i % AFK_COL.length], k: i % SITE_SHAPES.length, born: i * (4500 / n)
    });
    afkShapes.sort((a, b) => b.s - a.s)
  }
  function afkDraw(o, sc) {
    paintShape(afkX, document.documentElement.dataset.theme === 'dark' ? { ...o, c:darkPair(o.c).fg } : o, o.s * sc)
  }
  function afkLoop(now) {
    if (!afkRun) return;
    const dt = Math.min(.05, (now - afkLast) / 1000);
    afkLast = now;
    afkX.setTransform(afkDpr, 0, 0, afkDpr, 0, 0);
    afkX.clearRect(0, 0, innerWidth, innerHeight);
    for (const o of afkShapes) {
      const a = clamp((now - afkT0 - o.born) / 650);
      if (a <= 0) continue;
      if (!reduce) {
        o.x += o.vx * dt;
        o.y += o.vy * dt;
        o.r += o.vr * dt;
        const m = o.s;
        if (o.x < - m) o.x = innerWidth + m;
        if (o.x > innerWidth + m) o.x = -m;
        if (o.y < - m) o.y = innerHeight + m;
        if (o.y > innerHeight + m) o.y = -m
      }
      afkDraw(o, reduce ? 1: 1 + 2.70158 * Math.pow(a - 1, 3) + 1.70158 * Math.pow(a - 1, 2))
    }
    afkRaf = requestAnimationFrame(afkLoop)
  }
  function afkOn() {
    if (page === 'book' || afkIs || !SITE_READY || AS.calm || AS.simple || AS.noafk || !$('#afkt').hidden || !a1p.hidden || !$('#lexp').hidden || !$('#lab-intro').hidden) return;
    afkIs = true;
    cancelAnimationFrame(afkRaf);
    afkBuild();
    afkT0 = afkLast = performance.now();
    afkRun = true;
    document.documentElement.classList.add('afk-on');
    labHoleClr();
    afkEl.classList.add('on');
    afkRaf = requestAnimationFrame(afkLoop)
  }
  function afkOff() {
    if (!afkIs) return;
    afkIs = false;
    afkEl.classList.remove('on');
    if (!AS.noafk) {
      afkFocus = document.activeElement;
      $('#afkt').hidden = false;
      $('#afkno').focus({preventScroll: true});
      say('Ti è comparsa la schermata di inattività. Puoi scegliere di non vederla più.')
    }
    setTimeout(() => {
      if (!afkIs) {
        document.documentElement.classList.remove('afk-on');
        afkRun = false;
        cancelAnimationFrame(afkRaf)
      }
    }, 900)
  }
  function afkBump() {
    clearTimeout(afkTm);
    if (!AS.noafk) afkTm = setTimeout(afkOn, AFK_MS)
  }
  ['keydown', 'wheel', 'pointerdown', 'touchstart', 'scroll'].forEach(ev => addEventListener(ev, () => {
    afkOff();
    afkBump()
  }, {
    passive: true
  }));
  addEventListener('pointermove', () => {
    if (afkIs) {
      afkOff();
      afkBump()
    } else {
      afkBump()
    }
  });
  addEventListener('resize', () => {
    if (afkIs) afkBuild()
  });

  // ===== Accessibilità =====
  const A11Y_KEY = 'corina-sina-a11y', TSS = [1, 1.15, 1.3, 1.5], sysCalm = matchMedia('(prefers-reduced-motion: reduce)').matches, sysHC = matchMedia('(prefers-contrast: more)').matches;
  const AOPT = [['spacing', 'Spaziatura del testo'], ['easy', 'Carattere ad alta leggibilità'], ['hc', 'Alto contrasto'], ['ul', 'Sottolinea i link'],
  ['calm', 'Riduci le animazioni'], ['labctl', 'Lab: regolazioni di precisione'], ['noafk', 'Niente schermata di inattività'],
  ['simple', 'Modalità semplificata: senza texture, righello e cursore']];
  let AS = {
    ts: 1, spacing: 0, easy: 0, hc: sysHC ? 1: 0, ul: 0, calm: sysCalm ? 1: 0, simple: 0, labctl: 0, noafk: 0
  };
  try {
    Object.assign(AS, JSON.parse(localStorage.getItem(A11Y_KEY) || '{}'))
  } catch (_) {
  }
  const rootEl = document.documentElement, a1 = $('#a1'), a1p = $('#a1p'), live = $('#live');
  a1p.innerHTML = '<h2>Accessibilità</h2><div class="a1row"><span>Dimensione del testo</span><span class="a1s"><button type="button" id="tsm" aria-label="Riduci il testo">A−</button><output id="tsv" aria-live="polite"></output><button type="button" id="tsp" aria-label="Ingrandisci il testo">A+</button></span></div>' + AOPT.map(([k,
  l]) => `<button type="button" role="switch" class="a1sw" data-o="${k}" aria-checked="false"><span>${l}</span><i aria-hidden="true"></i></button>`).join('') + '<button type="button" class="a1reset" id="a1reset">Ripristina</button><button type="button" class="a1x" id="a1x">Chiudi</button>' +
    (MAIL ? `<p class="a1help">Qualcosa non è accessibile? <a href="mailto:${MAIL}?subject=Accessibilita%20del%20sito">Segnala un problema</a>.</p>` : '');
  function aApply() {
    rootEl.style.setProperty('--ts', AS.ts);
    AOPT.forEach(([k]) => rootEl.classList.toggle('a-' + k, !!AS[k]));
    reduce = !!AS.calm;
    if (reduce) {
      afkOff();
      fcs.forEach(c => {
        const f = c.firstElementChild;
        f.classList.remove('mv');
        ['--rx', '--ry', '--px', '--py'].forEach(v => f.style.removeProperty(v));
      });
    }
    a1p.querySelectorAll('.a1sw').forEach(b => b.setAttribute('aria-checked', !!AS[b.dataset.o]));
    $('#tsv').textContent = Math.round(AS.ts * 100) + '%';
    $('#lacc').setAttribute('aria-expanded', !!AS.labctl);
    try {
      localStorage.setItem(A11Y_KEY, JSON.stringify(AS))
    } catch (_) {
    }
    if (typeof measure === 'function' && typeof rl !== 'undefined') setTimeout(scheduleMeasure, 60)
  }
  function aToggle(o) {
    a1p.hidden = !o;
    a1.setAttribute('aria-expanded', o);
    if (o) $('#tsp').focus()
  }
  a1.onclick = () => aToggle(a1p.hidden);
  a1p.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.o) AS[b.dataset.o] = AS[b.dataset.o] ? 0: 1;
    else if (b.id === 'tsm' || b.id === 'tsp') {
      const i = TSS.indexOf(AS.ts), j = clamp(i + (b.id === 'tsp' ? 1: -1), 0, TSS.length - 1);
      AS.ts = TSS[j]
    } else if (b.id === 'a1reset') AS = {
      ts: 1, spacing: 0, easy: 0, hc: sysHC ? 1: 0, ul: 0, calm: sysCalm ? 1: 0, simple: 0, labctl: 0, noafk: 0
    };
    else if (b.id === 'a1x') {
      aToggle(false);
      a1.focus();
      return
    }
    aApply()
  });
  function dismissAfkPrompt(disable, restoreFocus = true) {
    if ($('#afkt').hidden) return;
    $('#afkt').hidden = true;
    if (disable) {
      AS.noafk = 1;
      aApply();
      clearTimeout(afkTm);
      say('Schermata di inattività disattivata. Puoi riattivarla dal menu Accessibilità.')
    } else afkBump();
    if (restoreFocus && afkFocus && afkFocus.isConnected && afkFocus.focus) afkFocus.focus({preventScroll: true});
    afkFocus = null
  }
  $('#afkno').onclick = () => dismissAfkPrompt(true);
  $('#afkok').onclick = () => dismissAfkPrompt(false);
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('#afkt').hidden) {
      dismissAfkPrompt(false);
      return
    }
    if (e.key === 'Escape' && !a1p.hidden) {
      aToggle(false);
      a1.focus()
    }
  });
  document.addEventListener('click', e => {
    if (!a1p.hidden && !e.target.closest('#a1p,#a1')) aToggle(false)
  });
  document.addEventListener('focusin', e => {
    if (!a1p.hidden && !e.target.closest('#a1p,#a1')) aToggle(false);
    if (!$('#afkt').hidden && !e.target.closest('#afkt')) dismissAfkPrompt(false, false)
  });
  aApply();
  $('#skip').addEventListener('click', e => {
    e.preventDefault();
    const m = PG[page];
    m.setAttribute('tabindex', '-1');
    m.focus({
      preventScroll: true
    })
  });
  function say(t) {
    live.textContent = '';
    setTimeout(() => live.textContent = tr(t), 60)
  }
  function a11yFocus(r) {
    if (r === 'lab' && !$('#lab-intro').hidden) {
      $('#lab-intro-close').focus({preventScroll: true});
      return
    }
    const el = r === 'contatti' ? $('#contatti'): PG[pageOf(r)];
    el.setAttribute('tabindex', '-1');
    el.focus({
      preventScroll: true
    });
    say('Pagina: ' + titleOf(r))
  }
  // le card scorrono in orizzontale: con la tastiera portiamo in vista quella con il focus
  document.addEventListener('focusin', e => {
    const c = e.target.closest && e.target.closest('.card');
    if (!c || page !== 'home') return;
    const go2 = () => {
      const cl = c.getBoundingClientRect().left - track.getBoundingClientRect().left, x = clamp(cl + c.offsetWidth / 2 - vw / 2, 0, tw - vw);
      scrollTo(0, M.proj._t + x);
      let p = c.parentElement;
      while (p) {
        p.scrollLeft = 0;
        p = p.parentElement
      }
    };
    go2();
    requestAnimationFrame(go2)
  });

  // ===== Pagine progetto =====
  function caseEscape(value) {
    return String(value).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]))
  }
  function caseText(text, emphasis) {
    const body = caseEscape(text);
    if (!emphasis) return body;
    const phrase = caseEscape(emphasis);
    return body.replace(phrase, () => '<strong>' + phrase + '</strong>');
  }
  function appendCaseMedia(container, items, firstNumber, total) {
    items.forEach((item, j) => {
      const figure = document.createElement('figure'), frame = document.createElement('div'), img = document.createElement('img'), caption = document.createElement('figcaption'), count = document.createElement('span'), description = document.createElement('span');
      figure.className = 'csgitem ' + (items.length > 1 && item.layout !== 'spread' ? 'half' : 'wide');
      frame.className = 'csgmedia';
      if (item.src) img.setAttribute('src', item.src);
      img.setAttribute('alt', item.alt || p.t);
      img.setAttribute('width', item.width || 1600);
      img.setAttribute('height', item.height || 900);
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
      count.textContent = `${String(firstNumber + j).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      description.textContent = item.caption || '';
      if (item.src) frame.appendChild(img);
      else {
        frame.classList.add('media-placeholder');
        frame.innerHTML = '<span aria-hidden="true">＋</span><strong>Immagine del progetto</strong><p>Immagine da inserire</p>';
      }
      caption.appendChild(count);
      caption.appendChild(description);
      figure.appendChild(frame);
      figure.appendChild(caption);
      container.appendChild(figure);
    });
  }
  function fillCase(r) {
    const p = PROJECTS.find(x => 'progetto/' + x.slug === r) || PROJECTS[0], i = PROJECTS.indexOf(p), n = PROJECTS[(i + 1) % PROJECTS.length];
    $('#p-progetto').dataset.project = p.slug;
    $('#p-progetto').dataset.bookLanguage = p.bookLanguage || '';
    const chapters = p.chapters || [];
    const total = chapters.reduce((count, chapter) => count + chapter.media.length, p.media.length + (p.visual.image ? 1 : 0));
    $('#csk').textContent = `Progetto ${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')} · ${p.c}${p.y ? ' · ' + p.y : ''}`;
    $('#cst').textContent = p.t;
    $('#csprograms').textContent = p.programs;
    const stores = $('#moete-stores');
    stores.hidden = !p.stores?.length;
    stores.innerHTML = (p.stores || []).map(([name, url]) =>
      '<a class="resource-link" href="' + caseEscape(url) + '">' + caseEscape(name) + ' ↗</a>'
    ).join(' ');
    $('#csdek').innerHTML = caseText(p.d, p.emphasis?.d);
    const bookUrl = '#/book/' + p.book;
    $('#csbook').href = bookUrl;
    $('#csbookend').href = bookUrl;
    $('#csbook').textContent = $('#csbookend').textContent = p.researchBook ? 'Book di progetto ↗' : 'Sfoglia il book ↗';
    $('#csgtitle').textContent = p.storyTitle;
    $('#csgintro').innerHTML = caseText(p.story, p.emphasis?.story);
    $('#csresult').innerHTML = caseText(p.result, p.emphasis?.result);
    $('#csn').href = 'progetto-' + n.slug + '.html';
    $('#csn').firstElementChild.textContent = 'Prossimo: ' + n.t;
    const cover = p.media[0], coverEl = $('#cscover'), coverFigure = coverEl.parentElement;
    const second = $('#cscoversecond');
    second.hidden = !cover?.companion;
    if (cover?.companion) {
      const {src, alt, width, height} = cover.companion;
      second.setAttribute('src', src);
      second.setAttribute('alt', alt);
      second.setAttribute('width', width);
      second.setAttribute('height', height);
    } else {
      second.removeAttribute('src');
      second.setAttribute('alt', '');
    }
    coverFigure.hidden = !cover;
    if (cover) {
      coverEl.hidden = !cover.src;
      $('#cscoverplaceholder').hidden = !!cover.src;
      if (cover.src) coverEl.setAttribute('src', cover.src);
      else coverEl.removeAttribute('src');
      coverEl.setAttribute('alt', cover.alt || p.t);
      coverEl.setAttribute('width', cover.width || 1600);
      coverEl.setAttribute('height', cover.height || 900);
      $('#cscovercap').innerHTML = `<span>01 / ${String(total).padStart(2, '0')}</span><span>${caseEscape(cover.caption || p.t)}</span>`
    }
    const visual = p.visual;
    const visualSection = $('#csvisual');
    visualSection.innerHTML = '';
    const heading = document.createElement('h2');
    heading.textContent = visual.title;
    visualSection.appendChild(heading);
    const notes = document.createElement('div');
    notes.className = 'case-notes';
    for (const [title, body] of visual.notes) {
      const note = document.createElement('div');
      note.innerHTML = `<h3>${caseEscape(title)}</h3><p>${caseEscape(body)}</p>`;
      notes.appendChild(note);
    }
    if (visual.colors.length) {
      const palette = document.createElement('ul');
      palette.className = 'case-swatches';
      palette.innerHTML = visual.colors.map(([name, color]) =>
        `<li><i aria-hidden="true" style="background:${color}"></i><span>${caseEscape(name)}</span></li>`
      ).join('');
      notes.appendChild(palette);
    }
    visualSection.appendChild(notes);
    if (visual.image) {
      const example = document.createElement('div');
      example.className = 'case-example';
      appendCaseMedia(example, [visual.image], 2, total);
      visualSection.appendChild(example);
    }
    const offset = visual.image ? 1 : 0;
    const grid = $('#csggrid'), resultGrid = $('#csresultgrid');
    grid.innerHTML = '';
    resultGrid.innerHTML = '';
    const resultStart = Math.min(p.resultStart ?? p.media.length - 1, p.media.length - 1);
    grid.hidden = resultStart < 2;
    resultGrid.hidden = p.media.length < 2;
    appendCaseMedia(grid, p.media.slice(1,resultStart), 2 + offset, total);
    const chaptersEl = $('#cschapters');
    chaptersEl.innerHTML = '';
    let number = resultStart + 1 + offset;
    for (const chapter of chapters) {
      const section = document.createElement('section');
      section.className = 'case-pair case-chapter';
      if (chapter.featured) {
        const image = chapter.media[0];
        section.dataset.feature = image.width >= image.height ? 'spread' : 'portrait';
      }
      const copy = document.createElement('div');
      copy.className = 'case-copy';
      const body = caseText(chapter.text, chapter.emphasis);
      copy.innerHTML = `<h3>${caseEscape(chapter.title)}</h3><p class="csdek">${body}</p>`;
      const images = document.createElement('div');
      images.className = 'csggrid';
      appendCaseMedia(images, chapter.media, number, total);
      section.appendChild(copy);
      section.appendChild(images);
      chaptersEl.appendChild(section);
      number += chapter.media.length;
    }
    appendCaseMedia(resultGrid, p.media.slice(Math.max(1,resultStart)), number, total);
  }

  // ===== Easter egg: la stanza nascosta =====
  function egg() {
    if (busy || page === 'lab') return;
    burst(vw / 2, vh / 2);
    setTimeout(() => burst(vw * .25, vh * .65), 150);
    setTimeout(() => burst(vw * .75, vh * .65), 300);
    say('Hai trovato la stanza nascosta: il Lab.');
    try {
      history.pushState(null, '', '#/lab')
    } catch (_) {
    }
    navigate('lab')
  }
  let kb = '', kt = 0;
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const n = Date.now();
    kb = ((n - kt > 1500 ? '': kb) + e.key.toLowerCase()).slice(-3);
    kt = n;
    if (kb === 'lab') {
      kb = '';
      egg()
    }
  });

  // ===== Intro al primo ingresso nella scheda; i refresh aprono subito il sito =====
  (function() {
    const ld = $('#ld'), n = $('#ldn'), sh = $('#lds'), root = document.documentElement;
    try { sessionStorage.setItem('corina-sina-intro-seen', '1'); } catch (_) {}
    if (root.dataset.skipIntro === 'true') {
      ld.classList.add('gone');
      SITE_READY = true;
      startSite();
      afkBump();
      return;
    }
    root.style.overflow = 'hidden';
    const fast = !!AS.calm, D = v => fast ? 30: v;
    let ok = false, shown = 0, end = false;
    const t0 = performance.now(), rdy = () => ok = true;
    Promise.all([document.fonts ? document.fonts.ready: 0, new Promise(r => document.readyState === 'complete' ? r(): addEventListener('load',
    r))]).then(rdy);
    setTimeout(rdy, 7000);
    const jag = [];
    {
      let sd = 3;
      const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      for (let k = 40; k >= 0; k--) jag.push((k / 40 * 100).toFixed(1) + '% calc(100% - ' + (2 + r() * 20).toFixed(1) + 'px)')
    }
    ld.style.clipPath = 'polygon(0 0,100% 0,' + jag.join(',') + ')';
    function tick(now) {
      const tgt = fast ? 100: Math.min((now - t0) / 2300, 1) * (ok ? 100: 88);
      if (fast) shown = 100;
      if (shown < tgt) shown = Math.min(tgt, shown + Math.max(.25, (tgt - shown) * .08));
      const p = shown / 100;
      n.textContent = Math.floor(shown);
      n.style.fontVariationSettings = `'wght' ${(200+p*600)|0},'wdth' ${(75+p*25)|0}`;
      sh.style.borderRadius = (50 - p * 40) + '%';
      sh.style.transform = `translateY(-50%) rotate(${p*270}deg) scale(${.35+p*.65})`;
      if (shown >= 99.9 && !end) {
        end = true;
        n.textContent = 100;
        setTimeout(() => {
          ld.classList.add('out');
          setTimeout(startSite, D(450));
          setTimeout(() => {
            ld.classList.add('gone');
            root.style.overflow = '';
            SITE_READY = true;
            afkBump()
          }, D(1200))
        }, D(400));
        return
      }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })();
  // Grana del sito: sul poster non deve esserci. Il "buco" nell'overlay segue la posizione reale del foglio.
  let lhK = '';
  function labHole() {
    const root = document.documentElement;
    const covered = !SITE_READY || busy || root.classList.contains('afk-on') || root.classList.contains('mobile-menu-open') ||
      !$('#lab-intro').hidden || !$('#lexp').hidden || !$('#afkt').hidden || !a1p.hidden;
    if (covered) {
      labHoleClr();
      return;
    }
    const r = labC.getBoundingClientRect(), k = r.left + '|' + r.top + '|' + r.width + '|' + r.height;
    if (k === lhK) return;
    lhK = k;
    const st = document.documentElement.style;
    st.setProperty('--hx', r.left + 'px');
    st.setProperty('--hy', r.top + 'px');
    st.setProperty('--hw', r.width + 'px');
    st.setProperty('--hh', r.height + 'px')
    root.classList.add('lab-grain-hole');
  }
  function labHoleClr() {
    document.documentElement.classList.remove('lab-grain-hole');
    lhK = '';
    const st = document.documentElement.style;
    ['--hx', '--hy', '--hw', '--hh'].forEach(v => st.removeProperty(v))
  }

  // ===== Lab: generatore di poster =====
  let labReady = false;
  const labC = $('#labc'), lx = labC.getContext('2d'), LW = 800, LH = 1000, LCOL = SITE_COLORS,
  LBG = LCOL,
  LN = SITE_SHAPES,
  CN = ['Rosa', 'Giallo', 'Blu', 'Arancione', 'Blu notte', 'Bianco', 'Menta', 'Viola', 'Lime', 'Corallo', 'Lavanda', 'Petrolio'];
  let lShapes = [], lKind = 0, lCol = 0, lBg = LBG.indexOf('#f1eeff'), lDrag = null, lNo = 0, lSel = null, lMark = false, lTextTarget = null, lHist = [], lSnapT = 0, lBl = 0, lGr = 0, lVg = 0;
  const lNz = document.createElement('canvas');
  lNz.width = lNz.height = 160;
  {
    const c = lNz.getContext('2d'), d = c.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) {
      d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255;
      d.data[i + 3] = 255
    }
    c.putImageData(d, 0, 0)
  }
  const lNP = lx.createPattern(lNz, 'repeat');
  const capTxt = () => $('#lcap').value.trim();
  function textLayout(c, text, requestedSize) {
    let size = Math.max(12, Math.min(requestedSize, 420));
    c.font = `800 ${size}px "Bricolage Grotesque",sans-serif`;
    const lines = [], maxWidth = LW - 80;
    String(text).replace(/\r/g, '').split('\n').forEach(paragraph => {
      let line = '';
      for (const token of paragraph.match(/\S+|\s+/g) || []) {
        if (/^\s+$/.test(token)) {
          if (line) line += ' ';
          continue
        }
        if (line && c.measureText(line + token).width > maxWidth) {
          lines.push(line.trimEnd());
          line = ''
        }
        if (c.measureText(token).width <= maxWidth) {
          line += token;
          continue
        }
        for (const letter of token) {
          if (line && c.measureText(line + letter).width > maxWidth) {
            lines.push(line.trimEnd());
            line = ''
          }
          line += letter
        }
      }
      lines.push(line.trimEnd())
    });
    size = Math.min(size, (LH - 160) / (Math.max(1, lines.length) * 1.15));
    c.font = `800 ${size}px "Bricolage Grotesque",sans-serif`;
    return {lines, size, height: lines.length * size * 1.15,
      width: Math.min(maxWidth, Math.max(0, ...lines.map(line => c.measureText(line).width)))}
  }
  function paintShape(c, o, sz) {
    c.save();
    c.translate(o.x, o.y);
    c.rotate(o.r);
    c.scale(o.sx || 1, o.sy || 1);
    c.fillStyle = c.strokeStyle = o.c;
    if (o.k === 'text') {
      if (sz > 0 && o.text) {
        const layout = textLayout(c, o.text, sz);
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        layout.lines.forEach((line, i) => c.fillText(line, 0, (i - (layout.lines.length - 1) / 2) * layout.size * 1.15))
      }
      c.restore();
      return
    }
    c.beginPath();
    switch (o.k) {
      case 0: c.arc(0, 0, sz / 2, 0, 6.283);
      break;
      case 1: c.roundRect ? c.roundRect(-sz / 2, -sz / 2, sz, sz, sz * .18): c.rect(-sz / 2, -sz / 2, sz, sz);
      break;
      case 2: c.arc(0, sz * .15, sz / 2, Math.PI, 0);
      break;
      case 5: c.moveTo(0, -sz / 2);
      c.lineTo(sz / 2, sz * .4);
      c.lineTo(-sz / 2, sz * .4);
      break;
      case 6: c.rect(-sz / 2, -sz * .16, sz, sz * .32);
      c.rect(-sz * .16, -sz / 2, sz * .32, sz);
      break;
      case 7: c.lineWidth = sz * .14;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      c.moveTo(-sz / 2, 0);
      for (let i = 1; i <= 40; i++) c.lineTo(-sz / 2 + sz * i / 40, Math.sin(i / 10 * Math.PI) * sz * .18);
      c.stroke();
      c.restore();
      return;
      case 8: for (let i = 0; i < 8; i++) {
        c.rotate(Math.PI / 4);
        c.moveTo(sz * .13, -sz * .25);
        c.ellipse(0, -sz * .25, sz * .13, sz * .25, 0, 0, 6.283)
      }
      break;
      case 9: c.moveTo(0, -sz / 2);
      c.lineTo(sz / 2, 0);
      c.lineTo(0, sz / 2);
      c.lineTo(-sz / 2, 0);
      break;
      case 10: for (let i = 0; i < 6; i++) {
        const angle = Math.PI / 3 * i - Math.PI / 2;
        c[i ? 'lineTo': 'moveTo'](Math.cos(angle) * sz / 2, Math.sin(angle) * sz / 2)
      }
      break;
      case 11: c.moveTo(0, sz * .4);
      c.bezierCurveTo(-sz * .7, 0, -sz * .5, -sz * .48, 0, -sz * .2);
      c.bezierCurveTo(sz * .5, -sz * .48, sz * .7, 0, 0, sz * .4);
      break;
      case 12: c.moveTo(0, -sz * .55);
      c.bezierCurveTo(sz * .6, sz * .1, sz * .44, sz * .48, 0, sz * .48);
      c.bezierCurveTo(-sz * .44, sz * .48, -sz * .6, sz * .1, 0, -sz * .55);
      break;
      case 3: STAR.forEach((p, i) => c[i ? 'lineTo': 'moveTo']((p[0] - 50) / 100 * sz, (p[1] - 50) / 100 * sz));
      break;
      default: c.arc(0, 0, sz * .4, 0, 6.283);
      c.lineWidth = sz * .2;
      c.stroke();
      c.restore();
      return
    }
    c.closePath();
    c.fill();
    c.restore()
  }
  function selectionBounds(o) {
    if (o.k === 'text') {
      const layout = textLayout(lx, o.text, o.s);
      return {width: layout.width * (o.sx || 1), height: layout.height * (o.sy || 1)}
    }
    return {width: o.s * (o.sx || 1), height: o.s * (o.sy || 1)}
  }
  function selectionCorners(o) {
    const bounds = selectionBounds(o), w = bounds.width / 2 + 12, h = bounds.height / 2 + 12;
    const cos = Math.cos(o.r), sin = Math.sin(o.r);
    return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([sx,sy]) => ({
      sx, sy, x: o.x + sx * w * cos - sy * h * sin, y: o.y + sx * w * sin + sy * h * cos
    }))
  }
  function selectionHandles(o) {
    const bounds = selectionBounds(o), w = bounds.width / 2 + 12, h = bounds.height / 2 + 12;
    const cos = Math.cos(o.r), sin = Math.sin(o.r);
    const sides = [[0,-1],[1,0],[0,1],[-1,0]].map(([sx,sy]) => ({
      sx, sy, x: o.x + sx * w * cos - sy * h * sin, y: o.y + sx * w * sin + sy * h * cos
    }));
    return [...selectionCorners(o), ...sides]
  }
  function rotationHandle(o) {
    const distance = selectionBounds(o).height / 2 + 82;
    return {x: o.x + Math.sin(o.r) * distance, y: o.y - Math.cos(o.r) * distance}
  }
  function labDraw(now, ex) {
    lx.clearRect(0, 0, LW, LH);
    lx.fillStyle = LBG[lBg];
    lx.fillRect(0, 0, LW, LH);
    const darkBg = ['#12123a', '#1a26e0', '#7a3cff', '#087f8c'].includes(LBG[lBg]);
    const lt = darkBg ? '#f1eeff': '#12123a';
    const blendStrength = lBl ? Number($('#labblend').value) / 100 : 0;
    const blendMode = darkBg ? 'screen': 'multiply';
    lShapes.forEach(o => {
      const blend = o.blend === false ? 0 : blendStrength;
      const a = clamp((now - o.b) / 550);
      const size = o.s * (reduce ? (a > 0 ? 1: 0): 1 + 2.70158 * Math.pow(a - 1, 3) + 1.70158 * Math.pow(a - 1, 2));
      if (blend < 1) {
        lx.globalAlpha = 1 - blend;
        paintShape(lx, o, size)
      }
      if (blend > 0) {
        lx.globalCompositeOperation = blendMode;
        lx.globalAlpha = blend;
        paintShape(lx, o, size);
        lx.globalCompositeOperation = 'source-over'
      }
    });
    lx.globalAlpha = 1;
    if (lGr) {
      lx.fillStyle = lNP;
      lx.globalAlpha = Number($('#labgrain').value) / 100 * .52;
      lx.fillRect(0, 0, LW, LH);
      lx.globalAlpha = 1
    }
    if (lVg) {
      const gradient = lx.createRadialGradient(LW / 2, LH / 2, LW * .13, LW / 2, LH / 2, Math.hypot(LW / 2, LH / 2));
      gradient.addColorStop(0, 'rgba(0,0,0,0)');
      gradient.addColorStop(1, `rgba(0,0,0,${Number($('#labvignette').value) / 100 * .75})`);
      lx.fillStyle = gradient;
      lx.fillRect(0, 0, LW, LH)
    }
    if (lSel && lMark && !ex) {
      const bounds = selectionBounds(lSel), w = bounds.width + 24, h = bounds.height + 24;
      lx.save();
      lx.strokeStyle = lt;
      lx.lineWidth = 3;
      lx.setLineDash([12, 9]);
      lx.beginPath();
      lx.translate(lSel.x, lSel.y);
      lx.rotate(lSel.r);
      lx.rect(-w / 2, -h / 2, w, h);
      lx.stroke();
      lx.restore();
      const rotatePoint = rotationHandle(lSel), topX = lSel.x + Math.sin(lSel.r) * h / 2, topY = lSel.y - Math.cos(lSel.r) * h / 2;
      lx.beginPath();
      lx.moveTo(topX, topY);
      lx.lineTo(rotatePoint.x, rotatePoint.y);
      lx.strokeStyle = lt;
      lx.lineWidth = 3;
      lx.stroke();
      lx.beginPath();
      lx.arc(rotatePoint.x, rotatePoint.y, Math.max(10, Math.min(40, 10 * LW / Math.max(1, labC.getBoundingClientRect().width))), 0, 6.283);
      lx.fillStyle = lt;
      lx.fill();
      lx.strokeStyle = LBG[lBg];
      lx.stroke();
      const handleSize = Math.max(16, Math.min(44, 16 * LW / Math.max(1, labC.getBoundingClientRect().width)));
      selectionHandles(lSel).forEach(corner => {
        lx.fillStyle = lt;
        lx.fillRect(corner.x - handleSize / 2, corner.y - handleSize / 2, handleSize, handleSize);
        lx.strokeStyle = LBG[lBg];
        lx.lineWidth = 3;
        lx.strokeRect(corner.x - handleSize / 2, corner.y - handleSize / 2, handleSize, handleSize)
      })
    }
    lx.fillStyle = lt;
    lx.font = '600 22px "Bricolage Grotesque",sans-serif';
    lx.textAlign = 'left';
    if (capTxt()) lx.fillText(capTxt(), 40, LH - 44);
    lx.textAlign = 'right';
    lx.fillText('Corina Sina, Lab', LW - 40, LH - 44)
  }
  // stato, cronologia e pannello "forma selezionata"
  function snap() {
    $('#lundo').disabled = false;
    lHist.push(JSON.stringify({
      s: lShapes.map(o => ({
        ...o, b: 0
      })), bg: lBg
    }));
    if (lHist.length > 40) lHist.shift()
  }
  const snapT = () => {
    const n = Date.now();
    if (n - lSnapT > 700) snap();
    lSnapT = n
  };
  function lSl() {
    if (!lSel) return;
    $('#lx').value = lSel.x;
    $('#ly').value = lSel.y;
    $('#ls').max = lSel.k === 'text' ? 420 : 600;
    $('#ls').value = lSel.s;
    [['lw', 'sx'], ['lh', 'sy']].forEach(([id, key]) => {
      const percent = Math.round((lSel[key] || 1) * 100);
      $('#' + id).value = percent;
      $('#' + id).setAttribute('aria-valuetext', percent + ' per cento');
      $('#' + id + 'value').value = percent + '%'
    });
    $('#lr').value = Math.round((((lSel.r % 6.2832) + 6.2832) % 6.2832) * 57.2958) % 360
  }
  let lBgB = null;
  function renderChooser() {
    $('#lsel').innerHTML = '<option value="">Scegli un elemento</option>' + lShapes.map((o, index) => {
      const name = o.k === 'text' ? 'Testo' : LN[o.k];
      return `<option value="${index}">${index + 1}. ${name} · ${CN[LCOL.indexOf(o.c)] || 'colore personalizzato'}</option>`
    }).join('');
    $('#lsel').value = lSel ? String(lShapes.indexOf(lSel)) : ''
  }
  function lUI() {
    if (lBgB)[...lBgB.children].forEach((b, i) => {
      b.classList.toggle('on', i === lBg);
      b.setAttribute('aria-pressed', i === lBg)
    });
    renderChooser();
    $('#lab-mobile-status').textContent = lSel
      ? 'Selezionato: ' + (lSel.k === 'text' ? 'testo' : LN[lSel.k].toLowerCase())
      : 'Tocca una forma per modificarla';
    $('#lundo').disabled = lHist.length === 0;
    ['lx', 'ly', 'ls', 'lw', 'lh', 'lr', 'ldup', 'lfr', 'lbk', 'ldel', 'lshape-blend', 'lrotateleft', 'lrotateright'].forEach(id => $('#' + id).disabled = !lSel);
    $('#lshape-blend').checked = !!lSel && lSel.blend !== false;
    const textSelected = lSel && lSel.k === 'text';
    $('#labupdatetext').disabled = !textSelected;
    if (textSelected && lTextTarget !== lSel) $('#lnewtext').value = lSel.text;
    lTextTarget = textSelected ? lSel : null;
    if (lSel) {
      const selectedColor = LCOL.indexOf(lSel.c);
      if (selectedColor >= 0) lCol = selectedColor
    }
    labSync();
    lSl();
    labC.setAttribute('aria-label', 'Poster con ' + lShapes.length + (lShapes.length === 1 ? ' elemento': ' elementi') + '. ' + (capTxt() ? 'Titolo: ' + capTxt() : 'Senza titolo'))
  }
  function newShape(o, fromCanvas = false) {
    snap();
    lShapes.push(o);
    lSel = o;
    lMark = fromCanvas;
    lUI()
  }
  function labMix(record = false) {
    if (record) snap();
    lNo++;
    lBg = Math.floor(Math.random() * LBG.length);
    lShapes = [];
    lSel = null;
    lMark = false;
    if (!record) lHist = [];
    const n = 8 + Math.floor(Math.random() * 7), now = performance.now(), cs = LCOL.filter(x => x !== LBG[lBg]);
    for (let i = 0; i < n; i++) lShapes.push({
      x: Math.random() * LW, y: 40 + Math.random() * (LH - 180), s: 80 + Math.random() * 340, r: Math.random() * 6.28, k: Math.floor(Math.random() * LN.length),
      c: cs[Math.floor(Math.random() * cs.length)], b: now + i * 70
    });
    lUI()
  }
  const lSh = $('#labshapes'), lCl = $('#labcols');
  let iconKey = '', hoveredShape = null;
  function drawLabIcons() {
    const root = document.documentElement;
    const dark = root.dataset.theme === 'dark' && !root.classList.contains('a-hc');
    const pair = darkPair(curBg || '#f1eeff');
    const hover = hoverInput.matches ? hoveredShape : null;
    const key = `${dark}:${pair.bg}:${pair.fg}:${lKind}:${hover}`;
    if (key === iconKey) return;
    iconKey = key;
    [...lSh.children].forEach((button, k) => {
      const context = button.querySelector('canvas').getContext('2d');
      context.clearRect(0, 0, 56, 56);
      paintShape(context, { x:28, y:28, r:0, k,
        c:dark ? (k === lKind || k === hover ? pair.bg : pair.fg) : '#000' }, 34);
    });
  }
  function labSync() {
    [...lSh.children].forEach((b, i) => {
      b.classList.toggle('on', i === lKind);
      b.setAttribute('aria-pressed', i === lKind)
    });
    [...lCl.children].forEach((b, i) => {
      b.classList.toggle('on', i === lCol);
      b.setAttribute('aria-pressed', i === lCol)
    })
  }
  LN.forEach((nm, k) => {
    const b = document.createElement('button'), c = document.createElement('canvas');
    b.type = 'button';
    c.width = c.height = 56;
    c.setAttribute('aria-hidden', 'true');
    b.title = nm;
    b.setAttribute('aria-label', nm);
    b.appendChild(c);
    paintShape(c.getContext('2d'), {
      x: 28, y: 28, r: 0, k, c: '#000'
    }, 34);
    b.onclick = () => {
      lKind = k;
      labSync()
    };
    b.addEventListener('pointerenter', () => { hoveredShape = k; });
    b.addEventListener('pointerleave', () => { hoveredShape = null; });
    lSh.appendChild(b)
  });
  LCOL.forEach((col, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.setProperty('--c', col);
    b.style.setProperty('--swatch-ink', ['#12123a', '#1a26e0', '#7a3cff', '#087f8c'].includes(col) ? '#f1eeff': '#12123a');
    b.title = CN[i];
    b.setAttribute('aria-label', 'Colore ' + CN[i]);
    b.onclick = () => {
      lCol = i;
      if (lSel && lSel.c !== col) {
        snap();
        lSel.c = col;
        lUI();
        say('Elemento ricolorato: ' + CN[i])
      }
      labSync()
    };
    lCl.appendChild(b)
  });
  lBgB = $('#labbgs');
  LBG.forEach((col, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.setProperty('--c', col);
    b.style.setProperty('--swatch-ink', ['#12123a', '#1a26e0', '#7a3cff', '#087f8c'].includes(col) ? '#f1eeff': '#12123a');
    b.title = 'Sfondo ' + CN[LCOL.indexOf(col)];
    b.setAttribute('aria-label', 'Sfondo ' + CN[LCOL.indexOf(col)]);
    b.onclick = () => {
      snap();
      lBg = i;
      lUI()
    };
    lBgB.appendChild(b)
  });
  labSync();
  const lPos = e => {
    const r = labC.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) / r.width * LW, y: (e.clientY - r.top) / r.height * LH
    }
  };
  const lHit = p => {
    for (let i = lShapes.length - 1; i >= 0; i--) {
      const o = lShapes[i];
      const bounds = selectionBounds(o), cos = Math.cos(o.r), sin = Math.sin(o.r);
      const x = (p.x - o.x) * cos + (p.y - o.y) * sin;
      const y = -(p.x - o.x) * sin + (p.y - o.y) * cos;
      if (Math.abs(x) <= bounds.width / 2 + 12 && Math.abs(y) <= bounds.height / 2 + 12) return i
    }
    return -1
  };
  const lHandleHit = p => {
    if (!lSel || !lMark) return -1;
    const radius = Math.max(20, Math.min(56, 18 * LW / Math.max(1, labC.getBoundingClientRect().width)));
    const rotatePoint = rotationHandle(lSel);
    if (Math.hypot(p.x - rotatePoint.x, p.y - rotatePoint.y) < Math.min(radius, 40)) return 8;
    const handles = selectionHandles(lSel);
    let closest = -1, distance = radius;
    handles.forEach((handle, i) => {
      const next = Math.hypot(p.x - handle.x, p.y - handle.y);
      if (next < distance) {
        closest = i;
        distance = next
      }
    });
    return closest
  };
  labC.addEventListener('pointerdown', e => {
    const p = lPos(e);
    labC.setPointerCapture(e.pointerId);
    const handle = lHandleHit(p);
    if (handle === 8) {
      snap();
      lDrag = {o: lSel, mode: 'rotate', startAngle: Math.atan2(p.y - lSel.y, p.x - lSel.x), startRotation: lSel.r};
      return
    }
    if (handle >= 0) {
      snap();
      const handles = selectionHandles(lSel), bounds = selectionBounds(lSel), current = handles[handle];
      const opposite = handle < 4 ? (handle + 2) % 4 : 4 + (handle - 4 + 2) % 4;
      lDrag = {o: lSel, mode: handle < 4 ? 'resize' : 'stretch', anchor: handles[opposite], sx: current.sx, sy: current.sy,
        startSX: lSel.sx || 1, startSY: lSel.sy || 1, startWidth: bounds.width, startHeight: bounds.height,
        offsetX: p.x - current.x, offsetY: p.y - current.y,
        baseWidth: Math.max(1, bounds.width / (lSel.sx || 1)), baseHeight: Math.max(1, bounds.height / (lSel.sy || 1)), r: lSel.r};
      return
    }
    const i = lHit(p);
    if (i >= 0) {
      snap();
      const o = lShapes[i];
      lSel = o;
      lMark = true;
      lUI();
      lDrag = {
        o, dx: o.x - p.x, dy: o.y - p.y, mode: 'move'
      }
    } else {
      const o = {
        x: p.x, y: p.y, s: 40, r: Math.random() * 6.28, k: lKind, c: LCOL[lCol], b: performance.now() - 600
      };
      newShape(o, true);
      lDrag = {
        o, x0: p.x, y0: p.y, mode: 'size', moved: false
      }
    }
  });
  document.addEventListener('pointerdown', e => {
    if (page === 'lab' && e.target !== labC) lMark = false
  });
  labC.addEventListener('pointermove', e => {
    const p = lPos(e);
    if (!lDrag) {
      const handle = lHandleHit(p);
      labC.style.cursor = handle === 8 ? 'grab' : handle === 5 || handle === 7 ? 'ew-resize' : handle === 4 || handle === 6 ? 'ns-resize' : handle >= 0 ? (handle % 2 ? 'nesw-resize': 'nwse-resize') : lHit(p) >= 0 ? 'move': 'crosshair';
      return
    }
    const d = lDrag;
    if (d.mode === 'move') {
      d.o.x = p.x + d.dx;
      d.o.y = p.y + d.dy
    } else if (d.mode === 'rotate') {
      d.o.r = d.startRotation + Math.atan2(p.y - d.o.y, p.x - d.o.x) - d.startAngle
    } else if (d.mode === 'resize' || d.mode === 'stretch') {
      const cos = Math.cos(d.r), sin = Math.sin(d.r), dx = p.x - d.offsetX - d.anchor.x, dy = p.y - d.offsetY - d.anchor.y;
      const width = d.sx * (dx * cos + dy * sin) - 24;
      const height = d.sy * (-dx * sin + dy * cos) - 24;
      if (d.mode === 'resize') {
        const factor = clamp((width * d.startWidth + height * d.startHeight) / (d.startWidth ** 2 + d.startHeight ** 2),
          Math.max(.25 / d.startSX, .25 / d.startSY), Math.min(3 / d.startSX, 3 / d.startSY));
        d.o.sx = d.startSX * factor;
        d.o.sy = d.startSY * factor
      } else {
        if (d.sx) d.o.sx = clamp(width / d.baseWidth, .25, 3);
        if (d.sy) d.o.sy = clamp(height / d.baseHeight, .25, 3)
      }
      const bounds = selectionBounds(d.o), w = bounds.width / 2 + 12, h = bounds.height / 2 + 12;
      d.o.x = d.anchor.x + d.sx * w * cos - d.sy * h * sin;
      d.o.y = d.anchor.y + d.sx * w * sin + d.sy * h * cos
    } else {
      const dist = Math.hypot(p.x - d.x0, p.y - d.y0);
      if (dist > 6) d.moved = true;
      d.o.s = Math.max(40, dist * 2);
      d.o.r = Math.atan2(p.y - d.y0, p.x - d.x0)
    }
    lSl()
  });
  const lEnd = () => {
    if (lDrag && lDrag.mode === 'size' && !lDrag.moved) lDrag.o.s = 120 + Math.random() * 180;
    lDrag = null;
    lSl()
  };
  labC.addEventListener('pointerup', lEnd);
  labC.addEventListener('pointercancel', lEnd);
  labC.addEventListener('pointerleave', () => {
    if (!lDrag) labC.style.cursor = 'crosshair'
  });
  function lDel() {
    if (!lSel) return;
    snap();
    lShapes.splice(lShapes.indexOf(lSel), 1);
    lSel = null;
    lMark = false;
    lUI();
    say('Elemento eliminato');
    $('#labadd').focus()
  }
  labC.addEventListener('dblclick', e => {
    const i = lHit(lPos(e));
    if (i >= 0) {
      lSel = lShapes[i];
      lDel()
    }
  });
  $('#labadd').onclick = () => {
    newShape({
      x: 80 + Math.random() * (LW - 160), y: 80 + Math.random() * (LH - 260), s: 120 + Math.random() * 220, r: Math.random() * 6.28,
      k: lKind, c: LCOL[lCol], b: performance.now()
    });
    say('Forma aggiunta: ' + LN[lKind] + ' ' + CN[lCol])
  };
  $('#labaddtext').onclick = () => {
    const input = $('#lnewtext'), text = input.value.trim();
    if (!text) {
      input.focus();
      say('Scrivi il testo da inserire nel poster');
      return
    }
    newShape({x: LW / 2, y: LH / 2, s: 80, r: 0, k: 'text', text, c: LCOL[lCol], b: performance.now() - 550});
    say('Testo inserito nel poster')
  };
  $('#labupdatetext').onclick = () => {
    if (!lSel || lSel.k !== 'text') return;
    snap();
    lSel.text = $('#lnewtext').value;
    say('Testo aggiornato')
  };
  $('#labclr').onclick = () => {
    snap();
    lShapes = [];
    lSel = null;
    lMark = false;
    lUI();
    say('Poster pulito')
  };
  $('#labmix').onclick = () => {
    labMix(true);
    say('Nuova composizione')
  };
  function lUndo() {
    const h = lHist.pop();
    if (!h) {
      say('Niente da annullare');
      return
    }
    const d = JSON.parse(h);
    lShapes = d.s;
    lBg = d.bg;
    lSel = null;
    lMark = false;
    lUI();
    say('Azione annullata')
  }
  $('#lundo').onclick = lUndo;
  addEventListener('keydown', e => {
    if (page === 'lab' && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) {
      e.preventDefault();
      lUndo()
    }
  });
  $('#lsel').addEventListener('change', event => {
    lSel = event.target.value === '' ? null : lShapes[Number(event.target.value)] || null;
    lMark = false;
    lUI()
  });
  $('#lshape-blend').addEventListener('change', e => {
    if (!lSel) return;
    snap();
    lSel.blend = e.target.checked;
    say('Sovrapposizione per questo elemento ' + (lSel.blend ? 'attiva': 'disattivata'))
  });
  [['lx', 'x'], ['ly', 'y'], ['ls', 's'], ['lr', 'r']].forEach(([id, k]) => $('#' + id).addEventListener('input', e => {
    if (!lSel) return;
    snapT();
    lSel[k] = k === 'r' ? e.target.value * Math.PI / 180: + e.target.value
  }));
  [['lw', 'sx'], ['lh', 'sy']].forEach(([id, key]) => $('#' + id).addEventListener('input', e => {
    if (!lSel) return;
    snapT();
    lSel[key] = Number(e.target.value) / 100;
    lSl()
  }));
  $('#ldup').onclick = () => {
    if (!lSel) return;
    newShape({
      ...lSel, x: Math.min(LW, lSel.x + 40), y: Math.min(LH, lSel.y + 40), b: performance.now()
    });
    say('Forma duplicata')
  };
  $('#lfr').onclick = () => {
    if (!lSel) return;
    snap();
    lShapes.push(lShapes.splice(lShapes.indexOf(lSel), 1)[0]);
    lUI();
    say('Elemento portato in primo piano')
  };
  $('#lbk').onclick = () => {
    if (!lSel) return;
    snap();
    lShapes.unshift(lShapes.splice(lShapes.indexOf(lSel), 1)[0]);
    lUI();
    say('Elemento portato dietro gli altri')
  };
  $('#ldel').onclick = lDel;
  [['lrotateleft', -1], ['lrotateright', 1]].forEach(([id, direction]) => $('#' + id).onclick = () => {
    if (!lSel) return;
    snap();
    lSel.r += direction * Math.PI / 12;
    lSl();
    say('Elemento ruotato')
  });
  $('#lcap').addEventListener('input', lUI);
  // salvataggio: anteprima con scarica, copia e condividi (funziona anche dove il download diretto è bloccato)
  const exD = $('#lexp'), exI = $('#lexi');
  let exBlob = null, exFrom = null;
  function exClose() {
    if (exD.hidden) return;
    exD.hidden = true;
    URL.revokeObjectURL(exI.src);
    exI.removeAttribute('src');
    exBlob = null;
    exFrom && exFrom.focus()
  }
  const exName = () => 'poster-lab-' + String(lNo).padStart(3, '0') + '.png';
  $('#labdl').onclick = () => {
    labDraw(performance.now() + 9999, true);
    labC.toBlob(bl => {
      if (!bl) return;
      exBlob = bl;
      exI.src = URL.createObjectURL(bl);
      exI.alt = 'Anteprima del poster: ' + (capTxt() || 'senza titolo');
      $('#lxsh').hidden = !(navigator.canShare && navigator.canShare({
        files: [new File([bl], exName(), {
          type: 'image/png'
        })]
      }));
      $('#lxcp').hidden = !(navigator.clipboard && window.ClipboardItem);
      exFrom = document.activeElement;
      exD.hidden = false;
      $('#lxd').focus()
    })
  };
  $('#lxd').onclick = () => {
    const a = document.createElement('a');
    a.href = exI.src;
    a.download = exName();
    document.body.appendChild(a);
    a.click();
    a.remove();
    $('#lxm').textContent = 'Download avviato. Se non parte, tieni premuto o clic destro sull\u2019immagine e scegli \u00abSalva immagine\u00bb.';
    say('Download avviato')
  };
  $('#lxcp').onclick = async() => {
    try {
      await navigator.clipboard.write([new ClipboardItem({
        'image/png': exBlob
      })]);
      $('#lxm').textContent = 'Immagine copiata negli appunti.'
    } catch (_) {
      $('#lxm').textContent = 'Copia non riuscita: salva l\u2019immagine dal menu del clic destro.'
    }
  };
  $('#lxsh').onclick = async() => {
    try {
      await navigator.share({
        files: [new File([exBlob], exName(), {
          type: 'image/png'
      })], title: capTxt() || 'Poster Lab'
      })
    } catch (_) {
    }
  };
  $('#lxx').onclick = exClose;
  exD.addEventListener('click', e => {
    if (e.target === exD) exClose()
  });
  addEventListener('keydown', e => {
    if (exD.hidden) return;
    if (e.key === 'Escape') exClose();
    if (e.key === 'Tab') {
      const f = [...exD.querySelectorAll('button:not([hidden])')], i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        f[f.length - 1].focus()
      } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) {
        e.preventDefault();
        f[0].focus()
      }
    }
  });
  function openLabIntro() {
    const intro = $('#lab-intro');
    if (!intro.hidden) return;
    intro.hidden = false;
    if (typeof intro.showModal === 'function') intro.showModal();
    else intro.setAttribute('open', '');
    $('#lab-intro-close').focus({preventScroll: true})
  }
  function closeLabIntro(restoreFocus = true) {
    const intro = $('#lab-intro');
    if (intro.hidden) return;
    if (typeof intro.close === 'function') intro.close();
    else intro.removeAttribute('open');
    intro.hidden = true;
    if (restoreFocus && page === 'lab') $('#lab-intro-open').focus({preventScroll: true})
  }
  $('#lab-intro-open').onclick = openLabIntro;
  $('#lab-intro-close').onclick = () => closeLabIntro();
  $('#lab-intro-start').onclick = () => closeLabIntro();
  $('#lab-intro').addEventListener('cancel', event => {
    event.preventDefault();
    closeLabIntro()
  });
  $('#lab-intro').addEventListener('click', event => {
    if (event.target !== $('#lab-intro')) return;
    const rect = $('#lab-intro').getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeLabIntro()
  });
  addEventListener('keydown', event => {
    if ($('#lab-intro').hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); closeLabIntro() }
  });
  function showLabSection(section) {
    $('.lcl').classList.toggle('show-effects', section === 'effects');
    $('.lcl').classList.toggle('show-colors', section === 'colors');
    $('#lshow-elements').setAttribute('aria-pressed', section === 'elements');
    $('#lshow-colors').setAttribute('aria-pressed', section === 'colors');
    $('#lshow-effects').setAttribute('aria-pressed', section === 'effects')
  }
  $('#lshow-elements').onclick = () => showLabSection('elements');
  $('#lshow-colors').onclick = () => showLabSection('colors');
  $('#lshow-effects').onclick = () => showLabSection('effects');
  addEventListener('resize', () => { if (page === 'lab') lUI() });
  $('#lacc').onclick = event => {
    AS.labctl = AS.labctl ? 0: 1;
    aApply();
    if (AS.labctl) {
      say('Regolazioni di precisione aperte');
      if (event.detail === 0) $('#lsel').focus({preventScroll: true})
    } else say('Regolazioni di precisione chiuse')
  };
  const lEffect = (buttonId, rangeId, outputId, get, set, fallback) => {
    const button = $('#' + buttonId), range = $('#' + rangeId), output = $('#' + outputId);
    const sync = () => {
      button.setAttribute('aria-pressed', !!get());
      output.value = range.value + '%'
    };
    button.onclick = () => {
      set(!get());
      if (get() && Number(range.value) === 0) range.value = fallback;
      sync();
      say(button.textContent + (get() ? ' attiva': ' disattivata'))
    };
    range.addEventListener('input', () => {
      set(Number(range.value) > 0);
      sync()
    });
    sync()
  };
  lEffect('labgr', 'labgrain', 'labgrainvalue', () => lGr, v => lGr = v, 35);
  lEffect('labml', 'labblend', 'labblendvalue', () => lBl, v => lBl = v, 100);
  lEffect('labvg', 'labvignette', 'labvignettevalue', () => lVg, v => lVg = v, 45);
  addEventListener('keydown', e => {
    if (page !== 'lab' || !lSel || !exD.hidden || !$('#lab-intro').hidden || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName)) return;
    const st = e.shiftKey ? 40: 10, gr = () => lSel.s = Math.min(lSel.k === 'text' ? 420 : 600, lSel.s + st), A = {
      ArrowLeft: () => lSel.x -= st, ArrowRight: () => lSel.x += st, ArrowUp: () => lSel.y -= st, ArrowDown: () => lSel.y += st, '[': () => lSel.r -= .15,
      ']': () => lSel.r += .15, '+': gr, '=': gr, '-': () => lSel.s = Math.max(40, lSel.s - st), Delete: lDel, Backspace: lDel
    }
    [e.key];
    if (!A) return;
    e.preventDefault();
    if (A !== lDel) snapT();
    A();
    lSl()
  });
  labReady = true;
  document.addEventListener('languagechange', () => {
    if (page === 'book') openBook(route0);
    renderManifesto();
    pt.splice(0, pt.length, ...mk($('#pt'), 'Progetti'));
    at.splice(0, at.length, ...mk($('#at'), 'Ciao, sono ' + NAME.split(' ')[0] + '.'));
    lUI();
  });
  lUI();
  // Aprire la rotta iniziale solo quando tutte le sezioni sono pronte.
  if (routeNow() !== 'home') show(routeNow());
  else setActive('home');
  requestAnimationFrame(frame);
  // Il comportamento dei link risiede nel JavaScript, non negli attributi HTML.
  $('.back-top').addEventListener('click', event => {
    event.preventDefault();
    scrollTo({
      top: 0, behavior: reduce ? 'auto': 'smooth'
    });
  });
})();
