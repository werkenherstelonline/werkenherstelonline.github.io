/*
  Klein script voor het menu en de zoekfunctie.
  Een nieuwe pagina vindbaar maken? Voeg een regel toe aan PAGINAS hieronder:
  titel, sectie, extra zoekwoorden en het adres.
*/
{
  const PAGINAS = [
    ["Ik ben ziek gemeld: wat nu?", "Ik ben ziek gemeld", "Je bent ziek gemeld. Wat moet je doen, wat mag je werkgever vragen en wat gebeurt er als je langer ziek bent? Uitleg in gewone taal.", "ziek-gemeld/"],
    ["De 104 weken stap voor stap", "Ik ben ziek gemeld", "Van ziekmelding tot einde loondoorbetaling na 104 weken: welke stappen komen er, wie doet wat en wat moet jij doen? De Wet verbetering poortwachter uitgelegd.", "ziek-gemeld/tijdlijn-104-weken/"],
    ["Het gesprek met de arbo-adviseur", "Ik ben ziek gemeld", "Wat gebeurt er in het gesprek met de arbo-adviseur of bedrijfsarts, wat neem je mee en wat krijgt je werkgever te horen? Uitleg in gewone taal.", "ziek-gemeld/gesprek-arbo-adviseur/"],
    ["Wat je werkgever wel en niet mag weten", "Ik ben ziek gemeld", "Wat mag je werkgever vragen als je je ziek meldt, en wat niet? Volgens de regels van de Autoriteit Persoonsgegevens, in gewone taal.", "ziek-gemeld/wat-mag-je-werkgever-weten/"],
    ["Je rechten en plichten", "Ik ben ziek gemeld", "Wat moet je doen als je ziek bent, en waar heb je recht op? Plus: wat je kunt doen als je het niet eens bent met je werkgever of de bedrijfsarts.", "ziek-gemeld/rechten-en-plichten/"],
    ["Loon en geld tijdens ziekte", "Ik ben ziek gemeld", "Hoeveel loon krijg je als je ziek bent, en hoe lang? Over 70%, het minimumloon, wachtdagen en wat je doet als je loon niet wordt betaald.", "ziek-gemeld/loon/"],
    ["Ziek en je contract", "Ik ben ziek gemeld", "Mag je werkgever je ontslaan als je ziek bent? Wat gebeurt er als je tijdelijke contract afloopt? En waarom je niet zomaar een vaststellingsovereenkomst tekent.", "ziek-gemeld/contract/"],
    ["Ziek en op vakantie", "Ik ben ziek gemeld", "Mag je op vakantie als je ziek bent? Wat gebeurt er met je vakantiedagen? En wat doe je als je ziek wordt tijdens je vakantie?", "ziek-gemeld/vakantie/"],
    ["Ziek door een conflict op het werk", "Ik ben ziek gemeld", "Een conflict met je leidinggevende of collega's kan veel stress geven. Ben je dan ziek? Wat doet de bedrijfsarts, wat is een time-out en waar vind je hulp?", "ziek-gemeld/conflict/"],
    ["Bijzondere situaties", "Ik ben ziek gemeld", "Ziek als uitzendkracht, oproepkracht, met een aflopend contract, met WW, door zwangerschap of door een ongeluk: wat is er anders?", "ziek-gemeld/bijzondere-situaties/"],
    ["Weer aan het werk: zo werkt re-integratie", "Weer aan het werk", "re-integratie terugkeer werk hervatten Wat is re-integratie, wie doet wat en waarom helpt het vaak om stap voor stap weer aan het werk te gaan? Uitleg in gewone taal.", "weer-aan-het-werk/"],
    ["Probleemanalyse en plan van aanpak", "Weer aan het werk", "plan van aanpak probleemanalyse afspraken casemanager eerstejaarsevaluatie re-integratieverslag Wat staat er in de probleemanalyse van de bedrijfsarts en in het plan van aanpak? Wanneer maak je ze, wie tekent en wat doe je als je het oneens bent?", "weer-aan-het-werk/plan-van-aanpak/"],
    ["Opbouwen in uren en taken", "Weer aan het werk", "opbouwschema uren opbouwen therapeutisch arbeidstherapeutisch Hoe bouw je je werk na ziekte rustig weer op? Met uitleg, drie voorbeeldschema's en wat arbeidstherapeutisch werken betekent.", "weer-aan-het-werk/opbouwen/"],
    ["Aangepast werk en je werkplek", "Weer aan het werk", "aangepast werk werkplek hulpmiddelen thuiswerken jobcoach voorziening UWV vervoer Welke aanpassingen in je werk kunnen helpen bij je terugkeer? Over andere taken, uren, thuiswerken, hulpmiddelen en voorzieningen via UWV, zoals een jobcoach.", "weer-aan-het-werk/aangepast-werk/"],
    ["Spoor 1 en spoor 2", "Weer aan het werk", "eerste spoor tweede spoor andere werkgever re-integratiebureau detachering passende arbeid Wat betekenen spoor 1 en spoor 2 bij re-integratie? Wanneer begint spoor 2, wat doet een re-integratiebureau en wat wordt er van jou verwacht?", "weer-aan-het-werk/spoor-1-en-2/"],
    ["Arbeidsdeskundig onderzoek en je mogelijkheden", "Weer aan het werk", "arbeidsdeskundige FML functionele mogelijkhedenlijst belastbaarheid BAR Wat doet een arbeidsdeskundige, wat is een Functionele Mogelijkhedenlijst (FML) en hoe wordt beschreven wat je nog kunt in werk?", "weer-aan-het-werk/arbeidsdeskundig-onderzoek/"],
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
    ["Klachten en werk A-Z", "Klachten en werk A-Z", "klachten ziektes aandoeningen werk Van rugpijn tot burn-out en van long covid tot de overgang: per klacht uitleg over werken, herstel en wat je met je werkgever kunt bespreken.", "klachten/"],
    ["Overspanning en burn-out", "Klachten en werk A-Z", "burnout burn-out overspannen stress uitgeput Overspannen of een burn-out? Wat het is, hoe je weer aan het werk gaat en wat je met je werkgever kunt bespreken.", "klachten/overspanning-en-burn-out/"],
    ["Depressie", "Klachten en werk A-Z", "depressie somber depressief geen plezier Depressie en werk: wat het is, wat helpt bij herstel en terugkeer naar werk, en wanneer je direct hulp zoekt.", "klachten/depressie/"],
    ["Angstklachten", "Klachten en werk A-Z", "angst paniek paniekaanval angststoornis fobie Last van angst of paniekaanvallen? Wat het is, wat helpt en hoe je stap voor stap weer aan het werk gaat.", "klachten/angst/"],
    ["Na een schokkende gebeurtenis", "Klachten en werk A-Z", "ptss trauma schokkende gebeurtenis agressie ongeluk Iets heftigs meegemaakt, op je werk of daarbuiten? Wat normaal is, wanneer het PTSS kan zijn en wat helpt bij terugkeer naar werk.", "klachten/schokkende-gebeurtenis/"],
    ["Werken met een psychische aandoening", "Klachten en werk A-Z", "psychische aandoening bipolair psychose ggz ips Werken met een langdurige psychische aandoening: waarom werk vaak helpt, en welke begeleiding en aanpassingen mogelijk zijn.", "klachten/psychische-aandoening/"],
    ["Lage rugpijn en hernia", "Klachten en werk A-Z", "rug rugpijn hernia onderrug ischias lrs Lage rugpijn of een hernia: waarom in beweging blijven helpt, hoe je (aangepast) blijft werken en wanneer je naar de huisarts gaat.", "klachten/rugpijn/"],
    ["Klachten aan arm, nek of schouder", "Klachten en werk A-Z", "kans rsi nek schouder arm muisarm Pijn of stijfheid in arm, nek of schouder (KANS, vroeger RSI)? Wat helpt en hoe je je werk en werkplek kunt aanpassen.", "klachten/arm-nek-schouder/"],
    ["Artrose van heup of knie", "Klachten en werk A-Z", "artrose heup knie slijtage gewricht Artrose in heup of knie: waarom bewegen helpt en welke aanpassingen in je werk kunnen helpen.", "klachten/artrose/"],
    ["Reuma", "Klachten en werk A-Z", "reuma reumatoide artritis ontsteking gewrichten Werken met reuma (reumatoïde artritis): omgaan met opvlammingen, moeheid en aanpassingen in je werk.", "klachten/reuma/"],
    ["Whiplash", "Klachten en werk A-Z", "whiplash nek ongeluk auto achteraanrijding Nekklachten na een ongeluk (whiplash): wat helpt en hoe je rustig weer aan het werk gaat.", "klachten/whiplash/"],
    ["CRPS (complex regionaal pijnsyndroom)", "Klachten en werk A-Z", "crps posttraumatische dystrofie pijn arm been CRPS na een letsel of operatie: wat het is en hoe je in overleg met je behandelaar weer aan het werk gaat.", "klachten/crps/"],
    ["Hartinfarct en hartrevalidatie", "Klachten en werk A-Z", "hart hartinfarct hartaanval hartrevalidatie Na een hartinfarct weer aan het werk: wat hartrevalidatie is, wat helpt en wat je met je werkgever bespreekt.", "klachten/hart/"],
    ["Hartfalen", "Klachten en werk A-Z", "hartfalen hart pompt minder benauwd moe Werken met hartfalen: omgaan met moeheid en benauwdheid, en welke aanpassingen kunnen helpen.", "klachten/hartfalen/"],
    ["Beroerte en hersenletsel", "Klachten en werk A-Z", "beroerte herseninfarct hersenbloeding tia nah hersenletsel Werken na een beroerte of ander hersenletsel (NAH): ook onzichtbare gevolgen zoals moeheid en concentratie, en wat helpt.", "klachten/beroerte-en-hersenletsel/"],
    ["Migraine", "Klachten en werk A-Z", "migraine hoofdpijn aanval aura Werken met migraine: wat je kunt doen bij een aanval, en welke aanpassingen op het werk helpen.", "klachten/migraine/"],
    ["Multiple sclerose (MS)", "Klachten en werk A-Z", "ms multiple sclerose zenuwstelsel Werken met MS: omgaan met wisselende klachten en moeheid, en welke aanpassingen helpen.", "klachten/ms/"],
    ["Kanker en werk", "Klachten en werk A-Z", "kanker borstkanker darmkanker chemo behandeling werk Werken tijdens of na de behandeling van kanker: omgaan met moeheid, rustig opbouwen en wat je met je werkgever bespreekt.", "klachten/kanker/"],
    ["Long covid (post-covid)", "Klachten en werk A-Z", "long covid post-covid corona moe Klachten na corona die blijven (long covid): energie verdelen, rustig opbouwen en wat je met je werkgever bespreekt.", "klachten/long-covid/"],
    ["Langdurige vermoeidheid (ME/CVS, Q-koorts)", "Klachten en werk A-Z", "me cvs chronisch vermoeidheidssyndroom q-koorts moe Al lang erg moe, zoals bij ME/CVS of na Q-koorts? Over energie verdelen, voorzichtig opbouwen en de richtlijnen.", "klachten/langdurige-vermoeidheid/"],
    ["Chronisch ziek en werken", "Klachten en werk A-Z", "chronisch ziek chronische ziekte werken Werken met een chronische ziekte: hoe je werk en ziekte combineert, welke aanpassingen en voorzieningen er zijn.", "klachten/chronisch-ziek/"],
    ["Diabetes", "Klachten en werk A-Z", "diabetes suikerziekte insuline hypo Werken met diabetes: ruimte voor eten, meten en medicijnen, en waar je op let bij ploegendiensten.", "klachten/diabetes/"],
    ["Astma en COPD", "Klachten en werk A-Z", "astma copd longen benauwd stof Astma of COPD en werk: wanneer je werk klachten geeft, wat helpt en welke aanpassingen nodig kunnen zijn.", "klachten/astma-en-copd/"],
    ["Darmziekten (Crohn en colitis)", "Klachten en werk A-Z", "crohn colitis ulcerosa darmziekte ibd Werken met de ziekte van Crohn of colitis ulcerosa: omgaan met opvlammingen en praktische aanpassingen.", "klachten/darmziekten/"],
    ["Slechthorendheid en oorsuizen", "Klachten en werk A-Z", "slechthorend gehoor tinnitus oorsuizen lawaai Slecht horen of oorsuizen (tinnitus) en werk: lawaai, gehoorbescherming en aanpassingen.", "klachten/slechthorend-en-oorsuizen/"],
    ["Zwangerschap, bevalling en werk", "Klachten en werk A-Z", "zwanger zwangerschap bevalling borstvoeding kolven verlof Zwanger of net bevallen en aan het werk: risico's in je werk, aanpassingen, kolven en wat er geldt als je ziek bent.", "klachten/zwangerschap/"],
    ["Overgang en werk", "Klachten en werk A-Z", "overgang menopauze opvliegers Last van de overgang op je werk? Opvliegers, slecht slapen en concentratie: wat helpt en wat je kunt bespreken.", "klachten/overgang/"],
    ["De Wet verbetering poortwachter", "Regels en rechten", "poortwachter wet regels re-integratie Wat regelt de Wet verbetering poortwachter, voor wie geldt hij en wat betekent hij voor jou als werknemer? Uitleg in gewone taal.", "regels-en-rechten/"],
    ["Belangrijke documenten", "Regels en rechten", "documenten probleemanalyse plan van aanpak actueel oordeel eerstejaarsevaluatie re-integratieverslag eindevaluatie Overzicht van de documenten in je re-integratie: wat is het, wie maakt het en wanneer? Van probleemanalyse tot re-integratieverslag.", "regels-en-rechten/documenten/"],
    ["Wie doet wat?", "Regels en rechten", "rollen bedrijfsarts arbo-adviseur casemanager arbeidsdeskundige verzekeringsarts re-integratiebureau taakdelegatie Overzicht van de mensen die je tegenkomt als je ziek bent: van arbo-adviseur en bedrijfsarts tot casemanager, arbeidsdeskundige en verzekeringsarts.", "regels-en-rechten/wie-doet-wat/"],
    ["Je medische gegevens en privacy", "Regels en rechten", "privacy dossier beroepsgeheim inzage medische gegevens bewaartermijn Wie mag je medische gegevens zien als je ziek bent? Over het beroepsgeheim, je dossier bij de arbodienst en je recht op inzage.", "regels-en-rechten/privacy/"],
    ["Niet eens met het advies", "Regels en rechten", "second opinion deskundigenoordeel klacht oneens geschil Ben je het niet eens met de bedrijfsarts of met je werkgever? Over praten, een second opinion, een deskundigenoordeel bij UWV, een klacht en juridische hulp.", "regels-en-rechten/niet-eens/"],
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
    ["Conflict en ziekte", "Voor werkgevers", "conflict ziekmelding werkgever mediation time-out stecr Een werknemer meldt zich ziek na een conflict. Wat doe je? Over de rol van de bedrijfsarts, een time-out, mediation en wat je beter niet doet.", "werkgevers/conflict/"],
    ["Preventie en gezond werken", "Voor werkgevers", "preventie RI&E preventiemedewerker PAGO PMO werkdruk spreekuur bedrijfsarts Wat moet je als werkgever doen om verzuim te voorkomen? Over de RI&E, de preventiemedewerker, het PAGO, het spreekuur van de bedrijfsarts en werkdruk.", "werkgevers/preventie/"],
    ["Na 104 weken", "Voor werkgevers", "104 weken wia werkgever ontslag transitievergoeding compensatie Wat gebeurt er na 104 weken ziekte voor jou als werkgever? Over de WIA-aanvraag, de toets van UWV, ontslag en de transitievergoeding.", "werkgevers/na-104-weken/"],
    ["Wat zijn richtlijnen?", "Richtlijnen", "richtlijn NVAB NVVG beroepsrichtlijn protocol bedrijfsarts verzekeringsarts Wat is een richtlijn, wie maakt die en hoe gebruiken bedrijfsartsen en verzekeringsartsen ze? Met uitleg in gewone taal en links naar de officiële teksten.", "richtlijnen/"],
    ["Richtlijnen per onderwerp", "Richtlijnen", "overzicht richtlijnen per klacht burn-out rugpijn hart kanker long covid Overzicht van de richtlijnen die bedrijfsartsen en verzekeringsartsen gebruiken, per klacht. Met jaartal, link naar de officiële tekst en uitleg in gewone taal.", "richtlijnen/per-onderwerp/"],
    ["Hoe werken bedrijfsartsen en verzekeringsartsen?", "Richtlijnen", "werkwijze leidraad taakdelegatie dossier conflicten STECR PAGO schattingsbesluit BAR Naast richtlijnen per klacht zijn er afspraken over hoe bedrijfsartsen en verzekeringsartsen werken. Over taakdelegatie, het dossier, conflicten, preventie en de WIA-keuring.", "richtlijnen/werkwijze/"],
    ["Hulpmiddelen om te printen", "Hulpmiddelen", "pdf printen checklist energiedagboek opbouwschema weekplanner slaapdagboek signaleringsplan werkgever Gratis checklists, dagboeken en schema's om te printen: voor je gesprek met de arbo-adviseur, je opbouw naar werk en voor werkgevers bij verzuim.", "hulpmiddelen/"],
    ["Veelgestelde vragen", "Vragen en woordenlijst", "vragen faq ziekmelden loon arbo-adviseur privacy re-integratie wia Korte antwoorden op veelgestelde vragen over ziekmelden, loon, het gesprek met de arbo-adviseur, privacy, re-integratie, UWV en herstel.", "vragen/"],
    ["Woordenlijst", "Vragen en woordenlijst", "woordenlijst begrippen uitleg betekenis Moeilijke woorden over ziekte, verzuim en re-integratie uitgelegd in gewone taal. Van actueel oordeel tot Ziektewet.", "vragen/woordenlijst/"],
    ["Privacyverklaring", "Over deze site", "Herstelwijzer gebruikt geen cookies, geen formulieren en volgt je niet. Lees welke technische gegevens er wel verwerkt worden en wat je rechten zijn.", "privacy/"],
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

  /* Zoeken */
  const form = $("#zoekformulier");
  const veld = $("#zoekwoord");
  const uit = $("#zoekresultaten");
  const zoek = () => {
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
      a.href = h.url;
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
  if (form && veld && uit) {
    form.addEventListener("submit", (e) => { e.preventDefault(); zoek(); });
    veld.addEventListener("input", zoek);
  }

  /* Links naar mappen ("ziek-gemeld/") openen als "ziek-gemeld/index.html".
     Nodig in voorbeeldweergaven die geen mappen kennen. Op de echte site werkt het allebei. */
  const canon = document.querySelector('link[rel="canonical"]');
  const eigenDomein = canon && canon.href.indexOf("[DOMEIN]") === -1 && new URL(canon.href).hostname === location.hostname;
  const gewoneHost = eigenDomein || /(^|\.)netlify\.app$/.test(location.hostname) || location.hostname === "localhost";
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
