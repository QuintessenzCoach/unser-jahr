// x_fronderath.js: Scheune (Party zum 40.), Fitnessraum im alten Stall, Nachbarn Fronderath 6
// Orte: scheune, fitness, nachbarn. Herzbriefe: h_boogie, h_fitness, h_sonntag, h_nachbarn.
export default function install(E) {
  const { THREE, G, M, mk, grp } = E;
  const flag = f => E.flag(f), setFlag = f => E.setFlag(f);
  const has = id => E.has(id);
  const gotHeart = id => (E.state.hearts || []).includes(id);
  const gotPhoto = id => (E.state.photos || []).includes(id);
  const say = lines => E.dialog(lines);
  const scene = key => E.playScene(key, []);
  const seenOnce = k => { const was = !!E.state.seen[k]; E.state.seen[k] = true; return was; };

  /* =====================================================================
     Texte
     ===================================================================== */
  E.mergeStory({
    places: {
      scheune: {
        name: 'Die Scheune',
        enter: [
          'Die Scheune. Es riecht nach Stroh, nach Holz und ein kleines bisschen nach April.',
          'An der Wand hängt noch die goldene 40 von Jannis\' Party. Aufgeräumt ist fast alles. Die Girlande bleibt wohl aus Prinzip.',
          'Nur die Musikbox in der Ecke ist dunkel. Schade eigentlich.'
        ],
        desc: {
          sch_box: ['Die alte Musikbox. Im April lief sie bis tief in die Nacht. Jetzt ist sie dunkel und stumm.'],
          sch_kasten: ['Der Sicherungskasten der Scheune. Ein Steckplatz ist leer.', 'Daneben klebt ein Zettel in Jannis\' Schrift: Sicherung kurz nach hinten ausgeliehen. Bringe ich gleich zurück. J.', 'Der Zettel ist vom April.'],
          sch_fotowand: ['Die Fotowand von der Party. Auf jedem zweiten Bild tanzt ihr. Auf den anderen esst ihr Kuchen.', 'Dazwischen klemmt eine leere Plattenhülle. Auf dem Zettel daran steht: Platte sicher verstaut. Weich gelagert. J.'],
          sch_stroh: ['Strohballen, vom Fest noch als Sitzecke gestapelt. Gemütlicher, als es aussieht. Piekst aber.'],
          sch_girlande: ['Eine goldene 40. Jannis sagt, die hängt nur noch da, weil die Leiter gerade woanders ist. Seit April.'],
          sch_tanz: ['Die Tanzfläche. Wenn du genau hinhörst, knarzt sie noch im Boogie-Takt.'],
          sch_tisch: ['Ein Stehtisch mit Luftschlangen und einem einsamen Partyhut.', 'Der Hut hat die Party offensichtlich besser überstanden als manche Gäste.'],
          sch_tor: ['Das Scheunentor. Draußen liegt der Hof im Schnee.'],
          sch_tuer: ['Eine Tür mit einem kleinen Schild: Fitness. Dahinter liegt der alte Stall.']
        },
        items: {
          schallplatte: { name: 'Schallplatte', desc: 'Eine Schallplatte mit Boogie-Woogie. Auf dem Etikett steht mit Filzstift: April. Lauter drehen.' },
          sicherung: { name: 'Sicherung', desc: 'Eine Sicherung. Klein, unscheinbar und seit April schmerzlich vermisst.' }
        }
      },
      fitness: {
        name: 'Der Fitnessraum',
        enter: [
          'Der alte Stall. Ziegelwand, offenes Gebälk, und mittendrin glänzt die Kraftstation wie ein gelandetes Raumschiff.',
          'Jannis\' Geschenk zum 40. Und, ganz unter uns, der Raum, den ihr zwei ziemlich intensiv nutzt.'
        ],
        desc: {
          fit_station: ['Die Kraftstation. Silbern, schwarz gepolstert und erstaunlich oft besetzt. Meistens von einem von euch. Manchmal von jemand Kleinerem.'],
          fit_karton: ['Ein Karton, seit dem Aufbau im April hier. Jannis nennt das Lagerhaltung.'],
          fit_stuhl: ['Ein weißer Stuhl mit Handtuch. Offiziell für Pausen.', 'Inoffiziell der beste Platz im Haus, um dem anderen beim Training zuzusehen.'],
          fit_decke: ['Die blaue Umzugsdecke. Balu hält sie für sein Bett. Niemand hat ihm je widersprochen.'],
          fit_hantel: ['Eine Langhantel auf dem Ständer. Daneben liegen sechs Scheiben und ein Zettel von Jannis.'],
          fit_balken: ['Offenes Gebälk, alte Ziegel und Dämmwolle in den Ritzen. Jannis sagt dazu: Loft-Charakter.'],
          fit_tuer: ['Die Tür zurück in die Scheune.']
        }
      },
      nachbarn: {
        name: 'Fronderath 6',
        enter: [
          'Fronderath 6. Roter Klinker, warmes Licht in den Fenstern, und auf der Terrasse ist der lange Tisch schon gedeckt.',
          'Das gemeinsame Sonntagsessen fällt nie aus. Auch nicht, wenn Heiligabend ist und streng genommen gar kein Sonntag.',
          'Max: Wuff!'
        ],
        desc: {
          nb_tuer: ['Die anthrazitfarbene Haustür von Nummer 6.', 'Geklingelt wird hier selten. Meistens steht sowieso schon jemand in der Tür und winkt.'],
          nb_fenster: ['Hinter dem Fenster leuchtet die Wohnküche. Am Kühlschrank hängen Bilder von Ella.', 'Eins zeigt eindeutig Balu. Oder eine Kuh. Bei Balu ist das schwer zu sagen.'],
          nb_tisch: ['Der lange Tisch. Zwei Familien, vier Kinder und drei Hunde unter der Tischplatte. Es passt immer irgendwie.'],
          nb_tanne: ['Eine verschneite Tanne. Darunter liegen Zapfen. Schöne Zapfen und Krümelzapfen.'],
          nb_schneemann: ['Ein Schneemann. Die Möhrennase fehlt, und Max guckt auffällig unbeteiligt.', 'Als Arm hat er eine kleine rote Schaufel.'],
          nb_laden: ['Eine Obstkiste mit einem Pappschild: LADEN. Geöffnet, solange die Chefin Lust hat.'],
          nb_topf: ['Ein großer Topf über der Feuerschale. Es dampft vielversprechend.'],
          nb_tor: ['Das Gartentor. Dahinter geht es die paar Schritte zurück auf euren Hof.']
        },
        items: {
          zapfen: { name: 'Tannenzapfen', desc: 'Ein besonders schöner Tannenzapfen. Garantiert kein Krümelzapfen.' },
          schaufel: { name: 'Rote Schaufel', desc: 'Eine kleine rote Schaufel. Bis eben war sie der Arm eines Schneemanns.' },
          leckerli: { name: 'Leckerli', desc: 'Ein Hundeleckerli. Die einzige Währung, die Max akzeptiert.' },
          kartoffeln: { name: 'Kartoffeln', desc: 'Ein Netz Kartoffeln aus dem Keller, ordnungsgemäß im Laden erworben.' },
          kochloeffel: { name: 'Kochlöffel', desc: 'Ein Kochlöffel mit Trommelerfahrung.' },
          moehren: { name: 'Möhren', desc: 'Ein Bund Möhren. Leicht angesabbert, aber vollzählig. Fast.' }
        }
      }
    },
    scenes: {
      sch_platte_gefunden: ['Zwischen zwei Strohballen steckt etwas Flaches, Schwarzes. Weich gelagert, hat er geschrieben.', 'Eine Schallplatte! Kein einziger Kratzer. Stroh kann er also.'],
      sch_stroh_leer: ['Stroh. Mehr ist da nicht mehr drin. Du hast gründlich nachgesehen. Natürlich hast du das.'],
      sch_box_beides: ['Der Stecker steckt, aber nichts leuchtet. Kein Strom.', 'Und der Plattenteller ist leer. Die Musikbox braucht Strom und eine Platte.'],
      sch_box_kein_strom: ['Die Platte liegt bereit, aber nichts dreht sich. Der Musikbox fehlt noch der Strom.'],
      sch_box_keine_platte: ['Die Musikbox leuchtet und summt erwartungsvoll. Nur der Plattenteller ist noch leer.'],
      sch_platte_ohne_strom: ['Du legst die Platte auf. Nichts dreht sich.', 'Ohne Strom ist auch die schönste Platte nur ein schwarzer Teller.'],
      sch_strom_an: ['Klack. Die Sicherung sitzt.', 'Die Lichterketten gehen an, eine nach der anderen. Plötzlich sieht die Scheune wieder aus wie im April.'],
      sch_kasten_ok: ['Alle Sicherungen sitzen. Die Lichterketten leuchten, als wäre nie etwas gewesen.'],
      sch_kasten_leer: ['Ein Steckplatz ist leer. Die Sicherung hat Jannis nach hinten ausgeliehen. Hinten, das ist die Tür mit dem Schild.'],
      sch_musik_an: [
        'Die Nadel setzt auf. Es knistert. Dann rollt ein Klavier los, als hätte es acht Monate nur darauf gewartet.',
        'Jannis: Moment. Das ist doch die Platte vom April!',
        'Jannis steht im Tor, mit Schnee auf den Schultern und diesem Grinsen im Gesicht.',
        'Jannis: Ich hab es bis zu den Bienen gehört. Die wippen übrigens mit.',
        'Jannis: Darf ich bitten? Tanz mit mir wie im April.'
      ],
      sch_jannis_wartet: ['Jannis: Na komm. Die Platte läuft nicht ewig. Also doch, aber du weißt, was ich meine.'],
      sch_nach_tanz: [
        'Jannis: Du hast es noch drauf. Ich hab nur drei Schritte verwechselt. Für mich ist das Bestleistung.',
        'Jannis: Weißt du, was ich mir zum 40. gewünscht habe? Dass du mit 80 noch so mit mir tanzt.',
        'Jannis: Und das hier wollte ich dir im April schon geben. Da warst du aber die ganze Zeit auf der Tanzfläche.'
      ],
      sch_nochmal_frage: ['Jannis: Noch eine Runde? Meine Füße sagen nein. Mein Herz sagt: unbedingt.'],
      sch_nochmal_ja: ['Jannis: Ich könnte das den ganzen Tag machen. Mit dir jedenfalls.'],
      sch_nochmal_nein: ['Jannis: Ich nehme dich beim Wort. Die Bienen können auch mal fünf Minuten warten.'],
      sch_box_laeuft: ['Die Platte dreht sich. Jannis wartet auf der Tanzfläche und wippt schon mit dem Fuß.'],
      sch_box_fertig: ['Die Musikbox schnurrt zufrieden vor sich hin. So klingt eine Scheune, in der getanzt wurde.'],
      fit_sicherung: ['Obenauf liegt eine Sicherung. Die aus der Scheune, wetten?', 'Jannis wollte damit hier hinten eine Lampe anschließen. Die Lampe hängt bis heute nicht.'],
      fit_karton_leer: ['Im Karton sind nur noch Schrauben, die laut Anleitung gar nicht übrig bleiben dürften.'],
      fit_station_danach: ['Jannis sagt, er kommt wegen der Fitness her. Du weißt, dass er wegen der Aussicht kommt.', 'Die Aussicht bist du.'],
      fit_geschafft: ['Die Stange liegt perfekt in der Waage. Du bist kurz sehr stolz auf dich. Zu Recht.', 'Unter der letzten Scheibe klebt ein Umschlag. Typisch.'],
      fit_hantel_ok: ['Perfekt ausbalanciert. Links zwölf Kilo, rechts zwölf Kilo. So mag es die Stange, und so magst du es auch.'],
      nb_david_start: [
        'David: Julia! Perfektes Timing. Ich bin heute dran mit Kochen, und es läuft, sagen wir, ausbaufähig.',
        'David: Die Kartoffeln sind noch im Keller, den Kochlöffel hat Phil und die Möhren hat Max geklaut.',
        'David: Im Topf ist bisher heißes Wasser. Sehr gutes heißes Wasser. Aber eben nur Wasser.'
      ],
      nb_david_ja: ['David: Du bist die Beste. Kartoffeln, Kochlöffel, Möhren. Ich rühre solange mit einem Stöckchen. Nicht weitersagen.'],
      nb_david_spaeter: ['David: Kein Stress. Das Wasser läuft mir ja nicht weg. Es verdampft höchstens.'],
      nb_david_tipps: ['David: Kartoffeln gibt es im Keller, den Kochlöffel hat Phil und die Möhren hat Max. Viel Erfolg bei den Verhandlungen.'],
      nb_kochen: [
        'David: Kartoffeln, Kochlöffel, Möhren. Alles da! Ich wusste, auf dich ist Verlass.',
        'David: Jetzt muss nur noch alles in den Topf. Hilfst du mir? Ich werfe, du fängst.',
        'Kimi: Julia, pass auf die Legosteine auf. Hier liegt überall was rum, und David wirft alles, was er findet.'
      ],
      nb_essen: [
        'Der Topf blubbert, der Tisch ist gedeckt, und plötzlich sitzen alle. So schnell geht das sonst nie.',
        'David: Auf die Köchin. Ich hab umgerührt, aber seien wir ehrlich.',
        'Kimi: Auf den Sonntag. Auch wenn heute gar keiner ist.',
        'Ella: Ich sitze neben Julia!',
        'Phil: Da!'
      ],
      nb_brief: ['Unter deinem Teller liegt ein Umschlag. Jannis muss vorhin schon hier gewesen sein.', 'Kimi: Guck nicht mich an. Ich hab nur den Tisch gedeckt. Sehr sorgfältig, an genau einer Stelle.'],
      nb_david_fertig: ['David: Nächsten Sonntag seid ihr dran mit Kochen. Ich bringe Hunger mit. Und Phil bringt den Kochlöffel.'],
      nb_kimi_start: ['Kimi: Hallo Julia! Schön, dass du da bist.', 'Kimi: David kocht heute. Ich decke den Tisch und halte mich sonst raus. Das ist für alle sicherer.'],
      nb_kimi_leckerli: ['Kimi: Max hat die Möhren? Mit dem verhandelt man nur in einer Währung.', 'Kimi: Hier, ein Leckerli. Setz es klug ein. Er merkt sofort, wenn man blufft.'],
      nb_kimi_warten: ['Kimi: Das Leckerli hast du ja schon. Max sieht nur so unbestechlich aus.'],
      nb_kimi_fertig: ['Kimi: Das war schön heute. Ist es eigentlich immer. Sag Jannis, der Brief unter dem Teller war eine gute Idee.'],
      nb_kimi_sonst: ['Kimi: Wenn ihr zwei Hilfe mit dem Topf braucht, sag Bescheid. Ich gucke bis dahin sehr beschäftigt.'],
      nb_ella_laden: [
        'Ella: Halt! Hier ist mein Laden. Im Keller gibt es Kartoffeln, aber nur gegen Bezahlung.',
        'Ella: Eine Portion kostet einen Tannenzapfen. Einen schönen. Keine Krümelzapfen.'
      ],
      nb_ella_kauf: [
        'Ella: Das ist ein sehr guter Zapfen. Moment, ich hole Ihre Ware.',
        'Ella verschwindet im Keller. Es rumpelt. Dann ist sie wieder da, mit rotem Kopf und einem Netz Kartoffeln.',
        'Ella: Bitte schön. Beehren Sie uns bald wieder!'
      ],
      nb_ella_danach: ['Ella: Der Laden hat jetzt zu. Die Chefin macht Pause.'],
      nb_ella_falsch: ['Ella: Das nehmen wir hier nicht an. Nur Tannenzapfen. Steht auf dem Schild. Also bald.'],
      nb_phil_start: ['Phil: Bumm! Bumm! Bumm!', 'Phil trommelt mit dem Kochlöffel auf einem umgedrehten Topf. Hergeben will er ihn nicht. Er ist anderthalb und hat Prinzipien.', 'Vielleicht tauscht er gegen etwas, mit dem man im Schnee noch mehr anstellen kann.'],
      nb_phil_tausch: ['Phil: Da!', 'Phil lässt den Kochlöffel fallen und schaufelt sofort Schnee auf den Topf. Ein guter Tausch für alle Beteiligten.'],
      nb_phil_danach: ['Phil schaufelt hochkonzentriert Schnee von links nach rechts. Und wieder zurück.', 'Phil: Nee!'],
      nb_phil_falsch: ['Phil guckt kurz hin. Dann trommelt er weiter. Das war wohl ein Nein.'],
      nb_max_start: ['Max liegt neben einem Bund Möhren und guckt, als hätte er noch nie im Leben etwas geklaut.', 'Max: Wuff.', 'Ohne Gegenleistung rückt er die nicht raus. Kimi weiß bestimmt, womit man ihn bezahlt.'],
      nb_max_tausch: ['Max schnuppert. Max überlegt. Max nimmt das Leckerli und schiebt dir die Möhren mit der Nase rüber.', 'Eine Möhre fehlt. Darüber wird nicht gesprochen.'],
      nb_max_danach: ['Max wedelt. Geschäftlich seid ihr jetzt quitt, privat mag er dich sowieso.', 'Max: Wuff!'],
      nb_max_falsch: ['Max schnuppert höflich und guckt dann wieder auf seine Möhren. Falsche Währung.'],
      nb_zapfen: ['Du suchst den schönsten Zapfen aus. Gründlich. Es dauert einen Moment, aber es lohnt sich.'],
      nb_tanne_leer: ['Die übrigen Zapfen sind eher Krümelzapfen. Den besten hast du längst gefunden.'],
      nb_schaufel: ['Der Schneemann leiht dir seinen Arm. Er wirkt einverstanden.'],
      nb_schneemann_leer: ['Der Schneemann hat jetzt keine Nase und nur noch einen Arm. Er trägt es mit Fassung.'],
      nb_versteck_frage: ['Ella: Julia! Spielst du mit uns Verstecken? Phil und Max machen auch mit.', 'Ella: Du musst bis zehn zählen. Und nicht schummeln!'],
      nb_versteck_nein: ['Ella: Na gut. Aber gleich! Ich merke mir das.'],
      nb_versteck_los: ['Du hältst dir die Augen zu und zählst bis zehn. Schön langsam, wie es sich gehört.', 'Als du die Augen wieder aufmachst, ist der Garten verdächtig still. Fast still. Irgendwo kichert es.'],
      nb_gef_ella: ['Hinter der Tanne wippen braune Locken.', 'Ella: Wie hast du mich gefunden? Ich war doch unsichtbar!'],
      nb_gef_phil: ['Phil steht mitten im Garten und hält sich die Augen zu. Sein Versteck ist wasserdicht: Er sieht dich ja nicht.', 'Phil: Buh!'],
      nb_gef_max: ['Hinter dem Schneemann klopft etwas im Takt in den Schnee. Ein schwarzer Schwanz.', 'Max hält Verstecken für ein Wedelspiel. Er verliert jedes Mal und freut sich jedes Mal.'],
      nb_versteck_noch: ['Ella: Du musst noch weitersuchen! Ich verrate nix.'],
      nb_versteck_fertig: ['Ella: Du hast alle gefunden! Du hast gewonnen!', 'Ella: Gewinner dürfen an meine Schatztruhe. Die steht vorne am Zaun. Aber nur einen Brief rausnehmen, die Steine sind meine.'],
      nb_ella_ende: ['Ella: Nächstes Mal verstecke ich mich so gut, dass du mich bis zum Abendessen suchst.'],
      nb_truhe_zu: ['Ellas Schatztruhe. Auf dem Deckel klebt ein Zettel: Nur für Gewinner.'],
      nb_foto_tuer: ['Unter dem Brief liegt noch ein Foto.']
    },
    hints: {
      fron_sch_platte: ['Jannis hat die Schallplatte weich gelagert. Was ist in einer Scheune weich?', 'Die Schallplatte steckt zwischen den Strohballen hinten links. Tippe sie an.'],
      fron_sch_sicherung: ['Im Sicherungskasten an der linken Wand fehlt etwas. Jannis hat es nach hinten ausgeliehen.', 'Geh durch die Tür hinten rechts in den Fitnessraum. Im Karton dort liegt die Sicherung.'],
      fron_sch_einsetzen: ['Die Sicherung gehört dahin, wo eine fehlt.', 'Tippe unten die Sicherung an und dann den Sicherungskasten an der linken Wand.'],
      fron_sch_auflegen: ['Strom ist da. Jetzt fehlt nur noch die Musik.', 'Tippe unten die Schallplatte an und dann die Musikbox.'],
      fron_sch_tanzen: ['Jannis wartet auf der Tanzfläche. Er wippt schon.', 'Sprich Jannis an und tanz mit ihm.'],
      fron_sch_hinten: ['Hinten in der Scheune gibt es noch eine Tür.', 'Geh durch die Tür hinten rechts in den Fitnessraum. An der Langhantel und an der Kraftstation wartet noch etwas.'],
      fron_fit_karton: ['Hier hinten liegt etwas, das in der Scheune fehlt.', 'Schau in den Karton rechts neben der Kraftstation. Dort liegt die Sicherung.'],
      fron_fit_hantel: ['Jannis hat dir an der Langhantel eine Aufgabe hinterlassen. Beide Seiten müssen gleich schwer sein.', 'Jede Seite braucht 12 kg. Zum Beispiel links 7 und 5, rechts 4, 3, 3 und 2.'],
      fron_fit_station: ['Hast du dir die Kraftstation schon genau angesehen?', 'Tippe die Kraftstation an. Da wartet ein Foto fürs Album.'],
      fron_fit_zurueck: ['Hier ist alles erledigt. In der Scheune wartet aber noch die Musikbox.', 'Geh durch die Tür links zurück in die Scheune und bring die Musikbox zum Laufen.'],
      fron_nb_start: ['An der Feuerschale steht David am Topf und sieht aus, als könnte er Hilfe brauchen.', 'Sprich mit David an der Feuerschale und biete ihm deine Hilfe an.'],
      fron_nb_kartoffeln: ['Die Kartoffeln sind im Keller. Davor steht eine strenge Geschäftsfrau.', 'Hol einen Tannenzapfen unter der Tanne links und gib ihn Ella. Dafür bekommst du die Kartoffeln.'],
      fron_nb_loeffel: ['Phil trommelt mit dem Kochlöffel. Er braucht etwas Besseres zum Spielen.', 'Nimm die rote Schaufel vom Schneemann und gib sie Phil. Dafür lässt er den Kochlöffel los.'],
      fron_nb_moehren: ['Max gibt nichts ohne Gegenleistung her. Kimi kennt seine Währung.', 'Frag Kimi nach einem Leckerli und gib es Max. Dann rückt er die Möhren raus.'],
      fron_nb_bringen: ['Du hast etwas dabei, das in den Topf gehört.', 'Tippe unten eine Zutat an und dann David. Er braucht Kartoffeln, Kochlöffel und Möhren.'],
      fron_nb_kochen: ['David hat jetzt alles beisammen. Er wartet nur noch auf dich.', 'Sprich David an und hilf ihm beim Kochen.'],
      fron_nb_versteck_start: ['Ella möchte noch etwas mit dir spielen.', 'Sprich Ella an und spiel mit den dreien Verstecken.'],
      fron_nb_versteck: ['Drei haben sich versteckt. Achte auf Locken, auf Wedeln und auf kleine Leute, die sich die Augen zuhalten.', 'Ella hockt hinter der Tanne links, Max liegt hinter dem Schneemann und Phil steht mitten im Garten.'],
      fron_nb_truhe: ['Gewinner dürfen an Ellas Schatztruhe.', 'Die Truhe steht vorne links am Zaun, ein Stück vor dem Schneemann. Tippe sie an.']
    },
    hearts: {
      h_boogie: { title: 'Wie du tanzt', text: 'Du tanzt, wie du lebst: mit vollem Einsatz und einem Lachen, das den ganzen Raum mitnimmt. Beim Boogie führe ich. Angeblich. In Wahrheit folge ich dir seit dem ersten Abend, und zwar überallhin.' },
      h_fitness: { title: 'Wie stark du bist', text: 'Stark bist du nicht nur an der Kraftstation. Du trägst jeden Tag so viel und siehst dabei auch noch umwerfend aus. Ich trainiere am liebsten, wenn du im Raum bist. Rate mal, warum.' },
      h_sonntag: { title: 'Dein langer Tisch', text: 'Wo du bist, wird der Tisch länger. Du machst aus Nachbarn Freunde und aus einem Sonntag ein kleines Fest. Bei dir ist immer noch ein Platz frei. Ich sitze am liebsten auf dem neben dir.' },
      h_nachbarn: { title: 'Wie du mit Kindern bist', text: 'Du gehst in die Hocke, wenn ein Kind dir etwas erzählt. Jedes Mal. Du nimmst die Kleinen so ernst wie die Großen. Genau deshalb kommen sie mit allem zuerst zu dir gerannt. Ich übrigens auch.' }
    },
    photoCaptions: {
      fit1: 'Lotti testet, ob Papas Geschenk etwas taugt. Urteil: geht so. Es fehlt eine Rutsche.',
      nachbarn1: 'Sonntagsessen. Phil prüft den Nachtisch mit vollem Körpereinsatz.',
      nachbarn2: 'Fronderath 6. Die vier von nebenan, ausnahmsweise alle gleichzeitig sauber.'
    }
  });

  /* =====================================================================
     Gegenstände, Album, Sprecher, Figuren
     ===================================================================== */
  Object.assign(E.ITEMS, {
    schallplatte: { name: 'Schallplatte', p: 'scheune' }, sicherung: { name: 'Sicherung', p: 'scheune' },
    zapfen: { name: 'Tannenzapfen', p: 'nachbarn' }, schaufel: { name: 'Rote Schaufel', p: 'nachbarn' }, leckerli: { name: 'Leckerli', p: 'nachbarn' },
    kartoffeln: { name: 'Kartoffeln', p: 'nachbarn' }, kochloeffel: { name: 'Kochlöffel', p: 'nachbarn' }, moehren: { name: 'Möhren', p: 'nachbarn' }
  });
  Object.assign(E.ICONS, {
    schallplatte: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="#2d2230"/><circle cx="24" cy="24" r="14" fill="none" stroke="#4a3b47" stroke-width="1.5"/><circle cx="24" cy="24" r="10.5" fill="none" stroke="#4a3b47" stroke-width="1.5"/><circle cx="24" cy="24" r="7" fill="#e0648f"/><circle cx="24" cy="24" r="1.6" fill="#fffaf3"/><path d="M12 14 Q17 9 24 8" stroke="#fff" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/></svg>`,
    sicherung: `<svg viewBox="0 0 48 48"><rect x="8" y="17" width="9" height="14" rx="2" fill="#b8c0cc"/><rect x="31" y="17" width="9" height="14" rx="2" fill="#b8c0cc"/><rect x="15" y="15" width="18" height="18" rx="4" fill="#fffaf3" stroke="#9aa3b0" stroke-width="2"/><path d="M26 18 L20 25 H24 L22 30 L28 23 H24Z" fill="#e9b949"/></svg>`,
    zapfen: `<svg viewBox="0 0 48 48"><path d="M24 6 Q36 16 34 30 Q32 42 24 43 Q16 42 14 30 Q12 16 24 6Z" fill="#a77b5a"/><path d="M16 20 Q24 26 32 20 M15 27 Q24 33 33 27 M17 34 Q24 39 31 34 M19 14 Q24 18 29 14" stroke="#7a5236" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M24 6 L24 2" stroke="#6a8f3f" stroke-width="3" stroke-linecap="round"/></svg>`,
    schaufel: `<svg viewBox="0 0 48 48"><rect x="21.5" y="5" width="5" height="22" rx="2.5" fill="#e9b949"/><rect x="17" y="4" width="14" height="5" rx="2.5" fill="#e9b949"/><path d="M14 25 H34 V34 Q34 44 24 44 Q14 44 14 34Z" fill="#e0483f"/><path d="M18 29 V35 Q18 39 22 40" stroke="#fff" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/></svg>`,
    leckerli: `<svg viewBox="0 0 48 48"><g transform="rotate(-30 24 24)"><rect x="12" y="19" width="24" height="10" rx="4" fill="#c99a6a"/><circle cx="11" cy="19" r="5.5" fill="#c99a6a"/><circle cx="11" cy="29" r="5.5" fill="#c99a6a"/><circle cx="37" cy="19" r="5.5" fill="#c99a6a"/><circle cx="37" cy="29" r="5.5" fill="#c99a6a"/><rect x="16" y="21" width="16" height="2.5" rx="1.2" fill="#e3bd8f"/></g></svg>`,
    kartoffeln: `<svg viewBox="0 0 48 48"><ellipse cx="17" cy="30" rx="10" ry="8" fill="#d9b06a"/><ellipse cx="31" cy="31" rx="10" ry="8" fill="#c99a55"/><ellipse cx="24" cy="19" rx="10" ry="8" fill="#e3bd7c"/><circle cx="21" cy="17" r="1.2" fill="#a77b3f"/><circle cx="28" cy="21" r="1.2" fill="#a77b3f"/><circle cx="14" cy="31" r="1.2" fill="#a77b3f"/><circle cx="33" cy="29" r="1.2" fill="#8a6a30"/></svg>`,
    kochloeffel: `<svg viewBox="0 0 48 48"><g transform="rotate(40 24 24)"><rect x="21.5" y="18" width="5" height="26" rx="2.5" fill="#c99a6a"/><ellipse cx="24" cy="12" rx="8" ry="10" fill="#d9b386"/><ellipse cx="24" cy="12" rx="4.5" ry="6.5" fill="#c49a6a"/></g></svg>`,
    moehren: `<svg viewBox="0 0 48 48"><path d="M10 40 L22 18 Q26 15 29 19 Z" fill="#f39a4a"/><path d="M22 42 L28 20 Q32 17 35 21 Z" fill="#e8843a"/><path d="M34 40 L33 22 Q36 18 40 21 Z" fill="#f39a4a"/><path d="M26 18 Q22 8 18 6 M28 18 Q30 8 28 4 M33 20 Q36 10 42 8 M36 20 Q40 14 44 14" stroke="#6fbf73" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
  });
  ['fit1', 'nachbarn1', 'nachbarn2'].forEach(n => {
    if (E.ALBUM_ALL.includes(n)) return;
    const i = E.ALBUM_ALL.indexOf('finale');
    if (i >= 0) E.ALBUM_ALL.splice(i, 0, n); else E.ALBUM_ALL.push(n);
  });

  const mkChar = (name, opts, speaker) => {
    const c = new E.Chibi(opts);
    E.ALLCHARS.push(c); E.CHAR[name] = c;
    if (!E.SPEAKERS[name]) E.SPEAKERS[name] = speaker;
    return c;
  };
  const david = mkChar('David', { hair: 0x3a2a22, hairStyle: 'short', mustache: true, shirt: 0x8a9a84, pants: 0x7b8290, shoes: 0xf2f2f2, scale: 1.1, scarf: 0xd9b36a, hatColor: 0x56657a }, { color: '#6f8f7a', hair: '#3a2a22', mustache: true });
  const kimi = mkChar('Kimi', { hair: 0xf0d48a, hairStyle: 'long', shirt: 0x4a68b0, pants: 0x4e5f80, shoes: 0x8a5a44, scale: 1.0, scarf: 0xfff1df, hatColor: 0x4a68b0 }, { color: '#5f7fc0', hair: '#f0d48a', long: true });
  const ella = mkChar('Ella', { hair: 0x8a5a3a, hairStyle: 'curly', curlsLong: true, shirt: 0xcdeccf, dress: 0xa8dcb0, pants: 0xf8d9c4, shoes: 0xc9d6e8, scale: 0.68, bow: 0xa8dcb0, hatColor: 0xff9fb5, scarf: 0xfff6e8 }, { color: '#6fbf8a', hair: '#8a5a3a', curls: true });
  const phil = mkChar('Phil', { hair: 0xf3dc9a, hairStyle: 'short', shirt: 0xe9dcc8, pants: 0x8fa8c8, shoes: 0xc98a5a, scale: 0.47, scarf: 0x7fb89a, hatColor: 0xe9a94f }, { color: '#e9a94f', hair: '#f3dc9a' });
  // Kimi: schulterlang statt hüftlang, ohne Pony und Haarblume
  try {
    const hg = kimi.hairGroup.children;
    if (hg[1]) { hg[1].scale.y = 0.6; hg[1].position.y = 0.34; }
    [2, 3].forEach(i => { if (hg[i]) { hg[i].scale.y = 0.72; hg[i].position.y = 0.3; } });
    [4, 5, 6, 7].forEach(i => { if (hg[i]) hg[i].visible = false; });
  } catch (e) {}

  /* ---------- Hund Max (kommt aus x_core, hier nur ein Notbehelf) ---------- */
  let maxFallback = null;
  function getMax() {
    if (E.dogs && E.dogs.max && E.dogs.max.group) return E.dogs.max;
    if (!maxFallback) {
      const g = new THREE.Group();
      mk(G.sphere, 0x2a2a30, { y: 0.42, sx: 0.3, sy: 0.28, sz: 0.5 }, g);
      mk(G.sphere, 0x2a2a30, { y: 0.66, z: 0.42, s: 0.25 }, g);
      mk(G.sphere, 0x3a3a42, { y: 0.6, z: 0.62, sx: 0.12, sy: 0.1, sz: 0.14 }, g);
      [-1, 1].forEach(s => { mk(G.sphere, 0x1e1e24, { x: s * 0.2, y: 0.74, z: 0.38, sx: 0.07, sy: 0.16, sz: 0.1 }, g); mk(G.cylLo, 0x2a2a30, { x: s * 0.16, y: 0.14, z: 0.25, sx: 0.07, sy: 0.28, sz: 0.07 }, g); mk(G.cylLo, 0x2a2a30, { x: s * 0.16, y: 0.14, z: -0.25, sx: 0.07, sy: 0.28, sz: 0.07 }, g); });
      const tail = mk(G.sphere, 0x2a2a30, { y: 0.55, z: -0.52, sx: 0.06, sy: 0.06, sz: 0.2 }, g);
      maxFallback = { group: g, update(dt, t) { tail.rotation.y = Math.sin(t * 9) * 0.6; }, wag() {}, sit() {}, bark() { E.Sound.tone(220, 0.09, 'square', 0.12); }, moveTo(x, z) { g.position.x = x; g.position.z = z; return Promise.resolve(); }, follow() {} };
    }
    return maxFallback;
  }
  if (!E.SPEAKERS.Max) E.SPEAKERS.Max = { color: '#5a5a66', svg: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#e6e2ee"/><ellipse cx="17" cy="30" rx="8" ry="15" fill="#1e1e24"/><ellipse cx="47" cy="30" rx="8" ry="15" fill="#1e1e24"/><circle cx="32" cy="34" r="19" fill="#2d2d35"/><ellipse cx="32" cy="43" rx="10" ry="8" fill="#45454f"/><circle cx="25" cy="30" r="2.8" fill="#fff"/><circle cx="39" cy="30" r="2.8" fill="#fff"/><circle cx="25" cy="30" r="1.6" fill="#111"/><circle cx="39" cy="30" r="1.6" fill="#111"/><ellipse cx="32" cy="39" rx="3.4" ry="2.4" fill="#111"/><path d="M29 46 Q32 51 35 46Z" fill="#ff8fa6"/></svg>' };
  const dogDo = (d, fn, ...a) => { try { if (d && typeof d[fn] === 'function') return d[fn](...a); } catch (e) {} };

  /* =====================================================================
     Gemeinsame Helfer
     ===================================================================== */
  const texCache = {};
  function seeded(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s % 10000) / 10000; }; }
  function brickMat(key, palette, mortar, rx, ry) {
    const k = key + ':' + rx + ':' + ry;
    if (texCache[k]) return texCache[k];
    const tex = E.canvasTex(256, 128, (g, w, h) => {
      const rnd = seeded(key.length * 977 + 13);
      g.fillStyle = mortar; g.fillRect(0, 0, w, h);
      for (let r = 0; r < 8; r++) for (let c = -1; c < 8; c++) {
        g.fillStyle = palette[Math.floor(rnd() * palette.length)];
        g.fillRect(c * 32 + (r % 2 ? 16 : 0) + 1.5, r * 16 + 1.5, 29, 13);
      }
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(rx, ry);
    const m = M(0xffffff).clone(); m.map = tex;
    return (texCache[k] = m);
  }
  function texMat(key, w, h, draw, basic) {
    if (texCache[key]) return texCache[key];
    const tex = E.canvasTex(w, h, draw);
    let m;
    if (basic) m = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
    else { m = M(0xffffff).clone(); m.map = tex; }
    return (texCache[key] = m);
  }
  async function moveChar(c, x, z, speed = 3) {
    const p = c.group.position, fx = p.x, fz = p.z, d = Math.hypot(x - fx, z - fz);
    if (d < 0.05) return;
    c.yaw = Math.atan2(x - fx, z - fz); c.group.rotation.y = c.yaw; c.moving = true;
    await E.tween(d / speed, k => { p.x = fx + (x - fx) * k; p.z = fz + (z - fz) * k; });
    c.moving = false;
  }
  const juliaTo = (x, z) => Promise.race([new Promise(r => E.walkTo(x, z, r)), E.sleep(3500)]);
  const face = (c, ry) => { c.yaw = ry; c.group.rotation.y = ry; };

  // Tür: nutzt E.door aus x_core, sonst eine schlichte Ersatz-Tür
  function door(R, x, z, o) {
    if (typeof E.door === 'function') { try { return E.door(R, x, z, o); } catch (e) { console.warn('E.door', e); } }
    const w = o.w || 1.3, h = o.h || 2.3;
    const g = grp(R, x, 0, z, o.ry || 0);
    [-1, 1].forEach(s => mk(G.rboxS, 0x6b4a36, { x: s * (w / 2 + 0.09), y: h / 2 + 0.06, sx: 0.18, sy: h + 0.12, sz: 0.2 }, g));
    if (h > 1.6) mk(G.rboxS, 0x6b4a36, { y: h + 0.1, sx: w + 0.36, sy: 0.18, sz: 0.2 }, g);
    mk(G.rboxS, o.color || 0x8a5a3a, { y: h / 2, z: 0.02, sx: w, sy: h - 0.08, sz: 0.1 }, g);
    [0.25, 0.75].forEach(k => mk(G.box, 0x6b4a36, { y: h * k, z: 0.08, sx: w, sy: 0.07, sz: 0.03, nocast: true }, g));
    mk(G.sphereLo, 0xf3c25a, { x: w * 0.36, y: Math.min(1.1, h * 0.55), z: 0.12, s: 0.06 }, g);
    E.hot(o.id, g, {
      hy: h * 0.5, r: Math.max(0.8, w * 0.6), sy: h + 0.45, reach: 2.3,
      act: async () => { const why = o.when && o.when(); if (why) { await say([why]); return; } await E.goPlace(o.to, { from: E.state.place }); }
    });
    return g;
  }
  // Truhe: nutzt E.chest aus x_core, sonst eine schlichte Ersatz-Truhe
  function chest(R, x, z, o) {
    if (typeof E.chest === 'function') { try { return E.chest(R, x, z, o); } catch (e) { console.warn('E.chest', e); } }
    const g = grp(R, x, 0, z, o.ry || 0);
    mk(G.rboxS, 0xa8744a, { y: 0.3, sx: 0.95, sy: 0.6, sz: 0.65 }, g);
    const lid = grp(g, 0, 0.6, -0.32);
    mk(G.rboxS, 0xb9824f, { y: 0.1, z: 0.32, sx: 1.0, sy: 0.22, sz: 0.7 }, lid);
    mk(G.box, 0xf3c25a, { y: 0.45, z: 0.34, sx: 0.16, sy: 0.2, sz: 0.04 }, g);
    if (flag('chest_' + o.id)) lid.rotation.x = -1.1;
    E.addCollider(x, z, 0.6);
    E.hot(o.id, g, {
      hy: 0.5, r: 0.7, sy: 1.5, reach: 2.0,
      act: async () => {
        if (flag('chest_' + o.id)) { await say(['Die Truhe ist leer. Den Schatz hast du schon.']); return; }
        const why = o.locked && o.locked(); if (why) { E.Sound.buzz(); await say([why]); return; }
        setFlag('chest_' + o.id); E.Sound.fanfare();
        await E.tween(0.6, k => { lid.rotation.x = -1.1 * k; });
        if (o.item) E.addItem(o.item);
        if (o.heart) await E.addHeart(o.heart);
        if (o.onOpen) await o.onOpen();
      }
    });
    return g;
  }
  function lantern(R, x, y, z, color, intensity) {
    if (typeof E.lantern === 'function') { try { return E.lantern(R, x, y, z, color, intensity); } catch (e) { console.warn('E.lantern', e); } }
    return null;
  }
  // Dachsparren-Stummel: deuten das offene Gebälk an, ohne den Blick von oben zu verdecken
  function rafters(R, xs, y, z, col, len = 1.7) {
    xs.forEach(x => mk(G.box, col, { x, y: y + len * 0.28, z: z + len * 0.4, sx: 0.16, sy: 0.18, sz: len, rx: -0.6 }, R));
  }
  function raftersLeft(R, zs, y, x, col, len = 1.7) {
    zs.forEach(z => mk(G.box, col, { x: x + len * 0.4, y: y + len * 0.28, z, sx: len, sy: 0.18, sz: 0.16, rz: 0.6 }, R));
  }
  function balloon(R, x, y, z, col) {
    mk(G.sphere, col, { x, y, z, sx: 0.24, sy: 0.3, sz: 0.24, nocast: true, mat: { emissive: col, ei: 0.15 } }, R);
    mk(G.cylLo, 0xfff3e0, { x, y: y - 0.75, z, sx: 0.008, sy: 0.9, sz: 0.008, nocast: true }, R);
  }
  async function photoOnce(id, title) {
    if (gotPhoto(id)) return false;
    E.addPhoto(id);
    await E.showPolaroid(id + '.jpg', E.T('photoCaptions.' + id, ''), title || 'Neues Foto im Album');
    return true;
  }

  /* =====================================================================
     Ort: Scheune
     ===================================================================== */
  const WOOD_D = 0x6b4a36, WOOD_M = 0x8f6444, BARN = 0xa9694b;
  E.registerPlace('scheune', {
    name: 'Die Scheune',
    build(R, opts = {}) {
      E.setSky('#6d5560', '#f1c9a0'); E.gfx.setIndoor();
      E.makeIsland(R, 9.0, 0xe2c58c, 0x9a7558, { rim: 0xd9b97c, rock: 0xa8927e });
      // Boden mit Dielen
      mk(G.rboxS, 0xc99d6c, { y: 0.03, sx: 12.5, sy: 0.12, sz: 11.0, cast: false, recv: true }, R);
      for (let i = 0; i < 10; i++) mk(G.box, 0xb18658, { x: -5.6 + i * 1.25, y: 0.095, sx: 0.035, sy: 0.01, sz: 10.8, cast: false, recv: true }, R);
      // Wände
      mk(G.rboxS, BARN, { y: 2.0, z: -5.42, sx: 12.5, sy: 4.0, sz: 0.25, recv: true }, R);
      mk(G.rboxS, 0x9c5f44, { x: -6.2, y: 2.0, sx: 0.25, sy: 4.0, sz: 11.0, recv: true }, R);
      for (let i = 0; i < 12; i++) mk(G.box, 0x8a5139, { x: -5.7 + i * 1.04, y: 2.0, z: -5.285, sx: 0.035, sy: 3.9, sz: 0.02, nocast: true }, R);
      for (let i = 0; i < 10; i++) mk(G.box, 0x7f4a35, { x: -6.065, y: 2.0, z: -4.9 + i * 1.1, sx: 0.02, sy: 3.9, sz: 0.035, nocast: true }, R);
      // Fachwerk: Pfosten, Riegel, Streben, Sparren
      [-6.05, -2.75, 3.15, 6.1].forEach(x => mk(G.box, WOOD_D, { x, y: 2.1, z: -5.22, sx: 0.28, sy: 4.2, sz: 0.24 }, R));
      mk(G.box, WOOD_D, { y: 4.08, z: -5.22, sx: 12.6, sy: 0.3, sz: 0.3 }, R);
      mk(G.box, WOOD_D, { x: -6.03, y: 4.08, sx: 0.3, sy: 0.3, sz: 11.0 }, R);
      [-1.6, 5.2].forEach(z => mk(G.box, WOOD_D, { x: -6.03, y: 2.1, z, sx: 0.24, sy: 4.2, sz: 0.28 }, R));
      [[-2.75, 1], [3.15, -1]].forEach(([x, s]) => mk(G.box, WOOD_D, { x: x + s * 0.55, y: 3.45, z: -5.2, sx: 0.16, sy: 1.5, sz: 0.14, rz: s * 0.8 }, R));
      rafters(R, [-5.2, -2.75, 0.2, 3.15, 5.6], 4.15, -5.2, WOOD_M);
      raftersLeft(R, [-3.6, -0.6, 2.4, 4.9], 4.15, -6.0, WOOD_M);

      // Tanzfläche
      const danceMat = texMat('sch_dance', 256, 256, (g, w) => {
        const n = 6, c = w / n;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? '#f6e3c3' : '#d98a6a'; g.fillRect(i * c, j * c, c, c); }
        g.strokeStyle = '#8a5a3a'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, w - 10);
      });
      const dance = mk(G.plane, danceMat, { x: 0.5, y: 0.1, z: 0.5, sx: 4.6, sy: 4.6, rx: -Math.PI / 2, cast: false, recv: true }, R);
      E.gfx.shaft(R, -2.0, 4.4, -5.2, 0, 1.6, 1.0, { color: 0xffd08a, strength: 0.13, slope: 0.75, slant: 0.35, max: 8 }); E.gfx.shaft(R, 3.6, 4.4, -5.2, 0, 1.6, 1.0, { color: 0xffd08a, strength: 0.05, slope: 0.75, slant: -0.3, max: 8 });
      // Discokugel und Lichtpunkte
      const ball = grp(R, 0.5, 4.0, 0.5);
      mk(G.sphere, 0xaebbd2, { s: 0.34, mat: { emissive: 0x6f86a8, ei: 0.25 } }, ball);
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; mk(G.box, 0xffffff, { x: Math.cos(a) * 0.33, y: (i % 3 - 1) * 0.14, z: Math.sin(a) * 0.33, s: 0.07, ry: -a, nocast: true, mat: { basic: true } }, ball); }
      mk(G.cylLo, 0x5b4a44, { x: 0.5, y: 5.0, z: 0.5, sx: 0.012, sy: 1.4, sz: 0.012, nocast: true }, R);
      const spots = [0xffd27a, 0xff9fc0, 0x9fdcc4, 0xffe9a8, 0xc9b6f2, 0xff9fc0].map((c, i) => mk(G.circle, c, { x: 0.5 + Math.cos(i) * 1.2, y: 0.115, z: 0.5 + Math.sin(i) * 1.2, s: 0.32, rx: -Math.PI / 2, nocast: true, mat: { basic: true, opacity: 0.5, depthWrite: false } }, R));

      // Fotowand
      const wall = grp(R, -0.9, 1.95, -5.26);
      mk(G.rboxS, 0xe3c79a, { sx: 3.0, sy: 1.75, sz: 0.08 }, wall);
      mk(G.rboxS, WOOD_M, { z: -0.02, sx: 3.16, sy: 1.9, sz: 0.06 }, wall);
      [['m1', -1.1, 0.42, 0.08], ['m2', -0.38, 0.5, -0.06], ['m3', 0.36, 0.44, 0.05], ['m4', 1.08, 0.5, -0.09], ['m5', -0.9, -0.38, -0.07], ['m6', -0.12, -0.42, 0.06]].forEach(([n, x, y, rz]) => {
        const p = grp(wall, x, y, 0.06); p.rotation.z = rz;
        mk(G.box, 0xffffff, { sx: 0.6, sy: 0.7, sz: 0.02, nocast: true }, p);
        const ph = new THREE.Mesh(G.plane, new THREE.MeshBasicMaterial({ map: E.photoTex(n + '.jpg') })); ph.position.set(0, 0.05, 0.012); ph.scale.set(0.5, 0.5, 1); p.add(ph);
        mk(G.sphereLo, 0xe0648f, { y: 0.3, z: 0.02, s: 0.035, nocast: true }, p);
      });
      const sleeve = grp(wall, 0.82, -0.4, 0.06); sleeve.rotation.z = 0.1;
      mk(G.box, 0x4fa7a0, { sx: 0.62, sy: 0.62, sz: 0.02, nocast: true }, sleeve);
      mk(G.cyl, 0xffe08a, { z: 0.012, sx: 0.2, sy: 0.005, sz: 0.2, rx: Math.PI / 2, nocast: true }, sleeve);
      mk(G.box, 0xfffaf0, { x: 0.2, y: -0.22, z: 0.02, sx: 0.3, sy: 0.2, sz: 0.01, rz: -0.2, nocast: true }, sleeve);
      // Goldene 40 und Wimpelkette
      const g40 = grp(R, -0.9, 3.38, -5.2);
      const m40 = texMat('sch_40', 256, 160, (g, w, h) => {
        g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 132px Fredoka, sans-serif'; g.lineJoin = 'round';
        g.lineWidth = 26; g.strokeStyle = '#fff6dc'; g.strokeText('40', w / 2, h / 2 + 6);
        g.lineWidth = 10; g.strokeStyle = '#b8802a'; g.strokeText('40', w / 2, h / 2 + 6);
        const gr = g.createLinearGradient(0, 10, 0, h - 10); gr.addColorStop(0, '#fff6c4'); gr.addColorStop(0.5, '#ffd866'); gr.addColorStop(1, '#f0a83a');
        g.fillStyle = gr; g.fillText('40', w / 2, h / 2 + 6);
        g.fillStyle = 'rgba(255,255,255,.75)'; [[74, 44], [170, 40]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 9, 16, 0.5, 0, 7); g.fill(); });
      }, true);
      const p40 = new THREE.Mesh(G.plane, m40); p40.scale.set(2.3, 1.44, 1); g40.add(p40);
      const pennCols = [0xf28bb3, 0xf3c25a, 0x9fdcc4, 0xfffaf3, 0xe0648f, 0xffd27a];
      for (let i = 0; i < 17; i++) {
        const k = (i + 0.5) / 17, x = -5.7 + k * 11.5;
        if (Math.abs(x + 0.9) < 1.25) continue;
        mk(G.coneLo, pennCols[i % pennCols.length], { x, y: 3.6 - Math.sin(k * Math.PI) * 0.25, z: -5.18, sx: 0.17, sy: 0.3, sz: 0.02, rx: Math.PI, nocast: true }, R);
      }
      balloon(R, -2.75, 3.3, -4.95, 0xf3c25a); balloon(R, -3.05, 3.0, -4.9, 0xf28bb3); balloon(R, 3.15, 3.3, -4.95, 0xf28bb3); balloon(R, 3.45, 2.95, -4.9, 0xfff1c9); balloon(R, -5.8, 3.0, 5.0, 0xf3c25a);

      // Musikbox
      const box = grp(R, 1.75, 0, -4.55);
      mk(G.rbox, 0x8c3b3b, { y: 0.85, sx: 1.15, sy: 1.7, sz: 0.72 }, box);
      mk(G.cyl, 0x8c3b3b, { y: 1.62, sx: 0.575, sy: 0.72, sz: 0.575, rx: Math.PI / 2 }, box);
      const arcGeo = new THREE.TorusGeometry(0.5, 0.06, 8, 20, Math.PI);
      const tubeOff = mk(arcGeo, 0x8a7868, { y: 1.62, z: 0.36, nocast: true }, box);
      const tubeOn = mk(arcGeo, 0xffd866, { y: 1.62, z: 0.36, nocast: true, mat: { emissive: 0xffc23f, ei: 0.9 } }, box);
      [-1, 1].forEach(s => { mk(G.box, 0x8a7868, { x: s * 0.5, y: 0.95, z: 0.37, sx: 0.09, sy: 1.3, sz: 0.04, nocast: true }, box); });
      const sideOn = [-1, 1].map(s => mk(G.box, 0xff9fc0, { x: s * 0.5, y: 0.95, z: 0.375, sx: 0.09, sy: 1.3, sz: 0.04, nocast: true, mat: { emissive: 0xff7aa8, ei: 0.8 } }, box));
      mk(G.rboxS, 0x2d2230, { y: 1.45, z: 0.35, sx: 0.78, sy: 0.5, sz: 0.06, nocast: true }, box);
      const disc = grp(box, 0, 1.45, 0.39);
      mk(G.cyl, 0x15131a, { sx: 0.21, sy: 0.015, sz: 0.21, rx: Math.PI / 2, nocast: true }, disc);
      mk(G.cyl, 0xe0648f, { z: 0.01, sx: 0.075, sy: 0.015, sz: 0.075, rx: Math.PI / 2, nocast: true }, disc);
      mk(G.box, 0xfffaf0, { x: 0.04, z: 0.02, sx: 0.05, sy: 0.02, sz: 0.01, nocast: true }, disc);
      mk(G.rboxS, 0xf3c25a, { y: 0.62, z: 0.36, sx: 0.8, sy: 0.75, sz: 0.05, nocast: true }, box);
      [0.38, 0.54, 0.7, 0.86].forEach(y => mk(G.box, 0xb8862f, { y, z: 0.39, sx: 0.66, sy: 0.04, sz: 0.01, nocast: true }, box));
      E.addCollider(1.75, -4.55, 0.85);
      const notes = [0, 1, 2].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: E.heartTex, transparent: true, depthWrite: false })); s.scale.setScalar(0.3); s.visible = false; R.add(s); return s; });

      // Sicherungskasten (linke Wand)
      const fuse = grp(R, -6.02, 1.7, 0.2, Math.PI / 2);
      mk(G.rboxS, 0xc6ccd6, { sx: 0.8, sy: 1.0, sz: 0.16 }, fuse);
      mk(G.box, 0x8a93a5, { z: 0.09, sx: 0.6, sy: 0.72, sz: 0.02, nocast: true }, fuse);
      [-0.18, 0, 0.18].forEach((x, i) => mk(G.box, i === 1 ? 0x2d2230 : 0xfffaf0, { x, y: 0.05, z: 0.105, sx: 0.12, sy: 0.3, sz: 0.02, nocast: true }, fuse));
      const fuseIn = mk(G.box, 0xfffaf0, { y: 0.05, z: 0.11, sx: 0.12, sy: 0.3, sz: 0.03, nocast: true }, fuse);
      const fuseLamp = mk(G.sphereLo, 0x777777, { x: 0.22, y: 0.4, z: 0.11, s: 0.04, nocast: true, mat: { basic: true } }, fuse);
      mk(G.box, 0xfff3a8, { x: 0.58, y: -0.1, z: 0.02, sx: 0.3, sy: 0.3, sz: 0.01, rz: 0.1, nocast: true }, fuse);

      // Strohballen (Sitzecke hinten links)
      const straw = grp(R, -4.55, 0, -4.1);
      const bale = (x, y, z, ry, parent = straw) => {
        const b = grp(parent, x, y, z, ry);
        mk(G.rbox, 0xe9c860, { y: 0.36, sx: 1.5, sy: 0.72, sz: 0.85 }, b);
        [-0.42, 0.42].forEach(bx => mk(G.box, 0xb58a3a, { x: bx, y: 0.36, sx: 0.05, sy: 0.74, sz: 0.87, nocast: true }, b));
        return b;
      };
      bale(-0.55, 0, -0.55, 0.05); bale(1.0, 0, -0.6, -0.08); bale(0.2, 0.72, -0.6, 0.12); bale(-0.6, 0, 0.75, Math.PI / 2 + 0.1);
      mk(G.rboxS, 0xe0648f, { x: 1.25, y: 0.75, z: -0.55, sx: 0.6, sy: 0.06, sz: 0.8, ry: -0.08, nocast: true }, straw);
      const record = grp(straw, 0.25, 0.62, 0.0); record.rotation.set(-1.0, 0.3, 0);
      mk(G.cyl, 0x15131a, { sx: 0.36, sy: 0.025, sz: 0.36 }, record);
      mk(G.cyl, 0xe0648f, { y: 0.015, sx: 0.12, sy: 0.02, sz: 0.12, nocast: true }, record);
      record.visible = !flag('sch_platte_genommen');
      E.addCollider(-5.0, -4.6, 1.1); E.addCollider(-3.6, -4.7, 0.9); E.addCollider(-5.15, -3.35, 0.75);
      // weitere Ballen rechts, Stehtisch
      const seat = grp(R, 5.2, 0, -0.9);
      bale(0, 0, 0, Math.PI / 2, seat); bale(0.05, 0, 1.6, Math.PI / 2 - 0.1, seat);
      mk(G.rboxS, 0x9fdcc4, { y: 0.75, z: 1.6, sx: 0.8, sy: 0.06, sz: 1.0, nocast: true }, seat);
      E.addCollider(5.2, -0.9, 0.8); E.addCollider(5.25, 0.7, 0.8);
      const table = grp(R, 4.2, 0, 3.3);
      mk(G.cyl, 0x6b7280, { y: 0.03, sx: 0.4, sy: 0.06, sz: 0.4 }, table);
      mk(G.cylLo, 0x9aa3b0, { y: 0.55, sx: 0.05, sy: 1.1, sz: 0.05 }, table);
      mk(G.cyl, 0xfffaf3, { y: 1.12, sx: 0.5, sy: 0.06, sz: 0.5 }, table);
      mk(G.cyl, 0xfffaf3, { y: 0.9, sx: 0.44, sy: 0.4, sz: 0.44, nocast: true }, table);
      mk(G.cone, 0xf28bb3, { x: 0.12, y: 1.36, z: 0.05, sx: 0.14, sy: 0.4, sz: 0.14 }, table);
      mk(G.sphereLo, 0xf3c25a, { x: 0.12, y: 1.58, z: 0.05, s: 0.05 }, table);
      [[-0.22, 0.15], [-0.1, -0.22]].forEach(([x, z]) => { mk(G.cylLo, 0xdff3ff, { x, y: 1.3, z, sx: 0.05, sy: 0.14, sz: 0.05, nocast: true, mat: { opacity: 0.7 } }, table); mk(G.cylLo, 0xdff3ff, { x, y: 1.19, z, sx: 0.012, sy: 0.1, sz: 0.012, nocast: true }, table); });
      const curl = new THREE.TorusGeometry(0.1, 0.018, 6, 14, Math.PI * 1.5);
      [[0.3, 1.0, 0.36, 0x9fdcc4, 0.4], [-0.38, 0.86, 0.26, 0xf3c25a, 1.4], [0.1, 0.75, 0.44, 0xe0648f, 2.2]].forEach(([x, y, z, c, r]) => mk(curl, c, { x, y, z, rz: r, ry: r, nocast: true }, table));
      E.addCollider(4.2, 3.3, 0.6);

      // Lichterketten
      const lsCols = [0xffd27a, 0xff9fc0, 0xfff1c9, 0x9fdcc4];
      const ls1 = E.lightString(R, [[-6.0, 3.95, -5.02], [-2.75, 4.0, -5.0], [3.15, 4.0, -5.0], [6.1, 3.95, -5.02]], 9, lsCols, 0.4);
      const ls2 = E.lightString(R, [[-5.86, 3.95, -5.05], [-5.86, 4.0, -1.6], [-5.86, 3.95, 5.2]], 8, lsCols, 0.4);

      const jannis = E.jannis;
      let lit = false, lamps = false;
      const applyState = () => {
        const strom = flag('sch_strom'), musik = flag('sch_musik');
        E.hemi.color.set(strom ? 0xffe9c8 : 0xcbb7ad); E.hemi.groundColor.set(strom ? 0xc99a6a : 0x8a7468);
        [ls1, ls2].forEach(b => { if (b && b.material) b.material.color.setHex(strom ? 0xffffff : 0x4a403c); });
        fuseIn.visible = strom; fuseLamp.material = M(strom ? 0x8fe0a0 : 0x777777, { basic: true });
        tubeOn.visible = strom; tubeOff.visible = !strom; sideOn.forEach(m => m.visible = strom);
        disc.visible = flag('sch_platte_drin');
        spots.forEach(s => s.visible = musik);
        if (strom && !lamps) { lamps = true; lantern(R, -3.2, 3.3, -3.6, 0xffc98a, 1.1); lantern(R, 3.6, 3.3, -3.6, 0xffc98a, 1.1); }
        lit = musik;
      };
      applyState();
      E.onUpdate((dt, t) => {
        if (!lit) return;
        ball.rotation.y = t * 0.9; disc.rotation.z = -t * 3.2;
        spots.forEach((s, i) => { const a = t * 0.7 + i * Math.PI / 3, r = 1.0 + (i % 3) * 0.55; s.position.x = 0.5 + Math.cos(a) * r; s.position.z = 0.5 + Math.sin(a * (i % 2 ? 1 : -1)) * r; });
        notes.forEach((n, i) => { const k = ((t * 0.45 + i / 3) % 1); n.visible = true; n.position.set(1.75 + Math.sin(k * 6 + i * 2) * 0.35, 2.3 + k * 1.3, -4.3); n.material.opacity = 1 - k; });
        if (!flag('sch_boogie') && jannis.group.parent && !E.busy && Math.sin(t * 2.2) > 0.97) jannis.hop();
      });

      /* ---------- Ablauf ---------- */
      const DANCE_TEXTS = {
        title: 'Tanz mit mir wie im April',
        intro: 'Die Platte läuft und Jannis hält dir die Hand hin. Tippe im Takt auf die Spur, sobald eine Note die Linie erreicht.',
        win: 'Die Scheune bebt. Ihr zwei habt es noch drauf. Und wie.',
        lose: 'Kurz aus dem Takt gekommen. Macht nichts, Jannis tritt dir auch sonst auf die Füße. Nochmal?'
      };
      const addJannis = (x = -0.4, z = 0.9, ry = 0.5) => {
        E.placeChar(jannis, R, x, z, ry);
        if (E.game.hot.sch_jannis) return;
        E.hot('sch_jannis', jannis.group, {
          kind: 'person', hy: 1.4, r: 1.1,
          act: async () => {
            if (!flag('sch_boogie')) { await scene('sch_jannis_wartet'); await danceNow(); return; }
            if (!gotHeart('h_boogie')) { await E.addHeart('h_boogie'); return; }
            await scene('sch_nochmal_frage');
            const i = await E.choose(['Noch eine Runde, Tiger.', 'Später. Versprochen.']);
            if (i === 0) { await E.mini('rhythm', { texts: DANCE_TEXTS }); jannis.hop(); E.julia.hop(); E.burst('heart', 30); await scene('sch_nochmal_ja'); }
            else await scene('sch_nochmal_nein');
          }
        });
      };
      async function danceNow() {
        await juliaTo(1.2, 1.0);
        face(jannis, 1.2); face(E.julia, -1.9);
        await E.mini('rhythm', { texts: DANCE_TEXTS });
        setFlag('sch_boogie');
        jannis.hop(); E.julia.hop(); E.burst('heart', 50); E.Sound.success();
        await scene('sch_nach_tanz');
        await E.addHeart('h_boogie');
      }
      async function startMusic() {
        setFlag('sch_musik'); applyState(); E.Sound.success();
        E.placeChar(jannis, R, -5.1, 3.0, Math.PI / 2);
        const lines = E.L('scenes.sch_musik_an', []);
        const walk = moveChar(jannis, -0.4, 0.9, 2.6);
        await say(lines.slice(0, 3));
        await walk; face(jannis, 0.5);
        addJannis();
        await say(lines.slice(3));
        await danceNow();
      }
      if (flag('sch_musik')) addJannis();

      E.hot('sch_box', box, {
        hy: 1.1, r: 0.95, sy: 2.6, reach: 2.3,
        act: async () => {
          if (flag('sch_boogie')) await scene('sch_box_fertig');
          else if (flag('sch_musik')) await scene('sch_box_laeuft');
          else if (flag('sch_strom') && flag('sch_platte_drin')) await startMusic();
          else if (!flag('sch_strom') && !flag('sch_platte_drin')) await scene('sch_box_beides');
          else if (!flag('sch_strom')) await scene('sch_box_kein_strom');
          else await scene('sch_box_keine_platte');
        },
        use: {
          schallplatte: async () => {
            E.removeItem('schallplatte'); setFlag('sch_platte_drin'); applyState(); E.Sound.place();
            if (flag('sch_strom')) await startMusic(); else await scene('sch_platte_ohne_strom');
          },
          sicherung: async () => say(['Die Musikbox hat keinen Steckplatz für Sicherungen. Der graue Kasten an der Wand schon.'])
        }
      });
      E.hot('sch_kasten', fuse, {
        hy: 0, r: 0.7, sy: 0.95, reach: 2.4,
        act: async () => { if (flag('sch_strom')) await scene('sch_kasten_ok'); else if (seenOnce('sch_kasten2')) await scene('sch_kasten_leer'); },
        use: {
          sicherung: async () => {
            E.removeItem('sicherung'); setFlag('sch_strom'); E.Sound.place(); applyState();
            await scene('sch_strom_an');
            if (flag('sch_platte_drin')) await startMusic();
          },
          schallplatte: async () => say(['Die Platte passt nicht in den Sicherungskasten. Du hast es trotzdem kurz probiert. Sieht ja keiner.'])
        }
      });
      E.hot('sch_stroh', straw, {
        hy: 0.9, r: 1.2, sy: 2.1, reach: 2.6,
        act: async () => {
          if (!flag('sch_platte_genommen')) { setFlag('sch_platte_genommen'); record.visible = false; await scene('sch_platte_gefunden'); E.addItem('schallplatte'); }
          else await scene('sch_stroh_leer');
        }
      });
      E.hot('sch_fotowand', wall, { hy: 0, r: 1.3, sy: 1.25, reach: 2.8, minor: true });
      E.hot('sch_girlande', g40, { hy: 0, r: 0.8, sy: 0.85, reach: 3.2, minor: true });
      E.hot('sch_tanz', dance, { hy: 0.1, r: 0.9, sy: 0.7, reach: 2.6, minor: true });
      E.hot('sch_tisch', table, { hy: 1.1, r: 0.6, sy: 2.0, reach: 2.0, minor: true });
      door(R, -6.0, 3.1, { id: 'sch_tor', ry: Math.PI / 2, to: 'hof', label: 'Zum Hof', color: 0xb9805a, w: 2.2, h: 2.9 });
      door(R, 4.75, -5.26, { id: 'sch_tuer', ry: 0, to: 'fitness', label: 'Fitness', color: 0x7a8a96, w: 1.25, h: 2.3 });
      const sign = new THREE.Mesh(G.plane, E.textSign('Fitness', { size: 92, color: '#4a5a66', border: '#aab6c0' })); sign.position.set(4.75, 2.72, -5.14); sign.scale.set(1.25, 0.49, 1); R.add(sign);

      const start = opts.from === 'fitness' ? [4.6, -3.7] : [-3.4, 2.6];
      return { start, bounds: { rect: [-5.4, 5.6, -4.5, 4.9] }, camDist: 17.5, camCenter: [2, 0], bannerSmall: 'Wie im April' };
    }
  });

  /* =====================================================================
     Ort: Fitnessraum (alter Stall)
     ===================================================================== */
  const SILVER = 0xd3d8df, BLACK = 0x2a2a30;
  const PLATES = [7, 5, 4, 3, 3, 2];
  const PLATE_COL = { 7: '#e0648f', 5: '#5b9bd8', 4: '#e9b949', 3: '#6fbf8a', 2: '#b9a6e0' };
  function plateGame() {
    return new Promise(res => {
      const pos = PLATES.map(() => 0); // 0 Ablage, 1 links, 2 rechts
      let tries = 0;
      const names = ['Ablage', 'links', 'rechts'];
      const ov = E.overlay(`<div class="panel" style="max-width:430px">
        <h3>Langhantel beladen</h3>
        <p style="margin:0;font-family:Caveat,cursive;font-size:22px;line-height:1.2;color:#4a3b47;background:#fff3a8;padding:8px 12px;border-radius:6px;transform:rotate(-1deg);box-shadow:0 3px 8px rgba(0,0,0,.12)">Alle sechs Scheiben drauf. Links und rechts gleich schwer, sonst kippt die Stange. Du schaffst das, Schatz. J.</p>
        <div id="plBar" style="width:100%;height:120px;position:relative"></div>
        <div style="font-size:14.5px;color:#7c6a77">Tippe auf eine Scheibe. Jeder Tipp legt sie weiter: links, rechts, zurück in die Ablage.</div>
        <div id="plRow" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%"></div>
        <div id="plMsg" style="min-height:38px;font-size:14px;color:#b0456f;display:flex;align-items:center;justify-content:center;text-align:center"></div>
        <div style="display:flex;gap:10px;width:100%;justify-content:center"><button class="bigbtn" id="plCheck" style="font-size:18px;padding:12px 22px;animation:none">Stange anheben</button><button class="softbtn" id="plClose" style="background:#efe9ec;color:#7c6a77;box-shadow:0 4px 0 #d9d0d5">Später</button></div>
      </div>`);
      const q = s => ov.querySelector(s);
      const sum = s => PLATES.reduce((a, w, i) => a + (pos[i] === s ? w : 0), 0);
      const row = q('#plRow');
      row.innerHTML = PLATES.map((w, i) => `<button class="pl-btn" data-i="${i}" style="border-radius:16px;padding:8px 4px;background:#fffaf3;border:3px solid ${PLATE_COL[w]};font:600 17px Fredoka,sans-serif;color:#4a3b47;display:flex;flex-direction:column;align-items:center;gap:2px"><span style="display:block;width:${26 + w * 4}px;height:${26 + w * 4}px;border-radius:50%;background:${PLATE_COL[w]};box-shadow:inset 0 0 0 ${7 + w}px rgba(255,255,255,.28)"></span><span>${w} kg</span><small style="font-size:12px;color:#7c6a77"></small></button>`).join('');
      const draw = (tilt = 0) => {
        const l = sum(1), r = sum(2);
        const side = s => { let x = 0; return PLATES.map((w, i) => ({ w, i })).filter(p => pos[p.i] === s).map(p => { const hh = 30 + p.w * 7; const el = `<rect x="${s === 1 ? 62 - x - 12 : 238 + x}" y="${50 - hh / 2}" width="12" height="${hh}" rx="4" fill="${PLATE_COL[p.w]}"/>`; x += 14; return el; }).join(''); };
        q('#plBar').innerHTML = `<svg viewBox="0 0 300 120" style="width:100%;height:100%"><g transform="rotate(${tilt} 150 50)"><rect x="6" y="46" width="288" height="8" rx="4" fill="#c2c8d2"/><rect x="70" y="42" width="6" height="16" rx="2" fill="#8a93a5"/><rect x="224" y="42" width="6" height="16" rx="2" fill="#8a93a5"/>${side(1)}${side(2)}</g>
          <path d="M112 112 L118 58 M188 112 L182 58" stroke="#8a93a5" stroke-width="7" stroke-linecap="round"/><path d="M110 60 Q118 50 126 60 M174 60 Q182 50 190 60" stroke="#8a93a5" stroke-width="5" fill="none" stroke-linecap="round"/>
          <text x="40" y="112" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="17" fill="#4a3b47">${l} kg</text><text x="260" y="112" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="17" fill="#4a3b47">${r} kg</text></svg>`;
        row.querySelectorAll('.pl-btn').forEach(b => { const p = pos[+b.dataset.i]; b.querySelector('small').textContent = names[p]; b.style.background = p ? '#ffeef5' : '#fffaf3'; });
      };
      draw();
      row.querySelectorAll('.pl-btn').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; pos[i] = (pos[i] + 1) % 3; E.Sound.tap(); q('#plMsg').textContent = ''; draw(); }));
      q('#plClose').addEventListener('click', () => { E.Sound.tap(); E.closeOverlay(); res(false); });
      q('#plCheck').addEventListener('click', async () => {
        const l = sum(1), r = sum(2), rest = sum(0);
        if (!rest && l === r) { E.Sound.success(); q('#plMsg').textContent = 'Zwölf zu zwölf. Die Stange liegt wie eine Eins.'; q('#plMsg').style.color = '#3f8a5f'; draw(0); await E.sleep(900); E.closeOverlay(); res(true); return; }
        E.Sound.buzz(); tries++;
        let msg = rest ? 'Da liegt noch etwas in der Ablage. Jannis schreibt: alle sechs.' : l > r ? `Die Stange kippt nach links. Links ${l} kg, rechts ${r} kg.` : `Die Stange kippt nach rechts. Links ${l} kg, rechts ${r} kg.`;
        if (tries >= 3) msg += ' Tipp: Jede Seite braucht 12 kg. Die 7 und die 5 sind ein gutes Paar.';
        q('#plMsg').textContent = msg;
        draw(rest ? 0 : Math.max(-12, Math.min(12, (r - l) * 1.6)));
      });
    });
  }

  E.registerPlace('fitness', {
    name: 'Der Fitnessraum',
    build(R, opts = {}) {
      E.setSky('#9a8fb0', '#f3dcc0'); E.gfx.setIndoor();
      E.hemi.color.set(0xfff0dc); E.hemi.groundColor.set(0xb0a090);
      E.makeIsland(R, 7.4, 0xcfc6b4, 0x9a8878, { rim: 0xc4baa6, rock: 0xa8a098 });
      // Betonboden
      mk(G.rboxS, 0xbfb3a2, { y: 0.03, sx: 9.8, sy: 0.12, sz: 9.4, cast: false, recv: true }, R);
      const sunPatch = mk(G.plane, 0xfff2c8, { x: 0.9, y: 0.1, z: 1.9, sx: 2.6, sy: 3.2, rx: -Math.PI / 2, rz: 0.35, nocast: true, mat: { basic: true, opacity: 0.28, depthWrite: false } }, R);
      E.gfx.shaft(R, 3.4, 4.3, -4.4, 0, 2.6, 1.0, { color: 0xffe2a6, strength: 0.12, slope: 0.72, slant: -0.42, max: 8 });
      // Wände: unten alter Putz, oben Ziegel
      const palette = ['#b5553f', '#a94a38', '#c26a4f', '#9c4433', '#bb5e45', '#c97a5c'];
      mk(G.box, 0xf1ebdf, { y: 0.9, z: -4.55, sx: 9.8, sy: 1.8, sz: 0.25, recv: true }, R);
      mk(G.box, brickMat('fit', palette, '#cdbfae', 7, 3), { y: 2.75, z: -4.55, sx: 9.8, sy: 1.9, sz: 0.25, recv: true }, R);
      mk(G.box, 0xebe4d6, { x: -4.78, y: 0.9, sx: 0.25, sy: 1.8, sz: 9.4, recv: true }, R);
      mk(G.box, brickMat('fit', palette, '#cdbfae', 6.5, 3), { x: -4.78, y: 2.75, sx: 0.25, sy: 1.9, sz: 9.4, recv: true }, R);
      [[-3.2, 1.55, 1.3, 0.5], [0.8, 1.6, 1.8, 0.35], [3.5, 1.5, 1.0, 0.55]].forEach(([x, y, sx, sy]) => mk(G.circle, 0xdcd2c0, { x, y, z: -4.42, sx, sy, nocast: true }, R));
      mk(G.box, 0x8f8a84, { y: 0.16, z: -4.41, sx: 9.6, sy: 0.14, sz: 0.03, nocast: true }, R); mk(G.box, 0x8f8a84, { x: -4.64, y: 0.16, sx: 0.03, sy: 0.14, sz: 9.2, nocast: true }, R);
      // Bretterverschlag links hinten
      for (let i = 0; i < 6; i++) mk(G.box, i % 2 ? 0x7a5a40 : 0x86644a, { x: -4.6, y: 0.7, z: -3.9 + i * 0.62, sx: 0.1, sy: 1.4, sz: 0.58 }, R);
      mk(G.box, 0x5f4632, { x: -4.56, y: 1.42, z: -2.35, sx: 0.14, sy: 0.12, sz: 3.8 }, R);
      // Gebälk
      mk(G.box, 0x8a6444, { y: 3.78, z: -4.5, sx: 9.9, sy: 0.24, sz: 0.3 }, R);
      mk(G.box, 0x8a6444, { x: -4.74, y: 3.78, sx: 0.3, sy: 0.24, sz: 9.4 }, R);
      rafters(R, [-4.2, -2.1, 0, 2.1, 4.2], 3.8, -4.5, 0x9a7250, 1.9);
      raftersLeft(R, [-2.9, -0.6, 1.7, 4.0], 3.8, -4.7, 0x9a7250, 1.9);
      [[-3.1, 0.2], [-1.0, 0.16], [1.2, 0.21], [3.2, 0.17]].forEach(([x, s]) => mk(G.sphereLo, 0xe6d58c, { x, y: 3.62, z: -4.36, sx: s * 1.8, sy: s * 0.6, sz: s * 0.6, nocast: true }, R));
      const beams = grp(R, 0, 3.8, -4.4);
      E.lightString(R, [[-4.6, 3.55, -4.36], [0, 3.55, -4.36], [4.8, 3.55, -4.36]], 8, [0xffd27a, 0xfff1c9, 0xffb86b], 0.3);

      // Matte und Kraftstation
      mk(G.rboxS, 0x2f2f35, { y: 0.1, z: -1.5, sx: 2.6, sy: 0.05, sz: 4.3, cast: false, recv: true }, R);
      const st = grp(R, 0, 0.1, -3.2);
      mk(G.box, SILVER, { y: 0.08, z: 0.9, sx: 0.16, sy: 0.1, sz: 2.6 }, st);
      mk(G.box, SILVER, { y: 0.08, z: -0.35, sx: 1.5, sy: 0.1, sz: 0.16 }, st);
      mk(G.rboxS, SILVER, { y: 0.06, z: 2.3, sx: 0.6, sy: 0.05, sz: 0.5 }, st);
      mk(G.rboxS, SILVER, { y: 1.55, sx: 0.24, sy: 3.1, sz: 0.16 }, st);
      mk(G.rboxS, 0xbfc5ce, { y: 1.55, z: -0.42, sx: 0.5, sy: 3.1, sz: 0.1 }, st);
      mk(G.box, 0x3a3d44, { y: 0.8, z: -0.3, sx: 0.42, sy: 1.2, sz: 0.2 }, st);
      [0.35, 0.55, 0.75, 0.95, 1.15].forEach(y => mk(G.box, 0x5a5e68, { y, z: -0.195, sx: 0.43, sy: 0.02, sz: 0.01, nocast: true }, st));
      mk(G.rboxS, SILVER, { y: 3.12, z: -0.1, sx: 0.55, sy: 0.3, sz: 0.75 }, st);
      mk(G.cyl, BLACK, { y: 3.02, z: 0.3, sx: 0.11, sy: 0.07, sz: 0.11, rz: Math.PI / 2 }, st);
      // Latzugstange
      mk(G.cylLo, 0x4a4a52, { y: 2.98, z: 0.36, sx: 0.012, sy: 0.4, sz: 0.012, nocast: true }, st);
      mk(E.capsule(0.045, 1.3), BLACK, { y: 2.78, z: 0.36, rz: Math.PI / 2 }, st);
      [-1, 1].forEach(s => mk(E.capsule(0.045, 0.6), BLACK, { x: s * 0.98, y: 2.68, z: 0.36, rz: Math.PI / 2 - s * 0.32 }, st));
      // Butterfly-Arme mit Polsterrollen
      [-1, 1].forEach(s => {
        mk(G.box, SILVER, { x: s * 0.48, y: 2.38, z: 0.14, sx: 0.85, sy: 0.1, sz: 0.1, rz: -s * 0.22 }, st);
        mk(G.cylLo, SILVER, { x: s * 0.88, y: 1.85, z: 0.16, sx: 0.045, sy: 1.0, sz: 0.045 }, st);
        mk(G.cyl, BLACK, { x: s * 0.88, y: 1.55, z: 0.16, sx: 0.15, sy: 0.6, sz: 0.15 }, st);
        mk(E.capsule(0.04, 0.22), BLACK, { x: s * 0.76, y: 1.2, z: 0.3, rz: Math.PI / 2 }, st);
        mk(G.sphereLo, SILVER, { x: s * 0.88, y: 1.2, z: 0.2, s: 0.06 }, st);
      });
      // Polster
      mk(G.rbox, BLACK, { y: 1.62, z: 0.17, sx: 0.46, sy: 1.25, sz: 0.16, rx: -0.04 }, st);
      mk(G.rbox, BLACK, { y: 0.72, z: 0.62, sx: 0.5, sy: 0.15, sz: 0.62 }, st);
      mk(G.box, SILVER, { y: 0.4, z: 0.6, sx: 0.12, sy: 0.6, sz: 0.12 }, st);
      mk(G.box, SILVER, { y: 0.5, z: 1.12, sx: 0.1, sy: 0.55, sz: 0.1, rx: 0.3 }, st);
      [[0.74, 1.0], [0.3, 1.3]].forEach(([y, z]) => mk(G.cyl, BLACK, { y, z, sx: 0.1, sy: 0.8, sz: 0.1, rz: Math.PI / 2 }, st));
      [-1, 1].forEach(s => mk(G.rboxS, 0xe6e9ee, { x: s * 0.2, y: 0.16, z: 1.75, sx: 0.22, sy: 0.12, sz: 0.3 }, st));
      E.addCollider(0, -3.3, 1.0); E.addCollider(0, -2.3, 0.75); E.addCollider(0, -1.4, 0.6);
      // weißer Stuhl mit Handtuch
      const chair = grp(R, -1.9, 0.1, -1.9, 0.35);
      [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]].forEach(([x, z]) => mk(G.box, 0xfaf7f0, { x, y: 0.25, z, sx: 0.06, sy: 0.5, sz: 0.06 }, chair));
      mk(G.rboxS, 0xefe6d6, { y: 0.53, sx: 0.62, sy: 0.09, sz: 0.62 }, chair);
      [-0.27, 0.27].forEach(x => mk(G.box, 0xfaf7f0, { x, y: 1.0, z: -0.28, sx: 0.06, sy: 0.95, sz: 0.06 }, chair));
      mk(G.box, 0xfaf7f0, { y: 1.44, z: -0.28, sx: 0.6, sy: 0.08, sz: 0.06 }, chair);
      [-0.1, 0.1].forEach(x => mk(G.box, 0xfaf7f0, { x, y: 1.0, z: -0.28, sx: 0.05, sy: 0.85, sz: 0.04 }, chair));
      mk(G.rboxS, 0xf6a6c1, { x: 0.12, y: 1.3, z: -0.27, sx: 0.34, sy: 0.5, sz: 0.12 }, chair);
      E.addCollider(-1.9, -1.9, 0.5);
      // Karton mit Sicherung
      const carton = grp(R, 2.3, 0.1, -2.5, -0.3);
      mk(G.box, 0xc49a66, { y: 0.28, sx: 0.85, sy: 0.56, sz: 0.65 }, carton);
      mk(G.box, 0xb58a58, { x: -0.5, y: 0.6, sx: 0.4, sy: 0.03, sz: 0.65, rz: 0.7 }, carton);
      mk(G.box, 0xb58a58, { x: 0.5, y: 0.62, sx: 0.4, sy: 0.03, sz: 0.65, rz: -0.5 }, carton);
      mk(G.box, 0x8a6a48, { y: 0.55, sx: 0.78, sy: 0.02, sz: 0.58, nocast: true }, carton);
      const fuseItem = grp(carton, 0.1, 0.6, 0.05);
      mk(G.cylLo, 0xfffaf0, { sx: 0.06, sy: 0.22, sz: 0.06, rz: Math.PI / 2 }, fuseItem);
      [-1, 1].forEach(s => mk(G.cylLo, 0xb8c0cc, { x: s * 0.12, sx: 0.065, sy: 0.06, sz: 0.065, rz: Math.PI / 2 }, fuseItem));
      fuseItem.visible = !flag('fit_sicherung_genommen');
      mk(G.box, 0xc9a274, { x: 3.4, y: 0.14, z: -0.7, sx: 0.9, sy: 0.08, sz: 0.7, ry: 0.4 }, R);
      E.addCollider(2.3, -2.5, 0.6);
      // Umzugsdecke
      const blanket = grp(R, -3.2, 0.1, -0.2, 0.5);
      mk(G.rboxS, 0xe88a3a, { y: 0.06, sx: 1.5, sy: 0.1, sz: 1.05 }, blanket);
      mk(G.rbox, 0x2f3f6b, { y: 0.1, sx: 1.38, sy: 0.16, sz: 0.93 }, blanket);
      mk(G.rbox, 0x34467a, { x: 0.25, y: 0.2, z: 0.1, sx: 0.8, sy: 0.14, sz: 0.6, ry: 0.4 }, blanket);
      // Langhantel auf Ständer
      const rack = grp(R, 2.5, 0.1, 1.7, -0.5);
      [-1, 1].forEach(s => { mk(G.box, 0x3a3d44, { x: s * 0.55, y: 0.6, sx: 0.1, sy: 1.2, sz: 0.1 }, rack); mk(G.box, 0x3a3d44, { x: s * 0.55, y: 0.04, sx: 0.14, sy: 0.08, sz: 0.8 }, rack); mk(G.box, 0x3a3d44, { x: s * 0.55, y: 1.24, z: 0.08, sx: 0.12, sy: 0.1, sz: 0.22 }, rack); });
      mk(G.cylLo, SILVER, { y: 1.32, z: 0.06, sx: 0.035, sy: 2.5, sz: 0.035, rz: Math.PI / 2 }, rack);
      const plateCols = { 7: 0xe0648f, 5: 0x5b9bd8, 4: 0xe9b949, 3: 0x6fbf8a, 2: 0xb9a6e0 };
      const onBar = grp(rack, 0, 1.32, 0.06), offBar = grp(rack, 1.25, 0, 0.75);
      [[7, -0.78], [5, -0.9], [4, 0.78], [3, 0.88], [3, 0.97], [2, 1.06]].forEach(([w, x]) => mk(G.cyl, plateCols[w], { x, sx: 0.16 + w * 0.028, sy: 0.08, sz: 0.16 + w * 0.028, rz: Math.PI / 2 }, onBar));
      PLATES.forEach((w, i) => mk(G.cyl, plateCols[w], { y: 0.05 + i * 0.085, x: (i % 2) * 0.03, sx: 0.16 + w * 0.028, sy: 0.08, sz: 0.16 + w * 0.028 }, offBar));
      mk(G.box, 0xfff3a8, { x: -0.55, y: 0.85, z: 0.06, sx: 0.26, sy: 0.3, sz: 0.01, rz: 0.08, nocast: true }, rack);
      const showPlates = () => { onBar.visible = flag('fit_hantel_ok'); offBar.visible = !flag('fit_hantel_ok'); };
      showPlates();
      E.addCollider(2.5, 1.7, 0.95); E.addCollider(3.5, 1.75, 0.5);
      E.onUpdate((dt, t) => { sunPatch.material.opacity = 0.24 + Math.sin(t * 0.6) * 0.05; });
      E.particles(R, 26, 3.6, { h: 3.2, size: 0.07, tex: E.dotTex, colors: [0xfff2c8], speed: 0.07, drift: 0.12 });

      /* ---------- Hotspots ---------- */
      const fitReward = async () => { await scene('fit_geschafft'); await E.addHeart('h_fitness'); };
      E.hot('fit_station', st, {
        hy: 1.6, r: 1.2, sy: 3.7, reach: 3.0,
        act: async () => { if (!(await photoOnce('fit1'))) await scene('fit_station_danach'); }
      });
      E.hot('fit_hantel', rack, {
        hy: 1.0, r: 1.0, sy: 2.0, reach: 2.4,
        act: async () => {
          if (flag('fit_hantel_ok')) { if (!gotHeart('h_fitness')) await fitReward(); else await scene('fit_hantel_ok'); return; }
          const ok = await plateGame();
          if (!ok) return;
          setFlag('fit_hantel_ok'); showPlates(); E.burst('stars', 40); E.julia.hop();
          await fitReward();
        }
      });
      E.hot('fit_karton', carton, {
        hy: 0.4, r: 0.7, sy: 1.3, reach: 2.0,
        act: async () => {
          if (!flag('fit_sicherung_genommen')) { setFlag('fit_sicherung_genommen'); fuseItem.visible = false; await scene('fit_sicherung'); E.addItem('sicherung'); }
          else await scene('fit_karton_leer');
        }
      });
      E.hot('fit_stuhl', chair, { hy: 0.8, r: 0.6, sy: 1.9, reach: 2.0, minor: true });
      E.hot('fit_decke', blanket, { hy: 0.2, r: 0.8, sy: 0.9, reach: 2.2, minor: true });
      E.hot('fit_balken', beams, { hy: 0, r: 0.9, sy: 0.9, reach: 3.4, minor: true });
      door(R, -4.62, 2.6, { id: 'fit_tuer', ry: Math.PI / 2, to: 'scheune', label: 'Scheune', color: 0x8a6444, w: 1.25, h: 2.3 });
      return { start: [-3.1, 2.7], bounds: { rect: [-3.9, 4.0, -3.5, 3.9] }, camDist: 15.5, camCenter: [3, -0.5], bannerSmall: 'Im alten Stall' };
    }
  });

  /* =====================================================================
     Ort: Nachbarn, Fronderath 6
     ===================================================================== */
  const ANTH = 0x3d4048;
  const SPOT = { david: [2.7, -1.5, 0.15], kimi: [5.7, -1.2, -0.5], ella: [-0.55, -3.55, 0.25], phil: [-3.3, 0.5, 0.6], max: [0.1, 3.7, 0.7] };
  const HIDE = { ella: [-7.8, 1.25, 0.7], phil: [-0.7, 1.6, 0.3], max: [-3.35, 3.05, 2.4] };
  E.registerPlace('nachbarn', {
    name: 'Fronderath 6',
    build(R, opts = {}) {
      E.setSky('#c9dcf0', '#fdeee2');
      E.makeIsland(R, 9.5, 0xf4f7fc, 0xb9967c, { rim: 0xffffff, rock: 0xb8aaa0 });
      E.addClouds(R, 0xffffff, 3);
      E.particles(R, 130, 9.5, { h: 9, size: 0.15, tex: E.dotTex, colors: [0xffffff], speed: 0.5, drift: 0.3 });
      // Plattenweg vom Tor zur Haustür, Kiesstreifen am Haus
      [[5.3, 4.9], [4.1, 3.9], [2.8, 2.9], [1.4, 1.9], [0.0, 0.9], [-1.4, -0.2], [-2.8, -1.3], [-4.0, -2.4], [-4.9, -3.3]].forEach(([x, z], i) => mk(G.rboxS, 0xc9ccd6, { x, y: 0.02, z, sx: 0.95, sy: 0.05, sz: 0.75, ry: 0.85 + (i % 3) * 0.08, cast: false, recv: true }, R));
      mk(G.box, 0xb4b8c4, { x: -3.4, y: 0.02, z: -4.35, sx: 7.2, sy: 0.04, sz: 0.9, cast: false, recv: true }, R);

      // Haus aus rotem Klinker
      const brick = brickMat('nb', ['#c9785c', '#bf6a50', '#d58a6a', '#b85f48', '#d99a7c', '#a8553f', '#cf8163'], '#e3d2bf', 5, 2.6);
      const house = grp(R, -3.4, 0, -6.3);
      mk(G.box, brick, { y: 1.7, sx: 7.0, sy: 3.4, sz: 3.0, recv: true }, house);
      [-3.44, 3.44].forEach(x => mk(G.box, 0xc47a5e, { x, y: 3.4, sx: 0.1, sy: 1.5, sz: 1.5, rx: Math.PI / 4 }, house));
      [1, -1].forEach(s => { mk(G.rboxS, 0x4a4d57, { y: 3.98, z: s * 0.86, sx: 7.5, sy: 0.22, sz: 2.25, rx: s * 0.6 }, house); mk(G.rboxS, 0xffffff, { y: 4.1, z: s * 0.84, sx: 7.3, sy: 0.12, sz: 2.05, rx: s * 0.6, nocast: true }, house); });
      mk(G.box, 0xb86a50, { x: 2.2, y: 4.5, z: -0.5, sx: 0.5, sy: 1.0, sz: 0.5 }, house);
      mk(G.rboxS, 0xffffff, { x: 2.2, y: 5.03, z: -0.5, sx: 0.6, sy: 0.1, sz: 0.6, nocast: true }, house);
      const smoke = [0, 1, 2].map(() => mk(G.sphereLo, 0xffffff, { s: 0.2, nocast: true, mat: { basic: true, opacity: 0.6 } }, house));
      // Haustür (anthrazit) mit Lampen, Fußmatte, Kübel
      const doorG = grp(house, -1.9, 0, 1.52);
      mk(G.rboxS, ANTH, { y: 1.3, sx: 1.5, sy: 2.6, sz: 0.14 }, doorG);
      mk(G.rboxS, 0x2f3239, { y: 1.26, z: 0.04, sx: 1.2, sy: 2.4, sz: 0.1 }, doorG);
      mk(G.box, 0x7f9db5, { y: 1.75, z: 0.1, sx: 0.95, sy: 1.15, sz: 0.02, nocast: true, mat: { emissive: 0x9fc4dc, ei: 0.25 } }, doorG);
      mk(G.box, 0x5f7f96, { y: 0.55, z: 0.1, sx: 0.95, sy: 0.75, sz: 0.02, nocast: true }, doorG);
      mk(G.box, 0xd3d8df, { x: 0.5, y: 1.2, z: 0.13, sx: 0.05, sy: 0.6, sz: 0.05, nocast: true }, doorG);
      [-0.95, 0.95].forEach(x => { mk(G.box, 0xd3d8df, { x, y: 2.85, z: 0.06, sx: 0.2, sy: 0.22, sz: 0.14 }, doorG); mk(G.box, 0xffe9a8, { x, y: 2.72, z: 0.06, sx: 0.16, sy: 0.05, sz: 0.1, nocast: true, mat: { emissive: 0xffd27a, ei: 1 } }, doorG); });
      mk(G.rboxS, 0x4a4d57, { y: 0.06, z: 0.5, sx: 1.8, sy: 0.12, sz: 0.9, recv: true }, doorG);
      mk(G.rboxS, 0xe0648f, { y: 0.14, z: 0.55, sx: 0.95, sy: 0.03, sz: 0.55, nocast: true }, doorG);
      mk(G.rboxS, 0xf3c25a, { y: 0.15, z: 0.55, sx: 0.7, sy: 0.03, sz: 0.32, nocast: true }, doorG);
      const numMat = texMat('nb_6', 96, 96, (g) => { g.fillStyle = '#fffaf3'; g.beginPath(); if (g.roundRect) g.roundRect(4, 4, 88, 88, 16); else g.rect(4, 4, 88, 88); g.fill(); g.fillStyle = '#3d4048'; g.font = '700 70px Fredoka, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('6', 48, 52); }, true);
      const num = new THREE.Mesh(G.plane, numMat); num.position.set(1.15, 1.7, 0.02); num.scale.set(0.34, 0.34, 1); doorG.add(num);
      const pot = grp(house, -0.65, 0, 2.0);
      mk(G.rboxS, 0xd3d6da, { y: 0.3, sx: 0.6, sy: 0.6, sz: 0.6 }, pot);
      mk(G.sphere, 0x5fae86, { y: 0.85, s: 0.36 }, pot); mk(G.sphere, 0x6fbf8a, { x: 0.12, y: 1.15, z: 0.05, s: 0.25 }, pot);
      mk(G.sphere, 0xffffff, { y: 1.33, sx: 0.2, sy: 0.08, sz: 0.2, nocast: true }, pot);
      // Fenster zur Wohnküche
      const win = grp(house, 0.95, 1.75, 1.52);
      mk(G.rboxS, ANTH, { sx: 2.5, sy: 1.6, sz: 0.12 }, win);
      const kitMat = texMat('nb_kitchen', 256, 152, (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffe2a0'); gr.addColorStop(1, '#ffbf73'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
        g.fillStyle = '#e8a85c'; g.fillRect(0, 98, w, 54); g.fillStyle = '#c98848'; g.fillRect(0, 94, w, 6);
        g.fillStyle = '#fff6df'; g.fillRect(170, 22, 62, 76); g.strokeStyle = '#d9a25a'; g.lineWidth = 2; g.strokeRect(170, 22, 62, 76);
        [['#f28bb3', 178, 30], ['#9fdcc4', 204, 34], ['#8fb8e8', 180, 60], ['#f3c25a', 206, 64]].forEach(([c, x, y]) => { g.fillStyle = c; g.fillRect(x, y, 20, 22); });
        g.fillStyle = '#b8743a'; g.fillRect(22, 30, 90, 6); g.fillRect(22, 58, 90, 6);
        [['#e0648f', 30], ['#fffaf3', 50], ['#6fbf8a', 70], ['#f3c25a', 90]].forEach(([c, x]) => { g.fillStyle = c; g.fillRect(x, 16, 12, 14); g.fillRect(x - 2, 44, 12, 14); });
        g.strokeStyle = '#8a5a3a'; g.lineWidth = 2; g.beginPath(); g.moveTo(140, 0); g.lineTo(140, 22); g.stroke();
        g.fillStyle = '#fff8d8'; g.beginPath(); g.moveTo(126, 40); g.lineTo(154, 40); g.lineTo(147, 22); g.lineTo(133, 22); g.fill();
        g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(60, 0); g.lineTo(0, 70); g.fill();
      }, true);
      const kit = new THREE.Mesh(G.plane, kitMat); kit.position.z = 0.07; kit.scale.set(2.24, 1.34, 1); win.add(kit);
      mk(G.box, ANTH, { z: 0.08, sx: 0.07, sy: 1.34, sz: 0.03, nocast: true }, win);
      mk(G.rboxS, 0xffffff, { y: -0.84, z: 0.1, sx: 2.6, sy: 0.1, sz: 0.3, nocast: true }, win);
      // Kellerluke und Ellas Laden
      const hatch = grp(house, 2.85, 0, 1.5);
      mk(G.box, 0xb4b8c4, { y: 0.25, z: 0.45, sx: 1.4, sy: 0.5, sz: 0.9 }, hatch);
      const hatchLid = mk(G.rboxS, 0x4f6f5a, { y: 0.56, z: 0.5, sx: 1.25, sy: 0.08, sz: 1.0, rx: 0.3 }, hatch);
      mk(G.box, 0xd3d8df, { y: 0.52, z: 0.92, sx: 0.3, sy: 0.05, sz: 0.05 }, hatch);
      E.addCollider(-3.4, -6.3, 2.2); E.addCollider(-5.6, -6.0, 1.9); E.addCollider(-1.2, -6.0, 1.9); E.addCollider(-0.55, -4.5, 0.85); E.addCollider(-4.05, -4.3, 0.4);
      const shop = grp(R, -0.5, 0, -2.75, 0.1);
      mk(G.box, 0xc49a72, { y: 0.3, sx: 1.1, sy: 0.6, sz: 0.6 }, shop);
      [0.2, 0.42].forEach(y => mk(G.box, 0xa77b5a, { y, z: 0.31, sx: 1.12, sy: 0.04, sz: 0.02, nocast: true }, shop));
      const shopSign = new THREE.Mesh(G.plane, E.textSign('LADEN', { size: 104, color: '#e0648f', border: '#f3c25a', h: 180 })); shopSign.position.set(0, 0.98, 0.1); shopSign.scale.set(0.95, 0.34, 1); shopSign.rotation.z = -0.05; shop.add(shopSign);
      [-0.4, 0.4].forEach(x => mk(G.box, 0xa77b5a, { x, y: 0.72, z: 0.08, sx: 0.04, sy: 0.3, sz: 0.04 }, shop));
      [[-0.3, 0xd9b06a], [0, 0xe0648f], [0.3, 0x9fdcc4]].forEach(([x, c]) => mk(G.sphereLo, c, { x, y: 0.67, z: -0.08, s: 0.09 }, shop));
      E.addCollider(-0.5, -2.75, 0.65);

      // Terrasse mit Pergola und langem Tisch
      mk(G.rboxS, 0xb98a5e, { x: 4.2, y: 0.02, z: -3.95, sx: 5.4, sy: 0.1, sz: 4.1, cast: false, recv: true }, R);
      for (let i = 0; i < 4; i++) mk(G.box, 0xa3764c, { x: 4.2, y: 0.075, z: -5.5 + i * 1.02, sx: 5.3, sy: 0.01, sz: 0.03, cast: false }, R);
      [[1.65, -2.05], [6.75, -2.05], [1.65, -5.85], [6.75, -5.85]].forEach(([x, z]) => { mk(G.box, ANTH, { x, y: 1.5, z, sx: 0.14, sy: 3.0, sz: 0.14 }, R); E.addCollider(x, z, 0.2); });
      [-2.05, -5.85].forEach(z => mk(G.box, ANTH, { x: 4.2, y: 3.02, z, sx: 5.4, sy: 0.12, sz: 0.12 }, R));
      [1.65, 3.35, 5.05, 6.75].forEach(x => mk(G.box, ANTH, { x, y: 3.1, z: -3.95, sx: 0.07, sy: 0.08, sz: 4.0 }, R));
      mk(G.box, 0xdff0fa, { x: 4.2, y: 3.16, z: -3.95, sx: 5.4, sy: 0.03, sz: 4.0, nocast: true, mat: { opacity: 0.16 } }, R);
      mk(G.rboxS, 0xffffff, { x: 4.2, y: 3.2, z: -5.6, sx: 5.5, sy: 0.1, sz: 0.6, nocast: true }, R);
      E.lightString(R, [[1.65, 2.9, -2.0], [4.2, 2.9, -2.0], [6.75, 2.9, -2.0]], 8, [0xffd27a, 0xfff1c9, 0xffb86b], 0.3);
      const tableG = grp(R, 4.3, 0.07, -4.2);
      mk(G.rboxS, 0xcfa070, { y: 0.8, sx: 3.6, sy: 0.1, sz: 1.05 }, tableG);
      [[-1.6, -0.4], [1.6, -0.4], [-1.6, 0.4], [1.6, 0.4]].forEach(([x, z]) => mk(G.box, 0xa3764c, { x, y: 0.4, z, sx: 0.1, sy: 0.8, sz: 0.1 }, tableG));
      mk(G.box, 0xe0483f, { y: 0.86, sx: 3.3, sy: 0.015, sz: 0.34, nocast: true }, tableG);
      [-1, 1].forEach(s => { mk(G.rboxS, 0xb98a5e, { y: 0.45, z: s * 0.85, sx: 3.3, sy: 0.08, sz: 0.36 }, tableG); [-1.4, 1.4].forEach(x => mk(G.box, 0x8f6a4e, { x, y: 0.22, z: s * 0.85, sx: 0.08, sy: 0.44, sz: 0.3 }, tableG)); });
      const bowls = [];
      [-1.2, 0, 1.2].forEach(x => [-0.32, 0.32].forEach(z => {
        mk(G.cyl, 0xffffff, { x, y: 0.87, z, sx: 0.17, sy: 0.02, sz: 0.17, nocast: true }, tableG);
        bowls.push(mk(G.cyl, 0xe9b96a, { x, y: 0.9, z, sx: 0.11, sy: 0.03, sz: 0.11, nocast: true }, tableG));
      }));
      const flames = [-0.9, 0.9].map(x => { mk(G.cylLo, 0xfffaf0, { x, y: 0.97, sx: 0.04, sy: 0.22, sz: 0.04, nocast: true }, tableG); return mk(G.sphereLo, 0xffc23f, { x, y: 1.13, sx: 0.035, sy: 0.06, sz: 0.035, nocast: true, mat: { basic: true } }, tableG); });
      mk(G.cyl, 0xc49a72, { y: 0.92, sx: 0.2, sy: 0.12, sz: 0.2 }, tableG); [[-0.06, 0.02], [0.07, -0.03], [0, 0.07]].forEach(([x, z]) => mk(G.sphereLo, 0xe3bd7c, { x, y: 1.0, z, sx: 0.09, sy: 0.07, sz: 0.07, nocast: true }, tableG));
      E.addCollider(3.2, -4.2, 1.0); E.addCollider(4.3, -4.2, 1.0); E.addCollider(5.4, -4.2, 1.0);

      // Feuerschale mit Dreibein und Topf
      const fire = grp(R, 2.7, 0, -0.35);
      mk(G.cyl, 0x3a3d44, { y: 0.3, sx: 0.55, sy: 0.14, sz: 0.55 }, fire);
      mk(G.cylLo, 0x3a3d44, { y: 0.12, sx: 0.12, sy: 0.24, sz: 0.12 }, fire);
      const fl = [0, 1, 2].map(i => mk(G.coneLo, [0xffb347, 0xff8a3a, 0xffd866][i], { x: Math.cos(i * 2.1) * 0.16, y: 0.55, z: Math.sin(i * 2.1) * 0.16, sx: 0.13, sy: 0.4, sz: 0.13, nocast: true, mat: { basic: true } }, fire));
      [0, 1, 2].forEach(i => { const a = i * Math.PI * 2 / 3 + 0.5; mk(G.cylLo, 0x4a4d57, { x: Math.cos(a) * 0.42, y: 1.05, z: Math.sin(a) * 0.42, sx: 0.025, sy: 2.25, sz: 0.025, rz: Math.cos(a) * 0.38, rx: -Math.sin(a) * 0.38 }, fire); });
      mk(G.cylLo, 0x4a4d57, { y: 1.72, sx: 0.012, sy: 0.75, sz: 0.012, nocast: true }, fire);
      mk(G.cyl, 0x565a66, { y: 1.12, sx: 0.4, sy: 0.42, sz: 0.4 }, fire);
      mk(new THREE.TorusGeometry(0.4, 0.035, 6, 20), 0x6b7080, { y: 1.33, rx: Math.PI / 2 }, fire);
      const soup = mk(G.cyl, 0xe9a94f, { y: 1.31, sx: 0.36, sy: 0.02, sz: 0.36, nocast: true }, fire);
      const water = mk(G.cyl, 0xbfe0ee, { y: 1.31, sx: 0.36, sy: 0.02, sz: 0.36, nocast: true }, fire);
      const steam = [0, 1, 2].map(() => mk(G.sphereLo, 0xffffff, { s: 0.14, nocast: true, mat: { basic: true, opacity: 0.55 } }, fire));
      E.addCollider(2.7, -0.35, 0.75);
      const fireLight = lantern(R, 2.7, 1.0, -0.2, 0xffa24a, 1.2);

      // Tanne mit Zapfen, Schneemann mit Schaufel
      const firG = E.fir(R, -6.3, 1.3, 1.35, 0x4f9a78, true);
      const cones = grp(R, -5.6, 0, 2.1);
      [[0, 0, 0.3], [0.35, 0.2, 1.2], [-0.3, 0.3, 2.0]].forEach(([x, z, r]) => mk(G.sphereLo, 0x9a6f4e, { x, y: 0.08, z, sx: 0.07, sy: 0.07, sz: 0.13, ry: r }, cones));
      const sm = E.snowmanAt(R, -2.6, 3.6, 0.5);
      if (sm.children[2]) sm.children[2].visible = false;
      const shovel = grp(sm, 0.48, 1.05, 0.1); shovel.rotation.z = -0.9;
      mk(G.cylLo, 0xe9b949, { y: 0.22, sx: 0.03, sy: 0.5, sz: 0.03 }, shovel);
      mk(G.rboxS, 0xe0483f, { y: 0.56, sx: 0.2, sy: 0.24, sz: 0.05 }, shovel);
      mk(G.cylLo, 0x8f6a4e, { x: -0.6, y: 1.1, sx: 0.025, sy: 0.55, sz: 0.025, rz: 1.1 }, sm);
      // Deko: weitere Tannen, Zaun, Schneehügel
      E.fir(R, -8.3, -2.9, 1.0, 0x5fae86, true); E.fir(R, 8.4, 0.6, 1.1, 0x5fae86, true);
      E.fence(R, -7.6, 4.3, -4.9, 6.9, 0xe9dccb); E.fence(R, -4.9, 6.9, -0.9, 8.3, 0xe9dccb); E.fence(R, -0.9, 8.3, 2.7, 8.0, 0xe9dccb); E.fence(R, 2.7, 8.0, 5.45, 6.55, 0xe9dccb); E.fence(R, 7.05, 4.9, 8.2, 2.7, 0xe9dccb);
      [[-7.2, -1.0, 0.9], [1.2, 6.9, 0.8], [6.9, 1.4, 0.7]].forEach(([x, z, s]) => mk(G.sphere, 0xffffff, { x, z, y: -0.05, sx: s * 1.4, sy: s * 0.4, sz: s, cast: false, recv: true }, R));
      [[2.2, 5.6, 1.5, 0.3], [-4.6, 3.2, 1.2, 1.1], [5.0, 1.6, 1.4, 2.0], [-1.6, 1.6, 1.1, 0.7], [-0.4, 6.0, 1.0, 1.6]].forEach(([x, z, s, r]) => mk(G.circle, 0xe6edf8, { x, y: 0.012, z, sx: s, sy: s * 0.55, rx: -Math.PI / 2, rz: r, cast: false, recv: true }, R));

      // Figuren
      const max = getMax();
      const hiding = () => flag('nb_versteck') && !flag('nb_versteck_ok');
      const isHid = n => hiding() && !flag('nb_gef_' + n);
      const spot = n => isHid(n) ? HIDE[n] : SPOT[n];
      E.placeChar(david, R, ...SPOT.david); E.placeChar(kimi, R, ...SPOT.kimi);
      E.placeChar(ella, R, ...spot('ella')); E.placeChar(phil, R, ...spot('phil'));
      R.add(max.group); max.group.position.set(spot('max')[0], 0, spot('max')[1]); max.group.rotation.y = spot('max')[2];
      [david, kimi, ella, phil, E.julia].forEach(c => c.setWinter(true));
      david.winterHat.visible = false; david.hairGroup.visible = true;
      dogDo(max, 'sit', !flag('nb_max_ok') || isHid('max'));
      // Phils Trommeltopf, Löffel, Möhren
      const drum = grp(R, -2.85, 0, 0.95);
      mk(G.cyl, 0xb8c0cc, { y: 0.14, sx: 0.26, sy: 0.28, sz: 0.26 }, drum);
      mk(G.cyl, 0x9aa3b0, { y: 0.29, sx: 0.27, sy: 0.02, sz: 0.27, nocast: true }, drum);
      const drumSnow = mk(G.sphere, 0xffffff, { y: 0.32, sx: 0.2, sy: 0.12, sz: 0.2, nocast: true }, drum);
      if (!phil.userData) phil.userData = {};
      if (!phil.userData.tools) {
        const spoon = grp(phil.arms[1], 0, -0.42, 0.05);
        mk(G.cylLo, 0xc99a6a, { y: -0.18, z: 0.12, sx: 0.03, sy: 0.5, sz: 0.03, rx: 1.0 }, spoon);
        mk(G.sphereLo, 0xd9b386, { y: -0.33, z: 0.36, sx: 0.09, sy: 0.05, sz: 0.12 }, spoon);
        const sh = grp(phil.arms[1], 0, -0.42, 0.05);
        mk(G.cylLo, 0xe9b949, { y: -0.14, z: 0.1, sx: 0.035, sy: 0.4, sz: 0.035, rx: 1.0 }, sh);
        mk(G.rboxS, 0xe0483f, { y: -0.28, z: 0.32, sx: 0.22, sy: 0.05, sz: 0.24 }, sh);
        [spoon, sh].forEach(g => g.scale.setScalar(1.3));
        phil.userData.tools = { spoon, shovel: sh };
      }
      const { spoon, shovel: philShovel } = phil.userData.tools;
      const carrots = grp(R, 0.55, 0, 4.15, 0.6);
      [-0.1, 0, 0.1].forEach((x, i) => { mk(G.coneLo, 0xf39a4a, { x, y: 0.07, z: 0.05, sx: 0.06, sy: 0.42, sz: 0.06, rx: Math.PI / 2, rz: (i - 1) * 0.2 }, carrots); mk(G.sphereLo, 0x6fbf73, { x: x * 1.6, y: 0.1, z: -0.24, sx: 0.07, sy: 0.05, sz: 0.14 }, carrots); });
      const upd = () => {
        spoon.visible = !flag('nb_phil_ok'); philShovel.visible = flag('nb_phil_ok'); drumSnow.visible = flag('nb_phil_ok');
        carrots.visible = !flag('nb_max_ok');
        soup.visible = flag('nb_sonntag'); water.visible = !flag('nb_sonntag'); bowls.forEach(b => b.visible = flag('nb_sonntag'));
        shovel.visible = !flag('nb_schaufel');
      };
      upd();
      E.onUpdate((dt, t) => {
        dogDo(max, 'update', dt, t);
        fl.forEach((f, i) => { f.scale.y = 0.4 + Math.sin(t * 9 + i * 2) * 0.1; f.position.y = 0.5 + f.scale.y * 0.3; });
        flames.forEach((f, i) => f.scale.y = 0.06 + Math.sin(t * 11 + i) * 0.012);
        steam.forEach((s, i) => { const k = (t * 0.35 + i / 3) % 1; s.position.set(Math.sin(k * 5 + i) * 0.12, 1.4 + k * 1.1, 0); s.scale.setScalar(0.1 + k * 0.16); s.material.opacity = 0.55 * (1 - k); });
        smoke.forEach((s, i) => { const k = (t * 0.2 + i / 3) % 1; s.position.set(2.2 + k * 0.5, 5.2 + k * 1.4, -0.5); s.scale.setScalar(0.16 + k * 0.22); s.material.opacity = 0.6 * (1 - k); });
        if (fireLight && typeof fireLight.intensity === 'number') fireLight.intensity = 1.1 + Math.sin(t * 13) * 0.15;
        // Phil: trommeln, schaufeln oder Augen zuhalten
        if (phil.group.parent && !phil.moving) {
          if (isHid('phil')) phil.arms.forEach((a, i) => { a.rotation.x = -2.5; a.rotation.z = (i ? -1 : 1) * 0.55; });
          else if (phil.waveT <= 0) phil.arms[1].rotation.x = -0.9 + Math.sin(t * (flag('nb_phil_ok') ? 4 : 9)) * 0.5;
        }
        if (isHid('ella') && Math.sin(t * 2.4) > 0.96) ella.hop();
        if (!E.busy && Math.sin(t * 0.8 + 2) > 0.995) kimi.wave();
      });

      /* ---------- Ablauf ---------- */
      const NEED = [['kartoffeln', 'nb_d_kartoffeln'], ['kochloeffel', 'nb_d_loeffel'], ['moehren', 'nb_d_moehren']];
      const allGiven = () => NEED.every(([, f]) => flag(f));
      const restNames = () => NEED.filter(([, f]) => !flag(f)).map(([i]) => E.ITEMS[i].name);
      const COOK_TEXTS = {
        title: 'Sonntagsessen',
        intro: 'David wirft, du fängst. Zieh den Topf mit dem Finger und fang die Zutaten. Legosteine, Socken und Gummistiefel bleiben bitte draußen.',
        win: 'Es duftet über die ganze Terrasse. Der Topf ist voll, und kein einziger Legostein ist drin. Vermutlich.',
        lose: 'Zu viel Spielzeug im Eintopf. David fischt es wieder raus. Nochmal?'
      };
      async function sonntagReward() {
        await photoOnce('nachbarn1');
        if (!gotHeart('h_sonntag')) { await scene('nb_brief'); await E.addHeart('h_sonntag'); }
      }
      async function cook() {
        await scene('nb_kochen');
        await E.mini('catch', { texts: COOK_TEXTS });
        setFlag('nb_sonntag'); upd();
        david.hop(); kimi.hop(); ella.hop(); phil.hop(); dogDo(max, 'bark'); E.burst('confetti', 50);
        await scene('nb_essen');
        await sonntagReward();
      }
      async function give(item, f, line) {
        E.removeItem(item); setFlag(f); setFlag('nb_auftrag'); E.Sound.place(); david.hop();
        await say([line]);
        if (allGiven()) await cook();
        else await say(['David: Fehlt noch: ' + restNames().join(' und ') + '. Ich rühre solange weiter Wasser um.']);
      }
      const davidUse = {
        kartoffeln: () => give('kartoffeln', 'nb_d_kartoffeln', 'David: Kartoffeln! Der Keller hat geliefert. Ich frage lieber nicht, was Ella dafür genommen hat.'),
        kochloeffel: () => give('kochloeffel', 'nb_d_loeffel', 'David: Der Kochlöffel! Und Phil hat nicht geweint? Du musst mir zeigen, wie du das machst.'),
        moehren: () => give('moehren', 'nb_d_moehren', 'David: Die Möhren! Ein bisschen angesabbert, aber das kocht sich raus. Sagt man doch so.'),
        zapfen: async () => say(['David: Ein Tannenzapfen im Eintopf? Mutig. Aber heute bleibe ich lieber klassisch.']),
        schaufel: async () => say(['David: Zum Umrühren zu klein, zum Schneeschippen auch. Aber ich kenne jemanden, der sie lieben würde.']),
        leckerli: async () => say(['David: Danke, ich hatte schon Frühstück. Das ist eher etwas für den Kollegen mit den vier Pfoten.'])
      };
      async function davidTalk() {
        if (flag('nb_sonntag')) { if (!gotHeart('h_sonntag') || !gotPhoto('nachbarn1')) await sonntagReward(); else await scene('nb_david_fertig'); return; }
        if (allGiven()) { await cook(); return; }
        if (!flag('nb_auftrag')) {
          await scene('nb_david_start');
          const i = await E.choose(['Ich besorge dir alles.', 'Ich schaue mich erst mal um.']);
          if (i === 0) { setFlag('nb_auftrag'); await scene('nb_david_ja'); } else await scene('nb_david_spaeter');
          return;
        }
        const carry = NEED.find(([i]) => has(i));
        if (carry) { await davidUse[carry[0]](); return; }
        await say(['David: Mir fehlt noch: ' + restNames().join(', ') + '.']); await scene('nb_david_tipps');
      }
      E.hot('nb_david', david.group, { kind: 'person', hy: 1.4, r: 1.0, act: davidTalk, use: davidUse, useAny: async () => say(['David: Nett gemeint. Aber das kommt mir nicht in den Topf.']) });
      E.hot('nb_topf', fire, {
        hy: 1.2, r: 0.8, sy: 2.6, reach: 2.2, minor: true, use: davidUse,
        act: async () => { if (flag('nb_sonntag')) await say(['Der Eintopf ist fertig und duftet nach Sonntag.']); else if (seenOnce('nb_topf2')) await say(['Im Topf ist bisher nur heißes Wasser. David sagt: sehr gutes heißes Wasser.']); }
      });

      E.hot('nb_kimi', kimi.group, {
        kind: 'person', hy: 1.3, r: 1.0,
        act: async () => {
          if (flag('nb_sonntag')) { await scene('nb_kimi_fertig'); return; }
          const first = !seenOnce('nb_kimi_hallo');
          if (first) await scene('nb_kimi_start');
          if (flag('nb_max_ok')) { if (!first) await scene('nb_kimi_sonst'); return; }
          if (flag('nb_leckerli')) { await scene('nb_kimi_warten'); return; }
          if (!flag('nb_auftrag') && !flag('nb_max_gesehen')) { if (!first) await scene('nb_kimi_sonst'); return; }
          const i = await E.choose(['Max hat die Möhren. Hast du etwas zum Tauschen?', 'Ich wollte nur Hallo sagen.']);
          if (i === 0) { setFlag('nb_leckerli'); await scene('nb_kimi_leckerli'); E.addItem('leckerli'); }
        },
        useAny: async () => say(['Kimi: Lieb von dir. Aber gib das lieber dem, der es gerade dringender braucht.'])
      });

      E.hot('nb_ella', ella.group, {
        kind: 'person', hy: 1.0, r: 0.85, sy: 1.9,
        act: async () => {
          if (isHid('ella')) { await found('ella'); return; }
          if (hiding()) { await scene('nb_versteck_noch'); return; }
          if (!flag('nb_ella_ok')) { setFlag('nb_weiss_zapfen'); await scene('nb_ella_laden'); if (has('zapfen')) await ellaBuy(); return; }
          if (!flag('nb_versteck_ok')) {
            if (!(flag('nb_phil_ok') && flag('nb_max_ok'))) { await scene('nb_ella_danach'); return; }
            await scene('nb_versteck_frage');
            const i = await E.choose(['Na klar. Eins, zwei, drei ...', 'Gleich, versprochen.']);
            if (i === 0) await startHide(); else await scene('nb_versteck_nein');
            return;
          }
          await scene('nb_ella_ende');
        },
        use: { zapfen: async () => { if (isHid('ella')) await found('ella'); else await ellaBuy(); } },
        useAny: async () => { if (isHid('ella')) { await found('ella'); return; } E.Sound.buzz(); await scene('nb_ella_falsch'); }
      });
      async function ellaBuy() {
        E.removeItem('zapfen'); setFlag('nb_ella_ok'); ella.hop();
        const lines = E.L('scenes.nb_ella_kauf', []);
        await say(lines.slice(0, 1));
        const [ex, ez, er] = SPOT.ella;
        await moveChar(ella, -0.55, -4.25, 2.6);
        await E.tween(0.3, k => { hatchLid.rotation.x = 0.3 - k * 1.1; });
        ella.group.visible = false; E.Sound.tone(110, 0.12, 'square', 0.1); E.Sound.tone(90, 0.12, 'square', 0.1, 0.25);
        await say(lines.slice(1, 2));
        ella.group.visible = true;
        await E.tween(0.3, k => { hatchLid.rotation.x = -0.8 + k * 1.1; });
        await moveChar(ella, ex, ez, 2.6); face(ella, er); ella.hop();
        await say(lines.slice(2));
        E.addItem('kartoffeln');
      }
      E.hot('nb_phil', phil.group, {
        kind: 'person', hy: 0.75, r: 0.8, sy: 1.5,
        act: async () => {
          if (isHid('phil')) { await found('phil'); return; }
          if (!flag('nb_phil_ok')) { setFlag('nb_weiss_phil'); await scene('nb_phil_start'); return; }
          phil.hop(); await scene('nb_phil_danach');
        },
        use: {
          schaufel: async () => {
            E.removeItem('schaufel'); setFlag('nb_phil_ok'); upd(); phil.hop(); E.Sound.success();
            await scene('nb_phil_tausch'); E.addItem('kochloeffel');
          }
        },
        useAny: async () => { if (isHid('phil')) { await found('phil'); return; } await scene('nb_phil_falsch'); }
      });
      E.hot('nb_max', max.group, {
        kind: 'person', hy: 0.6, r: 0.85, sy: 1.5,
        act: async () => {
          if (isHid('max')) { await found('max'); return; }
          dogDo(max, 'wag');
          if (!flag('nb_max_ok')) { setFlag('nb_max_gesehen'); await scene('nb_max_start'); return; }
          dogDo(max, 'bark'); await scene('nb_max_danach');
        },
        use: {
          leckerli: async () => maxTrade('leckerli'),
          // die Leckerlitüte aus dem Wohnzimmer (x_home) funktioniert genauso, bleibt aber im Inventar
          leckerlituete: async () => { if (isHid('max')) await found('max'); else if (flag('nb_max_ok')) await scene('nb_max_danach'); else await maxTrade(null); }
        },
        useAny: async () => { if (isHid('max')) { await found('max'); return; } await scene('nb_max_falsch'); }
      });

      async function maxTrade(item) {
        if (item) E.removeItem(item);
        E.removeItem('leckerli');
        setFlag('nb_max_ok'); setFlag('nb_max_gesehen'); dogDo(max, 'bark'); dogDo(max, 'wag'); dogDo(max, 'sit', false); E.Sound.success();
        await scene('nb_max_tausch'); upd(); E.addItem('moehren');
      }

      /* ---------- Verstecken ---------- */
      const grpOf = n => n === 'max' ? max.group : (n === 'ella' ? ella : phil).group;
      const setRy = (n, ry) => { if (n === 'max') max.group.rotation.y = ry; else face(n === 'ella' ? ella : phil, ry); };
      const mover = {
        ella: (x, z) => moveChar(ella, x, z, 3.2), phil: (x, z) => moveChar(phil, x, z, 1.8),
        max: async (x, z) => { await Promise.race([Promise.resolve(dogDo(max, 'moveTo', x, z, 4)), E.sleep(3000)]); max.group.position.x = x; max.group.position.z = z; }
      };
      async function startHide() {
        await E.fadeOut();
        setFlag('nb_versteck');
        ['ella', 'phil', 'max'].forEach(n => { const [x, z, ry] = HIDE[n]; const g = grpOf(n); g.position.x = x; g.position.z = z; setRy(n, ry); });
        dogDo(max, 'sit', true);
        await E.fadeIn();
        await scene('nb_versteck_los');
      }
      async function found(n) {
        setFlag('nb_gef_' + n); E.Sound.success(); E.burst('stars', 24);
        if (n === 'max') { dogDo(max, 'bark'); dogDo(max, 'wag'); dogDo(max, 'sit', false); } else (n === 'ella' ? ella : phil).hop();
        await scene('nb_gef_' + n);
        const [x, z, ry] = SPOT[n];
        await mover[n](x, z); setRy(n, ry);
        if (['ella', 'phil', 'max'].every(k => flag('nb_gef_' + k))) {
          setFlag('nb_versteck_ok'); ella.hop(); phil.hop(); E.burst('confetti', 40);
          await scene('nb_versteck_fertig');
        }
      }
      chest(R, -5.2, 5.0, {
        id: 'nb_truhe', ry: 0.6, heart: 'h_nachbarn',
        locked: () => flag('nb_versteck_ok') ? null : String(E.L('scenes.nb_truhe_zu', ['Nur für Gewinner.']).join(' ')),
        onOpen: async () => { if (!gotPhoto('nachbarn2')) { await scene('nb_foto_tuer'); await photoOnce('nachbarn2'); } }
      });

      /* ---------- Deko-Hotspots ---------- */
      E.hot('nb_tanne', firG, {
        hy: 1.2, r: 1.1, sy: 3.6, reach: 2.6,
        act: async () => { if (!flag('nb_zapfen')) { setFlag('nb_zapfen'); await scene('nb_zapfen'); E.addItem('zapfen'); } else await scene('nb_tanne_leer'); }
      });
      E.hot('nb_schneemann', sm, {
        hy: 1.0, r: 0.8, sy: 2.2, reach: 2.2,
        act: async () => { if (!flag('nb_schaufel')) { setFlag('nb_schaufel'); upd(); await scene('nb_schaufel'); E.addItem('schaufel'); } else await scene('nb_schneemann_leer'); }
      });
      E.hot('nb_tuer', doorG, { hy: 1.4, r: 0.9, sy: 3.2, reach: 2.8, minor: true });
      E.hot('nb_fenster', win, { hy: 0, r: 0.9, sy: 1.1, reach: 3.0, minor: true });
      E.hot('nb_tisch', tableG, { hy: 0.9, r: 1.2, sy: 1.7, reach: 2.6, minor: true });
      E.hot('nb_laden', shop, { hy: 0.6, r: 0.6, sy: 1.5, reach: 2.2, minor: true });
      door(R, 6.25, 5.75, { id: 'nb_tor', ry: Math.atan2(-6.25, -5.75), to: 'hof', label: 'Zum Hof', color: 0xe9dccb, w: 1.5, h: 1.1 });
      return { start: [5.2, 4.7], bounds: { r: 8.5 }, camDist: 18.5, bannerSmall: 'Bei den Nachbarn' };
    }
  });

  /* =====================================================================
     Hinweise
     ===================================================================== */
  E.EXT.hint.push(() => {
    const p = E.state.place;
    if (p === 'scheune') {
      if (!flag('sch_musik')) {
        if (!flag('sch_platte_genommen')) return 'fron_sch_platte';
        if (!flag('sch_strom')) return has('sicherung') ? 'fron_sch_einsetzen' : 'fron_sch_sicherung';
        return 'fron_sch_auflegen';
      }
      if (!flag('sch_boogie') || !gotHeart('h_boogie')) return 'fron_sch_tanzen';
      if (!gotHeart('h_fitness') || !gotPhoto('fit1')) return 'fron_sch_hinten';
      return null;
    }
    if (p === 'fitness') {
      if (!flag('fit_sicherung_genommen')) return 'fron_fit_karton';
      if (!gotHeart('h_fitness')) return 'fron_fit_hantel';
      if (!gotPhoto('fit1')) return 'fron_fit_station';
      if (!gotHeart('h_boogie')) return 'fron_fit_zurueck';
      return null;
    }
    if (p === 'nachbarn') {
      if (!flag('nb_sonntag')) {
        if (['kartoffeln', 'kochloeffel', 'moehren'].some(has)) return 'fron_nb_bringen';
        if (!flag('nb_auftrag')) return 'fron_nb_start';
        if (!flag('nb_d_kartoffeln')) return 'fron_nb_kartoffeln';
        if (!flag('nb_d_loeffel')) return 'fron_nb_loeffel';
        if (!flag('nb_d_moehren')) return 'fron_nb_moehren';
        return 'fron_nb_kochen';
      }
      if (!gotHeart('h_sonntag')) return 'fron_nb_kochen';
      if (!flag('nb_versteck')) return 'fron_nb_versteck_start';
      if (!flag('nb_versteck_ok')) return 'fron_nb_versteck';
      if (!gotHeart('h_nachbarn')) return 'fron_nb_truhe';
      return null;
    }
    return null;
  });

  /* =====================================================================
     Debug-Einstiege (index.html#fron-...)
     ===================================================================== */
  const dbg = (name, place, flags = [], items = []) => {
    E.EXT.debug[name] = async () => {
      flags.forEach(f => { E.state.flags[f] = true; }); items.forEach(i => { if (!E.state.inv.includes(i)) E.state.inv.push(i); });
      E.state.flags.auto_frei = true; E.state.seen.place_hof = true;
      await E.goPlace(place, { from: 'hof' });
    };
  };
  const NB_DONE = ['nb_auftrag', 'nb_zapfen', 'nb_schaufel', 'nb_leckerli', 'nb_ella_ok', 'nb_phil_ok', 'nb_max_ok'];
  dbg('fron-musik', 'scheune', ['sch_platte_genommen', 'fit_sicherung_genommen', 'sch_strom'], ['schallplatte']);
  dbg('fron-party', 'scheune', ['sch_platte_genommen', 'fit_sicherung_genommen', 'sch_strom', 'sch_platte_drin', 'sch_musik']);
  dbg('fron-fitness', 'fitness');
  dbg('fron-kochen', 'nachbarn', NB_DONE, ['kartoffeln', 'kochloeffel', 'moehren']);
  dbg('fron-versteck', 'nachbarn', [...NB_DONE, 'nb_d_kartoffeln', 'nb_d_loeffel', 'nb_d_moehren', 'nb_sonntag', 'nb_versteck']);
}
