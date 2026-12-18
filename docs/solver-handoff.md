# Snow-crystal solver and timeline handoff

**Next milestone.** Grow preset 14, the capped column, entirely inside the simulation box. Moving the Γ switch should change how long the column grows before plates widen at both ends. Libbrecht (2021, pp. 423–425) describes the observed form. Demange et al. (2017, Table 1 and Fig. 3) give the simulation reference.

## Solver decisions

| Finding | What to carry forward |
| --- | --- |
| **Live supersaturation** | In the original prototype, u₀ initializes the vapour field and moving the slider during growth has no effect. The studio now exposes **Dampfrand**. **Geschlossen** (default) retains the finite vapour supply. **Reservoir** applies the animated u value to vapour samples just outside the grid. Interior vapour still evolves by diffusion and uptake. |
| **Growth reaches the box** | A reservoir can continue feeding a crystal until it reaches the boundary. A closed box can also be too small. Surface Nets pads the grid with vapour, so even a box full of ice renders as a closed mesh. Check boundary voxels directly. Compare both modes with the same seed, grid, duration and schedule before attributing a shape to Γ. |
| **Surface anisotropy** | The shared solver now uses regularization and a stiffness limit. The [model controls](model.md) distinguish the time-step instability from the shape changes caused by regularization. The timeline fixes the step at the limit for Γ = 5 so equal playback intervals represent equal simulated time. |
| **Equation 1** | The timeline inherits the solver’s variational default of k = 1 for the A² ∇Γφ term. The standalone prototype also supports k = ½ as printed in Demange et al. (2017, Eq. 1). The [model notes](model.md) explain the distinction. |

## Run the preset check

From the repository root, run `python3 -m http.server 8734 --bind 127.0.0.1` and open [the WebGPU regression page](http://127.0.0.1:8734/tests/webgpu-presets/) in a WebGPU-capable browser. The suite reads the studio’s actual preset tracks. Keep its numerical result and its boundary-contact result when comparing changes.

**Shared solver, Chrome baseline, 40 × 40 × 80 cells, 8,000 steps.** All 30 runs completed. Six failed the field check. The hollow prism (13) lost all ice in both modes. With a reservoir, the needles (11–12) and capped columns (14–15) filled all 128,000 cells. In closed mode, preset 14 still reached the wall at 90,131 ice cells. Only presets 4–10 retained ice clear of the walls at the final closed-mode snapshot. A field-check pass alone does not establish a correct crystal shape.

## Acceptance and next work

1. **Establish the capped-column baseline.** Run Γ = 5 → 0.2 with an early and a late switch. Check equality before the first switch, divergence afterward, clearance from all six faces, and reproducibility on replay. Measure the central cross-section and the widest cross-section near each end. Repeat on a larger grid to check boundary sensitivity.
2. **Validate the remaining presets by family.** The 15 form choices supply Γ and u curves. Several share the same curves. Demange et al. (2017) also vary L_sat, ε_z and the starting crystal arrangement. Add the missing distinctions before accepting, for example, a needle bundle or a twelve-armed star. Use Libbrecht’s field guide (2021, pp. 384–441) for the corresponding physical features.
3. **Accept a form** when its growth sequence, silhouette and dimensions agree with its reference and persist on the larger grid.

## References

Demange, G., Zapolsky, H., Patte, R., & Brunel, M. (2017). A phase field model for snow crystal growth in three dimensions. *npj Computational Materials, 3*, Article 15. https://doi.org/10.1038/s41524-017-0015-1

Libbrecht, K. G. (2021). *Snow crystals* (Version 2) [Preprint]. arXiv. https://doi.org/10.48550/arXiv.1910.06389
