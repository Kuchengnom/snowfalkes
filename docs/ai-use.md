# AI use log

Record of generative AI contributions to this repository, kept for the AI-use disclosures in blog entries. Reference format follows APA Style guidance on generative AI (McAdoo, Denneny & Lee, 2025, https://apastyle.apa.org/blog/cite-generative-ai-references).

| Date | Tool | Contribution | Evidence |
|---|---|---|---|
| 2026-12-12 | Claude Opus 5.5 (Anthropic), Claude Code | Repository scaffold, GitHub Pages workflow, experiment log and blog outline | Commits `56f993b`, `1448673` (author "Claude", trailer `Co-Authored-By: Claude Opus 5.5`), PR #1 |
| 2026-12-12 | Claude Opus 5.5 (Anthropic), Claude Code | Prototype v0: WebGPU solver, surface nets, three.js scene, controls; `docs/model.md`; experiment notes and screenshots in `blog/` | Commit `f235535`, PR #1 |
| 2026-12-13 | Claude Opus 5.5 (Anthropic), Claude Code | Blog generator (`tools/build-blog.mjs`), paper stylesheet, lab note 1, this log | This branch |

## OpenAI GPT-6.2 Astra

Status on 2026-12-13: **not found in this repository.**

Checked:

1. All branches (`main`, `claude/repo-setup`) and all commits: every commit is authored by "Claude" or is the merge of PR #1 by the repository owner. No commit message, author or trailer names OpenAI, Astra, GPT or Codex.
2. All pull requests: only PR #1 exists.
3. Full-text search of the repository and the project's shared files for "astra": no match.
4. The prototype files in the shared project folder are byte-identical to `prototype/` on `main`.

The model exists: OpenAI released GPT-6.2 Astra together with GPT-6.2 Sol, available in ChatGPT, Codex and the API (https://openai.com/index/introducing-gpt-6-2-astra-sol). If work done with it lives outside this repository (for example uncommitted changes in a local clone), add a row above with the evidence, and add this reference and a paragraph to the disclosure of every affected blog entry:

> OpenAI. (2026). *GPT-6.2 Astra* [Large language model]. https://openai.com/index/introducing-gpt-6-2-astra-sol

## How to disclose in a blog entry

1. End the entry with a section `## AI-use disclosure {-}`.
2. Name each tool with model and version, the company, and what it did in this entry.
3. State what the human author did and that the author takes responsibility.
4. Add each tool to `## References {-}` in the form `Company. (Year). *Model* [Large language model]. URL`.
