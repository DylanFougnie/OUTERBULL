// Conseils (questions-réponses par thème) et page contact, 6 langues.
// Chargé après data.js : ajoute TXT[l].guide et les textes d'interface.
(() => {
const G = {
fr:{ui:{nav_guide:"Conseils",guide_k:"Guide",guide_t:"Bien choisir son matériel.",guide_p:"Nos réponses aux questions qu'on se pose avant d'acheter : fléchettes, cible, protection du mur et éclairage.",
nav_contact:"Contact",ct_k:"Contact",ct_t:"Une question ? Écris-nous.",ct_p:"Un doute sur une taille, une compatibilité ou une commande : on te répond en français.",ct_mail_l:"E-mail",ct_mail:"Adresse e-mail bientôt disponible",ct_delay_l:"Délai de réponse",ct_delay:"Sous 48 h ouvrées",ct_zone_l:"Livraison",ct_zone:"France métropolitaine (hors Corse et DOM-TOM)",ct_name:"Ton prénom",ct_from:"Ton e-mail",ct_subj:"Sujet",ct_s1:"Question sur un produit",ct_s2:"Ma commande",ct_s3:"Retour ou échange",ct_s4:"Autre",ct_msg:"Ton message",ct_send:"Envoyer",ct_demo:"Site de démonstration : l'envoi de messages n'est pas encore actif, ton message n'a pas été envoyé."},
guide:[
["Fléchettes",[
["Pourquoi choisir du tungstène à 90 % ?","Le tungstène est environ deux fois plus dense que le laiton. À poids égal, le fût est donc beaucoup plus fin : tes fléchettes se gênent moins quand elles se regroupent sur le même secteur, et tu passes plus facilement derrière une fléchette déjà plantée. Plus le taux de tungstène est élevé, plus le fût est fin. Le 90 % est le standard des joueurs réguliers. Le laiton reste un bon choix pour débuter, car il coûte moins cher."],
["Quel poids prendre ?","La plupart des joueurs jouent entre 20 et 24 g, et c'est un bon point de départ. Une fléchette plus lourde file plus droit et pardonne un lancer moins régulier. Une plus légère demande un geste plus précis mais fatigue moins. Le bon poids est celui avec lequel tu groupes le mieux : n'hésite pas à essayer deux poids proches."],
["À quoi servent les tiges et les ailettes ?","Elles stabilisent la fléchette en vol. Une ailette plus grande la stabilise davantage, une tige plus courte la rend plus réactive. Vérifie toujours la compatibilité : les ailettes à tige intégrée se vissent directement sur le fût, et les ailettes AK4 ne vont que sur les tiges AK7. C'est indiqué sur chaque fiche."]]],
["Cible",[
["Pourquoi une cible en sisal ?","Les fibres de sisal compressées s'écartent quand la pointe entre puis se resserrent quand tu la retires : la cible se referme et dure longtemps. C'est le matériau des cibles de compétition, pour les fléchettes à pointe acier."],
["À quelle hauteur et à quelle distance l'installer ?","Le centre de la cible (le bull) doit être à 1,73 m du sol. La ligne de tir se trouve à 2,37 m de la face de la cible, mesurés au sol. Pour vérifier, la diagonale entre le bull et la ligne de tir doit faire 2,93 m."],
["Comment faire durer ma cible ?","Si ta cible le permet, tourne-la d'un cran de temps en temps pour répartir l'usure sur tous les secteurs. Ne la mouille jamais, l'eau abîme le sisal. Retire les fléchettes en les tournant légèrement plutôt qu'en tirant d'un coup sec."]]],
["Protection du mur",[
["Pourquoi un anneau de protection ?","Les fléchettes qui ratent la cible finissent dans le mur. L'anneau en mousse EVA entoure la cible et arrête ces fléchettes : ton mur reste propre et tes pointes ne s'émoussent pas sur le plâtre. Il va sur toutes les cibles standard de 45 cm."],
["Je ne veux pas percer, comment faire ?","Prends un trépied : la cible se fixe dessus et se déplace quand tu veux. Le Pack Tout-en-un l'inclut avec la cible, l'anneau et un tapis de lancer."]]],
["Éclairage",[
["Pourquoi éclairer la cible ?","Un plafonnier ou une lampe placée sur le côté crée des ombres : les fléchettes plantées cachent une partie des secteurs. Un éclairage LED tout autour de la cible éclaire de façon égale, sans ombre, et tu vois mieux où viser. C'est aussi plus confortable pour les yeux pendant une longue partie."],
["Arche LED ou éclairage 360° ?","L'arche éclaire la cible par le dessus et convient à un usage loisir. L'éclairage 360° entoure entièrement la cible et supprime les ombres de tous les côtés, comme sur les tournois."]]]
]},
en:{ui:{nav_guide:"Advice",guide_k:"Guide",guide_t:"Choosing the right gear.",guide_p:"Our answers to the questions people ask before buying: darts, dartboard, wall protection and lighting.",
nav_contact:"Contact",ct_k:"Contact",ct_t:"A question? Write to us.",ct_p:"Not sure about a size, a fit or an order? We'll get back to you.",ct_mail_l:"Email",ct_mail:"Email address coming soon",ct_delay_l:"Reply time",ct_delay:"Within 2 working days",ct_zone_l:"Delivery",ct_zone:"Mainland France (excluding Corsica and overseas territories)",ct_name:"Your first name",ct_from:"Your email",ct_subj:"Subject",ct_s1:"Product question",ct_s2:"My order",ct_s3:"Return or exchange",ct_s4:"Other",ct_msg:"Your message",ct_send:"Send",ct_demo:"Demo site: sending messages isn't active yet, your message has not been sent."},
guide:[
["Darts",[
["Why choose 90% tungsten?","Tungsten is about twice as dense as brass. For the same weight the barrel is much slimmer, so your darts get in each other's way less when they group on the same segment, and it's easier to land behind a dart already in the board. The higher the tungsten content, the slimmer the barrel. 90% is the standard for regular players. Brass is still a good choice to start with, as it costs less."],
["Which weight should I pick?","Most players throw between 20 and 24 g, which is a good starting point. A heavier dart flies straighter and forgives a less consistent throw. A lighter one needs a more precise action but is less tiring. The right weight is the one you group best with: feel free to try two close weights."],
["What do shafts and flights do?","They keep the dart stable in flight. A bigger flight adds stability, a shorter shaft makes the dart more responsive. Always check compatibility: one-piece flights screw straight into the barrel, and AK4 flights only fit AK7 shafts. It's stated on every product page."]]],
["Dartboard",[
["Why a sisal dartboard?","The compressed sisal fibres part when the tip goes in and close up again when you pull it out, so the board heals itself and lasts a long time. It's the material used for competition boards, for steel tip darts."],
["What height and distance?","The centre of the board (the bull) should be 1.73 m from the floor. The throw line is 2.37 m from the face of the board, measured along the floor. To check, the diagonal from the bull to the throw line should be 2.93 m."],
["How do I make my board last?","If your board allows it, rotate it by one segment now and then to spread the wear. Never wet it, water damages sisal. Remove darts with a slight twist rather than a sharp pull."]]],
["Wall protection",[
["Why a surround ring?","Darts that miss the board end up in the wall. The EVA foam ring goes around the board and stops them: your wall stays clean and your tips don't blunt on plaster. It fits all standard 45 cm boards."],
["I don't want to drill, what can I do?","Get a stand: the board mounts on it and you can move it whenever you like. The All-in-one Pack includes it with the board, the ring and a throw mat."]]],
["Lighting",[
["Why light the board?","A ceiling light or a lamp at the side casts shadows: darts in the board hide part of the segments. LED lighting all around the board lights it evenly, with no shadows, so you see your target better. It's also easier on the eyes during a long session."],
["LED arch or 360° lighting?","The arch lights the board from above and suits casual play. 360° lighting surrounds the whole board and removes shadows from every side, as at tournaments."]]]
]},
de:{ui:{nav_guide:"Ratgeber",guide_k:"Ratgeber",guide_t:"Die richtige Ausrüstung wählen.",guide_p:"Unsere Antworten auf die Fragen vor dem Kauf: Darts, Dartscheibe, Wandschutz und Beleuchtung.",
nav_contact:"Kontakt",ct_k:"Kontakt",ct_t:"Eine Frage? Schreib uns.",ct_p:"Unsicher bei Größe, Kompatibilität oder Bestellung? Wir antworten dir.",ct_mail_l:"E-Mail",ct_mail:"E-Mail-Adresse folgt in Kürze",ct_delay_l:"Antwortzeit",ct_delay:"Innerhalb von 2 Werktagen",ct_zone_l:"Lieferung",ct_zone:"Festland-Frankreich (ohne Korsika und Überseegebiete)",ct_name:"Dein Vorname",ct_from:"Deine E-Mail",ct_subj:"Betreff",ct_s1:"Frage zu einem Produkt",ct_s2:"Meine Bestellung",ct_s3:"Rückgabe oder Umtausch",ct_s4:"Sonstiges",ct_msg:"Deine Nachricht",ct_send:"Senden",ct_demo:"Demo-Website: Der Nachrichtenversand ist noch nicht aktiv, deine Nachricht wurde nicht gesendet."},
guide:[
["Darts",[
["Warum 90 % Wolfram?","Wolfram ist etwa doppelt so dicht wie Messing. Bei gleichem Gewicht ist das Barrel deutlich schlanker: Deine Pfeile behindern sich weniger, wenn sie im selben Segment landen, und du kommst leichter hinter einen Pfeil, der schon steckt. Je höher der Wolframanteil, desto schlanker das Barrel. 90 % ist der Standard für regelmäßige Spieler. Messing bleibt für den Einstieg eine gute, günstigere Wahl."],
["Welches Gewicht?","Die meisten Spieler werfen zwischen 20 und 24 g, ein guter Ausgangspunkt. Ein schwererer Pfeil fliegt gerader und verzeiht einen unregelmäßigeren Wurf. Ein leichterer verlangt mehr Präzision, ermüdet aber weniger. Das richtige Gewicht ist das, mit dem du am engsten gruppierst: Probier ruhig zwei nahe Gewichte aus."],
["Wozu Schäfte und Flights?","Sie stabilisieren den Pfeil im Flug. Ein größerer Flight stabilisiert mehr, ein kürzerer Schaft macht den Pfeil reaktiver. Prüfe immer die Kompatibilität: Flights mit integriertem Schaft werden direkt ins Barrel geschraubt, AK4-Flights passen nur auf AK7-Schäfte. Das steht auf jeder Produktseite."]]],
["Dartscheibe",[
["Warum eine Sisalscheibe?","Die gepressten Sisalfasern weichen beim Eindringen der Spitze aus und schließen sich beim Herausziehen wieder: Die Scheibe regeneriert sich und hält lange. Es ist das Material der Turnierscheiben für Steeldarts."],
["In welcher Höhe und Entfernung?","Die Mitte der Scheibe (das Bull) gehört auf 1,73 m Höhe. Die Abwurflinie liegt 2,37 m von der Scheibenvorderseite entfernt, am Boden gemessen. Zur Kontrolle: Die Diagonale vom Bull zur Abwurflinie beträgt 2,93 m."],
["Wie hält meine Scheibe länger?","Wenn deine Scheibe es erlaubt, dreh sie ab und zu um ein Segment, um den Verschleiß zu verteilen. Mach sie nie nass, Wasser schadet dem Sisal. Zieh die Pfeile mit einer leichten Drehung heraus statt mit einem Ruck."]]],
["Wandschutz",[
["Warum ein Schutzring?","Pfeile, die die Scheibe verfehlen, landen in der Wand. Der Ring aus EVA-Schaum umgibt die Scheibe und fängt sie ab: Die Wand bleibt sauber und deine Spitzen werden am Putz nicht stumpf. Er passt auf alle Standardscheiben mit 45 cm."],
["Ich will nicht bohren, was tun?","Nimm einen Ständer: Die Scheibe wird darauf befestigt und lässt sich jederzeit umstellen. Das All-in-one-Paket enthält ihn mit Scheibe, Ring und Wurfmatte."]]],
["Beleuchtung",[
["Warum die Scheibe beleuchten?","Eine Deckenleuchte oder seitliche Lampe wirft Schatten: Steckende Pfeile verdecken Teile der Segmente. Eine LED-Beleuchtung rund um die Scheibe leuchtet sie gleichmäßig und schattenfrei aus, du siehst dein Ziel besser. Bei langen Spielen ist das auch angenehmer für die Augen."],
["LED-Bogen oder 360°-Beleuchtung?","Der Bogen beleuchtet die Scheibe von oben und reicht für Freizeitspieler. Die 360°-Beleuchtung umschließt die ganze Scheibe und entfernt Schatten von allen Seiten, wie bei Turnieren."]]]
]},
es:{ui:{nav_guide:"Consejos",guide_k:"Guía",guide_t:"Elegir bien tu material.",guide_p:"Nuestras respuestas a las preguntas antes de comprar: dardos, diana, protección de la pared e iluminación.",
nav_contact:"Contacto",ct_k:"Contacto",ct_t:"¿Una pregunta? Escríbenos.",ct_p:"¿Dudas sobre una medida, una compatibilidad o un pedido? Te respondemos.",ct_mail_l:"Correo",ct_mail:"Dirección de correo disponible pronto",ct_delay_l:"Plazo de respuesta",ct_delay:"En 2 días laborables",ct_zone_l:"Entrega",ct_zone:"Francia metropolitana (sin Córcega ni territorios de ultramar)",ct_name:"Tu nombre",ct_from:"Tu correo",ct_subj:"Asunto",ct_s1:"Pregunta sobre un producto",ct_s2:"Mi pedido",ct_s3:"Devolución o cambio",ct_s4:"Otro",ct_msg:"Tu mensaje",ct_send:"Enviar",ct_demo:"Sitio de demostración: el envío de mensajes aún no está activo, tu mensaje no se ha enviado."},
guide:[
["Dardos",[
["¿Por qué tungsteno al 90 %?","El tungsteno es unas dos veces más denso que el latón. Con el mismo peso, el barril es mucho más fino: tus dardos se estorban menos cuando se agrupan en el mismo sector y es más fácil colocarse detrás de un dardo ya clavado. Cuanto más tungsteno, más fino el barril. El 90 % es el estándar de los jugadores habituales. El latón sigue siendo una buena opción para empezar, porque cuesta menos."],
["¿Qué peso elegir?","La mayoría de los jugadores lanzan entre 20 y 24 g, un buen punto de partida. Un dardo más pesado vuela más recto y perdona un lanzamiento menos regular. Uno más ligero exige un gesto más preciso pero cansa menos. El peso correcto es con el que mejor agrupas: prueba dos pesos cercanos."],
["¿Para qué sirven las cañas y las plumas?","Estabilizan el dardo en vuelo. Una pluma más grande estabiliza más, una caña más corta lo hace más reactivo. Comprueba siempre la compatibilidad: las plumas con caña integrada se enroscan directamente en el barril y las plumas AK4 solo van en cañas AK7. Se indica en cada ficha."]]],
["Diana",[
["¿Por qué una diana de sisal?","Las fibras de sisal prensadas se separan al entrar la punta y se cierran al sacarla: la diana se regenera y dura mucho. Es el material de las dianas de competición, para dardos de punta de acero."],
["¿A qué altura y distancia?","El centro de la diana (el bull) debe estar a 1,73 m del suelo. La línea de tiro está a 2,37 m de la cara de la diana, medidos en el suelo. Para comprobarlo, la diagonal del bull a la línea de tiro mide 2,93 m."],
["¿Cómo hacer que dure mi diana?","Si tu diana lo permite, gírala un sector de vez en cuando para repartir el desgaste. No la mojes nunca, el agua estropea el sisal. Saca los dardos girándolos un poco en lugar de tirar de golpe."]]],
["Protección de la pared",[
["¿Por qué un anillo de protección?","Los dardos que fallan la diana acaban en la pared. El anillo de espuma EVA rodea la diana y los detiene: la pared queda limpia y las puntas no se desgastan contra el yeso. Sirve para todas las dianas estándar de 45 cm."],
["No quiero taladrar, ¿qué hago?","Elige un trípode: la diana se fija en él y la mueves cuando quieras. El Pack Todo en uno lo incluye con la diana, el anillo y una alfombra de tiro."]]],
["Iluminación",[
["¿Por qué iluminar la diana?","Una lámpara de techo o lateral crea sombras: los dardos clavados tapan parte de los sectores. Una iluminación LED alrededor de la diana la ilumina de forma uniforme y sin sombras, y ves mejor dónde apuntar. También cansa menos la vista en partidas largas."],
["¿Arco LED o iluminación 360°?","El arco ilumina la diana desde arriba y basta para jugar por ocio. La iluminación 360° rodea toda la diana y elimina las sombras por todos los lados, como en los torneos."]]]
]},
it:{ui:{nav_guide:"Consigli",guide_k:"Guida",guide_t:"Scegliere bene l'attrezzatura.",guide_p:"Le nostre risposte alle domande prima dell'acquisto: freccette, bersaglio, protezione del muro e illuminazione.",
nav_contact:"Contatti",ct_k:"Contatti",ct_t:"Una domanda? Scrivici.",ct_p:"Dubbi su una misura, una compatibilità o un ordine? Ti rispondiamo.",ct_mail_l:"E-mail",ct_mail:"Indirizzo e-mail in arrivo",ct_delay_l:"Tempi di risposta",ct_delay:"Entro 2 giorni lavorativi",ct_zone_l:"Consegna",ct_zone:"Francia metropolitana (esclusi Corsica e territori d'oltremare)",ct_name:"Il tuo nome",ct_from:"La tua e-mail",ct_subj:"Oggetto",ct_s1:"Domanda su un prodotto",ct_s2:"Il mio ordine",ct_s3:"Reso o cambio",ct_s4:"Altro",ct_msg:"Il tuo messaggio",ct_send:"Invia",ct_demo:"Sito dimostrativo: l'invio dei messaggi non è ancora attivo, il tuo messaggio non è stato inviato."},
guide:[
["Freccette",[
["Perché il tungsteno al 90 %?","Il tungsteno è circa due volte più denso dell'ottone. A parità di peso il fusto è molto più sottile: le freccette si ostacolano meno quando si raggruppano nello stesso settore ed è più facile piazzarsi dietro una freccetta già conficcata. Più tungsteno c'è, più il fusto è sottile. Il 90 % è lo standard dei giocatori abituali. L'ottone resta una buona scelta per iniziare, perché costa meno."],
["Che peso scegliere?","La maggior parte dei giocatori lancia tra 20 e 24 g, un buon punto di partenza. Una freccetta più pesante vola più dritta e perdona un lancio meno regolare. Una più leggera richiede un gesto più preciso ma stanca meno. Il peso giusto è quello con cui raggruppi meglio: prova due pesi vicini."],
["A cosa servono aste e alette?","Stabilizzano la freccetta in volo. Un'aletta più grande stabilizza di più, un'asta più corta la rende più reattiva. Controlla sempre la compatibilità: le alette con asta integrata si avvitano direttamente nel fusto e le alette AK4 vanno solo sulle aste AK7. È indicato su ogni scheda."]]],
["Bersaglio",[
["Perché un bersaglio in sisal?","Le fibre di sisal pressate si aprono quando entra la punta e si richiudono quando la estrai: il bersaglio si rigenera e dura a lungo. È il materiale dei bersagli da competizione, per freccette a punta in acciaio."],
["A che altezza e distanza?","Il centro del bersaglio (il bull) deve essere a 1,73 m da terra. La linea di tiro è a 2,37 m dalla faccia del bersaglio, misurati a terra. Per verificare, la diagonale dal bull alla linea di tiro misura 2,93 m."],
["Come far durare il bersaglio?","Se il tuo bersaglio lo permette, ruotalo di un settore ogni tanto per distribuire l'usura. Non bagnarlo mai, l'acqua rovina il sisal. Estrai le freccette ruotandole leggermente invece di tirarle di colpo."]]],
["Protezione del muro",[
["Perché un anello di protezione?","Le freccette che mancano il bersaglio finiscono nel muro. L'anello in schiuma EVA circonda il bersaglio e le ferma: il muro resta pulito e le punte non si consumano sull'intonaco. Va su tutti i bersagli standard da 45 cm."],
["Non voglio forare, come faccio?","Scegli un treppiede: il bersaglio si fissa sopra e lo sposti quando vuoi. Il Pack Tutto in uno lo include con bersaglio, anello e tappeto di lancio."]]],
["Illuminazione",[
["Perché illuminare il bersaglio?","Una plafoniera o una lampada laterale crea ombre: le freccette conficcate coprono parte dei settori. Un'illuminazione LED tutt'intorno al bersaglio lo illumina in modo uniforme e senza ombre, e vedi meglio dove mirare. Affatica anche meno gli occhi nelle partite lunghe."],
["Arco LED o illuminazione 360°?","L'arco illumina il bersaglio dall'alto ed è adatto al gioco amatoriale. L'illuminazione 360° circonda tutto il bersaglio ed elimina le ombre da ogni lato, come nei tornei."]]]
]},
nl:{ui:{nav_guide:"Advies",guide_k:"Gids",guide_t:"Het juiste materiaal kiezen.",guide_p:"Onze antwoorden op de vragen vóór je koopt: pijlen, dartbord, muurbescherming en verlichting.",
nav_contact:"Contact",ct_k:"Contact",ct_t:"Een vraag? Schrijf ons.",ct_p:"Twijfel over een maat, compatibiliteit of bestelling? We antwoorden je.",ct_mail_l:"E-mail",ct_mail:"E-mailadres volgt binnenkort",ct_delay_l:"Reactietijd",ct_delay:"Binnen 2 werkdagen",ct_zone_l:"Levering",ct_zone:"Vasteland van Frankrijk (zonder Corsica en overzeese gebieden)",ct_name:"Je voornaam",ct_from:"Je e-mail",ct_subj:"Onderwerp",ct_s1:"Vraag over een product",ct_s2:"Mijn bestelling",ct_s3:"Retour of ruil",ct_s4:"Anders",ct_msg:"Je bericht",ct_send:"Versturen",ct_demo:"Demosite: berichten versturen is nog niet actief, je bericht is niet verstuurd."},
guide:[
["Pijlen",[
["Waarom 90 % wolfraam?","Wolfraam is ongeveer twee keer zo dicht als messing. Bij hetzelfde gewicht is de barrel veel slanker: je pijlen zitten elkaar minder in de weg als ze in hetzelfde vak landen, en je komt makkelijker achter een pijl die al in het bord zit. Hoe hoger het wolfraamgehalte, hoe slanker de barrel. 90 % is de standaard voor vaste spelers. Messing blijft een goede, goedkopere keuze om te beginnen."],
["Welk gewicht kies ik?","De meeste spelers gooien tussen 20 en 24 g, een goed startpunt. Een zwaardere pijl vliegt rechter en vergeeft een minder regelmatige worp. Een lichtere vraagt een preciezere beweging maar is minder vermoeiend. Het juiste gewicht is dat waarmee je het strakst groepeert: probeer gerust twee gewichten die dicht bij elkaar liggen."],
["Waarvoor dienen shafts en flights?","Ze houden de pijl stabiel in de lucht. Een grotere flight geeft meer stabiliteit, een kortere shaft maakt de pijl reactiever. Controleer altijd de compatibiliteit: flights met geïntegreerde shaft schroef je direct in de barrel, en AK4-flights passen alleen op AK7-shafts. Dat staat op elke productpagina."]]],
["Dartbord",[
["Waarom een sisalbord?","De geperste sisalvezels wijken als de punt erin gaat en sluiten weer als je hem eruit trekt: het bord herstelt zich en gaat lang mee. Het is het materiaal van wedstrijdborden, voor steeltippijlen."],
["Op welke hoogte en afstand?","Het midden van het bord (de bull) hoort op 1,73 m van de vloer. De werplijn ligt 2,37 m van de voorkant van het bord, gemeten over de vloer. Ter controle: de diagonaal van de bull tot de werplijn is 2,93 m."],
["Hoe gaat mijn bord langer mee?","Als je bord het toelaat, draai het af en toe een vak verder om de slijtage te spreiden. Maak het nooit nat, water beschadigt sisal. Trek de pijlen er met een lichte draai uit in plaats van met een ruk."]]],
["Muurbescherming",[
["Waarom een beschermring?","Pijlen die het bord missen belanden in de muur. De ring van EVA-schuim zit rond het bord en houdt ze tegen: je muur blijft schoon en je punten worden niet bot op het pleisterwerk. Hij past op alle standaardborden van 45 cm."],
["Ik wil niet boren, wat nu?","Neem een standaard: het bord wordt erop bevestigd en je verplaatst het wanneer je wilt. Het Alles-in-één-pakket bevat hem met het bord, de ring en een werpmat."]]],
["Verlichting",[
["Waarom het bord verlichten?","Een plafondlamp of een lamp aan de zijkant geeft schaduw: pijlen in het bord verbergen een deel van de vakken. Ledverlichting rondom het bord verlicht het gelijkmatig en zonder schaduw, zodat je beter ziet waar je mikt. Het is ook prettiger voor je ogen tijdens een lange sessie."],
["Ledboog of 360°-verlichting?","De boog verlicht het bord van bovenaf en is genoeg voor recreatief spelen. 360°-verlichting omringt het hele bord en haalt schaduwen van alle kanten weg, zoals op toernooien."]]]
]}
};
for (const l in G) { const T = window.OB.TXT[l]; if (!T) continue; T.guide = G[l].guide; Object.assign(T.ui, G[l].ui); }
})();
