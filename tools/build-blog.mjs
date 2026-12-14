#!/usr/bin/env node
// Builds the research-notes blog from Markdown.
//
//   node tools/build-blog.mjs [outDir] [--drafts]
//
// Input:  blog/posts/*.md (front matter + Markdown), blog/img/*, blog/assets/*
// Output: <outDir>/blog/index.html, <outDir>/blog/<slug>/index.html,
//         <outDir>/blog/img/*, <outDir>/blog/assets/*
// Default outDir is _site. No npm install needed: marked is vendored.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, existsSync } from 'node:fs';
import { join, resolve, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from './vendor/marked/marked.esm.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const OUT = resolve(ROOT, args.find((a) => !a.startsWith('--')) ?? '_site');
const WITH_DRAFTS = args.includes('--drafts');

const SITE = {
  title: 'Snowflakes Lab Notes',
  subtitle: 'An open experiment in growing snow crystals from a physical model',
  baseUrl: 'https://kuchengnom.github.io/snowfalkes',
  repo: 'https://github.com/Kuchengnom/snowfalkes',
};

// ---------- front matter (small YAML subset) ----------
// Supports: key: value, key: "quoted", key: | (block), key: followed by "- item" lines.
function parseFrontMatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { meta: {}, body: src };
  const meta = {};
  const lines = m[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    const [, key, raw] = kv;
    if (raw === '|' || raw === '>') {
      const block = [];
      while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || lines[i + 1] === '')) block.push(lines[++i].replace(/^ {2}/, ''));
      meta[key] = raw === '|' ? block.join('\n').trim() : block.join(' ').replace(/\s+/g, ' ').trim();
    } else if (raw === '') {
      const items = [];
      while (i + 1 < lines.length && /^\s*-\s+/.test(lines[i + 1])) items.push(unquote(lines[++i].replace(/^\s*-\s+/, '')));
      meta[key] = items;
    } else {
      meta[key] = unquote(raw);
    }
  }
  return { meta, body: src.slice(m[0].length) };
}
const unquote = (s) => s.trim().replace(/^(['"])(.*)\1$/, '$2');

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

// ---------- Markdown rendering ----------
function renderBody(md) {
  let figure = 0;
  let table = 0;
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      // "## Heading {-}" renders without a section number (pandoc convention).
      heading({ tokens, depth, text }) {
        let inner = this.parser.parseInline(tokens);
        const unnumbered = /\s*\{-\}\s*$/.test(text);
        inner = inner.replace(/\s*\{-\}\s*$/, '');
        const id = slugify(inner);
        return `<h${depth} id="${id}"${unnumbered ? ' class="unnumbered"' : ''}>${inner}</h${depth}>\n`;
      },
      // A paragraph that holds only an image becomes an APA-style figure:
      // bold number, italic title (image title attribute) above, image below.
      paragraph({ tokens }) {
        const only = tokens.filter((t) => !(t.type === 'text' && !t.text.trim()));
        if (only.length === 1 && only[0].type === 'image') {
          const img = only[0];
          figure += 1;
          const title = img.title ? `<span class="fig-title">${marked.parseInline(img.title)}</span>` : '';
          return `<figure id="figure-${figure}">\n<figcaption><span class="fig-label">Figure ${figure}</span>${title}</figcaption>\n` +
            `<img src="${esc(img.href)}" alt="${esc(img.text)}" loading="lazy">\n</figure>\n`;
        }
        const html = this.parser.parseInline(tokens);
        // Paragraphs starting with *Note.* are figure/table notes.
        if (/^<em>Note\.<\/em>/.test(html)) return `<p class="note">${html}</p>\n`;
        return `<p>${html}</p>\n`;
      },
      table(token) {
        table += 1;
        const head = token.header.map((c) => `<th${c.align ? ` style="text-align:${c.align}"` : ''}>${this.parser.parseInline(c.tokens)}</th>`).join('');
        const rows = token.rows.map((r) => '<tr>' + r.map((c) => `<td${c.align ? ` style="text-align:${c.align}"` : ''}>${this.parser.parseInline(c.tokens)}</td>`).join('') + '</tr>').join('\n');
        return `<div class="table-wrap"><table>\n<thead><tr>${head}</tr></thead>\n<tbody>\n${rows}\n</tbody></table></div>\n`;
      },
    },
  });
  // Table captions: a line "Table: Title" directly before a table.
  md = md.replace(/^Table:\s*(.+)\n\n?(?=\|)/gm, (_, t) => `<p class="table-caption"><span class="fig-label">Table ${++table}</span><span class="fig-title">${marked.parseInline(t)}</span></p>\n\n`);
  table = 0;
  const html = marked.parse(md);
  return wrapSections(html);
}

// Wrap every h2 and what follows it in a <section>, classed by the heading id,
// so "References" gets hanging indents and "AI-use disclosure" its own box.
function wrapSections(html) {
  const parts = html.split(/(?=<h2[ >])/);
  return parts.map((p) => {
    const m = p.match(/^<h2 id="([^"]*)"/);
    return m ? `<section class="sec-${m[1]}">\n${p}</section>\n` : p;
  }).join('');
}

// ---------- templates ----------
function page({ title, description, body, depth, lang = 'en' }) {
  const up = depth === 0 ? './' : '../'.repeat(depth);
  return `<!doctype html>
<html lang="${esc(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="stylesheet" href="${up}assets/paper.css">
</head>
<body>
<header class="masthead">
  <a href="${up}">${esc(SITE.title)}</a>
  <nav><a href="${up}../">Project</a> · <a href="${up}../prototype/">Prototype</a> · <a href="${SITE.repo}">Source</a></nav>
</header>
${body}
<footer class="colophon">
  <p>${esc(SITE.title)}. Source and Markdown originals: <a href="${SITE.repo}/tree/main/blog/posts">blog/posts</a> in the project repository.</p>
</footer>
</body>
</html>
`;
}

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

// APA 7 reference for a blog post: Author, A. (Year, Month Day). Title. Site. URL
function apaSelfCitation(meta, url) {
  const d = new Date(meta.date + 'T00:00:00Z');
  const month = d.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' });
  const authors = (meta.authors ?? []).map((a) => {
    const parts = a.trim().split(/\s+/);
    const last = parts.pop();
    return `${last}, ${parts.map((p) => p[0] + '.').join(' ')}`;
  });
  const list = authors.length <= 1 ? authors.join('') : authors.slice(0, -1).join(', ') + ', &amp; ' + authors.at(-1);
  return `${esc(list)} (${d.getUTCFullYear()}, ${month} ${d.getUTCDate()}). <em>${esc(meta.title)}</em>. ${esc(SITE.title)}. <a href="${url}">${url}</a>`;
}

function articlePage(meta, html, slug) {
  const url = `${SITE.baseUrl}/blog/${slug}/`;
  const authors = (meta.authors ?? []).map(esc).join(', ');
  const keywords = Array.isArray(meta.keywords) ? meta.keywords : [];
  const body = `<main class="paper">
<article>
<header class="title-block">
  ${meta.type ? `<p class="kicker">${esc(meta.type)}</p>` : ''}
  <h1>${esc(meta.title)}</h1>
  ${meta.subtitle ? `<p class="subtitle">${esc(meta.subtitle)}</p>` : ''}
  <p class="byline">${authors}</p>
  <p class="dateline"><time datetime="${esc(meta.date)}">${formatDate(meta.date)}</time>${meta.status ? ` · ${esc(meta.status)}` : ''}</p>
</header>
${meta.abstract ? `<section class="abstract"><h2 class="unnumbered">Abstract</h2>${new Marked().parse(meta.abstract)}${keywords.length ? `<p class="keywords"><em>Keywords:</em> ${keywords.map(esc).join(', ')}</p>` : ''}</section>` : ''}
<div class="body">
${html}
</div>
<aside class="cite"><h2 class="unnumbered">Cite this entry</h2><p>${apaSelfCitation(meta, url)}</p></aside>
</article>
</main>`;
  return page({ title: `${meta.title} · ${SITE.title}`, description: meta.description ?? meta.title, body, depth: 1, lang: meta.lang });
}

function indexPage(posts) {
  const items = posts.map(({ meta, slug }) => `<li>
  <p class="toc-date"><time datetime="${esc(meta.date)}">${formatDate(meta.date)}</time>${meta.type ? ` · ${esc(meta.type)}` : ''}</p>
  <h2><a href="./${slug}/">${esc(meta.title)}</a></h2>
  <p class="toc-authors">${(meta.authors ?? []).map(esc).join(', ')}</p>
  ${meta.description ? `<p class="toc-abstract">${esc(meta.description)}</p>` : ''}
</li>`).join('\n');
  const body = `<main class="paper">
<header class="title-block">
  <h1>${esc(SITE.title)}</h1>
  <p class="subtitle">${esc(SITE.subtitle)}</p>
</header>
<ol class="toc" reversed>
${items}
</ol>
</main>`;
  return page({ title: SITE.title, description: SITE.subtitle, body, depth: 0 });
}

// ---------- build ----------
const postsDir = join(ROOT, 'blog/posts');
const outBlog = join(OUT, 'blog');
mkdirSync(outBlog, { recursive: true });

const posts = readdirSync(postsDir)
  .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  .map((f) => {
    const { meta, body } = parseFrontMatter(readFileSync(join(postsDir, f), 'utf8'));
    const slug = meta.slug ?? basename(f, '.md');
    for (const k of ['title', 'date']) if (!meta[k]) throw new Error(`${f}: front matter needs "${k}"`);
    return { meta, body, slug };
  })
  .filter((p) => WITH_DRAFTS || String(p.meta.draft) !== 'true')
  .sort((a, b) => b.meta.date.localeCompare(a.meta.date));

for (const p of posts) {
  const dir = join(outBlog, p.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), articlePage(p.meta, renderBody(p.body), p.slug));
}
writeFileSync(join(outBlog, 'index.html'), indexPage(posts));
for (const d of ['img', 'assets']) {
  const src = join(ROOT, 'blog', d);
  if (existsSync(src)) cpSync(src, join(outBlog, d), { recursive: true });
}
console.log(`blog: ${posts.length} entr${posts.length === 1 ? 'y' : 'ies'} -> ${outBlog}`);
