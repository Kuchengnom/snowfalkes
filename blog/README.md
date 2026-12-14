# Blog: Snowflakes Lab Notes

Entries are Markdown files in `blog/posts/`. On every push to `main` the Pages workflow renders them with `tools/build-blog.mjs` into `/blog/` on the site, in a research-paper layout (`blog/assets/paper.css`).

## New entry

1. Copy `posts/_template.md` to `posts/YYYY-MM-DD-short-title.md`. The file name becomes the URL.
2. Fill in the front matter. `title` and `date` are required. `draft: true` hides the entry from the site.
3. Put images in `img/` and link them as `../img/name.png`.
4. Preview locally:

   ```sh
   node tools/build-blog.mjs _site --drafts
   python3 -m http.server -d _site 8000
   # http://localhost:8000/blog/
   ```

Files starting with `_` are ignored.

## Conventions

| Markdown | Result |
|---|---|
| `## Heading` | Numbered section (1., 2., ...) |
| `### Heading` | Numbered subsection (1.1, 1.2, ...) |
| `## References {-}` | Unnumbered section; paragraphs get hanging indents |
| `## AI-use disclosure {-}` | Unnumbered, boxed section at the end |
| Image alone in a paragraph, `![alt](src "Title")` | APA figure: bold "Figure n", italic title, image |
| `Table: Title` line directly before a table | APA table: bold "Table n", italic title |
| Paragraph starting with `*Note.*` | Small figure or table note |
| `ε<sub>xy</sub>` | Inline HTML is allowed for subscripts and symbols |

Citations follow APA 7th edition. Write in-text citations by hand, list references alphabetically, and give DOIs as `https://doi.org/...`. Every entry ends with an AI-use disclosure; the running record is `docs/ai-use.md`.

## Other files here

1. `notes.md`: raw experiment notes (German), source material for entries.
2. `post.md`: early outline of a long-form article; not rendered.
