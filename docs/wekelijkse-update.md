# Wekelijkse update: wiens zwakke punten tellen mee?

Elke dinsdag om 21:00 (Nederlandse tijd) verbetert een geplande Claude-taak de app. Mark kiest in de app met een
schakelaar welke zwakke punten die taak meeneemt:

- **🙋 Alleen ik** (standaard): alleen de zwakke punten van Mark (het hoofdprofiel).
- **👥 Iedereen**: ook de zwakke punten van alle anderen die via Marks GitHub (@7Zeratul7, voorheen @markbus7) synchroniseren,
  samengeteld en zonder namen.

De schakelaar staat in **Perfil › Profielen › 📊 Overzicht van iedereen** en bovenaan de pagina `#/beheer`.
Hij is alleen zichtbaar als synchroniseren aan staat met het account `7Zeratul7` (voorheen `markbus7`) (js/update.js, `S.Update`).

## Waar de keuze staat

De voortgangen zelf staan in geheime gists. Die kan de geplande taak niet lezen: een cloudsessie mag alleen bij
de repo `7Zeratul7/spanish-trainer` (voorheen `markbus7/spanish-trainer`). Daarom schrijft de app een klein bestand in de repo:

- branch **`app-data`**, bestand **`wekelijkse-update.json`**
- de app maakt de branch zelf aan vanaf `main` als hij nog niet bestaat
- bijgewerkt als Mark de schakelaar omzet, en verder stil één keer per dag als Mark de app opent in het hoofdprofiel

Schrijven lukt alleen als het GitHub-token naast «Gists: Read and write» ook
**«Contents: Read and write» voor spanish-trainer** heeft. Zonder dat recht toont de app een melding met de stappen.

## Zo leest de routine het

```bash
git fetch origin app-data
git show FETCH_HEAD:wekelijkse-update.json
```

Bestaat de branch of het bestand niet, of is `bijgewerkt` ouder dan 30 dagen: ga uit van **alleen ik** en
gebruik geen gegevens van anderen.

## Opbouw van het bestand

```json
{
  "versie": 1,
  "keuze": "ik",                    // "ik" of "iedereen"
  "bijgewerkt": "2026-11-29T16:00:00.000Z",
  "app": "1.98.0",
  "ik": [                           // Marks eigen cursussen (hoofdprofiel), altijd aanwezig
    { "cursus": "es-nl", "laatst": "2026-11-28", "nu": "a2-03",
      "zwak":    [{ "tag": "ser-estar", "label": "ser of estar", "pct": 33, "n": 6, "fouten30": 2 }],
      "kaarten": [{ "id": "w|a1-01|hola", "fout": 3 }] }
  ],
  "anderen": null                   // alleen bij "iedereen":
  // { "mensen": 3, "cursussen": [ { "cursus": "es-nl", "leerlingen": 2, "actief30": 1,
  //     "zwak": [{ "tag": "ser-estar", "label": "…", "leerlingen": 2, "gemPct": 41, "fouten30": 5 }],
  //     "kaarten": [{ "id": "w|a1-01|hola", "leerlingen": 2, "fout": 4 }] } ] }
}
```

- `zwak`: grammatica-onderwerpen (tags uit de lesstof) met < 80% goed bij ≥ 3 antwoorden, of ≥ 2 fouten in 30 dagen
  bij Lupe of in oefeningen. `pct` = % goed (null als alleen recente fouten), `fouten30` = fouten in 30 dagen.
- `kaarten`: lastige herhaalkaarten (ids zoals in `state.srs`: `w|…` woorden, `x|…` zinnen, `c|…` vervoegingen),
  `fout` = aantal keer vergeten.
- `cursus` bij anderen: uit de bestandsnaam (`--xx-yy`), anders `hoofdcursus` (de eerste cursus van dat profiel).
- **Privacy**: de repo is openbaar. Er staan daarom geen namen, bestandsnamen, eigen woorden (`w|my|…`) of
  zelfgetypte zinnen in, en de anderen staan er alleen samengeteld in.

## Wat de routine ermee doet

1. Focus blijft Marks cursus Nederlands → Spaans (`ik` met `cursus: "es-nl"`).
2. Gebruik `ik[].zwak` en `ik[].kaarten` om oefeningen, uitleg of een andere aanpak (js/strategie.js) te kiezen.
   Hardnekkige fouten: probeer een andere leerstrategie, niet meer van hetzelfde.
3. Alleen als `keuze` = `"iedereen"`: neem ook `anderen.cursussen[].zwak` en `kaarten` mee. Wat bij meerdere
   leerlingen misgaat, weegt het zwaarst. Is `keuze` = `"ik"`, gebruik dan niets van anderen.
4. Noem in het bericht aan Mark welke keuze er stond en welke zwakke punten je hebt aangepakt.

## Bekeken video's (sinds 2026-12-22)

Mark wil dat nieuwe video's bij zijn niveau passen (niet veel C2 terwijl hij op A1 zit). Daarom staat in elk `ik`-item ook
`videos` (js/update.js `videos()`, gegevens uit `state.kijk` via `S.Kijken.overview`):

```json
"videos": {
  "gezien": 12, "totaal": 69,
  "perNiveau": [{ "niveau": "A1", "gezien": 9, "totaal": 31, "youtube": 3, "verhalen": 6 }],
  "gezienLijst": [{ "id": "vv-gato-perro", "soort": "verhaal", "niveau": "A1", "datum": "2026-12-22" }]
}
```

- YouTube-id's zijn de `id` uit content/kijken.js; verhalen hebben `vv-` + de `id` uit content/videoverhalen.js.
- Een YouTube-video telt als bekeken zodra hij afgespeeld is (ook zonder «hoeveel begreep je»).
- Geen titels of uitslagen (openbare repo).
- **Voor de routine:** maak nieuwe video's en verhalen vooral op het niveau van `nu` en waar `gezien` dicht bij `totaal` komt;
  één niveau hoger mag, verder omhoog alleen als de lagere niveaus goed gevuld zijn.

## Privé-rapport van Lupe (sinds 2026-12-22)

Mark wil niet meer zelf het rapport plakken of op «✨ Nieuwe voorstellen» drukken (dat kost API-tegoed). De app zet
daarom het **volledige rapport** (fouten mét zinnen, zwakke punten, goedgekeurde antwoorden, geprobeerde strategieën,
wat al verwerkt is) in een **privé-repo**, en de routine bedenkt zelf de voorstellen.

- repo **`7Zeratul7/spanish-trainer-rapport`** (privé), bestand **`rapport/<cursus>.md`** (bv. `rapport/es-nl.md`), standaardbranch
- dezelfde tekst als de prompt van `proposeUpdate()` in js/mistakes.js: `asText(report(90), { advice: true, proposal: false })`
- alleen het hoofdprofiel, één keer per dag vanzelf (en met de knop «📤 Nu klaarzetten» in `#/rapport`)
- de app schrijft niets als die repo openbaar is, en zet dit **nooit** in de openbare repo of op branch `app-data`
- zinnen van anderen komen er nooit in, ook niet bij «iedereen» (die staan alleen samengeteld in `wekelijkse-update.json`)

**Voor de routine:**

1. Lees het rapport (de repo moet aan de sessie gekoppeld zijn):
   `gh api repos/7Zeratul7/spanish-trainer-rapport/contents/rapport/es-nl.md --jq .content | base64 -d`
   Ontbreekt het of is `bijgewerkt` ouder dan 14 dagen: gebruik alleen `wekelijkse-update.json`.
2. Bedenk zelf 3–6 voorstellen zoals de prompt van `proposeUpdate()` (js/mistakes.js) voorschrijft: «✔ al verwerkt»
   en «vóór vX, negeren» niet opnieuw; bij hardnekkige onderwerpen een andere leerstrategie, niet meer van hetzelfde;
   uitzonderingen altijd als uitzondering met reden benoemen. Controleer elk voorstel zelf (Lupe-voorstellen kloppen niet altijd).
3. Verwerk ze zoals een ronde Lupe-voorstellen (content/oefeningen-plus.js, `fb`-tips, beslisregels) en zet ze in
   `S.reworked` met `date` ≈ merge-tijd, zodat ze volgende week als «✔ al verwerkt» in het rapport staan.
4. Zet de zinnen uit het rapport niet in PR-teksten, commits of de openbare repo, behalve als lesstof (gecorrigeerd).

## 🐞 Meldingen bij vragen (v1.149.0)

Bij elke vraag in een les staat bovenin de knop **🐞 Melden**. Wat Mark daar meldt (bug of feedback) staat bovenaan
het rapport in `spanish-trainer-rapport/rapport/<cursus>.md`, onder «🐞 Gemelde bugs en feedback bij vragen», met de
vraag, zijn antwoord, het oefening-id en de schermtekst. De dinsdag-update pakt die meldingen als eerste op.

Verwerkt? Zet de `t`-waarden van de meldingen in `S.reworked` (content/oefeningen-plus.js) als
`{ bugs: [t, …], v: 'X.Y.Z', date: '<merge-tijd UTC>', what: '…' }`. Dan verdwijnen ze uit het rapport, uit
«Jouw meldingen» in #/rapport en uit de suggesties in het meldvenster (eerder gemelde teksten blijven tot dan aantikbaar).
