# Modell: 3D-Phasenfeld für Schneekristalle

Quelle: G. Demange, H. Zapolsky, R. Patte, M. Brunel (2017). *A phase field model for snow crystal growth in three dimensions.* npj Computational Materials 3, 15. https://doi.org/10.1038/s41524-017-0015-1

Die folgenden Gleichungen sind sinngemäß aus dem Paper übernommen, nicht wörtlich. Table 1 und der Methods-Teil waren beim Extrahieren nicht vollständig verfügbar. Die Werte für ε_z je Morphologie fehlen daher noch.

## Felder

1. φ: Phasenfeld, Eis = +1, Dampf = −1, Interface bei φ = 0.
2. u: reduzierte Übersättigung des Wasserdampfs, Startwert u₀ überall gleich.

## Gleichungen

Phasenfeld:

A(n)² ∂ₜφ = ∇_Γ·(A² ∇_Γφ) + Σᵢ ∂ᵢ(|∇φ|² A ∂A/∂(∂ᵢφ)) + φ − φ³ + λ B(n) (1 − φ²)² u

Diffusion:

∂ₜu = D̃ ∇_Γ·(q(φ) ∇_Γu) − (L_sat / 2) B(n) ∂ₜφ

1. n = −∇φ / |∇φ|
2. ∇_Γ = (∂ₓ, ∂ᵧ, Γ ∂_z)
3. q(φ) = 1 − φ, unterdrückt Diffusion im Eis
4. Oberflächenspannung: A(n) = 1 + ε_xy cos(6θ) + ε_z cos(2ψ), θ = Winkel in der Basalebene, ψ = Winkel zur c-Achse
5. Kinetik: B(n) = √(nₓ² + nᵧ² + Γ² n_z²)

## Parameter

| Symbol | Bedeutung | Werte im Paper |
|---|---|---|
| Γ | Wachstumsform (stellvertretend für Temperatur) | 0.4 horizontal (Plättchen), 3.0 vertikal (Säulen) |
| u₀ | Übersättigung (Feuchte) | 0.3 bis 0.8, Abb. 2: 0.6 |
| L_sat | Anlagerungsrate | 1.0, für einzelne Formen 1.6 und 1.8 |
| ε_xy | sechszählige Anisotropie | 0.2 (Γ < 1), 0.1 (Γ ≥ 1) |
| ε_z | basal/prismatische Anisotropie | je Morphologie, Werte in Table 1 |
| λ | Kopplung | 3.0 |
| D̃ | Diffusionskonstante | 0.6267 λ |

Numerik im Paper: Fourier-spektral, semi-implizit, periodische Ränder. Horizontal: Δx = 0.8, Δt = 0.05, Gitter 400 × 400 × 64. Vertikal: Δx = 0.4, Δt = 0.01, Gitter 128 × 128 × 256. Keim: Scheibe mit Radius 8 Δx.

## Umsetzung im Prototyp (Abweichungen)

1. Explizite finite Differenzen auf der GPU (WebGPU-Compute-Shader) statt spektral und semi-implizit. Δt wird aus der Stabilitätsgrenze der Diffusion berechnet: Δt = 0.8 Δx² / (4 D̃ (2 + Γ²)).
2. Ränder ohne Fluss (Neumann) statt periodisch. Die Dampfmenge ist begrenzt wie im Paper.
3. Anisotroper Fluss auf den Zellflächen. ∂A/∂(∂ᵢφ) wird numerisch per zentraler Differenz bestimmt.
4. ε_xy = 0.2 wie im Paper ist im expliziten Verfahren instabil. Es entstehen Eiskeime im ganzen Volumen. Ursache ist vermutlich die negative Steifigkeit: 1 − 35 ε_xy < 0 für ε_xy > 1/35. Stabil getestet bis ε_xy = 0.05. Für höhere Werte braucht es eine Regularisierung oder das semi-implizite Verfahren aus dem Paper.
5. Keim: flache Scheibe, Radius 6 Δx, halbe Höhe 2 Δx.
6. Isofläche φ = 0 per Surface Nets auf der CPU, alle 8 Frames neu berechnet.

[Solver and timeline handoff](https://github.com/Kuchengnom/snowflakes/blob/main/docs/solver-handoff.md) · [Fundstellen zu Kristallformen](https://github.com/Kuchengnom/snowflakes/blob/main/docs/references/README.md)
