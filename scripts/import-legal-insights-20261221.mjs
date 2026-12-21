import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

// The supplied publication is the authority. This importer performs mechanical
// placement and local asset resolution only; it does not rewrite article text.
export const EDITION = 'legal-insights-20261221';
export const PACKAGE_PATH = 'content/' + EDITION;
export const SOURCE_ARCHIVE_SHA256 = '787c6f731ba787e4d72ab0bedbc251f490f9d2beccdb096dbe9d75744ad22f4e';
export const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const jsonHash = value => sha256(JSON.stringify(value));
const readJson = filename => JSON.parse(fs.readFileSync(filename, 'utf8'));
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const SAFE_TAGS = new Set(['div', 'section', 'img', 'span', 'p', 'h2', 'h3', 'aside', 'a', 'strong', 'table', 'tbody', 'tr', 'td', 'ul', 'li', 'br', 'th']);
const SAFE_ATTRIBUTES = new Set(['id', 'class', 'aria-hidden', 'aria-label', 'data-stt-field', 'alt', 'src', 'width', 'height', 'loading', 'decoding', 'href', 'rel', 'style', 'target', 'data-link', 'role']);
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', bull: '\u2022', mdash: '\u2014', copy: '\u00a9' };

export function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, name) => {
    if (name.startsWith('#x') || name.startsWith('#X')) return String.fromCodePoint(parseInt(name.slice(2), 16));
    if (name.startsWith('#')) return String.fromCodePoint(parseInt(name.slice(1), 10));
    assert.ok(Object.hasOwn(ENTITIES, name), 'Unregistered source entity: ' + entity);
    return ENTITIES[name];
  });
}

function attributes(tag) {
  const source = tag.replace(/^<\/?[\w:-]+\b/, '').replace(/\/?>$/, '');
  const result = {};
  for (const match of source.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    const key = match[1].toLowerCase();
    assert.ok(/^[a-z_:][a-z0-9_:.-]*$/i.test(key), 'Invalid attribute name');
    assert.ok(!Object.hasOwn(result, key), 'Duplicate source attribute: ' + key);
    result[key] = match[2] ?? match[3] ?? match[4] ?? '';
  }
  return result;
}

function tags(html) {
  assert.ok(!/<!--|<!doctype|<\?/i.test(html), 'Unexpected source declaration');
  return Array.from(html.matchAll(/<\/?([A-Za-z][A-Za-z0-9:-]*)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/g), match => {
    const raw = match[0], name = match[1].toLowerCase();
    const closing = raw.startsWith('</');
    return { raw, name, closing, start: match.index, end: match.index + raw.length, void: VOID_TAGS.has(name) || raw.endsWith('/>'), attributes: closing ? {} : attributes(raw) };
  });
}

function element(html, predicate, label) {
  const tokens = tags(html);
  const matches = tokens.filter(token => !token.closing && predicate(token));
  assert.equal(matches.length, 1, 'Expected one ' + label);
  const opening = matches[0];
  assert.ok(!opening.void, 'Expected nonvoid ' + label);
  let depth = 0;
  for (const token of tokens) {
    if (token.start < opening.start || token.name !== opening.name) continue;
    if (!token.closing && !token.void) depth++;
    if (token.closing) depth--;
    if (depth === 0) return { start: opening.start, end: token.end, innerStart: opening.end, innerEnd: token.start, opening, closing: token, outer: html.slice(opening.start, token.end), inner: html.slice(opening.end, token.start) };
  }
  throw new Error('Unclosed source ' + label);
}

function byClass(html, className) {
  return element(html, token => (token.attributes.class || '').split(/\s+/).includes(className), '.' + className);
}

export function textNodes(html) {
  const result = [];
  let cursor = 0;
  for (const token of tags(html)) {
    result.push(decodeEntities(html.slice(cursor, token.start)));
    cursor = token.end;
  }
  result.push(decodeEntities(html.slice(cursor)));
  return result;
}

export const visibleTextTokens = html => textNodes(html).map(text => text.trim()).filter(Boolean);
const textContent = html => textNodes(html).join('');
const plainText = html => textContent(html).replace(/\s+/gu, ' ').trim();

function countTags(html) {
  const result = {};
  for (const tag of tags(html)) if (!tag.closing) result[tag.name] = (result[tag.name] || 0) + 1;
  return result;
}

export function imageDimensions(data) {
  if (data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return [data.readUInt32BE(16), data.readUInt32BE(20)];
  if (data[0] === 255 && data[1] === 216) {
    let i = 2;
    while (i + 9 < data.length) {
      if (data[i++] !== 255) continue;
      let marker = data[i++];
      while (marker === 255) marker = data[i++];
      if ([192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207].includes(marker)) return [data.readUInt16BE(i + 5), data.readUInt16BE(i + 3)];
      if (marker === 216 || marker === 217 || (marker >= 208 && marker <= 215)) continue;
      i += data.readUInt16BE(i);
    }
  }
  if (data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') {
    const type = data.toString('ascii', 12, 16);
    if (type === 'VP8X') return [1 + data.readUIntLE(24, 3), 1 + data.readUIntLE(27, 3)];
    if (type === 'VP8 ') return [data.readUInt16LE(26) & 16383, data.readUInt16LE(28) & 16383];
    if (type === 'VP8L') { const value = data.readUInt32LE(21); return [(value & 16383) + 1, ((value >>> 14) & 16383) + 1]; }
  }
  throw new Error('Unsupported or invalid source image format');
}

function assertSafeMarkup(html, approvedImagePaths) {
  assert.ok(!/\son\w+\s*=|javascript\s*:|vbscript\s*:|data\s*:/i.test(html), 'Active source markup is forbidden');
  const stack = [];
  for (const token of tags(html)) {
    assert.ok(SAFE_TAGS.has(token.name), 'Unregistered article tag: ' + token.name);
    if (token.closing) { assert.equal(stack.pop(), token.name, 'Unbalanced article markup'); continue; }
    for (const [name, value] of Object.entries(token.attributes)) {
      assert.ok(SAFE_ATTRIBUTES.has(name), 'Unregistered article attribute: ' + name);
      assert.ok(!/^on/i.test(name), 'Event attribute is forbidden');
      if (name === 'style') assert.ok(!/url\s*\(|expression\s*\(|@import|behavior\s*:/i.test(value), 'Active inline CSS is forbidden');
      if (name === 'href') assert.ok(/^(?:https:\/\/|mailto:|tel:|#|\/)/i.test(decodeEntities(value)), 'Unexpected link protocol');
    }
    if (token.name === 'img') {
      assert.ok(approvedImagePaths.has(token.attributes.src), 'Unregistered body image');
      assert.ok(token.attributes.alt, 'Missing source image alternative text');
      assert.ok(Number(token.attributes.width) > 0 && Number(token.attributes.height) > 0, 'Missing image dimensions');
    }
    if (!token.void) stack.push(token.name);
  }
  assert.equal(stack.length, 0, 'Unclosed article markup');
}

export function readPublicationPackage(repositoryRoot = process.cwd(), { verifyAssets = true } = {}) {
  const manifest = readJson(path.join(repositoryRoot, PACKAGE_PATH, 'manifest.json'));
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.edition, EDITION);
  assert.equal(manifest.modifiedAt, '2026-12-21');
  assert.equal(manifest.sourceArchive.filename, 'STT_36_new_layout (1)(1).zip');
  assert.equal(manifest.sourceArchive.sha256, SOURCE_ARCHIVE_SHA256, 'The latest user-selected source archive is required');
  assert.equal(manifest.sourceArchive.bytes, 975447);
  assert.equal(manifest.supplementarySources.length, 3);
  for (const item of manifest.supplementarySources) {
    assert.ok(/^supporting\/source-0[1-3]\.csv$/.test(item.sourceFile));
    const bytes = fs.readFileSync(path.join(repositoryRoot, PACKAGE_PATH, item.sourceFile));
    assert.equal(bytes.length, item.bytes, 'Supplied reference-table byte count');
    assert.equal(sha256(bytes), item.sha256, 'Supplied reference-table hash');
  }
  assert.equal(manifest.articles.length, 36);
  assert.deepEqual(manifest.articles.map(item => item.n), Array.from({ length: 36 }, (_, i) => i + 1));
  assert.equal(new Set(manifest.assets.map(item => item.path)).size, manifest.assets.length);
  // The selected revision links to 43 existing historical images. Retain their
  // original registry records and source URLs; only their local paths are used
  // by the supplied HTML. The immutable baseline is their authority.
  const baselineBytes = fs.readFileSync(path.join(repositoryRoot, PACKAGE_PATH, 'preserved-baseline.json'));
  assert.equal(sha256(baselineBytes), '4e8ce052d8a906d7b925c13aa4015e5a35c05f166090a705fa84f99d1800cdae', 'Publication preservation baseline changed');
  const baseline = JSON.parse(baselineBytes.toString('utf8'));
  const historicalAssets = new Map(baseline.originalAssets.map(item => [item.path, item]));
  assert.equal(manifest.referencedAssets.length, 43);
  assert.equal(new Set(manifest.referencedAssets.map(item => item.path)).size, 43);
  for (const asset of manifest.referencedAssets) {
    assert.deepEqual(asset, historicalAssets.get(asset.path), 'Referenced image differs from the approved historical record: ' + asset.path);
    assert.ok(!manifest.assets.some(item => item.path === asset.path), 'Historical image must not be re-registered as a new upload');
    // Clean builds fetch historical files after this importer. Existing local
    // files must already match; the post-fetch archive gate checks every file.
    const filename = path.join(repositoryRoot, 'public', asset.path);
    if (verifyAssets && fs.existsSync(filename)) {
      const bytes = fs.readFileSync(filename);
      assert.equal(bytes.length, asset.bytes, asset.path + ' historical byte count');
      assert.equal(sha256(bytes), asset.sha256, asset.path + ' historical hash');
      assert.deepEqual(imageDimensions(bytes), [asset.width, asset.height], asset.path + ' historical dimensions');
    }
  }
  const assets = new Map([...manifest.assets, ...manifest.referencedAssets].map(item => [item.path, item]));
  for (const asset of manifest.assets) {
    assert.ok(/^\/article-images\/[a-f0-9]{16}\.(?:png|jpg|jpeg|webp)$/.test(asset.path));
    assert.ok(path.basename(asset.path).startsWith(asset.sha256.slice(0, 16) + '.'));
    assert.equal(asset.publicationEdition, EDITION);
    assert.equal(asset.originalUpload, true);
    if (verifyAssets) {
      const bytes = fs.readFileSync(path.join(repositoryRoot, 'public', asset.path));
      assert.equal(bytes.length, asset.bytes, asset.path + ' byte count');
      assert.equal(sha256(bytes), asset.sha256, asset.path + ' hash');
      assert.deepEqual(imageDimensions(bytes), [asset.width, asset.height], asset.path + ' dimensions');
    }
  }
  for (const item of manifest.articles) {
    const expectedId = item.n <= 12 ? 'legal-ai-20261214-' + String(item.n).padStart(2, '0') : item.n <= 24 ? 'legal-ai-20261218-' + String(item.n - 12).padStart(2, '0') : 'legal-insights-20261221-' + item.n;
    assert.equal(item.id, expectedId);
    assert.equal(item.path, '/columns/articles/' + String(item.n + 9).padStart(6, '0'));
    assert.equal(item.sourceFile, 'source/' + String(item.n).padStart(2, '0') + '.html');
    assert.equal(item.date, item.n <= 12 ? '2026/12/14' : item.n <= 24 ? '2026/12/18' : '2026/12/21');
    assert.equal(item.modifiedAt, manifest.modifiedAt);
    for (const image of [item.cover, item.columnArtwork]) {
      const asset = assets.get(image.src); assert.ok(asset, 'Missing edition asset');
      assert.deepEqual([image.width, image.height], [asset.width, asset.height]);
    }
    assert.equal(item.sourceImages.length, 12);
    for (const sourceImage of item.sourceImages) {
      const asset = assets.get(sourceImage.path); assert.ok(asset, 'Missing source image asset');
      assert.equal(asset.sha256, sourceImage.sha256);
      const originalUrl = historicalAssets.has(asset.path) ? 'https://stt-003.vercel.app' + asset.path : asset.source.originalUrl;
      assert.equal(originalUrl, sourceImage.sourceUrl);
      assert.deepEqual([sourceImage.bytes, sourceImage.width, sourceImage.height], [asset.bytes, asset.width, asset.height]);
    }
  }
  return manifest;
}

export function deriveArticle(sourceBuffer, approved, manifest) {
  const bytes = Buffer.isBuffer(sourceBuffer) ? sourceBuffer : Buffer.from(sourceBuffer, 'utf8');
  assert.equal(bytes.length, approved.sourceBytes, approved.id + ' source byte count');
  assert.equal(sha256(bytes), approved.sourceSha256, approved.id + ' source hash');
  const raw = bytes.toString('utf8'); assert.ok(Buffer.from(raw, 'utf8').equals(bytes), 'Source is not valid UTF-8');
  const styles = [...raw.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)];
  assert.equal(styles.length, 1, 'Expected one scoped source stylesheet');
  const css = styles[0][1];
  assert.ok(!/@import|url\s*\(|expression\s*\(|javascript\s*:|behavior\s*:/i.test(css), 'Active or remote CSS is forbidden');
  for (const match of css.matchAll(/([^{}]+)\{/g)) {
    const selector = match[1].replace(/\/\*[\s\S]*?\*\//g, '').trim();
    assert.ok(selector.startsWith('#stt-legal-v2') || selector.startsWith('@media'), 'Unscoped source CSS');
  }
  const sourceRoot = element(raw, token => token.name === 'div' && token.attributes.id === 'stt-legal-v2', '#stt-legal-v2');
  const outsideRoot = (raw.slice(0, sourceRoot.start) + raw.slice(sourceRoot.end)).replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<meta\b[^>]*\/?>/gi, '').trim();
  assert.equal(outsideRoot, '', 'Unexpected source content outside the publication root');
  const originalHtml = sourceRoot.outer;
  const title = element(originalHtml, token => token.name === 'h1', 'article title');
  const subtitle = byClass(originalHtml, 'article-subtitle');
  const hero = byClass(originalHtml, 'hero-art');
  assert.deepEqual(visibleTextTokens(title.inner), [approved.title]);
  assert.deepEqual(visibleTextTokens(subtitle.inner), [approved.subtitle]);
  assert.deepEqual(visibleTextTokens(hero.inner), []);
  assert.equal(countTags(hero.inner).img, 1);
  const originalCounts = countTags(originalHtml);
  assert.equal(originalCounts.img, approved.sourceImages.length); assert.equal(originalCounts.h1, 1); assert.equal(originalCounts.main, 1);
  assert.equal(originalCounts.svg || 0, 0, 'New SVG markup requires explicit source review');
  for (const block of approved.sourceBlocks) {
    const sourceBlock = byClass(originalHtml, block.class.split(/\s+/)[0]);
    const text = textContent(sourceBlock.inner);
    assert.equal(Array.from(text).length, block.textCharacters, 'Source section text length: ' + block.class);
    assert.equal(sha256(text), block.textSha256, 'Source section text hash: ' + block.class);
  }
  let html = originalHtml;
  for (const item of [title, subtitle, hero].sort((a, b) => b.start - a.start)) html = html.slice(0, item.start) + html.slice(item.end);
  const main = element(html, token => token.name === 'main' && token.attributes.class === 'article-body', 'article body');
  html = html.slice(0, main.start) + main.outer.replace(/^<main\b/, '<div').replace(/<\/main>$/, '</div>') + html.slice(main.end);
  const bodyImages = new Map(approved.sourceImages.filter(image => image.renderedInBody).map(image => [image.sourceUrl, image]));
  const resolvedSources = [];
  html = html.replace(/<img\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/g, tag => {
    const attrs = attributes(tag), asset = bodyImages.get(decodeEntities(attrs.src));
    assert.ok(asset, 'Unregistered original image URL: ' + attrs.src);
    assert.equal(decodeEntities(attrs.alt), asset.alt, 'Source image alt text changed');
    const hasDimensions = Object.hasOwn(attrs, 'width') || Object.hasOwn(attrs, 'height');
    if (hasDimensions) assert.deepEqual([Number(attrs.width), Number(attrs.height)], [asset.width, asset.height], 'Explicit source image dimensions must match the original image');
    resolvedSources.push(asset.sourceUrl);
    const dimensions = hasDimensions ? '' : ' width="' + asset.width + '" height="' + asset.height + '"';
    assert.ok(!Object.hasOwn(attrs, 'loading') && !Object.hasOwn(attrs, 'decoding'), 'Unexpected source image loading policy');
    return tag.replace(/\bsrc="[^"]*"/, 'src="' + asset.path + '"').replace(/\s*\/?>$/, dimensions + ' loading="lazy" decoding="async" />');
  });
  assert.deepEqual(resolvedSources, approved.sourceImages.filter(image => image.renderedInBody).map(image => image.sourceUrl));
  const toc = [];
  html = html.replace(/<(h[23])>([\s\S]*?)<\/\1>/g, (_, tag, content) => {
    const id = approved.id + '-section-' + (toc.length + 1);
    toc.push({ id, title: plainText(content), level: Number(tag.slice(1)) });
    return '<' + tag + ' id="' + id + '">' + content + '</' + tag + '>';
  });
  const finalCounts = countTags(html);
  for (const tag of ['section', 'table', 'tbody', 'tr', 'td', 'th', 'a', 'p', 'h2', 'h3', 'svg']) assert.equal(finalCounts[tag] || 0, originalCounts[tag] || 0, 'Preserved source ' + tag + ' count');
  assert.equal(finalCounts.img, approved.sourceImages.filter(image => image.renderedInBody).length); assert.equal(finalCounts.h1 || 0, 0); assert.equal(finalCounts.main || 0, 0);
  const sourceTokens = visibleTextTokens(originalHtml);
  const renderedTokens = [approved.title, approved.subtitle, ...visibleTextTokens(html)];
  assert.deepEqual(renderedTokens, sourceTokens, 'Title/subtitle placement must preserve every source text node in order');
  const approvedImagePaths = new Set([...manifest.assets, ...manifest.referencedAssets].map(asset => asset.path));
  assertSafeMarkup(html, approvedImagePaths);
  const abstract = byClass(html, 'abstract');
  const paragraphs = [...abstract.inner.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)];
  assert.ok(paragraphs.length > 0, 'Missing supplied abstract');
  const excerpt = plainText(paragraphs[0][1]);
  const entry = {
    id: approved.id, title: approved.title, author: '莊鈞翔博士', date: approved.date,
    category: '法律', series: 'legal', excerpt,
    sourceUrl: 'https://stt-003.vercel.app' + approved.path,
    sourcePublisher: 'STT Governance｜策略智庫智慧治理', sourceRelation: 'stt', path: approved.path,
    cover: approved.cover, columnArtwork: approved.columnArtwork,
    collectedAt: approved.date.replaceAll('/', '-'), modifiedAt: approved.modifiedAt,
    publicationEdition: EDITION,
    textHash: sha256(html.replace(/<[^>]+>/g, '')), sourceHtmlHash: approved.sourceSha256,
    bodyImageCount: finalCounts.img,
  };
  const document = { ...entry, html, css, toc };
  const rule = {
    sourceSha256: sha256(html), sourceLength: html.length, resultSha256: sha256(html),
    edits: [], removedTocIds: [],
    intro: { title: approved.title, subtitles: [approved.subtitle], subjects: [], editorialNotes: [] },
  };
  const evidence = {
    expectedHtmlSha256: sha256(html), expectedHtmlBytes: Buffer.byteLength(html),
    expectedCssSha256: sha256(css), expectedCssBytes: Buffer.byteLength(css),
    expectedBodyImageCount: finalCounts.img, expectedTocSha256: jsonHash(toc),
    expectedTocCount: toc.length, expectedTextHash: entry.textHash,
    sourceTextTokensSha256: jsonHash(sourceTokens), renderedTextTokensSha256: jsonHash(renderedTokens),
    sourceMarkupCounts: originalCounts, resultMarkupCounts: finalCounts,
  };
  return { entry, document, rule, evidence };
}

export function preparePublication(repositoryRoot = process.cwd()) {
  const manifest = readPublicationPackage(repositoryRoot);
  const results = manifest.articles.map(approved => {
    const raw = fs.readFileSync(path.join(repositoryRoot, PACKAGE_PATH, approved.sourceFile));
    const result = deriveArticle(raw, approved, manifest);
    for (const [key, value] of Object.entries(result.evidence)) assert.deepEqual(approved[key], value, approved.id + ' manifest evidence: ' + key);
    return result;
  });
  return { manifest, results };
}

function writeJson(filename, value) {
  const data = JSON.stringify(value, null, 2) + '\n';
  if (fs.existsSync(filename) && fs.readFileSync(filename, 'utf8') === data) return;
  fs.mkdirSync(path.dirname(filename), { recursive: true });
  fs.writeFileSync(filename + '.publication-tmp', data);
  fs.renameSync(filename + '.publication-tmp', filename);
}

export function importPublication(repositoryRoot = process.cwd(), { checkOnly = false } = {}) {
  // Validate all 36 documents and every original image before changing outputs.
  const { manifest, results } = preparePublication(repositoryRoot);
  if (checkOnly) {
    console.log('Legal Insights package: 36 source documents, ' + manifest.assets.length + ' original images, exact source text, tables, scoped CSS and hash evidence PASS (no output writes).');
    return { manifest, results };
  }
  const indexPath = path.join(repositoryRoot, 'public/data/article-index.json');
  const assetsPath = path.join(repositoryRoot, 'public/data/article-assets.json');
  const rulesPath = path.join(repositoryRoot, 'src/data/articleReadingRules.json');
  const index = readJson(indexPath), assets = readJson(assetsPath), rules = readJson(rulesPath);
  assert.equal(new Set(index.map(item => item.id)).size, index.length, 'Existing duplicate article ID');
  assert.equal(new Set(index.map(item => item.path)).size, index.length, 'Existing duplicate article path');
  assert.equal(new Set(assets.map(item => item.path)).size, assets.length, 'Existing duplicate asset path');
  const indexPositions = new Map(index.map((item, i) => [item.id, i]));
  const assetPositions = new Map(assets.map((item, i) => [item.path, i]));
  for (const result of results) {
    const position = indexPositions.get(result.entry.id);
    const collision = index.find(item => item.path === result.entry.path && item.id !== result.entry.id);
    assert.ok(!collision, 'Canonical URL occupied by unrelated article: ' + result.entry.path);
    if (position === undefined) { indexPositions.set(result.entry.id, index.length); index.push(result.entry); }
    else { assert.equal(index[position].path, result.entry.path, 'Existing canonical URL must be retained'); index[position] = { ...index[position], ...result.entry }; }
    rules[result.entry.id] = result.rule;
  }
  for (const asset of manifest.assets) {
    const position = assetPositions.get(asset.path);
    if (position === undefined) { assetPositions.set(asset.path, assets.length); assets.push(asset); }
    else {
      assert.equal(assets[position].sha256, asset.sha256, 'Existing asset hash collision');
      assert.equal(assets[position].bytes, asset.bytes, 'Existing asset byte collision');
      assets[position] = { ...assets[position], ...asset };
    }
  }
  assert.equal(new Set(index.map(item => item.id)).size, index.length);
  assert.equal(new Set(index.map(item => item.path)).size, index.length);
  // The older build importer re-appends its twelve entries. Keep this edition
  // in source order after unrelated entries so the entire build is repeatable.
  const editionIds = new Set(results.map(result => result.entry.id));
  const finalIndex = index.filter(item => !editionIds.has(item.id)).concat(results.map(result => index[indexPositions.get(result.entry.id)]));
  const editionAssetPaths = new Set(manifest.assets.map(asset => asset.path));
  const finalAssets = assets.filter(asset => !editionAssetPaths.has(asset.path)).concat(manifest.assets.map(asset => assets[assetPositions.get(asset.path)]));
  for (const result of results) writeJson(path.join(repositoryRoot, 'public/data/articles', result.entry.id + '.json'), result.document);
  writeJson(indexPath, finalIndex); writeJson(assetsPath, finalAssets); writeJson(rulesPath, rules);
  console.log('Legal Insights import: 36 current-source articles upserted, ' + manifest.assets.length + ' original assets registered; unrelated articles/assets/rules preserved.');
  return { manifest, results };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  assert.ok(process.argv.slice(2).every(arg => arg === '--check'), 'Supported option: --check');
  importPublication(process.cwd(), { checkOnly: process.argv.includes('--check') });
}
