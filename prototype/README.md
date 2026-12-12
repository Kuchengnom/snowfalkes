# Prototyp

Statischer three.js-Build ohne Bundler. Wird von GitHub Pages 1:1 unter `/snowfalkes/prototype/` ausgeliefert.

Struktur (Ziel):

1. `index.html`: Einstieg mit Import-Map
2. `src/`: Solver (Phasenfeld, WebGPU-Compute), Rendering, UI
3. `vendor/three/`: three.js 0.187, lokal eingebunden

Regeln:

1. Nur relative Pfade (Seite läuft unter einem Unterpfad).
2. Kein Build-Schritt nötig; lokal starten mit `npx serve .` oder `python3 -m http.server` im Repo-Root.
