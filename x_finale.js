/* =====================================================================
   x_finale.js: das letzte Drittel von "Julias Jahr"
   Weihnachtsmarkt (Kiste, Herztruhe), Neptunbad, Hotel, Zimmer 27,
   Gutschein und Outro.
   Flags: kiste_offen, bad_umgezogen, kelle_geholt, aufguss_ok, nacht
   Items: bademaentel, zimmerkarte, armband, handtuch, kelle
   Herzbriefe: h_markt, h_aufguss, h_nacht
   ===================================================================== */
export default function install(E) {
  const THREE = E.THREE, { mk, grp, G, M } = E;
  const SKIN = 0xf8d9c4;
  const HEARTS_NEEDED = 10;

  /* ------------------------------------------------------------------
     Texte
     ------------------------------------------------------------------ */
  const STORY = {
    places: {
      markt: {
        desc: {
          herztruhe_markt: 'Unter den tiefsten Zweigen des Weihnachtsbaums steht eine kleine Truhe. Auf dem Deckel klebt ein Herz aus Lametta.'
        },
        items: {
          bademaentel: { name: 'Zwei Bademäntel', desc: 'Zwei flauschige weiße Bademäntel. Einer in deiner Größe, einer in der von Jannis. Verdächtig gut vorbereitet.' },
          zimmerkarte: { name: 'Zimmerkarte', desc: 'Eine Zimmerkarte ohne Hotelnamen. Dafür hat jemand ein kleines Herz draufgemalt. Jannis schweigt und grinst.' }
        }
      },
      neptunbad: {
        name: 'Neptunbad Köln',
        enter: [
          'Das Neptunbad in Ehrenfeld. Türkise Fliesen, hohe Bogenfenster, Kerzenlicht. Über dem Becken hängt Dampf, draußen wird es Abend.',
          'Die Mädels sind bei der großen Lotta. Vertraglich abgesichert. Hier drin gibt es heute nur zwei Menschen.',
          'Und einer davon schaut dich gerade ziemlich lange an.',
          'Jannis: Da bist du ja. Ich hab uns Schließfach 12 besorgt. Nur das Armband dazu hab ich irgendwo abgelegt. Bei den Liegen, glaub ich.'
        ],
        desc: {
          jannis: 'Jannis mitten in einem Jugendstilbad. Er sieht aus wie jemand, der einen Plan hat und sehr stolz darauf ist.',
          liegen: 'Zwei Liegen, dicht nebeneinander. Keine dritte, keine vierte, kein Bilderbuch dazwischen. Ungewohnt. Schön.',
          armband: 'Auf dem Handtuchstapel neben den Liegen liegt ein türkises Armband. Nummer 12.',
          spind: 'Die Schließfächer. Türkis lackiert, mit Nummern aus Messing. Die 12 gehört heute euch.',
          becken: 'Das Becken dampft wie eine sehr große Tasse Tee. Das Wasser ist so warm, dass sogar Jannis freiwillig reingeht.',
          kelle: 'Mitten im Becken schwimmt eine hölzerne Aufgusskelle. Irgendwer hatte hier einen sehr entspannten Tag.',
          fenster: 'Hohe Bogenfenster, über hundert Jahre alt. Dahinter färbt sich der Himmel über Ehrenfeld rosa. Kein Mensch fragt nach einem Snack.',
          mosaik: 'Ein Mosaik mit goldenem Dreizack. Neptun persönlich wacht über das Becken. Er schaut streng, hat aber selbst keinen Bademantel an.',
          kerzen: 'Kerzen. Echte, mit Flamme, auf Kinderhöhe. Zu Hause undenkbar. Hier darf das.',
          sauna: 'Die Saunahütte. Hinter der Glastür glüht es orange. Auf dem Schild steht: Aufguss nur mit Handtuch und Kelle.',
          ausgang: 'Der Ausgang, standesgemäß mit rotem Läufer und goldenen Pfosten. Dahinter Ehrenfeld, Abendluft und angeblich ein Taxi.',
          palme: 'Eine Palme im Topf. Sie steht seit Jahren im Dampf und sieht entspannter aus als jeder Mensch, den du kennst.'
        },
        items: {
          armband: { name: 'Schließfach-Armband', desc: 'Ein türkises Armband mit der Nummer 12. Damit geht euer Schließfach auf.' },
          handtuch: { name: 'Saunahandtuch', desc: 'Ein großes, frisches Saunahandtuch. Für den Aufguss muss man damit ordentlich wedeln.' },
          kelle: { name: 'Aufgusskelle', desc: 'Eine hölzerne Aufgusskelle, eigenhändig von Jannis aus dem Becken gefischt. Sie tropft noch.' }
        }
      },
      hotel: {
        name: 'Das Boutique-Hotel',
        enter: [
          'Ein Boutique-Hotel in Köln. Dicker Teppich, warmes Licht, und am Ende des Flurs ein großes Fenster. Dahinter leuchtet noch der Abendhimmel.',
          'Jannis: Zimmer 27. Erst Schließfach 12, jetzt Zimmer 27. Reiner Zufall natürlich.',
          'Julia: Natürlich.'
        ],
        desc: {
          tuer: 'Zimmer 27. Statt eines Kartenlesers sitzt an der Tür ein Schloss in Herzform. Darum ein Kranz aus zehn kleinen Lichtern.',
          jannis: 'Jannis lehnt im Bademantel neben der Tür und tut sehr unschuldig. Eine Hand steckt verdächtig tief in der Bademanteltasche.',
          aufzug: 'Der Aufzug. Er summt leise und riecht nach Zitrone.',
          wagen: 'Ein Servierwagen mit silberner Haube. Darunter: zwei Pralinen und ein Zettel. Reserviert für die 27.',
          palme: 'Eine Hotelpalme. Sie hat schon alles gesehen und verrät nichts.',
          lampe: 'Eine kleine Lampe mit goldenem Schirm. Daneben das Schild für die Türklinke: Bitte nicht stören. Es liegt schon bereit.'
        }
      },
      hotelzimmer: {
        name: 'Zimmer 27',
        enter: [
          'Die Tür fällt leise ins Schloss. Kerzen. Rosenblätter auf dem Bett, auf dem Boden, eins sogar auf dem Lichtschalter.',
          'Zwei Gläser, schon eingeschenkt. Vor dem Fenster hängt der Mond, den Jannis gerade persönlich bestellt hat.'
        ]
      }
    },
    scenes: {
      kiste_inhalt: [
        'Der Deckel fliegt, der Schnee staubt, alle halten die Luft an. Und in der Kiste liegt …',
        'Julia: Zwei Bademäntel. Und eine Zimmerkarte. Ohne Hotelnamen.',
        'Lotti: Bademäntel? Papa, das ist aber ein komisches Geschenk. Da kann man ja gar nicht mit spielen.',
        'Jannis: Das ist nur der Anfang, Lotti. Der Rest ist für Mama. Und ein ganz kleines bisschen für mich.',
        'Julia: Jannis. Was hast du vor?',
        'Jannis: Ich sag nichts. Ich grinse nur. Das kann ich stundenlang.'
      ],
      kiste_ohne_vertrag: [
        'Jannis: Einen Haken hat die Sache noch. Da, wo es jetzt hingeht, sind wir zwei allein.',
        'Jannis: Und ohne wasserdichte Kinderbetreuung läuft bei uns gar nichts. Das weißt du besser als ich.',
        'Jannis: Fahr nach Büdesheim zu Hakima. Wenn eine Anwältin für Arbeitsrecht den Babysitter-Vertrag absegnet, hält der alles aus.',
        'Lene: Lene auch mit!',
        'Jannis: Siehst du. Genau deshalb brauchen wir den Vertrag.'
      ],
      kiste_mit_vertrag: [
        'Jannis: Und weil Hakima den Vertrag mit der großen Lotta schon wasserdicht gemacht hat, sind die Mädels bestens versorgt, wenn es so weit ist.',
        'Lotti: Die große Lotta hat gesagt, wir dürfen ganz lange aufbleiben!',
        'Jannis: Darüber reden wir noch. Schatz, schau auf deine Reisekarte. Da ist ein neuer Ort. Nimm die Bademäntel mit.'
      ],
      kiste_leer_vertrag_fehlt: [
        'Die Kiste steht offen. Zwei Bademäntel waren drin, eine Zimmerkarte und die Frage, was Jannis vorhat.',
        'Jannis: Erst der Vertrag, Schatz. Hakima wartet in Büdesheim. Ohne Kinderbetreuung kein Bademantel.'
      ],
      kiste_leer_los: [
        'Die Kiste steht offen. Die Bademäntel hast du, die Zimmerkarte auch.',
        'Jannis: Vertrag unterschrieben, Mädels versorgt, Bademäntel eingepackt. Auf der Reisekarte wartet das Neptunbad. Ich komm nach.'
      ],
      bad_jannis_vorher: [
        'Jannis: Erst umziehen, Schatz. Das Armband liegt bei den Liegen. Schließfach 12, drüben an der Wand.',
        'Jannis: Ich warte hier und schau mir so lange die Decke an. Also meistens die Decke.'
      ],
      bad_spind_zu: [
        'Schließfach 12 ist zu. Ohne Armband geht hier nichts auf. Jannis meinte, es liegt irgendwo bei den Liegen.'
      ],
      bad_spind_auf: [
        'Das Armband piept, Schließfach 12 springt auf. Drinnen: zwei Kleiderbügel und ein Stapel frischer Saunahandtücher.',
        'Ihr hängt die Winterjacken rein und holt die Bademäntel aus der Tasche. Jannis dreht sich brav um. Fast.'
      ],
      bad_umgezogen: [
        'Jannis: Wow.',
        'Julia: Das ist ein Bademantel, Jannis.',
        'Jannis: Ich weiß. Aber es ist dein Bademantel. Das ist ein riesiger Unterschied.',
        'Julia: Du siehst auch nicht schlecht aus. Nur dein Gürtel ist eine Katastrophe.',
        'Jannis: Der ist absichtlich locker gebunden. Ingenieurskunst.'
      ],
      bad_spind_fertig: [
        'Schließfach 12. Drinnen hängen eure Sachen und warten geduldig auf morgen.'
      ],
      bad_becken_kelle: [
        'Die Kelle schwimmt genau in der Mitte. Zu weit weg, und du hast gerade so schön trockene Haare.',
        'Vielleicht kennt hier jemand einen freiwilligen Schwimmer.'
      ],
      bad_kelle_frage: [
        'Jannis: Die Sauna ist vorgeheizt. Für den Aufguss fehlt nur die Kelle. Und die schwimmt, wie ich gerade sehe, mitten im Becken.',
        'Jannis: Ich könnte sie holen. Die Frage ist nur: Was krieg ich dafür?'
      ],
      bad_kelle_holen: [
        'Jannis watet ins Becken, taucht kurz ab und kommt mit Kelle und beschlagener Brille wieder hoch.',
        'Jannis: Bitte sehr. Eine Kelle, handgefischt. Der Bademantel ist jetzt nass. Das war es wert.',
        'Julia: Du tropfst.',
        'Jannis: Ich weiß. Schau ruhig hin. Und dann ab in die Sauna, bevor ich auskühle.'
      ],
      bad_jannis_sauna: [
        'Jannis: Handtuch hast du, Kelle hast du. Fehlt nur noch, dass du mir in der Sauna ordentlich einheizt.',
        'Jannis: Also noch mehr als sonst.'
      ],
      bad_sauna_strasse: [
        'In Winterjacke in die Sauna? Mutig, aber nein. Erst umziehen. Schließfach 12.'
      ],
      bad_sauna_fehlt: [
        'Auf dem Schild steht: Aufguss nur mit Handtuch und Kelle. Das Handtuch hast du. Die Kelle schwimmt im Becken.',
        'Jannis guckt auffällig unbeteiligt aufs Wasser.'
      ],
      bad_aufguss_vor: [
        'Die Saunatür geht auf. Neunzig Grad, Zedernholz und ein Mann, der dir sehr galant die Tür aufhält.',
        'Jannis: Nach dir. Ich sitze unten. Von da ist die Aussicht besser.',
        'Julia: Auf die Sanduhr?',
        'Jannis: Auf die Sanduhr. Ganz genau.'
      ],
      bad_aufguss_nach: [
        'Julia: Puh. Mir ist heiß.',
        'Jannis: Das liegt am Aufguss. Zu ungefähr dreißig Prozent.',
        'Julia: Und der Rest?',
        'Jannis: Der Rest steht vor dir, tropft und findet dich gerade ziemlich umwerfend.'
      ],
      bad_weiter: [
        'Jannis: So. Abkühlen könnten wir hier. Oder wir nehmen das Taxi, das seit zehn Minuten draußen wartet.',
        'Julia: Die Zimmerkarte.',
        'Jannis: Die Zimmerkarte. Am Ausgang geht es weiter. Lass den Bademantel ruhig an.'
      ],
      bad_sauna_danach: [
        'Die Sauna glüht noch nach. Ihr zwei auch.'
      ],
      bad_jannis_danach: [
        'Jannis: Das Taxi wartet am Ausgang. Ich hab dem Fahrer gesagt, er soll bitte keine Fragen stellen.'
      ],
      bad_ausgang_frueh: [
        'Jannis: Jetzt schon gehen? Wir haben noch nicht mal geschwitzt. Zumindest nicht gemeinsam.'
      ],
      bad_taxi: [
        'Draußen wartet ein Taxi. Der Fahrer sieht zwei Menschen im Bademantel einsteigen und fragt nichts. Köln eben.',
        'Julia: Wohin fahren wir?',
        'Jannis: Nicht weit. Und nicht nach Hause.'
      ],
      hotel_zurueck: [
        'Der Aufzug macht leise Pling. Unten wartet das Taxi zurück zum Neptunbad.'
      ],
      hotel_fenster_abend: [
        'Das große Fenster am Flurende. Über den Dächern hängt die Sonne fest, als hätte sie heute keine Lust unterzugehen.',
        'Jannis: Ganz schön hell noch, oder? Stört mich ein bisschen. Aber da fällt mir schon was ein.'
      ],
      hotel_fenster_nacht: [
        'Draußen ist es Nacht. Seit ungefähr drei Sekunden nach dem letzten Flötenton. Du hast aufgehört, dich zu wundern.'
      ],
      hotel_jannis_wartet: [
        'Jannis: Die Tür geht auf, wenn das Herzschloss zufrieden ist. Halt einfach die Zimmerkarte dran.'
      ],
      hotel_jannis_nacht: [
        'Jannis: Es ist dunkel, die Tür ist offen, und ich stehe im Bademantel auf einem Hotelflur. Worauf warten wir?'
      ],
      hotel_schloss: [
        'Du hältst die Zimmerkarte an das Herzschloss. Zehn kleine Lichter gehen an, eins nach dem anderen. Klick.',
        'Julia: Es ist offen.',
        'Jannis: Moment. Noch nicht reingehen.',
        'Julia: Warum nicht?',
        'Jannis: Schau mal aus dem Fenster. Es ist noch hell. Für das, was ich vorhabe, ist das eindeutig die falsche Tageszeit.',
        'Julia: Und was willst du dagegen tun? Die Sonne ausknipsen?',
        'Jannis: So ungefähr.',
        'Jannis greift in die Tasche seines Bademantels und zieht eine kleine Flöte heraus. Er räuspert sich. Er meint das ernst.'
      ],
      hotel_nacht: [
        'Draußen rutscht die Sonne hinter die Dächer, als hätte jemand an ihr gezogen. Der Mond klettert hoch, die Sterne gehen an.',
        'Drei Sekunden. Nacht.',
        'Jannis: Praktisch, oder? Hab ich extra geübt.'
      ],
      hotel_nacht_a: [
        'Jannis: Für dich hol ich auch die Sterne runter. Aber heute brauchen wir sie da oben. Wegen der Stimmung.'
      ],
      hotel_nacht_b: [
        'Jannis: Seit drei Wochen. Abends, wenn alle schlafen. Die Bienen fanden es mittelgut.'
      ],
      hotel_nacht_c: [
        'Jannis: Das ist exakt die Mischung, auf die ich hingearbeitet habe.'
      ],
      hotel_tuer_auf: [
        'Julia: Und was hast du jetzt vor, wo es dunkel ist?',
        'Jannis: Tür aufmachen. Der Rest ergibt sich.'
      ],
      zimmer_1: [
        'Julia: Jannis. Das sind sehr viele Rosenblätter.',
        'Jannis: Ich hab großzügig kalkuliert. Sicherheitsfaktor drei. Ingenieur eben.',
        'Jannis: Auf dich. Auf ein Jahr, in dem du alles zusammengehalten hast.',
        'Jannis: Und auf eine Nacht, in der du gar nichts zusammenhalten musst.',
        'Die Gläser klingen leise. Jannis schaut dich an wie damals, kurz nach dem Wisch nach rechts. Nur mit mehr Bart.'
      ],
      zimmer_a: ['Jannis: Ich dachte schon, du fragst nie.'],
      zimmer_b: ['Jannis: Richten? Ich hatte ehrlich gesagt eher die Gegenrichtung im Sinn.'],
      zimmer_c: ['Jannis: Niemand. Die brennen von allein runter. Wir haben Besseres zu tun.'],
      zimmer_2: [
        'Julia: Kein Wecker. Keine Brotdosen. Niemand ruft Mama.',
        'Jannis: Nur ich. Und ich flüstere.',
        'Jannis: Auf dem Kissen liegt übrigens noch was für dich. Der letzte Brief. Lies ihn jetzt.',
        'Jannis: Danach hab ich nämlich keine Hand mehr frei.'
      ],
      zimmer_3: [
        'Julia: Mach das Licht aus, Flötenspieler.',
        'Jannis: Welches Licht? Draußen hab ich schon erledigt.'
      ],
      blende: 'Was im Hotel passiert, bleibt im Hotel.'
    },
    choices: {
      bad_kelle: ['Einen Kuss.', 'Du darfst mir nachher den Rücken eincremen.', 'Ich schau dir einfach gern beim Schwimmen zu.'],
      bad_kelle_antwort: [
        'Jannis: Verkauft. So schnell war ich noch nie in einem Becken.',
        'Jannis: Ich bin praktisch schon drin.',
        'Jannis: Das ist die schönste Arbeitsanweisung, die ich dieses Jahr bekommen habe.'
      ],
      hotel_nacht: ['Du hast gerade die Sonne weggeflötet.', 'Seit wann kannst du Flöte?', 'Ich bin beeindruckt. Und ein bisschen beunruhigt.'],
      zimmer: ['Komm her.', 'Erst mal den Bademantel richten …', 'Und wer macht nachher die Kerzen aus?'],
      aufzug: ['Hier bleiben', 'Zurück zum Neptunbad']
    },
    hints: {
      fin_markt_truhe: [
        'Unter dem großen Weihnachtsbaum liegt nicht nur Schnee.',
        'Rechts neben dem Weihnachtsbaum steht eine kleine Truhe mit einem Herzbrief. Tippe sie an.'
      ],
      fin_vertrag: [
        'Bademäntel hast du. Was fehlt, ist jemand, der über Nacht auf die Mädels aufpasst. Mit Brief und Siegel.',
        'Fahr über die Reisekarte nach Büdesheim zu Hakima und kümmere dich um den Babysitter-Vertrag. Danach öffnet das Neptunbad.'
      ],
      fin_bad_los: [
        'Zwei Bademäntel, eine Zimmerkarte, ein wasserdichter Vertrag. Auf deiner Reisekarte ist etwas Neues.',
        'Öffne die Reisekarte und fahr ins Neptunbad.'
      ],
      bad_armband: [
        'Ohne Armband kein Schließfach. Jannis hat es irgendwo bei den Liegen abgelegt.',
        'Auf dem Hocker mit dem Handtuchstapel, direkt bei den zwei Liegen, liegt das türkise Armband. Tippe es an.'
      ],
      bad_spind: [
        'Du hast das Armband mit der 12. Jetzt fehlt nur das passende Schließfach.',
        'Geh zu den türkisen Schließfächern an der linken Wand und tippe sie an. Dort zieht ihr euch um.'
      ],
      bad_kelle: [
        'Für den Aufguss fehlt die Kelle. Sie schwimmt im Becken, und du kennst jemanden, der gern für dich nass wird.',
        'Sprich mit Jannis. Er holt dir die Kelle aus dem Becken, wenn du ihm etwas dafür versprichst.'
      ],
      bad_sauna: [
        'Handtuch und Kelle hast du. Hinter einer Glastür glüht es schon.',
        'Tippe die Saunahütte hinten rechts an und mach den Aufguss. Tippe immer dann, wenn der Zeiger im goldenen Bereich ist.'
      ],
      bad_weiter: [
        'Du hast noch eine Zimmerkarte in der Tasche. Und draußen wartet jemand mit laufendem Motor.',
        'Geh zum Ausgang vorne links: roter Läufer, goldene Pfosten, Schild. Das Taxi bringt euch ins Hotel.'
      ],
      hotel_tuer: [
        'Zimmer 27 hat ein Schloss in Herzform. Und du hast eine Zimmerkarte.',
        'Tippe die Tür von Zimmer 27 an. Wenn du mindestens zehn Herzbriefe hast, geht das Herzschloss auf.'
      ],
      hotel_rein: [
        'Es ist Nacht, die Tür ist offen. Worauf wartest du?',
        'Tippe die Tür von Zimmer 27 an und geh hinein.'
      ],
      fin_herzen: [
        'Das Herzschloss will zehn Herzbriefe sehen. Ein paar liegen noch irgendwo in deinem Jahr.',
        'Sammle noch Herzbriefe. Über die Reisekarte kommst du überall hin und danach zurück.'
      ]
    },
    hearts: {
      h_markt: {
        title: 'Die mit dem Leuchten',
        text: 'Im Dezember denkst du an alle. Du planst und packst, bis jeder etwas hat, das wirklich zu ihm passt. Und dann stehst du am Baum und leuchtest heller als jede Lichterkette. Mein schönstes Geschenk warst jedes Jahr du.'
      },
      h_aufguss: {
        title: 'Die, bei der mir warm wird',
        text: 'Du bist klug, du bist witzig, du bist stark. Und du bist, das muss endlich mal schriftlich festgehalten werden, verdammt heiß. Nach all den Jahren schau ich dir immer noch hinterher. Jedes einzelne Mal.'
      },
      h_nacht: {
        title: 'Die Eine',
        text: 'Ich würde dich wieder nach rechts wischen. Heute, morgen, in vierzig Jahren. Das Jahr war hart, aber neben dir hab ich vor nichts Angst. Das nächste wird unseres. Und jetzt leg den Brief weg und komm her.'
      }
    },
    photoCaptions: { finale: 'Dezember 2026: Weihnachtsmarkt, wir vier' },
    gutschein: {
      kicker: 'Gutschein für Julia',
      headline: 'Boutique-Hotel in Köln, Neptunbad inklusive. Nur wir zwei.',
      lines: [
        'Ein ganzer Tag im Neptunbad in Ehrenfeld: Sauna, Spa, warmes Wasser und niemand, der nach einem Snack fragt.',
        'Danach eine Nacht im Boutique-Hotel in Köln, mit Frühstück und ohne Eile. Den Termin suchst du aus.',
        'Die große Lotta bleibt über Nacht bei den Mädels. Vertraglich abgesichert von Hakima, also wasserdicht.',
        'Kein Wecker, keine Brotdosen. Dafür ich, der mit dir flirtet, als hätten wir gerade erst gematcht.',
        'Was im Hotel passiert, bleibt im Hotel. Die Flöte bringe ich mit.'
      ],
      dresscode: 'Dresscode: tagsüber Bademantel, abends etwas, bei dem ich mich kaum aufs Essen konzentrieren kann. Danach ist er aufgehoben.',
      smallprint: 'Einlösbar ab sofort. Jannis bucht und packt die Tasche. Nicht übertragbar, keine Kinder im Gepäck. Sonnenuntergang auf Wunsch per Flöte. Verfällt nie, Wiederholung ausdrücklich erwünscht.',
      signature: 'In Liebe, dein Jannis'
    },
    outro: [
      'Am nächsten Morgen. Frühstück im Bett, Krümel auf der Decke, und niemand hat vor neun Uhr Mama gerufen.',
      'Jannis: Guten Morgen, Schatz. Die Sonne hab ich heute früh einfach machen lassen. Ganz ohne Flöte.',
      'Jannis: Das Jahr war hart. Es gab Tage, da hatten wir beide Angst und haben so getan, als hätten wir keine.',
      'Jannis: Aber schau, was alles da ist. Die Mädels. Der Hof. Alles, was du aufgebaut hast. Und wir zwei, immer noch.',
      'Jannis: Das nächste Jahr wird unseres. Ich hab das im Gefühl. Und du weißt, dass ich sonst alles nachrechne.',
      'Julia: Und was machen wir jetzt?',
      'Jannis: Erst Kaffee. Dann nach Hause zu den Mädels. Und dann suchst du dir einen Termin aus, an dem das alles wirklich passiert.',
      'Jannis: Ich liebe dich. Frohe Weihnachten, und alles Gute zum Geburtstag, mein Herz.'
    ]
  };
  E.mergeStory(STORY);
  // Der Gutschein darf nie abgeschnitten werden: lange Karten scrollen, statt zu schrumpfen
  try {
    const css = document.createElement('style'); css.id = 'finCss';
    css.textContent = '#overlay:has(.voucher){justify-content:flex-start}#overlay .voucher{flex:0 0 auto;margin-top:auto}#overlay .voucher+.ov-btn{flex:0 0 auto;margin-bottom:auto}#overlay .voucher:last-child{margin-bottom:auto}'
      + '#overlay .voucher{padding:22px 20px 14px}#overlay .voucher h2{margin:6px 0 10px}#overlay .voucher li{padding:6px 0 6px 30px;font-size:15px;line-height:1.34}#overlay .voucher ul{margin-bottom:10px}#overlay .voucher .dress{padding:8px 10px;font-size:14.5px;margin:4px 0 9px}#overlay .voucher .sig{margin-top:4px;font-size:28px}#overlay .voucher+.ov-btn{margin-top:12px}';
    document.head.appendChild(css);
  } catch (e) {}
  const CH = k => E.L('choices.' + k, STORY.choices[k]);

  /* ------------------------------------------------------------------
     Gegenstände
     ------------------------------------------------------------------ */
  Object.assign(E.ITEMS, {
    bademaentel: { name: 'Zwei Bademäntel', p: 'markt' }, zimmerkarte: { name: 'Zimmerkarte', p: 'markt' },
    armband: { name: 'Schließfach-Armband', p: 'neptunbad' }, handtuch: { name: 'Saunahandtuch', p: 'neptunbad' }, kelle: { name: 'Aufgusskelle', p: 'neptunbad' }
  });
  Object.assign(E.ICONS, {
    bademaentel: `<svg viewBox="0 0 48 48"><path d="M16 6 L8 14 L6 30 L12 31 L13 20 L13 43 H35 L35 20 L36 31 L42 30 L40 14 L32 6 L24 14Z" fill="#fffdf7" stroke="#d9cfc0" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 6 L24 22 L32 6" fill="none" stroke="#d9cfc0" stroke-width="1.8"/><rect x="13" y="25" width="22" height="4" fill="#9fdcd2"/><path d="M22 27 l-2 9 M26 27 l2 8" stroke="#6fc3b8" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    zimmerkarte: `<svg viewBox="0 0 48 48"><g transform="rotate(-8 24 24)"><rect x="6" y="12" width="36" height="25" rx="4" fill="#2f6b66"/><rect x="9" y="30" width="22" height="3" rx="1.5" fill="#e9c46a"/><path d="M25 27s-7-4.2-7-8.8c0-2.4 1.8-4.2 3.9-4.2 1.3 0 2.5.7 3.1 1.8.6-1.1 1.8-1.8 3.1-1.8 2.1 0 3.9 1.8 3.9 4.2 0 4.6-7 8.8-7 8.8z" fill="#ff8fb1"/></g></svg>`,
    armband: `<svg viewBox="0 0 48 48"><ellipse cx="24" cy="22" rx="15" ry="12" fill="none" stroke="#3fb5b0" stroke-width="6"/><rect x="15" y="27" width="18" height="14" rx="4" fill="#e9c46a"/><text x="24" y="38" font-size="10" font-weight="800" text-anchor="middle" fill="#6b4a1a" font-family="sans-serif">12</text></svg>`,
    handtuch: `<svg viewBox="0 0 48 48"><rect x="7" y="14" width="34" height="22" rx="10" fill="#fffdf7" stroke="#d9cfc0" stroke-width="1.6"/><circle cx="17" cy="25" r="8" fill="#f3ece0" stroke="#d9cfc0" stroke-width="1.6"/><circle cx="17" cy="25" r="4" fill="none" stroke="#d9cfc0" stroke-width="1.4"/><rect x="31" y="14.8" width="4" height="20.4" fill="#9fdcd2"/></svg>`,
    kelle: `<svg viewBox="0 0 48 48"><path d="M40 6 L21 27" stroke="#b07a4f" stroke-width="5" stroke-linecap="round"/><path d="M6 28 q10 -8 20 0 q-1 13 -10 13 q-9 0 -10 -13z" fill="#c49a72" stroke="#8a5a3a" stroke-width="1.6"/><ellipse cx="16" cy="28" rx="9.4" ry="3.6" fill="#7fd0e0"/></svg>`
  });

  /* ------------------------------------------------------------------
     Kleine Helfer
     ------------------------------------------------------------------ */
  const st = () => E.state;
  const hearts = () => (st().hearts || []);
  const toon = (map, extra = {}) => new THREE.MeshToonMaterial(Object.assign({ map, gradientMap: M(0xffffff).gradientMap }, extra));
  const basic = (o) => new THREE.MeshBasicMaterial(o);
  const colA = new THREE.Color(), colB = new THREE.Color();
  const mixHex = (a, b, k) => '#' + colA.set(a).lerp(colB.set(b), k).getHexString();
  const noSpark = hs => { if (hs && hs.it) { hs.it.enabled = false; if (hs.it.sp) hs.it.sp.visible = false; } };

  function archGeo(w, h, seg = 14) {
    const s = new THREE.Shape(), r = w / 2, hr = Math.max(0.01, h - r);
    s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, hr); s.absarc(0, hr, r, 0, Math.PI, false); s.lineTo(-r, 0);
    return new THREE.ShapeGeometry(s, seg);
  }
  // ShapeGeometry nimmt x/y als UV: Textur auf die Bogenfläche einpassen
  const fitShapeTex = (tex, w, h) => { tex.repeat.set(1 / w, 1 / h); tex.offset.set(0.5, 0); return tex; };
  const heartGeo = (() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.86); s.bezierCurveTo(-1.29, 0, -1, 1.14, 0, 0.57); s.bezierCurveTo(1, 1.14, 1.29, 0, 0, -0.86);
    return new THREE.ShapeGeometry(s, 12);
  })();
  const glowTex = E.canvasTex(64, 64, g => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  });
  const noteTex = E.canvasTex(64, 64, g => {
    g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.ellipse(22, 48, 11, 8, -0.4, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(32, 46); g.lineTo(32, 10); g.quadraticCurveTo(46, 14, 50, 28); g.stroke();
  });

  /** Kerzen mit Flamme; die Flammen flackern über einen gemeinsamen Updater */
  function candles(R, list) {
    const flames = [];
    list.forEach(([x, y, z, h = 0.3, r = 0.07]) => {
      mk(G.cylLo, 0xfff4dc, { x, y: y + h / 2, z, sx: r, sy: h, sz: r, nocast: true }, R);
      flames.push(mk(G.sphereLo, 0xffc45a, { x, y: y + h + 0.07, z, sx: 0.035, sy: 0.075, sz: 0.035, nocast: true, mat: { basic: true } }, R));
    });
    E.onUpdate((dt, t) => flames.forEach((f, i) => { const k = 1 + Math.sin(t * 11 + i * 2.3) * 0.18 + Math.sin(t * 23 + i) * 0.08; f.scale.set(0.035 * k, 0.075 * (2 - k) * 1.05, 0.035 * k); }));
    return flames;
  }
  function warmLight(R, x, y, z, color = 0xffb066, intensity = 10, dist = 9) {
    const l = new THREE.PointLight(color, intensity, dist, 1.6); l.position.set(x, y, z); R.add(l);
    l.userData.base = intensity;
    E.onUpdate((dt, t) => { l.intensity = l.userData.base * (1 + Math.sin(t * 9 + x) * 0.05 + Math.sin(t * 17 + z) * 0.04); });
    return l;
  }
  function palm(R, x, z, s = 1) {
    const g = grp(R, x, 0, z); g.scale.setScalar(s);
    mk(G.cyl, 0xd9b08a, { y: 0.3, sx: 0.36, sy: 0.6, sz: 0.36 }, g);
    mk(G.cyl, 0xc49a72, { y: 0.61, sx: 0.4, sy: 0.08, sz: 0.4 }, g);
    mk(G.cylLo, 0x7a5a3c, { y: 1.1, sx: 0.07, sy: 1.0, sz: 0.07 }, g);
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2, p = grp(g, 0, 1.6, 0, a); p.rotation.z = 0.75 + (i % 2) * 0.25;
      mk(G.sphereLo, i % 2 ? 0x4f9c78 : 0x5fae86, { y: 0.55, sx: 0.13, sy: 0.62, sz: 0.05 }, p);
    }
    E.addCollider(x, z, 0.45 * s);
    return g;
  }
  async function walkChar(ch, x, z, dur = 1.0) {
    const p = ch.group.position, fx = p.x, fz = p.z;
    if (Math.hypot(x - fx, z - fz) < 0.05) return;
    ch.moving = true;
    await E.tween(dur, k => { const nx = E.lerp(fx, x, k), nz = E.lerp(fz, z, k); ch.faceTo(x - fx, z - fz, 0.05); p.x = nx; p.z = nz; });
    ch.moving = false;
  }
  const face = (ch, x, z) => { const p = ch.group.position; ch.faceTo(x - p.x, z - p.z, 1, 1); };

  /* ------------------------------------------------------------------
     Bademantel: Julia und Jannis werden an Ort und Stelle umgezogen.
     Beim Laden jedes Ortes wird automatisch zurückgesetzt (Hook unten).
     ------------------------------------------------------------------ */
  const ROBE = 0xfffdf7, ROBE_SHADE = 0xe6dfd0, BELT = 0x8fd6cc, BELT_J = 0xffb3c6;
  const robeGeo = { skirt: new THREE.CylinderGeometry(0.28, 0.4, 0.5, 18), belt: new THREE.TorusGeometry(0.27, 0.04, 8, 22), collar: new THREE.TorusGeometry(0.2, 0.05, 8, 18) };
  function setRobe(ch, on, beltC = BELT) {
    if (!!ch._robe === !!on) return;
    if (!on) {
      ch._robe.swaps.forEach(([m, mat]) => { m.material = mat; });
      ch.body.remove(ch._robe.extra); ch._robe = null; return;
    }
    const o = ch.o, swaps = [], white = M(ROBE);
    const cloth = new Set([M(o.shirt), M(o.sleeve || o.shirt)]); if (o.dress) cloth.add(M(o.dress));
    const sw = (m, mat) => { if (m && m.isMesh) { swaps.push([m, m.material]); m.material = mat; } };
    ch.body.children.forEach(m => { if (m.isMesh && cloth.has(m.material)) sw(m, white); });
    ch.arms.forEach(a => sw(a.children[0], white));
    ch.legs.forEach(l => { sw(l.children[0], M(SKIN)); sw(l.children[1], M(0xf3ece0)); });
    const ex = grp(ch.body);
    const front = o.dress ? 0.215 : 0.235, rad = o.dress ? 0.92 : 1.0, by = o.dress ? 0.84 : 0.76;
    if (!o.dress) mk(robeGeo.skirt, white, { y: 0.52, sz: 0.88 }, ex);
    mk(robeGeo.belt, beltC, { y: by, rx: Math.PI / 2, sx: rad, sy: rad * 0.86, sz: 1 }, ex);
    mk(G.sphereLo, beltC, { x: 0.05, y: by, z: front + 0.04, s: 0.055 }, ex);
    [-1, 1].forEach(s => mk(E.capsule(0.028, 0.16), beltC, { x: 0.05 + s * 0.045, y: by - 0.12, z: front + 0.045, rz: s * 0.25 }, ex));
    [-1, 1].forEach(s => mk(G.rboxS, ROBE_SHADE, { x: s * 0.075, y: o.dress ? 0.98 : 0.99, z: front + 0.012, sx: 0.085, sy: 0.36, sz: 0.04, rz: s * 0.36 }, ex));
    mk(robeGeo.collar, white, { y: 1.19, z: -0.02, rx: Math.PI / 2 - 0.25, sx: 1.05, sy: 0.9 }, ex);
    ch._robe = { swaps, extra: ex };
  }
  const robes = on => { setRobe(E.julia, on, BELT_J); setRobe(E.jannis, on, BELT); };

  /* Licht merken und beim Ortswechsel wiederherstellen */
  const LIGHT0 = { sunI: E.sun.intensity, sunC: E.sun.color.getHex(), hemiI: E.hemi.intensity };
  let lightsDirty = false;
  function setLights(sunI, sunC, hemiI, hemiC, hemiG) {
    lightsDirty = true;
    E.sun.intensity = sunI; E.sun.color.setHex(sunC); E.hemi.intensity = hemiI;
    if (hemiC !== undefined) E.hemi.color.setHex(hemiC);
    if (hemiG !== undefined) E.hemi.groundColor.setHex(hemiG);
  }
  function resetLook() {
    robes(false);
    if (lightsDirty) { E.sun.intensity = LIGHT0.sunI; E.sun.color.setHex(LIGHT0.sunC); E.hemi.intensity = LIGHT0.hemiI; lightsDirty = false; }
    [E.julia, E.jannis].forEach(c => { c.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * 0.25; }); });
    const b = document.getElementById('finBlack'); if (b) b.remove();
  }
  // loadWorld setzt game.levelId direkt nach clearLevel und vor dem Bauen: sauberer Moment zum Zurücksetzen
  try {
    let lv = E.game.levelId;
    Object.defineProperty(E.game, 'levelId', { configurable: true, enumerable: true, get: () => lv, set: v => { lv = v; try { resetLook(); } catch (e) { console.error(e); } } });
  } catch (e) { console.error('x_finale: Hook', e); }

  /* ------------------------------------------------------------------
     Herzbriefe: wo fehlen noch welche?
     ------------------------------------------------------------------ */
  const HEART_PLACES = {
    h_zuhause: 'im Wohnzimmer', h_hof: 'auf dem Hof', h_boogie: 'in der Scheune', h_fitness: 'im Fitnessraum hinter der Scheune',
    h_sonntag: 'bei den Nachbarn', h_nachbarn: 'bei den Nachbarn', h_praxis: 'im InVita', h_volvo: 'in Büdesheim', h_hakima: 'in Büdesheim',
    h_gipfel: 'am Gipfelkreuz', h_mut: 'in der Höhle in den Bergen', h_markt: 'auf dem Weihnachtsmarkt', h_aufguss: 'im Neptunbad', h_hocks: 'in Otterberg', h_omaopa: 'bei Oma und Opa'
  };
  function heartsNeeded() {
    // Sicherheitsnetz: gibt es im Spiel (noch) weniger Herzbriefe als nötig, sinkt die Schwelle, damit niemand festhängt
    const defined = Object.keys(E.T('hearts', {}) || {}).filter(id => id !== 'h_nacht').length;
    return Math.max(0, Math.min(HEARTS_NEEDED, defined));
  }
  function missingHeartPlaces() {
    const out = [], cnt = {};
    Object.keys(HEART_PLACES).forEach(id => { if (!hearts().includes(id)) { const p = HEART_PLACES[id]; if (!cnt[p]) out.push(p); cnt[p] = (cnt[p] || 0) + 1; } });
    return out.map(p => cnt[p] > 1 ? `${p} (${cnt[p]})` : p);
  }
  function heartLines() {
    const need = heartsNeeded(), have = hearts().length, miss = Math.max(0, need - have);
    const places = missingHeartPlaces();
    const needW = need === 10 ? 'zehn' : String(need);
    const lines = [
      `Das Herzschloss leuchtet auf: ${have} von ${need} Lichtern. Es summt freundlich und bleibt zu.`,
      miss === 1 ? `Jannis: Das Schloss geht erst bei ${needW} Herzbriefen auf. Dir fehlt nur noch ein einziger. So kurz davor!`
        : `Jannis: Das Schloss geht erst bei ${needW} Herzbriefen auf. Dir fehlen noch ${miss}.`,
      'Jannis: In jedem Brief steht ein Grund, warum ich dich liebe. Ich möchte, dass du genug davon kennst, bevor diese Tür aufgeht.'
    ];
    for (let i = 0; i < places.length; i += 3) {
      const part = places.slice(i, i + 3).join(', ');
      lines.push(i === 0 ? `Jannis: Es liegen noch welche ${part}.` : `Jannis: Und ${part}.`);
    }
    lines.push('Jannis: Die Reisekarte bringt dich überall hin, und über das Neptunbad kommst du wieder her.');
    lines.push('Jannis: Ich warte hier. Im Bademantel. Lass mich nicht ewig stehen, schöne Frau.');
    return lines;
  }
  function mergeHeartHint() {
    const need = heartsNeeded(), miss = Math.max(0, need - hearts().length), pl = missingHeartPlaces();
    E.mergeStory({ hints: { fin_herzen: [
      `Das Herzschloss will ${need} Herzbriefe sehen. Dir fehlen noch ${miss}. Ein paar liegen noch irgendwo in deinem Jahr.`,
      `Es fehlen noch Herzbriefe: ${pl.join(', ')}. Über die Reisekarte kommst du hin, und über das Neptunbad zurück ins Hotel.`
    ] } });
  }

  /* ------------------------------------------------------------------
     1. Weihnachtsmarkt: Herztruhe, offene Kiste, EXT.finale
     ------------------------------------------------------------------ */
  const BOX = { x: 0, z: -3.4 };
  const FAM_SPOTS = () => [[E.jannis, -0.9, -1.1], [E.lotti, -2.0, -1.8], [E.lene, 2.0, -1.7]];
  const marktRefs = { gift: null, lid: null, padlock: null, glow: null, light: null, lidCol: false };

  function robeBundle(parent, x, y, z, ry, belt) {
    const g = grp(parent, x, y, z, ry);
    mk(G.rbox, ROBE, { sx: 0.7, sy: 0.3, sz: 0.5 }, g);
    mk(G.rboxS, ROBE_SHADE, { y: 0.16, sx: 0.62, sy: 0.05, sz: 0.44 }, g);
    mk(G.box, belt, { sx: 0.14, sy: 0.32, sz: 0.52 }, g);
    return g;
  }
  function keyCardMesh(parent, x, y, z) {
    const g = grp(parent, x, y, z); g.rotation.x = 0.9;
    mk(G.rboxS, 0x2f6b66, { sx: 0.46, sy: 0.03, sz: 0.3 }, g);
    mk(heartGeo, 0xff8fb1, { y: 0.02, rx: -Math.PI / 2, s: 0.075, nocast: true, mat: { basic: true } }, g);
    mk(G.box, 0xe9c46a, { y: 0.02, z: 0.1, sx: 0.32, sy: 0.005, sz: 0.03, nocast: true }, g);
    return g;
  }
  function marktOpenLook() {
    const m = marktRefs;
    if (m.padlock) m.padlock.visible = false;
    if (m.lid) { m.lid.position.set(-2.25, 0, -1.35); m.lid.rotation.set(0, 0.5, 0); }
    if (m.glow) m.glow.scale.set(0.001, 0.001, 0.001);
    if (m.light) m.light.intensity = 0;
    if (m.gift) m.gift.scale.set(1, 1, 1);
    if (!m.lidCol) {
      E.addCollider(BOX.x - 2.25, BOX.z - 1.35, 1.1); m.lidCol = true;
      if (m.gift) { // Blick in die offene Kiste: dunkles Inneres und etwas Seidenpapier
        mk(G.box, 0x9a3456, { y: 1.795, sx: 1.72, sy: 0.03, sz: 1.72, nocast: true }, m.gift);
        [[-0.4, 0.3, 0.4], [0.35, -0.2, -0.5], [0.1, 0.5, 1.1]].forEach(([x, z, r]) => mk(G.rboxS, 0xfff6ea, { x, y: 1.83, z, sx: 0.7, sy: 0.05, sz: 0.5, ry: r, nocast: true }, m.gift));
      }
    }
    const hj = E.game.hot.jannis; if (hj) hj.act = marktStatus;
  }
  async function marktStatus() {
    await E.playScene(E.flag('vertrag_ok') ? 'kiste_leer_los' : 'kiste_leer_vertrag_fehlt');
  }

  E.extendPlace('markt', (R) => {
    // Bezüge auf die Kiste aus dem Originalbau
    const hk = E.game.hot.kiste, m = marktRefs;
    m.gift = m.lid = m.padlock = m.glow = m.light = null; m.lidCol = false;
    try {
      const gb = hk && hk.obj, gift = gb && gb.parent;
      m.gift = gift || null;
      if (gift) { m.lid = gift.children.find(c => c !== gb && c.isGroup) || null; m.glow = gift.children.find(c => c.isMesh) || null; }
      if (gb) m.padlock = gb.children.find(c => c.isGroup) || null;
      m.light = R.children.find(c => c.isPointLight) || null;
    } catch (e) { console.error(e); }

    // Herztruhe am Weihnachtsbaum
    const cx = 2.05, cz = -5.15;
    if (typeof E.chest === 'function') {
      try { E.chest(R, cx, cz, { id: 'herztruhe_markt', ry: -0.35, heart: 'h_markt' }); } catch (e) { console.error(e); }
    } else {
      // Notlösung, falls der Truhen-Baustein aus x_core fehlt: schlichte Truhe, gleicher Merker
      const c = grp(R, cx, 0, cz, -0.35);
      mk(G.rboxS, 0xa0683f, { y: 0.28, sx: 0.9, sy: 0.5, sz: 0.6 }, c);
      const lid = grp(c, 0, 0.53, -0.3); mk(G.rboxS, 0xb87a4a, { y: 0.1, z: 0.3, sx: 0.94, sy: 0.22, sz: 0.64 }, lid);
      mk(G.box, 0xe9c46a, { y: 0.3, z: 0.31, sx: 0.14, sy: 0.2, sz: 0.04 }, c);
      if (E.flag('chest_herztruhe_markt')) lid.rotation.x = -1.2;
      E.addCollider(cx, cz, 0.6);
      E.hot('herztruhe_markt', c, {
        hy: 0.4, r: 0.8, sy: 1.5, act: async () => {
          if (E.flag('chest_herztruhe_markt')) { await E.dialog(['Die Truhe ist leer. Der Herzbrief steckt längst in deinem Herzbuch.']); return; }
          E.Sound.fanfare(); await E.tween(0.6, k => { lid.rotation.x = -1.2 * E.easeOutBack(k); });
          E.setFlag('chest_herztruhe_markt'); await E.addHeart('h_markt');
        }
      });
    }
    // Lametta-Herz als kleiner Blickfang über der Truhe
    const tag = mk(heartGeo, 0xff8fb1, { x: cx, y: 1.6, z: cz, s: 0.16, nocast: true, mat: { basic: true, side: THREE.DoubleSide } }, R);
    E.onUpdate((dt, t) => { tag.visible = !hearts().includes('h_markt'); tag.rotation.y = t * 1.6; tag.position.y = 1.6 + Math.sin(t * 2.2) * 0.08; });

    // Kiste: nach dem Öffnen bleibt sie ansprechbar
    if (hk) {
      const orig = hk.act;
      hk.act = async () => { if (E.flag('kiste_offen')) return marktStatus(); return orig && orig(); };
    }
    if (E.flag('kiste_offen')) {
      marktOpenLook();
      E.game.colliders = E.game.colliders.filter(c => !((c.x === -2.4 && c.z === -5.0) || (c.x === -3.4 && c.z === -4.0) || (c.x === -1.6 && c.z === -4.2)));
      FAM_SPOTS().forEach(([c, x, z]) => { E.placeChar(c, R, x, z, 0); face(c, x * 0.4, 3); E.addCollider(x, z, 0.35); });
    }
  });

  E.EXT.finale = async () => {
    const R = E.game.root, m = marktRefs;
    E.game.input = false;
    // Deckel landet neben der Kiste, statt in der Luft zu hängen
    if (m.lid) {
      const p0 = m.lid.position.clone(), r0 = m.lid.rotation.clone();
      await E.tween(0.7, k => { const e = E.easeInOut(k); m.lid.position.set(E.lerp(p0.x, -2.25, e), E.lerp(p0.y, 0, e), E.lerp(p0.z, -1.35, e)); m.lid.rotation.set(E.lerp(r0.x, 0, e), E.lerp(r0.y, 0.5, e), E.lerp(r0.z, 0, e)); });
      E.Sound.place();
    }
    E.addPhoto('finale');
    await E.showPolaroid('finale.jpg', E.T('photoCaptions.finale', ''), 'Frohe Weihnachten');
    // Der Inhalt schwebt aus der Kiste
    const show = grp(R, BOX.x, 2.0, BOX.z);
    robeBundle(show, -0.45, 0, 0, 0.25, BELT); robeBundle(show, 0.45, 0.05, 0.05, -0.2, BELT_J); keyCardMesh(show, 0, 0.5, 0.3);
    show.scale.setScalar(0.01);
    E.Sound.pick();
    await E.tween(0.9, k => { show.scale.setScalar(Math.max(0.01, E.easeOutBack(k) * 1.5)); show.position.y = 2.0 + k * 1.3; });
    let spin = true; E.onUpdate((dt, t) => { if (spin) { show.rotation.y = Math.sin(t * 1.2) * 0.5; show.position.y = 3.3 + Math.sin(t * 2) * 0.06; } });
    await E.playScene('kiste_inhalt');
    spin = false;
    await E.tween(0.5, k => { show.scale.setScalar(Math.max(0.01, 1.5 * (1 - k))); show.position.y = 3.3 - k * 1.2; });
    R.remove(show);
    E.addItem('bademaentel'); await E.sleep(600); E.addItem('zimmerkarte');
    E.setFlag('kiste_offen');
    if (m.glow && m.light) { const s0 = m.glow.scale.clone(), i0 = m.light.intensity; await E.tween(0.8, k => { m.glow.scale.copy(s0).multiplyScalar(Math.max(0.001, 1 - k)); m.light.intensity = i0 * (1 - k); }); }
    marktOpenLook();
    FAM_SPOTS().forEach(([c, x, z]) => E.addCollider(x, z, 0.35));
    await E.sleep(300);
    await E.playScene(E.flag('vertrag_ok') ? 'kiste_mit_vertrag' : 'kiste_ohne_vertrag');
    E.game.camOverride = null; E.game.camZoom = 1;
    E.saveState();
    if (E.flag('vertrag_ok')) E.toast('Neuer Ort auf der Reisekarte: Neptunbad Köln', 4200);
    else E.toast('Nächstes Ziel: Büdesheim. Hakima und der Babysitter-Vertrag.', 4200);
  };

  /* ------------------------------------------------------------------
     2. Neptunbad
     ------------------------------------------------------------------ */
  const tileWallTex = E.canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#3fa9a5'; g.fillRect(0, 0, w, h);
    const n = 4, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 1; j < n; j++) {
      g.fillStyle = (i + j) % 2 ? '#55bdb6' : '#48b3ad'; g.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
      g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(i * s + 4, j * s + 4, s - 12, 5);
    }
    g.fillStyle = '#1f6f6e'; g.fillRect(0, 0, w, s);
    g.fillStyle = '#e9c46a'; g.fillRect(0, 0, w, 5); g.fillRect(0, s - 5, w, 4);
    for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(i * 32 + 16, s / 2, 7, 0, Math.PI * 2); g.fill(); }
  });
  tileWallTex.wrapS = THREE.RepeatWrapping; tileWallTex.repeat.set(7, 1);
  const tileFloorTex = E.canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#efe6d6'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#dccfba'; g.lineWidth = 3; g.strokeRect(0, 0, 64, 64); g.strokeRect(64, 64, 64, 64); g.strokeRect(64, 0, 64, 64); g.strokeRect(0, 64, 64, 64);
    g.fillStyle = '#54bdb6';
    [[0, 0], [64, 64], [128, 0], [0, 128], [128, 128], [64, 0], [0, 64], [128, 64], [64, 128]].forEach(([x, y], i) => { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); const s = i < 5 ? 11 : 6; g.fillRect(-s, -s, s * 2, s * 2); g.restore(); });
  });
  tileFloorTex.wrapS = tileFloorTex.wrapT = THREE.RepeatWrapping; tileFloorTex.repeat.set(6, 6);
  const duskWinTex = () => E.canvasTex(128, 192, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#4a4f92'); gr.addColorStop(0.55, '#e98fa0'); gr.addColorStop(1, '#f9bd8e');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(52,44,84,.9)';
    [[0, 30, 26], [26, 44, 20], [46, 24, 30], [76, 38, 22], [98, 28, 30]].forEach(([x, hh, ww]) => g.fillRect(x, h - hh, ww, hh));
    g.strokeStyle = '#f6eedd'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h * 0.64); g.lineTo(w, h * 0.64); g.moveTo(0, h * 0.32); g.lineTo(w, h * 0.32); g.stroke();
  });
  const mosaicTex = () => E.canvasTex(256, 384, (g, w, h) => {
    g.fillStyle = '#1f6f6e'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) { g.fillStyle = ['#237a78', '#2a8a86', '#1f6f6e', '#2f958f'][((x * 7 + y * 3) / 16) % 4 | 0]; g.fillRect(x + 1, y + 1, 14, 14); }
    g.strokeStyle = '#f0cf7a'; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 12;
    g.beginPath(); g.moveTo(128, 318); g.lineTo(128, 110); g.stroke();
    g.beginPath(); g.moveTo(74, 118); g.quadraticCurveTo(74, 184, 128, 190); g.quadraticCurveTo(182, 184, 182, 118); g.stroke();
    [[74, 118], [128, 104], [182, 118]].forEach(([x, y]) => { g.fillStyle = '#f0cf7a'; g.beginPath(); g.moveTo(x - 15, y + 6); g.lineTo(x, y - 30); g.lineTo(x + 15, y + 6); g.closePath(); g.fill(); });
    g.lineWidth = 8; g.strokeStyle = '#9fe3d9';
    [312, 338, 364].forEach((y, i) => { g.beginPath(); for (let x = -10; x <= 270; x += 10) g.lineTo(x, y + Math.sin(x / 22 + i * 1.7) * 7); g.stroke(); });
  });
  const causticTex = E.canvasTex(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.lineCap = 'round';
    for (let i = 0; i < 9; i++) { g.beginPath(); const y = i * 15 + 6; for (let x = -8; x <= 136; x += 8) g.lineTo(x, y + Math.sin(x / 13 + i * 2.1) * 6); g.stroke(); }
  });
  causticTex.wrapS = causticTex.wrapT = THREE.RepeatWrapping; causticTex.repeat.set(2.2, 1.6);
  const lockerNumTex = () => E.canvasTex(256, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 30px Fredoka, sans-serif';
    [[9, 10, 11, 12], [13, 14, 15, 16]].forEach((row, j) => row.forEach((n, i) => {
      const x = i * 64 + 32, y = j * 64 + 26;
      g.fillStyle = n === 12 ? '#ffe7a8' : '#e9c46a'; g.beginPath(); g.ellipse(x, y, 21, 15, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#5a431a'; g.fillText(String(n), x, y + 2);
    }));
  });

  const POOL = { x: -1.3, z: -2.7, w: 5.0, d: 3.3 };

  function buildBad(R, opts = {}) {
    const changed = E.flag('bad_umgezogen');
    E.setSky('#33416f', '#f1a98b');
    E.hemi.color.set(0xffe6cf); E.hemi.groundColor.set(0x6fb5ae);
    setLights(1.5, 0xffc9a0, 1.45);
    E.makeIsland(R, 9.6, 0x9ad6cc, 0xcdb9a6, { rim: 0xbfe6dd, rock: 0xb7a79a, deco: 'none' });
    E.addClouds(R, 0xf7c9c0, 3, 18, 7);
    // Boden
    mk(G.rboxS, 0xe7dcc8, { y: 0.03, sx: 12.5, sy: 0.12, sz: 12.5, cast: false, recv: true }, R);
    const fl = new THREE.Mesh(G.plane, toon(tileFloorTex)); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.095; fl.scale.set(12.2, 12.2, 1); fl.receiveShadow = true; R.add(fl);
    // Wände
    const WH = 4.7, wallC = 0xf6eedd;
    mk(G.rboxS, wallC, { y: WH / 2, z: -6.2, sx: 12.5, sy: WH, sz: 0.3 }, R);
    mk(G.rboxS, 0xf1e7d3, { x: -6.2, y: WH / 2, sx: 0.3, sy: WH, sz: 12.5 }, R);
    const dadoMat = toon(tileWallTex);
    const d1 = new THREE.Mesh(G.plane, dadoMat); d1.position.set(0, 0.62, -6.04); d1.scale.set(12.2, 1.24, 1); R.add(d1);
    const d2 = new THREE.Mesh(G.plane, dadoMat); d2.position.set(-6.04, 0.62, 0); d2.rotation.y = Math.PI / 2; d2.scale.set(12.2, 1.24, 1); R.add(d2);
    mk(G.box, 0x3fa9a5, { y: WH - 0.12, z: -6.03, sx: 12.3, sy: 0.24, sz: 0.06, nocast: true }, R);
    mk(G.box, 0xe9c46a, { y: WH - 0.28, z: -6.03, sx: 12.3, sy: 0.05, sz: 0.07, nocast: true }, R);
    mk(G.box, 0x3fa9a5, { x: -6.03, y: WH - 0.12, sx: 0.06, sy: 0.24, sz: 12.3, nocast: true }, R);
    mk(G.box, 0xe9c46a, { x: -6.03, y: WH - 0.28, sx: 0.07, sy: 0.05, sz: 12.3, nocast: true }, R);
    // Bögen an der Rückwand: Fenster, Mosaik, Fenster
    const AW = 2.2, AH = 3.05, AY = 1.3;
    const aGeo = archGeo(AW, AH), aFrame = archGeo(AW + 0.36, AH + 0.2);
    const winMat = basic({ map: fitShapeTex(duskWinTex(), AW, AH) });
    const mosMat = basic({ map: fitShapeTex(mosaicTex(), AW, AH) });
    const mkArch = (a, mat) => {
      mk(aFrame, 0xe9c46a, { y: -0.04, nocast: true }, a);
      mk(aFrame, 0xfffaf0, { y: 0, z: 0.01, sx: 0.955, sy: 0.965, nocast: true }, a);
      const m = new THREE.Mesh(aGeo, mat); m.position.z = 0.02; a.add(m);
      return a;
    };
    const arches = [[-4.35, winMat], [-1.3, mosMat], [1.75, winMat]].map(([x, mat]) => mkArch(grp(R, x, AY, -6.03), mat));
    [-2.83, 0.22].forEach(x => { mk(G.rboxS, 0xfffaf0, { x, y: WH / 2 + 0.6, z: -5.98, sx: 0.34, sy: WH - 1.3, sz: 0.14, nocast: true }, R); mk(G.rboxS, 0xe9c46a, { x, y: WH - 0.5, z: -5.96, sx: 0.46, sy: 0.16, sz: 0.18, nocast: true }, R); });
    // Bogenfenster an der linken Wand
    mkArch(grp(R, -6.03, AY, -2.4, Math.PI / 2), winMat);

    // Becken
    const pool = grp(R, POOL.x, 0, POOL.z);
    const rimC = 0xf7f1e6, RH = 0.46, T = 0.3;
    mk(G.rboxS, rimC, { y: RH / 2, z: POOL.d / 2, sx: POOL.w + T, sy: RH, sz: T, recv: true }, pool);
    mk(G.rboxS, rimC, { y: RH / 2, z: -POOL.d / 2, sx: POOL.w + T, sy: RH, sz: T, recv: true }, pool);
    mk(G.rboxS, rimC, { x: POOL.w / 2, y: RH / 2, sx: T, sy: RH, sz: POOL.d, recv: true }, pool);
    mk(G.rboxS, rimC, { x: -POOL.w / 2, y: RH / 2, sx: T, sy: RH, sz: POOL.d, recv: true }, pool);
    mk(G.box, 0x3fa9a5, { y: RH * 0.5, z: POOL.d / 2 + T / 2 + 0.005, sx: POOL.w + T - 0.1, sy: 0.12, sz: 0.01, nocast: true }, pool);
    mk(G.box, 0x2f8f8c, { y: 0.14, sx: POOL.w - T, sy: 0.08, sz: POOL.d - T, nocast: true }, pool);
    const water = mk(G.box, 0x5fd0c8, { y: 0.36, sx: POOL.w - T + 0.02, sy: 0.04, sz: POOL.d - T + 0.02, nocast: true, mat: { emissive: 0x2fb3ac, ei: 0.55, opacity: 0.86 } }, pool);
    const caus = new THREE.Mesh(G.plane, basic({ map: causticTex, transparent: true, opacity: 0.3, depthWrite: false }));
    caus.rotation.x = -Math.PI / 2; caus.position.y = 0.39; caus.scale.set(POOL.w - T, POOL.d - T, 1); pool.add(caus);
    // Stufen und Geländer
    mk(G.rboxS, rimC, { x: 1.2, y: 0.12, z: POOL.d / 2 + 0.42, sx: 1.3, sy: 0.24, sz: 0.5, recv: true }, pool);
    [-1, 1].forEach(s => { mk(G.cylLo, 0xe9c46a, { x: 1.2 + s * 0.6, y: 0.75, z: POOL.d / 2 + 0.2, sx: 0.03, sy: 1.0, sz: 0.03 }, pool); mk(G.sphereLo, 0xe9c46a, { x: 1.2 + s * 0.6, y: 1.27, z: POOL.d / 2 + 0.2, s: 0.06 }, pool); });
    // Wasserspeier unter dem Mosaik
    mk(G.rboxS, 0xe9c46a, { x: 0, y: 1.05, z: -POOL.d / 2 - 1.3, sx: 0.5, sy: 0.4, sz: 0.3 }, pool);
    const jet = mk(G.cylLo, 0xbff3ee, { x: 0, y: 0.72, z: -POOL.d / 2 - 0.55, sx: 0.045, sy: 1.25, sz: 0.045, rx: 1.0, nocast: true, mat: { basic: true, opacity: 0.75 } }, pool);
    [-2.0, 0, 1.6].forEach(dx => E.addCollider(POOL.x + dx * 0.85, POOL.z, 1.9));
    [-2.5, 2.5].forEach(dx => [-1.2, 1.2].forEach(dz => E.addCollider(POOL.x + dx, POOL.z + dz, 0.55)));
    // Dampf
    const steam = [];
    for (let i = 0; i < 14; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, opacity: 0.3, color: 0xffffff }));
      s.userData = { x: E.rand(-2.1, 2.1), z: E.rand(-1.2, 1.2), o: Math.random(), sp: E.rand(0.12, 0.2) }; pool.add(s); steam.push(s);
    }
    E.onUpdate((dt, t) => {
      causticTex.offset.set(t * 0.03, Math.sin(t * 0.4) * 0.05);
      water.position.y = 0.36 + Math.sin(t * 1.4) * 0.008;
      jet.scale.x = jet.scale.z = 0.045 + Math.sin(t * 13) * 0.006;
      steam.forEach(s => { const u = s.userData, k = (t * u.sp + u.o) % 1; s.position.set(u.x + Math.sin(t * 0.7 + u.o * 9) * 0.25, 0.5 + k * 2.6, u.z); s.scale.setScalar(0.7 + k * 1.5); s.material.opacity = Math.sin(k * Math.PI) * 0.26; });
    });
    // Aufgusskelle, treibt im Becken
    const kelle = grp(pool, 0.45, 0.4, 0.1, 0.6);
    mk(G.cyl, 0xc49a72, { y: 0.04, sx: 0.17, sy: 0.13, sz: 0.17 }, kelle);
    mk(G.cyl, 0x8a5a3a, { y: 0.105, sx: 0.14, sy: 0.01, sz: 0.14, nocast: true }, kelle);
    mk(G.cylLo, 0xb07a4f, { x: 0.42, y: 0.12, sx: 0.035, sy: 0.7, sz: 0.035, rz: Math.PI / 2 - 0.18 }, kelle);
    kelle.visible = !E.flag('kelle_geholt');
    E.onUpdate((dt, t) => { kelle.position.y = 0.4 + Math.sin(t * 1.8) * 0.025; kelle.rotation.y = 0.6 + Math.sin(t * 0.5) * 0.5; kelle.rotation.z = Math.sin(t * 1.3) * 0.08; });

    // Saunahütte hinten rechts
    const sx0 = 4.45, sz0 = -4.55;
    const sauna = grp(R, sx0, 0, sz0);
    mk(G.rboxS, 0xc99562, { y: 1.35, sx: 2.9, sy: 2.7, sz: 2.7 }, sauna);
    for (let i = 0; i < 7; i++) mk(G.box, 0xb07f4e, { x: -1.24 + i * 0.413, y: 1.35, z: 1.36, sx: 0.035, sy: 2.6, sz: 0.02, nocast: true }, sauna);
    for (let i = 0; i < 5; i++) mk(G.box, 0xb07f4e, { x: -1.46, y: 0.45 + i * 0.5, z: 0, sx: 0.02, sy: 0.035, sz: 2.6, nocast: true }, sauna);
    mk(G.rboxS, 0xa66f43, { y: 2.78, sx: 3.2, sy: 0.18, sz: 3.0 }, sauna);
    mk(G.rboxS, 0x7a4c2c, { x: -0.3, y: 1.12, z: 1.37, sx: 1.12, sy: 2.14, sz: 0.06 }, sauna);
    const sglow = mk(G.box, 0xffa857, { x: -0.3, y: 1.14, z: 1.4, sx: 0.9, sy: 1.9, sz: 0.03, nocast: true, mat: { basic: true, opacity: 0.92 } }, sauna);
    mk(G.cylLo, 0xe9c46a, { x: 0.08, y: 1.1, z: 1.45, sx: 0.03, sy: 0.5, sz: 0.03 }, sauna);
    const sSign = new THREE.Mesh(G.plane, E.textSign('Sauna', { size: 90, color: '#7a4c2c', border: '#e9c46a', bg: '#fff3dc', h: 170 })); sSign.position.set(0.78, 1.8, 1.39); sSign.scale.set(0.95, 0.32, 1); sauna.add(sSign);
    // Eimer neben der Tür
    const bucket = grp(sauna, 0.9, 0, 1.75);
    mk(G.cyl, 0xb07a4f, { y: 0.2, sx: 0.2, sy: 0.4, sz: 0.2 }, bucket); mk(G.cyl, 0x7fd0e0, { y: 0.39, sx: 0.17, sy: 0.02, sz: 0.17, nocast: true }, bucket);
    mk(new THREE.TorusGeometry(0.2, 0.018, 6, 16), 0xe9c46a, { y: 0.3, rx: Math.PI / 2 }, bucket);
    E.addCollider(sx0, sz0, 1.75); E.addCollider(sx0 + 0.95, sz0 + 1.3, 0.6); E.addCollider(sx0 - 0.95, sz0 + 1.3, 0.6);
    warmLight(R, sx0 - 0.3, 1.4, sz0 + 2.2, 0xff9a4a, 9, 7);
    E.onUpdate((dt, t) => { sglow.material.opacity = 0.82 + Math.sin(t * 2.3) * 0.1; });

    // Schließfächer an der linken Wand
    const lockers = grp(R, -5.6, 0, 1.6, Math.PI / 2);
    mk(G.rboxS, 0x2f8f8c, { y: 1.15, sx: 3.5, sy: 2.3, sz: 0.7 }, lockers);
    mk(G.rboxS, 0x257a78, { y: 0.06, z: 0.02, sx: 3.56, sy: 0.12, sz: 0.74 }, lockers);
    const doors = [];
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) {
      const dgr = grp(lockers, -1.7 + i * 0.85 + 0.03, 0.2 + j * 1.05, 0.36);
      mk(G.rboxS, i === 3 && j === 1 ? 0x5fcac2 : 0x49b5ae, { x: 0.39, y: 0.5, sx: 0.78, sy: 0.98, sz: 0.05 }, dgr);
      mk(G.sphereLo, 0xe9c46a, { x: 0.68, y: 0.45, z: 0.05, s: 0.04 }, dgr);
      doors.push(dgr);
    }
    const nums = new THREE.Mesh(G.plane, basic({ map: lockerNumTex(), transparent: true })); nums.position.set(0, 1.25, 0.4); nums.scale.set(3.4, 2.1, 1); lockers.add(nums);
    const door12 = doors[7]; // oben rechts
    if (changed) door12.rotation.y = -0.5;
    mk(G.rboxS, 0xb07a4f, { x: 0, y: 0.25, z: 1.25, sx: 2.6, sy: 0.12, sz: 0.5 }, lockers);
    [-1.1, 1.1].forEach(x => mk(G.box, 0x8a5a3a, { x, y: 0.1, z: 1.25, sx: 0.1, sy: 0.2, sz: 0.44 }, lockers));
    [0.2, 1.6, 3.0].forEach(z => E.addCollider(-5.6, z, 0.75)); E.addCollider(-4.35, 1.0, 0.45); E.addCollider(-4.35, 2.2, 0.45);

    // Liegen vorne rechts
    const lounger = (x, z, ry) => {
      const l = grp(R, x, 0, z, ry);
      mk(G.rboxS, 0xb98a5c, { y: 0.3, sx: 2.1, sy: 0.1, sz: 0.8 }, l);
      mk(G.rboxS, 0xb98a5c, { x: 0.82, y: 0.52, sx: 0.75, sy: 0.1, sz: 0.8, rz: 0.55 }, l);
      mk(G.rbox, 0xfffdf7, { x: -0.25, y: 0.4, sx: 1.5, sy: 0.14, sz: 0.72 }, l);
      mk(G.rbox, 0xfffdf7, { x: 0.8, y: 0.62, sx: 0.7, sy: 0.14, sz: 0.72, rz: 0.55 }, l);
      mk(G.rbox, 0x9fdcd2, { x: 1.0, y: 0.82, sx: 0.3, sy: 0.16, sz: 0.5, rz: 0.55 }, l);
      [[-0.9, 0.3], [-0.9, -0.3], [0.5, 0.3], [0.5, -0.3]].forEach(([lx, lz]) => mk(G.cylLo, 0x8a5a3a, { x: lx, y: 0.13, z: lz, sx: 0.04, sy: 0.26, sz: 0.04 }, l));
      E.addCollider(x - 0.3, z, 0.6); E.addCollider(x + 0.55, z, 0.6);
      return l;
    };
    const liegen = grp(R, 3.9, 0, 0.75);
    lounger(3.9, 0.2, 0.08); lounger(3.9, 1.3, 0.08);
    // Hocker mit Handtuchstapel und Armband
    const stool = grp(R, 2.55, 0, 2.75);
    mk(G.cyl, 0xb98a5c, { y: 0.44, sx: 0.36, sy: 0.07, sz: 0.36 }, stool);
    [0, 1, 2].forEach(i => mk(G.cylLo, 0x8a5a3a, { x: Math.cos(i * 2.1) * 0.24, y: 0.21, z: Math.sin(i * 2.1) * 0.24, sx: 0.035, sy: 0.42, sz: 0.035 }, stool));
    [0, 1, 2].forEach(i => mk(G.rbox, i === 1 ? 0x9fdcd2 : 0xfffdf7, { y: 0.54 + i * 0.11, sx: 0.5, sy: 0.12, sz: 0.4, ry: i * 0.12 }, stool));
    const band = grp(stool, 0.02, 0.86, 0.02);
    mk(new THREE.TorusGeometry(0.12, 0.03, 8, 20), 0x3fb5b0, { rx: Math.PI / 2 }, band);
    mk(G.rboxS, 0xe9c46a, { x: 0.12, y: 0.01, sx: 0.1, sy: 0.04, sz: 0.12 }, band);
    band.visible = !E.has('armband') && !changed;
    E.addCollider(2.55, 2.75, 0.45);

    // Kerzen, Palmen, Licht
    candles(R, [[-4.25, RH, -4.55, 0.34, 0.08], [-4.0, RH, -4.6, 0.22, 0.07], [-4.3, RH, -4.25, 0.18, 0.07], [1.55, RH, -4.6, 0.3, 0.08], [1.3, RH, -4.65, 0.2, 0.07],
      [-4.2, RH, -0.8, 0.26, 0.08], [-3.95, RH, -0.8, 0.16, 0.07], [5.3, 0.1, 2.6, 0.5, 0.1], [5.55, 0.1, 2.3, 0.32, 0.09], [5.2, 0.1, 2.25, 0.22, 0.08], [2.8, 0.1, -5.2, 0.42, 0.1], [2.55, 0.1, -5.0, 0.26, 0.09]]);
    const kerzen = grp(R, 5.35, 0, 2.4);
    warmLight(R, -4.0, 1.5, -4.2, 0xffb066, 11, 8);
    warmLight(R, 4.6, 1.3, 2.4, 0xffb066, 9, 7);
    const pal = palm(R, -5.1, -5.0, 1.15); palm(R, 5.4, 4.6, 0.95);

    // Ausgang: roter Läufer nach vorne, Messingpfosten mit Kordel und ein Wegweiser
    const EX = [-2.3, 5.2];
    const ex = grp(R, EX[0], 0, EX[1]);
    mk(G.rboxS, 0x8a3a52, { y: 0.11, z: 0.1, sx: 1.5, sy: 0.03, sz: 2.2, cast: false, recv: true }, ex);
    mk(G.box, 0xe9c46a, { x: -0.7, y: 0.115, z: 0.1, sx: 0.06, sy: 0.03, sz: 2.2, cast: false }, ex); mk(G.box, 0xe9c46a, { x: 0.7, y: 0.115, z: 0.1, sx: 0.06, sy: 0.03, sz: 2.2, cast: false }, ex);
    [-1, 1].forEach(sd => {
      [-0.5, 0.9].forEach(z => { mk(G.cyl, 0xe9c46a, { x: sd * 0.95, y: 0.06, z, sx: 0.14, sy: 0.05, sz: 0.14 }, ex); mk(G.cylLo, 0xe9c46a, { x: sd * 0.95, y: 0.45, z, sx: 0.035, sy: 0.8, sz: 0.035 }, ex); mk(G.sphereLo, 0xe9c46a, { x: sd * 0.95, y: 0.88, z, s: 0.07 }, ex); });
      mk(E.capsule(0.03, 1.3), 0x8a3a52, { x: sd * 0.95, y: 0.72, z: 0.2, rx: Math.PI / 2 }, ex);
    });
    const post = grp(ex, 1.45, 0, -0.55, -0.2);
    mk(G.cyl, 0xe9c46a, { y: 0.05, sx: 0.2, sy: 0.08, sz: 0.2 }, post); mk(G.cylLo, 0xe9c46a, { y: 0.75, sx: 0.04, sy: 1.4, sz: 0.04 }, post);
    const exSign = new THREE.Mesh(G.plane, E.textSign('Ausgang', { size: 86, color: '#1f6f6e', border: '#e9c46a', bg: '#fff3dc', sub: 'Taxi wartet', h: 220 })); exSign.position.set(0, 1.75, 0.03); exSign.scale.set(1.5, 0.645, 1); post.add(exSign);
    mk(G.rboxS, 0xe9c46a, { y: 1.75, sx: 1.56, sy: 0.7, sz: 0.04 }, post);
    E.addCollider(EX[0] + 1.45, EX[1] - 0.55, 0.3);

    // Figuren
    E.placeChar(E.jannis, R, 1.9, 0.9, -0.4); E.addCollider(1.9, 0.9, 0.45);
    if (changed) robes(true);
    let idle = 6;
    E.onUpdate((dt) => { idle -= dt; if (idle < 0) { idle = E.rand(6, 10); if (!E.busy) E.jannis.wave(1.2); } });

    /* ---------- Ablauf ---------- */
    async function fetchKelle() {
      const j = E.jannis, home = [1.9, 0.9];
      E.game.colliders = E.game.colliders.filter(c => !(c.x === home[0] && c.z === home[1]));
      await walkChar(j, POOL.x + 1.2, POOL.z + POOL.d / 2 + 1.0, 1.1);
      j.moving = true; E.Sound.whoosh();
      const kx = POOL.x + 0.45, kz = POOL.z + 0.3, p = j.group.position, fx = p.x, fz = p.z;
      await E.tween(1.3, k => { p.x = E.lerp(fx, kx, k); p.z = E.lerp(fz, kz, k); j.inner.position.y = -0.62 * Math.min(1, k * 2.2); j.faceTo(kx - fx, kz - fz, 0.1); });
      j.moving = false;
      await E.tween(0.5, k => { j.inner.position.y = -0.62 - Math.sin(k * Math.PI) * 0.55; });
      kelle.visible = false; E.Sound.pick(); E.burst('stars', 14);
      j.moving = true;
      await E.tween(1.3, k => { p.x = E.lerp(kx, fx, k); p.z = E.lerp(kz, fz, k); j.inner.position.y = -0.62 * Math.min(1, (1 - k) * 2.2); j.faceTo(fx - kx, fz - kz, 0.1); });
      j.inner.position.y = 0; j.moving = false;
      await walkChar(j, home[0], home[1], 1.0); face(j, E.julia.group.position.x, E.julia.group.position.z);
      E.addCollider(home[0], home[1], 0.45);
    }
    async function askKelle() {
      await E.playScene('bad_kelle_frage');
      const i = await E.choose(CH('bad_kelle'));
      await E.dialog([CH('bad_kelle_antwort')[i] || CH('bad_kelle_antwort')[0]]);
      await fetchKelle();
      E.setFlag('kelle_geholt'); E.addItem('kelle');
      noSpark(E.game.hot.kelle);
      await E.playScene('bad_kelle_holen');
    }
    async function changeClothes() {
      await E.playScene('bad_spind_auf');
      E.Sound.success();
      await E.fadeOut();
      E.removeItem('armband'); E.removeItem('bademaentel');
      E.setFlag('bad_umgezogen'); robes(true); door12.rotation.y = -0.5; band.visible = false;
      E.placeChar(E.julia, R, -3.4, 1.7, 1.2); face(E.julia, 1.9, 0.9); face(E.jannis, -3.4, 1.7);
      await E.sleep(500);
      await E.fadeIn();
      E.jannis.hop();
      await E.playScene('bad_umgezogen');
      E.addItem('handtuch');
      noSpark(E.game.hot.armband);
    }
    async function doAufguss() {
      await E.playScene('bad_aufguss_vor');
      await E.mini('aufguss');
      await E.playScene('bad_aufguss_nach');
      E.removeItem('kelle'); E.removeItem('handtuch');
      E.setFlag('aufguss_ok');
      await E.addHeart('h_aufguss');
      await E.playScene('bad_weiter');
    }
    async function toHotel() {
      await E.playScene('bad_taxi');
      E.Sound.whoosh();
      await E.goPlace('hotel', { from: 'neptunbad' });
    }

    /* ---------- Hotspots ---------- */
    E.hot('jannis', E.jannis.group, {
      kind: 'person', hy: 1.4, r: 1.0,
      act: async () => {
        if (!E.flag('bad_umgezogen')) return E.playScene('bad_jannis_vorher');
        if (!E.flag('kelle_geholt')) return askKelle();
        if (!E.flag('aufguss_ok')) return E.playScene('bad_jannis_sauna');
        return E.playScene('bad_jannis_danach');
      }
    });
    const hArm = E.hot('armband', band, {
      hy: 0.1, r: 0.7, sy: 0.7, reach: 2.0,
      act: async () => { if (E.has('armband') || E.flag('bad_umgezogen')) return; band.visible = false; E.addItem('armband'); noSpark(E.game.hot.armband); }
    });
    if (!band.visible) noSpark(hArm);
    const spAct = async () => {
      if (E.flag('bad_umgezogen')) return E.playScene('bad_spind_fertig');
      if (!E.has('armband')) return E.playScene('bad_spind_zu');
      return changeClothes();
    };
    E.hot('spind', lockers, { hy: 1.3, r: 1.5, sy: 2.9, reach: 2.6, act: spAct, use: { armband: spAct, bademaentel: spAct } });
    const hKelle = E.hot('kelle', kelle, { hy: 0.2, r: 0.8, sy: 0.9, reach: 3.4, act: async () => { if (!E.flag('kelle_geholt')) await E.playScene('bad_becken_kelle'); } });
    if (E.flag('kelle_geholt')) noSpark(hKelle);
    E.hot('becken', mk(G.box, 0xf7f1e6, { x: POOL.x - 1.6, y: 0.4, z: POOL.z + POOL.d / 2, s: 0.01 }, R), { hy: 0.3, r: 0.9, sy: 1.0, reach: 2.2, minor: true });
    const saunaAct = async () => {
      if (E.flag('aufguss_ok')) return E.playScene('bad_sauna_danach');
      if (!E.flag('bad_umgezogen')) return E.playScene('bad_sauna_strasse');
      if (!E.flag('kelle_geholt')) return E.playScene('bad_sauna_fehlt');
      return doAufguss();
    };
    E.hot('sauna', mk(G.box, 0xc99562, { x: sx0 - 0.3, y: 0.1, z: sz0 + 1.45, s: 0.01 }, R), { hy: 1.3, r: 1.3, sy: 3.3, reach: 2.4, act: saunaAct, use: { kelle: saunaAct, handtuch: saunaAct } });
    const exAct = async () => { if (!E.flag('aufguss_ok')) return E.playScene('bad_ausgang_frueh'); return toHotel(); };
    E.hot('ausgang', ex, { hy: 0.7, r: 1.2, sy: 1.9, reach: 2.2, act: exAct, use: { zimmerkarte: exAct } });
    E.hot('liegen', liegen, { hy: 0.6, r: 1.1, sy: 1.6, reach: 2.4, minor: true });
    E.hot('fenster', arches[2], { hy: 1.6, r: 1.3, sy: 3.5, reach: 3.6, minor: true });
    E.hot('mosaik', arches[1], { hy: 1.6, r: 1.3, sy: 3.5, reach: 5.2, minor: true });
    E.hot('kerzen', kerzen, { hy: 0.4, r: 0.7, sy: 1.1, minor: true });
    E.hot('palme', pal, { hy: 1.3, r: 0.9, sy: 2.6, reach: 2.2, minor: true });

    const start = opts.from === 'hotel' ? [-2.3, 4.3] : [0.2, 4.2];
    return { start, bounds: { rect: [-5.0, 5.6, -5.3, 5.0] }, camDist: 17, camCenter: [0, -0.6], bannerSmall: 'Nur wir zwei' };
  }

  E.registerPlace('neptunbad', {
    name: 'Neptunbad Köln',
    pin: [190, 215],
    icon: `<path d="M-24 14 q6 -7 12 0 t12 0 t12 0 t12 0" stroke="#3fb5b0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 8 V-28 M-13 -26 V-14 Q-13 -6 0 -6 Q13 -6 13 -14 V-26" stroke="#d9a83a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    open: () => E.flag('kiste_offen') && E.flag('vertrag_ok'),
    lock: () => !E.flag('kiste_offen') ? 'Hier kommst du erst hin, wenn du weißt, was in der Kiste auf dem Weihnachtsmarkt steckt.'
      : 'Ohne wasserdichte Kinderbetreuung kein Bademantel. Erst zu Hakima nach Büdesheim.',
    build: buildBad
  });

  /* ------------------------------------------------------------------
     Himmel hinter dem Fenster (Hotel und Zimmer): Sonne, Mond, Sterne, Stadt.
     Alles hängt an einem Gestell, das der Kamera folgt, und wird von den
     Wänden ganz normal verdeckt. k = 0 Abend, k = 1 Nacht.
     ------------------------------------------------------------------ */
  const cityTex = E.canvasTex(256, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff';
    let x = 0, i = 0;
    while (x < w) { const bw = 14 + ((i * 37) % 22), bh = 26 + ((i * 53) % 34); g.fillRect(x, h - bh, bw + 1, bh); if (i % 3 === 0) { g.beginPath(); g.moveTo(x, h - bh); g.lineTo(x + bw / 2, h - bh - 12); g.lineTo(x + bw, h - bh); g.fill(); } x += bw; i++; }
    // zwei schlanke Turmspitzen, wie man sie in Köln eben sieht
    [150, 172].forEach(tx => { g.fillRect(tx, h - 84, 14, 84); g.beginPath(); g.moveTo(tx - 2, h - 84); g.lineTo(tx + 7, h - 122); g.lineTo(tx + 16, h - 84); g.fill(); });
    g.fillRect(146, h - 58, 44, 58);
  });
  const cityLightTex = E.canvasTex(256, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { const x = (i * 97) % 250 + 3, y = h - 5 - ((i * 41) % 24); g.fillStyle = i % 4 ? '#ffd98a' : '#ffb36b'; g.fillRect(x, y, 3, 4); }
  });
  function skyRig(R, win, o = {}) {
    const cam = E.camera, D = 46;
    const rig = grp(R);
    const sunM = mk(G.circle, 0xffb066, { nocast: true, mat: { basic: true } }, rig);
    const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffa25a, transparent: true, depthWrite: false, opacity: 0.8 })); rig.add(sunGlow);
    const moon = grp(rig);
    mk(G.circle, 0xfff6da, { nocast: true, mat: { basic: true } }, moon);
    [[-0.3, 0.25, 0.2], [0.28, -0.1, 0.14], [-0.05, -0.42, 0.11], [0.38, 0.42, 0.08]].forEach(([x, y, s]) => mk(G.circle, 0xe9dcb8, { x, y, z: 0.02, s, nocast: true, mat: { basic: true } }, moon));
    const moonGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xcfd8ff, transparent: true, depthWrite: false, opacity: 0 })); rig.add(moonGlow);
    const city = new THREE.Mesh(G.plane, basic({ map: cityTex, transparent: true, depthWrite: false })); rig.add(city);
    const cityL = new THREE.Mesh(G.plane, basic({ map: cityLightTex, transparent: true, depthWrite: false, opacity: 0 })); rig.add(cityL);
    city.renderOrder = 1; cityL.renderOrder = 2;
    const N = 110, sp = new Float32Array(N * 3), sr = [];
    for (let i = 0; i < N; i++) sr.push([E.rand(-1.15, 1.15), E.rand(-0.5, 1.05)]);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const sMat = new THREE.PointsMaterial({ size: 6, sizeAttenuation: false, map: E.sparkleTex, transparent: true, depthWrite: false, opacity: 0, color: 0xfff6d8 });
    const stars = new THREE.Points(sg, sMat); stars.frustumCulled = false; rig.add(stars);
    const wv = E.V3(), state = { k: o.night ? 1 : 0 };
    const upd = (dt, t) => {
      const k = state.k;
      cam.updateMatrixWorld(); rig.position.copy(cam.position); rig.quaternion.copy(cam.quaternion);
      wv.set(win.x, win.y, win.z).applyMatrix4(cam.matrixWorldInverse);
      const f = D / Math.max(0.1, -wv.z), bx = wv.x * f, by = wv.y * f;
      const wA = win.w * 0.95 * f, hA = win.h * 0.68 * f;
      const halfH = Math.tan(cam.fov * Math.PI / 360) * D, halfW = halfH * cam.aspect;
      // Sonne: sinkt hinter die Brüstung
      const sy = by + hA * (0.2 - 1.45 * k), sxp = bx + wA * 0.2;
      sunM.position.set(sxp, sy, -D); sunM.scale.setScalar(hA * 0.19);
      sunGlow.position.set(sxp, sy, -D + 0.5); sunGlow.scale.setScalar(hA * 1.1); sunGlow.material.opacity = 0.75 * (1 - k);
      sunM.visible = k < 0.98;
      // Mond: steigt von unten herauf
      const e = E.easeInOut(k);
      const mx1 = bx + wA * (o.moonX ?? 0.16), my1 = by + hA * (o.moonY ?? 0.14);
      const mx = E.lerp(bx - wA * 0.22, mx1, e), my = E.lerp(by - hA * 1.3, my1, e);
      const ms = hA * 0.2 * (0.6 + 0.4 * e);
      moon.position.set(mx, my, -D - 1); moon.scale.setScalar(ms); moon.visible = k > 0.02;
      moonGlow.position.set(mx, my, -D - 0.5); moonGlow.scale.setScalar(ms * 4.5); moonGlow.material.opacity = 0.5 * e;
      // Stadt hinter der Scheibe
      const cw = wA * 1.25, chh = hA * 0.5;
      city.position.set(bx, by - hA * 0.5 + chh * 0.42, -D + 2); city.material.color.setHex(mixC(0x3a3168, 0x283070, k)); city.scale.set(cw, chh, 1);
      cityL.position.copy(city.position); cityL.position.z += 0.2; cityL.scale.copy(city.scale); cityL.material.opacity = Math.max(0, k * 1.4 - 0.4) * (0.85 + Math.sin(t * 3) * 0.08);
      // Sterne
      for (let i = 0; i < N; i++) { sp[i * 3] = sr[i][0] * halfW * 1.35; sp[i * 3 + 1] = sr[i][1] * halfH * 1.35; sp[i * 3 + 2] = -D * 1.35; }
      sg.attributes.position.needsUpdate = true;
      sMat.opacity = Math.max(0, k * 1.3 - 0.3) * (0.82 + Math.sin(t * 2.2) * 0.12);
    };
    E.onUpdate(upd); upd(0, 0);
    return state;
  }

  /* Gemeinsames für Hotelflur und Zimmer */
  const carpetTex = E.canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#7d2c40'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#8f3a4f'; [[32, 32], [96, 96], [96, 32], [32, 96]].forEach(([x, y]) => { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-15, -15, 30, 30); g.restore(); });
    g.fillStyle = '#d8b46a'; [[0, 0], [64, 64], [128, 0], [0, 128], [128, 128], [64, 0], [0, 64], [128, 64], [64, 128]].forEach(([x, y]) => { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-4, -4, 8, 8); g.restore(); });
  });
  carpetTex.wrapS = carpetTex.wrapT = THREE.RepeatWrapping;
  const SKY_DUSK = ['#8f8ad6', '#ffb78c'], SKY_NIGHT = ['#090d2a', '#2b2f68'];
  const LIGHT_DUSK = { sunI: 1.85, sunC: 0xffc59a, hemiI: 1.4, hemiC: 0xffe4cc, hemiG: 0x9a8590 };
  const LIGHT_NIGHT = { sunI: 0.5, sunC: 0x8fa2ff, hemiI: 0.72, hemiC: 0xaab6ff, hemiG: 0x3c3654 };
  const colL = new THREE.Color(), colM = new THREE.Color();
  const mixC = (a, b, k) => colL.setHex(a).lerp(colM.setHex(b), k).getHex();
  function applyDayNight(k) {
    E.setSky(mixHex(SKY_DUSK[0], SKY_NIGHT[0], k), mixHex(SKY_DUSK[1], SKY_NIGHT[1], k));
    const a = LIGHT_DUSK, b = LIGHT_NIGHT;
    setLights(E.lerp(a.sunI, b.sunI, k), mixC(a.sunC, b.sunC, k), E.lerp(a.hemiI, b.hemiI, k), mixC(a.hemiC, b.hemiC, k), mixC(a.hemiG, b.hemiG, k));
  }
  /** Bodenplatte, Rückwand mit Fensteröffnung, linke Wand */
  function hotelShell(R, o) {
    const W = o.w, Dp = o.d, WH = 4.3, zb = -Dp / 2, wallC = o.wall, win = o.win;
    mk(G.rboxS, 0x5a3d33, { y: -0.3, sx: W + 0.9, sy: 0.6, sz: Dp + 0.9, cast: false, recv: true }, R);
    mk(G.rboxS, 0x46302a, { y: -0.95, sx: W - 0.6, sy: 0.7, sz: Dp - 0.6, cast: false }, R);
    mk(G.rboxS, 0x3a2824, { y: -1.7, sx: W - 2.4, sy: 0.8, sz: Dp - 2.4, cast: false }, R);
    mk(G.box, 0x9a6a48, { y: 0.01, sx: W + 0.3, sy: 0.04, sz: Dp + 0.3, cast: false, recv: true }, R);
    const ct = carpetTex.clone(); ct.needsUpdate = true; ct.repeat.set(o.carpet[0] / 1.6, o.carpet[1] / 1.6);
    const cp = new THREE.Mesh(G.plane, toon(ct)); cp.rotation.x = -Math.PI / 2; cp.position.set(o.carpet[2] || 0, 0.06, o.carpet[3] || 0); cp.scale.set(o.carpet[0], o.carpet[1], 1); cp.receiveShadow = true; R.add(cp);
    mk(G.box, 0xd8b46a, { x: o.carpet[2] || 0, y: 0.04, z: o.carpet[3] || 0, sx: o.carpet[0] + 0.24, sy: 0.02, sz: o.carpet[1] + 0.24, cast: false, recv: true }, R);
    // Rückwand in vier Teilen um die Fensteröffnung
    const x0 = -W / 2 - 0.3, x1 = W / 2 + 0.15, wl = win.x - win.w / 2, wr = win.x + win.w / 2, wb = win.y - win.h / 2, wt = win.y + win.h / 2, zc = zb - 0.15;
    const seg = (xa, xb, ya, yb) => mk(G.box, wallC, { x: (xa + xb) / 2, y: (ya + yb) / 2, z: zc, sx: xb - xa, sy: yb - ya, sz: 0.3 }, R);
    seg(x0, wl, 0, WH); seg(wr, x1, 0, WH); seg(wl, wr, 0, wb); seg(wl, wr, wt, WH);
    mk(G.box, o.wallLeft || wallC, { x: -W / 2 - 0.15, y: WH / 2, z: 0.15, sx: 0.3, sy: WH, sz: Dp + 0.3 }, R);
    // Holzvertäfelung und Stuckleiste
    const wh = Math.min(1.0, wb - 0.1);
    mk(G.box, 0x6b4a3a, { x: (x0 + x1) / 2, y: wh / 2, z: zb + 0.03, sx: x1 - x0, sy: wh, sz: 0.06, nocast: true }, R);
    mk(G.box, 0x7d5a48, { x: (x0 + x1) / 2, y: wh, z: zb + 0.045, sx: x1 - x0, sy: 0.07, sz: 0.09, nocast: true }, R);
    mk(G.box, 0x6b4a3a, { x: -W / 2 + 0.03, y: wh / 2, z: 0.15, sx: 0.06, sy: wh, sz: Dp + 0.3, nocast: true }, R);
    mk(G.box, 0x7d5a48, { x: -W / 2 + 0.045, y: wh, z: 0.15, sx: 0.09, sy: 0.07, sz: Dp + 0.3, nocast: true }, R);
    mk(G.box, 0xfffaf0, { x: (x0 + x1) / 2, y: WH - 0.1, z: zb + 0.04, sx: x1 - x0, sy: 0.2, sz: 0.1, nocast: true }, R);
    mk(G.box, 0xfffaf0, { x: -W / 2 + 0.04, y: WH - 0.1, z: 0.15, sx: 0.1, sy: 0.2, sz: Dp + 0.3, nocast: true }, R);
    // Fensterrahmen, Sprossen, Fensterbank, Vorhänge
    const fr = 0x4a3328, zf = zb + 0.02;
    mk(G.box, fr, { x: win.x, y: wt + 0.06, z: zf, sx: win.w + 0.3, sy: 0.14, sz: 0.12 }, R); mk(G.box, fr, { x: win.x, y: wb - 0.04, z: zf + 0.08, sx: win.w + 0.5, sy: 0.1, sz: 0.34 }, R);
    [wl - 0.06, wr + 0.06].forEach(x => mk(G.box, fr, { x, y: win.y, z: zf, sx: 0.14, sy: win.h + 0.1, sz: 0.12 }, R));
    const nV = o.mullions ?? 2;
    for (let i = 1; i <= nV; i++) mk(G.box, fr, { x: wl + win.w * i / (nV + 1), y: win.y, z: zb - 0.1, sx: 0.06, sy: win.h, sz: 0.06, nocast: true }, R);
    mk(G.box, fr, { x: win.x, y: wb + win.h * 0.68, z: zb - 0.1, sx: win.w, sy: 0.06, sz: 0.06, nocast: true }, R);
    const cc = o.curtain || 0xb9707c;
    [wl - 0.22, wr + 0.22].forEach((x, i) => {
      mk(G.rbox, cc, { x, y: win.y - 0.25, z: zb + 0.2, sx: 0.55, sy: win.h + 0.9, sz: 0.22 }, R);
      mk(G.rbox, cc, { x: x + (i ? -0.14 : 0.14), y: win.y - 0.35, z: zb + 0.27, sx: 0.3, sy: win.h + 0.7, sz: 0.2 }, R);
      mk(G.box, 0xe9c46a, { x: x + (i ? -0.05 : 0.05), y: win.y - 0.5, z: zb + 0.36, sx: 0.62, sy: 0.08, sz: 0.06, nocast: true }, R);
    });
    mk(G.cylLo, 0xe9c46a, { x: win.x, y: wt + 0.3, z: zb + 0.22, sx: 0.04, sy: win.w + 1.5, sz: 0.04, rz: Math.PI / 2, nocast: true }, R);
    return { WH, zb };
  }

  /* ------------------------------------------------------------------
     3. Hotelflur
     ------------------------------------------------------------------ */
  const HWIN = { x: -1.9, y: 2.2, z: -4.5, w: 3.0, h: 2.5 };
  const DOOR = { x: 1.62, w: 1.4, h: 2.65 };

  function buildHotel(R, opts = {}) {
    const night0 = E.flag('nacht');
    E.addClouds(R, 0xf2b8a8, 2, 20, 9);
    applyDayNight(night0 ? 1 : 0);
    if (E.flag('bad_umgezogen')) robes(true);
    const sh = hotelShell(R, { w: 8, d: 9, wall: 0xefe3d0, wallLeft: 0xe9dcc8, win: HWIN, carpet: [7.3, 6.6, 0, 0.6] });
    const zb = sh.zb, sky = skyRig(R, HWIN, { night: night0, moonX: -0.27, moonY: 0.2 });

    // Zimmertür 27 mit Herzschloss
    const dz = zb + 0.02;
    mk(G.rboxS, 0xfffaf0, { x: DOOR.x, y: DOOR.h / 2 + 0.07, z: dz, sx: DOOR.w + 0.34, sy: DOOR.h + 0.2, sz: 0.1 }, R);
    const roomGlow = mk(G.box, 0xffcf8a, { x: DOOR.x, y: DOOR.h / 2, z: dz + 0.055, sx: DOOR.w, sy: DOOR.h, sz: 0.01, nocast: true, mat: { basic: true } }, R);
    const leaf = grp(R, DOOR.x - DOOR.w / 2, 0, dz + 0.07);
    const dC = 0x2f6b66;
    mk(G.rboxS, dC, { x: DOOR.w / 2, y: DOOR.h / 2, sx: DOOR.w, sy: DOOR.h, sz: 0.09 }, leaf);
    mk(G.rboxS, 0x3a7d77, { x: DOOR.w / 2, y: 0.55, z: 0.045, sx: DOOR.w - 0.36, sy: 0.7, sz: 0.02, nocast: true }, leaf);
    mk(G.box, 0xe9c46a, { x: DOOR.w / 2, y: 0.05, z: 0.05, sx: DOOR.w, sy: 0.1, sz: 0.02, nocast: true }, leaf);
    const numPl = new THREE.Mesh(G.plane, E.textSign('27', { size: 120, color: '#5a431a', border: '#b98f3a', bg: '#f0cf7a', h: 190, w: 300 })); numPl.position.set(DOOR.w / 2, 2.32, 0.06); numPl.scale.set(0.5, 0.32, 1); leaf.add(numPl);
    mk(G.sphereLo, 0xe9c46a, { x: DOOR.w - 0.2, y: 1.12, z: 0.1, s: 0.065 }, leaf); mk(E.capsule(0.03, 0.2), 0xe9c46a, { x: DOOR.w - 0.31, y: 1.12, z: 0.14, rz: Math.PI / 2 }, leaf);
    const lockG = grp(leaf, DOOR.w / 2, 1.56, 0.06);
    mk(G.cyl, 0xf0cf7a, { sx: 0.4, sy: 0.02, sz: 0.4, rx: Math.PI / 2, nocast: true }, lockG);
    mk(G.cyl, 0x245a56, { z: 0.012, sx: 0.34, sy: 0.02, sz: 0.34, rx: Math.PI / 2, nocast: true }, lockG);
    const lockHeart = mk(heartGeo, basic({ color: 0xff7aa8 }), { z: 0.03, s: 0.2, nocast: true }, lockG);
    const dotOn = basic({ color: 0xffe08a }), dotOff = basic({ color: 0x4a6f6b });
    const dots = [];
    for (let i = 0; i < 10; i++) { const a = Math.PI / 2 - i / 10 * Math.PI * 2; dots.push(mk(G.sphereLo, dotOff, { x: Math.cos(a) * 0.37, y: Math.sin(a) * 0.37, z: 0.03, s: 0.036, nocast: true }, lockG)); }
    const setDots = n => dots.forEach((d, i) => { d.material = i < n ? dotOn : dotOff; });
    const litNow = () => Math.min(10, Math.floor(Math.min(1, hearts().length / Math.max(1, heartsNeeded())) * 10));
    setDots(litNow());
    E.onUpdate((dt, t) => { lockHeart.scale.setScalar(0.2 * (1 + Math.sin(t * 3.2) * 0.07)); });
    roomGlow.visible = false;
    const doorLight = new THREE.PointLight(0xffb866, 0, 8, 1.6); doorLight.position.set(DOOR.x, 1.5, zb + 1.0); R.add(doorLight);

    // linke Wand: Aufzug und Nachbartür
    const lift = grp(R, -3.98, 0, 1.7, Math.PI / 2);
    mk(G.rboxS, 0xd8b46a, { y: 1.4, sx: 1.9, sy: 2.8, sz: 0.1 }, lift);
    [-1, 1].forEach(s => mk(G.box, 0xbfc5cf, { x: s * 0.42, y: 1.32, z: 0.05, sx: 0.8, sy: 2.56, sz: 0.04, nocast: true }, lift));
    mk(G.box, 0x7c8591, { y: 1.32, z: 0.075, sx: 0.03, sy: 2.56, sz: 0.01, nocast: true }, lift);
    const liftLamp = mk(G.sphereLo, basic({ color: 0xffe08a }), { y: 3.05, z: 0.06, sx: 0.2, sy: 0.09, sz: 0.04, nocast: true }, lift);
    mk(G.rboxS, 0xd8b46a, { x: 1.2, y: 1.2, z: 0.05, sx: 0.16, sy: 0.3, sz: 0.04 }, lift);
    const d26 = grp(R, -3.98, 0, -2.3, Math.PI / 2);
    mk(G.rboxS, 0xfffaf0, { y: 1.4, sx: 1.6, sy: 2.8, sz: 0.08 }, d26); mk(G.rboxS, dC, { y: 1.33, z: 0.04, sx: 1.34, sy: 2.6, sz: 0.06 }, d26);
    mk(G.sphereLo, 0xe9c46a, { x: 0.48, y: 1.12, z: 0.1, s: 0.06 }, d26);

    // Wandleuchte, Konsole mit Lampe, Bild
    mk(G.cylLo, 0xe9c46a, { x: 0.42, y: 2.75, z: zb + 0.12, sx: 0.03, sy: 0.24, sz: 0.03, rx: Math.PI / 2 }, R);
    mk(G.cyl, 0xffe9bf, { x: 0.42, y: 2.85, z: zb + 0.26, sx: 0.16, sy: 0.3, sz: 0.16, nocast: true, mat: { emissive: 0xffd08a, ei: 0.9 } }, R);
    const L1 = warmLight(R, -0.4, 3.3, zb + 2.2, 0xffb878, 6, 10);
    const cons = grp(R, 3.2, 0, zb + 0.5);
    mk(G.rboxS, 0x6b4a3a, { y: 0.85, sx: 1.2, sy: 0.08, sz: 0.5 }, cons);
    [[-0.5, 0.18], [0.5, 0.18], [-0.5, -0.18], [0.5, -0.18]].forEach(([x, z]) => mk(G.cylLo, 0x5a3d33, { x, y: 0.42, z, sx: 0.035, sy: 0.84, sz: 0.035 }, cons));
    mk(G.cylLo, 0xe9c46a, { x: 0.25, y: 1.1, sx: 0.03, sy: 0.4, sz: 0.03 }, cons); mk(G.sphereLo, 0xe9c46a, { x: 0.25, y: 0.92, sx: 0.1, sy: 0.05, sz: 0.1 }, cons);
    mk(new THREE.CylinderGeometry(0.14, 0.24, 0.3, 14), 0xffe6b0, { x: 0.25, y: 1.42, nocast: true, mat: { emissive: 0xffc878, ei: 0.9 } }, cons);
    mk(G.rboxS, 0xb5343c, { x: -0.3, y: 0.905, z: 0.05, sx: 0.2, sy: 0.02, sz: 0.34, ry: 0.3 }, cons);
    mk(G.cyl, 0xfffaf0, { x: -0.3, y: 0.92, z: -0.03, sx: 0.045, sy: 0.01, sz: 0.045, nocast: true }, cons);
    const L2 = warmLight(R, 3.0, 1.8, zb + 1.5, 0xffb066, 4, 8);
    const pic = grp(R, 3.2, 2.55, zb + 0.03);
    mk(G.rboxS, 0xd8b46a, { sx: 1.0, sy: 0.8, sz: 0.06 }, pic);
    const picM = new THREE.Mesh(G.plane, basic({ map: E.canvasTex(96, 72, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3f6fb5'); gr.addColorStop(0.6, '#9fc3e8'); gr.addColorStop(1, '#f6e7c8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#e9c46a'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 18 + i * 14); g.bezierCurveTo(30, 4 + i * 14, 60, 34 + i * 12, 96, 14 + i * 15); g.stroke(); } }) })); picM.position.z = 0.04; picM.scale.set(0.84, 0.64, 1); pic.add(picM);
    E.addCollider(3.2, zb + 0.5, 0.75);
    // Servierwagen, Palme
    const cart = grp(R, 2.95, 0, 2.0, -0.3);
    mk(G.rboxS, 0xd8b46a, { y: 0.78, sx: 1.0, sy: 0.06, sz: 0.6 }, cart); mk(G.rboxS, 0xd8b46a, { y: 0.3, sx: 1.0, sy: 0.05, sz: 0.6 }, cart);
    [[-0.45, 0.25], [0.45, 0.25], [-0.45, -0.25], [0.45, -0.25]].forEach(([x, z]) => { mk(G.cylLo, 0xb98f3a, { x, y: 0.44, z, sx: 0.025, sy: 0.72, sz: 0.025 }, cart); mk(G.sphereLo, 0x3d3d4d, { x, y: 0.07, z, s: 0.07 }, cart); });
    mk(G.box, 0xfffaf0, { y: 0.815, sx: 0.9, sy: 0.015, sz: 0.52, nocast: true }, cart);
    mk(new THREE.SphereGeometry(0.26, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0xcfd5dd, { x: -0.12, y: 0.82 }, cart); mk(G.sphereLo, 0xcfd5dd, { x: -0.12, y: 1.1, s: 0.04 }, cart);
    mk(G.cyl, 0xfffaf0, { x: 0.3, y: 0.835, z: 0.05, sx: 0.1, sy: 0.02, sz: 0.1, nocast: true }, cart);
    E.addCollider(2.95, 2.0, 0.7);
    const pal = palm(R, -3.25, 3.5, 1.1);

    // Figuren
    const JP = [0.3, -3.3];
    E.placeChar(E.jannis, R, JP[0], JP[1], 0.2); E.addCollider(JP[0], JP[1], 0.45);
    const focus = grp(R, -0.5, 1.3, -3.0);

    /* Flöte: liegt als kleines Modell an Jannis' Mund, solange er spielt */
    let flute = null, playing = false;
    function fluteOn() {
      const H = E.jannis.head;
      flute = grp(H, 0.02, 0.2, 0.56); flute.rotation.x = 1.15;
      mk(G.cyl, 0xd9b08a, { y: 0.19, sx: 0.035, sy: 0.44, sz: 0.035 }, flute);
      mk(G.cyl, 0xb07a4f, { y: 0.0, sx: 0.042, sy: 0.07, sz: 0.042 }, flute); mk(G.cyl, 0xb07a4f, { y: 0.4, sx: 0.045, sy: 0.05, sz: 0.045 }, flute);
      [0.12, 0.2, 0.28].forEach(y => mk(G.sphereLo, 0x4a3328, { y, z: 0.033, s: 0.012, nocast: true }, flute));
      playing = true;
    }
    function fluteOff() { playing = false; if (flute && flute.parent) flute.parent.remove(flute); flute = null; }
    E.onUpdate((dt, t) => {
      if (!playing) return;
      const a = E.jannis.arms; // läuft nach Chibi.update: Arme zur Flöte heben
      a[0].rotation.x = -1.75 + Math.sin(t * 7) * 0.04; a[0].rotation.z = 0.62; a[1].rotation.x = -1.55 + Math.sin(t * 7 + 1) * 0.04; a[1].rotation.z = -0.62;
      E.jannis.head.rotation.z = Math.sin(t * 4) * 0.1;
    });
    const notes = [];
    function spawnNote(i) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: noteTex, transparent: true, depthWrite: false, depthTest: false, color: [0xffe08a, 0xff9fc0, 0x9fe3d9, 0xffffff][i % 4] }));
      const p = E.jannis.group.position; s.position.set(p.x + 0.1, 2.0, p.z + 0.5); s.scale.setScalar(0.42); s.renderOrder = 6; R.add(s);
      notes.push({ s, vx: E.rand(-0.5, 0.9), vy: E.rand(0.9, 1.4), life: 1.8, ph: Math.random() * 6 });
    }
    E.onUpdate((dt, t) => { for (let i = notes.length - 1; i >= 0; i--) { const n = notes[i]; n.life -= dt; n.s.position.x += (n.vx + Math.sin(t * 5 + n.ph) * 0.5) * dt; n.s.position.y += n.vy * dt; n.s.material.opacity = Math.min(1, n.life); if (n.life <= 0) { R.remove(n.s); notes.splice(i, 1); } } });

    /* Eigene kleine Melodie (acht Töne, selbst ausgedacht) als Ersatz, falls MUSIC.flute fehlt */
    const TUNE = [[784, 0.3], [988, 0.3], [880, 0.3], [1175, 0.55], [988, 0.28], [1319, 0.28], [1175, 0.32], [1568, 0.95]];
    async function ownTune() {
      try { window.MUSIC && window.MUSIC.duck && window.MUSIC.duck(0.15); } catch (e) {}
      for (let i = 0; i < TUNE.length; i++) {
        const [f, d] = TUNE[i];
        E.Sound.tone(f, d * 1.15, 'sine', 0.26); E.Sound.tone(f * 2, d * 0.9, 'triangle', 0.035); E.Sound.tone(f * 1.004, d * 1.1, 'sine', 0.08, 0.03);
        spawnNote(i);
        await E.sleep(d * 1000);
      }
      await E.sleep(250);
      try { window.MUSIC && window.MUSIC.duck && window.MUSIC.duck(1); } catch (e) {}
    }
    async function playFlute() {
      const ext = window.MUSIC && typeof window.MUSIC.flute === 'function';
      if (!ext) return ownTune();
      let live = true;
      (async () => { let i = 0; while (live && i < 14) { spawnNote(i++); await E.sleep(340); } })();
      try { await Promise.race([Promise.resolve(window.MUSIC.flute()), E.sleep(9000)]); } catch (e) { console.error(e); }
      live = false;
    }
    async function nightFall() {
      E.Sound.tone(392, 3.0, 'sine', 0.07, 0, 0.5); E.Sound.tone(1568, 2.6, 'sine', 0.03, 0.2, 0.75); E.Sound.whoosh();
      await E.tween(3.0, k => { const e = E.easeInOut(k); sky.k = e; applyDayNight(e); L1.userData.base = 6 + e * 5; L2.userData.base = 4 + e * 4; });
      sky.k = 1; applyDayNight(1);
      E.burst('stars', 26);
    }
    if (night0) { L1.userData.base = 11; L2.userData.base = 8; }
    async function enterRoom() {
      roomGlow.visible = true; E.Sound.place();
      await E.tween(1.1, k => { const e = E.easeInOut(k); leaf.rotation.y = -1.25 * e; doorLight.intensity = 16 * e; });
      await walkChar(E.julia, DOOR.x + 0.2, zb + 1.3, 0.8);
      E.Sound.whoosh();
      await E.goPlace('hotelzimmer', { from: 'hotel' });
    }
    async function keyScene() {
      const J = E.julia, N = E.jannis;
      E.game.camOverride = focus; E.game.camZoom = 0.8;
      // Lichter am Herzschloss gehen der Reihe nach an
      for (let i = 1; i <= 10; i++) { setDots(i); E.Sound.tone(520 + i * 60, 0.09, 'triangle', 0.14); await E.sleep(110); }
      E.Sound.success();
      const sc = E.L('scenes.hotel_schloss');
      await E.dialog(sc.slice(0, 4));
      await walkChar(J, -1.3, -1.8, 0.9); face(J, HWIN.x, HWIN.z); face(N, -0.3, 0);
      await E.dialog(sc.slice(4, 7));
      face(J, N.group.position.x, N.group.position.z);
      await E.dialog(sc.slice(7));
      fluteOn(); E.Sound.pick();
      await E.sleep(500);
      await playFlute();
      face(J, HWIN.x, HWIN.z);
      await nightFall();
      E.setFlag('nacht');
      await E.sleep(500);
      fluteOff(); N.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * 0.25; });
      const nl = E.L('scenes.hotel_nacht');
      await E.dialog(nl.slice(0, 2));
      face(J, N.group.position.x, N.group.position.z); J.hop();
      await E.dialog(nl.slice(2));
      const i = await E.choose(CH('hotel_nacht'));
      await E.playScene(['hotel_nacht_a', 'hotel_nacht_b', 'hotel_nacht_c'][i] || 'hotel_nacht_a');
      await E.playScene('hotel_tuer_auf');
      E.game.camOverride = null; E.game.camZoom = 1;
      await enterRoom();
    }
    const doorAct = async () => {
      if (E.flag('nacht')) { setDots(10); return enterRoom(); }
      if (hearts().length < heartsNeeded()) {
        const n = litNow();
        for (let i = 1; i <= n; i++) { setDots(i); E.Sound.tone(520 + i * 60, 0.08, 'triangle', 0.12); await E.sleep(90); }
        E.Sound.buzz(); const x0 = leaf.position.x; await E.tween(0.4, k => { leaf.position.x = x0 + Math.sin(k * Math.PI * 4) * 0.03; }); leaf.position.x = x0;
        mergeHeartHint();
        await E.dialog(heartLines());
        return;
      }
      return keyScene();
    };

    E.hot('tuer', lockG, { hy: 0, r: 1.3, sy: 1.5, reach: 2.6, spSize: 0.8, act: doorAct, use: { zimmerkarte: doorAct } });
    E.hot('jannis', E.jannis.group, {
      kind: 'person', hy: 1.4, r: 1.0,
      act: async () => {
        if (E.flag('nacht')) return E.playScene('hotel_jannis_nacht');
        if (hearts().length < heartsNeeded()) { mergeHeartHint(); return E.dialog(heartLines().slice(1)); }
        return E.playScene('hotel_jannis_wartet');
      }
    });
    E.hot('fenster', mk(G.box, 0x4a3328, { x: HWIN.x, y: 0.4, z: zb + 0.3, s: 0.01 }, R), { hy: 1.8, r: 1.6, sy: 3.4, reach: 2.6, minor: true, act: async () => E.playScene(E.flag('nacht') ? 'hotel_fenster_nacht' : 'hotel_fenster_abend') });
    E.hot('aufzug', lift, {
      hy: 1.4, r: 1.3, sy: 3.4, reach: 2.4, minor: true,
      act: async () => {
        const i = await E.choose(CH('aufzug'));
        if (i === 1) { await E.playScene('hotel_zurueck'); E.Sound.whoosh(); await E.goPlace('neptunbad', { from: 'hotel' }); }
      }
    });
    E.hot('wagen', cart, { hy: 0.8, r: 0.9, sy: 1.7, minor: true });
    E.hot('palme', pal, { hy: 1.3, r: 0.9, sy: 2.7, reach: 2.2, minor: true });
    E.hot('lampe', cons, { hy: 1.2, r: 0.8, sy: 2.1, reach: 2.2, minor: true });
    E.onUpdate((dt, t) => { liftLamp.material.color.setHex(Math.sin(t * 1.5) > 0.6 ? 0xfff6d0 : 0xffd27a); });

    return { start: [0.2, 2.6], bounds: { rect: [-3.4, 3.5, -3.5, 3.9] }, camDist: 15, camCenter: [-0.2, -1.2], bannerSmall: 'Später am Abend' };
  }
  E.registerPlace('hotel', { name: 'Das Boutique-Hotel', open: () => E.flag('aufguss_ok'), build: buildHotel });

  /* ------------------------------------------------------------------
     4. Zimmer 27: Kerzen, Rosenblätter, letzter Herzbrief, Blende, Gutschein
     ------------------------------------------------------------------ */
  const ZWIN = { x: 2.55, y: 2.15, z: -4.0, w: 2.6, h: 2.3 };
  function blackOverlay() {
    let b = document.getElementById('finBlack'); if (b) b.remove();
    b = document.createElement('div'); b.id = 'finBlack';
    b.style.cssText = 'position:fixed;inset:0;z-index:28;background:#0a0610;opacity:0;transition:opacity 1.5s ease;display:flex;align-items:center;justify-content:center;padding:34px;text-align:center;pointer-events:auto';
    b.innerHTML = `<div style="font-family:Caveat,cursive;font-size:36px;line-height:1.25;color:#ffe9d2;opacity:0;transition:opacity 1.6s ease;max-width:330px"><span></span><div style="font-size:30px;color:#ff8fb1;margin-top:14px">♥</div></div>`;
    document.body.appendChild(b);
    return b;
  }

  function buildZimmer(R, opts = {}) {
    applyDayNight(1);
    setLights(0.42, 0x8fa2ff, 0.6, 0xc9b8e8, 0x3c3044);
    robes(true);
    const sh = hotelShell(R, { w: 9, d: 8, wall: 0xe6d3cf, wallLeft: 0xdcc6c4, win: ZWIN, carpet: [7.9, 5.6, 0, 0.9], mullions: 1, curtain: 0x8a3a52 });
    const zb = sh.zb;
    skyRig(R, ZWIN, { night: true, moonX: -0.12, moonY: 0.16 });
    // Bett
    const bed = grp(R, -2.1, 0, zb + 1.95);
    mk(G.rboxS, 0x5a3d33, { y: 0.22, sx: 3.8, sy: 0.4, sz: 3.7 }, bed);
    mk(G.rbox, 0xfffdf7, { y: 0.6, sx: 3.6, sy: 0.42, sz: 3.5, recv: true }, bed);
    mk(G.rbox, 0x8a2f45, { y: 0.72, z: 0.75, sx: 3.68, sy: 0.3, sz: 2.05, recv: true }, bed);
    mk(G.rboxS, 0xfffdf7, { y: 0.86, z: -0.2, sx: 3.66, sy: 0.06, sz: 0.45 }, bed);
    [-0.85, 0.85].forEach(x => { mk(G.rbox, 0xfffdf7, { x, y: 0.93, z: -1.25, sx: 1.4, sy: 0.3, sz: 0.8, rx: -0.25 }, bed); mk(G.rbox, 0xf1c9d3, { x: x * 0.9, y: 1.0, z: -0.82, sx: 0.8, sy: 0.24, sz: 0.5, rx: -0.3 }, bed); });
    mk(G.rbox, 0x2f6b66, { y: 1.25, z: -1.78, sx: 4.0, sy: 2.1, sz: 0.3 }, bed);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) mk(G.sphereLo, 0xe9c46a, { x: -1.35 + i * 0.9, y: 1.35 + j * 0.6, z: -1.62, s: 0.045, nocast: true }, bed);
    [[-3.4, -3.0], [-0.8, -3.0], [-2.1, -1.6], [-3.4, -1.4], [-0.8, -1.4]].forEach(([x, z]) => E.addCollider(x, z, 1.15));
    // Rosenblätter: Herz auf der Decke, verstreut auf Bett und Boden
    const petals = [], PC = [0xe0486b, 0xc9304f, 0xff7a9c, 0xf2a0b6];
    for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, hx = 16 * Math.pow(Math.sin(a), 3), hy = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); petals.push([-2.1 + hx * 0.05, 0.89, zb + 2.75 - hy * 0.05]); }
    for (let i = 0; i < 46; i++) petals.push([E.rand(-4.0, 4.0), 0.08, E.rand(-0.2, 3.4)]);
    for (let i = 0; i < 10; i++) petals.push([E.rand(-3.6, -0.6), 0.89, zb + E.rand(2.0, 3.6)]);
    const pm = new THREE.InstancedMesh(G.sphereLo, M(0xffffff), petals.length); const mat4 = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler(), pc = new THREE.Color();
    petals.forEach(([x, y, z], i) => { eu.set(E.rand(-0.3, 0.3), E.rand(0, 6), E.rand(-0.3, 0.3)); q.setFromEuler(eu); mat4.compose(E.V3(x, y, z), q, E.V3(0.09, 0.02, 0.065)); pm.setMatrixAt(i, mat4); pm.setColorAt(i, pc.set(PC[i % PC.length])); });
    pm.castShadow = false; R.add(pm);
    E.particles(R, 22, 4.5, { h: 4.5, size: 0.2, tex: E.leafTex, colors: PC, speed: 0.32, drift: 0.35 });
    // Brief auf dem Kissen
    const letter = grp(bed, 0.85, 1.2, -0.85); letter.rotation.set(-0.5, 0.3, 0);
    mk(G.rboxS, 0xfff1f5, { sx: 0.5, sy: 0.03, sz: 0.34 }, letter);
    mk(heartGeo, 0xff5c8a, { y: 0.02, rx: -Math.PI / 2, s: 0.09, nocast: true, mat: { basic: true } }, letter);
    const lGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: E.sparkleTex, transparent: true, depthWrite: false, depthTest: false })); lGlow.position.y = 0.35; letter.add(lGlow);
    E.onUpdate((dt, t) => { lGlow.visible = !hearts().includes('h_nacht'); lGlow.scale.setScalar(0.5 + Math.sin(t * 4) * 0.12); lGlow.material.rotation = t; });
    // Nachttische mit Kerzen
    [0.35].forEach(x => {
      const n = grp(R, x, 0, zb + 0.6);
      mk(G.rboxS, 0x5a3d33, { y: 0.4, sx: 0.8, sy: 0.8, sz: 0.7 }, n); mk(G.box, 0xe9c46a, { y: 0.55, z: 0.36, sx: 0.3, sy: 0.04, sz: 0.02, nocast: true }, n);
      E.addCollider(x, zb + 0.6, 0.55);
    });
    candles(R, [[0.2, 0.8, zb + 0.6, 0.4, 0.09], [0.5, 0.8, zb + 0.75, 0.24, 0.08], [3.9, 0.05, 0.4, 0.4, 0.1], [4.1, 0.05, 0.75, 0.24, 0.09],
      [-3.9, 0.05, 1.6, 0.5, 0.1], [-3.6, 0.05, 1.95, 0.3, 0.09], [-4.05, 0.05, 2.1, 0.2, 0.08], [3.8, 0.05, 2.9, 0.5, 0.1], [3.5, 0.05, 3.2, 0.3, 0.09], [3.95, 0.05, 3.3, 0.22, 0.08], [1.0, 0.05, 3.6, 0.3, 0.09], [-2.2, 0.05, 3.5, 0.26, 0.09]]);
    const Ls = [warmLight(R, -3.4, 1.4, 1.2, 0xffa85a, 10, 9), warmLight(R, 0.6, 1.7, zb + 1.2, 0xffa85a, 13, 9), warmLight(R, 3.3, 1.3, 2.4, 0xffa85a, 9, 8)];
    // Tischchen mit Kühler und zwei Gläsern
    const tb = grp(R, 2.55, 0, zb + 1.3);
    mk(G.cyl, 0x6b4a3a, { y: 0.8, sx: 0.55, sy: 0.06, sz: 0.55 }, tb); mk(G.cylLo, 0x5a3d33, { y: 0.4, sx: 0.06, sy: 0.8, sz: 0.06 }, tb); mk(G.cyl, 0x5a3d33, { y: 0.03, sx: 0.3, sy: 0.06, sz: 0.3 }, tb);
    mk(G.cyl, 0xcfd5dd, { x: -0.18, y: 0.98, z: -0.12, sx: 0.17, sy: 0.3, sz: 0.17 }, tb);
    mk(G.cylLo, 0x2f5d50, { x: -0.18, y: 1.2, z: -0.12, sx: 0.06, sy: 0.4, sz: 0.06, rz: 0.2 }, tb); mk(G.cylLo, 0xe9c46a, { x: -0.215, y: 1.42, z: -0.12, sx: 0.035, sy: 0.1, sz: 0.035, rz: 0.2 }, tb);
    const glassG = new THREE.CylinderGeometry(0.06, 0.035, 0.2, 10);
    const glasses = [[0.14, 0.14], [0.3, -0.04]].map(([x, z]) => {
      const gl = grp(tb, x, 0.83, z);
      mk(G.cyl, 0xe9f2f5, { y: 0.005, sx: 0.05, sy: 0.01, sz: 0.05, nocast: true }, gl); mk(G.cylLo, 0xe9f2f5, { y: 0.08, sx: 0.008, sy: 0.15, sz: 0.008, nocast: true }, gl);
      mk(glassG, 0xf7e2a0, { y: 0.25, nocast: true, mat: { opacity: 0.8, emissive: 0xe9c46a, ei: 0.35 } }, gl);
      return gl;
    });
    E.addCollider(2.55, zb + 1.3, 0.75);
    // Teppich vor dem Bett
    mk(G.cyl, 0xf1c9d3, { x: 1.6, y: 0.07, z: 1.5, sx: 1.7, sy: 0.02, sz: 1.3, cast: false, recv: true }, R);
    mk(G.cyl, 0xfbe3ea, { x: 1.6, y: 0.08, z: 1.5, sx: 1.35, sy: 0.02, sz: 1.0, cast: false, recv: true }, R);

    E.placeChar(E.jannis, R, 1.0, 0.5, 0.5); E.addCollider(1.0, 0.5, 0.4);
    const zfocus = grp(R, 0.2, 1.0, -0.7);

    async function scene() {
      const J = E.julia, N = E.jannis;
      E.game.input = false;
      E.game.camOverride = zfocus; E.game.camZoom = 1.06;
      await walkChar(J, 2.1, 1.3, 1.0); face(J, N.group.position.x, N.group.position.z); face(N, 2.1, 1.3);
      const z1 = E.L('scenes.zimmer_1');
      await E.dialog(z1.slice(0, 4));
      // Anstoßen
      E.Sound.tone(2093, 0.5, 'sine', 0.16); E.Sound.tone(2637, 0.6, 'sine', 0.12, 0.05);
      E.tween(0.6, k => glasses.forEach((g, i) => { g.position.y = 0.83 + Math.sin(k * Math.PI) * 0.18; g.rotation.z = (i ? -1 : 1) * Math.sin(k * Math.PI) * 0.25; }));
      E.burst('stars', 10);
      await E.dialog(z1.slice(4));
      const i = await E.choose(CH('zimmer'));
      await walkChar(N, 1.5, 0.95, 0.5); face(N, J.group.position.x, J.group.position.z);
      await E.playScene(['zimmer_a', 'zimmer_b', 'zimmer_c'][i] || 'zimmer_a');
      await E.playScene('zimmer_2');
      await E.addHeart('h_nacht');
      await E.playScene('zimmer_3');
      // Blende ins Schwarze
      const b = blackOverlay(), txt = b.firstElementChild; txt.firstElementChild.textContent = E.T('scenes.blende', STORY.scenes.blende);
      E.Sound.tone(196, 2.4, 'sine', 0.08, 0, 0.75);
      await E.sleep(40); b.style.opacity = '1';
      await E.sleep(1700); txt.style.opacity = '1';
      await Promise.race([E.sleep(5600), new Promise(res => setTimeout(() => b.addEventListener('pointerup', res, { once: true }), 2000))]);
      txt.style.opacity = '0'; await E.sleep(1300);
      // hinter dem Schwarz wird es Morgen
      E.setSky('#ffd2b0', '#fff3de'); setLights(LIGHT0.sunI, 0xfff0dc, LIGHT0.hemiI, 0xfff3e6, 0xb7c9a8); Ls.forEach(l => { l.userData.base = 0; });
      const inv = document.getElementById('inv'), uh = document.getElementById('useHint'); if (inv) inv.classList.add('hidden'); if (uh) uh.classList.add('hidden');
      b.style.transition = 'opacity 1s ease'; b.style.pointerEvents = 'none';
      setTimeout(() => { b.style.opacity = '0'; setTimeout(() => b.remove(), 1100); }, 350);
      try { window.MUSIC && window.MUSIC.play('finale'); } catch (e) {}
      await E.showVoucher(true);
      E.overlay(`<div class="polaroid" style="margin-bottom:150px"><img src="img/sofa.jpg" alt=""><div class="cap">♥</div></div>`);
      await E.dialog(E.L('outro'));
      E.closeOverlay();
      st().done = true; E.saveState(true);
      if (E.EXT.lichterFilm && !E.flag('lichter_gesehen')) await E.EXT.lichterFilm();
      E.showEnd();
    }
    return { start: [2.9, 3.0], bounds: { rect: [-3.9, 3.9, -0.3, 3.6] }, camDist: 14.5, camCenter: [-0.4, -1.0], bannerSmall: 'Nacht', music: 'hotel', onEnter: async () => { if (!st().done) await scene(); } };
  }
  E.registerPlace('hotelzimmer', { name: 'Zimmer 27', open: () => E.flag('nacht'), build: buildZimmer });

  /* ------------------------------------------------------------------
     Hinweise
     ------------------------------------------------------------------ */
  E.EXT.hint.push(() => {
    const p = st().place;
    if (p === 'markt') {
      if (!E.flag('kiste_offen')) return null; // Quiz und Kiste erklärt das Grundspiel
      if (!hearts().includes('h_markt')) return 'fin_markt_truhe';
      return E.flag('vertrag_ok') ? 'fin_bad_los' : 'fin_vertrag';
    }
    if (p === 'neptunbad') {
      if (!E.flag('bad_umgezogen')) return E.has('armband') ? 'bad_spind' : 'bad_armband';
      if (!E.flag('kelle_geholt')) return 'bad_kelle';
      if (!E.flag('aufguss_ok')) return 'bad_sauna';
      return 'bad_weiter';
    }
    if (p === 'hotel' || p === 'hotelzimmer') {
      if (E.flag('nacht')) return 'hotel_rein';
      if (hearts().length < heartsNeeded()) { mergeHeartHint(); return 'fin_herzen'; }
      return 'hotel_tuer';
    }
    // Kiste ist offen und Julia ist woanders unterwegs: sonst käme der alte Hinweis auf die Kiste
    if (E.flag('kiste_offen')) {
      if (!E.flag('vertrag_ok')) return 'fin_vertrag';
      if (E.flag('aufguss_ok') && hearts().length < heartsNeeded()) { mergeHeartHint(); return 'fin_herzen'; }
      return 'fin_bad_los';
    }
    return null;
  });

  /* ------------------------------------------------------------------
     Debug-Einstiege
     ------------------------------------------------------------------ */
  const ALL_FLAGS = { auto_frei: true, berge_frei: true, weiss_lene_schluessel: true, weiss_smoker: true, frau_berg_beraten: true, resi_raetsel_offen: true, resi_geholfen: true, quiz_bestanden: true, strom: true, rehe_weg: true, ticket_benutzt: true, honig_bekommen: true, tee_gegeben: true, smoker_genommen: true, streichhoelzer_genommen: true, leiter_genommen: true, kraeuter_genommen: true, tasse_genommen: true, lene_schluessel: true, leiter_am_regal: true };
  const OTHER_HEARTS = ['h_zuhause', 'h_hof', 'h_boogie', 'h_fitness', 'h_sonntag', 'h_nachbarn', 'h_praxis', 'h_volvo', 'h_hakima', 'h_gipfel', 'h_mut'];
  function dbgBase(extra = {}) {
    const s = st();
    Object.assign(s.flags, ALL_FLAGS, extra);
    s.digits = [2, 7, 1, 2]; s.photos = ['bienen', 'u1', 'u2', 'u3', 'u4'];
    ['hof', 'invita', 'berge', 'gipfel', 'markt', 'wohnzimmer', 'scheune', 'nachbarn', 'buedesheim', 'hoehle'].forEach(p => { s.seen['place_' + p] = true; });
    s.seen.tapHint = true;
  }
  const give = (...ids) => ids.forEach(i => { if (!st().inv.includes(i)) st().inv.push(i); });
  const BAD_DONE = { vertrag_ok: true, kiste_offen: true, bad_umgezogen: true, kelle_geholt: true, aufguss_ok: true };
  E.EXT.debug['fin-kiste'] = async () => { dbgBase(); await E.goPlace('markt'); };
  E.EXT.debug['fin-kiste-vertrag'] = async () => { dbgBase({ vertrag_ok: true }); await E.goPlace('markt'); };
  E.EXT.debug['fin-bad'] = async () => { dbgBase({ vertrag_ok: true, kiste_offen: true }); give('bademaentel', 'zimmerkarte'); st().hearts = OTHER_HEARTS.slice(0, 8).concat('h_markt'); await E.goPlace('neptunbad'); };
  E.EXT.debug['fin-hotel'] = async () => { dbgBase(BAD_DONE); give('zimmerkarte'); st().seen.place_neptunbad = true; st().hearts = OTHER_HEARTS.slice(0, 9).concat('h_markt', 'h_aufguss'); await E.goPlace('hotel'); };
  E.EXT.debug['fin-hotel-wenig'] = async () => { dbgBase(BAD_DONE); give('zimmerkarte'); st().seen.place_neptunbad = true; st().hearts = ['h_zuhause', 'h_hof', 'h_praxis', 'h_markt', 'h_aufguss']; await E.goPlace('hotel'); };
  E.EXT.debug['fin-zimmer'] = async () => { dbgBase(Object.assign({ nacht: true }, BAD_DONE)); give('zimmerkarte'); st().seen.place_neptunbad = st().seen.place_hotel = true; st().hearts = OTHER_HEARTS.slice(0, 9).concat('h_markt', 'h_aufguss'); await E.goPlace('hotelzimmer'); };
}
