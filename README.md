# Snowflakes

Generative Schneekristalle als NFT-Experiment. Die Kristalle wachsen nach dem 3D-Phasenfeldmodell von Demange et al. (2017). Blockchain-Daten steuern die Modellparameter: „Mining als prozedurales Design“.

Das Experiment läuft offen in diesem Repository. Ergebnisse erscheinen auf GitHub Pages: https://kuchengnom.github.io/snowflakes/

## Idee

Im Labor bestimmen Temperatur, Feuchte und Zeit, welche Form ein Schneekristall annimmt. Hier übernehmen Daten einer Blockchain diese Rolle, etwa Transaktionen, Coin-Preis und Bestätigungszeit. Gleiche Daten ergeben dieselbe Flocke; jede Flocke ist damit einzigartig und reproduzierbar.

Modellparameter (nach dem Paper):

1. Γ: Wachstumsform, Stellvertreter für die Temperatur
2. u₀: Übersättigung (Feuchte)
3. L_sat: Anlagerungsrate
4. ε_z: Anisotropie in z-Richtung

Die Zuordnung Blockchain-Daten → Parameter ist noch offen und wird im Experiment-Log evaluiert. Die Kette ist nicht festgelegt (Standardannahme: Solana).

## Fahrplan

1. three.js/WebGPU-Prototyp des Phasenfeldmodells
2. Datenmapping evaluieren, Abgrenzung zu bestehenden generativen NFT-Projekten
3. Reproduzierbarkeit und Export (GLB, SVG, PNG)
4. Mint-Konzept

## Struktur

| Pfad | Inhalt |
| --- | --- |
| `prototype/` | three.js-Prototyp, statisch, ohne Build-Schritt |
| `docs/model.md` | Modellgleichungen und Parameter |
| `log/` | Experiment-Log, ein Eintrag pro Schritt (`YYYY-MM-DD-titel.md`) |
| `blog/` | Blog „Lab Notes“: Einträge als Markdown in `blog/posts/`, Anleitung in `blog/README.md` |
| `tools/build-blog.mjs` | Erzeugt die Site beim Deployment: Lab Notes als Startseite, Menüseiten aus `docs/` und `log/` (Node, ohne npm install) |
| `docs/ai-use.md` | Protokoll der KI-Nutzung für die Offenlegung in Blogeinträgen |
| `.github/workflows/pages.yml` | Deployment auf GitHub Pages |

## Lokal starten

```sh
python3 -m http.server 8000
# http://localhost:8000/prototype/
```

Der Prototyp braucht einen Browser mit WebGPU (aktuelle Chromium-Versionen, Safari 26+, Firefox mit WebGPU).

## GitHub Pages einrichten

Einmalig unter Settings → Pages → Build and deployment → Source „GitHub Actions“ wählen. Danach deployt jeder Push auf `main`.

## Quellen

1. G. Demange, H. Zapolsky, R. Patte, M. Brunel: „A phase field model for snow crystal growth in three dimensions“, npj Computational Materials 3, 15 (2017). https://www.nature.com/articles/s41524-017-0015-1
2. K. G. Libbrecht: snowcrystals.com. http://snowcrystals.com/
3. R-Paket `snowflakes`, Vignette. https://cran.r-project.org/web/packages/snowflakes/vignettes/snowflakes.html
