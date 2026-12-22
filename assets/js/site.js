/*
  Klein script voor het menu en de zoekfunctie.
  Een nieuwe pagina vindbaar maken? Voeg een regel toe aan PAGINAS hieronder:
  titel, sectie, extra zoekwoorden en het adres.
*/
{
  const PAGINAS = [
    ["Ik ben ziek gemeld: wat nu?", "Ik ben ziek gemeld", "Je bent ziek gemeld. Wat moet je doen, wat mag je werkgever vragen en wat gebeurt er als je langer ziek bent? Uitleg in gewone taal.", "ziek-gemeld/"],
    ["De 104 weken stap voor stap", "Ik ben ziek gemeld", "Van ziekmelding tot einde loondoorbetaling na 104 weken: welke stappen komen er, wie doet wat en wat moet jij doen? De Wet verbetering poortwachter uitgelegd.", "ziek-gemeld/tijdlijn-104-weken/"],
    ["Het gesprek met de bedrijfsarts of arbodienst", "Ik ben ziek gemeld", "gesprek bedrijfsarts arbodienst arbo-adviseur arboarts taakdelegatie spreekuur Met wie praat je bij de arbodienst, wat mag die persoon doen, wat neem je mee en wat krijgt je werkgever te horen? Uitleg in gewone taal.", "ziek-gemeld/gesprek-bedrijfsarts/"],
    ["Wat je werkgever wel en niet mag weten", "Ik ben ziek gemeld", "Wat mag je werkgever vragen als je je ziek meldt, en wat niet? Volgens de regels van de Autoriteit Persoonsgegevens, in gewone taal.", "ziek-gemeld/wat-mag-je-werkgever-weten/"],
    ["Je rechten en plichten", "Ik ben ziek gemeld", "Wat moet je doen als je ziek bent, en waar heb je recht op? Plus: wat je kunt doen als je het niet eens bent met je werkgever of de bedrijfsarts.", "ziek-gemeld/rechten-en-plichten/"],
    ["Loon en geld tijdens ziekte", "Ik ben ziek gemeld", "Hoeveel loon krijg je als je ziek bent, en hoe lang? Over 70%, het minimumloon, wachtdagen en wat je doet als je loon niet wordt betaald.", "ziek-gemeld/loon/"],
    ["Ziek en je contract", "Ik ben ziek gemeld", "Mag je werkgever je ontslaan als je ziek bent? Wat gebeurt er als je tijdelijke contract afloopt? En waarom je niet zomaar een vaststellingsovereenkomst tekent.", "ziek-gemeld/contract/"],
    ["Ziek en op vakantie", "Ik ben ziek gemeld", "Mag je op vakantie als je ziek bent? Wat gebeurt er met je vakantiedagen? En wat doe je als je ziek wordt tijdens je vakantie?", "ziek-gemeld/vakantie/"],
    ["Ziek door een conflict op het werk", "Ik ben ziek gemeld", "Een conflict met je leidinggevende of collega's kan veel stress geven. Wat doet de bedrijfsarts, wat is een time-out, wat doe je bij pesten of intimidatie en waar vind je hulp?", "ziek-gemeld/conflict/"],
    ["Bijzondere situaties", "Ik ben ziek gemeld", "Ziek als uitzendkracht, oproepkracht, met een aflopend contract, met WW, door zwangerschap of door een ongeluk: wat is er anders?", "ziek-gemeld/bijzondere-situaties/"],
    ["Weer aan het werk: zo werkt re-integratie", "Weer aan het werk", "re-integratie terugkeer werk hervatten Wat is re-integratie, wie doet wat en waarom helpt het vaak om stap voor stap weer aan het werk te gaan? Uitleg in gewone taal.", "weer-aan-het-werk/"],
    ["Probleemanalyse en plan van aanpak", "Weer aan het werk", "plan van aanpak probleemanalyse afspraken casemanager eerstejaarsevaluatie re-integratieverslag Wat staat er in de probleemanalyse van de bedrijfsarts en in het plan van aanpak? Wanneer maak je ze, wie tekent en wat doe je als je het oneens bent?", "weer-aan-het-werk/plan-van-aanpak/"],
    ["Opbouwen in uren en taken", "Weer aan het werk", "opbouwschema uren opbouwen therapeutisch arbeidstherapeutisch evaluatie pacing Hoe bouw je je werk na ziekte rustig weer op? Met drie voorbeeldschema's, opbouwen in taken, zeven vragen om samen te evalueren en wanneer een vast schema niet past.", "weer-aan-het-werk/opbouwen/"],
    ["Aangepast werk en je werkplek", "Weer aan het werk", "aangepast werk werkplek hulpmiddelen thuiswerken jobcoach voorziening UWV vervoer Welke aanpassingen in je werk kunnen helpen bij je terugkeer? Over andere taken, uren, thuiswerken, hulpmiddelen en voorzieningen via UWV, zoals een jobcoach.", "weer-aan-het-werk/aangepast-werk/"],
    ["Spoor 1 en spoor 2", "Weer aan het werk", "eerste spoor tweede spoor andere werkgever re-integratiebureau detachering passende arbeid Wat betekenen spoor 1 en spoor 2 bij re-integratie? Wanneer begint spoor 2, wat doet een re-integratiebureau en wat wordt er van jou verwacht?", "weer-aan-het-werk/spoor-1-en-2/"],
    ["Arbeidsdeskundig onderzoek en je mogelijkheden", "Weer aan het werk", "arbeidsdeskundige FML functionele mogelijkhedenlijst belastbaarheid BAR IZP inzetbaarheidsprofiel ADO Wat doet een arbeidsdeskundige, en wat is het verschil tussen een FML, een inzetbaarheidsprofiel (IZP), de BAR en een arbeidsdeskundig onderzoek (ADO)?", "weer-aan-het-werk/arbeidsdeskundig-onderzoek/"],
    ["Je eerste werkdag terug", "Weer aan het werk", "eerste werkdag terug collega's vertellen grenzen Hoe bereid je je eerste werkdag na ziekte voor? Over het gesprek vooraf, wat je collega's vertelt en hoe je grenzen aangeeft.", "weer-aan-het-werk/eerste-werkdag/"],
    ["Terugval: wat nu?", "Weer aan het werk", "terugval opnieuw ziek signalen signaleringsplan Wat doe je als het na een goede periode weer minder gaat? Over signalen herkennen, je schema aanpassen en opnieuw ziekmelden.", "weer-aan-het-werk/terugval/"],
    ["Beter melden", "Weer aan het werk", "beter melden hersteld gedeeltelijk hersteld Wanneer en hoe meld je je beter? Wat is het verschil tussen helemaal beter en gedeeltelijk beter, en wat gebeurt er daarna?", "weer-aan-het-werk/beter-melden/"],
    ["Hoe herstel werkt", "Herstel en revalidatie", "herstel beter worden ups downs Herstel gaat met ups en downs. Lees wat vaak helpt: ritme, rustig opbouwen, bewegen, goed slapen en contact houden.", "herstel/"],
    ["Energie verdelen", "Herstel en revalidatie", "energie moe vermoeid batterij energiedagboek pacing Ben je snel moe? Lees hoe je je energie beter verdeelt over de dag en de week, met het beeld van een batterij en een energiedagboek.", "herstel/energie/"],
    ["Dagstructuur en ritme", "Herstel en revalidatie", "dagstructuur ritme weekplanning planning Als je ziek thuis bent, valt je gewone ritme weg. Lees waarom een vaste dagstructuur helpt en hoe je een weekplanning maakt.", "herstel/dagstructuur/"],
    ["Beter slapen", "Herstel en revalidatie", "slaap slaapproblemen slapeloosheid slaapdagboek Slaap je slecht? Lees wat vaak helpt: een vast slaapritme, overdag naar buiten, geen cafeïne in de avond en een slaapdagboek.", "herstel/slapen/"],
    ["Bewegen", "Herstel en revalidatie", "bewegen sport wandelen fietsen beweegrichtlijnen Bewegen helpt bij herstel, ook als je klachten hebt. Lees hoe je rustig opbouwt en wat de beweegrichtlijnen zeggen.", "herstel/bewegen/"],
    ["Stress, piekeren en ontspannen", "Herstel en revalidatie", "stress piekeren ontspannen spanning ademhaling Veel spanning of piekeren? Lees wat je zelf kunt doen: oorzaken opschrijven, praten, ontspannen, bewegen en een vaste piekertijd.", "herstel/stress/"],
    ["Eten, drinken, alcohol en roken", "Herstel en revalidatie", "eten voeding alcohol roken stoppen leefstijl Wat je eet en drinkt, heeft invloed op hoe je je voelt. Lees de basis over gezond eten, alcohol, roken en waar je hulp krijgt.", "herstel/leefstijl/"],
    ["Pijn en herstel", "Herstel en revalidatie", "pijn rugpijn nekpijn chronische pijn bewegen Pijn betekent niet altijd schade. Lees waarom bewegen bij veel pijnklachten helpt en wanneer pijn een signaal is om naar de huisarts te gaan.", "herstel/pijn/"],
    ["Contact met je werk en mensen om je heen", "Herstel en revalidatie", "contact collega's eenzaam werk contact houden Waarom contact met je werk en met anderen belangrijk is als je ziek bent, en wat je wel en niet hoeft te vertellen.", "herstel/contact/"],
    ["Revalidatie: wat is het?", "Herstel en revalidatie", "revalidatie revalidatiecentrum fysiotherapeut ergotherapeut hartrevalidatie Wat is revalidatie, wie doet het en hoe kan het helpen bij je terugkeer naar werk? Van fysiotherapie tot revalidatiecentrum.", "herstel/revalidatie/"],
    ["Wanneer hulp zoeken en bij wie", "Herstel en revalidatie", "huisarts psycholoog fysiotherapeut praktijkondersteuner ergotherapeut maatschappelijk werk hulp Bij wie kun je terecht met lichamelijke of psychische klachten? Van huisarts en praktijkondersteuner tot fysiotherapeut, psycholoog en maatschappelijk werk.", "herstel/hulp-zoeken/"],
    ["Voor partners, familie en vrienden", "Herstel en revalidatie", "naasten partner familie mantelzorg helpen Is je partner, kind, ouder of vriend ziek en thuis van het werk? Lees hoe je kunt helpen, en hoe je zelf overeind blijft.", "herstel/naasten/"],
    ["Klachten en werk A-Z", "Klachten en werk A-Z", "klachten ziektes aandoeningen werk Van rugpijn tot burn-out en van long covid tot herstel na een operatie: per klacht uitleg over werken, lastige taken, herstel en wanneer je hulp nodig hebt.", "klachten/"],
    ["Overspanning en burn-out", "Klachten en werk A-Z", "burnout burn-out overspannen stress uitgeput Overspannen of een burn-out? Wat het is, de fasen van herstel, hoe je weer aan het werk gaat en wat je met je werkgever kunt bespreken.", "klachten/overspanning-en-burn-out/"],
    ["Stress door werk", "Klachten en werk A-Z", "werkstress werkdruk stress spanning psychosociale arbeidsbelasting Veel spanning door je werk, maar (nog) niet ziek? Wat je kunt doen, wat je werkgever moet doen en wanneer je naar de bedrijfsarts gaat.", "klachten/stress-door-werk/"],
    ["Depressie", "Klachten en werk A-Z", "depressie somber depressief geen plezier Depressie en werk: wat het is, wat helpt bij herstel en terugkeer naar werk, en wanneer je direct hulp zoekt.", "klachten/depressie/"],
    ["Angstklachten", "Klachten en werk A-Z", "angst paniek paniekaanval angststoornis fobie Last van angst of paniekaanvallen? Wat het is, wat helpt en hoe je stap voor stap weer aan het werk gaat.", "klachten/angst/"],
    ["Schokkende gebeurtenis en PTSS", "Klachten en werk A-Z", "ptss trauma schokkende gebeurtenis agressie ongeluk posttraumatische stressstoornis Iets heftigs meegemaakt, op je werk of daarbuiten? Wat normaal is, wanneer het PTSS kan zijn, wat helpt en hoe je teruggaat naar werk.", "klachten/schokkende-gebeurtenis/"],
    ["Werken met een psychische aandoening", "Klachten en werk A-Z", "psychische aandoening bipolair psychose ggz ips Werken met een langdurige psychische aandoening: waarom werk vaak helpt, en welke begeleiding en aanpassingen mogelijk zijn.", "klachten/psychische-aandoening/"],
    ["ADHD", "Klachten en werk A-Z", "adhd add concentratie aandacht druk Werken met ADHD: omgaan met concentratie, planning en prikkels, en welke aanpassingen kunnen helpen.", "klachten/adhd/"],
    ["Autisme", "Klachten en werk A-Z", "autisme ass prikkels voorspelbaarheid Werken met autisme: voorspelbaarheid, prikkels en duidelijke communicatie, en welke ondersteuning er is.", "klachten/autisme/"],
    ["Rouw en verlies", "Klachten en werk A-Z", "rouw verlies overlijden dood partner kind Iemand verloren die belangrijk voor je is? Wat rouw met je kan doen, en hoe werk en rouw samengaan.", "klachten/rouw-en-verlies/"],
    ["Alcohol, drugs en verslaving", "Klachten en werk A-Z", "verslaving alcohol drugs gokken middelengebruik Problemen met alcohol, drugs of andere verslaving? Wat het betekent voor je werk, wie je kan helpen en wat vertrouwelijk blijft.", "klachten/alcohol-drugs-en-verslaving/"],
    ["Lage rugpijn", "Klachten en werk A-Z", "rug rugpijn onderrug spit lage rugpijn Lage rugpijn: waarom in beweging blijven helpt, hoe je (aangepast) blijft werken en wanneer je direct naar de huisarts gaat.", "klachten/rugpijn/"],
    ["Hernia en uitstralende pijn", "Klachten en werk A-Z", "hernia ischias uitstralende pijn been arm lrs radiculair syndroom nekhernia Een hernia in je rug of nek, met pijn die uitstraalt naar je been of arm: wat het is, wat helpt en hoe je werk aanpast.", "klachten/hernia/"],
    ["Klachten aan arm, nek of schouder", "Klachten en werk A-Z", "kans rsi nek schouder arm muisarm beeldscherm Pijn of stijfheid in arm, nek of schouder (KANS, vroeger RSI)? Wat helpt en hoe je je werk en werkplek kunt aanpassen.", "klachten/arm-nek-schouder/"],
    ["Schouderklachten", "Klachten en werk A-Z", "schouder frozen shoulder slijmbeursontsteking peesontsteking Pijn of stijfheid in je schouder: wat helpt, welke taken lastig zijn en hoe je werk kunt aanpassen.", "klachten/schouderklachten/"],
    ["Knieklachten", "Klachten en werk A-Z", "knie meniscus kniebanden knieblessure kniepijn Pijn in je knie, bijvoorbeeld na een blessure of door slijtage: wat helpt en welke taken je werk kunnen aanpassen.", "klachten/knieklachten/"],
    ["Artrose (heup, knie of hand)", "Klachten en werk A-Z", "artrose heup knie hand slijtage gewricht Artrose in heup, knie of hand: waarom bewegen helpt en welke aanpassingen in je werk kunnen helpen.", "klachten/artrose/"],
    ["Reuma", "Klachten en werk A-Z", "reuma reumatoide artritis ontsteking gewrichten opvlamming Werken met reuma (reumatoïde artritis): omgaan met ochtendstijfheid, opvlammingen, moeheid en aanpassingen in je werk.", "klachten/reuma/"],
    ["Whiplash", "Klachten en werk A-Z", "whiplash nek ongeluk auto achteraanrijding Nekklachten na een ongeluk (whiplash): wat helpt en hoe je rustig weer aan het werk gaat.", "klachten/whiplash/"],
    ["CRPS (complex regionaal pijnsyndroom)", "Klachten en werk A-Z", "crps posttraumatische dystrofie pijn arm been CRPS na een letsel of operatie: wat het is en hoe je in overleg met je behandelaars weer aan het werk gaat.", "klachten/crps/"],
    ["Chronische pijn", "Klachten en werk A-Z", "chronische pijn langdurige pijn pijnrevalidatie Al lang pijn, ook als er geen schade meer is? Over omgaan met pijn, je activiteiten verdelen en blijven werken.", "klachten/chronische-pijn/"],
    ["Fibromyalgie", "Klachten en werk A-Z", "fibromyalgie spierpijn moe pijn overal Werken met fibromyalgie: omgaan met pijn en moeheid, en welke aanpassingen kunnen helpen.", "klachten/fibromyalgie/"],
    ["Hartinfarct en hartrevalidatie", "Klachten en werk A-Z", "hart hartinfarct hartaanval hartrevalidatie Na een hartinfarct weer aan het werk: wat hartrevalidatie is, wat helpt en wat je met je werkgever bespreekt.", "klachten/hart/"],
    ["Hartfalen", "Klachten en werk A-Z", "hartfalen hart pompt minder benauwd moe vocht Werken met hartfalen: welke klachten spoed vragen, hoe je met moeheid en benauwdheid omgaat en welke aanpassingen kunnen helpen.", "klachten/hartfalen/"],
    ["Astma en COPD", "Klachten en werk A-Z", "astma copd longen benauwd stof dampen Astma of COPD en werk: wanneer je werk klachten geeft, wat helpt, welke aanpassingen nodig zijn en wanneer het spoed is.", "klachten/astma-en-copd/"],
    ["Na een longembolie", "Klachten en werk A-Z", "longembolie bloedprop long trombose bloedverdunners Weer aan het werk na een longembolie: omgaan met moeheid en kortademigheid, werken met bloedverdunners en wanneer het spoed is.", "klachten/longembolie/"],
    ["Beroerte en hersenletsel", "Klachten en werk A-Z", "beroerte herseninfarct hersenbloeding tia nah hersenletsel Werken na een beroerte of ander hersenletsel (NAH): ook onzichtbare gevolgen zoals moeheid en concentratie, en wat helpt.", "klachten/beroerte-en-hersenletsel/"],
    ["Migraine", "Klachten en werk A-Z", "migraine hoofdpijn aanval aura Werken met migraine: wat je kunt doen bij een aanval, en welke aanpassingen op het werk helpen.", "klachten/migraine/"],
    ["Hoofdpijn en spanningshoofdpijn", "Klachten en werk A-Z", "hoofdpijn spanningshoofdpijn spanning nekspieren Vaak hoofdpijn door spanning of een verkeerde werkhouding? Wat helpt, wat je op je werk kunt aanpassen en wanneer het spoed is.", "klachten/hoofdpijn/"],
    ["Multiple sclerose (MS)", "Klachten en werk A-Z", "ms multiple sclerose zenuwstelsel Werken met MS: omgaan met wisselende klachten, moeheid en warmte, en welke aanpassingen helpen.", "klachten/ms/"],
    ["Epilepsie", "Klachten en werk A-Z", "epilepsie aanval toeval vallende ziekte Werken met epilepsie: veilig werken, wat collega's doen bij een aanval en wanneer 112 nodig is.", "klachten/epilepsie/"],
    ["Duizeligheid en evenwichtsklachten", "Klachten en werk A-Z", "duizelig evenwicht draaiduizeligheid vertigo Duizelig of last van je evenwicht? Welk werk dan niet veilig is, wat helpt en wanneer je 112 belt.", "klachten/duizeligheid/"],
    ["Slechthorendheid en oorsuizen", "Klachten en werk A-Z", "slechthorend gehoor tinnitus oorsuizen lawaai gehoorklachten Slecht horen of oorsuizen (tinnitus) en werk: lawaai, gehoorbescherming, communicatie en aanpassingen.", "klachten/slechthorend-en-oorsuizen/"],
    ["Oogklachten en slecht zien", "Klachten en werk A-Z", "ogen slecht zien droge ogen beeldscherm visuele beperking Last van je ogen of slecht zien? Over beeldschermwerk, hulpmiddelen en wanneer je direct naar de huisarts gaat.", "klachten/oogklachten/"],
    ["Long covid (langdurige klachten na corona)", "Klachten en werk A-Z", "long covid post-covid corona moe pem pacing post-covid-syndroom Klachten na corona die blijven: het verschil met het post-covid-syndroom, klachten die later erger worden na inspanning (PEM), energie verdelen en werk.", "klachten/long-covid/"],
    ["Langdurige vermoeidheid (ME/CVS, Q-koorts)", "Klachten en werk A-Z", "me cvs chronisch vermoeidheidssyndroom q-koorts moe pem pacing Al lang erg moe, zoals bij ME/CVS of na Q-koorts? Over klachten die later erger worden na inspanning (PEM), pacing en werk.", "klachten/langdurige-vermoeidheid/"],
    ["Slaapproblemen", "Klachten en werk A-Z", "slapeloosheid slaapproblemen slaapapneu nachtdienst slaap Slecht slapen, of slaperig overdag? Wat het betekent voor je werk, ploegendiensten, veiligheid en wanneer je naar de huisarts gaat.", "klachten/slaapproblemen/"],
    ["Kanker en werk", "Klachten en werk A-Z", "kanker borstkanker darmkanker chemo behandeling werk Werken tijdens of na de behandeling van kanker: moeheid, concentratie, veiligheid, rustig opbouwen en wat je met je werkgever bespreekt.", "klachten/kanker/"],
    ["Chronisch ziek en werken", "Klachten en werk A-Z", "chronisch ziek chronische ziekte werken Werken met een chronische ziekte: hoe je werk en ziekte combineert, welke aanpassingen en voorzieningen er zijn.", "klachten/chronisch-ziek/"],
    ["Diabetes", "Klachten en werk A-Z", "diabetes suikerziekte insuline hypo Werken met diabetes: ruimte voor eten, meten en medicijnen, hypo's, nachtdiensten en veilig werken.", "klachten/diabetes/"],
    ["Darmziekten (Crohn en colitis)", "Klachten en werk A-Z", "crohn colitis ulcerosa darmziekte ibd Werken met de ziekte van Crohn of colitis ulcerosa: omgaan met opvlammingen en praktische aanpassingen.", "klachten/darmziekten/"],
    ["Nierziekten en dialyse", "Klachten en werk A-Z", "nierziekte dialyse nierfalen niertransplantatie Werken met een nierziekte of dialyse: omgaan met moeheid, dialysetijden en welke aanpassingen kunnen helpen.", "klachten/nierziekten-en-dialyse/"],
    ["Endometriose", "Klachten en werk A-Z", "endometriose buikpijn menstruatie Werken met endometriose: omgaan met pijn en moeheid die wisselen met je cyclus, en welke aanpassingen helpen.", "klachten/endometriose/"],
    ["Huidziekten en contacteczeem", "Klachten en werk A-Z", "eczeem contacteczeem handeczeem huid allergie nat werk Eczeem of andere huidklachten door je werk? Over nat werk, stoffen, handschoenen en wanneer het een beroepsziekte kan zijn.", "klachten/huidziekten-en-contacteczeem/"],
    ["Herstel na een operatie", "Klachten en werk A-Z", "operatie ingreep herstel na operatie narcose werkhervatting Weer aan het werk na een operatie: wat het behandelteam adviseert, welke taken nog niet gaan en hoe je per persoon opbouwt.", "klachten/herstel-na-operatie/"],
    ["Herstel na een verkeersongeval", "Klachten en werk A-Z", "verkeersongeval auto-ongeluk ongeluk letsel letselschade Herstellen na een verkeersongeval: lichamelijke en psychische klachten, weer gaan rijden, en wat je werkgever mag vragen over aansprakelijkheid.", "klachten/verkeersongeval/"],
    ["Zwangerschap, bevalling en werk", "Klachten en werk A-Z", "zwanger zwangerschap bevalling borstvoeding kolven verlof nachtdienst Zwanger of net bevallen en aan het werk: risico's in je werk, extra pauzes, nachtdiensten, kolven en wat er geldt als je ziek bent door je zwangerschap.", "klachten/zwangerschap/"],
    ["Overgang en werk", "Klachten en werk A-Z", "overgang menopauze opvliegers Last van de overgang op je werk? Opvliegers, slecht slapen en concentratie: wat helpt en wat je kunt bespreken.", "klachten/overgang/"],
    ["De Wet verbetering poortwachter", "Regels en rechten", "poortwachter wet regels re-integratie Wat regelt de Wet verbetering poortwachter, voor wie geldt hij en wat betekent hij voor jou als werknemer? Uitleg in gewone taal.", "regels-en-rechten/"],
    ["Belangrijke documenten", "Regels en rechten", "documenten probleemanalyse plan van aanpak actueel oordeel eerstejaarsevaluatie re-integratieverslag eindevaluatie Overzicht van de documenten in je re-integratie: wat is het, wie maakt het en wanneer? Van probleemanalyse tot re-integratieverslag.", "regels-en-rechten/documenten/"],
    ["Wie doet wat?", "Regels en rechten", "rollen bedrijfsarts arboarts basisarts aios arbo-adviseur taakgedelegeerde casemanager arbeidsdeskundige verzekeringsarts supervisie taakdelegatie Overzicht van de mensen die je tegenkomt als je ziek bent: van bedrijfsarts, arboarts en taakgedelegeerde tot casemanager, arbeidsdeskundige en verzekeringsarts.", "regels-en-rechten/wie-doet-wat/"],
    ["Je medische gegevens en privacy", "Regels en rechten", "privacy dossier beroepsgeheim inzage medische gegevens bewaartermijn Wie mag je medische gegevens zien als je ziek bent? Over het beroepsgeheim, je dossier bij de arbodienst en je recht op inzage.", "regels-en-rechten/privacy/"],
    ["Niet eens met het advies", "Regels en rechten", "second opinion deskundigenoordeel klacht oneens geschil Ben je het niet eens met de bedrijfsarts of met je werkgever? Een keuzehulp: wanneer kies je een second opinion, een deskundigenoordeel bij UWV, een klacht of juridische hulp?", "regels-en-rechten/niet-eens/"],
    ["Loonsanctie en langer loon", "Regels en rechten", "loonsanctie uwv langer loon uitstel wia verlenging Wat is een loonsanctie, wanneer geeft UWV die, en wat betekent het voor jou? Plus: vrijwillig langer loon en uitstel van de WIA.", "regels-en-rechten/loonsanctie/"],
    ["Ziektewet en het vangnet", "Regels en rechten", "ziektewet vangnet geen werkgever flexwerker no-riskpolis uitkering Wanneer krijg je een Ziektewet-uitkering van UWV? Bijvoorbeeld als je ziek uit dienst gaat, flexwerker bent of in een vangnetsituatie zit.", "regels-en-rechten/ziektewet/"],
    ["Na 104 weken: de WIA", "Regels en rechten", "wia uwv uitkering wga iva keuring arbeidsongeschikt 35 procent Wat gebeurt er na 2 jaar ziekte? Over het aanvragen van de WIA, de keuring door UWV, WGA en IVA, en wat er gebeurt als je minder dan 35% arbeidsongeschikt bent.", "regels-en-rechten/wia/"],
    ["Het gesprek bij UWV", "Regels en rechten", "verzekeringsarts arbeidsdeskundige uwv keuring gesprek wia Wat kun je verwachten van de gesprekken bij UWV voor de WIA? Over de verzekeringsarts, de arbeidsdeskundige en hoe je je voorbereidt.", "regels-en-rechten/gesprek-uwv/"],
    ["Ontslag na 2 jaar ziekte", "Regels en rechten", "ontslag 2 jaar ziekte transitievergoeding uwv Wat gebeurt er met je contract na 2 jaar ziekte? Over ontslag via UWV, ontslag in overleg en de transitievergoeding.", "regels-en-rechten/ontslag-na-2-jaar/"],
    ["Zelfstandig en ziek", "Regels en rechten", "zzp zelfstandige ondernemer aov arbeidsongeschiktheidsverzekering baz Als zelfstandige heb je geen werkgever die je loon doorbetaalt. Over een arbeidsongeschiktheidsverzekering, de plannen voor een verplichte verzekering en waar je hulp vindt.", "regels-en-rechten/zelfstandig/"],
    ["Ziek door je werk", "Regels en rechten", "beroepsziekte arbeidsongeval werkgerelateerd melden aansprakelijkheid Ben je ziek geworden door je werk, of had je een ongeluk op je werk? Over beroepsziekten, melden en wat je kunt doen.", "regels-en-rechten/ziek-door-werk/"],
    ["Jouw rol bij verzuim", "Voor werkgevers", "werkgever verplichtingen zieke werknemer casemanager arbodienst Wat moet je als werkgever doen als een werknemer ziek is? Overzicht van je verplichtingen: loon, re-integratie, bedrijfsarts en privacy.", "werkgevers/"],
    ["De eerste week", "Voor werkgevers", "ziekmelding eerste week arbodienst melden werkgever Een werknemer meldt zich ziek. Wat doe je in de eerste week? Van ziekmelding aannemen tot melden bij de arbodienst en contact afspreken.", "werkgevers/eerste-week/"],
    ["Wat je wel en niet mag vragen", "Voor werkgevers", "werkgever vragen privacy diagnose vastleggen ziekmelding AP Wat mag je als werkgever vragen en vastleggen als een werknemer ziek is? De regels van de Autoriteit Persoonsgegevens op een rij.", "werkgevers/wat-mag-je-vragen/"],
    ["Het verzuimgesprek", "Voor werkgevers", "verzuimgesprek leidinggevende gesprek vragen Hoe voer je een goed gesprek met een zieke werknemer? Met voorbeeldvragen die wel kunnen, en wat je beter niet zegt.", "werkgevers/verzuimgesprek/"],
    ["Contact houden", "Voor werkgevers", "contact houden zieke werknemer leidinggevende Hoe vaak en hoe houd je contact met een zieke werknemer? Tips voor betrokken contact zonder druk.", "werkgevers/contact-houden/"],
    ["Re-integratie organiseren", "Voor werkgevers", "re-integratie werkgever plan van aanpak passende arbeid spoor 2 casemanager Hoe organiseer je als werkgever de re-integratie van een zieke werknemer? Over casemanager, plan van aanpak, passend werk en spoor 2.", "werkgevers/re-integratie/"],
    ["Loonsanctie voorkomen", "Voor werkgevers", "loonsanctie uwv dossier re-integratieverslag werkgever Hoe voorkom je als werkgever een loonsanctie van UWV? Wat UWV beoordeelt, veelgemaakte fouten en hoe je je dossier op orde houdt.", "werkgevers/loonsanctie/"],
    ["Kosten en verzekeringen", "Voor werkgevers", "kosten verzuim verzuimverzekering eigenrisicodrager no-riskpolis transitievergoeding compensatie Wat kost verzuim en hoe kun je je verzekeren? Over verzuimverzekering, eigenrisicodragerschap, de no-riskpolis en vergoedingen van UWV.", "werkgevers/kosten-en-verzekeringen/"],
    ["Werkplek aanpassen", "Voor werkgevers", "werkplek aanpassen hulpmiddelen jobcoach vergoeding uwv Hoe pas je de werkplek aan zodat je werknemer eerder terug kan? Over aanpassingen, hulpmiddelen, de jobcoach en vergoedingen van UWV.", "werkgevers/werkplek/"],
    ["Conflict en ziekte", "Voor werkgevers", "conflict ziekmelding werkgever mediation time-out stecr Een werknemer meldt zich ziek na een conflict. Wat doe je? Over de rol van de bedrijfsarts, een time-out, mediation, sociale onveiligheid en de vertrouwenspersoon.", "werkgevers/conflict/"],
    ["Preventie en gezond werken", "Voor werkgevers", "preventie RI&E preventiemedewerker PAGO PMO werkdruk spreekuur bedrijfsarts Wat moet je als werkgever doen om verzuim te voorkomen? Over de RI&E, de preventiemedewerker, het PAGO, het spreekuur van de bedrijfsarts en werkdruk.", "werkgevers/preventie/"],
    ["Na 104 weken", "Voor werkgevers", "104 weken wia werkgever ontslag transitievergoeding compensatie Wat gebeurt er na 104 weken ziekte voor jou als werkgever? Over de WIA-aanvraag, de toets van UWV, ontslag en de transitievergoeding.", "werkgevers/na-104-weken/"],
    ["Wel of niet vertellen wat je hebt?", "Ik ben ziek gemeld", "vertellen diagnose openheid werkgever collega's psychische klachten stigma Je hoeft je werkgever niet te vertellen wat je hebt. Soms helpt het wel. Over voor- en nadelen, wat je kunt zeggen zonder je diagnose te noemen, en wat je werkgever ermee mag.", "ziek-gemeld/vertellen/"],
    ["Als je collega ziek is", "Herstel en revalidatie", "collega ziek contact steun terugkeer werk overnemen Wat kun je als collega doen als iemand ziek thuis zit of weer begint? Over contact houden, niet doorvragen, werk overnemen en de terugkeer.", "herstel/collegas/"],
    ["Voorbeeld: probleemanalyse", "Weer aan het werk", "voorbeeld probleemanalyse bedrijfsarts uitleg lezen week 6 Hoe ziet een probleemanalyse van de bedrijfsarts eruit? Een verzonnen voorbeeld, met per onderdeel uitleg wat er staat en waarom.", "weer-aan-het-werk/voorbeeld-probleemanalyse/"],
    ["Voorbeeld: plan van aanpak", "Weer aan het werk", "voorbeeld plan van aanpak re-integratie week 8 doel afspraken casemanager Hoe ziet een plan van aanpak eruit? Een verzonnen voorbeeld met doel, afspraken, acties, casemanager en evaluatie, met uitleg per onderdeel.", "weer-aan-het-werk/voorbeeld-plan-van-aanpak/"],
    ["Voorbeeldbrieven", "Regels en rechten", "voorbeeldbrief brief dossier opvragen inzage second opinion plan van aanpak visie loon Gratis voorbeeldbrieven om te kopiëren: je medisch dossier opvragen bij de arbodienst, een second opinion vragen en je visie op het plan van aanpak geven. Plus links naar de brieven van het Juridisch Loket.", "regels-en-rechten/voorbeeldbrieven/"],
    ["Verzuimprotocol opstellen", "Voor werkgevers", "verzuimprotocol voorbeeld model ziekmelden regels werkgever sjabloon Een verzuimprotocol legt vast hoe werknemers zich ziek melden en wat jullie tijdens ziekte afspreken. Met een voorbeeld om te kopiëren en aan te passen.", "werkgevers/verzuimprotocol/"],
    ["Het terugkeergesprek", "Voor werkgevers", "terugkeergesprek eerste werkdag na ziekte gesprek leidinggevende werkhervatting Een goed gesprek vóór of op de eerste werkdag na ziekte maakt de terugkeer makkelijker. Met een gespreksleidraad voor leidinggevenden.", "werkgevers/terugkeergesprek/"],
    ["Wat bedoelt de bedrijfsarts met belastbaarheid?", "Weer aan het werk", "belastbaarheid benutbare mogelijkheden beperkingen urenbeperking energie fml bar Belastbaarheid is wat je op dit moment aankunt. Uitleg over benutbare mogelijkheden, klachten en beperkingen, tijdelijk of blijvend, en waarom het per functie verschilt.", "weer-aan-het-werk/belastbaarheid/"],
    ["Waarom werken als je nog klachten hebt?", "Weer aan het werk", "werken met klachten niet helemaal beter werkhervatting arbeid als medicijn Klachten betekenen niet automatisch dat je niet kunt werken. Wanneer werken kan helpen, wanneer het te belastend is en wat de bedrijfsarts daarbij bekijkt.", "weer-aan-het-werk/werken-met-klachten/"],
    ["Wat als je behandeling nog niet is gestart?", "Weer aan het werk", "wachtlijst ggz operatie wachten diagnose onderzoek behandeling werk Op een wachtlijst, wachten op een operatie of nog geen diagnose? Wat dat betekent voor je werk en wat je met de bedrijfsarts bespreekt.", "weer-aan-het-werk/behandeling-nog-niet-gestart/"],
    ["Huisarts, specialist of bedrijfsarts: wie adviseert waarover?", "Ik ben ziek gemeld", "huisarts specialist bedrijfsarts advies werk rust medische informatie opvragen Je huisarts en specialist behandelen, de bedrijfsarts adviseert over werk. Wat als hun adviezen verschillen, en wat mag de bedrijfsarts opvragen?", "ziek-gemeld/wie-geeft-welk-advies/"],
    ["Voor professionals: verwijzen naar Herstelwijzer", "Over deze site", "verwijzen professionals spreekuur qr-code bedrijfsarts casemanager Voor bedrijfsartsen, arboprofessionals en casemanagers: voorbeeldteksten om naar Herstelwijzer te verwijzen, en een QR-code om te printen.", "verwijzen/"],
    ["Gezond blijven werken", "Gezond werken", "gezond werken preventie verzuim voorkomen werkdruk psa spreekuur Ziekte voorkomen is beter dan genezen. Over werkdruk, ongewenst gedrag, zorgverlof en het spreekuur van de bedrijfsarts, voor werknemers en werkgevers.", "gezond-werken/"],
    ["Werkdruk en stress", "Gezond werken", "werkdruk werkstress signalen overspannen burn-out voorkomen psa Te veel werk, te weinig tijd of te weinig grip? Over signalen van werkstress, wat je zelf kunt doen en wat je werkgever moet doen.", "gezond-werken/werkdruk-en-stress/"],
    ["Pesten, intimidatie en agressie", "Gezond werken", "pesten intimidatie seksuele intimidatie discriminatie agressie vertrouwenspersoon ongewenst gedrag Word je gepest, geïntimideerd of bedreigd op je werk? Over wat ongewenst gedrag is, bij wie je terechtkunt en wat je werkgever moet doen.", "gezond-werken/ongewenst-gedrag/"],
    ["Zorg voor een naaste en verlof", "Gezond werken", "zorgverlof kortdurend langdurend calamiteitenverlof mantelzorg werk overlijden Zorg je voor een zieke partner, kind of ouder? Over kortdurend en langdurend zorgverlof, calamiteitenverlof en het combineren van werk en zorg.", "gezond-werken/zorgverlof/"],
    ["Tools", "Tools", "tool planner rekenhulp berekenen calculator opbouwschema agenda poortwachter Gratis tools zonder registratie: Poortwachter-planner met agenda, rekenhulp loon bij ziekte, opbouwschema, gespreksvoorbereiding en meer.", "tools/"],
    ["Poortwachter-planner", "Tools", "poortwachter planner tijdlijn berekenen datum week 6 week 8 week 42 week 52 week 93 agenda ics Vul de eerste ziektedag in en zie berekende datums voor de probleemanalyse, het plan van aanpak, de 42e-weeksmelding, de eerstejaarsevaluatie en de WIA-aanvraag. Zet alles in je agenda.", "tools/planner/"],
    ["Rekenhulp loon bij ziekte", "Tools", "loon bij ziekte berekenen 70 procent minimumloon rekenhulp loondoorbetaling jaar 1 jaar 2 cao Bereken ongeveer hoeveel brutoloon je krijgt als je ziek bent: 70% met het minimumloon als ondergrens in het eerste jaar, of het percentage uit je cao.", "tools/loon/"],
    ["Opbouwschema maken", "Tools", "opbouwschema maken uren opbouwen re-integratie schema werk hervatten Maak in een minuut een opbouwschema voor je terugkeer naar werk: van je huidige uren naar je doel, in gelijke stappen, met data. Om te bespreken met je werkgever en de bedrijfsarts.", "tools/opbouwschema/"],
    ["Gesprek voorbereiden", "Tools", "gesprek voorbereiden spiekbriefje arbo-adviseur bedrijfsarts werkgever vragen Beantwoord een paar vragen en maak een spiekbriefje voor je gesprek met de bedrijfsarts of arbodienst, je werkgever of UWV. Om te printen of te kopiëren.", "tools/gesprek-voorbereiden/"],
    ["Wat past bij mijn situatie?", "Tools", "situatiewijzer keuzehulp wegwijzer welke regels gelden voor mij uitzendkracht ww zzp werkgever Beantwoord drie korte vragen en zie welke pagina's over ziekte, loon, re-integratie en rechten voor jouw situatie het belangrijkst zijn.", "tools/situatiewijzer/"],
    ["Mag dat gevraagd worden?", "Tools", "test quiz privacy ziekmelding werkgever vragen mag niet diagnose Tien korte vragen over wat een werkgever wel en niet mag vragen en vastleggen als een werknemer ziek is. Met uitleg bij elk antwoord.", "tools/privacycheck/"],
    ["Uitlegplaten", "Uitlegplaten", "uitleg plaat infographic plaatje schema tijdlijn uitleggen Eenvoudige platen over de 104 weken, wie wat doet, privacy, draagkracht, spoor 1 en 2, opbouwen en energie. Om samen te bekijken, ook op een groot scherm.", "uitleg/"],
    ["De 104 weken in één beeld", "Uitlegplaten", "uitlegplaat de 104 weken in één beeld Alle stappen van de eerste ziektedag tot week 104 op één plaat.", "uitleg/104-weken/"],
    ["Wie doet wat?", "Uitlegplaten", "uitlegplaat wie doet wat? Wie je tegenkomt als je ziek bent, en wat ieder doet.", "uitleg/wie-doet-wat/"],
    ["Wat hoort je werkgever?", "Uitlegplaten", "uitlegplaat wat hoort je werkgever? Het beroepsgeheim als filter tussen wat je de bedrijfsarts vertelt en wat je werkgever hoort.", "uitleg/wat-hoort-je-werkgever/"],
    ["Draagkracht en draaglast", "Uitlegplaten", "uitlegplaat draagkracht en draaglast Een weegschaal om te laten zien waarom iemand uitgeput raakt, en waar je iets aan kunt doen.", "uitleg/draagkracht-draaglast/"],
    ["Spoor 1 en spoor 2", "Uitlegplaten", "uitlegplaat spoor 1 en spoor 2 Terugkeer naar werk bij je eigen werkgever of bij een andere werkgever.", "uitleg/spoor-1-en-2/"],
    ["Rustig opbouwen", "Uitlegplaten", "uitlegplaat rustig opbouwen Waarom geleidelijk opbouwen beter werkt dan snel.", "uitleg/opbouwen/"],
    ["Je energie als batterij", "Uitlegplaten", "uitlegplaat je energie als batterij Een batterij om te laten zien wat energie kost en wat energie geeft.", "uitleg/energie/"],
    ["Wat zijn richtlijnen?", "Richtlijnen", "richtlijn NVAB NVVG beroepsrichtlijn protocol bedrijfsarts verzekeringsarts Wat is een richtlijn, wie maakt die en hoe gebruiken bedrijfsartsen en verzekeringsartsen ze? Met uitleg in gewone taal en links naar de officiële teksten.", "richtlijnen/"],
    ["Richtlijnen per onderwerp", "Richtlijnen", "overzicht richtlijnen per klacht burn-out rugpijn hart kanker long covid Overzicht van de richtlijnen die bedrijfsartsen en verzekeringsartsen gebruiken, per klacht. Met jaartal, link naar de officiële tekst en uitleg in gewone taal.", "richtlijnen/per-onderwerp/"],
    ["Hoe werken bedrijfsartsen en verzekeringsartsen?", "Richtlijnen", "werkwijze leidraad taakdelegatie supervisie dossier conflicten STECR PAGO schattingsbesluit BAR Naast richtlijnen per klacht zijn er afspraken over hoe bedrijfsartsen en verzekeringsartsen werken. Over taakdelegatie, het dossier, conflicten, preventie en de WIA-keuring.", "richtlijnen/werkwijze/"],
    ["Hulpmiddelen om te printen", "Hulpmiddelen", "pdf printen checklist energiedagboek opbouwschema weekplanner slaapdagboek signaleringsplan werkgever Gratis checklists, dagboeken, formulieren en schema's om te printen: voor je gesprek met de bedrijfsarts, je opbouw naar werk, de WIA en voor werkgevers bij verzuim.", "hulpmiddelen/"],
    ["Veelgestelde vragen", "Vragen en woordenlijst", "vragen faq ziekmelden loon bedrijfsarts arbodienst privacy re-integratie wia Korte antwoorden op veelgestelde vragen over ziekmelden, loon, het gesprek met de bedrijfsarts, privacy, re-integratie, UWV en herstel.", "vragen/"],
    ["Woordenlijst", "Vragen en woordenlijst", "woordenlijst begrippen uitleg betekenis Moeilijke woorden over ziekte, verzuim en re-integratie uitgelegd in gewone taal. Van actueel oordeel tot Ziektewet.", "vragen/woordenlijst/"],
    ["Other languages", "Other languages", "english polski türkçe arabic ukrainian sick netherlands rights A short summary of your rights and duties when you are sick in the Netherlands, in English, Polski, Türkçe, العربية and Українська.", "taal/"],
    ["Sick in the Netherlands: the basics", "Other languages", "sick netherlands English Report sick to your employer. You do not have to say what illness you have. Your employer pays at least 70% of your wage for up to 2 years. In the first year at least the minimum wage.", "taal/en/"],
    ["Choroba w Holandii: najważniejsze informacje", "Other languages", "sick netherlands Polski Zgłoś chorobę pracodawcy. Nie musisz mówić, na co chorujesz. Pracodawca wypłaca co najmniej 70% wynagrodzenia przez maksymalnie 2 lata. W pierwszym roku co najmniej płacę minimalną.", "taal/pl/"],
    ["Hollanda'da hastalık: temel bilgiler", "Other languages", "sick netherlands Türkçe Hastalığını işverenine bildir. Hangi hastalığın olduğunu söylemek zorunda değilsin. İşverenin en fazla 2 yıl boyunca maaşının en az %70'ini öder. İlk yıl en az asgari ücreti alırsın.", "taal/tr/"],
    ["المرض في هولندا: المعلومات الأساسية", "Other languages", "sick netherlands العربية أبلغ صاحب العمل بأنك مريض. لست مضطرًا لذكر نوع مرضك. يدفع صاحب العمل 70% على الأقل من راتبك لمدة أقصاها سنتان. في السنة الأولى تحصل على الحد الأدنى للأجور على الأقل.", "taal/ar/"],
    ["Хвороба в Нідерландах: головне", "Other languages", "sick netherlands Українська Повідом роботодавця, що ти захворів. Ти не зобов'язаний казати, чим саме хворієш. Роботодавець виплачує щонайменше 70% зарплати до 2 років. У перший рік — не менше мінімальної зарплати.", "taal/uk/"],
    ["Privacyverklaring", "Over deze site", "Wat er met gegevens gebeurt als je Herstelwijzer bezoekt: geen cookies, formulieren, statistieken of contactadres. Wat de hosting (GitHub Pages) bijhoudt, en wat we hebben nagelopen.", "privacy/"],
    ["Nu hulp nodig?", "Over deze site", "spoed 112 113 huisartsenpost crisis zelfdoding luisterlijn veilig thuis Heb je nu hulp nodig? Hier vind je de nummers voor spoed, de huisartsenpost, 113 Zelfmoordpreventie, de Luisterlijn en Veilig Thuis.", "hulp-nodig/"],
    ["Over deze site", "Over deze site", "over herstelwijzer bronnen werkwijze Wat is Herstelwijzer, voor wie is het en hoe komen de teksten tot stand? Over bronnen, eenvoudige taal en controle.", "over-deze-site/"],
    ["Disclaimer", "Over deze site", "disclaimer aansprakelijkheid Herstelwijzer geeft algemene informatie, geen persoonlijk medisch of juridisch advies. Lees wat dat betekent.", "disclaimer/"],
    ["Toegankelijkheid", "Over deze site", "toegankelijkheid wcag schermlezer groot lettertype Herstelwijzer wil voor iedereen goed bruikbaar zijn. Lees wat we daarvoor doen en wat nog niet goed werkt.", "toegankelijkheid/"]
  ];

  const $ = (sel) => document.querySelector(sel);
  const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  /* Menu openen en sluiten */
  const knop = $("#menu-knop");
  const menu = $("#menu");
  if (knop && menu) {
    knop.addEventListener("click", () => {
      const open = knop.getAttribute("aria-expanded") === "true";
      knop.setAttribute("aria-expanded", String(!open));
      menu.classList.toggle("open", !open);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open");
        knop.setAttribute("aria-expanded", "false");
        knop.focus();
      }
    });
  }

  /* Zoeken: werkt helemaal in de browser. Zoekwoorden gaan nergens heen. */
  const ROOT = document.documentElement.getAttribute("data-root") || "";
  const zoekIn = (veld, uit) => {
    const q = norm(veld.value.trim());
    uit.replaceChildren();
    if (q.length < 2) return;
    const woorden = q.split(/\s+/);
    const hits = PAGINAS
      .map(([titel, sectie, extra, url]) => {
        const tekst = norm(titel + " " + sectie + " " + extra);
        const score = woorden.reduce((s, w) => s + (norm(titel).includes(w) ? 3 : tekst.includes(w) ? 1 : 0), 0);
        const alles = woorden.every((w) => tekst.includes(w));
        return { titel, sectie, url, score: alles ? score : 0 };
      })
      .filter((h) => h.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
    if (!hits.length) {
      const p = document.createElement("p");
      p.className = "results-empty";
      p.textContent = "Geen pagina gevonden. Probeer een ander woord, of kijk in het menu.";
      uit.append(p);
      return;
    }
    const ul = document.createElement("ul");
    ul.className = "results";
    for (const h of hits) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = ROOT + h.url;
      const t = document.createElement("strong");
      t.textContent = h.titel;
      const s = document.createElement("span");
      s.textContent = h.sectie;
      a.append(t, s);
      li.append(a);
      ul.append(li);
    }
    uit.append(ul);
  };
  const koppel = (form, veld, uit) => {
    if (!form || !veld || !uit) return;
    form.addEventListener("submit", (e) => { e.preventDefault(); zoekIn(veld, uit); });
    veld.addEventListener("input", () => zoekIn(veld, uit));
  };
  koppel($("#zoekformulier"), $("#zoekwoord"), $("#zoekresultaten"));
  document.querySelectorAll("form[data-zoek]").forEach((f) => koppel(f, f.querySelector("input"), f.parentElement.querySelector(".zoek-uit")));
  const kopZoek = $("#kopzoek");
  const zoekKnop = $("#zoek-knop");
  if (kopZoek && zoekKnop) {
    const kVeld = kopZoek.querySelector("input");
    const thuis = $("#zoekformulier");
    zoekKnop.addEventListener("click", (e) => {
      if (thuis) return; /* op de homepage: gewoon naar het zoekveld springen */
      e.preventDefault();
      const open = kopZoek.hidden;
      kopZoek.hidden = !open;
      zoekKnop.setAttribute("aria-expanded", String(open));
      if (open) kVeld.focus();
    });
    kopZoek.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { kopZoek.hidden = true; zoekKnop.setAttribute("aria-expanded", "false"); zoekKnop.focus(); }
    });
  }

  /* ---------- Paginafuncties: voorlezen, tekst groter, delen, printen ---------- */
  const balk = document.getElementById("paginatools");
  const ICON = {
    lees: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    groot: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19 8 5l5 14M5 14h6M15 19l3-8 3 8M16 16.5h4"/></svg>',
    deel: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
    print: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z"/></svg>',
  };
  if (balk) {
    const knop = (id, icoon, label, extra = "") => `<button type="button" id="${id}" ${extra}>${ICON[icoon]}<span>${label}</span></button>`;
    let html = "";
    if ("speechSynthesis" in window) html += knop("pt-lees", "lees", "Voorlezen", 'aria-pressed="false"');
    html += knop("pt-groot", "groot", "Tekst groter", 'aria-pressed="false"');
    html += knop("pt-deel", "deel", "Delen", 'aria-expanded="false" aria-controls="pt-deelmenu"');
    html += knop("pt-print", "print", "Print of pdf");
    html += '<div class="share-menu" id="pt-deelmenu" hidden></div>';
    balk.innerHTML = html;
    balk.hidden = false;

    const groot = document.getElementById("pt-groot");
    const zetGroot = (aan) => { document.documentElement.classList.toggle("groot", aan); groot.setAttribute("aria-pressed", String(aan)); };
    try { zetGroot(localStorage.getItem("hw-groot") === "1"); } catch (e) { /* geen opslag beschikbaar */ }
    groot.addEventListener("click", () => {
      const aan = !document.documentElement.classList.contains("groot");
      zetGroot(aan);
      try { if (aan) localStorage.setItem("hw-groot", "1"); else localStorage.removeItem("hw-groot"); } catch (e) { /* geen opslag */ }
    });

    document.getElementById("pt-print").addEventListener("click", () => window.print());

    const deel = document.getElementById("pt-deel");
    const menu = document.getElementById("pt-deelmenu");
    deel.addEventListener("click", async () => {
      const url = location.href.replace(/index\.html(#.*)?$/, ""), titel = document.title;
      if (navigator.share) {
        try { await navigator.share({ title: titel, url }); return; } catch (e) { if (e && e.name === "AbortError") return; }
      }
      const open = menu.hidden;
      menu.hidden = !open;
      deel.setAttribute("aria-expanded", String(open));
      if (!open) return;
      menu.innerHTML = `<a href="https://wa.me/?text=${encodeURIComponent(titel + " " + url)}" rel="noopener">WhatsApp</a>` +
        `<a href="mailto:?subject=${encodeURIComponent(titel)}&amp;body=${encodeURIComponent(url)}">E-mail</a>` +
        '<button type="button" id="pt-kopie">Kopieer link</button>';
      const k = document.getElementById("pt-kopie");
      k.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(url); k.textContent = "Link gekopieerd"; } catch (e) { k.textContent = "Kopiëren lukte niet"; }
      });
    });

    const lees = document.getElementById("pt-lees");
    if (lees) {
      let bezig = false;
      const stop = () => { speechSynthesis.cancel(); bezig = false; lees.setAttribute("aria-pressed", "false"); lees.querySelector("span").textContent = "Voorlezen"; };
      lees.addEventListener("click", () => {
        if (bezig) { stop(); return; }
        const sel = "h1, .summary li, .prose > h2, .prose > h3, .prose > p, .prose > ul > li, .prose > ol > li, .prose dt, .prose dd, .prose .note p, .prose td";
        const teksten = [...document.querySelectorAll(sel)].filter((el) => !el.closest(".sources, .section-nav, .tool-form, nav"))
          .map((el) => el.innerText.trim()).filter((t) => t && !/^(Laatst gecontroleerd|Last checked)/.test(t));
        const taal = (document.documentElement.lang || "nl").toLowerCase();
        const passend = speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith(taal));
        const stem = passend.find((v) => v.localService) || passend[0];
        bezig = true;
        lees.setAttribute("aria-pressed", "true");
        lees.querySelector("span").textContent = "Stop voorlezen";
        teksten.forEach((t, i) => {
          const u = new SpeechSynthesisUtterance(t);
          u.lang = taal === "nl" ? "nl-NL" : taal;
          if (stem) u.voice = stem;
          u.rate = 0.95;
          if (i === teksten.length - 1) u.onend = stop;
          speechSynthesis.speak(u);
        });
      });
      window.addEventListener("pagehide", () => speechSynthesis.cancel());
    }
  }

  /* ---------- Moeilijke woorden: korte uitleg in een pop-up ---------- */
  let pop = null;
  const sluitPop = () => { if (pop) { pop.remove(); pop = null; } };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("a.term");
    if (!t) { if (pop && !e.target.closest(".term-pop")) sluitPop(); return; }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (pop && pop.dataset.voor === t.getAttribute("href")) { sluitPop(); return; }
    sluitPop();
    pop = document.createElement("div");
    pop.className = "term-pop";
    pop.setAttribute("role", "note");
    pop.dataset.voor = t.getAttribute("href");
    const kop = document.createElement("strong"); kop.textContent = t.textContent;
    const uitleg = document.createElement("span"); uitleg.textContent = t.dataset.uitleg || "";
    const meer = document.createElement("a"); meer.href = t.href; meer.textContent = "Meer in de woordenlijst";
    pop.append(kop, uitleg, document.createElement("br"), meer);
    document.body.appendChild(pop);
    const r = t.getBoundingClientRect();
    const maxLeft = window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 12;
    pop.style.left = Math.max(12, Math.min(window.scrollX + r.left, maxLeft)) + "px";
    pop.style.top = (window.scrollY + r.bottom + 8) + "px";
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") sluitPop(); });

  /* ---------- Kopiëren, volledig scherm en plaat printen ---------- */
  document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    const el = document.getElementById(b.dataset.copy);
    const oud = b.textContent;
    try { await navigator.clipboard.writeText(el.innerText); b.textContent = "Gekopieerd"; } catch (e) { b.textContent = "Kopiëren lukte niet"; }
    setTimeout(() => { b.textContent = oud; }, 2500);
  }));
  document.querySelectorAll("[data-fullscreen]").forEach((b) => {
    const el = document.getElementById(b.dataset.fullscreen);
    if (!el || !el.requestFullscreen) { b.hidden = true; return; }
    b.addEventListener("click", () => el.requestFullscreen());
  });
  document.querySelectorAll("[data-print-plaat]").forEach((b) => b.addEventListener("click", () => {
    document.body.classList.add("print-plaat");
    window.print();
  }));
  window.addEventListener("afterprint", () => document.body.classList.remove("print-plaat"));

  /* Links naar mappen ("ziek-gemeld/") openen als "ziek-gemeld/index.html".
     Nodig in voorbeeldweergaven die geen mappen kennen. Op de echte site werkt het allebei. */
  const canon = document.querySelector('link[rel="canonical"]');
  const eigenDomein = canon && canon.href.indexOf("[DOMEIN]") === -1 && new URL(canon.href).hostname === location.hostname;
  const gewoneHost = eigenDomein || /(^|\.)(netlify\.app|github\.io)$/.test(location.hostname) || location.hostname === "localhost";
  if (!gewoneHost) document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!a || a.target) return;
    const href = a.getAttribute("href");
    if (/^(https?:|tel:|mailto:|#)/.test(href)) return;
    const doel = new URL(href, location.href);
    if (doel.origin !== location.origin || !doel.pathname.endsWith("/")) return;
    e.preventDefault();
    location.href = doel.origin + doel.pathname + "index.html" + doel.hash;
  });
}
