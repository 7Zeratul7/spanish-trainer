# Nieuw webadres (markbus7 → 7Zeratul7, 29-11-2026)

Marks GitHub-account heet sinds 29-11-2026 **7Zeratul7** (was markbus7). De repo is nu `7Zeratul7/spanish-trainer`
en de app staat op **https://7zeratul7.github.io/spanish-trainer/**.

## Waarom alles leeg leek
De browser bewaart de voortgang (localStorage) per webadres. Op het nieuwe adres begon de app dus leeg.
- Wie synchroniseert (GitHub-token), haalt zijn voortgang terug uit de gist. Tot v1.111.0 kwam alleen de
  **hoofdcursus** terug, omdat de lijst met cursussen van een profiel alleen op het apparaat stond.
- Vanaf v1.111.0 kijkt de app na het koppelen (en daarna af en toe, en bij «Nu synchroniseren") welke extra
  cursussen van het profiel in de gists staan (`<hoofdbestand>--<cursus>.json`) en zet die terug, mét voortgang
  (`Sync.restoreCourses` in js/sync.js). Een cursus die je bewust verwijdert, gaat ook uit de gist, dus die komt niet terug.

## Mensen zonder token
Hun voortgang staat alleen nog in de browser op het oude adres (markbus7.github.io). Alleen een pagina op dát adres kan
hem lezen. Daarvoor is er `tools/oude-adres/index.html`: een losse pagina die de opslag leest en doorstuurt naar
`…/spanish-trainer/#overzetten=<gegevens>` (of als bestand voor «Back-up terugzetten»). De app vraagt dan of hij
de voortgang mag overnemen (js/overzetten.js) en voegt hem samen met wat er al staat. Tokens en AI-sleutels gaan nooit mee.

Om dit te gebruiken moet de naam **markbus7** weer van Mark zijn (nieuw, gratis GitHub-account met die naam), met een
repo `markbus7.github.io` waarin deze pagina staat als `index.html` én als `spanish-trainer/index.html`, en GitHub Pages aan.

Let op: Safari wist opslag van sites die je 7 dagen niet bezocht (behalve apps op het beginscherm). Hoe eerder, hoe beter.
