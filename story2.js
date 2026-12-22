window.STORY2 = {
  title: "Julias Jahr",
  subtitle: "Ein Weihnachtsabenteuer in vier Ziffern, gebaut von Jannis mit ganz viel Liebe und ein bisschen zu wenig Schlaf",

  prolog: {
    appName: "Funke",
    intro: [
      "Vor ein paar Jahren. Ein ganz normaler Abend, ein Sofa, ein Handy und eine App namens Funke.",
      "Jannis: Ja, Schatz, wir wissen beide, dass das eigentlich Tinder war. Aber hier heißt es Funke, das klingt romantischer.",
      "Jannis: Wisch dich durch. Links heißt nein, rechts heißt ja. Und ich verrate dir schon mal: Dein Daumen hat Geschmack."
    ],
    candidates: [
      {
        id: "kevin",
        name: "Kevin",
        age: 31,
        bio: "Beinpresse ist mein Lebensgefühl. Suche jemanden, der mir beim Proteinshake schütteln zuschaut.",
        look: "muskel",
        rightSwipeComment: "Nee, dein Daumen weiß es besser. Kevin hätte dich nach dem ersten Date gefragt, wie viel du drückst."
      },
      {
        id: "torben",
        name: "Torben",
        age: 34,
        bio: "Angler aus Leidenschaft. Auf meinem Profilbild halte ich einen Zander. Der Zander ist der Hübschere von uns.",
        look: "fisch",
        rightSwipeComment: "Ehrlich? Für einen Zander? Nee, dein Daumen weiß es besser. Weiterwischen."
      },
      {
        id: "marco",
        name: "Marco",
        age: 29,
        bio: "Mein Auto hat einen Namen, meine Pflanzen nicht. Erstes Date gerne im Autohaus, da kenne ich mich aus.",
        look: "auto",
        rightSwipeComment: "Nee, dein Daumen weiß es besser. Marco hätte dich im Leasingvertrag erwähnt, aber nicht im Herzen."
      },
      {
        id: "finn",
        name: "Finn",
        age: 27,
        bio: "Yogalehrer, Barfußläufer, Matcha. Ich glaube an Energien und daran, dass Schuhe überbewertet sind.",
        look: "yoga",
        rightSwipeComment: "Om. Nee, dein Daumen weiß es besser. Finn hätte nie Hausschuhe getragen, das wäre auf Dauer nichts geworden."
      }
    ],
    afterCandidate: {
      id: "dj_lukas",
      name: "DJ Lukas",
      age: 33,
      bio: "Lege jedes Wochenende auf, meistens bei Geburtstagen meiner Cousins. Mein Lieblingsgenre: laut.",
      look: "dj",
      rightSwipeComment: "Nee, dein Daumen weiß es besser. Und irgendwas fehlt hier noch, oder? Da war doch so einer mit Brille und Bienen."
    },
    jannis: {
      name: "Jannis",
      age: "damals mit etwas mehr Jannis dran",
      bio: "Jannis, Ingenieur. Mag Bienen, lange Läufe und gute Gespräche.",
      leftSwipeComment: "Moment, links? Den Ingenieur mit der Brille und dem Kuschelfaktor? Das war bestimmt nur ein Versehen deines Daumens.",
      secondChance: "Zweite Chance. Ich geb nicht so schnell auf. Ich bin Triathlet, ich kenne mich mit langen Strecken aus."
    },
    match: {
      headline: "Es hat gefunkt!",
      lines: [
        "Julia und Jannis mögen sich gegenseitig.",
        "Jannis: Du hast den kuscheligen Typen mit der Brille nach rechts gewischt. Bis heute die beste Entscheidung, die je ein Daumen getroffen hat.",
        "Jannis: Und ja, inzwischen ist deutlich weniger von mir da. Skinny, sagt man heute. Du kennst noch das Original, Schatz."
      ]
    },
    transition: "Ein paar Jahre, zwei Töchter und einen Bauernhof später …"
  },

  intro: [
    "Heiligabend auf dem Hof in Fronderath. Leichter Schnee, die Bienen schlafen, und irgendwas liegt in der Luft.",
    "Jannis: Schatz, dein Geschenk wartet auf dem Weihnachtsmarkt. In einer großen Kiste. Mit Zahlenschloss.",
    "Jannis: Die vier Ziffern hab ich an den Orten unseres Jahres versteckt. Du findest sie, ich kenne dich. Gründlich bist du ja.",
    "Lotti: Mama, ich weiß, wo eine Ziffer ist! Aber ich darf nix sagen. Papa hat mir dafür einen Keks gegeben.",
    "Lene: Keks!",
    "Jannis: Dein Fotoalbum hast du schon dabei. Da kommt jedes Bild rein, das du unterwegs findest. Viel Spaß, mein Herz."
  ],

  defaults: {
    cantUse: [
      "Das klappt so nicht.",
      "Kreative Idee. Funktioniert aber leider nicht.",
      "Nee. Selbst Jannis als Ingenieur würde sagen: Das passt nicht zusammen.",
      "Das Universum schüttelt höflich den Kopf.",
      "Hm. Vielleicht später. Oder nie."
    ],
    cantCombine: [
      "Das zusammen ergibt höchstens Chaos.",
      "Das klappt so nicht. Und auch nicht, wenn du es nochmal versuchst.",
      "Nicht mal ein Ingenieur mit Panzertape bekommt das kombiniert.",
      "Die beiden Sachen mögen sich nicht. Passiert in den besten Inventaren."
    ],
    cantTake: [
      "Das bleibt besser, wo es ist.",
      "Zu schwer, zu festgeschraubt oder einfach nicht deins.",
      "Nett gemeint, aber das passt nicht in deine Tasche.",
      "Wenn du das mitnimmst, sucht Jannis es drei Tage lang."
    ]
  },

  places: {
    hof: {
      name: "Der Hof in Fronderath",
      enter: [
        "Der Hof im Schnee. Es riecht nach Holz, Kälte und ein ganz kleines bisschen nach Bienenwachs.",
        "Lotti: Mama, wir fahren nachher noch weg, oder? Papa hat so geheimnisvoll geguckt."
      ],
      desc: {
        jannis: "Jannis im Imkeranzug. Mitten im Winter. Er sagt, er schaut nur kurz nach den Mädels. Das sagt er seit einer Stunde.",
        lotti: "Lotti mit Wintermütze und roten Wangen. Sie sieht aus, als wüsste sie mehr, als sie verraten darf.",
        lene: "Lene sitzt auf dem Schlitten und hat eine Hand ganz fest in der Jackentasche. Verdächtig.",
        scheune: "Die Scheune. Das Tor steht offen. Davor Jannis' Werkbank, also ein Ort voller Projekte, die alle fast fertig sind.",
        werkbank: "Die Werkbank. Schrauben, Kabel, ein halber Bienenrahmen und irgendwas, das Jannis Prototyp nennt.",
        kueche: "Das Küchenfenster. Drinnen die Schublade, in der alles landet, was keinen eigenen Platz hat.",
        auto: "Das Familienauto. Zündschloss leer, Schlüssel weg. Irgendwer in dieser Familie weiß, wo er ist.",
        bienenstock: "Die Bienenstöcke unter ihrer Winterhaube. Drinnen kuscheln sich ein paar tausend Mädels warm. Psst.",
        vogelhaus: "Das Vogelhaus, gebaut von Jannis. Statisch völlig überdimensioniert. Hält vermutlich auch einem Sturm stand."
      },
      items: {
        smoker: "Der Smoker. Eine Blechkanne mit Blasebalg. Mit Rauch werden die Bienen ruhig. Leer und kalt bringt er aber gar nichts.",
        streichhoelzer: "Eine Schachtel Streichhölzer aus der Küchenschublade. Lag zwischen Gummibändern, Batterien und drei Kronkorken.",
        smoker_an: "Der Smoker qualmt gemütlich vor sich hin. Riecht nach Lagerfeuer und ein bisschen nach Sommer.",
        honig: "Ein Glas Honig vom eigenen Hof. Auf dem Etikett steht in Jannis' Handschrift: Los Nr. 2.",
        autoschluessel: "Der Autoschlüssel. Ein bisschen klebrig. Lene hat ihn offenbar sehr lieb gehabt.",
        album: "Unser Fotoalbum. Da ist schon ein Teil von 2026 drin. Der Rest kommt heute dazu."
      }
    },

    invita: {
      name: "InVita Köln, Praxis Integrana",
      enter: [
        "InVita in Köln. Das Gesundheitszentrum, das ihr zwei euch aus dem Nichts ausgedacht habt. Und mittendrin deine Praxis.",
        "Es ist kühl hier drin. Irgendwer hat wohl an den Sicherungen rumgespielt. Und im Wartebereich sitzt jemand und hustet."
      ],
      desc: {
        rezeption: "Der Empfangstresen. Aufgeräumt, wie alles hier. Eine Tasse steht da und wartet auf ihren Einsatz.",
        terminbuch: "Das Terminbuch. Voll wie immer. Beim 24.12. klebt ein Zettel in einer Handschrift, die du sehr gut kennst.",
        regal: "Das Kräuterregal, sauber beschriftet und nach Farbe sortiert. Ganz oben die Lindenblüten-Thymian-Mischung. Zu hoch.",
        leiter: "Eine kleine Trittleiter in der Ecke. Unspektakulär, aber heute die Heldin des Tages.",
        wasserkocher: "Der Wasserkocher. Du drückst den Schalter, nichts passiert. Kein Strom, kein Tee, keine Gnade.",
        sicherungskasten: "Vier Schalter: Licht 300 W, Wasserkocher 2000 W, Heizung 1500 W, Musik 50 W. Zettel dran: Nie mehr als zwei gleichzeitig!",
        liege: "Die Behandlungsliege. Frisch bezogen, mit Wärmekissen. Hier hören Menschen auf, sich zu verstellen.",
        schild: "Das InVita-Schild. Jedes Mal, wenn du daran vorbeigehst, darfst du ein kleines bisschen stolz sein. Das ist dein Werk.",
        patientin: "Frau Berg. Wanderschuhe, Wollschal, Taschentuch. Sie schnieft und friert trotzdem tapfer vor sich hin."
      },
      items: {
        leiter: "Die Trittleiter. Drei Stufen zum Glück, oder zumindest zum obersten Regalfach.",
        kraeuter: "Lindenblüten-Thymian-Mischung. Deine eigene Rezeptur, natürlich perfekt dosiert und beschriftet.",
        tasse: "Eine Tasse mit dem Integrana-Logo. Leer. Noch.",
        heisses_wasser: "Eine Tasse heißes Wasser. Fehlt nur noch das Wichtigste.",
        tee: "Ein dampfender Lindenblüten-Thymian-Tee. Riecht nach Gesundwerden und ein bisschen nach Oma.",
        gondelticket: "Ein Gondelticket für die Bergbahn, Berg und Tal. Frau Bergs Name steht noch drauf, aber das sieht keiner so eng."
      }
    },

    berge: {
      name: "Urlaub in den Bergen",
      enter: [
        "Die Berge im Herbstkleid. Ein See wie ein Spiegel, ein Schiff, eine Gondel und ein Gasthaus mit Terrasse.",
        "Weiter vorne auf dem Weg stehen Rehe. Sie wirken nicht so, als hätten sie vor, demnächst Platz zu machen."
      ],
      desc: {
        wirtin: "Resi, die Wirtin. Schürze, Bleistift hinterm Ohr und ein Kreuzworträtsel, das sie offenbar persönlich beleidigt.",
        rehe: "Die Rehe gucken dich an, als würdest du ihnen etwas schulden. Am Weg zur Talstation kommst du so nicht vorbei.",
        talstation: "Die Talstation der Gondel. Ohne Ticket lässt dich das Drehkreuz nicht durch. Es ist sehr streng.",
        gondel: "Eine kleine rote Gondel. Jannis hat damals so getan, als wäre ihm das völlig egal. Hat sich aber festgehalten.",
        gipfelkreuz: "Das Gipfelkreuz. Hier oben ist die Luft klar und alles da unten plötzlich ganz klein und ganz schön.",
        fernrohr: "Ein Münzfernrohr. Ist zum Glück kaputt und funktioniert deshalb umsonst. Blick ins Tal garantiert.",
        see: "Der See. So still, dass sich die Berge darin anschauen können. Lotti wollte unbedingt Steine werfen.",
        schiff: "Das Ausflugsschiff. Lotti war damals Kapitänin, Lene zuständig für sehr lautes Winken.",
        infotafel: "Infotafel: Der Hummelkogel (2.143 m) überragt den See. Er heißt so, weil im Sommer an seinen Hängen unzählige Hummeln summen."
      },
      items: {
        karotten: "Ein Bund Karotten aus Resis Küche. Knackig, orange und für Rehe offenbar unwiderstehlich.",
        gondelticket: "Das Gondelticket von Frau Berg. Berg und Tal. Fühlt sich an wie eine Eintrittskarte in den Urlaub."
      }
    },

    markt: {
      name: "Weihnachtsmarkt",
      enter: [
        "Der Weihnachtsmarkt am Abend. Lichter, Schnee und der Duft von gebrannten Mandeln. Irgendwo läuft Last Christmas.",
        "Und da steht sie: eine riesige Kiste mit Schleife und Zahlenschloss. Daneben ein Glühweinstand mit einem Mann in Mütze."
      ],
      desc: {
        kiste: "Die Geschenkkiste. Riesig, mit roter Schleife und einem Zahlenschloss mit vier Rädchen. Da drin ist es also.",
        gluehweinstand: "Der Glühweinstand von Herrn Klaus. Es dampft, es duftet, und Herr Klaus winkt dir ziemlich wissend zu.",
        baum: "Der große Weihnachtsbaum. Lotti behauptet, sie hat beim Schmücken geholfen. Lene hat eine Kugel abgeleckt.",
        karussell: "Das Kinderkarussell. Ein Feuerwehrauto, ein Schwan und ein Pferd mit sehr entschlossenem Blick.",
        jannis: "Jannis mit Mütze und Glühwein. Er versucht, unauffällig zu gucken. Es gelingt ihm überhaupt nicht.",
        lotti: "Lotti hüpft von einem Bein aufs andere. Ob vor Kälte oder vor Aufregung, weiß keiner so genau.",
        lene: "Lene mit Bommelmütze und einer gebrannten Mandel in jeder Hand. Sie ist zufrieden mit ihrem Leben."
      }
    }
  },

  talks: {
    lotti_hof: {
      start: {
        lines: ["Lotti: Mama! Hast du gesehen, es schneit! Ich hab schon einen Schneemann gebaut. Also, einen kleinen. Einen Schneebaby."],
        options: [
          { text: "Weißt du, wo die Autoschlüssel sind?", next: "schluessel" },
          { text: "Weißt du, was Papa versteckt hat?", next: "geheimnis" },
          { text: "Wie haben Papa und ich uns eigentlich kennengelernt?", next: "kennenlernen" },
          { text: "Ich muss weiter, Spatz.", next: "end" }
        ]
      },
      schluessel: {
        lines: [
          "Lotti: Lene hat die Schlüssel. Die gibt sie nur gegen was Süßes.",
          "Lotti: Und Kekse sind alle. Die hab ich gegessen. Also, die hat Papa mir gegeben, das zählt nicht."
        ],
        options: [
          { text: "Was Süßes also. Danke, Detektivin.", next: "end", sets: "weiss_lene_schluessel" },
          { text: "Und wenn ich Lene einfach lieb frage?", next: "lieb_fragen", sets: "weiss_lene_schluessel" }
        ]
      },
      lieb_fragen: {
        lines: ["Lotti: Mama. Das ist Lene. Das hat noch nie funktioniert. Die verhandelt besser als Papa."],
        options: [
          { text: "Stimmt leider.", next: "end" }
        ]
      },
      geheimnis: {
        lines: [
          "Lotti: Ich sag nix. Wirklich nicht. Nur, dass es eine Kiste ist. Und dass da ein Schloss dran ist. Mehr sag ich nicht.",
          "Lotti: Oh. Das war schon zu viel, oder?"
        ],
        options: [
          { text: "Nein, gar nicht. Du bist sehr verschwiegen.", next: "start" },
          { text: "Was hat Papa dir noch erzählt?", next: "mehr" }
        ]
      },
      mehr: {
        lines: ["Lotti: Dass du alle Rätsel löst, weil du die Klügste bist. Und dass er sich schon auf dein Gesicht freut."],
        options: [
          { text: "Das hat er gesagt? Okay, dann los.", next: "start" }
        ]
      },
      kennenlernen: {
        lines: [
          "Lotti: Papa sagt, über eine App. Du hast ihn nach rechts gewischt, und da war er noch viel kuscheliger als heute.",
          "Lotti: Was heißt nach rechts wischen?"
        ],
        options: [
          { text: "Das heißt: Ich hab ihn sofort gemocht.", next: "gemocht" },
          { text: "Das erklär ich dir, wenn du dreißig bist.", next: "dreissig" }
        ]
      },
      gemocht: {
        lines: ["Lotti: Ich mag Papa auch. Aber ich hab ihn nicht gewischt. Ich hab ihn nur gekitzelt."],
        options: [
          { text: "Zählt auch.", next: "start" }
        ]
      },
      dreissig: {
        lines: ["Lotti: Dreißig? Das ist ja älter als Papa! Oder? Wie alt ist Papa eigentlich?"],
        options: [
          { text: "Ganz egal. Zurück zum Thema.", next: "start" }
        ]
      }
    },

    lene_hof: {
      start: {
        lines: ["Lene: Mama!"],
        options: [
          { text: "Hast du die Autoschlüssel, Mäuschen?", next: "schluessel", requires: "weiss_lene_schluessel" },
          { text: "Was hast du da in der Tasche?", next: "tasche" },
          { text: "Gibst du Mama ein Küsschen?", next: "kuss" },
          { text: "Tschüss, Mäuschen.", next: "end" }
        ]
      },
      schluessel: {
        lines: ["Lene: Meins!", "Lene schaut dich an und streckt die andere Hand aus. Erwartungsvoll. Ohne Schlüssel."],
        options: [
          { text: "Und wenn ich dir was Süßes gebe?", next: "suess" },
          { text: "Bitte, bitte?", next: "bitte" }
        ]
      },
      suess: {
        lines: ["Lene: Honig!"],
        options: [
          { text: "Honig also. Mal sehen, was sich machen lässt.", next: "end" }
        ]
      },
      bitte: {
        lines: ["Lene: Nö."],
        options: [
          { text: "Respekt. Klare Ansage.", next: "start" }
        ]
      },
      tasche: {
        lines: ["Lene: Geheimnis!"],
        options: [
          { text: "Ein Geheimnis also. Wie bei Lotti.", next: "start" }
        ]
      },
      kuss: {
        lines: ["Lene gibt dir ein sehr feuchtes Küsschen. Mit ganz viel Liebe und ein bisschen Schnee.", "Lene: Mama lieb!"],
        options: [
          { text: "Mama dich auch.", next: "start" }
        ]
      }
    },

    jannis_hof: {
      start: {
        lines: ["Jannis: Da ist ja meine Lieblingsspielerin. Na, schon eine Spur gefunden?"],
        options: [
          { text: "Kannst du mir ein Glas Honig holen?", next: "honig", requires: "weiss_lene_schluessel" },
          { text: "Wo ist die erste Ziffer?", next: "ziffer" },
          { text: "Was machst du im Winter im Imkeranzug?", next: "anzug" },
          { text: "Erzähl mir nochmal, wie wir uns kennengelernt haben.", next: "tinder" },
          { text: "Bis gleich, Imker.", next: "end" }
        ]
      },
      honig: {
        lines: [
          "Jannis: Honig für Lene, verstehe. Die verhandelt wirklich wie ein Profi. Ich weiß gar nicht, von wem sie das hat.",
          "Jannis: Problem: Die Mädels sind im Winter grantig. Ohne Rauch geh ich da nicht ran. Ich brauch den Smoker, angezündet."
        ],
        options: [
          { text: "Und wo ist der Smoker?", next: "smoker_wo", sets: "weiss_smoker" },
          { text: "Du bist doch Grenzsprenger. Geh einfach so ran.", next: "grenzsprenger", sets: "weiss_smoker" }
        ]
      },
      smoker_wo: {
        lines: [
          "Jannis: Auf der Werkbank vor der Scheune. Und Feuer gibt es am Küchenfenster. Irgendwo zwischen Gummibändern und Batterien."
        ],
        options: [
          { text: "Alles klar, bin gleich zurück.", next: "end" },
          { text: "Du hast doch eh schon alles geplant, oder?", next: "geplant" }
        ]
      },
      grenzsprenger: {
        lines: [
          "Jannis: Grenzen sprengen ja, Bienenstiche sammeln nein. Ich bin mutig, aber nicht doof.",
          "Jannis: Der Smoker liegt auf der Werkbank vor der Scheune. Streichhölzer liegen am Küchenfenster."
        ],
        options: [
          { text: "Feigling. Aber ein süßer.", next: "end" }
        ]
      },
      geplant: {
        lines: ["Jannis: Ich bin Ingenieur, Schatz. Ich hab sogar einen Plan B für den Plan B. Den hab ich nur leider verlegt."],
        options: [
          { text: "Typisch.", next: "end" }
        ]
      },
      ziffer: {
        lines: ["Jannis: Ich sag mal so: Die erste Ziffer ist ziemlich süß. Und klebrig. Mehr verrate ich nicht."],
        options: [
          { text: "Süß und klebrig? Du meinst Lene?", next: "lene_witz" },
          { text: "Okay, ich hab da eine Ahnung.", next: "start" }
        ]
      },
      lene_witz: {
        lines: ["Jannis: Lene ist süß und klebrig, das stimmt. Aber keine Ziffer. Denk mal an meine Mädels im Stock."],
        options: [
          { text: "Verstanden.", next: "start" }
        ]
      },
      anzug: {
        lines: ["Jannis: Ich schau nach den Bienen. Und nein, der Anzug macht nicht dick. So skinny wie heute war ich damals auf Tinder noch lange nicht."],
        options: [
          { text: "Den kuscheligen Typen hab ich aber auch nach rechts gewischt.", next: "rechts" },
          { text: "Du siehst aus wie ein Astronaut.", next: "astronaut" }
        ]
      },
      rechts: {
        lines: ["Jannis: Und ich bin bis heute dankbar. Mein Profilbild war ehrlich gesagt eher Mut als Fotografie."],
        options: [
          { text: "Es war perfekt.", next: "start" }
        ]
      },
      astronaut: {
        lines: ["Jannis: Ein kleiner Schritt für einen Imker, ein großer Schritt für die Imkerei. Danke, ich weiß."],
        options: [
          { text: "Zurück zur Erde, bitte.", next: "start" }
        ]
      },
      tinder: {
        lines: [
          "Jannis: Ich hatte ein Profil, auf dem ich aussah wie ein Teddybär mit Brille. Und du hast trotzdem nach rechts gewischt.",
          "Jannis: Ich sag immer: Andere haben im Lotto gewonnen. Ich hab bei Tinder gewonnen."
        ],
        options: [
          { text: "Ich hab halt einen Blick für Potenzial.", next: "potenzial" },
          { text: "Ich war mir damals gar nicht so sicher.", next: "unsicher" }
        ]
      },
      potenzial: {
        lines: ["Jannis: Potenzial. Das schreib ich mir auf. Steht dann auf meinem Grabstein: Er hatte Potenzial, sie hat es gesehen."],
        options: [
          { text: "Jetzt aber weiter.", next: "start" }
        ]
      },
      unsicher: {
        lines: ["Jannis: Dein Daumen war sich aber sicher. Und auf deinen Daumen ist Verlass. Der hat auch dieses Spiel hier im Griff."],
        options: [
          { text: "Charmeur.", next: "start" }
        ]
      }
    },

    jannis_hof_smoker: {
      start: {
        lines: ["Jannis: Der Honig ist geholt, die Mädels sind wieder eingekuschelt und ich hab nur einen Stich. Am Ego."],
        options: [
          { text: "Wie war es bei den Bienen?", next: "bienen" },
          { text: "Was steht auf dem Etikett?", next: "etikett", requires: "honig" },
          { text: "Danke, Schatz.", next: "end" }
        ]
      },
      bienen: {
        lines: ["Jannis: Grantig, aber gesund. Sie lassen dich grüßen. Also, eigentlich haben sie gebrummt, aber ich übersetze frei."],
        options: [
          { text: "Grüß zurück.", next: "start" }
        ]
      },
      etikett: {
        lines: ["Jannis: Lies mal genau. Ich hab die Etiketten extra beschriftet. Wie eine gewisse Heilpraktikerin ihre Kräuter."],
        options: [
          { text: "Los Nr. 2. Erwischt.", next: "end" }
        ]
      }
    },

    frau_berg: {
      start: {
        lines: [
          "Frau Berg: Hatschi! Oh, entschuldigen Sie. Ich wollte eigentlich nur kurz Hallo sagen, aber jetzt sitze ich hier schon seit einer Stunde.",
          "Frau Berg: Ich hab diese Erkältung und in zwei Wochen will ich in die Berge. Wandern! Was soll ich bloß machen?"
        ],
        options: [
          { text: "Sie brauchen Ruhe, Wärme und einen Lindenblüten-Thymian-Tee.", next: "richtig", sets: "frau_berg_beraten" },
          { text: "Sie sollten sofort einen Triathlon machen. Härtet ab.", next: "triathlon" },
          { text: "Drei Gläser Honig pur, am besten auf einmal.", next: "honig" },
          { text: "Gute Besserung, ich schau später nochmal.", next: "end" }
        ]
      },
      triathlon: {
        lines: ["Frau Berg: Ein Triathlon? Mit Schnupfen? Sie klingen wie mein Neffe. Der ist Ingenieur. Der hört auch nie auf seinen Körper."],
        options: [
          { text: "Stimmt, das war ein schlechter Rat. Ich kenne da auch so einen.", next: "start" }
        ]
      },
      honig: {
        lines: ["Frau Berg: Drei Gläser? Da klebt mir ja der Schal am Hals fest. Haben Sie noch eine andere Idee?"],
        options: [
          { text: "Ja, hab ich. Moment.", next: "start" }
        ]
      },
      richtig: {
        lines: [
          "Frau Berg: Ruhe und Wärme. Ach, das klingt so vernünftig. Sie sind ja wirklich gut. Kein Wunder, dass hier alle von Ihnen schwärmen.",
          "Frau Berg: Ein Tee wär jetzt himmlisch. Aber hier ist es so kalt, ich glaube, der Strom spinnt."
        ],
        options: [
          { text: "Ich kümmere mich drum.", next: "end" },
          { text: "Wohin geht es denn in den Bergen?", next: "berge" }
        ]
      },
      berge: {
        lines: ["Frau Berg: An einen See mit Gondel. Ich hab sogar schon ein Ticket. Ob ich es dieses Jahr noch nach oben schaffe, weiß der Himmel."],
        options: [
          { text: "Erst mal kriegen wir Sie wieder fit.", next: "end" }
        ]
      },
      danach: {
        lines: ["Frau Berg: Dieser Tee! Ich fühl mich schon viel besser. Und grüßen Sie Ihren Mann, der war vorhin hier und hat so geheimnisvoll gelächelt."],
        options: [
          { text: "Geheimnisvoll? Das passt.", next: "end" }
        ]
      }
    },

    resi: {
      start: {
        lines: ["Resi: Grüß Gott! Wollen S' was essen? Kaiserschmarrn ist aus, Knödel sind aus, aber Liebe ist immer da."],
        options: [
          { text: "Hätten Sie ein paar Karotten für die Rehe?", next: "karotten" },
          { text: "Woran rätseln Sie denn da?", next: "raetsel", sets: "resi_raetsel_offen" },
          { text: "Ich weiß jetzt den Berg!", next: "antwort", requires: "resi_raetsel_offen" },
          { text: "Danke, ich schau mich erst mal um.", next: "end" }
        ]
      },
      karotten: {
        lines: [
          "Resi: Karotten hab ich. Aber umsonst gibt's bei mir nur das Lächeln. Helfen S' mir bei meinem Kreuzworträtsel, dann reden wir."
        ],
        options: [
          { text: "Was ist denn das Problem?", next: "raetsel", sets: "resi_raetsel_offen" },
          { text: "Ich komm später wieder.", next: "end" }
        ]
      },
      raetsel: {
        lines: [
          "Resi: Senkrecht vierzehn: Berg über unserem See, elf Buchstaben. Ich wohn hier seit fünfzig Jahren und es fällt mir nicht ein.",
          "Resi: Unten am See steht so eine Tafel für die Touristen. Da lese ich natürlich nie drauf. Ich bin ja keine Touristin."
        ],
        options: [
          { text: "Ich schau mal nach.", next: "end" },
          { text: "Ich glaub, ich weiß es schon.", next: "antwort" }
        ]
      },
      antwort: {
        lines: ["Resi: Na dann, raus damit. Wie heißt er?"],
        options: [
          { text: "Hummelkogel", next: "richtig", sets: "resi_geholfen" },
          { text: "Hummelspitz", next: "falsch_spitz" },
          { text: "Schnitzelhorn", next: "falsch_schnitzel" },
          { text: "Ich muss nochmal nachschauen.", next: "end" }
        ]
      },
      falsch_spitz: {
        lines: ["Resi: Hummelspitz? Das ist mein Nachbar, der Hund. Ein Berg ist der nicht, auch wenn er so viel frisst."],
        options: [
          { text: "Nochmal.", next: "antwort" },
          { text: "Ich schau nochmal auf die Tafel.", next: "end" }
        ]
      },
      falsch_schnitzel: {
        lines: ["Resi: Schnitzelhorn! Sie haben Hunger, oder? Nein, leider falsch. Und Schnitzel ist auch aus."],
        options: [
          { text: "Nochmal.", next: "antwort" },
          { text: "Ich schau nochmal auf die Tafel.", next: "end" }
        ]
      },
      richtig: {
        lines: [
          "Resi: Hummelkogel! Ja freilich! Elf Buchstaben, passt genau. Sie sind ja ein Schatz.",
          "Resi: Hier, Ihre Karotten. Und sagen S' den Rehen, sie sollen nicht wieder meine Geranien fressen."
        ],
        options: [
          { text: "Danke, Resi!", next: "end" }
        ]
      },
      danach: {
        lines: ["Resi: Das Rätsel ist fertig, ich bin glücklich. Sagen S', der Mann mit der Brille, der damals mit der Gondel, war das Ihrer?"],
        options: [
          { text: "Ja, das war meiner.", next: "meiner" },
          { text: "Pfiat Eana, Resi.", next: "end" }
        ]
      },
      meiner: {
        lines: ["Resi: Der hat sich in der Gondel so festgehalten, als ginge es um sein Leben. Aber Sie hat er die ganze Zeit angeschaut. Netter Mann."],
        options: [
          { text: "Ja. Der Beste.", next: "end" }
        ]
      }
    },

    klaus: {
      start: {
        lines: [
          "Herr Klaus: Na, da ist ja die junge Frau, auf die ich warte! Der Herr mit der Brille hat mir was für Sie anvertraut. Eine Ziffer."
        ],
        options: [
          { text: "Dann her damit!", next: "nicht_so_schnell" },
          { text: "Einen Glühwein, bitte.", next: "gluehwein" },
          { text: "Wer sind Sie eigentlich?", next: "wer" },
          { text: "Ich komme gleich wieder.", next: "end" }
        ]
      },
      nicht_so_schnell: {
        lines: [
          "Herr Klaus: Nicht so schnell. Ich hab Ihrem Mann versprochen, dass ich die Ziffer nur der echten Julia gebe.",
          "Herr Klaus: Also: Vier Fragen über euch zwei. Wer alle richtig hat, bekommt die Ziffer. Bereit?"
        ],
        options: [
          { text: "Ich bin bereit.", next: "end", sets: "quiz_starten" },
          { text: "Moment, ich muss mich erst sammeln.", next: "end" }
        ]
      },
      gluehwein: {
        lines: ["Herr Klaus: Kommt sofort. Mit oder ohne Schuss? Ach, Sie fahren ja noch Gondel heute. Oder war das schon? Ich verliere den Überblick."],
        options: [
          { text: "Ohne, bitte. Ich muss noch denken.", next: "start" }
        ]
      },
      wer: {
        lines: ["Herr Klaus: Ich bin Klaus, seit dreißig Jahren am Stand. Viele Liebesgeschichten gesehen, aber selten eine mit Zahlenschloss."],
        options: [
          { text: "Willkommen in meinem Leben.", next: "start" }
        ]
      },
      danach: {
        lines: ["Herr Klaus: Alles richtig! Ich glaube, Sie beide kennen sich ziemlich gut. Jetzt aber ab zur Kiste, Ihre Familie platzt gleich vor Ungeduld."],
        options: [
          { text: "Danke, Herr Klaus. Frohe Weihnachten!", next: "end" }
        ]
      }
    }
  },

  scenes: {
    honig_geholt: [
      "Jannis nimmt den qualmenden Smoker, zieht die Haube runter und verschwindet in einer kleinen Rauchwolke.",
      "Jannis: Ruhig, Mädels, ganz ruhig. Ich hol nur ein Glas für unsere Kleinste. Ihr kriegt es im Frühling zurück. Versprochen.",
      "Jannis: Bitte schön, ein Glas Honig. Und guck mal aufs Etikett, Schatz. Ich hab da was draufgeschrieben."
    ],
    lene_schluessel: [
      "Lene: Honig!",
      "Lene nimmt das Glas mit beiden Händen und lässt dafür ganz großzügig einen klebrigen Autoschlüssel fallen.",
      "Lotti: Siehst du, Mama. Verhandeln kann die."
    ],
    auto_ab: [
      "Jannis: Fahr vorsichtig, Schatz. Wir kommen nach. Lotti will unbedingt mit zum Weihnachtsmarkt.",
      "Lotti: Aber erst später! Wenn alles fertig ist! Papa sagt, sonst ist die Überraschung kaputt."
    ],
    leiter_regal: [
      "Du stellst die Trittleiter ans Regal und steigst hinauf. Ganz oben steht die Lindenblüten-Thymian-Mischung, natürlich perfekt beschriftet.",
      "Und dahinter ein kleiner Zettel: Ich wusste, dass du hier oben Ordnung hältst. J."
    ],
    sicherung_raus: [
      "Klack! Die Sicherung fliegt wieder raus. Zu viel auf einmal, wie ein Montagmorgen in der Praxis.",
      "Lies nochmal den Zettel am Kasten. Wasserkocher und Heizung zusammen, Licht und Musik aus."
    ],
    sicherung_ok: [
      "Brummen. Die Heizung springt an, der Wasserkocher leuchtet. Es wird warm im InVita.",
      "Frau Berg: Oh! Ich spüre meine Zehen wieder!"
    ],
    tee_fertig: [
      "Du hängst die Kräuter ins heiße Wasser. Es duftet nach Lindenblüten, Thymian und ein kleines bisschen nach Sommer.",
      "Perfekt dosiert. Würde jeder Prüfung standhalten. Vor allem deiner eigenen."
    ],
    tee_uebergabe: [
      "Frau Berg: Oh, wie das duftet! Sie sind ein Engel. Ein Engel mit Heilpraktikerschein.",
      "Frau Berg: Wissen Sie was? Nehmen Sie mein Gondelticket. Ich schaffe es dieses Jahr eh nicht mehr hoch. Sie aber schon.",
      "Auf der Reisekarte sind jetzt die Berge freigeschaltet."
    ],
    terminbuch_raetsel: {
      text: "24.12., in Jannis' Handschrift: Ziffer 2 = Anzahl Buchstaben in INTEGRANA minus Anzahl unserer Mädels. Rechnen darfst du selbst, BWLerin.",
      wrong: [
        "Hm. Nicht ganz. Zähl nochmal die Buchstaben, ganz in Ruhe. Und dann die Mädels.",
        "Fast! Aber die BWLerin in dir weiß: Nochmal nachrechnen schadet nie.",
        "Nee. Kleiner Tipp: Mädels meint hier nicht die Bienen. Das wären ein paar zu viele."
      ],
      right: [
        "Neun Buchstaben minus zwei Mädels. Sieben! Natürlich. Du hast nachgerechnet, oder? Klar hast du das.",
        "Unter der Notiz steht noch was: Und weil du das alles aufgebaut hast, gibt es hier noch eine Urkunde für dich."
      ]
    },
    rehe_karotten: [
      "Du hältst den Rehen die Karotten hin. Kurzes Schnuppern, langes Knabbern, dann trotten sie zufrieden zur Seite.",
      "Der Weg zur Talstation ist frei. Eins der Rehe schaut sich nochmal um. Fast, als würde es zwinkern."
    ],
    gondel_hoch: [
      "Das Drehkreuz klickt. Die kleine rote Gondel schaukelt und schwebt nach oben.",
      "Unter dir der See, das Schiff und das Gasthaus. Und irgendwo in deinem Kopf hält sich Jannis gerade wieder ganz fest."
    ],
    fernrohr: {
      intro: "Du schaust durchs Fernrohr ins Tal. Drei Zahlen sind da unten versteckt, aber nur eine ist die richtige. Jannis hat sie markiert.",
      wrong: [
        "Hübsch, aber nicht markiert. Such die Zahl, die besonders aussieht.",
        "Nee, die war es nicht. Jannis würde seine Zahl nie ohne Herz verstecken."
      ],
      right: [
        "Eine 1, ins Feld gemäht, mit einem Herz drumherum. Ziemlich viel Aufwand für eine Ziffer. Typisch.",
        "Und im Fernrohr klemmen vier Polaroids von eurem Urlaub. Die kommen ins Album."
      ]
    },
    gondel_runter: [
      "Die Gondel schaukelt wieder runter. Diesmal genießt du die Aussicht ganz in Ruhe, denn keiner neben dir hält sich verkrampft fest.",
      "Unten warten die Rehe und kauen noch immer. Resi winkt von der Terrasse."
    ],
    markt_gesperrt: "Noch nicht, mein Herz. Erst den Rest.",
    quiz: {
      intro: [
        "Herr Klaus: So. Vier Fragen. Ich hab sie mir vom Herrn mit der Brille diktieren lassen. Konzentration, bitte!"
      ],
      questions: [
        {
          q: "Wo habt ihr zwei euch kennengelernt?",
          options: ["Auf Tinder", "In der Warteschlange beim Bäcker", "Beim Imkerverein", "Bei Wer wird Millionär"],
          correct: 0,
          wrong: "Herr Klaus: Hm, nein. Er hat gesagt, es ging um Daumen. Und um Wischen. Nochmal!",
          right: "Herr Klaus: Tinder! Ich hab das nachschlagen müssen. Moderne Zeiten."
        },
        {
          q: "Wen hast du damals nach rechts gewischt?",
          options: ["Einen Bodybuilder mit Proteinshake", "Den kuscheligen Ingenieur mit Brille", "Einen Angler mit Zander", "Einen DJ mit sehr lauten Hobbys"],
          correct: 1,
          wrong: "Herr Klaus: Oh, oh. Wenn er das hört. Nochmal, und diesmal mit Herz.",
          right: "Herr Klaus: Richtig! Er hat gesagt, ich soll erwähnen, dass er inzwischen deutlich schlanker ist. Skinny, sagt er. Hiermit erwähnt."
        },
        {
          q: "Wie heißt deine Praxis im InVita?",
          options: ["Kräuterkiste", "Integrana", "Teetasse & Tatkraft", "Heilpunkt Ehrenfeld"],
          correct: 1,
          wrong: "Herr Klaus: Na! Ihre eigene Praxis! Da muss ich jetzt aber streng gucken. Nochmal.",
          right: "Herr Klaus: Integrana. Klingt schön. Er hat gesagt, das sagt er jedem, der nicht bei drei auf dem Baum ist."
        },
        {
          q: "Welchen Tanz lernt ihr zwei bei Tigerfeet?",
          options: ["Ballett", "Breakdance", "Boogie-Woogie", "Schuhplattler"],
          correct: 2,
          wrong: "Herr Klaus: Nicht ganz. Kleiner Tipp: Es swingt. Nochmal!",
          right: "Herr Klaus: Boogie-Woogie! Das würd ich gern mal sehen. Ihr zwei, nächstes Jahr, hier vorm Stand."
        }
      ],
      passed: [
        "Herr Klaus: Vier von vier! Sie sind es wirklich. Hier ist Ihre Ziffer, ich hab sie die ganze Zeit unter der Mütze gehabt.",
        "Herr Klaus: Eine 2. Und jetzt ab zur Kiste, bevor Ihr Mann vor Aufregung den Glühwein verschüttet."
      ]
    },
    schloss_falsch: [
      "Das Schloss rüttelt, bleibt aber zu. Kein Klick, keine Gnade.",
      "Lotti: Mama, das war falsch! Glaub ich. Ich weiß es nicht. Aber Papa hat gerade so komisch geguckt.",
      "Jannis: Schau nochmal in dein Notizbuch, Schatz. Die Reihenfolge stimmt schon so."
    ],
    kiste_zu_frueh: [
      "Zwei, sieben, eins, zwei. Klick.",
      "Das Schloss springt auf. Aber unter der Schleife klemmt ein Kärtchen: „Erst am 27.12. öffnen!“",
      "Julia: 27.12. Der Code ist mein Geburtstag. Und die Kiste nimmt das offenbar sehr genau.",
      "Jannis: Ganz genau. Den Code hast du geknackt, den Rest gibt es an deinem Geburtstag.",
      "Lene: Auf!",
      "Lotti: Nein, Lene. Papa hat gesagt, noch nicht. Ich hab auch schon gefragt. Oft."
    ],
    kiste_wartet: [
      "Das Schloss ist schon offen. Auf dem Kärtchen steht immer noch: „Erst am 27.12. öffnen!“",
      "Jannis: Nicht schütteln, Schatz. An deinem Geburtstag gehört sie dir."
    ],
    schloss_geburtstag: [
      "Das Kärtchen an der Schleife hat sich umgedreht. Jetzt steht da: „Alles Gute zum Geburtstag, Julia!“",
      "Jannis: Weil ich bei dir nie vergessen will, was das Wichtigste ist. Du.",
      "Jannis: Und ehrlich gesagt war es der einzige Code, den ich mir ganz sicher merken kann.",
      "Lene: Auf!"
    ],
    schloss_offen: [
      "Zwei, sieben, eins, zwei. Klick.",
      "Julia: Moment … 27.12. Das ist ja mein Geburtstag.",
      "Jannis: Ganz genau. Weil ich bei dir nie vergessen will, was das Wichtigste ist. Du.",
      "Jannis: Und ehrlich gesagt war es der einzige Code, den ich mir ganz sicher merken kann.",
      "Lene: Auf!"
    ]
  },

  digits: {
    1: "Los Nr. 2 auf dem Honigglas. Die erste Ziffer ist eine 2.",
    2: "Neun minus zwei ergibt sieben. Die zweite Ziffer ist eine 7.",
    3: "Eine 1 im Herz, mitten im Tal. Die dritte Ziffer ist eine 1.",
    4: "Herr Klaus rückt raus: Die vierte Ziffer ist eine 2."
  },

  hints: {
    autoschluessel: [
      "Ohne Schlüssel kein Auto. Vielleicht weiß jemand aus der Familie, wo er steckt?",
      "Frag Lotti nach den Autoschlüsseln. Sie weiß, wer sie hat und was diese Person dafür haben will."
    ],
    smoker: [
      "Jannis braucht etwas, damit die Bienen ruhig bleiben. Und das muss brennen.",
      "Hol den Smoker von der Werkbank vor der Scheune und die Streichhölzer am Küchenfenster. Kombinier beides im Inventar."
    ],
    honig: [
      "Lene will was Süßes. Und auf diesem Hof gibt es etwas sehr Süßes, wenn man die Bienen fragt.",
      "Gib Jannis den angezündeten Smoker, dann holt er Honig. Den Honig gibst du Lene und bekommst den Autoschlüssel."
    ],
    invita_tee: [
      "Frau Berg sieht nicht gut aus. Vielleicht braucht sie deinen fachlichen Rat?",
      "Sprich mit Frau Berg und rate ihr zu Ruhe, Wärme und Tee. Die Kräuter stehen ganz oben im Regal, dafür brauchst du die Leiter."
    ],
    invita_strom: [
      "Der Wasserkocher hat keinen Strom. Irgendwo im Flur hängt die Antwort.",
      "Am Sicherungskasten nur Wasserkocher und Heizung hoch, Licht und Musik bleiben aus. Dann Tasse am Wasserkocher benutzen, Kräuter dazu."
    ],
    invita_ziffer: [
      "Im InVita steckt auch eine Ziffer. Wo stehen hier wohl die wichtigen Termine?",
      "Lies im Terminbuch den Eintrag am 24.12.: INTEGRANA hat 9 Buchstaben, ihr habt 2 Mädels. Rechne 9 minus 2."
    ],
    berge_rehe: [
      "Die Rehe wollen was. Und Resi auf der Terrasse hat eine Küche voller Gemüse.",
      "Hilf Resi bei ihrem Kreuzworträtsel. Die Lösung steht auf der Infotafel am See. Dafür gibt es Karotten für die Rehe."
    ],
    berge_gondel: [
      "Der Weg ist frei. Jetzt fehlt nur noch etwas, das dich nach oben bringt.",
      "Benutze das Gondelticket von Frau Berg an der Talstation."
    ],
    berge_fernrohr: [
      "Von oben sieht man mehr. Vielleicht auch eine Zahl.",
      "Benutze das Fernrohr am Gipfel und tippe auf die Zahl, die mit einem Herz markiert ist."
    ],
    markt_quiz: [
      "Herr Klaus am Glühweinstand weiß mehr, als er zugibt.",
      "Sprich mit Herrn Klaus und beantworte seine vier Fragen über euch zwei. Tipp: Alles fing mit einem Wisch nach rechts an."
    ],
    markt_warten: [
      "Den Code hast du geknackt. Die Kiste wartet jetzt nur noch auf den richtigen Tag.",
      "Am 27.12., an deinem Geburtstag, geht sie auf. Bis dahin kannst du fehlende Herzbriefe und goldene Bienen suchen."
    ],
    markt_geburtstag: [
      "Heute darf die große Kiste auf dem Weihnachtsmarkt aufgehen.",
      "Fahr zum Weihnachtsmarkt und tippe die Kiste an."
    ],
    markt_kiste: [
      "Du hast alle vier Ziffern. Fehlt nur noch die Kiste.",
      "Tippe die Kiste an und stell die Ziffern aus deinem Notizbuch der Reihe nach ein: 2, 7, 1, 2."
    ]
  },

  certificate: {
    title: "Urkunde: Gründerin",
    text: "Hiermit wird Julia feierlich bestätigt, dass sie mit Mut, Herz und einem Hang zur perfekten Etikettierung ihre eigene Praxis Integrana aufgebaut und InVita in Köln mitgegründet hat. Sie hört zu, wo andere weiterklicken, sie sucht die Ursache, wo andere nur das Symptom sehen, und sie hat nebenbei zwei Kinder, einen Hof und einen Mann mit drei Unternehmen im Griff. Ausgestellt mit tiefem Respekt und noch mehr Liebe von deinem Mitgründer, Fan und Ehemann Jannis."
  },

  photoCaptions: {
    bienen: "Februar 2026: Am Bienenstand, die Mädels sind wach",
    berge: "Herbst 2026: See, Gondel, Gasthaus und Rehe",
    finale: "Dezember 2026: Weihnachtsmarkt, wir vier"
  },

  gutschein: {
    kicker: "Gutschein für Julia",
    headline: "Neptunbad & eine Nacht im Boutique-Hotel in Köln. Nur wir zwei.",
    lines: [
      "Ein ganzer Tag im Neptunbad in Ehrenfeld: Sauna, Spa, warmes Wasser und niemand, der uns nach einem Snack fragt.",
      "Danach eine Nacht im Boutique-Hotel in Köln. Kein Wecker, keine Brotdosen, kein Bällebad. Die Mädels machen derweil Party mit Babysitterin Lotta.",
      "Abendessen, ein Glas Wein, und ich flirte mit dir, als hätten wir uns gerade erst kennengelernt.",
      "Was im Hotel passiert, bleibt im Hotel. Ich sag nur: Ich hab extra meine guten Socken eingepackt. 😉"
    ],
    dresscode: "Dresscode: Bademantel tagsüber, abends gerne etwas, bei dem ich mich kaum aufs Essen konzentrieren kann. Brille bringe ich mit.",
    smallprint: "Einlösbar ab sofort. Termin wählt Julia, Jannis bucht Babysitterin Lotta und packt die Tasche. Nicht übertragbar, nicht umtauschbar, keine Kinder im Gepäck. Verfällt nie, Wiederholung ausdrücklich erwünscht.",
    signature: "In Liebe, dein Jannis"
  },

  outro: [
    "Jannis: Das war unser 2026. Ziemlich voll, ziemlich wild und ziemlich schön, und das liegt vor allem an dir.",
    "Jannis: Und alles fing mit einem Daumen an, der den kuscheligen Typen nach rechts gewischt hat. Danke dafür, jeden Tag.",
    "Lotti: Frohe Weihnachten, Mama! Und alles Gute zum Geburtstag!",
    "Lene: Mama lieb!",
    "Jannis: Ich liebe dich. Und jetzt such dir einen Termin aus, die Sauna wartet."
  ]
};
