---
title: Growing Snow Crystals in the Browser
subtitle: First experiments with a three-dimensional phase-field model on WebGPU
type: Lab note 1
authors:
  - Sebastian Haase
date: 2026-12-12
lang: en
description: A first browser implementation of the Demange et al. (2017) phase-field model reproduces hexagonal plates and columns. The paper's in-plane anisotropy of 0.2 makes the explicit solver unstable.
keywords:
  - snow crystals
  - phase-field model
  - WebGPU
  - generative art
  - reproducibility
abstract: |
  Snowflakes is an open art and science experiment in which snow crystals are grown from a physical model and, in a later step, driven by blockchain data. This first lab note reports on the starting point: a browser implementation of the three-dimensional phase-field model of Demange et al. (2017), written as an explicit finite-difference solver in WebGPU compute shaders and rendered with three.js. With reduced in-plane anisotropy (ε<sub>xy</sub> = 0.05) the solver grows a faceted hexagonal plate at Γ = 0.4 and a hexagonal column at Γ = 3.0, matching the two basic habits of the paper. With the paper's value ε<sub>xy</sub> = 0.2 the explicit scheme becomes unstable and ice nucleates throughout the volume. Dendritic branching was not reached. The note documents parameters, deviations from the reference model, and the open problems for the next step.
---

## Introduction

Snow crystals take their shape from the conditions in which they grow. Temperature decides whether a crystal grows as a flat plate or as a column, and the supersaturation of water vapour decides how far its edges branch (Libbrecht, 2005). Because the history of each crystal is different, the result is unique but still governed by a small set of physical parameters.

The Snowflakes project borrows this idea. In the laboratory, humidity, temperature and time control growth. Here, data from a blockchain will take that role in a later step, so that the same data always grows the same crystal. Before any data mapping, the growth model itself has to run in a web browser, be fast enough to watch, and be reproducible.

Several models of snow crystal growth exist, among them cellular automata such as the mesoscopic model of Gravner and Griffeath (2009). This project follows the phase-field model of Demange et al. (2017), because it is three-dimensional, has few parameters with a physical reading, and reproduces the main habits of the Nakaya diagram in one set of equations. This note describes the first implementation and three initial runs.

## Model

The model tracks two fields on a regular grid: a phase field φ that is +1 in ice and −1 in vapour, and the reduced supersaturation u of the vapour. The phase field evolves under an anisotropic surface energy and is driven by u; the vapour diffuses and is consumed where ice forms. The formulation builds on the thin-interface phase-field method of Karma and Rappel (1996), from which the relation D̃ = 0.6267 λ between diffusion constant and coupling is taken.

The surface tension carries a sixfold in-plane term ε<sub>xy</sub> and a basal/prismatic term ε<sub>z</sub>, and a kinetic factor weighted by Γ, the anisotropy of growth along the c-axis. Γ acts as the stand-in for temperature: Γ < 1 favours plates, Γ > 1 favours columns (Demange et al., 2017). The full equations, as transcribed for this project, are in [`docs/model.md`](https://github.com/Kuchengnom/snowfalkes/blob/main/docs/model.md).

Table: Model parameters and the values reported by Demange et al. (2017)

| Symbol | Meaning | Paper |
|---|---|---|
| Γ | Growth anisotropy along the c-axis (temperature proxy) | 0.4 (plates), 3.0 (columns) |
| u₀ | Initial supersaturation (humidity) | 0.3 to 0.8 |
| L<sub>sat</sub> | Attachment rate | 1.0, for some habits 1.6 and 1.8 |
| ε<sub>xy</sub> | Sixfold in-plane anisotropy | 0.2 (Γ < 1), 0.1 (Γ ≥ 1) |
| ε<sub>z</sub> | Basal/prismatic anisotropy | per morphology |
| λ | Coupling constant | 3.0 |

*Note.* Values for ε<sub>z</sub> per morphology are given in Table 1 of the paper and were not yet transcribed for this note.

## Implementation

The reference model is solved with a semi-implicit Fourier-spectral scheme on periodic grids of up to 400 × 400 × 64 cells (Demange et al., 2017). The prototype deviates from this in four ways, chosen to keep the first version small and fully in the browser:

1. **Explicit finite differences on the GPU.** Both fields are updated in WebGPU compute shaders (Ninomiya et al., 2026). The time step is set at the diffusion stability limit, Δt = 0.8 Δx² / (4 D̃ (2 + Γ²)).
2. **Closed boundaries.** Zero-flux (Neumann) boundaries replace periodic ones. The total amount of vapour is finite, as in the paper.
3. **Smaller grids.** Runs use 64 to 160 cells per horizontal axis instead of 400.
4. **Seed.** A flat disc with a radius of 6 to 8 cells and a half-height of 2 to 3 cells.

The ice surface φ = 0 is extracted with surface nets on the CPU every eight frames and displayed with three.js. All parameters are stored in the URL, so a link reproduces a run. The source is in the repository under [`prototype/`](https://github.com/Kuchengnom/snowfalkes/tree/main/prototype). All runs reported here were made in headless Chromium with the software WebGPU backend (SwiftShader); no hardware GPU has been tested yet.

## Results

Table: Runs reported in this note

| Run | Γ | u₀ | ε<sub>xy</sub> | ε<sub>z</sub> | Grid | Δt | Steps | Ice fraction |
|---|---|---|---|---|---|---|---|---|
| A, plate | 0.4 | 0.6 | 0.05 | 0.05 | 128 × 128 × 32 | 0.0315 | 1,200 | 12.16 % |
| B, column | 3.0 | 0.5 | 0.05 | 0.05 | 64 × 64 × 128 | 0.0062 | 1,520 | 3.14 % |
| C, unstable | 0.4 | 0.6 | 0.20 | 0.05 | 96 × 96 × 32 | 0.0315 | 520 | 21.43 % |

*Note.* All runs use L<sub>sat</sub> = 1.0, λ = 3.0 and Δx = 0.8. Ice fraction is the share of grid cells with φ > 0 at the last step.

### Plates

With Γ = 0.4 the crystal grows as a thin hexagonal plate (Figure 1). Its faces are slightly concave, and the corners are sharper than the faces, which is the onset of corner-led growth that leads to branching at higher driving force. A run with ε<sub>xy</sub> = 0.02 under otherwise equal conditions gave a smooth hexagonal plate without concave faces.

![Top view of a hexagonal plate with slightly concave faces, white on a dark background, with the parameter panel on the right](../img/2026-12-12-plaettchen-exy005.png "Hexagonal plate grown at Γ = 0.4 and ε<sub>xy</sub> = 0.05 (run A)")

*Note.* Top view after 1,200 steps (t = 37.8). The panel on the right shows the parameters of the run.

### Columns

With Γ = 3.0 the same equations grow a column along the c-axis (Figure 2). The column is roughly hexagonal in cross-section, with slightly hollowed ends. This matches the switch between the plate and column habits that Γ controls in the reference model (Demange et al., 2017).

![Side view of a short hexagonal column with slightly hollow ends, white on a dark background](../img/2026-12-12-saeule-gamma3.png "Hexagonal column grown at Γ = 3.0 (run B)")

*Note.* Side view after 1,520 steps (t = 9.4).

### Instability at the paper's anisotropy

With ε<sub>xy</sub> = 0.2, the value used by Demange et al. (2017) for plates, the explicit scheme fails. Within a few hundred steps, ice appears throughout the volume rather than at the seed, and the ice fraction rises to 21 % after 520 steps (Figure 3). In tests, the solver stayed stable up to ε<sub>xy</sub> = 0.05.

![Irregular ice clumps filling the simulation box, white on a dark background](../img/2026-12-12-instabil-exy02.png "Spurious ice formation at ε<sub>xy</sub> = 0.2 (run C)")

*Note.* Side view after 520 steps (t = 16.4). The structure is a numerical artefact, not a crystal.

The cause is the strength of the anisotropy. For a sixfold surface energy of the form 1 + ε cos 6θ, the interface stiffness 1 − 35 ε cos 6θ turns negative for some orientations once ε exceeds 1/35 ≈ 0.029, and the crystal develops missing orientations. Demange et al. (2017) state this limit and handle it by extending a regularisation for missing orientations to three dimensions, which lets them use ε<sub>xy</sub> > 1/35 and ε<sub>z</sub> > 1/3. The prototype has no such regularisation. Why 0.05 still runs stably has not been examined.

### Unbounded growth with a fixed boundary

An earlier version held u fixed at the outer boundary. The crystal then never stopped growing and filled the box. With a closed boundary and a finite amount of vapour, growth slows and stops, as described in the paper.

### Post-hoc code review

A review of the prototype after these runs (see the AI-use disclosure) found two further deviations from the reference model, both confirmed against the solver source and the published equations:

1. In Eq. 1 of Demange et al. (2017), a factor ½ stands in front of the divergence of both interface terms. Because ∂A²/∂∇φ = 2A ∂A/∂∇φ, the anisotropic term keeps the coefficient 1, but the A²∇<sub>Γ</sub>φ term should have ½. The prototype uses 1 for both.
2. The supersaturation u₀ only sets the initial vapour field. The shader never reads it again, so changing u₀ during a run has no effect, although the control suggests otherwise.

Runs A to C were made before these findings and have not been repeated.

## Discussion

The prototype reproduces the two basic habits of the model, plates and columns, from one set of equations by changing Γ. It does not yet reach the dendritic and sectored forms that make snow crystals visually interesting, for two reasons: the in-plane anisotropy has to stay four times lower than in the paper, and the grids are smaller than the reference by a factor of about three per axis.

For the art project, reproducibility matters as much as shape. URL parameters make a run repeatable on the same machine, but floating-point results on different GPUs may diverge over thousands of steps. This has not been tested.

Limitations of this note:

1. The solver deviates from Eq. 1 of the reference model by a factor in the interface term (Section 4.5).
2. All runs used a software renderer; timing and stability on real GPUs are unknown.
3. ε<sub>z</sub> was set to 0.05 for all runs instead of the per-morphology values from the paper.
4. The stability limit for ε<sub>xy</sub> was found by trial, not by analysis.

## Next steps

1. Make ε<sub>xy</sub> = 0.2 usable with the regularisation described by Demange et al. (2017), and correct the ½ factor in the interface term.
2. Test on hardware GPUs with grids closer to the paper, to reach dendritic growth.
3. Transcribe Table 1 of Demange et al. (2017) to use the published ε<sub>z</sub> values.
4. Check reproducibility across GPUs before any blockchain data is mapped to parameters.

## References {-}

Anthropic. (2026). *Claude Opus 5.5* [Large language model]. https://www.anthropic.com/news/claude-opus-5-5

Demange, G., Zapolsky, H., Patte, R., & Brunel, M. (2017). A phase field model for snow crystal growth in three dimensions. *npj Computational Materials, 3*, Article 15. https://doi.org/10.1038/s41524-017-0015-1

Gravner, J., & Griffeath, D. (2009). Modeling snow-crystal growth: A three-dimensional mesoscopic approach. *Physical Review E, 79*(1), Article 011601. https://doi.org/10.1103/PhysRevE.79.011601

Karma, A., & Rappel, W.-J. (1996). Phase-field method for computationally efficient modeling of solidification with arbitrary interface kinetics. *Physical Review E, 53*(4), R3017–R3020. https://doi.org/10.1103/PhysRevE.53.R3017

Libbrecht, K. G. (2005). The physics of snow crystals. *Reports on Progress in Physics, 68*(4), 855–895. https://doi.org/10.1088/0034-4885/68/4/R03

Libbrecht, K. G. (2019). *Snow crystals* (arXiv:1910.06389v2). arXiv. https://doi.org/10.48550/arXiv.1910.06389

McAdoo, T., Denneny, S., & Lee, C. (2025, September 9). *Citing generative AI in APA Style: Part 1—Reference formats*. APA Style. https://apastyle.apa.org/blog/cite-generative-ai-references

Ninomiya, K., Jones, B., & Blandy, J. (Eds.). (2026). *WebGPU* (W3C Candidate Recommendation Draft, 16 November 2026). World Wide Web Consortium. https://www.w3.org/TR/webgpu/

OpenAI. (2026). *GPT-6.2 Astra* [Large language model]. https://openai.com/index/introducing-gpt-6-2-astra-sol

## AI-use disclosure {-}

This project uses generative AI tools, disclosed here following APA Style guidance on generative AI (McAdoo et al., 2025).

Claude Opus 5.5 (Anthropic, 2026), used through Claude Code, wrote the prototype code (WebGPU solver, surface-nets mesher, three.js scene, controls), transcribed the model equations from Demange et al. (2017) into `docs/model.md`, ran the experiments in a headless browser, produced the screenshots in Figures 1 to 3, and drafted the experiment notes. It also built this blog and drafted this lab note from those notes, and located and checked the references; every DOI above was checked against its Crossref or arXiv record.

GPT-6.2 Astra (OpenAI, 2026) audited the prototype against Demange et al. (2017) after the runs reported here. It identified the missing anisotropy regularisation, the ½ factor in the interface term and the unused u₀ (Section 4.5), and built a separate, not yet published timeline editor that varies Γ and u over time, with form presets and page references to Libbrecht (2019). Claude Opus 5.5 checked these findings against the source code and the paper before they were included here; details are in [`docs/review-gpt-6-2-astra.md`](https://github.com/Kuchengnom/snowfalkes/blob/main/docs/review-gpt-6-2-astra.md).

The project idea, the choice of the reference model, the research questions and all decisions on direction are the author's. The author is responsible for the published content. A full log of AI contributions is kept in [`docs/ai-use.md`](https://github.com/Kuchengnom/snowfalkes/blob/main/docs/ai-use.md).
