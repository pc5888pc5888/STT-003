import fs from 'node:fs';
import path from 'node:path';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { PublicShell } from '../src/App';
import { ArticleContent } from '../src/pages/ArticleArchive';
import { ARTICLE_INDEX, type ArticleDocument } from '../src/data/articleArchive';
import { createHash } from 'node:crypto';
import { articleReadingView, ARTICLE_READING_RULES } from '../src/data/articleReadingView';
import assert from 'node:assert/strict';
import { PublishedWorksPage } from '../src/pages/PublicationLibrary';
import { WORKS, isoDate } from '../src/data/contentRegistry';
import { PUBLICATION_PAGE_SIZE, PUBLICATION_ROUTES, publicationCanonicalPath, publicationPageCount } from '../src/data/publicationPagination';
import { STT_CANONICAL_ORIGIN } from '../src/seo';

for (const item of ARTICLE_INDEX) {
  const source = JSON.parse(fs.readFileSync(path.resolve('public/data/articles', item.id + '.json'), 'utf8')) as ArticleDocument;
  const rule = ARTICLE_READING_RULES[item.id];
  const sha256 = (text: string) => createHash('sha256').update(text).digest('hex');
  if (!rule || sha256(source.html) !== rule.sourceSha256) throw new Error('Source changed; review display edits: ' + item.id);
  const article = articleReadingView(source);
  if (sha256(article.html) !== rule.resultSha256) throw new Error('Display edits mismatch: ' + item.id);
  const file = path.resolve('dist', 'seo-' + item.path.slice(1).replaceAll('/', '-') + '.html');
  const markup = renderToString(<StaticRouter location={item.path}><PublicShell><ArticleContent article={article} /></PublicShell></StaticRouter>);
  const embedded = JSON.stringify(article).replaceAll('<', '\\u003c');
  const base = fs.readFileSync(file, 'utf8');
  if (!base.includes('<div id="root"></div>')) throw new Error('Missing static root: ' + item.id);
  fs.writeFileSync(file, base.replace('<div id="root"></div>', `<div id="root">${markup}</div><script id="stt-article-data" type="application/json">${embedded}</script>`));
}
console.log(`Rendered ${ARTICLE_INDEX.length} complete article pages with static metadata and source content.`);

// Use the same public component and registry as the browser, so every default
// archive page is readable before JavaScript and stays current on each build.
let archivePages = 0;
for (const [route, series] of Object.entries(PUBLICATION_ROUTES)) {
  const basename = 'seo-' + route.slice(1).replaceAll('/', '-');
  const template = fs.readFileSync(path.resolve('dist', basename + '.html'), 'utf8');
  assert.ok(template.includes('<div id="root"></div>'), 'Missing archive root: ' + route);
  // Preserve the existing client-rendered entry for arbitrary filters, sort
  // order and nonstandard page values; never prefill it with unrelated cards.
  fs.writeFileSync(path.resolve('dist', basename + '-client.html'), template);
  const expected = WORKS.filter(work => !series || work.series === series)
    .sort((a, b) => -((isoDate(a.date) || '').localeCompare(isoDate(b.date) || '') || a.id.localeCompare(b.id)));
  for (let page = 1; page <= publicationPageCount(route); page++) {
    const search = page > 1 ? `?page=${page}` : '';
    const markup = renderToString(<StaticRouter location={route + search}><PublicShell><PublishedWorksPage series={series} /></PublicShell></StaticRouter>);
    const visible = expected.slice((page - 1) * PUBLICATION_PAGE_SIZE, page * PUBLICATION_PAGE_SIZE);
    assert.deepEqual([...markup.matchAll(/data-work-id="([^"]+)"/g)].map(match => match[1]), visible.map(work => work.id), 'Archive page/order mismatch: ' + route + search);
    for (const work of visible) if (work.articlePath) {
      assert.ok(markup.includes(`href="${work.articlePath}"`), 'Missing readable article link: ' + work.id);
    }
    const canonical = STT_CANONICAL_ORIGIN + publicationCanonicalPath(route, search);
    const html = template.replaceAll(`"${STT_CANONICAL_ORIGIN}${route}"`, `"${canonical}"`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    const filename = basename + (page > 1 ? `-page-${page}` : '') + '.html';
    fs.writeFileSync(path.resolve('dist', filename), html);
    archivePages++;
  }
}
console.log(`Rendered ${archivePages} complete archive pages with crawlable article and pagination links.`);
