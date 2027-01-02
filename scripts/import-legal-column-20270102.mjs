import fs from 'node:fs';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { sha256 } from './import-legal-insights-20261221.mjs';

// Mechanical placement only: title, subtitle and hero move to the page header,
// image URLs resolve to registered local files. Article text is not rewritten.
export const EDITION = 'legal-column-20270102';
const ROOT = 'content/' + EDITION;
const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const write = (p, x) => fs.writeFileSync(p, JSON.stringify(x, null, 2) + '\n');

const tokens = h => h.split(/<[^>]*>/).map(t => t.trim()).filter(Boolean);

export function prepare() {
  const manifest = read(ROOT + '/manifest.json');
  const assets = read('public/data/article-assets.json');
  // Fixed template images are already registered under these local paths.
  const fixed = read('content/legal-insights-20261221/manifest.json').articles[35];
  const local = new Map(fixed.sourceImages.map(item => [item.sourceUrl, item.path]));
  // The 20261221 assets are registered at build time, so read their manifest too.
  const assetByPath = new Map([...assets, ...read('content/legal-insights-20261221/manifest.json').assets, ...read('content/legal-column-20261228/manifest.json').sharedAssets, ...manifest.sharedAssets].map(item => [item.path, item]));
  const results = manifest.articles.map(item => {
    const raw = fs.readFileSync(path.join(ROOT, item.sourceFile));
    assert.equal(sha256(raw), item.sourceSha256, item.id + ' source hash');
    const source = raw.toString('utf8');
    const css = source.match(/<style\b[^>]*>([\s\S]*?)<\/style>/)[1];
    let html = source.slice(source.indexOf('<div id="stt-legal-v2"')).trim();
    const sourceTokens = tokens(html);
    const cut = pattern => { assert.ok(pattern.test(html), item.id + ' ' + pattern); html = html.replace(pattern, ''); };
    cut(/<div class="hero-art">[\s\S]*?<\/div>/);
    cut(/<h1\b[^>]*>[\s\S]*?<\/h1>/);
    cut(/<div class="article-subtitle"[^>]*>[\s\S]*?<\/div>/);
    html = html.replace(/<main class="article-body"/, '<div class="article-body"').replace(/<\/main>/, '</div>');
    let bodyImageCount = 0;
    html = html.replace(/<img\b[^>]*>/g, tag => {
      const url = tag.match(/\bsrc="([^"]+)"/)[1];
      const src = local.get(url) || url.replace('https://stt-003.vercel.app', '');
      const asset = assetByPath.get(src);
      assert.ok(asset, 'Unregistered image: ' + url);
      bodyImageCount++;
      return tag.replace(/\bsrc="[^"]*"/, 'src="' + src + '"').replace(/\s(width|height)="[^"]*"/g, '')
        .replace(/\s*\/?>$/, ' width="' + asset.width + '" height="' + asset.height + '" loading="lazy" decoding="async" />');
    });
    const toc = [];
    html = html.replace(/<(h[23])>([\s\S]*?)<\/\1>/g, (_, tag, content) => {
      const id = item.id + '-section-' + (toc.length + 1);
      toc.push({ id, title: content.replace(/<[^>]+>/g, '').trim(), level: Number(tag.slice(1)) });
      return '<' + tag + ' id="' + id + '">' + content + '</' + tag + '>';
    });
    const removed = tokens(source.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)[0] + source.match(/<div class="article-subtitle"[^>]*>[\s\S]*?<\/div>/)[0]);
    assert.deepEqual(removed, [item.title, item.subtitle], item.id + ' title placement');
    assert.deepEqual(tokens(html), sourceTokens.filter(t => !removed.includes(t)), item.id + ' text changed');
    const abstract = html.match(/<section class="abstract">[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/)[1];
    const artwork = fixed.columnArtwork;
    const entry = {
      id: item.id, title: item.title, author: '莊鈞翔博士', date: manifest.date, category: '法律', series: 'legal',
      excerpt: abstract.replace(/<[^>]+>/g, '').trim(),
      sourceUrl: 'https://stt-003.vercel.app' + item.path, sourcePublisher: 'STT Governance｜策略智庫智慧治理', sourceRelation: 'stt', path: item.path,
      cover: item.cover, columnArtwork: artwork, collectedAt: manifest.date.replaceAll('/', '-'), publicationEdition: EDITION,
      textHash: sha256(html.replace(/<[^>]+>/g, '')), sourceHtmlHash: item.sourceSha256, bodyImageCount,
    };
    const rule = { sourceSha256: sha256(html), sourceLength: html.length, resultSha256: sha256(html), edits: [], removedTocIds: [],
      intro: { title: item.title, subtitles: [item.subtitle], subjects: [], editorialNotes: [] } };
    return { entry, document: { ...entry, html, css, toc }, rule };
  });
  return { manifest, results };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { manifest, results } = prepare();
  const index = read('public/data/article-index.json');
  const assets = read('public/data/article-assets.json');
  const rules = read('src/data/articleReadingRules.json');
  for (const asset of [...manifest.sharedAssets, ...manifest.articles.map(item => item.coverAsset)]) {
    const at = assets.findIndex(a => a.path === asset.path);
    if (at < 0) assets.push(asset); else assert.equal(assets[at].sha256, asset.sha256);
  }
  for (const { entry, document, rule } of results) {
    assert.ok(!index.some(x => x.path === entry.path && x.id !== entry.id), 'URL occupied: ' + entry.path);
    const at = index.findIndex(x => x.id === entry.id);
    if (at < 0) index.push(entry); else index[at] = entry;
    rules[entry.id] = rule;
    write('public/data/articles/' + entry.id + '.json', document);
  }
  write('public/data/article-index.json', index);
  write('public/data/article-assets.json', assets);
  // Keep the reading-rules file in its existing compact form.
  fs.writeFileSync('src/data/articleReadingRules.json', JSON.stringify(rules) + '\n');
  console.log('Legal column import: ' + results.length + ' articles upserted.');
}
