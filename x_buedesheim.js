/* =====================================================================
   x_buedesheim.js
   Orte: buedesheim (Hakima), hoehle (Die Höhle der Sorgen)
   Erweiterungen: invita (Praxis einrichten), gipfel (Truhe), berge (Höhleneingang)
   Herzbriefe: h_praxis, h_volvo, h_hakima, h_gipfel, h_mut
   ===================================================================== */
export default function install(E) {
  const { THREE, G, M, mk, grp } = E;
  const flag = f => E.flag(f), has = i => E.has(i);
  const gotHeart = id => (E.state.hearts || []).includes(id);
  const ensureHeart = async id => { if (!gotHeart(id)) await E.addHeart(id); };
  const PI = Math.PI;

  /* ------------------------------------------------------------------
     1. Texte
     ------------------------------------------------------------------ */
  E.mergeStory({
    places: {
      buedesheim: {
        name: 'Büdesheim, bei Hakima',
        enter: [
          'Büdesheim in Hessen. Zwei Stunden Fahrt, einmal quer durch den Winter. Und es fühlt sich trotzdem an wie um die Ecke.',
          'Vor dem Haus winkt Hakima mit beiden Armen. Im Vorgarten entsteht ein Schneemann. Und in der Einfahrt herrscht Stau.'
        ],
        desc: {
          hakima: 'Hakima. Deine beste Freundin, Lottis Patentante und die einzige Anwältin, die beim Umarmen fast die Rippen bricht.',
          daniel: 'Daniel steht vor seinem Auto und klopft zum vierten Mal dieselbe Jackentasche ab. Sie ist immer noch leer.',
          amina: 'Amina klopft den Schneemann fest. Sehr sorgfältig. Man merkt, wessen Tochter sie ist.',
          rania: 'Rania hat Schnee an der Mütze, am Schal und im Gesicht. Sie leitet die Baustelle.',
          bd_paragraf: 'Ein Schneemann mit Zylinder und einem Paragrafenzeichen auf dem Bauch. Er wirkt kompetent. Nur im Gesicht fehlt etwas.',
          bd_volvo: 'Hakimas Volvo. Dunkelblau, Kombi, ein Kofferraum wie eine kleine Kanzlei. Und rundherum komplett zugeparkt.',
          bd_danielauto: 'Daniels Auto. Steht quer hinter dem Volvo, als hätte es das schon immer so gemacht.',
          bd_einkauf: 'Daniels Wocheneinkauf steht noch vor der Tür. Lauch, Kartoffeln und ein Bund Möhren, die verdächtig nach Schneemannnase aussehen.',
          bd_briefkasten: 'Der Briefkasten. Vier Namen auf dem Schild und ein Aufkleber: Bitte keine Werbung. Darunter in Buntstift: Aber Sticker schon!',
          bd_schlitten: 'Ein Schlitten mit zwei Sitzkissen. Die Bremsspuren im Schnee führen direkt in die Hecke.',
          bd_haus: 'Hakimas Haus. Türkranz, Lichterkette, Gummistiefel in vier Größen. Hier wird man nicht empfangen, hier wird man reingezogen.',
          bd_juliaauto: 'Dein Auto. Zwei Stunden Fahrt liegen hinter dir. Für Hakima wärst du auch vier gefahren.',
          bd_bobbycar: 'Ein Bobbycar, geparkt mitten in der Einfahrt. Die Fahrerin ist flüchtig. Juristisch heikel.',
          bd_laterne: 'Die Straßenlaterne hat eine Schneemütze auf. Sie trägt es mit Fassung.'
        },
        items: {
          moehre: 'Eine Möhre aus Daniels Wocheneinkauf. Knackig, gerade gewachsen und mit einer großen Karriere vor sich.',
          daniel_schluessel: 'Daniels Autoschlüssel. Eiskalt. Er hat eine Weile im Schal eines Schneemanns gewohnt.',
          aktentasche: 'Hakimas Aktentasche. Schwer wie ein Gesetzbuch, weil eins drin ist. Dazu Füller, Stempel und Gummibärchen.',
          vertrag: 'Der Babysitter-Vertrag für die große Lotta. Unterschrieben, gestempelt, wasserdicht. Wofür genau, sagt dir keiner.'
        }
      },
      hoehle: {
        name: 'Die Höhle der Sorgen',
        enter: [
          'Hinter dem Felsspalt wird es still. Es tropft, es glitzert schwach, und deine Laterne malt einen warmen Kreis auf den Stein.',
          'Im Dunkeln schweben kleine Wolken. Sie sehen nicht böse aus. Eher so, als hätten sie zu viel nachgedacht.'
        ],
        desc: {
          hl_k1: 'Ein Kristall, grau und still. Er sieht aus, als würde er nur auf ein bisschen Licht warten.',
          hl_k2: 'Ein Kristall, frisch aus dem Fels gewachsen. Noch dunkel, aber bereit.',
          hl_k3: 'Ein großer Kristall hinter drei Steinen. Er schläft tief und fest.',
          hl_w1: 'Ein Sorgenwölkchen. Es schwebt auf der Stelle und flüstert immer denselben Satz.',
          hl_w2: 'Ein Sorgenwölkchen. Es dreht sich langsam im Kreis, als hätte es eine sehr lange Liste im Kopf.',
          hl_w3: 'Ein Sorgenwölkchen. Es schaut nicht nach vorn, sondern schon mal vorsichtshalber auf morgen.',
          hl_nebel: 'Eine große, müde Wolke hängt mit ihren Kolleginnen vor dem Durchgang. Sie flüstert alles gleichzeitig. Solange es hier so dunkel ist, bleiben sie.',
          hl_block: 'Ein schwerer Steinblock auf einer Schiene im Boden. Mit etwas Schwung lässt er sich schieben.',
          hl_platte: 'Eine runde Steinplatte mit einer Mulde, am Ende der Schiene. Hier gehört eindeutig etwas Schweres drauf.',
          hl_inschrift: 'In den Fels geritzt, in einer Handschrift, die du kennst: Am Anfang war ein Herz. Dann kamen zwei Sterne dazu. Und daraus wurde ein Zuhause.',
          hl_stein_herz: 'Ein Stein mit einem eingeritzten Herz.',
          hl_stein_sterne: 'Ein Stein mit zwei eingeritzten Sternen.',
          hl_stein_haus: 'Ein Stein mit einem eingeritzten Haus.',
          hl_teich: 'Ein kleiner Höhlensee. Das Wasser ist so klar, dass sich deine Laterne darin doppelt sieht. Zwei Lichter sind besser als eins.',
          hl_pilze: 'Leuchtpilze. Sie glimmen einfach vor sich hin und machen sich um gar nichts Sorgen. Beneidenswert.',
          hl_tropfstein: 'Ein Tropfstein. Er wächst einen Zentimeter in hundert Jahren und ist damit völlig zufrieden. Niemand hetzt ihn.',
          hl_ausgang: 'Der Ausgang. Draußen ist es hell, und das Tal ist noch genau da, wo du es gelassen hast.'
        },
        items: {
          laterne: 'Resis Laterne. Warmes Licht, etwas verbeult. Sie hat angeblich schon ganz andere Sorgen heimgeleuchtet.'
        }
      },
      invita: {
        desc: {
          karton_erster_tag: 'Ein Umzugskarton in der Ecke. Auf der Seite steht in deiner Schrift: Erster Tag. Den wolltest du immer mal auspacken.'
        }
      },
      berge: {
        desc: {
          hoehleneingang: 'Ein Felsspalt am Fuß des Berges, halb hinter Tannen versteckt. Kühle Luft weht heraus. Drinnen ist es stockfinster.'
        }
      }
    },
    talks: {
      hakima: {
        start: {
          lines: [
            'Hakima: Julia! Zwei Stunden Autobahn und du siehst aus wie frisch gebügelt. Wie machst du das? Nein, sag nichts.',
            'Hakima: Komm her, lass dich drücken. So. Und jetzt zum Geschäftlichen. Jannis hat angerufen.'
          ],
          options: [
            { text: 'Jannis hat WAS?', next: 'auftrag' },
            { text: 'Erst mal: Wie geht es euch?', next: 'smalltalk' }
          ]
        },
        smalltalk: {
          lines: [
            'Hakima: Gut! Laut! Die Mädels bauen einen Schneemann, Daniel sucht irgendwas, und ich hab seit Tagen keinen Satz zu Ende',
            'Hakima: Siehst du. Genau so. Aber jetzt bist du da, und das ist das Beste am ganzen Tag. Also: Jannis hat angerufen.'
          ],
          next: 'auftrag'
        },
        auftrag: {
          lines: [
            'Hakima: Du brauchst einen Vertrag. Wasserdicht. Für die große Lotta. Babysitting über Nacht, mit allem Drum und Dran.',
            'Hakima: Und bevor du fragst: Ja, ich weiß, wofür. Und nein, ich sage nichts.'
          ],
          options: [
            { text: 'Wofür brauche ich über Nacht eine Babysitterin?', next: 'geheim' },
            { text: 'Du weißt es! Raus damit, sofort!', next: 'geheim2' }
          ]
        },
        geheim: {
          lines: [
            'Hakima: Anwaltsgeheimnis.',
            'Hakima: Paragraf 43a, Verschwiegenheitspflicht. Außerdem hat Jannis mich mit Honig bestochen. Ich bin also doppelt gebunden.'
          ],
          next: 'problem'
        },
        geheim2: {
          lines: [
            'Hakima: Netter Versuch. Einschüchterung der Gegenseite klappt bei mir seit dem ersten Semester nicht mehr.',
            'Hakima: Anwaltsgeheimnis. Und wenn du mich kitzelst, ist das Nötigung.'
          ],
          next: 'problem'
        },
        problem: {
          sets: 'bued_auftrag',
          lines: [
            'Hakima: Kleines Problem. Mein Füller, mein Stempel und mein halbes Gehirn liegen in der Aktentasche. Und die liegt im Volvo.',
            'Hakima: Und der Volvo ist zugeparkt. Daniel steht quer dahinter und findet seinen Schlüssel nicht.',
            'Hakima: Juristisch ist das Besitzstörung. Privat ist das einfach Daniel.'
          ],
          options: [
            { text: 'Ich kümmere mich drum.', next: 'end' },
            { text: 'Kannst du nicht einfach hupen?', next: 'hupen' }
          ]
        },
        hupen: {
          lines: ['Hakima: Hab ich. Die Nachbarn haben zurückgehupt. Seitdem gilt in dieser Straße ein stillschweigender Vergleich.']
        },
        warten: {
          lines: ['Hakima: Ohne Aktentasche kein Vertrag. Ich kann ihn dir höchstens vortanzen, aber das hält vor keinem Gericht.'],
          options: [
            { text: 'Wo könnte Daniels Schlüssel sein?', next: 'tipp_schluessel', requires: '!daniel_frei' },
            { text: 'Der Weg ist frei, oder?', next: 'tipp_volvo', requires: 'daniel_frei' },
            { text: 'Verrätst du mir jetzt, wofür der Vertrag ist?', next: 'geheim3' },
            { text: 'Bin schon unterwegs.', next: 'end' }
          ]
        },
        tipp_schluessel: {
          lines: ['Hakima: Wenn in diesem Haus etwas verschwindet, gibt es genau zwei Verdächtige. Beide stehen im Vorgarten und bauen einen Schneemann.']
        },
        tipp_volvo: {
          lines: ['Hakima: Daniel hat seinen Schlüssel wieder? Dann setz dich in den Volvo und dirigier ihn raus. Du hast die Ruhe dafür. Ich hupe nur.']
        },
        geheim3: {
          lines: [
            'Hakima: Nein. Aber ich verrate dir eins: Beim Zuhören am Telefon bin ich ein kleines bisschen neidisch geworden.',
            'Hakima: Mehr kriegst du nicht. Das war schon hart an der Grenze zum Geheimnisverrat.'
          ]
        },
        danach: {
          lines: ['Hakima: Vertrag steht. Die große Lotta ist abgesichert, die Mädels sind abgesichert, und du bist ab sofort offiziell freigestellt.'],
          options: [
            { text: 'Was schulde ich dir?', next: 'honorar' },
            { text: 'Danke, dass du immer da bist.', next: 'danke' },
            { text: 'Und wofür ist der Vertrag nun?', next: 'geheim4' },
            { text: 'Ich muss weiter. Drück die Mädels!', next: 'tschuess' }
          ]
        },
        danach2: {
          lines: [],
          options: [
            { text: 'Was schulde ich dir?', next: 'honorar' },
            { text: 'Danke, dass du immer da bist.', next: 'danke' },
            { text: 'Und wofür ist der Vertrag nun?', next: 'geheim4' },
            { text: 'Ich muss weiter. Drück die Mädels!', next: 'tschuess' }
          ]
        },
        honorar: {
          lines: [
            'Hakima: Unter Freundinnen rechne ich nach dem Kuchengesetz ab. Ein Stück pro angefangene Viertelstunde.',
            'Hakima: Du stehst aktuell bei einer halben Torte. Zahlbar beim nächsten Besuch, Verzugszinsen in Sahne.'
          ],
          next: 'danach2'
        },
        danke: {
          lines: [
            'Hakima: Hör auf, sonst muss ich weinen, und dann verläuft der Stempel.',
            'Hakima: Im Ernst. Du bist die, die sich meldet. Die zuhört. Die merkt, dass was nicht stimmt, bevor man es selbst merkt.',
            'Hakima: So eine Freundin steht in keinem Gesetzbuch. Die hat man, oder man hat Pech gehabt. Ich hab dich.'
          ],
          next: 'danach2'
        },
        geheim4: {
          lines: [
            'Hakima: Anwaltsgeheimnis. Aber pack was Schönes ein.',
            'Hakima: Mist. Das war jetzt fast schon Verrat. Zeig mich bitte nicht bei der Kammer an.'
          ],
          next: 'danach2'
        },
        tschuess: {
          lines: ['Hakima: Fahr vorsichtig. Und Julia? Genieß es. Das ist keine Bitte, das ist eine anwaltliche Anordnung.']
        }
      },
      daniel: {
        start: {
          lines: [
            'Daniel: Julia! Schön, dass du da bist. Ich würde ja sofort wegfahren. Wirklich. Es scheitert nur am Schlüssel.',
            'Daniel: Heute Morgen hatte ich ihn noch. Dann wollten die Mädels im Garten was bauen. Danach war er weg.',
            'Daniel: Ich sehe da keinen Zusammenhang.'
          ],
          options: [
            { text: 'Ich finde ihn.', next: 'ok' },
            { text: 'Hast du schon beim Schneemann geguckt?', next: 'schneemann' }
          ]
        },
        ok: { lines: ['Daniel: Du bist ein Schatz. Hakima sagt immer, du findest alles. Sogar ihre Geduld, wenn die mal weg ist.'] },
        schneemann: { lines: ['Daniel: Beim Schnee... nein. Wer versteckt denn einen Autoschlüssel bei einem... oh. Oh nein.'] }
      }
    },
    scenes: {
      bued_moehre: ['Du nimmst dir eine Möhre. Mundraub ist das nicht. Eher eine Leihgabe an die Kunst.'],
      bued_kinder_vor: [
        'Amina: Das ist Herr Paragraf. Er ist Anwalt. Wie Mama. Aber ohne Nase kann er nicht arbeiten.',
        'Rania: Nase!',
        'Amina: Er braucht eine Möhre. Eine echte. Und solange passt er auf Papas Schlüssel auf. Das ist ein Pfand. Sagt Mama immer.'
      ],
      bued_nase: [
        'Du drückst Herrn Paragraf die Möhre mitten ins Gesicht. Er sieht sofort deutlich seriöser aus.',
        'Rania: Nase! Da!',
        'Amina: Herr Paragraf sagt Danke. Und er gibt das Pfand frei.',
        'Amina zieht einen Autoschlüssel aus dem Schal des Schneemanns. Er ist eiskalt. Der Schlüssel, nicht der Schneemann. Na gut, beide.'
      ],
      bued_kinder_nach: [
        'Rania tätschelt Herrn Paragraf den Bauch. Er hat jetzt Feierabend.',
        'Amina: Mama schreibt gleich einen Vertrag, oder? Wir hätten da noch ein paar Ideen.'
      ],
      bued_kinder_ende: [
        'Amina: Das mit dem Pony war ein guter Paragraf. Wir gehen in Berufung.',
        'Rania: Pony!',
        'Amina: Siehst du. Rania ist auch dafür. Das sind schon zwei Stimmen.'
      ],
      bued_schluessel: [
        'Daniel: Mein Schlüssel! Wo war der denn? Nein. Sag es nicht. Ich will es gar nicht wissen.',
        'Daniel: Einfach rausfahren ist aber nicht. Bobbycar, Mülltonnen, Anhänger. Das ist keine Einfahrt mehr, das ist ein Schiebepuzzle.',
        'Daniel: Setz du dich in den Volvo. Ich rangiere auf dein Kommando.'
      ],
      bued_daniel_bereit: ['Daniel: Ich bin bereit. Du im Volvo, ich am Rest. Sag einfach, was wohin soll.'],
      bued_daniel_volvo: ['Daniel: Zentimeterarbeit. Ich sag es ja immer: Wir zwei sind ein gutes Team. Du denkst, ich fahre.'],
      bued_daniel_ende: ['Daniel: Grüß Jannis von mir. Und sag ihm, er hat alles richtig gemacht. Er weiß schon, womit.'],
      bued_volvo_fremd: ['Erst mal Hallo sagen. Hakima steht vor der Tür und winkt sich gleich den Arm ab.'],
      bued_volvo_zu: ['Zugeparkt. Daniels Auto steht quer dahinter, und ohne seinen Schlüssel bewegt sich hier gar nichts.'],
      bued_parken_vor: [
        'Du setzt dich in den Volvo. Es riecht nach Leder, Akten und Gummibärchen aus dem Kindersitz.',
        'Daniel: Ich rangiere, du dirigierst. Auf dein Kommando!'
      ],
      bued_parken_nach: [
        'Der Volvo steht auf der Straße. Niemand hat gehupt, nichts hat gekratzt. Daniel verbeugt sich vor dir.',
        'Im Kofferraum liegt die Aktentasche. Und im Handschuhfach klemmt ein Umschlag mit einem Herz drauf.'
      ],
      bued_volvo_frei: ['Der Volvo steht frei und sieht sehr zufrieden aus. Im Kindersitz klebt noch ein Gummibärchen. Es darf bleiben.'],
      bued_vertrag_vor: [
        'Hakima klappt die Aktentasche auf. Füller, Stempel, Gesetzbuch. Ihr Blick wird sehr konzentriert.',
        'Hakima: Paragraf eins. Die große Lotta betreut Lotti und Lene über Nacht. So. Das wird wasserdicht.',
        'Hinter ihrem Rücken schleichen zwei Gestalten mit Buntstiften heran. Sehr leise. Für ihre Verhältnisse.',
        'Hakima: Fertig! Lies bitte einmal gegen. Vier Augen, du weißt schon. Moment. Warum ist da Glitzer drauf?'
      ],
      bued_vertrag_wieder: ['Hakima: Wo waren wir? Ach ja. Gegenlesen. Und zwar gründlich, da war Glitzer im Spiel.'],
      bued_vertrag_nach: [
        'Hakima: Unterschrieben, gestempelt, wasserdicht. Hier, dein Vertrag. Der hält länger als jede Ausrede.',
        'Amina: Wir gehen in Berufung!',
        'Hakima: Ihr geht Hände waschen. Und Julia: Das hier soll ich dir auch geben. Lag bei der Post von Jannis.',
        'Hakima: Ich hab nicht reingeguckt. Fast nicht.'
      ],
      invita_karton: [
        'Du klappst den Karton auf. Obenauf liegt ein Foto: leere Räume, weiße Wände, und mittendrin du mit einem Zollstock.',
        'Weißt du noch? Kein Stuhl, kein Regal, kein einziger Termin im Buch. Nur ein Plan im Kopf und ziemlich viel Mut.'
      ],
      invita_karton_nach: [
        'Alles steht. Genau so hat es angefangen: Stück für Stück, Reihe für Reihe.',
        'Ganz unten im Karton liegt noch etwas. Ein Umschlag mit einem Herz drauf.'
      ],
      invita_karton_leer: ['Der Karton vom ersten Tag. Leer ist er längst. Aber wegwerfen wirst du ihn nie.'],
      gipfel_truhe: ['Am Fuß des Gipfelkreuzes knirscht es. Zwischen den Steinen steht eine Truhe. Die war doch eben noch nicht da.'],
      berge_hoehle_dunkel: [
        'Stockfinster. Ohne Licht gehst du da keinen Schritt rein. Und ehrlich gesagt auch nicht mit Handylampe.',
        'Resi vom Gasthaus hat bestimmt eine richtige Laterne.'
      ],
      berge_hoehle_rein: ['Du hebst Resis Laterne und gehst hinein. Schritt für Schritt wird es stiller.'],
      hoehle_raus: ['Du trittst hinaus ins Helle. Die Luft riecht nach Tannen. Alles ist noch da.'],
      hoehle_anzuenden: ['Du hältst die Laterne ganz nah an den Kristall. Erst passiert nichts. Dann fängt er von innen an zu glimmen.'],
      hoehle_w1: ['Wölkchen: Was, wenn es nicht reicht?'],
      hoehle_w2: ['Wölkchen: Schaffe ich das alles?'],
      hoehle_w3: ['Wölkchen: Und wenn morgen wieder so ein Tag kommt?'],
      hoehle_a1: [
        'Das Licht fällt auf das Wölkchen. Und aus dem Licht kommt eine Stimme, die du sehr gut kennst.',
        'Jannis: Es reicht. Und du reichst sowieso. Schon lange.',
        'Jannis: Schau, was da ist: eine Praxis, die du aufgebaut hast. Ein Hof voller Leben. Zwei Mädels, die laut lachen.',
        'Jannis: Das ist nicht wenig. Das ist ziemlich viel.',
        'Das Wölkchen wird hell, seufzt einmal tief und löst sich auf.'
      ],
      hoehle_a2: [
        'Das Wölkchen blinzelt ins Licht. Die Stimme ist wieder da, ganz nah.',
        'Jannis: Alles? Nein. Musst du auch nicht. Das meiste reicht völlig, und das meiste schaffst du längst.',
        'Jannis: Und für den Rest sind wir zu zweit. Plus zwei Mädels, die dich drücken. Plus zwei Hunde, die sich einfach dazulegen.',
        'Das Wölkchen wird leicht, dreht noch eine kleine Runde und löst sich auf.'
      ],
      hoehle_a3: [
        'Das Wölkchen hält still. Die Stimme klingt jetzt so, als würde jemand neben dir stehen.',
        'Jannis: Dann kommt er eben. Wir kennen solche Tage inzwischen. Sie gehen vorbei. Bisher ist jeder einzelne vorbeigegangen.',
        'Jannis: Und abends sitzen wir zwei auf dem blauen Sofa, die Mädels schlafen, und der Tag hat verloren.',
        'Das Wölkchen nickt, wird hell und löst sich auf.'
      ],
      hoehle_noch2: ['Ein Kristall leuchtet. Die Höhle ist schon ein kleines bisschen freundlicher. Zwei schlafen noch.'],
      hoehle_noch1: ['Zwei Kristalle leuchten. Man kann jetzt fast bis zur Decke sehen. Einer fehlt noch.'],
      hoehle_block_seite: ['Von hier aus rutschst du nur ab. Stell dich links oder rechts neben den Block, dann kannst du ihn die Schiene entlangschieben.'],
      hoehle_block_wand: ['Auf dieser Seite ist die Schiene zu Ende. Schieb ihn von der anderen Seite.'],
      hoehle_block_fest: ['Der Block sitzt in der Mulde und rührt sich nicht mehr. Gute Arbeit.'],
      hoehle_block_ziel: [
        'Der Block rastet in die Mulde ein. Tief im Fels rumpelt es.',
        'Ein Stück weiter schiebt sich ein Kristall aus dem Boden. Als hätte er nur auf den Anstoß gewartet.'
      ],
      hoehle_runen_falsch: ['Die Steine erlöschen leise. Das war nicht die richtige Reihenfolge. Irgendwo hier hat jemand etwas in den Fels geritzt.'],
      hoehle_runen_ok: [
        'Herz, Sterne, Zuhause. Alle drei Steine leuchten.',
        'Hinter ihnen regt sich der große Kristall, als würde er langsam aufwachen. Jetzt fehlt ihm nur noch Licht.'
      ],
      hoehle_runen_fertig: ['Der Stein leuchtet warm. Eure Geschichte, in der richtigen Reihenfolge.'],
      hoehle_k3_schlaeft: ['Der Kristall bleibt dunkel. Die drei Steine davor sehen aus, als wollten sie in einer bestimmten Reihenfolge berührt werden.'],
      hoehle_finale: [
        'Alle drei Kristalle leuchten. Die Höhle ist kein dunkler Ort mehr. Eigentlich war sie es nie. Es hat nur jemand Licht gebraucht.',
        'Die große Wolke vor dem Durchgang blinzelt. Sie flüstert nur noch einen einzigen Satz.',
        'Wölkchen: Und wenn doch mal alles zu viel wird?',
        'Jannis: Dann sagst du es mir. Und dann tragen wir es zusammen. So war es dieses Jahr, und so bleibt es.',
        'Die Wolken atmen aus. Sie werden hell, dann golden, dann sind sie einfach Licht. Der Durchgang ist frei.'
      ],
      hoehle_truhe_zu: ['Hinter den großen Wolken schimmert etwas. Solange sie da hängen, kommst du nicht durch. Erst müssen alle drei Kristalle leuchten.'],
      hoehle_truhe_nach: [
        'Jannis: Den hier wollte ich dir nicht zwischen Tür und Angel geben. Der brauchte einen ruhigen Ort.',
        'Du stehst noch einen Moment im Licht. Dann merkst du: Es ist ganz leicht geworden hier drin.'
      ],
      hoehle_licht: ['Der Kristall leuchtet weiter. Auch wenn du gehst. Das ist das Schöne an Licht, das man einmal angemacht hat.']
    },
    hints: {
      bued_hakima: [
        'Da winkt jemand vor der Haustür. Mit beiden Armen.',
        'Sprich mit Hakima vor ihrer Haustür. Sie weiß, warum du hier bist.'
      ],
      bued_moehre: [
        'Dem Schneemann im Vorgarten fehlt etwas mitten im Gesicht. Und vor der Haustür steht ein Einkauf.',
        'Nimm eine Möhre aus der Einkaufskiste neben der Haustür.'
      ],
      bued_nase: [
        'Du hast eine Möhre, und im Vorgarten steht ein Schneemann ohne Nase.',
        'Tippe unten die Möhre an und dann den Schneemann. Dafür rücken Amina und Rania Daniels Schlüssel raus.'
      ],
      bued_daniel: [
        'Du hast einen eiskalten Autoschlüssel. Irgendwer vermisst ihn sehr.',
        'Gib Daniel seinen Autoschlüssel. Er steht neben der Einfahrt.'
      ],
      bued_volvo: [
        'Daniel kann jetzt rangieren. Fehlt nur noch jemand am Steuer des Volvos.',
        'Tippe den dunkelblauen Volvo in der Einfahrt an und parke ihn aus. Im Kofferraum liegt Hakimas Aktentasche.'
      ],
      bued_vertrag: [
        'Du hast die Aktentasche. Die Anwältin wartet.',
        'Bring Hakima die Aktentasche. Danach den Vertrag prüfen und alles streichen, was nach Buntstift aussieht.'
      ],
      invita_karton: [
        'Im InVita steht noch ein Karton, den du nie ausgepackt hast.',
        'Tippe den Umzugskarton mit der Aufschrift Erster Tag an, vorne links im Raum.'
      ],
      gipfel_truhe: [
        'Am Gipfelkreuz steht etwas, das vorhin noch nicht da war.',
        'Öffne die Truhe neben dem Gipfelkreuz.'
      ],
      hoehle_eingang: [
        'Am Fuß des linken Berges, hinter dem See, ist ein dunkler Spalt im Fels.',
        'Geh zum Höhleneingang hinter dem See. Du brauchst Licht: Frag Resi am Gasthaus nach einer Laterne.'
      ],
      hoehle_laterne: [
        'Für die Höhle brauchst du Licht. Wer hat hier oben wohl eine Laterne?',
        'Sprich mit Resi am Gasthaus und frag nach einer Laterne. Dann zurück zum Höhleneingang hinter dem See.'
      ],
      hoehle_k1: [
        'Kristalle mögen Licht. Und du trägst welches.',
        'Tippe den Kristall vorne rechts an, gleich neben dem ersten Wölkchen.'
      ],
      hoehle_block: [
        'Vorne in der Mitte liegt ein Steinblock auf einer Schiene. Am Ende der Schiene ist eine Mulde.',
        'Stell dich rechts neben den Steinblock und tippe ihn zweimal an. Er muss nach links in die Mulde.'
      ],
      hoehle_k2: [
        'Der Block sitzt. Dafür ist links vorne etwas aus dem Boden gewachsen.',
        'Tippe den neuen Kristall links vorne an.'
      ],
      hoehle_runen: [
        'Drei Steine, drei Zeichen. Die Reihenfolge steht in den Fels geritzt.',
        'Berühre die Steine in dieser Reihenfolge: erst das Herz, dann die zwei Sterne, dann das Haus.'
      ],
      hoehle_k3: [
        'Die drei Steine leuchten. Der große Kristall dahinter ist wach.',
        'Tippe den großen Kristall hinten links an.'
      ],
      hoehle_truhe: [
        'Der Durchgang hinten in der Mitte ist frei. Da schimmert etwas.',
        'Geh durch den Durchgang ganz hinten und öffne die große Truhe.'
      ]
    },
    hearts: {
      h_praxis: {
        title: 'Für die Gründerin',
        text: 'Du hast aus einer Idee Räume gemacht. Und aus Räumen einen Ort, an dem Menschen aufatmen. Das war kein Zufall, das war Mut. Ich war dabei und bin heute noch so stolz wie am ersten Tag.'
      },
      h_volvo: {
        title: 'Für die, die alles rangiert',
        text: 'Du rangierst jeden Tag: Termine, Kinder, Praxis, mich. Und am Ende steht jeder da, wo er hinmuss. Ich hätte längst gehupt. Du bleibst ruhig und findest die Lücke. Dafür bewundere ich dich.'
      },
      h_hakima: {
        title: 'Für die beste Freundin',
        text: 'Wer eine Freundin wie Hakima hat, hat vieles richtig gemacht. Du bist die, die anruft, zuhört und zwei Stunden fährt, wenn es zählt. Freundschaft kannst du nämlich auch. Und wie.'
      },
      h_gipfel: {
        title: 'Für den Blick zurück',
        text: 'Von hier oben sieht man, wie weit du gekommen bist. Du schaust beim Gehen selten zurück. Ich schon. Und hinter dir liegt ein ziemlich beeindruckender Weg. Ich gehe jeden weiteren Meter mit.'
      },
      h_mut: {
        title: 'Für meine Mutige',
        text: 'Dieses Jahr war hart. Es gab Tage voller Sorgen, und du bist trotzdem jeden Morgen aufgestanden. Für die Mädels, für uns, für dich. Das ist Mut. Und jetzt schau nach vorn: Da wartet etwas Wunderschönes. Wir gehen zusammen hin.'
      }
    }
  });

  /* ------------------------------------------------------------------
     2. Gegenstände, Sprecher, Figuren
     ------------------------------------------------------------------ */
  Object.assign(E.ITEMS, {
    moehre: { name: 'Möhre', p: 'buedesheim' },
    daniel_schluessel: { name: 'Daniels Autoschlüssel', p: 'buedesheim' },
    aktentasche: { name: 'Hakimas Aktentasche', p: 'buedesheim' },
    vertrag: { name: 'Babysitter-Vertrag', p: 'buedesheim' },
    laterne: { name: 'Resis Laterne', p: 'hoehle' }
  });
  Object.assign(E.ICONS, {
    moehre: `<svg viewBox="0 0 48 48"><path d="M10 40 L27 13 L35 19Z" fill="#f39a4a"/><path d="M17 31 l4 2 M22 24 l4 2" stroke="#d97f33" stroke-width="2" stroke-linecap="round"/><path d="M28 14 q-3-8 2-10 q2 5 1 9 M32 16 q3-9 9-8 q-1 6-7 10 M33 19 q7-3 10 1 q-5 3-10 1" fill="#6fbf73"/></svg>`,
    daniel_schluessel: `<svg viewBox="0 0 48 48"><rect x="6" y="14" width="18" height="20" rx="7" fill="#4e5568"/><circle cx="15" cy="24" r="3" fill="#9fd3f5"/><rect x="24" y="21" width="18" height="6" rx="2" fill="#d7dbe3"/><rect x="34" y="27" width="3" height="5" fill="#d7dbe3"/><rect x="39" y="27" width="3" height="4" fill="#d7dbe3"/><path d="M8 9 l2 4 M14 6 v5 M20 9 l-2 4" stroke="#bfe6ff" stroke-width="2" stroke-linecap="round"/></svg>`,
    aktentasche: `<svg viewBox="0 0 48 48"><path d="M18 14 v-4 q0-3 3-3 h6 q3 0 3 3 v4" fill="none" stroke="#5a3a2a" stroke-width="3"/><rect x="6" y="14" width="36" height="26" rx="4" fill="#8a5a3a"/><rect x="6" y="14" width="36" height="9" rx="4" fill="#a06a45"/><rect x="20" y="20" width="8" height="7" rx="2" fill="#e9b949"/><path d="M12 33 h8 M28 33 h8" stroke="#6f452c" stroke-width="2" stroke-linecap="round"/></svg>`,
    vertrag: `<svg viewBox="0 0 48 48"><path d="M11 5 h20 l8 8 v30 h-28z" fill="#fffaf0" stroke="#d9c9b0" stroke-width="1.5"/><path d="M31 5 v8 h8" fill="#efe4d0"/><text x="16" y="18" font-size="10" font-weight="700" fill="#34456e" font-family="serif">§</text><path d="M24 15 h8 M16 23 h18 M16 28 h18 M16 33 h10" stroke="#9aa3b8" stroke-width="2" stroke-linecap="round"/><circle cx="32" cy="36" r="5" fill="#e0648f" opacity=".85"/><path d="M29.5 36 l2 2 l3.5-4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
    laterne: `<svg viewBox="0 0 48 48"><path d="M17 12 q7-10 14 0" fill="none" stroke="#6b5a4a" stroke-width="2.5"/><rect x="15" y="12" width="18" height="5" rx="2" fill="#6b5a4a"/><rect x="16" y="17" width="16" height="20" rx="3" fill="#ffe9a8"/><path d="M24 32 q-5-5 0-11 q5 6 0 11z" fill="#ff9a3c"/><path d="M16 17 v20 M32 17 v20 M24 17 v4" stroke="#6b5a4a" stroke-width="2"/><rect x="14" y="37" width="20" height="5" rx="2" fill="#6b5a4a"/></svg>`
  });

  const hakima = new E.Chibi({ hair: 0x2b1d1a, hairStyle: 'bun', shirt: 0xe6dccb, pants: 0x4a4a52, shoes: 0xf0f0f0, scale: 1.0, hatColor: 0xe6dccb, scarf: 0xd9cbb8 });
  const daniel = new E.Chibi({ hair: 0xc98a4a, hairStyle: 'short', beard: true, shirt: 0x8a6a50, pants: 0x7fa3c8, shoes: 0x4a4a3a, scale: 1.1, hatColor: 0x26262c, scarf: 0x8a6a50 });
  const amina = new E.Chibi({ hair: 0xd9b070, hairStyle: 'curly', curlsLong: true, glasses: true, glassesColor: 0x5a4a4a, shirt: 0xf6c6d8, pants: 0x2f3650, shoes: 0x3d5a8a, scale: 0.66, hatColor: 0xf6c6d8, scarf: 0xcfd6e6 });
  const rania = new E.Chibi({ hair: 0x4a3026, hairStyle: 'short', shirt: 0x9dbfae, pants: 0x9dbfae, shoes: 0xc9a0a8, scale: 0.5, hatColor: 0xb04a9a, scarf: 0xf2c9d8 });
  Object.assign(E.CHAR, { Hakima: hakima, Daniel: daniel, Amina: amina, Rania: rania });
  E.ALLCHARS.push(hakima, daniel, amina, rania);
  Object.assign(E.SPEAKERS, {
    Hakima: { color: '#b9a98f', hair: '#2b1d1a', bun: true },
    Daniel: { color: '#8a6a50', hair: '#c98a4a' },
    Amina: { color: '#e890b0', hair: '#d9b070', curls: true },
    Rania: { color: '#7fae98', hair: '#4a3026' },
    'Wölkchen': { color: '#7c78a8', svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2c2748"/><circle cx="14" cy="14" r="1.6" fill="#ffe9a8"/><circle cx="52" cy="10" r="1.2" fill="#ffe9a8"/><circle cx="48" cy="54" r="1.4" fill="#ffe9a8"/><g fill="#8d89b5"><circle cx="22" cy="38" r="12"/><circle cx="42" cy="38" r="12"/><circle cx="32" cy="29" r="13"/><rect x="18" y="38" width="28" height="12" rx="6"/></g><path d="M22 30 l7 2 M42 30 l-7 2" stroke="#3a3558" stroke-width="2.2" stroke-linecap="round"/><circle cx="26" cy="37" r="2.6" fill="#2d2840"/><circle cx="38" cy="37" r="2.6" fill="#2d2840"/><circle cx="20" cy="42" r="2.6" fill="#f2a6c4" opacity=".7"/><circle cx="44" cy="42" r="2.6" fill="#f2a6c4" opacity=".7"/><ellipse cx="32" cy="44" rx="2.4" ry="1.8" fill="#3a3558"/></svg>` }
  });

  /* ------------------------------------------------------------------
     3. Kleine Bau-Helfer
     ------------------------------------------------------------------ */
  const TEX = {};
  const tex = (key, w, h, draw) => TEX[key] || (TEX[key] = E.canvasTex(w, h, draw));
  const texMat = (key, w, h, draw, extra = {}) => new THREE.MeshBasicMaterial(Object.assign({ map: tex(key, w, h, draw), transparent: true }, extra));
  const glowMat = (color, opacity = 0) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
  const ownToon = (color, opts = {}) => M(color, opts).clone();
  const snowPile = (R, x, z, s = 1) => mk(G.sphereLo, 0xffffff, { x, y: 0.02, z, sx: 0.9 * s, sy: 0.22 * s, sz: 0.7 * s, cast: false, recv: true }, R);

  /** Truhe: nutzt E.chest aus x_core, mit einer schlichten Notlösung, falls der Helfer fehlt */
  function chest(R, x, z, o) {
    if (typeof E.chest === 'function') return E.chest(R, x, z, o);
    const g = grp(R, x, 0, z, o.ry || 0);
    mk(G.rbox, 0x9a6a3c, { y: 0.32, sx: 1.0, sy: 0.6, sz: 0.7 }, g);
    const lid = grp(g, 0, 0.62, -0.33);
    mk(G.rbox, 0xb07a4f, { y: 0.1, z: 0.33, sx: 1.04, sy: 0.3, sz: 0.74 }, lid);
    mk(G.rboxS, 0xe9b949, { y: 0.45, z: 0.36, sx: 0.16, sy: 0.2, sz: 0.06 }, g);
    if (flag('chest_' + o.id)) lid.rotation.x = -1.1;
    E.addCollider(x, z, 0.6);
    E.hot('truhe_' + o.id, g, {
      hy: 0.5, r: 0.7, sy: 1.5, fallbackDesc: ['Eine Truhe.'],
      act: async () => {
        const l = o.locked && o.locked(); if (l) { await E.dialog([l]); return; }
        if (flag('chest_' + o.id)) { await E.dialog(['Die Truhe ist leer. Was drin war, hast du längst bei dir.']); return; }
        E.setFlag('chest_' + o.id); E.Sound.fanfare(); await E.tween(0.6, k => { lid.rotation.x = -1.1 * k; });
        if (o.heart) await E.addHeart(o.heart);
        if (o.item) E.addItem(o.item);
        if (o.onOpen) await o.onOpen();
      }
    });
    return g;
  }

  /* ------------------------------------------------------------------
     4. Büdesheim
     ------------------------------------------------------------------ */
  function buildVolvo(parent) {
    const c = grp(parent); const B = 0x23407a, D = 0x18294f;
    mk(G.rbox, B, { y: 0.62, sx: 1.72, sy: 0.62, sz: 3.8 }, c);
    mk(G.rbox, D, { y: 0.38, sx: 1.76, sy: 0.2, sz: 3.86 }, c);
    mk(G.rbox, B, { y: 1.16, z: -0.5, sx: 1.58, sy: 0.62, sz: 2.6 }, c);
    mk(G.box, 0xcfe8f7, { y: 1.2, z: -0.5, sx: 1.61, sy: 0.36, sz: 2.3, mat: { opacity: 0.85 } }, c);
    mk(G.box, 0xcfe8f7, { y: 1.2, z: -0.5, sx: 1.36, sy: 0.36, sz: 2.63, mat: { opacity: 0.85 } }, c);
    [0.25, -0.6, -1.35].forEach(z => [-1, 1].forEach(s => mk(G.box, B, { x: s * 0.8, y: 1.2, z, sx: 0.06, sy: 0.4, sz: 0.1 }, c)));
    [-1, 1].forEach(s => mk(G.box, 0xc9ced8, { x: s * 0.62, y: 1.52, z: -0.5, sx: 0.05, sy: 0.05, sz: 2.3 }, c));
    mk(G.rboxS, 0xffffff, { y: 1.52, z: -0.5, sx: 1.1, sy: 0.1, sz: 2.2 }, c);
    [[-0.86, 1.15], [0.86, 1.15], [-0.86, -1.2], [0.86, -1.2]].forEach(([wx, wz]) => { mk(G.cyl, 0x2d2230, { x: wx, y: 0.34, z: wz, sx: 0.34, sy: 0.22, sz: 0.34, rz: PI / 2 }, c); mk(G.cyl, 0xc9ced8, { x: wx * 1.13, y: 0.34, z: wz, sx: 0.17, sy: 0.02, sz: 0.17, rz: PI / 2 }, c); });
    [-0.55, 0.55].forEach(wx => mk(G.sphereLo, 0xfff3c4, { x: wx, y: 0.72, z: 1.9, sx: 0.16, sy: 0.1, sz: 0.06, mat: { basic: true } }, c));
    mk(G.rboxS, 0x2a2f3d, { y: 0.7, z: 1.91, sx: 0.6, sy: 0.22, sz: 0.04 }, c);
    mk(G.box, 0xc9ced8, { y: 0.7, z: 1.935, sx: 0.66, sy: 0.035, sz: 0.01, rz: 0.36 }, c);
    [-1, 1].forEach(s => mk(G.rboxS, 0xe0483f, { x: s * 0.73, y: 1.02, z: -1.88, sx: 0.14, sy: 0.74, sz: 0.08, mat: { emissive: 0xa01818, ei: 0.5 } }, c));
    mk(G.rboxS, 0xffffff, { y: 0.56, z: -1.92, sx: 0.5, sy: 0.14, sz: 0.03 }, c);
    return c;
  }

  function buildBued(R) {
    E.setSky('#c5d9f2', '#fdece2');
    E.makeIsland(R, 10, 0xf4f7ff, 0xcdb8a6, { rim: 0xffffff, rock: 0xb9b2ad });
    E.addClouds(R, 0xffffff, 4, 17, 8);
    E.particles(R, 150, 10, { h: 9, size: 0.15, tex: E.dotTex, colors: [0xffffff], speed: 0.5, drift: 0.3 });
    const out = flag('volvo_frei');

    // Straße, Einfahrt, Gartenweg
    mk(G.box, 0x8d92a0, { y: 0.02, z: 7.3, sx: 11.2, sy: 0.06, sz: 2.1, cast: false, recv: true }, R);
    for (let i = -3; i <= 3; i++) mk(G.box, 0xf4f1e6, { x: i * 1.5, y: 0.055, z: 7.3, sx: 0.7, sy: 0.01, sz: 0.09, cast: false }, R);
    mk(G.box, 0xfafcff, { y: 0.07, z: 6.18, sx: 11.4, sy: 0.12, sz: 0.22, cast: false, recv: true }, R);
    mk(G.box, 0xb9bcc8, { x: 3.9, y: 0.025, z: 1.4, sx: 3.5, sy: 0.06, sz: 9.4, cast: false, recv: true }, R);
    for (let i = 0; i < 6; i++) mk(G.box, 0xa9acb8, { x: 3.9, y: 0.06, z: -2.6 + i * 1.6, sx: 3.4, sy: 0.01, sz: 0.04, cast: false }, R);
    for (let i = 0; i < 9; i++) mk(G.cyl, 0xc9c4bc, { x: -1.2 + (i % 2 ? 0.12 : -0.12), y: 0.03, z: -3.0 + i * 1.05, sx: 0.42, sy: 0.05, sz: 0.34, cast: false, recv: true }, R);

    // Haus
    const house = grp(R, -2.4, 0, -5.6);
    mk(G.rbox, 0xfff6ea, { y: 1.4, sx: 6.4, sy: 2.8, sz: 3.4 }, house);
    mk(G.box, 0xd9c7b4, { y: 0.25, z: 0.02, sx: 6.46, sy: 0.5, sz: 3.44 }, house);
    const prism = new THREE.CylinderGeometry(1, 1, 6.9, 3, 1, false, PI / 2);
    mk(prism, 0x9b5c55, { y: 3.3, sx: 1.0, sy: 1.0, sz: 2.25, rz: PI / 2 }, house);
    [-1, 1].forEach(s => mk(G.rboxS, 0xffffff, { y: 3.62, z: s * 0.86, sx: 6.7, sy: 0.14, sz: 2.0, rx: s * 0.655 }, house));
    mk(G.rboxS, 0xb9776a, { x: -2.0, y: 4.0, z: -0.6, sx: 0.5, sy: 1.0, sz: 0.5 }, house);
    mk(G.rboxS, 0xffffff, { x: -2.0, y: 4.54, z: -0.6, sx: 0.6, sy: 0.12, sz: 0.6 }, house);
    const smoke = [0, 1, 2].map(i => mk(G.sphereLo, 0xffffff, { x: -2.0, y: 5 + i * 0.5, z: -0.6, s: 0.2, nocast: true, mat: { basic: true, opacity: 0.6 } }, house));
    E.onUpdate((dt, t) => smoke.forEach((s, i) => { const k = (t * 0.35 + i / 3) % 1; s.position.set(-2.0 + Math.sin(k * 5 + i) * 0.2 + k * 0.5, 4.7 + k * 1.8, -0.6); s.scale.setScalar(0.14 + k * 0.3); }));
    // Tür mit Kranz, Stufe, Fenster
    const door = grp(house, 1.2, 0, 1.72);
    mk(G.rboxS, 0xffffff, { y: 1.05, sx: 1.2, sy: 2.1, sz: 0.1 }, door);
    mk(G.rboxS, 0x2f6f6a, { y: 1.0, z: 0.04, sx: 0.96, sy: 1.9, sz: 0.1 }, door);
    mk(G.sphereLo, 0xe9b949, { x: 0.32, y: 1.0, z: 0.12, s: 0.06 }, door);
    mk(new THREE.TorusGeometry(0.24, 0.085, 8, 18), 0x4f9c78, { y: 1.45, z: 0.12 }, door);
    mk(G.sphereLo, 0xe0483f, { y: 1.22, z: 0.16, sx: 0.12, sy: 0.08, sz: 0.06 }, door);
    [[0.2, 1.62], [-0.18, 1.56], [0.1, 1.3]].forEach(([x, y]) => mk(G.sphereLo, 0xe0483f, { x, y, z: 0.2, s: 0.04 }, door));
    mk(G.rboxS, 0xd9d4cc, { y: 0.08, z: 0.5, sx: 1.6, sy: 0.16, sz: 0.9, recv: true }, door);
    mk(G.rboxS, 0xffffff, { y: 0.17, z: 0.5, sx: 1.5, sy: 0.05, sz: 0.8, cast: false }, door);
    [[-2.2, 1.5, 1.3, 1.2], [-0.5, 1.5, 1.3, 1.2]].forEach(([x, y, w, h]) => {
      const win = grp(house, x, y, 1.72);
      mk(G.rboxS, 0xffffff, { sx: w + 0.2, sy: h + 0.2, sz: 0.1 }, win);
      mk(G.box, 0xffe9b0, { z: 0.04, sx: w, sy: h, sz: 0.06, mat: { emissive: 0xffd27a, ei: 0.75 } }, win);
      mk(G.box, 0xffffff, { z: 0.08, sx: 0.06, sy: h, sz: 0.03 }, win); mk(G.box, 0xffffff, { z: 0.08, sx: w, sy: 0.06, sz: 0.03 }, win);
      mk(G.rboxS, 0xffffff, { y: -h / 2 - 0.12, z: 0.14, sx: w + 0.3, sy: 0.1, sz: 0.24 }, win);
    });
    [-2.2, -0.5].forEach(x => mk(G.oct, 0xffd166, { x, y: 1.75, z: 1.83, s: 0.14, nocast: true, mat: { basic: true } }, house));
    E.lightString(R, [[-5.6, 2.78, -3.84], [-2.4, 2.78, -3.84], [0.8, 2.78, -3.84]], 9, [0xff8fb1, 0xffd166, 0x9fdcc4, 0xbfe6ff], 0.28);
    [-5.0, -3.4, -1.8, -0.2, 0.9].forEach(x => E.addCollider(x, -5.5, 1.62));
    // Garage
    const gar = grp(R, 3.9, 0, -5.1);
    mk(G.rbox, 0xefeae2, { y: 1.1, sx: 3.5, sy: 2.2, sz: 2.8 }, gar);
    mk(G.rboxS, 0xffffff, { y: 2.26, sx: 3.7, sy: 0.16, sz: 3.0 }, gar);
    mk(G.rboxS, 0xcfd4dc, { y: 0.95, z: 1.41, sx: 2.7, sy: 1.8, sz: 0.06 }, gar);
    for (let i = 0; i < 4; i++) mk(G.box, 0xb4bac4, { y: 0.4 + i * 0.4, z: 1.45, sx: 2.6, sy: 0.03, sz: 0.01 }, gar);
    [3.0, 4.8].forEach(x => E.addCollider(x, -5.2, 1.6));
    // Hecke zwischen Haus und Garage
    mk(G.rbox, 0x5fae86, { x: 1.5, y: 0.55, z: -4.6, sx: 1.4, sy: 1.1, sz: 0.9 }, R);
    mk(G.rboxS, 0xffffff, { x: 1.5, y: 1.12, z: -4.6, sx: 1.3, sy: 0.14, sz: 0.8 }, R);
    E.addCollider(1.5, -4.6, 0.8);

    // Vorgarten
    E.fir(R, -7.9, -2.6, 1.15, 0x5fae86, true); E.fir(R, -8.3, 3.0, 0.9, 0x4f9c78, true);
    E.fir(R, 7.7, -1.6, 1.1, 0x4f9c78, true); E.fir(R, 8.0, 3.2, 0.85, 0x5fae86, true);
    [[-6.6, 4.4, 1], [-3.0, -1.0, 0.8], [0.6, 2.8, 0.9], [-7.4, 0.6, 1.1], [6.8, 5.0, 0.8], [7.0, 0.8, 1.0], [-4.8, 4.6, 0.7]].forEach(([x, z, s]) => snowPile(R, x, z, s));
    E.fence(R, -7.8, 5.75, -2.4, 5.75, 0xfff3e0); E.fence(R, -0.1, 5.75, 1.9, 5.75, 0xfff3e0);
    // Schneemann Herr Paragraf
    const sm = E.snowmanAt(R, -4.3, 1.2, 0.35, 1.12);
    const nose = sm.children.find(m => m.isMesh && m.geometry === G.coneLo) || sm.children[2];
    if (nose) nose.visible = flag('paragraf_nase');
    mk(G.cyl, 0x2d2230, { y: 1.72, sx: 0.44, sy: 0.04, sz: 0.44 }, sm); mk(G.cyl, 0x2d2230, { y: 1.95, sx: 0.28, sy: 0.44, sz: 0.28 }, sm);
    mk(G.cyl, 0xe0648f, { y: 1.78, sx: 0.29, sy: 0.08, sz: 0.29 }, sm);
    const para = new THREE.Mesh(G.plane, texMat('para', 128, 128, (g) => { g.fillStyle = '#34456e'; g.font = '700 110px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('§', 64, 68); }));
    para.position.set(0, 0.62, 0.6); para.scale.setScalar(0.42); para.rotation.x = -0.2; sm.add(para);
    [-1, 1].forEach(s => mk(G.cylLo, 0x6b4a36, { x: s * 0.62, y: 0.9, sx: 0.03, sy: 0.6, sz: 0.03, rz: s * -1.1 }, sm));
    const smKey = grp(sm, 0.26, 1.02, 0.3);
    mk(G.sphereLo, 0x4e5568, { sx: 0.09, sy: 0.11, sz: 0.04 }, smKey); mk(G.box, 0xd7dbe3, { y: -0.14, sx: 0.04, sy: 0.18, sz: 0.02 }, smKey);
    smKey.visible = !flag('paragraf_nase');
    // Schlitten
    const sled = grp(R, -6.7, 0, -0.9, 0.7);
    [-1, 1].forEach(s => mk(G.rboxS, 0x8a5a3a, { x: s * 0.3, y: 0.08, sx: 0.07, sy: 0.08, sz: 1.3 }, sled));
    mk(G.rboxS, 0xc49a72, { y: 0.26, sx: 0.72, sy: 0.07, sz: 1.05 }, sled);
    [-0.25, 0.25].forEach(z => mk(G.rboxS, z < 0 ? 0xe8607f : 0xb58ae0, { y: 0.34, z, sx: 0.5, sy: 0.1, sz: 0.4 }, sled));
    E.addCollider(-6.7, -0.9, 0.6);
    // Briefkasten
    const post = grp(R, 2.0, 0, 5.2, -0.3);
    mk(G.box, 0x8a8f9c, { y: 0.55, sx: 0.08, sy: 1.1, sz: 0.08 }, post);
    mk(G.rbox, 0xe8607f, { y: 1.2, sx: 0.55, sy: 0.4, sz: 0.34 }, post);
    mk(G.rboxS, 0xffffff, { y: 1.43, sx: 0.5, sy: 0.07, sz: 0.3 }, post);
    mk(G.box, 0x2d2230, { y: 1.26, z: 0.18, sx: 0.36, sy: 0.04, sz: 0.01 }, post);
    E.addCollider(2.0, 5.2, 0.35);
    // Straßenlaterne
    const lamp = grp(R, -6.3, 0, 5.3);
    mk(G.cylLo, 0x4a5060, { y: 1.5, sx: 0.07, sy: 3.0, sz: 0.07 }, lamp);
    mk(G.sphere, 0xfff2c4, { y: 3.1, s: 0.24, mat: { emissive: 0xffe3a0, ei: 0.9 } }, lamp);
    mk(G.coneLo, 0x4a5060, { y: 3.36, sx: 0.32, sy: 0.22, sz: 0.32 }, lamp);
    mk(G.sphereLo, 0xffffff, { y: 3.5, sx: 0.24, sy: 0.1, sz: 0.24 }, lamp);
    E.addCollider(-6.3, 5.3, 0.3);
    // Einkaufskiste an der Haustür
    const crate = grp(R, 0.35, 0, -3.25, 0.25);
    mk(G.rboxS, 0xc49a72, { y: 0.22, sx: 0.8, sy: 0.44, sz: 0.56 }, crate);
    mk(G.box, 0xa77b5a, { y: 0.3, z: 0.285, sx: 0.8, sy: 0.08, sz: 0.01 }, crate);
    mk(G.cylLo, 0x9bcf7a, { x: -0.2, y: 0.58, z: -0.05, sx: 0.06, sy: 0.5, sz: 0.06, rz: 0.3 }, crate);
    mk(G.sphereLo, 0xd9b386, { x: 0.22, y: 0.48, z: -0.1, s: 0.12 }, crate); mk(G.sphereLo, 0xcfa678, { x: 0.05, y: 0.47, z: -0.16, s: 0.1 }, crate);
    const carrots = grp(crate, 0.1, 0.5, 0.12);
    [-0.1, 0, 0.1].forEach((x, i) => { mk(G.coneLo, 0xf39a4a, { x, y: 0.05, sx: 0.05, sy: 0.34, sz: 0.05, rz: PI / 2 + 0.2 * (i - 1), rx: 0.2 }, carrots); mk(G.sphereLo, 0x6fbf73, { x: x - 0.2, y: 0.06, sx: 0.09, sy: 0.05, sz: 0.05 }, carrots); });
    E.addCollider(0.35, -3.25, 0.5);

    // Fahrzeuge
    const volvo = buildVolvo(R);
    const dcar = E.carAt(R, 0, 0, 0, 0xd9776a);
    const bobby = grp(R);
    mk(G.rbox, 0xe0483f, { y: 0.24, sx: 0.34, sy: 0.22, sz: 0.62 }, bobby);
    [[-0.2, 0.2], [0.2, 0.2], [-0.2, -0.2], [0.2, -0.2]].forEach(([x, z]) => mk(G.cyl, 0x2d2230, { x, y: 0.1, z, sx: 0.1, sy: 0.08, sz: 0.1, rz: PI / 2 }, bobby));
    mk(G.cylLo, 0x2d2230, { y: 0.42, z: 0.2, sx: 0.02, sy: 0.2, sz: 0.02 }, bobby); mk(G.cylLo, 0x2d2230, { y: 0.52, z: 0.2, sx: 0.02, sy: 0.3, sz: 0.02, rz: PI / 2 }, bobby);
    const bins = grp(R);
    [[0, 0x3d4252, 0x5b8fd6], [0.62, 0x3d4252, 0xf2c14e]].forEach(([x, c, lidC]) => { mk(G.rboxS, c, { x, y: 0.5, sx: 0.5, sy: 1.0, sz: 0.55 }, bins); mk(G.rboxS, lidC, { x, y: 1.03, sx: 0.54, sy: 0.08, sz: 0.6 }, bins); mk(G.rboxS, 0xffffff, { x, y: 1.1, sx: 0.44, sy: 0.07, sz: 0.5 }, bins); });
    const trailer = grp(R);
    mk(G.rbox, 0xf2c14e, { y: 0.42, sx: 0.7, sy: 0.5, sz: 0.9 }, trailer);
    mk(G.box, 0xd6f0ff, { y: 0.5, z: 0.2, sx: 0.72, sy: 0.26, sz: 0.4, mat: { opacity: 0.7 } }, trailer);
    [-1, 1].forEach(s => mk(G.cyl, 0x2d2230, { x: s * 0.4, y: 0.2, z: -0.1, sx: 0.2, sy: 0.06, sz: 0.2, rz: PI / 2 }, trailer));
    mk(G.cylLo, 0x8a8f9c, { y: 0.22, z: 0.75, sx: 0.025, sy: 0.7, sz: 0.025, rx: PI / 2 }, trailer);
    mk(G.cylLo, 0xe0483f, { x: 0.3, y: 1.0, z: -0.4, sx: 0.012, sy: 0.9, sz: 0.012 }, trailer); mk(G.coneLo, 0xff8a3c, { x: 0.38, y: 1.38, z: -0.4, sx: 0.09, sy: 0.16, sz: 0.02, rz: -PI / 2 }, trailer);
    const carCols = [];
    const layoutCars = (free) => {
      carCols.forEach(c => c.r = 0); carCols.length = 0;
      const col = (x, z, r) => { const c = { x, z, r }; E.game.colliders.push(c); carCols.push(c); };
      if (!free) {
        volvo.position.set(3.9, 0, -1.3); volvo.rotation.y = 0; col(3.9, -0.5, 1.05); col(3.9, -2.2, 1.05);
        dcar.position.set(3.9, 0, 2.15); dcar.rotation.y = PI / 2; col(3.1, 2.15, 0.95); col(4.7, 2.15, 0.95);
        bobby.position.set(2.75, 0, 3.9); bobby.rotation.y = 0.7;
        bins.position.set(4.6, 0, 3.95); bins.rotation.y = -0.15; col(4.9, 3.95, 0.6);
        trailer.position.set(3.3, 0, 5.2); trailer.rotation.y = 1.2; col(3.3, 5.2, 0.6);
      } else {
        volvo.position.set(2.9, 0, 7.3); volvo.rotation.y = PI / 2; col(2.0, 7.3, 1.0); col(3.8, 7.3, 1.0);
        dcar.position.set(3.9, 0, -1.4); dcar.rotation.y = 0; col(3.9, -0.7, 0.95); col(3.9, -2.2, 0.95);
        bobby.position.set(2.5, 0, 1.6); bobby.rotation.y = -0.4;
        bins.position.set(5.2, 0, 1.2); bins.rotation.y = PI / 2; col(5.2, 1.5, 0.6);
        trailer.position.set(5.1, 0, 3.4); trailer.rotation.y = 0.2; col(5.1, 3.4, 0.6);
      }
    };
    layoutCars(out);
    // Julias Auto an der Straße
    const jcar = E.carAt(R, -4.4, 7.35, -PI / 2, 0xa9c7e8);
    E.addCollider(-5.2, 7.35, 0.95); E.addCollider(-3.6, 7.35, 0.95);

    // Figuren
    E.placeChar(hakima, R, -1.2, -2.75, 0.15);
    E.placeChar(daniel, R, 1.55, 1.5, 1.2);
    E.placeChar(amina, R, -5.45, 2.0, 2.2);
    E.placeChar(rania, R, -3.3, 2.35, -2.4);
    [daniel, amina, rania, E.julia].forEach(c => c.setWinter(true));
    hakima.winter.visible = true; hakima.winterHat.visible = false;
    E.addCollider(-1.2, -2.75, 0.45); E.addCollider(1.55, 1.5, 0.45); E.addCollider(-5.45, 2.0, 0.35); E.addCollider(-3.3, 2.35, 0.35);
    let idle = 2;
    E.onUpdate((dt) => {
      idle -= dt; if (idle > 0 || E.busy) return; idle = E.rand(2.5, 5);
      const r = Math.random();
      if (!flag('bued_auftrag')) hakima.wave(1.4);
      else if (r < 0.4) (Math.random() < 0.5 ? amina : rania).hop();
      else if (r < 0.55 && !flag('daniel_frei')) daniel.hop();
    });

    /* ---------- Abläufe ---------- */
    const giveNose = async () => {
      if (flag('paragraf_nase')) { await E.playScene('bued_kinder_nach'); return; }
      E.removeItem('moehre'); E.setFlag('paragraf_nase'); if (nose) nose.visible = true; E.Sound.place();
      amina.hop(); rania.hop();
      await E.playScene('bued_nase');
      smKey.visible = false; E.addItem('daniel_schluessel');
    };
    const kidsAct = async () => {
      if (flag('vertrag_ok')) { await E.playScene('bued_kinder_ende'); return; }
      if (flag('paragraf_nase')) { if (!has('daniel_schluessel') && !flag('daniel_frei')) E.addItem('daniel_schluessel'); await E.playScene('bued_kinder_nach'); return; }
      E.setFlag('weiss_paragraf');
      await E.playScene('bued_kinder_vor');
      if (has('moehre')) await giveNose();
    };
    const giveKey = async () => {
      E.removeItem('daniel_schluessel'); E.setFlag('daniel_frei'); daniel.hop(); E.Sound.pick();
      await E.playScene('bued_schluessel');
    };
    const danielAct = async () => {
      if (flag('vertrag_ok')) await E.playScene('bued_daniel_ende');
      else if (flag('volvo_frei')) await E.playScene('bued_daniel_volvo');
      else if (flag('daniel_frei')) await E.playScene('bued_daniel_bereit');
      else if (has('daniel_schluessel')) await giveKey();
      else await E.talk('daniel');
    };
    const parkOut = async () => {
      await E.playScene('bued_parken_vor');
      await E.mini('parking', { level: 1, texts: { title: 'Volvo ausparken', intro: 'Die Einfahrt ist ein Schiebepuzzle. Zieh die Fahrzeuge aus dem Weg, bis Hakimas dunkelblauer Volvo rechts zur Ausfahrt rollen kann.' } });
      E.setFlag('volvo_frei');
      await E.fadeOut(); layoutCars(true); await E.fadeIn();
      await E.playScene('bued_parken_nach');
      await E.addHeart('h_volvo');
      if (!flag('tasche_gegeben')) E.addItem('aktentasche');
    };
    const contract = async () => {
      const again = flag('tasche_gegeben');
      E.removeItem('aktentasche'); E.setFlag('tasche_gegeben');
      if (!again) {
        const a0 = amina.group.position.clone(), r0 = rania.group.position.clone();
        amina.moving = rania.moving = true;
        const walk = E.tween(2.6, k => { const e = E.easeInOut(k); amina.group.position.set(E.lerp(a0.x, -2.5, e), 0, E.lerp(a0.z, -1.9, e)); rania.group.position.set(E.lerp(r0.x, -0.3, e), 0, E.lerp(r0.z, -1.6, e)); amina.group.rotation.y = amina.yaw = 0.9; rania.group.rotation.y = rania.yaw = -0.4; });
        await E.playScene('bued_vertrag_vor');
        await walk; amina.moving = rania.moving = false;
      } else await E.playScene('bued_vertrag_wieder');
      await E.mini('clauses', {
        clauses: [
          { text: '§ 1 Die große Lotta betreut Lotti und Lene über Nacht. Liebevoll, geduldig und mit Humor.', bad: false },
          { text: 'Lotta muss ein Pony mitbringen. Ein echtes!!!', bad: true },
          { text: '§ 2 Die Vergütung wird großzügig bemessen und pünktlich gezahlt. Nachtzuschlag inklusive.', bad: false },
          { text: '§ 3 Schlafenszeit ist Schlafenszeit. Verhandlungsversuche der Kinder sind freundlich abzulehnen.', bad: false },
          { text: 'Zum Abendessen gibt es nur Nachtisch.', bad: true },
          { text: '§ 4 Im Notfall sind die Eltern jederzeit erreichbar. In allen anderen Fällen ausdrücklich nicht.', bad: false },
          { text: 'Amina und Rania dürfen auch kommen. Für immer.', bad: true },
          { text: '§ 5 Balu und Bella gelten als Mitbewohner und dürfen bei der Gutenachtgeschichte zuhören.', bad: false },
          { text: 'Ins Bett geht man erst, wenn man will. Also nie.', bad: true },
          { text: '§ 6 Die Eltern verpflichten sich, den Abend zu genießen und nicht alle zehn Minuten anzurufen.', bad: false }
        ],
        texts: {
          title: 'Vertrag prüfen',
          intro: 'Hakima hat den Babysitter-Vertrag für die große Lotta aufgesetzt. Amina und Rania haben heimlich mit Buntstift ergänzt. Tipp alles an, was nach Buntstift klingt, um es zu streichen.',
          win: 'Unterschrieben und wasserdicht. Hakima ist stolz auf dich. Amina und Rania beraten bereits über einen Nachtrag.'
        }
      });
      E.addItem('vertrag', true); E.setFlag('vertrag_ok');
      E.Sound.success(); hakima.hop();
      await E.playScene('bued_vertrag_nach');
      await E.addHeart('h_hakima');
      E.toast('Neu im Inventar: Babysitter-Vertrag', 3000);
    };
    const hakimaAct = async () => {
      if (flag('vertrag_ok')) { if (!has('vertrag')) E.addItem('vertrag', true); await ensureHeart('h_hakima'); await E.talk('hakima', 'danach'); return; }
      if (has('aktentasche') || flag('tasche_gegeben')) { await contract(); return; }
      if (!flag('bued_auftrag')) { await E.talk('hakima', 'start'); E.setFlag('bued_auftrag'); return; }
      await E.talk('hakima', 'warten');
    };
    // Reparatur nach Neuladen an ungünstiger Stelle
    if (out && !has('aktentasche') && !flag('tasche_gegeben') && !flag('vertrag_ok')) E.addItem('aktentasche', true);
    if (flag('paragraf_nase') && !has('daniel_schluessel') && !flag('daniel_frei')) E.addItem('daniel_schluessel', true);

    /* ---------- Hotspots ---------- */
    E.hot('hakima', hakima.group, { kind: 'person', hy: 1.2, r: 1.0, act: hakimaAct, use: { aktentasche: contract, vertrag: async () => E.dialog(['Hakima: Der gehört dir. Gut aufheben. Am besten da, wo die Mädels nicht mit Buntstiften drankommen.']), moehre: async () => E.dialog(['Hakima: Danke, aber der Herr im Vorgarten braucht sie dringender. Er hat keine Nase.']) } });
    E.hot('daniel', daniel.group, { kind: 'person', hy: 1.2, r: 1.0, act: danielAct, use: { daniel_schluessel: giveKey, moehre: async () => E.dialog(['Daniel: Lieb von dir. Aber die hab ich selbst eingekauft. Glaub ich.']) } });
    E.hot('amina', amina.group, { kind: 'person', hy: 0.8, r: 0.8, sy: 1.9, act: kidsAct, use: { moehre: giveNose } });
    E.hot('rania', rania.group, { kind: 'person', hy: 0.8, r: 0.8, sy: 1.8, act: kidsAct, use: { moehre: giveNose } });
    E.hot('bd_paragraf', sm, {
      hy: 1.0, r: 0.9, sy: 2.7, reach: 2.0,
      act: async () => {
        if (has('moehre') && !flag('paragraf_nase')) { await giveNose(); return; }
        if (flag('paragraf_nase')) await E.dialog(['Herr Paragraf, jetzt mit Nase. Er sieht aus, als würde er gleich eine Frist setzen.']);
        else if (E.state.seen.bd_paragraf2) await E.dialog(E.L('places.buedesheim.desc.bd_paragraf'));
        E.state.seen.bd_paragraf2 = true;
      },
      use: { moehre: giveNose }
    });
    E.hot('bd_einkauf', crate, {
      hy: 0.5, r: 0.7, sy: 1.3, reach: 2.0,
      act: async () => {
        if (!flag('moehre_genommen')) { E.setFlag('moehre_genommen'); E.addItem('moehre'); await E.playScene('bued_moehre'); }
        else await E.dialog(['Lauch, Kartoffeln, Möhren. Eine reicht. Der Rest ist fürs Abendessen.']);
      }
    });
    E.hot('bd_volvo', volvo, {
      hy: 1.0, r: 1.2, sy: 2.3, reach: 2.6,
      act: async () => {
        if (flag('volvo_frei')) { await ensureHeart('h_volvo'); await E.playScene('bued_volvo_frei'); return; }
        if (!flag('bued_auftrag')) { await E.playScene('bued_volvo_fremd'); return; }
        if (!flag('daniel_frei')) { await E.playScene('bued_volvo_zu'); return; }
        await parkOut();
      },
      use: { daniel_schluessel: async () => E.dialog(['Falsches Auto. Der Schlüssel gehört zu dem, das quer dahinter steht. Und zu Daniel.']) }
    });
    E.hot('bd_danielauto', dcar, {
      hy: 1.0, r: 1.1, sy: 2.2, reach: 2.6, minor: true,
      act: async () => { if (flag('volvo_frei')) await E.dialog(['Daniels Auto steht jetzt ordentlich in der Einfahrt. Er hat es dreimal kontrolliert.']); else if (E.state.seen.bd_dauto2) await E.dialog(E.L('places.buedesheim.desc.bd_danielauto')); E.state.seen.bd_dauto2 = true; },
      use: { daniel_schluessel: async () => E.dialog(['Du könntest. Aber Daniel schaut schon so sehnsüchtig herüber. Gib ihm lieber den Schlüssel.']) }
    });
    E.hot('bd_briefkasten', post, { hy: 1.2, r: 0.6, sy: 2.0, minor: true, reach: 2.0 });
    E.hot('bd_schlitten', sled, { hy: 0.3, r: 0.7, sy: 1.1, minor: true, reach: 2.0 });
    E.hot('bd_haus', door, { hy: 1.6, r: 0.7, sy: 2.6, minor: true, reach: 2.6 });
    E.hot('bd_juliaauto', jcar, { hy: 1.0, r: 1.1, sy: 2.2, minor: true, reach: 2.6 });
    E.hot('bd_bobbycar', bobby, { hy: 0.3, r: 0.6, sy: 1.0, minor: true, reach: 1.9 });
    E.hot('bd_laterne', lamp, { hy: 2.6, r: 0.6, sy: 3.9, minor: true, reach: 2.2 });

    return { start: [-0.6, 5.0], bounds: { r: 9.0 }, camDist: 21, camCenter: [0, 1], bannerSmall: 'Zwei Stunden später' };
  }

  E.registerPlace('buedesheim', {
    name: 'Büdesheim, bei Hakima',
    build: buildBued,
    open: () => flag('auto_frei'),
    pin: [300, 420],
    icon: `<path d="M-26 12 V-8 L-10 -24 L6 -8 V12Z" fill="#fff6ea" stroke="#d9c7b4" stroke-width="2"/><path d="M-30 -6 L-10 -27 L10 -6Z" fill="#9b5c55"/><rect x="-14" y="-2" width="8" height="14" fill="#2f6f6a"/><rect x="2" y="2" width="30" height="10" rx="4" fill="#23407a"/><path d="M8 2 L12 -6 H26 L30 2Z" fill="#23407a"/><path d="M12.5 1 L14.5 -4 H24.5 L27 1Z" fill="#cfe8f7"/><circle cx="9" cy="13" r="4" fill="#2d2230"/><circle cx="26" cy="13" r="4" fill="#2d2230"/>`,
    lock: 'Ohne Autoschlüssel kommst du hier nicht weg.'
  });

  /* ------------------------------------------------------------------
     5. InVita: Karton „Erster Tag“
     ------------------------------------------------------------------ */
  E.extendPlace('invita', (R) => {
    const done = () => gotHeart('h_praxis') || flag('praxis_eingerichtet');
    const box = grp(R, -1.6, 0, 4.1, 0.3); box.scale.setScalar(1.2);
    mk(G.rboxS, 0xd2a878, { y: 0.4, sx: 1.15, sy: 0.8, sz: 0.85 }, box);
    mk(G.box, 0xe9d2a8, { y: 0.5, z: 0.43, sx: 0.16, sy: 0.6, sz: 0.01 }, box);
    const label = new THREE.Mesh(G.plane, texMat('erstertag', 256, 128, (g) => {
      g.fillStyle = '#fffaf0'; g.fillRect(8, 14, 240, 100); g.strokeStyle = '#c9a878'; g.lineWidth = 4; g.strokeRect(8, 14, 240, 100);
      g.fillStyle = '#5a4553'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 58px Caveat, "Comic Sans MS", cursive'; g.fillText('Erster Tag', 128, 60);
      g.fillStyle = '#e0648f'; g.font = '34px sans-serif'; g.fillText('♥', 216, 92);
    }));
    label.position.set(0, 0.42, 0.435); label.scale.set(1.04, 0.52, 1); box.add(label);
    const flaps = [-1, 1].map(s => { const f = grp(box, s * 0.575, 0.8, 0); mk(G.box, 0xc49a6a, { x: -s * 0.28, sx: 0.56, sy: 0.03, sz: 0.83 }, f); return f; });
    const setOpen = (k) => flaps.forEach((f, i) => { f.rotation.z = (i ? -1 : 1) * (0.04 + k * 2.3); });
    setOpen(done() ? 1 : 0);
    // Inhalt, der oben herausschaut
    const stuff = grp(box, 0, 0.8, 0);
    mk(G.cylLo, 0xf2b89b, { x: -0.25, y: 0.08, z: -0.1, sx: 0.14, sy: 0.2, sz: 0.14 }, stuff);
    [0, 1, 2].forEach(i => mk(G.sphere, 0x8fd18b, { x: -0.25 + (i - 1) * 0.1, y: 0.34 + (i % 2) * 0.08, z: -0.1, sx: 0.08, sy: 0.2, sz: 0.08, rz: (i - 1) * 0.5 }, stuff));
    mk(G.rboxS, 0xffffff, { x: 0.2, y: 0.12, z: 0.05, sx: 0.4, sy: 0.3, sz: 0.04, rx: -0.5 }, stuff);
    mk(G.box, 0xbfe6d4, { x: 0.2, y: 0.125, z: 0.075, sx: 0.32, sy: 0.22, sz: 0.01, rx: -0.5 }, stuff);
    stuff.visible = done();
    E.addCollider(-1.6, 4.1, 0.85);
    E.hot('karton_erster_tag', box, {
      hy: 0.6, r: 0.8, sy: 1.6, reach: 2.0,
      act: async () => {
        if (done()) {
          await ensureHeart('h_praxis');
          await E.playScene('invita_karton_leer');
          if (await E.choose(['Nochmal einrichten, nur zum Spaß', 'Lieber nicht']) === 0) await E.mini('blocks', { texts: { title: 'Praxis einrichten' } });
          return;
        }
        E.Sound.flip && E.Sound.flip(); await E.tween(0.5, k => setOpen(E.easeInOut(k)));
        await E.playScene('invita_karton');
        await E.mini('blocks', { texts: { title: 'Praxis einrichten', intro: 'Leere Räume, volle Kartons. Schieb Liege, Regal und Pflanzen so zurecht, dass ganze Reihen voll werden. Wie damals, nur ohne Rückenschmerzen.', win: 'Eingerichtet! Aus leeren Räumen ist deine Praxis geworden. Genau so hat es angefangen.' } });
        E.setFlag('praxis_eingerichtet'); stuff.visible = true;
        await E.playScene('invita_karton_nach');
        await E.addHeart('h_praxis');
      }
    });
  });

  /* ------------------------------------------------------------------
     6. Gipfel: Truhe am Gipfelkreuz (erst nach dem Fernrohr)
     ------------------------------------------------------------------ */
  E.extendPlace('gipfel', (R) => {
    const solved = () => E.state.digits[2] !== null;
    let made = false;
    const make = (announce) => {
      if (made) return; made = true;
      chest(R, 1.05, -3.25, { id: 'gipfel', ry: -0.25, heart: 'h_gipfel' });
      if (announce) { E.Sound.pick(); E.burst('stars', 16); E.dialog(E.L('scenes.gipfel_truhe')); }
    };
    if (solved()) make(false);
    else E.onUpdate(() => { if (!made && solved() && !E.busy && E.game.input) make(true); });
  });

  /* ------------------------------------------------------------------
     7. Berge: Höhleneingang und Resis Laterne
     ------------------------------------------------------------------ */
  function patchResi() {
    const t = E.T('talks.resi'); if (!t || typeof t !== 'object') return false;
    const opt = { text: 'Hätten Sie eine Laterne für die Höhle?', next: 'laterne', requires: ['hoehle_gesehen', '!laterne_bekommen'], sets: ['laterne_bekommen', 'laterne'] };
    let ok = false;
    ['start', 'danach'].forEach(k => { const n = t[k]; if (n && Array.isArray(n.options)) { if (!n.options.some(o => o && o.next === 'laterne')) n.options.unshift(opt); ok = true; } });
    if (!t.laterne) t.laterne = {
      lines: [
        'Resi: Die Höhle unterm Hummelkogel? Da geht bei uns jeder mal rein, wenn ihm der Kopf zu voll ist. Raus kommt man leichter.',
        'Resi: Nehmen S\' meine Laterne. Die hat schon ganz andere Sorgen heimgeleuchtet. Und keine Angst: Da drin beißt nix.'
      ],
      options: [{ text: 'Danke, Resi.', next: 'end' }]
    };
    return ok;
  }
  patchResi();

  E.extendPlace('berge', (R, cfg, opts) => {
    const patched = patchResi();
    const cave = grp(R, -4.95, 0, -4.25, 0.3);
    [[-0.95, 0.5, 0, 0.75, 1.0], [0.95, 0.45, 0, 0.7, 0.9], [-0.6, 1.35, -0.1, 0.7, 0.6], [0.6, 1.3, -0.1, 0.7, 0.6], [0, 1.75, -0.15, 0.8, 0.5], [-1.5, 0.25, 0.2, 0.5, 0.5], [1.45, 0.22, 0.25, 0.45, 0.45]].forEach(([x, y, z, s, sy], i) =>
      mk(G.sphereLo, i % 2 ? 0x8d90a8 : 0x9a9fb8, { x, y, z, sx: s, sy, sz: s * 0.8 }, cave));
    mk(G.circle, 0x1d182c, { y: 0.62, z: 0.36, sx: 0.62, sy: 0.95, nocast: true, mat: { basic: true } }, cave);
    mk(G.circle, 0x2c2545, { y: 0.5, z: 0.37, sx: 0.4, sy: 0.7, nocast: true, mat: { basic: true } }, cave);
    mk(G.sphereLo, 0xffffff, { y: 2.0, z: -0.1, sx: 0.6, sy: 0.14, sz: 0.4, cast: false }, cave);
    const sgn = grp(cave, -1.7, 0, 0.8, 0.25);
    mk(G.box, 0x8a5a3a, { y: 0.45, sx: 0.07, sy: 0.9, sz: 0.07 }, sgn);
    mk(G.rboxS, 0x8a5a3a, { y: 0.95, sx: 1.0, sy: 0.42, sz: 0.06 }, sgn);
    const sp = new THREE.Mesh(G.plane, E.textSign('Höhle', { size: 96, color: '#5a4b6a', border: '#cfc2dd', bg: '#f6f0ff' }));
    sp.position.set(0, 0.95, 0.04); sp.scale.set(0.95, 0.38, 1); sgn.add(sp);
    const motes = [0, 1, 2].map(() => mk(G.sphereLo, 0xffe9a8, { s: 0.035, nocast: true, mat: { basic: true } }, cave));
    E.onUpdate((dt, t) => motes.forEach((m, i) => m.position.set(Math.sin(t * 0.7 + i * 2) * 0.3, 0.5 + ((t * 0.25 + i / 3) % 1) * 0.9, 0.5 + Math.cos(t * 0.5 + i) * 0.1)));
    E.addCollider(-4.95, -4.5, 0.85);
    const enter = async () => {
      E.setFlag('hoehle_gesehen');
      if (!has('laterne')) {
        if (flag('laterne_bekommen')) E.addItem('laterne', true);
        else if (!patched) { await E.dialog(['Stockfinster. Zum Glück hängt neben dem Eingang eine alte Laterne an einem Haken.']); E.setFlag('laterne_bekommen'); E.addItem('laterne'); return; }
        else { await E.playScene('berge_hoehle_dunkel'); return; }
      }
      await E.playScene('berge_hoehle_rein');
      await E.goPlace('hoehle', { from: 'berge' });
    };
    E.hot('hoehleneingang', cave, { hy: 0.8, r: 1.1, sy: 2.6, reach: 2.6, act: enter, use: { laterne: enter } });
    if (opts && opts.from === 'hoehle') cfg.start = [-4.0, -2.75];
  });

  /* ------------------------------------------------------------------
     8. Die Höhle der Sorgen
     ------------------------------------------------------------------ */
  // Licht der Szene: wird beim Verlassen der Höhle sofort zurückgesetzt
  let savedLight = null;
  const restoreLight = () => {
    if (!savedLight) return;
    E.sun.intensity = savedLight.sunI; E.sun.color.setHex(savedLight.sunC); E.hemi.intensity = savedLight.hemiI;
    E.scene.fog = savedLight.fog; savedLight = null;
  };
  // loadWorld setzt game.levelId vor dem Bauen des nächsten Ortes. Der Haken wird erst beim Betreten der Höhle gesetzt
  // und ruft einen schon vorhandenen Setter (z. B. aus x_finale) weiter auf, damit sich die Module nicht gegenseitig aushebeln.
  let hookSet = null;
  const hookLevel = () => {
    try {
      const d = Object.getOwnPropertyDescriptor(E.game, 'levelId');
      if (d && d.set === hookSet && hookSet) return;
      let val = E.game.levelId; const prev = d && d.set ? d : null;
      hookSet = v => { if (prev) prev.set(v); else val = v; if (v !== 'hoehle') restoreLight(); };
      Object.defineProperty(E.game, 'levelId', { configurable: true, enumerable: true, get: () => prev ? prev.get() : val, set: hookSet });
    } catch (e) { /* dann greift nur das Sicherheitsnetz */ }
  };
  setInterval(() => { if (savedLight && E.game.levelId !== 'hoehle') restoreLight(); }, 150);

  const K = ['hoehle_k1', 'hoehle_k2', 'hoehle_k3'];
  const litCount = () => K.filter(flag).length;
  const allLit = () => litCount() === 3;

  function buildHoehle(R) {
    const C_ROSE = 0xff9fc2, C_GOLD = 0xffd27a, C_MINT = 0x9fe8d0;
    hookLevel();
    if (!savedLight) savedLight = { sunI: E.sun.intensity, sunC: E.sun.color.getHex(), hemiI: E.hemi.intensity, fog: E.scene.fog };
    E.scene.fog = new THREE.Fog(0x191531, 17, 46);
    const coolSky = new THREE.Color(0x8e8cd8), warmSky = new THREE.Color(0xffe6c8), coolGr = new THREE.Color(0x2c2748), warmGr = new THREE.Color(0x7a5f78);
    const tmpC = new THREE.Color(), tmpC2 = new THREE.Color();
    const amb = { v: 0 };
    const setAmb = (v) => {
      amb.v = v; const k = Math.min(1, v / 3), done = Math.max(0, v - 3);
      E.hemi.intensity = 0.66 + k * 0.5 + done * 0.3; E.hemi.color.copy(coolSky).lerp(warmSky, k * 0.8); E.hemi.groundColor.copy(coolGr).lerp(warmGr, k);
      E.sun.intensity = 0.16 + k * 0.5 + done * 0.25; E.sun.color.setHex(0xb9b6ff).lerp(tmpC.setHex(0xffe2c0), k);
      if (E.scene.fog) { E.scene.fog.color.setHex(0x191531).lerp(tmpC.setHex(0x4a3a62), k); E.scene.fog.far = 46 + k * 30; }
      tmpC.setHex(0x15122b).lerp(tmpC2.setHex(0x3a2c5c), k); const top = '#' + tmpC.getHexString();
      tmpC.setHex(0x2a2447).lerp(tmpC2.setHex(0x8a5f86), k);
      E.setSky(top, '#' + tmpC.getHexString());
    };
    const ambTo = (v, dur = 1.4) => { const a = amb.v; return E.tween(dur, k => setAmb(E.lerp(a, v, E.easeInOut(k)))); };
    setAmb(litCount() + (gotHeart('h_mut') ? 1 : 0));
    const musLight = () => { try { window.MUSIC && window.MUSIC.setLight && window.MUSIC.setLight(litCount() / 3); } catch (e) {} };
    musLight(); E.onUpdate((() => { let last = -1, acc = 0; return dt => { acc += dt; if (acc < 0.5) return; acc = 0; const n = litCount(); if (n !== last) { last = n; musLight(); } }; })());

    // Boden und Wände
    E.makeIsland(R, 10, 0x4a4470, 0x2c2748, { rim: 0x5a5484, rock: 0x3a3558 });
    mk(G.circle, 0x554e7e, { y: 0.012, rx: -PI / 2, s: 7.2, cast: false, recv: true }, R);
    const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), col = new THREE.Color();
    const cones = new THREE.InstancedMesh(G.coneLo, M(0xffffff), 96), rocks = new THREE.InstancedMesh(G.sphereLo, M(0xffffff), 64);
    let nc = 0, nr = 0;
    const exitA = Math.atan2(-5.9, 6.4);
    for (let i = 0; i < 46; i++) {
      const a = i / 46 * PI * 2; let d = a - exitA; while (d > PI) d -= PI * 2; while (d < -PI) d += PI * 2;
      if (Math.abs(d) < 0.2) continue;
      const x = Math.cos(a) * 9.3, z = Math.sin(a) * 9.3, back = E.clamp(0.5 - z / 18, 0, 1);
      const h = 0.9 + back * back * 4.2 + (i % 3) * 0.35;
      m4.compose(E.V3(x, h / 2 - 0.1, z), q4, E.V3(0.75 + (i % 2) * 0.25, h, 0.75 + (i % 2) * 0.25)); cones.setMatrixAt(nc, m4);
      cones.setColorAt(nc++, col.set(i % 2 ? 0x4f4a78 : 0x5b5588));
      m4.compose(E.V3(Math.cos(a + 0.07) * 8.7, 0.25, Math.sin(a + 0.07) * 8.7), q4, E.V3(0.7, 0.45 + (i % 3) * 0.12, 0.6)); rocks.setMatrixAt(nr, m4);
      rocks.setColorAt(nr++, col.set(i % 2 ? 0x45406a : 0x524c7c));
    }
    // Stalagmiten im Raum
    const stal = (x, z, h, r = 0.42, c = true) => {
      m4.compose(E.V3(x, h / 2 - 0.05, z), q4, E.V3(r, h, r)); cones.setMatrixAt(nc, m4); cones.setColorAt(nc++, col.set(0x5e5890));
      if (c) E.addCollider(x, z, r * 0.85);
    };
    // Kammer der Truhe: nur hinten ein paar Stalagmiten, sonst offen (davor hängt die Wolkenwand)
    const CH = { x: -0.4, z: -6.1, r: 3.0 };
    [205, 223, 316, 335].forEach((deg, i) => { const a = deg / 180 * PI; stal(CH.x + Math.cos(a) * CH.r, CH.z + Math.sin(a) * CH.r, 2.0 + (i % 2) * 0.6, 0.5); });
    [[2.9, 6.9, 1.6], [-7.6, 2.4, 1.3], [7.4, 2.9, 1.5], [-1.9, 7.4, 1.0], [5.6, 6.0, 0.9], [-7.9, -0.9, 1.7]].forEach(([x, z, h]) => stal(x, z, h, 0.4));
    cones.count = nc; rocks.count = nr; cones.castShadow = true; R.add(cones); R.add(rocks);
    E.particles(R, 46, 8, { h: 5, size: 0.13, tex: E.dotTex, colors: [0xfff1c9, 0xbfe6ff, 0xffc4d8], speed: 0.14, drift: 0.22 });
    let drip = 2.5;
    E.onUpdate((dt) => { drip -= dt; if (drip < 0) { drip = E.rand(2.2, 5.5); E.Sound.tone(E.rand(1100, 1700), 0.09, 'sine', 0.035, 0, 0.7); } });

    // Julias Laterne: Lichtkreis und kleine Lampe in der Hand
    const jl = new THREE.SpotLight(0xffc98a, 4.6, 0, 0.46, 1, 0); R.add(jl); R.add(jl.target);
    const lampG = grp(R);
    mk(G.cylLo, 0x6b5a4a, { y: 0.17, sx: 0.085, sy: 0.03, sz: 0.085, nocast: true }, lampG);
    mk(G.cylLo, 0xffe9a8, { y: 0.07, sx: 0.07, sy: 0.17, sz: 0.07, nocast: true, mat: { basic: true } }, lampG);
    mk(G.cylLo, 0x6b5a4a, { y: -0.03, sx: 0.085, sy: 0.03, sz: 0.085, nocast: true }, lampG);
    mk(new THREE.TorusGeometry(0.07, 0.012, 5, 12, PI), 0x6b5a4a, { y: 0.19, nocast: true }, lampG);
    const lampHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: E.dotTex, color: 0xffd9a0, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    lampHalo.scale.setScalar(1.1); lampHalo.position.y = 0.07; lampG.add(lampHalo);
    const jPool = mk(G.circle, glowMat(0xffc98a, 0.13), { y: 0.03, rx: -PI / 2, s: 3.0, nocast: true }, R);
    E.onUpdate((dt, t) => {
      const j = E.julia.group.position, y = E.julia.yaw || 0, fl = 1 + Math.sin(t * 9) * 0.03 + Math.sin(t * 23) * 0.02;
      jl.position.set(j.x, 8.5, j.z + 2.2); jl.target.position.set(j.x, 0.6, j.z); jl.intensity = 4.6 * fl;
      lampG.position.set(j.x + Math.cos(y) * 0.44 + Math.sin(y) * 0.12, 0.74 + (E.julia.body ? E.julia.body.position.y : 0), j.z - Math.sin(y) * 0.44 + Math.cos(y) * 0.12);
      jPool.position.set(j.x, 0.03, j.z); jPool.material.opacity = 0.13 * fl;
    });

    /* ---------- Bausteine ---------- */
    const crystals = [];
    function makeCrystal(i, x, z, color, scale = 1) {
      const g = grp(R, x, 0, z); g.scale.setScalar(scale);
      [[-0.4, 0.3], [0.42, 0.1], [0.05, -0.42], [0.0, 0.45]].forEach(([rx, rz], k) => mk(G.sphereLo, k % 2 ? 0x4f4a78 : 0x5b5588, { x: rx, y: 0.14, z: rz, sx: 0.36, sy: 0.24, sz: 0.3 }, g));
      const mat = ownToon(0x7d7a9e); mat.emissive = new THREE.Color(color); mat.emissiveIntensity = 0;
      mk(G.oct, mat, { y: 1.0, sx: 0.36, sy: 1.0, sz: 0.36 }, g);
      mk(G.oct, mat, { x: -0.36, y: 0.55, z: 0.1, sx: 0.2, sy: 0.56, sz: 0.2, rz: 0.4 }, g);
      mk(G.oct, mat, { x: 0.34, y: 0.5, z: -0.06, sx: 0.18, sy: 0.5, sz: 0.18, rz: -0.45 }, g);
      mk(G.oct, mat, { x: 0.08, y: 0.4, z: 0.32, sx: 0.14, sy: 0.4, sz: 0.14, rx: 0.5 }, g);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: E.dotTex, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      halo.position.y = 1.05; halo.scale.setScalar(3.4); g.add(halo);
      const pool = mk(G.circle, glowMat(color, 0), { y: 0.035, rx: -PI / 2, s: 3.4, nocast: true }, g);
      const grey = new THREE.Color(0x7d7a9e), bright = new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.35);
      const c = { g, lit: 0, seed: i * 2.1, setLit(k) { c.lit = k; mat.color.copy(grey).lerp(bright, k); } };
      E.onUpdate((dt, t) => { const p = 0.85 + Math.sin(t * 2.2 + c.seed) * 0.15; mat.emissiveIntensity = c.lit * 0.95 * p; halo.material.opacity = c.lit * 0.5 * p; pool.material.opacity = c.lit * 0.26 * p; });
      c.setLit(flag(K[i]) ? 1 : 0);
      crystals[i] = c; return c;
    }
    function makeCloud(x, z, y = 1.45, s = 1, sleepy = false) {
      const g = grp(R, x, y, z); const inner = grp(g); inner.scale.setScalar(s); inner.rotation.x = -0.35;
      const mat = ownToon(0x8a86b8, { opacity: 0.96 }); mat.emissive = new THREE.Color(0x2a2650);
      [[0, 0, 0, 0.5], [0.46, -0.06, 0, 0.38], [-0.46, -0.07, 0.02, 0.36], [0.17, 0.26, -0.02, 0.36], [-0.2, 0.22, -0.05, 0.33]].forEach(([px, py, pz, r]) => mk(G.sphere, mat, { x: px, y: py, z: pz, sx: r, sy: r * 0.9, sz: r * 0.85, nocast: true }, inner));
      const face = grp(inner, 0, -0.02, 0.42);
      const dark = ownToon(0x2d2840, { opacity: 0.99 });
      [-1, 1].forEach(k => {
        mk(G.sphere, dark, { x: k * 0.15, y: 0.02, sx: 0.05, sy: sleepy ? 0.018 : 0.065, sz: 0.03, nocast: true }, face);
        mk(G.box, dark, { x: k * 0.16, y: 0.14, sx: 0.11, sy: 0.022, sz: 0.02, rz: -k * 0.45, nocast: true }, face);
        mk(G.sphere, ownToon(0xf2a6c4, { opacity: 0.7 }), { x: k * 0.27, y: -0.07, z: -0.02, sx: 0.06, sy: 0.04, sz: 0.02, nocast: true }, face);
      });
      mk(G.sphere, dark, { y: -0.1, sx: 0.035, sy: 0.028, sz: 0.02, nocast: true }, face);
      const c = { g, gone: false, seed: x * 1.7 + z };
      E.onUpdate((dt, t) => { if (c.gone) return; inner.position.y = Math.sin(t * 1.4 + c.seed) * 0.12; inner.position.x = Math.sin(t * 0.6 + c.seed) * 0.16; inner.rotation.z = Math.sin(t * 0.9 + c.seed) * 0.07; });
      c.dissolve = async () => {
        c.gone = true; E.Sound.tone(660, 0.5, 'sine', 0.12, 0, 1.5); E.Sound.tone(990, 0.7, 'sine', 0.08, 0.25, 1.3);
        const c0 = mat.color.clone(), c1 = new THREE.Color(0xfff3dc), e1 = new THREE.Color(0xffd9a0), y0 = g.position.y;
        await E.tween(1.9, k => { const e = E.easeInOut(k); mat.color.copy(c0).lerp(c1, Math.min(1, e * 2)); mat.emissive.setHex(0x2a2650).lerp(e1, Math.min(1, e * 2)); g.position.y = y0 + e * 1.5; g.scale.setScalar(1 + Math.sin(e * PI) * 0.25 - e * 0.5); mat.opacity = 0.96 * (1 - Math.max(0, e - 0.45) / 0.55); dark.opacity = Math.max(0, 1 - e * 2.5); face.visible = e < 0.4; });
        g.visible = false;
      };
      return c;
    }

    /* ---------- Kristalle mit Wölkchen ---------- */
    const P1 = [4.7, 3.5], P2 = [-4.9, 2.5], P3 = [-6.0, -3.0];
    makeCrystal(0, P1[0], P1[1], C_ROSE); E.addCollider(P1[0], P1[1], 0.6);
    const k2 = makeCrystal(1, P2[0], P2[1], C_GOLD); E.addCollider(P2[0], P2[1], 0.6);
    makeCrystal(2, P3[0], P3[1], C_MINT, 1.25); E.addCollider(P3[0], P3[1], 0.75);
    const clouds = [flag(K[0]) ? null : makeCloud(3.3, 2.2), flag(K[1]) ? null : makeCloud(-6.1, 3.9), flag(K[2]) ? null : makeCloud(-4.6, -1.9)];
    const cloudHot = [];
    let finale = async () => {};
    const lightCrystal = async (i) => {
      if (flag(K[i])) { await E.playScene('hoehle_licht'); return; }
      await E.playScene('hoehle_anzuenden');
      E.Sound.success();
      const n = litCount();
      await Promise.all([E.tween(1.6, k => crystals[i].setLit(E.easeInOut(k))), ambTo(n + 1, 1.6)]);
      E.burst('stars', 14);
      await E.dialog(E.L('scenes.hoehle_w' + (i + 1)).concat(E.L('scenes.hoehle_a' + (i + 1))));
      if (clouds[i]) await clouds[i].dissolve();
      if (cloudHot[i]) E.disableInteract(cloudHot[i].it);
      E.setFlag(K[i]);
      if (allLit()) await finale();
      else await E.playScene(litCount() === 1 ? 'hoehle_noch2' : 'hoehle_noch1');
    };
    E.hot('hl_k1', crystals[0].g, { hy: 0.9, r: 0.8, sy: 2.4, reach: 2.0, act: () => lightCrystal(0), use: { laterne: () => lightCrystal(0) } });
    const k2hot = E.hot('hl_k2', k2.g, { hy: 0.9, r: 0.8, sy: 2.4, reach: 2.0, act: () => lightCrystal(1), use: { laterne: () => lightCrystal(1) } });
    const k3act = async () => { if (!flag('hoehle_runen')) { await E.playScene('hoehle_k3_schlaeft'); return; } await lightCrystal(2); };
    E.hot('hl_k3', crystals[2].g, { hy: 1.1, r: 0.9, sy: 2.9, reach: 2.2, act: k3act, use: { laterne: k3act } });
    clouds.forEach((c, i) => { if (c) cloudHot[i] = E.hot('hl_w' + (i + 1), c.g, { hy: 0, r: 0.7, sy: 0.9, reach: 2.6, minor: true, act: async () => { E.Sound.tone(300, 0.3, 'sine', 0.06, 0, 0.8); await E.playScene('hoehle_w' + (i + 1)); } }); });

    /* ---------- Schiebeblock ---------- */
    const CELLS = [0.4, -1.0, -2.4], BZ = 3.3;
    mk(G.box, 0x38335a, { x: -1.0, y: 0.02, z: BZ, sx: 3.9, sy: 0.03, sz: 0.5, cast: false, recv: true }, R);
    [-1, 1].forEach(s => mk(G.box, 0x6a6496, { x: -1.0, y: 0.035, z: BZ + s * 0.27, sx: 3.9, sy: 0.04, sz: 0.05, cast: false }, R));
    const plate = grp(R, CELLS[2], 0, BZ);
    mk(G.cyl, 0x6a6496, { y: 0.03, sx: 0.85, sy: 0.05, sz: 0.85, cast: false, recv: true }, plate);
    const plateGlow = mk(G.circle, glowMat(C_GOLD, 0.25), { y: 0.065, rx: -PI / 2, s: 0.62, nocast: true }, plate);
    let cell = flag('hoehle_block') ? 2 : 0;
    const block = grp(R, CELLS[cell], 0, BZ);
    mk(G.rbox, 0x7a74a6, { y: 0.52, sx: 1.05, sy: 1.0, sz: 1.05 }, block);
    mk(G.rboxS, 0x8e88b8, { y: 1.02, sx: 0.8, sy: 0.06, sz: 0.8 }, block);
    const spiral = new THREE.Mesh(G.plane, texMat('spirale', 128, 128, (g) => { g.strokeStyle = '#3a3558'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); for (let a = 0; a < 15; a += 0.2) { const r = 6 + a * 3.2; const x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r; if (a === 0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); }));
    spiral.position.set(0, 0.55, 0.535); spiral.scale.setScalar(0.7); block.add(spiral);
    const bcol = { x: CELLS[cell], z: BZ, r: 0.72 }; E.game.colliders.push(bcol);
    const riseK2 = (k) => { k2.g.position.y = -2.6 * (1 - k); k2.g.visible = k > 0.01; };
    riseK2(flag('hoehle_block') ? 1 : 0);
    if (!flag('hoehle_block')) E.disableInteract(k2hot.it);
    E.onUpdate((dt, t) => { plateGlow.material.opacity = flag('hoehle_block') ? 0.5 : 0.2 + Math.sin(t * 2.4) * 0.1; });
    E.hot('hl_block', block, {
      hy: 0.6, r: 0.8, sy: 1.7, reach: 1.75,
      act: async () => {
        if (flag('hoehle_block')) { await E.playScene('hoehle_block_fest'); return; }
        const j = E.julia.group.position, dx = block.position.x - j.x, dz = block.position.z - j.z;
        if (Math.abs(dx) < Math.abs(dz) * 0.8) { await E.playScene('hoehle_block_seite'); return; }
        const next = cell + (dx < 0 ? 1 : -1);
        if (next < 0 || next > 2) { await E.playScene('hoehle_block_wand'); return; }
        const x0 = block.position.x, x1 = CELLS[next], jx0 = j.x;
        E.Sound.slide(); E.Sound.tone(90, 0.5, 'sawtooth', 0.05, 0, 0.8);
        E.julia.moving = true;
        await E.tween(0.75, k => { const e = E.easeInOut(k); block.position.x = E.lerp(x0, x1, e); j.x = jx0 + (x1 - x0) * e; });
        E.julia.moving = false; cell = next; bcol.x = x1;
        if (cell === 2) {
          E.setFlag('hoehle_block'); E.Sound.place(); E.Sound.tone(70, 0.9, 'sawtooth', 0.06, 0.1, 0.7);
          E.game.camOverride = plate;
          await E.tween(1.8, k => { riseK2(E.easeInOut(k)); k2.g.position.x = P2[0] + Math.sin(k * 40) * 0.03 * (1 - k); });
          E.enableInteract(k2hot.it);
          await E.playScene('hoehle_block_ziel');
          E.game.camOverride = null;
        }
      }
    });
    E.hot('hl_platte', plate, { hy: 0.1, r: 0.6, sy: 0.7, reach: 2.0, minor: true });

    /* ---------- Runensteine ---------- */
    const drawSym = {
      herz: (g) => { g.translate(64, 70); g.scale(3.3, 3.3); g.beginPath(); g.moveTo(0, 12); g.bezierCurveTo(-18, 0, -14, -16, 0, -8); g.bezierCurveTo(14, -16, 18, 0, 0, 12); g.fill(); },
      sterne: (g) => { [[42, 52, 26], [88, 80, 22]].forEach(([cx, cy, r]) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); g.fill(); }); },
      haus: (g) => { g.beginPath(); g.moveTo(64, 22); g.lineTo(104, 58); g.lineTo(92, 58); g.lineTo(92, 102); g.lineTo(36, 102); g.lineTo(36, 58); g.lineTo(24, 58); g.closePath(); g.fill(); g.globalCompositeOperation = 'destination-out'; g.fillRect(56, 72, 16, 30); }
    };
    const ORDER = ['herz', 'sterne', 'haus'];
    const stones = {}; let seq = [], runeBusy = false;
    const litCol = new THREE.Color(0xfffbe6);
    [['haus', -7.0, -0.3, 0.5], ['herz', -5.4, 0.5, 0.2], ['sterne', -3.9, -0.3, -0.2]].forEach(([key, x, z, ry]) => {
      const g = grp(R, x, 0, z, ry);
      const mat = ownToon(0x6f6a9a); mat.emissive = new THREE.Color(C_MINT); mat.emissiveIntensity = 0;
      mk(G.rbox, mat, { y: 0.62, sx: 0.85, sy: 1.25, sz: 0.5 }, g);
      mk(G.sphereLo, 0x4f4a78, { y: 0.08, sx: 0.6, sy: 0.16, sz: 0.45 }, g);
      const sm = texMat('rune_' + key, 128, 128, (c) => { c.fillStyle = '#fff'; drawSym[key](c); }, { color: 0x3d3862 });
      const sym = new THREE.Mesh(G.plane, sm); sym.position.set(0, 0.74, 0.262); sym.scale.setScalar(0.6); g.add(sym);
      const s = { g, on: 0, set(k) { s.on = k; mat.emissiveIntensity = k * 0.55; sm.color.setHex(0x3d3862).lerp(litCol, k); } };
      s.set(flag('hoehle_runen') ? 1 : 0); stones[key] = s; E.addCollider(x, z, 0.5);
      E.hot('hl_stein_' + key, g, {
        hy: 0.8, r: 0.7, sy: 1.9, reach: 1.9,
        act: async () => {
          if (flag('hoehle_runen')) { await E.playScene('hoehle_runen_fertig'); return; }
          if (runeBusy || seq.includes(key)) return;
          runeBusy = true; seq.push(key);
          E.Sound.tone([523, 659, 784][seq.length - 1], 0.5, 'sine', 0.2);
          await E.tween(0.35, k => s.set(k));
          const ok = seq.every((k, i) => k === ORDER[i]);
          if (!ok) {
            await E.sleep(350); E.Sound.buzz();
            const wrong = seq.slice(); seq = [];
            await E.tween(0.5, k => wrong.forEach(n => stones[n].set(1 - k)));
            await E.playScene('hoehle_runen_falsch');
          } else if (seq.length === 3) {
            E.setFlag('hoehle_runen'); E.Sound.success();
            await E.playScene('hoehle_runen_ok');
          }
          runeBusy = false;
        }
      });
    });
    // Inschrift
    const tab = grp(R, -2.6, 0, -2.5, 0.35);
    mk(G.rbox, 0x6a6496, { y: 0.7, sx: 1.5, sy: 1.4, sz: 0.5, rx: -0.12 }, tab);
    mk(G.sphereLo, 0x4f4a78, { x: -0.7, y: 0.2, z: 0.1, sx: 0.5, sy: 0.3, sz: 0.4 }, tab);
    const ins = new THREE.Mesh(G.plane, texMat('inschrift', 256, 256, (g) => {
      g.strokeStyle = '#d9d4f2'; g.fillStyle = '#d9d4f2'; g.lineWidth = 5; g.lineCap = 'round';
      [58, 106, 196].forEach(y => { g.beginPath(); g.moveTo(40, y); g.bezierCurveTo(90, y - 9, 150, y + 9, 216, y); g.stroke(); });
      g.save(); g.translate(128, 150); g.scale(1.1, 1.1); g.beginPath(); g.moveTo(0, 12); g.bezierCurveTo(-18, 0, -14, -16, 0, -8); g.bezierCurveTo(14, -16, 18, 0, 0, 12); g.fill(); g.restore();
    }, { opacity: 0.85 }));
    ins.position.set(0, 0.78, 0.275); ins.rotation.x = -0.12; ins.scale.set(1.2, 1.2, 1); tab.add(ins);
    E.addCollider(-2.6, -2.5, 0.8);
    E.hot('hl_inschrift', tab, { hy: 0.9, r: 0.8, sy: 2.0, reach: 2.1 });

    /* ---------- Truhenkammer, große Wolke ---------- */
    const GAP = [CH.x, CH.z + CH.r];
    const gateCols = [];
    for (let deg = 0; deg < 360; deg += 12) { const a = deg / 180 * PI; const c = { x: CH.x + Math.cos(a) * CH.r, z: CH.z + Math.sin(a) * CH.r, r: allLit() ? -10 : 0.62 }; E.game.colliders.push(c); gateCols.push(c); }
    const big = allLit() ? null : makeCloud(GAP[0], GAP[1], 1.55, 2.3, true);
    const sideClouds = allLit() ? [] : [[38, 1.55], [142, 1.55], [-8, 1.25], [188, 1.25]].map(([deg, sc]) => { const a = deg / 180 * PI; return makeCloud(CH.x + Math.cos(a) * CH.r, CH.z + Math.sin(a) * CH.r, 1.3, sc, true); });
    let bigHot = null;
    if (big) bigHot = E.hot('hl_nebel', big.g, { hy: 0, r: 1.3, sy: 1.6, reach: 3.0 });
    mk(G.cyl, 0x6a6496, { x: CH.x, y: 0.03, z: CH.z, sx: 1.9, sy: 0.06, sz: 1.9, cast: false, recv: true }, R);
    mk(new THREE.TorusGeometry(1.9, 0.07, 6, 40), 0x8e88b8, { x: CH.x, y: 0.06, z: CH.z, rx: PI / 2, cast: false }, R);
    const chGlow = mk(G.circle, glowMat(0xffd9a0, 0), { x: CH.x, y: 0.07, z: CH.z, rx: -PI / 2, s: 2.6, nocast: true }, R);
    const chHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: E.dotTex, color: 0xffe2b0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    chHalo.position.set(CH.x, 1.3, CH.z); chHalo.scale.setScalar(6.5); chHalo.visible = false; R.add(chHalo);
    const beam = mk(new THREE.CylinderGeometry(0.7, 1.5, 6, 20, 1, true), glowMat(0xffe9c0, 0), { x: CH.x, y: 3.0, z: CH.z, nocast: true }, R);
    beam.visible = false;
    beam.material.map = tex('strahl', 8, 64, (g) => { const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, '#000'); gr.addColorStop(0.5, '#777'); gr.addColorStop(1, '#fff'); g.fillStyle = gr; g.fillRect(0, 0, 8, 64); });
    const chLight = new THREE.PointLight(0xffd9a0, 0, 10, 1.4); chLight.position.set(CH.x, 3.6, CH.z + 0.8); R.add(chLight);
    const chamber = { k: allLit() ? 1 : 0 };
    E.onUpdate((dt, t) => { const p = 0.88 + Math.sin(t * 1.7) * 0.12, k = chamber.k; chGlow.material.opacity = k * 0.3 * p; chHalo.material.opacity = k * 0.26 * p; beam.material.opacity = k * 0.16 * p; chLight.intensity = k * 9 * p; });
    [[-2.1, -5.2], [1.3, -5.0], [-1.9, -7.4], [1.2, -7.5]].forEach(([x, z], i) => { const c = [C_ROSE, C_GOLD, C_MINT, C_GOLD][i]; const m = ownToon(0xffffff); m.color.setHex(c); m.emissive = new THREE.Color(c); m.emissiveIntensity = 0.5; mk(G.oct, m, { x, y: 0.3, z, sx: 0.14, sy: 0.4, sz: 0.14, rz: (i - 1.5) * 0.2 }, R); });
    let hearts = null;
    const addHearts = () => {
      const list = [];
      for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: E.heartTex, transparent: true, depthWrite: false, opacity: 0 })); s.scale.setScalar(0.34); R.add(s); list.push(s); }
      E.onUpdate((dt, t) => list.forEach((s, i) => { const k = (t * 0.16 + i / 7) % 1, a = i * 2.4 + t * 0.4; s.position.set(CH.x + Math.cos(a) * (0.5 + (i % 3) * 0.35), 0.7 + k * 3.6, CH.z + Math.sin(a) * 0.6); s.material.opacity = Math.sin(k * PI) * 0.85; }));
      return list;
    };
    if (allLit()) hearts = addHearts();
    finale = async () => {
      const lines = E.L('scenes.hoehle_finale');
      if (big) E.game.camOverride = big.g;
      await E.dialog(lines.slice(0, 4));
      E.Sound.fanfare();
      await Promise.all([big ? big.dissolve() : E.sleep(10), ...sideClouds.map(c => c.dissolve()), ambTo(3, 2.0), E.tween(2.0, k => { chamber.k = E.easeInOut(k); })]);
      gateCols.forEach(c => c.r = -10); if (bigHot) E.disableInteract(bigHot.it);
      if (!hearts) hearts = addHearts();
      await E.dialog(lines.slice(4));
      E.game.camOverride = null;
    };
    // Sicherheitsnetz: Leuchten alle drei Kristalle, ist die Kammer garantiert offen (auch wenn die Szene unterbrochen wurde)
    let openT = 0;
    E.onUpdate((dt) => { if (!allLit()) return; openT += dt; if (openT < 6 && E.busy) return; gateCols.forEach(c => c.r = -10); if (chamber.k < 1) chamber.k = Math.min(1, chamber.k + dt); if (openT > 6) { if (big && big.g) big.g.visible = false; sideClouds.forEach(c => { if (c && c.g) c.g.visible = false; }); if (bigHot && bigHot.it.enabled) E.disableInteract(bigHot.it); } });
    const hotBefore = new Set(Object.keys(E.game.hot));
    chest(R, CH.x, CH.z - 0.2, {
      id: 'hoehle_mut', ry: 0, heart: 'h_mut',
      locked: () => allLit() ? null : E.L('scenes.hoehle_truhe_zu')[0],
      onOpen: async () => { E.setFlag('hoehle_fertig'); E.burst('heart', 40); await ambTo(4, 1.6); await E.playScene('hoehle_truhe_nach'); }
    });

    const chestKey = Object.keys(E.game.hot).find(k => !hotBefore.has(k));
    if (chestKey && !E.game.hot[chestKey].onFar) E.game.hot[chestKey].onFar = async () => { if (!allLit()) await E.playScene('hoehle_truhe_zu'); else { const hsC = E.game.hot[chestKey], jp = E.julia.group.position; E.player.target = null; await E.tween(0.5, k => { jp.x += (CH.x - jp.x) * k; jp.z += (CH.z + 1.15 - jp.z) * k; }); jp.set(CH.x, jp.y, CH.z + 1.15); E.julia.faceTo(0, -1, 1, 1); await hsC.act(); } };

    /* ---------- Deko ---------- */
    const pond = grp(R, 2.4, 0, -1.1);
    mk(G.cyl, 0x5fa8d8, { y: 0.02, sx: 1.5, sy: 0.05, sz: 1.15, cast: false, recv: true, mat: { opacity: 0.85 } }, pond);
    mk(new THREE.TorusGeometry(1, 0.1, 6, 30), 0x6a6496, { y: 0.04, sx: 1.52, sy: 1.17, rx: PI / 2, cast: false }, pond);
    const pondGlow = mk(G.circle, glowMat(0x8fd8ff, 0.16), { y: 0.06, rx: -PI / 2, sx: 1.2, sy: 0.9, nocast: true }, pond);
    const ring = mk(new THREE.RingGeometry(0.8, 0.9, 24), glowMat(0xcfeeff, 0.3), { y: 0.065, rx: -PI / 2, nocast: true }, pond);
    E.onUpdate((dt, t) => { const k = (t * 0.45) % 1; ring.scale.setScalar(0.15 + k * 1.0); ring.material.opacity = 0.35 * (1 - k); pondGlow.material.opacity = 0.14 + Math.sin(t * 1.3) * 0.04; });
    E.addCollider(2.4, -1.1, 1.25);
    E.hot('hl_teich', pond, { hy: 0.1, r: 1.0, sy: 0.9, reach: 2.6, minor: true });
    const shrooms = grp(R, 7.0, 0, -0.4);
    [[0, 0, 1], [0.45, 0.25, 0.7], [-0.35, 0.35, 0.8], [0.15, -0.4, 0.55], [-0.5, -0.2, 0.5]].forEach(([x, z, s], i) => {
      mk(G.cylLo, 0xe9e4ff, { x, y: 0.18 * s, z, sx: 0.06 * s, sy: 0.36 * s, sz: 0.06 * s }, shrooms);
      mk(G.sphere, [0x9fe8d0, 0xbfe6ff, 0xffc4e0][i % 3], { x, y: 0.38 * s, z, sx: 0.22 * s, sy: 0.13 * s, sz: 0.22 * s, mat: { emissive: [0x4fd8b0, 0x6fc0ff, 0xff8fc0][i % 3], ei: 0.9 } }, shrooms);
    });
    mk(G.circle, glowMat(0x9fe8d0, 0.14), { y: 0.03, rx: -PI / 2, s: 1.3, nocast: true }, shrooms);
    E.hot('hl_pilze', shrooms, { hy: 0.3, r: 0.7, sy: 1.0, reach: 2.2, minor: true });
    const drop = grp(R, 1.2, 0, 6.6);
    mk(G.coneLo, 0x6a6496, { y: 1.0, sx: 0.55, sy: 2.0, sz: 0.55 }, drop); mk(G.coneLo, 0x7a74a6, { x: 0.5, y: 0.5, z: 0.2, sx: 0.3, sy: 1.0, sz: 0.3 }, drop);
    mk(G.sphereLo, 0xbfe6ff, { y: 2.02, s: 0.06, mat: { basic: true } }, drop);
    E.addCollider(1.2, 6.6, 0.6);
    E.hot('hl_tropfstein', drop, { hy: 1.0, r: 0.7, sy: 2.5, reach: 2.2, minor: true });

    /* ---------- Ausgang ---------- */
    const exit = grp(R, 6.4, 0, -6.0, 0.3);
    [[-1.4, 0.75, 0.8, 1.5], [1.4, 0.7, 0.8, 1.4], [-0.95, 2.1, 0.75, 0.75], [0.95, 2.05, 0.75, 0.75], [0, 2.6, 0.95, 0.6]].forEach(([x, y, s, sy], i) => mk(G.sphereLo, i % 2 ? 0x524c7c : 0x5e5890, { x, y, z: -0.25, sx: s, sy, sz: 0.8 }, exit));
    mk(G.circle, new THREE.MeshBasicMaterial({ map: tex('ausgang', 64, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#cfe6ff'); gr.addColorStop(0.55, '#fff6dc'); gr.addColorStop(1, '#ffe9b8'); g.fillStyle = gr; g.fillRect(0, 0, 64, 128); g.fillStyle = '#8fc496'; g.beginPath(); g.moveTo(0, 128); g.lineTo(0, 104); g.lineTo(14, 80); g.lineTo(24, 100); g.lineTo(38, 74); g.lineTo(52, 102); g.lineTo(64, 90); g.lineTo(64, 128); g.fill(); }), fog: false }), { y: 1.0, z: 0.2, sx: 1.05, sy: 1.6, nocast: true }, exit);
    const exHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: E.dotTex, color: 0xfff1d0, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }));
    exHalo.position.set(0, 1.2, 0.5); exHalo.scale.setScalar(4.2); exit.add(exHalo);
    mk(G.circle, glowMat(0xfff1d0, 0.22), { y: 0.03, z: 1.5, rx: -PI / 2, sx: 1.1, sy: 1.8, nocast: true }, exit);
    E.addCollider(6.5, -6.2, 1.1);
    E.hot('hl_ausgang', exit, {
      hy: 1.0, r: 1.0, sy: 2.9, reach: 2.6,
      act: async () => {
        if (await E.choose(['Zurück ins Tal', 'Noch hierbleiben']) !== 0) return;
        await E.playScene('hoehle_raus'); await E.goPlace('berge', { from: 'hoehle' });
      }
    });

    return { start: [5.4, -3.9], bounds: { r: 8.5 }, camDist: 17.5, camCenter: [0, -0.5], bannerSmall: 'Unter dem Hummelkogel', hudSmall: 'Im Hummelkogel' };
  }

  E.registerPlace('hoehle', { name: 'Die Höhle der Sorgen', build: buildHoehle, open: () => flag('berge_frei') });

  /* ------------------------------------------------------------------
     9. Hinweise
     ------------------------------------------------------------------ */
  E.EXT.hint.push(() => {
    const p = E.state.place, d = E.state.digits;
    if (p === 'buedesheim') {
      if (flag('vertrag_ok')) return null;
      if (!flag('bued_auftrag')) return 'bued_hakima';
      if (has('aktentasche') || flag('tasche_gegeben') || flag('volvo_frei')) return 'bued_vertrag';
      if (flag('daniel_frei')) return 'bued_volvo';
      if (has('daniel_schluessel')) return 'bued_daniel';
      return has('moehre') ? 'bued_nase' : 'bued_moehre';
    }
    if (p === 'hoehle') {
      if (gotHeart('h_mut')) return null;
      if (!flag(K[0])) return 'hoehle_k1';
      if (!flag('hoehle_block')) return 'hoehle_block';
      if (!flag(K[1])) return 'hoehle_k2';
      if (!flag('hoehle_runen')) return 'hoehle_runen';
      if (!flag(K[2])) return 'hoehle_k3';
      return 'hoehle_truhe';
    }
    if (p === 'gipfel' && d[2] !== null && !gotHeart('h_gipfel')) return 'gipfel_truhe';
    if (p === 'berge' && d[2] !== null && !gotHeart('h_mut')) return (flag('hoehle_gesehen') && !has('laterne')) ? 'hoehle_laterne' : 'hoehle_eingang';
    if (p === 'invita' && d[1] !== null && flag('berge_frei') && !gotHeart('h_praxis')) return 'invita_karton';
    return null;
  });

  /* ------------------------------------------------------------------
     10. Debug-Einstiege
     ------------------------------------------------------------------ */
  const dbg = (flags, items, place, extra) => async () => {
    const s = E.state; s.flags.auto_frei = true; s.flags.berge_frei = true; s.seen.place_hof = true;
    (flags || []).forEach(f => s.flags[f] = true); (items || []).forEach(i => { if (!s.inv.includes(i)) s.inv.push(i); });
    if (extra) extra(s);
    await E.goPlace(place);
  };
  const B1 = ['bued_auftrag', 'moehre_genommen', 'paragraf_nase', 'daniel_frei'], H0 = ['hoehle_gesehen', 'laterne_bekommen'];
  Object.assign(E.EXT.debug, {
    bued: dbg([], [], 'buedesheim'),
    bued2: dbg(B1, [], 'buedesheim', s => { s.seen.place_buedesheim = true; }),
    bued3: dbg(B1.concat('volvo_frei'), ['aktentasche'], 'buedesheim', s => { s.seen.place_buedesheim = true; s.hearts.push('h_volvo'); }),
    bued4: dbg(B1.concat('volvo_frei', 'tasche_gegeben', 'vertrag_ok'), ['vertrag'], 'buedesheim', s => { s.seen.place_buedesheim = true; s.hearts.push('h_volvo', 'h_hakima'); }),
    hoehle: dbg(H0, ['laterne'], 'hoehle'),
    hoehle2: dbg(H0.concat('hoehle_k1', 'hoehle_block', 'hoehle_k2'), ['laterne'], 'hoehle', s => { s.seen.place_hoehle = true; }),
    hoehle3: dbg(H0.concat('hoehle_k1', 'hoehle_block', 'hoehle_k2', 'hoehle_runen', 'hoehle_k3'), ['laterne'], 'hoehle', s => { s.seen.place_hoehle = true; }),
    bergehoehle: dbg(['rehe_weg', 'resi_geholfen'], [], 'berge', s => { s.seen.place_berge = true; }),
    gipfel2: dbg(['rehe_weg', 'ticket_benutzt'], [], 'gipfel', s => { s.digits[2] = 1; s.seen.place_gipfel = true; }),
    invita2: dbg([], [], 'invita', s => { s.seen.place_invita = true; })
  });
}
