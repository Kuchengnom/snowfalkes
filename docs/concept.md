---
title: Snowflakes. Time as Material
subtitle: An artist statement and concept for snow crystals grown on a blockchain
type: Concept note (draft)
authors:
  - Sebastian Haase
date: 2026-12-13
lang: en
status: draft for discussion; the data mapping and the chain are not fixed
---

# Snowflakes. Time as Material

*Concept note, draft of 2026-12-13.*

## Abstract

Snowflakes is a digital art and design practice in which snow crystals are grown, not drawn. Each crystal is the output of a physical growth model, the three-dimensional phase-field model of Demange et al. (2017), driven by conditions read from a blockchain. The work treats time as its primary material. A real snow crystal is a record of the air it fell through: temperature decides between plate and column, supersaturation decides how far the edges branch, and the duration of growth decides its size (Libbrecht, 2005; Nakaya, 1954). Snowflakes transfers this relation to a ledger whose own purpose is to order events in time (Haber & Stornetta, 1991; Nakamoto, 2008). The smart contract does not store a finished picture. It stores the growth: the sequence of conditions and the checkpoints of a crystal as it forms over days or weeks of chain time. The record of the process is part of the work, by intention of the artist, and is kept permanently on-chain.

## 1. Artist statement

A snowflake is a short history written in ice. Every arm carries the conditions it met on the way down, layer by layer, and no two crystals meet the same air. The shape is the trace of a duration.

In this project the air is replaced by a blockchain. Transactions, prices and the pace of the chain become humidity, temperature and time for a crystal that grows inside a simulation. The crystal does not appear at the moment of minting. It is seeded, and then it grows, one step for each interval of chain time, until the vapour around it is spent and it freezes into its final form.

The interest of the work lies less in the finished object than in that interval. Generative art usually hides its process: a seed goes in, an image comes out, and the time in between is a technical detail. Here the time in between is the subject. The contract writes down each step of growth as it happens, so that the crystal carries a verifiable account of how and when it became what it is. Anyone can replay that account and watch the same crystal grow again, step by step, from the same conditions.

Slowness is a quality in this practice, not a defect. In the laboratory, crystals grown slowly at low supersaturation tend to be cleaner and more regular. In Snowflakes, a crystal that grows under calm conditions, with low fees and long intervals, is meant to become the more refined one. Patience is written into the material.

## 2. Conceptual framing

### 2.1 Three kinds of time

The work layers three clocks on each other:

1. **Physical time.** The simulation time t of the phase-field model, measured in model units and advanced in discrete steps Δt (Demange et al., 2017). It decides what shape the ice takes.
2. **Chain time.** The ordering of blocks or slots on the ledger. On Solana, this order is itself produced by a verifiable sequence of computation that proves that time has passed between two events, called Proof of History (Yakovenko, n.d.). Chain time decides *when* a growth step is allowed to happen.
3. **Lived time.** The days or weeks during which a collector, the artist or the public watches a crystal grow. It decides how the work is experienced.

The concept couples the first two clocks by rule and leaves the third open. Each block interval that the contract accepts advances the crystal by a fixed amount of physical time. The crystal therefore cannot be rushed. A finished crystal is evidence that a certain stretch of chain time has passed, in the same way that a natural crystal is evidence of a certain stretch of weather.

### 2.2 The process is the work

Sol LeWitt (1967) described conceptual art as a practice in which "the idea becomes a machine that makes the art" and argued that, once an idea is made visible, "all the steps in the process are of importance." Snowflakes takes the second sentence literally. The steps are not documentation that sits beside the work; they are stored with the token and define it. Two crystals with the same final shape but a different history are different works.

### 2.3 Systems rather than objects

Jack Burnham (1968) observed a shift in art from the making of objects towards the design of systems and their relations with an environment. Snowflakes is designed in this sense: the artist sets up the growth model, the mapping from chain data to physical conditions, and the rules of the contract. The individual crystal results from that system meeting an environment that the artist does not control, namely the activity of a public ledger. This fits Galanter's (2003) definition of generative art as a practice "where the artist uses a system ... which is set into motion with some degree of autonomy contributing to or resulting in a completed work of art."

### 2.4 Mining as procedural design

The working phrase of the project is "mining as procedural design". Blockchains turn computation, stake or fees into an agreed sequence of time. Snowflakes reads that sequence as a climate. The ledger is not used as a certificate attached to an image made elsewhere; it is the weather in which the image is made.

## 3. Precedents

The concept draws on art that makes time and process visible, and on blockchain art that runs its generator on-chain. The list is ordered by the aspect it contributes.

1. **Condensation as a work in progress.** Hans Haacke's *Condensation Cube* (1963–1965) is a sealed acrylic cube with distilled water in which condensation forms and runs down the walls as light and temperature in the room change. The Museum of Contemporary Art, Los Angeles describes it as "a work in the present tense" (Haacke, 1963–1965). It is the closest physical precedent: water vapour, environmental conditions and an artwork that is never finished while it exists. Snowflakes adds a defined end (the crystal freezes) and a public record of every state on the way.
2. **Time as the measure of a life's work.** Roman Opałka painted consecutive numbers from 1965 until his death, each canvas a *Détail* of one work titled *OPALKA 1965/1 – ∞*; from the millionth number on, he lightened each background by one percent (Opałka, n.d.). The work makes elapsed time accumulate visibly and irreversibly. Snowflakes shares the idea that a sequence, not a single image, is the work.
3. **The idea as a machine.** LeWitt (1967) separated the plan of a work from its execution and gave the intervening steps equal standing (see 2.2).
4. **Systems aesthetics.** Burnham (1968) supplies the vocabulary of art as a designed system in exchange with its environment (see 2.3).
5. **Generative art.** Galanter (2003) supplies the working definition of generative art used here (see 2.3).
6. **Time-stamping as the origin of blockchains.** Haber and Stornetta (1991) proposed linking documents into a chain of hashes so that their order in time cannot be changed afterwards. Nakamoto (2008) built Bitcoin on a "timestamp server" in this tradition. Snowflakes uses the ledger for exactly this original purpose: to fix the order and the time of the growth steps.
7. **The first NFT.** Kevin McCoy's *Quantum* was minted on the Namecoin blockchain on 3 May 2014 and is widely cited as the first NFT (Sotheby's, 2021). It established the idea of registering a generative digital image on a ledger.
8. **Generator inside the contract.** Larva Labs' *Autoglyphs* (2019) put the generating algorithm into the Ethereum smart contract itself, so that "the art is inside the contract" (Larva Labs, n.d.).
9. **Script on-chain, seed at mint.** Art Blocks stores each project's script on-chain and injects a token hash, created at mint, into the script to produce a deterministic output (Art Blocks, n.d.). Erick Calderon's *Chromie Squiggle* (2020), the platform's first project, is now held by the Museum of Modern Art (Calderon, 2020).
10. **Snowflakes from a hash.** w1nt3r's *Snowflake* (2021) on fxhash, Tezos, grows a snowflake with a cellular automaton in which the token hash decides which molecules freeze and which melt (Raster, n.d.). It is the closest prior art in subject matter.

### 3.1 Position

Against these precedents, the concept differs in four points. The claims are based on the sources above and a limited search; a systematic survey of NFT projects has not been made.

1. **Physical model, not a rule set.** The crystals come from a published phase-field model with parameters that have a physical reading (Demange et al., 2017), not from a cellular automaton or a drawing algorithm.
2. **Growth over chain time, not at the moment of mint.** In Art Blocks and in w1nt3r's *Snowflake*, the output is fixed by one hash at mint. In Snowflakes, the mint only places the seed; the shape depends on conditions met over many later blocks.
3. **The record of the process is the token.** The contract stores the growth history (inputs per step and checkpoints of the state), not a finished image. The image is a rendering of that history.
4. **Slowness as an aesthetic value.** Calm conditions and long intervals are meant to yield the more refined crystals, mirroring slow, low-supersaturation growth in the laboratory (Libbrecht, 2005).

## 4. How the contract records the creation process

This section is a sketch. The mapping from chain data to model parameters is still open (see the project roadmap), and the chain is not fixed; Solana is the default assumption.

### 4.1 Life cycle of a crystal

1. **Seed.** Minting creates a token with a seed: the initial ice nucleus and the starting conditions, derived from the mint transaction. Nothing has grown yet.
2. **Growth epochs.** The contract divides chain time into epochs of a fixed length (for example a fixed number of slots or blocks). For each epoch, one growth step may be committed. A step reads the conditions of that epoch from chain data and records them.
3. **Conditions per epoch.** Following the laboratory analogy, the working mapping is:
   1. activity (transactions in the epoch) to supersaturation u₀, the humidity;
   2. price movement of the coin to the growth anisotropy Γ, the temperature proxy that switches between plates and columns;
   3. fee level and interval length to the time allotted for growth, so that low fees and long intervals mean slow, careful growth.
4. **Freeze.** When the vapour budget of the simulation is spent, or after a fixed number of epochs, the contract marks the crystal as frozen. No further steps are accepted. The final shape is now fixed for good.

### 4.2 What is stored on-chain

A full three-dimensional field cannot be stored on-chain at reasonable cost, and it does not need to be. The record consists of:

1. the seed and the version of the growth model (a hash of the solver code and its parameters);
2. for each epoch: the epoch number, the conditions read (u₀, Γ, time budget) and the slot or block in which the step was committed;
3. for each epoch, or every few epochs: a checkpoint hash of the simulation state after the step;
4. the freeze event.

From this record, anyone can replay the growth with the published solver and check each checkpoint against the hash. The rendering (three.js viewer, GLB, SVG and PNG exports) is derived from the record and can be regenerated at any time. The token therefore holds a verifiable history of creation, and the image is one reading of it.

### 4.3 Requirement: exact reproducibility

Checkpoint hashes only work if every replay produces bit-identical states. Lab note 1 found that the browser solver may diverge across GPUs over thousands of steps (see the blog). The contract design therefore requires a reference implementation with deterministic arithmetic (for example fixed-point or a pinned CPU build) whose output defines the hashes, with the WebGPU viewer as a fast preview that need not be exact.

## 5. Open questions

1. Who commits a growth step: the collector, the artist, anyone (with a small reward), or an automated keeper? This decides whether tending the crystal is itself part of the practice.
2. What happens to epochs in which no step is committed: does the crystal pause, or does missing care leave a visible trace?
3. Which data sources are reliable per chain (transaction counts and fees on Solana or Nano; price via an oracle or derived from on-chain markets)?
4. How long should a crystal grow: days, weeks, or one season?
5. Should crystals of one season share a common climate, so that they form a related set, as snow from one storm does?

## References

Art Blocks. (n.d.). *NFT metadata storage at Art Blocks*. Retrieved December 13, 2026, from https://docs.artblocks.io/protocol/on-chain-storage/

Burnham, J. (1968). Systems esthetics. *Artforum, 7*(1), 30–35.

Calderon, E. (2020). *Chromie Squiggle #9681* [On-chain generative code, Ethereum]. The Museum of Modern Art, New York. https://www.moma.org/collection/works/503617

Demange, G., Zapolsky, H., Patte, R., & Brunel, M. (2017). A phase field model for snow crystal growth in three dimensions. *npj Computational Materials, 3*, Article 15. https://doi.org/10.1038/s41524-017-0015-1

Galanter, P. (2003). What is generative art? Complexity theory as a context for art theory. In C. Soddu (Ed.), *Proceedings of the 6th Generative Art Conference (GA2003)*. Generative Design Lab, Politecnico di Milano. https://www.mat.ucsb.edu/~g.legrady/academic/courses/21s255/r/galanter.pdf

Haacke, H. (1963–1965). *Condensation cube* [Clear acrylic plastic and distilled water]. The Museum of Contemporary Art, Los Angeles. https://www.moca.org/artworks/condensation-cube

Haber, S., & Stornetta, W. S. (1991). How to time-stamp a digital document. *Journal of Cryptology, 3*(2), 99–111. https://doi.org/10.1007/BF00196791

Larva Labs. (n.d.). *Autoglyphs*. Retrieved December 13, 2026, from https://www.larvalabs.com/autoglyphs

LeWitt, S. (1967). Paragraphs on conceptual art. *Artforum, 5*(10), 79–84.

Libbrecht, K. G. (2005). The physics of snow crystals. *Reports on Progress in Physics, 68*(4), 855–895. https://doi.org/10.1088/0034-4885/68/4/R03

Nakamoto, S. (2008). *Bitcoin: A peer-to-peer electronic cash system*. https://bitcoin.org/bitcoin.pdf

Nakaya, U. (1954). *Snow crystals: Natural and artificial*. Harvard University Press. https://doi.org/10.4159/harvard.9780674182769

Opałka, R. (n.d.). *OPALKA 1965/1 – ∞, Détail 4988006–5006015* [Painting]. The Metropolitan Museum of Art, New York. https://www.metmuseum.org/art/collection/search/666093

Raster. (n.d.). *Snowflake by w1nt3r*. Retrieved December 13, 2026, from https://www.raster.art/artwork/snowflake-by-w1nt3r/about

Sotheby's. (2021). *Kevin McCoy, Quantum* [Lot 2, Natively Digital: A Curated NFT Sale]. https://www.sothebys.com/en/buy/auction/2021/natively-digital-a-curated-nft-sale-2/quantum

Yakovenko, A. (n.d.). *Solana: A new architecture for a high performance blockchain* (Version 0.8.13) [White paper]. https://solana.com/solana-whitepaper.pdf

## AI-use disclosure

Claude Opus 5.5 (Anthropic), used through Claude Code, drafted this concept note from the author's brief (time manifested in the artistic process; the smart contract permanently recording the creation process as part of the artist's vision), searched for precedents and checked each reference against its source page. Page numbers for the direct quotations from LeWitt (1967) and Galanter (2003) are not yet given, because only reprints were available; they must be added from the original publications before this text is published. The concept, its direction and all decisions are the author's; the author is responsible for the content.
