/* Herstelwijzer tools. Alles gebeurt in de browser; er wordt niets verstuurd of opgeslagen. */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
  const DAGEN = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
  const euro = (n) => "€ " + Math.round(n).toLocaleString("nl-NL");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const parseDate = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const fmt = (d) => `${DAGEN[d.getDay()]} ${d.getDate()} ${MAANDEN[d.getMonth()]} ${d.getFullYear()}`;
  const fmtKort = (d) => `${d.getDate()} ${MAANDEN[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
  const today = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const root = (() => { const s = document.querySelector('script[src*="assets/js/tools.js"]'); return s ? s.getAttribute("src").replace("assets/js/tools.js", "") : "/"; })();

  document.querySelectorAll("[data-print]").forEach((b) => b.addEventListener("click", () => window.print()));

  /* ---------- Poortwachter-planner ---------- */
  // Algemeen erkende feestdagen (Algemene termijnenwet): Nieuwjaar, 2e Paasdag, Koningsdag, 5 mei, Hemelvaart, 2e Pinksterdag, beide Kerstdagen.
  const pasen = (j) => { const a = j % 19, b = Math.floor(j / 100), c = j % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mnd = Math.floor((h + l - 7 * m + 114) / 31), dg = ((h + l - 7 * m + 114) % 31) + 1; return new Date(j, mnd - 1, dg); };
  const feestdag = (d) => {
    const j = d.getFullYear(), p = pasen(j), kd = new Date(j, 3, 27);
    if (kd.getDay() === 0) kd.setDate(26);
    const lijst = [new Date(j, 0, 1), addDays(p, 1), kd, new Date(j, 4, 5), addDays(p, 39), addDays(p, 50), new Date(j, 11, 25), new Date(j, 11, 26)];
    return lijst.some((x) => iso(x) === iso(d));
  };
  const werkdagVanaf = (d) => { let x = new Date(d); while (x.getDay() === 0 || x.getDay() === 6 || feestdag(x)) x = addDays(x, 1); return x; };
  const SOORT = { start: "", berekend: "berekende datum ", verwacht: "verwacht rond ", richt: "richtdatum ", uiterst: "uiterste meldingsdatum " };
  const STAPPEN = [
    { dag: 0, soort: "start", wk: "Dag 1", t: "Ziekmelding", wn: "Meld je ziek bij je werkgever, zoals in het verzuimprotocol staat.", wg: "Neem de ziekmelding aan. Vraag alleen wat mag.", link: "ziek-gemeld/" },
    { dag: 6, soort: "berekend", wk: "Week 1", t: "Melding bij arbodienst of bedrijfsarts", wn: "Je werkgever meldt je ziek bij de arbodienst of bedrijfsarts.", wg: "Meld je werknemer in de eerste week ziek bij de arbodienst of bedrijfsarts.", link: "werkgevers/eerste-week/" },
    { dag: 41, soort: "berekend", wk: "Week 6", t: "Probleemanalyse", wn: "De bedrijfsarts beschrijft wat je wel en niet kunt en geeft advies.", wg: "De bedrijfsarts maakt de probleemanalyse, binnen 6 weken.", link: "regels-en-rechten/documenten/" },
    { dag: 55, soort: "berekend", wk: "Week 8", t: "Plan van aanpak", wn: "Je maakt samen met je werkgever een plan om weer aan het werk te gaan.", wg: "Maak samen met je werknemer het plan van aanpak en wijs een casemanager aan.", link: "weer-aan-het-werk/plan-van-aanpak/" },
    { dag: 97, soort: "berekend", wk: "Week 14", t: "Eerste evaluatie plan van aanpak", wn: "Bespreek hoe het gaat. Daarna minstens eens per zes weken.", wg: "Evalueer het plan en stel het bij. Daarna minstens eens per zes weken.", link: "weer-aan-het-werk/plan-van-aanpak/" },
    { dag: 294, soort: "uiterst", werkdag: true, wk: "Week 42", t: "42e-weeksmelding bij UWV", wn: "Je werkgever meldt bij UWV dat je 42 weken ziek bent. UWV moet de melding uiterlijk op de eerste werkdag na 42 weken ziekte hebben. Daar hoef jij niets voor te doen.", wg: "Doe de 42e-weeksmelding bij UWV. UWV moet de melding uiterlijk op de eerste werkdag na 42 weken ziekte hebben. Zet zelf een herinnering een paar weken eerder.", link: "regels-en-rechten/" },
    { dag: 363, soort: "berekend", wk: "Week 52", t: "Eerstejaarsevaluatie", wn: "Jullie kijken terug op het eerste jaar. Lukt duurzame terugkeer bij je eigen werkgever waarschijnlijk niet? Dan start spoor 2, in principe uiterlijk binnen 6 weken.", wg: "Maak de eerstejaarsevaluatie. Is duurzame terugkeer in je eigen organisatie niet haalbaar? Start spoor 2 dan in principe uiterlijk binnen 6 weken. Dit kan ook eerder.", link: "weer-aan-het-werk/spoor-1-en-2/" },
    { dag: 615, soort: "verwacht", wk: "Week 88", t: "Brief van UWV over de WIA", wn: "Rond deze tijd verwacht je een brief van UWV over het aanvragen van de WIA. In die brief staat je uiterste aanvraagdatum.", wg: "Rond deze tijd krijgt je werknemer een brief van UWV over de WIA. Zorg dat het re-integratieverslag compleet is.", link: "regels-en-rechten/wia/" },
    { dag: 636, soort: "berekend", wk: "Week 91", t: "Langer doorbetalen aanvragen", wn: "Bijna hersteld maar meer tijd nodig? Vraag dan samen met je werkgever op tijd aan om de loondoorbetaling te verlengen, meestal uiterlijk rond deze week.", wg: "Willen jullie de loondoorbetaling vrijwillig verlengen? Vraag het op tijd samen aan bij UWV, meestal uiterlijk rond deze week.", link: "regels-en-rechten/loonsanctie/" },
    { dag: 650, soort: "richt", wk: "Week 93", t: "WIA aanvragen", wn: "Vraag de WIA op tijd aan, meestal uiterlijk in week 93. Houd altijd de uiterste datum aan die in je brief van UWV staat. Stuur het re-integratieverslag mee.", wg: "Geef je werknemer op tijd het complete re-integratieverslag. De WIA-aanvraag is meestal uiterlijk in week 93. De uiterste datum staat in de brief van UWV.", link: "regels-en-rechten/wia/" },
    { dag: 727, soort: "berekend", wk: "Week 104", t: "Einde loondoorbetaling", wn: "De 104 weken zijn voorbij. UWV beslist over de WIA.", wg: "In de meeste gevallen einde van de verplichte loondoorbetaling. Langer bij een loonsanctie of afgesproken verlenging. Het contract loopt door.", link: "werkgevers/na-104-weken/" },
  ];
  const datumVan = (start, s) => (s.werkdag ? werkdagVanaf(addDays(start, s.dag)) : addDays(start, s.dag));
  let laatstePlan = null;
  const plForm = $("planner-form");
  if (plForm) {
    plForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const start = parseDate($("pl-datum").value);
      $("pl-fout").hidden = !!start;
      if (!start) { laatstePlan = null; $("pl-uitkomst").hidden = true; $("pl-lijst").innerHTML = ""; return; }
      const rol = plForm.querySelector('input[name="rol"]:checked').value;
      const nu = today();
      const dagNr = Math.round((nu - start) / 864e5);
      const week = Math.floor(dagNr / 7) + 1;
      let tekst;
      if (dagNr < 0) tekst = `De eerste ziektedag ligt in de toekomst.`;
      else if (dagNr <= 727) tekst = `Vandaag is het dag ${dagNr + 1} van de ziekte. Dat is week ${week} van de 104.`;
      else tekst = `De 104 weken zijn voorbij sinds ${fmt(addDays(start, 728))}.`;
      $("pl-nu").textContent = tekst;
      $("pl-start").textContent = fmt(start);
      $("pl-balk").style.width = Math.max(0, Math.min(100, (dagNr + 1) / 728 * 100)) + "%";
      laatstePlan = STAPPEN.map((s) => ({ ...s, datum: datumVan(start, s), uitleg: rol === "wg" ? s.wg : s.wn }));
      $("pl-lijst").innerHTML = laatstePlan.map((s) => {
        const status = s.datum < nu ? "voorbij" : (s.datum - nu) / 864e5 <= 14 ? "binnenkort" : "later";
        const label = { voorbij: "Voorbij", binnenkort: "Binnenkort", later: "" }[status];
        return `<li class="plan-${status}"><p class="plan-date">${s.wk} <span>${SOORT[s.soort]}${fmt(s.datum)}</span>${label ? ` <em>${label}</em>` : ""}</p>
          <h3>${s.t}</h3><p>${esc(s.uitleg)} <a href="${root}${s.link}">Lees meer</a></p></li>`;
      }).join("");
      $("pl-uitkomst").hidden = false;
      $("pl-uitkomst").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("pl-ics").addEventListener("click", () => {
      if (!laatstePlan) return;
      const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Herstelwijzer//Planner//NL", "CALSCALE:GREGORIAN"];
      const sl = (t) => t.replace(/\\/g, "\\\\").replace(/[,;]/g, (c) => "\\" + c);
      laatstePlan.forEach((s, i) => {
        const d = iso(s.datum).replace(/-/g, ""), d2 = iso(addDays(s.datum, 1)).replace(/-/g, "");
        const soort = { start: "", berekend: "Berekende datum. ", verwacht: "Verwacht moment. ", richt: "Richtdatum. ", uiterst: "Uiterste meldingsdatum. " }[s.soort];
        const desc = sl(soort + s.uitleg + " Ziekte onderbroken door volledig herstel? Laat je datums controleren door je werkgever of arbodienst. Meer uitleg: Herstelwijzer.");
        ics.push("BEGIN:VEVENT", `UID:hw-${d}-${i}-${Math.random().toString(36).slice(2)}`, `DTSTAMP:${stamp}`,
          `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${d2}`, `SUMMARY:${sl(s.wk + ": " + s.t)}`,
          `DESCRIPTION:${desc}`, "TRANSP:TRANSPARENT", "END:VEVENT");
      });
      ics.push("END:VCALENDAR");
      const blob = new Blob([ics.join("\r\n")], { type: "text/calendar;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Planning ziekte en re-integratie.ics";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
  }

  /* ---------- Rekenhulp loon ---------- */
  const lnForm = $("loon-form");
  if (lnForm) {
    lnForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const loon = parseFloat(String($("ln-loon").value).replace(",", "."));
      const uren = parseFloat(String($("ln-uren").value).replace(",", "."));
      const ok = loon > 0 && uren > 0;
      $("ln-fout").hidden = ok;
      if (!ok) { $("ln-uitkomst").hidden = true; $("ln-rijen").innerHTML = ""; return; }
      const volw = lnForm.querySelector('input[name="leeftijd"]:checked').value === "ja";
      const p1 = +$("ln-p1").value / 100, p2 = +$("ln-p2").value / 100;
      const nu = today(), jan27 = new Date(2027, 0, 1);
      const uurloon = nu < jan27 ? 14.99 : 15.29;
      const mdl = nu < jan27 ? 309.91 : 316.26;
      const mdlVanaf = nu < jan27 ? "1 juli 2026" : "1 januari 2027";
      const minMaand = uurloon * uren * 52 / 12;
      const maxBasis = mdl * 261 / 12;
      const basis = (p) => (p <= 0.7 ? Math.min(loon, maxBasis) : loon);
      let j1 = p1 * basis(p1);
      const notes = [];
      const geldNl = (n) => "€ " + n.toFixed(2).replace(".", ",");
      notes.push(`<strong>Berekend op ${fmt(nu)}</strong> met ${Math.round(p1 * 100)}% in het eerste en ${Math.round(p2 * 100)}% in het tweede ziektejaar, een minimumuurloon van ${geldNl(uurloon)} en het maximumdagloon van ${geldNl(mdl)} per dag (sinds ${mdlVanaf}), ongeveer ${euro(maxBasis)} per maand. Over loon boven dat maximum hoeft je werkgever wettelijk niet door te betalen.`);
      if (nu >= new Date(2027, 6, 1)) notes.push("Let op: de bedragen in deze rekenhulp zijn van 1 januari 2027. Sinds 1 juli 2027 gelden mogelijk nieuwe bedragen.");
      if (volw && j1 < Math.min(loon, minMaand)) { j1 = Math.min(loon, minMaand); notes.push(`In het eerste jaar is het minimumloon de ondergrens: ongeveer ${euro(minMaand)} bruto per maand voor ${String(uren).replace(".", ",")} uur per week.`); }
      if (volw && loon < minMaand * 0.98) notes.push("Je brutoloon is lager dan het minimumloon voor dit aantal uren. Klopt het aantal uren? Vraag het anders na bij je werkgever of het Juridisch Loket.");
      if (!volw) notes.push("Je bent jonger dan 21. Voor jou geldt een lager minimumloon; de rekenhulp rekent daarom zonder ondergrens.");
      const j2 = p2 * basis(p2);
      if (loon > maxBasis && (p1 <= 0.7 || p2 <= 0.7)) notes.push(`Je loon ligt boven het maximum waarover de wet 70% vraagt (ongeveer ${euro(maxBasis)} per maand). Kijk in je cao of contract of je meer krijgt.`);
      notes.push("Dit is een schatting van je brutoloon. Staat het percentage uit je cao er niet bij, geldt er een eigen maximum of werk je alweer gedeeltelijk? Vraag je salarisadministratie welk bedrag in jouw situatie geldt.");
      notes.push(`Werk je alweer een deel van je uren? Dan krijg je voor die uren meestal je gewone loon. Dat rekent de rekenhulp niet uit.`);
      notes.push(`De bedragen zijn bruto. Netto houd je minder over. Is je inkomen te laag? Lees <a href="${root}ziek-gemeld/loon/">wat je kunt doen</a>.`);
      const rij = (n, b) => `<tr><td>${n}</td><td><strong>${euro(b)}</strong> <small>(${Math.round(b / loon * 100)}%)</small></td><td>${b >= loon ? "geen" : "− " + euro(loon - b)}</td></tr>`;
      $("ln-rijen").innerHTML = rij("Nu (gezond)", loon).replace("<td>geen</td>", "<td>—</td>") + rij("Eerste ziektejaar", j1) + rij("Tweede ziektejaar", j2);
      $("ln-notes").innerHTML = notes.map((n) => `<li>${n}</li>`).join("");
      $("ln-uitkomst").hidden = false;
    });
  }

  /* ---------- Opbouwschema ---------- */
  const obForm = $("opbouw-form");
  if (obForm) {
    const s = $("ob-start");
    if (!s.value) s.value = iso(addDays(today(), (8 - today().getDay()) % 7 || 7));
    obForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const start = parseDate(s.value), van = +$("ob-van").value, naar = +$("ob-naar").value;
      const weken = Math.round(+$("ob-weken").value), dagen = Math.round(+$("ob-dagen").value), stap = +$("ob-stap").value;
      const ok = start && naar > 0 && weken >= 1 && dagen >= 1 && dagen <= 7 && van >= 0;
      $("ob-fout").hidden = !!ok;
      if (!ok) { $("ob-fout-uren").hidden = true; $("ob-rijen").innerHTML = ""; $("ob-uitkomst").hidden = true; return; }
      const stappen = Math.max(1, Math.ceil(weken / stap));
      const urenIn = (w) => { const i = Math.min(stappen - 1, Math.floor(w / stap)); return stappen === 1 ? naar : Math.round((van + (naar - van) * i / (stappen - 1)) * 2) / 2; };
      const weekUren = Array.from({ length: weken }, (_, w) => urenIn(w)).concat([naar]);
      const maxDag = Math.max(...weekUren.map((u) => u / dagen));
      const nl = (n) => String(Math.round(n * 4) / 4).replace(".", ",");
      const fout = $("ob-fout-uren");
      if (maxDag > 12) {
        fout.textContent = `Met deze verdeling kom je uit op ${nl(maxDag)} uur per werkdag. Kies meer werkdagen of een lager weektotaal en bespreek de verdeling met je bedrijfsarts.`;
        fout.hidden = false;
        $("ob-rijen").innerHTML = "";
        $("ob-let").hidden = true;
        $("ob-uitkomst").hidden = true;
        fout.focus();
        return;
      }
      fout.hidden = true;
      const rijen = [];
      for (let w = 0; w < weken; w++) {
        const uren = weekUren[w];
        rijen.push(`<tr><td>${w + 1}</td><td>${fmtKort(addDays(start, w * 7))}</td><td><strong>${String(uren).replace(".", ",")}</strong></td><td>${nl(uren / dagen)} uur, ${dagen} dagen</td><td class="write-in"></td></tr>`);
      }
      rijen.push(`<tr><td>Daarna</td><td>${fmtKort(addDays(start, weeken(weken)))}</td><td><strong>${String(naar).replace(".", ",")}</strong></td><td>Evalueren</td><td class="write-in"></td></tr>`);
      $("ob-rijen").innerHTML = rijen.join("");
      const let8 = $("ob-let");
      if (maxDag > 8) {
        let8.textContent = `Let op: in dit schema werk je op sommige dagen ${nl(maxDag)} uur. Dat is langer dan een gewone werkdag. Bespreek of meer werkdagen per week beter past.`;
        let8.hidden = false;
      } else let8.hidden = true;
      $("ob-uitkomst").hidden = false;
    });
    function weeken(n) { return n * 7; }
  }

  /* ---------- Gesprek voorbereiden ---------- */
  const gvForm = $("gv-form");
  if (gvForm) {
    const vragen = ["Hoe gaat het nu met me?", "Wat lukt wel", "Wat lukt (nog) niet", "Wat is zwaar in mijn werk", "Wat heb ik nodig", "Mijn vragen"];
    const tips = {
      arbo: "Vraag aan het eind: wat wordt er aan mijn werkgever doorgegeven?",
      wg: "Je hoeft niet te vertellen wat je hebt. Praat over wat je kunt en wat je nodig hebt. Vraagt je werkgever toch door, zeg dan: “Dat bespreek ik met de bedrijfsarts.”",
      uwv: "Neem brieven of verslagen van je behandelaars en een lijst met je medicijnen mee.",
    };
    const titels = { arbo: "Gesprek met de bedrijfsarts of arbodienst", wg: "Gesprek met mijn werkgever", uwv: "Gesprek bij UWV" };
    let platteTekst = "";
    gvForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const met = $("gv-met").value;
      const antwoorden = vragen.map((v, i) => [v, $("gv-" + (i + 1)).value.trim()]).filter(([, a]) => a);
      const lijst = antwoorden.length ? antwoorden.map(([v, a]) => `<h3>${esc(v)}</h3><p>${esc(a).replace(/\n/g, "<br>")}</p>`).join("") : "<p>Je hebt nog niets ingevuld. Dat mag: neem dan deze vragen mee als geheugensteun.</p>" + vragen.map((v) => `<h3>${esc(v)}</h3><p class="write-in"></p>`).join("");
      $("gv-spiek").innerHTML = `<h2>${titels[met]}</h2><p class="muted">Datum: ${fmt(today())}</p>${lijst}<p class="spiek-tip"><strong>Tip:</strong> ${esc(tips[met])}</p>`;
      platteTekst = titels[met] + "\n\n" + antwoorden.map(([v, a]) => v + "\n" + a).join("\n\n") + "\n\nTip: " + tips[met];
      $("gv-uitkomst").hidden = false;
      $("gv-uitkomst").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("gv-kopie").addEventListener("click", async (e) => {
      try { await navigator.clipboard.writeText(platteTekst); e.target.textContent = "Gekopieerd"; }
      catch { e.target.textContent = "Kopiëren lukte niet"; }
      setTimeout(() => (e.target.textContent = "Kopieer de tekst"), 2500);
    });
  }

  /* ---------- Situatiewijzer ---------- */
  const swForm = $("sw-form");
  if (swForm) {
    const P = {
      zg: ["ziek-gemeld/", "Ik ben ziek gemeld", "De eerste weken: wat moet en wat mag."],
      rp: ["ziek-gemeld/rechten-en-plichten/", "Je rechten en plichten", "Wat je moet doen en waar je recht op hebt."],
      gs: ["ziek-gemeld/gesprek-bedrijfsarts/", "Het gesprek met de bedrijfsarts of arbodienst", "Wat je kunt verwachten en hoe je je voorbereidt."],
      gv: ["tools/gesprek-voorbereiden/", "Gesprek voorbereiden (tool)", "Maak je eigen spiekbriefje."],
      wm: ["ziek-gemeld/wat-mag-je-werkgever-weten/", "Wat mag je werkgever weten?", "Je privacy bij ziekte."],
      ln: ["ziek-gemeld/loon/", "Je loon tijdens ziekte", "Hoeveel je krijgt en wat je doet als het niet genoeg is."],
      lr: ["tools/loon/", "Rekenhulp loon bij ziekte (tool)", "Reken uit wat je ongeveer krijgt."],
      tl: ["tools/planner/", "Poortwachter-planner (tool)", "Al je data op een rij, ook in je agenda."],
      pva: ["weer-aan-het-werk/plan-van-aanpak/", "Het plan van aanpak", "Samen afspreken hoe je terugkeert."],
      ob: ["weer-aan-het-werk/opbouwen/", "Rustig opbouwen", "Met voorbeeldschema's."],
      ws: ["weer-aan-het-werk/", "Weer aan het werk", "Alles over re-integratie."],
      sp: ["weer-aan-het-werk/spoor-1-en-2/", "Spoor 1 en spoor 2", "Werk bij je eigen of een andere werkgever."],
      ee: ["regels-en-rechten/documenten/", "Belangrijke documenten", "Van probleemanalyse tot re-integratieverslag."],
      wia: ["regels-en-rechten/wia/", "Na 104 weken: de WIA", "Aanvragen, beoordeling en uitkomsten."],
      uwv: ["regels-en-rechten/gesprek-uwv/", "Het gesprek bij UWV", "Verzekeringsarts en arbeidsdeskundige."],
      ne: ["regels-en-rechten/niet-eens/", "Niet eens met het advies", "Second opinion en deskundigenoordeel."],
      cf: ["ziek-gemeld/conflict/", "Conflict en ziekte", "Als ziekte en onenigheid samengaan."],
      ct: ["ziek-gemeld/contract/", "Je contract tijdens ziekte", "Opzegverbod, tijdelijk contract en ontslag."],
      o2: ["regels-en-rechten/ontslag-na-2-jaar/", "Ontslag na 2 jaar ziekte", "Wat er gebeurt met je contract."],
      zw: ["regels-en-rechten/ziektewet/", "Ziektewet en het vangnet", "Als je geen werkgever hebt die je loon betaalt."],
      zz: ["regels-en-rechten/zelfstandig/", "Zelfstandig en ziek", "Wat je als zzp'er kunt doen."],
      bs: ["ziek-gemeld/bijzondere-situaties/", "Bijzondere situaties", "Uitzendkracht, oproepkracht, zwanger en meer."],
      en: ["herstel/energie/", "Energie verdelen", "Zo houd je het vol."],
      sl: ["herstel/slapen/", "Beter slapen", "Wat helpt."],
      hs: ["herstel/", "Herstel en revalidatie", "Alles over herstellen."],
      hz: ["herstel/hulp-zoeken/", "Hulp zoeken", "Bij wie je terechtkunt."],
      hn: ["hulp-nodig/", "Nu hulp nodig?", "Nummers voor spoed, crisis en een luisterend oor."],
      wg: ["werkgevers/", "Jouw rol als werkgever", "Je verplichtingen op een rij."],
      w1: ["werkgevers/eerste-week/", "De eerste week", "Checklist voor de eerste dagen."],
      wv: ["werkgevers/wat-mag-je-vragen/", "Wat je wel en niet mag vragen", "De privacyregels op een rij."],
      vg: ["werkgevers/verzuimgesprek/", "Het verzuimgesprek", "Vragen die wel kunnen."],
      wr: ["werkgevers/re-integratie/", "Re-integratie organiseren", "Spoor 1, spoor 2 en het plan van aanpak."],
      ls: ["werkgevers/loonsanctie/", "Loonsanctie voorkomen", "Zo houd je je dossier op orde."],
      wk: ["werkgevers/kosten-en-verzekeringen/", "Kosten en verzekeringen", "Verzuimverzekering, no-riskpolis en vergoedingen."],
      wc: ["werkgevers/conflict/", "Conflict en ziekte", "Voor werkgevers."],
      wn: ["werkgevers/na-104-weken/", "Na 104 weken", "WIA, ontslag en transitievergoeding."],
      nb: ["herstel/naasten/", "Voor naasten", "Hoe je kunt helpen, en voor jezelf zorgt."],
      cl: ["herstel/collegas/", "Als je collega ziek is", "Wat je wel en beter niet doet."],
      vt: ["ziek-gemeld/vertellen/", "Wel of niet vertellen wat je hebt?", "Een afweging die alleen jij maakt."],
    };
    swForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rol = swForm.querySelector('input[name="rol"]:checked').value;
      const duur = swForm.querySelector('input[name="duur"]:checked').value;
      const zorg = [...swForm.querySelectorAll('input[name="zorg"]:checked')].map((x) => x.value);
      let r = [];
      if (rol === "wg") {
        r = { kort: ["wg", "w1", "wv", "vg"], half: ["wg", "wr", "vg", "tl"], lang: ["wr", "ls", "tl", "wk"], wia: ["wn", "ls", "tl"] }[duur];
        if (zorg.includes("conflict")) r.push("wc");
        if (zorg.includes("geld") || zorg.includes("contract")) r.push("wk", "wn");
        if (zorg.includes("privacy")) r.push("wv");
      } else if (rol === "naaste") {
        r = ["nb", "cl", "zg", "hn"];
      } else {
        if (rol === "zzp") r = ["zz", "hz"];
        else if (rol === "ww" || rol === "flex") r = ["zw", "bs", "rp"];
        else r = { kort: ["zg", "rp", "gs"], half: ["pva", "ob", "tl", "ee"], lang: ["sp", "ee", "tl", "ws"], wia: ["wia", "uwv", "tl", "o2"] }[duur];
        if (rol === "tijdelijk") r.push("ct", "zw");
        const z = { geld: ["ln", "lr"], gesprek: ["gs", "gv"], privacy: ["wm", "vt"], conflict: ["cf", "ne"], terug: ["ws", "ob"], contract: ["ct", "o2"], herstel: ["en", "sl", "hs"], psyche: ["hz", "hn"] };
        zorg.forEach((k) => r.push(...(z[k] || [])));
      }
      r = [...new Set(r)].filter((k) => P[k]);
      $("sw-lijst").innerHTML = r.map((k) => `<li><a href="${root}${P[k][0]}"><strong>${P[k][1]}</strong></a><span>${P[k][2]}</span></li>`).join("");
      $("sw-uitkomst").hidden = false;
      $("sw-uitkomst").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------- Mag dat gevraagd worden? ---------- */
  const quiz = $("quiz-lijst");
  if (quiz) {
    const Q = [
      ["Je werkgever vraagt: “Wat heb je precies?”", false, "Je werkgever mag niet vragen naar je ziekte of de diagnose. Dat beoordeelt de bedrijfsarts."],
      ["Je werkgever vraagt op welk adres en telefoonnummer je bereikbaar bent.", true, "Dat mag. Je werkgever moet je kunnen bereiken, ook als je bijvoorbeeld bij familie verblijft."],
      ["Je werkgever vraagt hoe lang je denkt ziek te zijn.", true, "Dat mag. Het gaat om jouw eigen inschatting; je hoeft niet te zeggen waarom."],
      ["Je werkgever vraagt welke medicijnen je gebruikt.", false, "Dat mag niet. Medicijnen zeggen iets over je gezondheid."],
      ["Je werkgever vraagt welk werk er moet worden overgenomen.", true, "Dat mag. Lopend werk en afspraken mogen besproken worden."],
      ["Je werkgever vraagt of je ziekte komt door een ongeluk op het werk.", true, "Dat mag. Je werkgever mag vragen of het om een arbeidsongeval gaat."],
      ["Je vertelt zelf dat je een hernia hebt. Je werkgever schrijft het in je dossier.", false, "Ook als je het zelf vertelt, mag je werkgever het niet vastleggen."],
      ["Je werkgever vraagt of je onder behandeling bent bij een specialist.", false, "Dat mag niet. Ook dat zegt iets over je gezondheid."],
      ["Je werkgever vraagt of je onder een vangnetregeling van de Ziektewet valt, bijvoorbeeld door zwangerschap.", true, "Dat mag, maar alleen óf je eronder valt. Niet welke regeling."],
      ["Je werkgever vertelt je collega's wat je hebt.", false, "Dat mag niet. Spreek samen af wat collega's horen, bijvoorbeeld alleen dát je ziek bent."],
    ];
    let goed = 0, gedaan = 0;
    quiz.innerHTML = Q.map((q, i) => `<li class="quiz-item" data-i="${i}"><p>${esc(q[0])}</p>
      <div class="quiz-knoppen" role="group" aria-label="Mag dit?"><button type="button" class="btn btn-quiet" data-a="1">Mag wel</button><button type="button" class="btn btn-quiet" data-a="0">Mag niet</button></div>
      <p class="quiz-uitleg" hidden></p></li>`).join("");
    quiz.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-a]");
      if (!b) return;
      const li = b.closest(".quiz-item");
      if (li.classList.contains("klaar")) return;
      const q = Q[+li.dataset.i], juist = (b.dataset.a === "1") === q[1];
      li.classList.add("klaar", juist ? "juist" : "fout");
      li.querySelectorAll("button").forEach((x) => (x.disabled = true));
      const u = li.querySelector(".quiz-uitleg");
      u.innerHTML = `<strong>${juist ? "Goed." : "Niet goed."}</strong> ${q[1] ? "Dit mag wel." : "Dit mag niet."} ${esc(q[2])}`;
      u.hidden = false;
      gedaan++; if (juist) goed++;
      $("quiz-score").textContent = gedaan === Q.length ? `Klaar: ${goed} van de ${Q.length} goed.` : `${goed} van de ${gedaan} goed.`;
    });
  }
})();
