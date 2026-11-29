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
