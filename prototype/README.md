# Snowflakes – Prototyp

Schneekristallwachstum im Browser nach dem 3D-Phasenfeldmodell von Demange et al. (2017), npj Computational Materials 3, 15.

## Starten

Statischer Build ohne Bundler. Irgendeinen lokalen Webserver im Ordner starten, z. B.:

    npx http-server -p 8080 .

Dann http://localhost:8080 öffnen. Benötigt WebGPU (aktuelles Chrome, Edge oder Safari).

## Aufbau

1. `src/sim/solver.js`: WebGPU-Compute-Shader für Phasenfeld und Diffusion
2. `src/render/surfacenets.js`: Isofläche φ = 0 als Mesh
3. `src/render/scene.js`: three.js-Szene
4. `src/ui/controls.js`: Parameter, Presets, URL-Hash
5. `vendor/three/`: three.js r187 (MIT-Lizenz), lokal per Import-Map
6. `../docs/model.md`: Gleichungen und Abweichungen vom Paper
7. `../blog/notes.md`: Experiment-Notizen für den Blogpost

Parameter stehen im URL-Hash, ein Link reproduziert also dieselbe Simulation.
