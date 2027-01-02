import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { EDITION, PACKAGE_PATH, preparePublication, imageDimensions } from './import-legal-insights-20261221.mjs';
import { EDITION as COLUMN_EDITION, prepare as prepareColumn } from './import-legal-column-20261225.mjs';
import { EDITION as COLUMN_EDITION_1228, prepare as prepareColumn1228 } from './import-legal-column-20261228.mjs';
import { EDITION as COLUMN_EDITION_1230, prepare as prepareColumn1230 } from './import-legal-column-20261230.mjs';
import { EDITION as COLUMN_EDITION_0102, prepare as prepareColumn0102 } from './import-legal-column-20270102.mjs';

const sha256 = data => crypto.createHash('sha256').update(data).digest('hex');
const gitBlobSha = data => crypto.createHash('sha1').update(Buffer.from(`blob ${data.length}\0`)).update(data).digest('hex');
// This snapshot is taken from the approved main commit, before publication.
// Changes to the locked source package or preservation baseline require an
// explicit new reviewed snapshot; counts alone cannot waive preservation.
const baselineBytes = fs.readFileSync(PACKAGE_PATH + '/preserved-baseline.json');
assert.equal(sha256(baselineBytes), '4e8ce052d8a906d7b925c13aa4015e5a35c05f166090a705fa84f99d1800cdae', 'Publication preservation baseline changed');
const baseline = JSON.parse(baselineBytes.toString('utf8'));
assert.equal(baseline.schemaVersion, 1);
assert.equal(baseline.baseCommit, '35eb3c338f4398fd6a0180f56f7e548225a3e4d0');
assert.equal(baseline.preservedArticles.length, 279);
assert.equal(baseline.preservedArticles.filter(item => item.indexEntry.sourceRelation === 'stt').length, 9);
assert.equal(baseline.preservedArticles.filter(item => item.indexEntry.sourceRelation !== 'stt').length, 270);
assert.equal(baseline.originalAssets.length, 330);
assert.equal(baseline.legacyGeneratedAssets.length, 12);
assert.deepEqual(baseline.publicationManifest, {
  path: PACKAGE_PATH + '/manifest.json', bytes: 375377,
  sha256: '299fca8737bbe18d7923074ebd104ed68e14f44a2282d8d2456ae71092f6d93f',
}, 'The original reviewed publication snapshot must remain intact');
const publicationManifestBytes = fs.readFileSync(baseline.publicationManifest.path);
// The owner selected STT_36_new_layout (1)(1).zip after the initial publication.
// Pin this explicit superseding manifest while retaining the original baseline.
assert.equal(publicationManifestBytes.length, 392276, 'Current publication manifest byte count changed');
assert.equal(sha256(publicationManifestBytes), '479fb16caa091955ff147ff124542132a629526d66c72d1ea5478185883f5870', 'Current publication manifest changed');
// Re-derive all 36 documents from the exact supplied source bytes. This also
// verifies every source section, approved image, scoped CSS and manifest hash.
const { manifest: publication, results: publicationResults } = preparePublication();
assert.equal(publication.assets.length, 52);
assert.equal(publication.referencedAssets.length, 43);
for (const asset of publication.referencedAssets) {
  assert.deepEqual(asset, baseline.originalAssets.find(item => item.path === asset.path), 'Referenced historical image metadata changed: ' + asset.path);
}
assert.equal(publicationResults.length, 36);
const publicationById = new Map(publicationResults.map(result => [result.entry.id, result]));
assert.equal(publicationById.size, 36);
const preservedById = new Map(baseline.preservedArticles.map(item => [item.id, item]));
assert.equal(preservedById.size, 279);

const allArticles = JSON.parse(fs.readFileSync('public/data/article-index.json', 'utf8'));
const allAssets = JSON.parse(fs.readFileSync('public/data/article-assets.json', 'utf8'));
const COLUMN_EDITIONS = [COLUMN_EDITION, COLUMN_EDITION_1228, COLUMN_EDITION_1230, COLUMN_EDITION_0102];
// The 2026-12-25, 2026-12-28, 2026-12-30 and 2027-01-02 column editions are verified separately below; the checks that
// follow keep guarding every earlier article and image exactly as before.
const articles = allArticles.filter(x => !COLUMN_EDITIONS.includes(x.publicationEdition));
const assets = allAssets.filter(x => !COLUMN_EDITIONS.includes(x.publicationEdition));
const legacy = JSON.parse(fs.readFileSync('public/data/mmedia-catalog.json', 'utf8'));
const nativeImport = JSON.parse(fs.readFileSync('content/financial-governance-20261122/manifest.json', 'utf8'));
assert.equal(nativeImport.length, 9);
assert.deepEqual(nativeImport.map(x => x.id), Array.from({ length: 9 }, (_, i) => `financial-governance-${String(i + 1).padStart(2, '0')}`));
const nativeById = new Map(nativeImport.map(x => [x.id, x]));
const readingRules = JSON.parse(fs.readFileSync('src/data/articleReadingRules.json', 'utf8'));
assert.equal(articles.length, 315);
assert.equal(new Set(articles.map(x => x.id)).size, 315);
assert.equal(new Set(articles.map(x => x.path)).size, 315);
assert.equal(articles.filter(x => x.sourceRelation === 'stt').length, 45);
assert.equal(articles.filter(x => x.sourceRelation !== 'stt').length, 270);
assert.equal(articles.filter(x => x.publicationEdition === EDITION).length, 36);
assert.deepEqual(articles.map(item => item.id).sort(), [...preservedById.keys(), ...publicationById.keys()].sort(), 'Unexpected article addition or removal');
assert.deepEqual(articles.filter(item => !publicationById.has(item.id)), baseline.preservedArticles.map(item => item.indexEntry), 'Unrelated article index entries or order changed');

const expectedAssets = new Map(baseline.originalAssets.map(item => [item.path, item]));
assert.equal(expectedAssets.size, 330);
// The existing build imports these twelve original images before this edition.
// Anchor their bytes to the main-branch Git blobs, then derive the exact asset
// records using those bytes, rather than accepting an unverified extra count.
for (const [i, item] of baseline.legacyGeneratedAssets.entries()) {
  const number = String(i + 1).padStart(2, '0');
  const extension = i < 10 ? 'jpeg' : 'webp';
  assert.equal(item.number, number);
  assert.equal(item.sourceFile, 'public/stt-press-20261218/images/' + number + '.' + extension);
  assert.equal(item.path, '/article-images/legal-ai-20261218-' + number + '.' + extension);
  assert.equal(item.sourceUrl, 'https://stt-003.vercel.app/stt-press-20261218/images/' + number + '.' + extension);
  const source = fs.readFileSync(item.sourceFile);
  assert.equal(source.length, item.sourceBytes, 'Legacy source image byte count: ' + item.sourceFile);
  assert.equal(gitBlobSha(source), item.sourceGitBlobSha, 'Legacy source image differs from approved main: ' + item.sourceFile);
  const [width, height] = imageDimensions(source);
  assert.ok(!expectedAssets.has(item.path), 'Duplicate legacy asset path');
  expectedAssets.set(item.path, { path: item.path, sha256: sha256(source), bytes: source.length, width, height, sourceUrl: item.sourceUrl });
}
assert.equal(expectedAssets.size, 342);
for (const item of publication.assets) {
  assert.ok(!expectedAssets.has(item.path), 'Publication asset must not replace a historical asset: ' + item.path);
  expectedAssets.set(item.path, item);
}
assert.equal(expectedAssets.size, 394);
assert.equal(assets.length, 394);
const assetPaths = new Set(assets.map(x => x.path));
assert.equal(assetPaths.size, 394);
assert.deepEqual([...assetPaths].sort(), [...expectedAssets.keys()].sort(), 'Unexpected image addition or removal');
for (const asset of assets) {
  assert.deepEqual(asset, expectedAssets.get(asset.path), 'Original asset metadata changed: ' + asset.path);
  const data = fs.readFileSync('public' + asset.path);
  assert.equal(data.length, asset.bytes);
  assert.equal(crypto.createHash('sha256').update(data).digest('hex'), asset.sha256);
}
const files = fs.readdirSync('public/data/articles').filter(x => x.endsWith('.json') && !COLUMN_EDITIONS.some(edition => x.startsWith(edition)));
assert.equal(files.length, articles.length);
for (const entry of articles) {
  const filename = `public/data/articles/${entry.id}.json`;
  const documentBytes = fs.readFileSync(filename);
  const preserved = preservedById.get(entry.id);
  if (preserved) {
    assert.equal(preserved.documentPath, filename);
    assert.equal(documentBytes.length, preserved.documentBytes, 'Unrelated article byte count changed: ' + entry.id);
    assert.equal(gitBlobSha(documentBytes), preserved.documentGitBlobSha, 'Unrelated article bytes changed: ' + entry.id);
    assert.deepEqual(entry, preserved.indexEntry, 'Unrelated article metadata changed: ' + entry.id);
  }
  const article = JSON.parse(documentBytes.toString('utf8'));
  assert.equal(article.id, entry.id);
  assert.equal(article.title, entry.title);
  assert.equal(article.path, entry.path);
  const currentPublication = publicationById.get(entry.id);
  if (currentPublication) {
    assert.equal(article.publicationEdition, EDITION);
    assert.deepEqual(entry, currentPublication.entry, 'Publication index differs from exact source derivation: ' + entry.id);
    assert.deepEqual(article, currentPublication.document, 'Publication document differs from exact source derivation: ' + entry.id);
    assert.deepEqual(readingRules[entry.id], currentPublication.rule, 'Publication reading rules differ from exact source derivation: ' + entry.id);
    assert.ok(assetPaths.has(article.columnArtwork.src), article.columnArtwork.src);
  } else if (article.sourceRelation === 'stt') {
    if (/^legal-ai-202612(?:14|18)-(0[1-9]|1[0-2])$/.test(article.id)) {
      const number = (article.id.includes('20261218') ? 21 : 9) + Number(article.id.slice(-2));
      assert.equal(article.path, '/columns/articles/' + String(number).padStart(6, '0'));
      assert.equal(article.sourcePublisher, 'STT Governance｜策略智庫智慧治理');
      assert.equal(article.sourceUrl, 'https://stt-003.vercel.app' + article.path);
      assert.ok(['.webp', '.jpeg'].some(ext => article.cover.src === '/article-images/' + article.id + ext));
      const rule = readingRules[article.id];
      assert.ok(rule && rule.intro.title === article.title);
      assert.equal(crypto.createHash('sha256').update(article.html).digest('hex'), rule.sourceSha256);
      assert.equal(rule.resultSha256, rule.sourceSha256);
      assert.equal(article.html.length, rule.sourceLength);
      assert.deepEqual(rule.edits, []);
      assert.equal(article.bodyImageCount, 0);
    } else {
      const approved = nativeById.get(article.id);
      assert.ok(approved, `Unregistered STT article: ${article.id}`);
      const canonicalPath = '/columns/articles/' + approved.number.padStart(6, '0');
      assert.equal(article.path, canonicalPath);
      assert.equal(approved.path, canonicalPath);
      assert.equal(article.sourcePublisher, 'STT Governance｜策略智庫智慧治理');
      assert.equal(article.sourceUrl, 'https://stt-003.vercel.app' + article.path);
      assert.equal(article.title, approved.title);
      assert.equal(article.cover.src, approved.imagePath);
      assert.equal(article.cover.width, approved.width);
      assert.equal(article.cover.height, approved.height);
      assert.equal(crypto.createHash('sha256').update(article.html).digest('hex'), approved.readingHtmlSha256);
      const source = fs.readFileSync('content/financial-governance-20261122/' + approved.sourceFile);
      assert.equal(source.length, approved.sourceBytes);
      assert.equal(crypto.createHash('sha256').update(source).digest('hex'), approved.sourceSha256);
      assert.equal(article.sourceHtmlHash, approved.sourceSha256);
      const originalImage = fs.readFileSync('public' + approved.imagePath);
      assert.equal(originalImage.length, approved.imageBytes);
      assert.equal(crypto.createHash('sha256').update(originalImage).digest('hex'), approved.imageSha256);
    }
  } else {
    assert.equal(article.path, '/columns/articles/' + entry.id);
    assert.equal(new URL(article.sourceUrl).hostname, '94m.com.tw');
  }
  assert.ok(assetPaths.has(article.cover.src), article.cover.src);
  assert.ok(article.html.length > 500 && article.textHash);
  assert.ok(!/<(?:script|iframe|object|embed|meta|title|main|h1)\b/i.test(article.html));
  assert.ok(!/\son\w+\s*=|javascript:/i.test(article.html));
  assert.equal(new Set(article.toc.map(x => x.id)).size, article.toc.length);
  for (const match of article.html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) assert.ok(assetPaths.has(match[1]), match[1]);
  assert.equal([...article.html.matchAll(/<img\b/g)].length, article.bodyImageCount);
}
assert.ok(legacy.articles.some(x => x.id === 'mmedia-cee607'), 'Preserve legacy exception');
console.log('Article archive: 315 documents (270 external + 9 financial + 36 current-source), 394 exact original-image records and hashes, 279 untouched documents/index entries, source provenance, safe markup, reading rules, IDs and legacy preservation PASS');

const columns = [[prepareColumn(), 12], [prepareColumn1228(), 36], [prepareColumn1230(), 4], [prepareColumn0102(), 13]];
assert.equal(allArticles.length, articles.length + 65);
assert.equal(new Set(allArticles.map(x => x.path)).size, allArticles.length);
assert.equal(allAssets.length, assets.length + 66);
for (const [column, count] of columns) {
  assert.equal(column.results.length, count);
  for (const coverAsset of [...(column.manifest.sharedAssets || []), ...column.manifest.articles.map(x => x.coverAsset)]) {
    assert.deepEqual(allAssets.find(x => x.path === coverAsset.path), coverAsset);
    const data = fs.readFileSync('public' + coverAsset.path);
    assert.equal(data.length, coverAsset.bytes);
    assert.equal(sha256(data), coverAsset.sha256);
  }
  for (const { entry, document, rule } of column.results) {
    assert.deepEqual(allArticles.find(x => x.id === entry.id), entry);
    assert.deepEqual(JSON.parse(fs.readFileSync(`public/data/articles/${entry.id}.json`, 'utf8')), document);
    assert.deepEqual(readingRules[entry.id], rule);
  }
  console.log(`Legal column ${column.manifest.edition}: ${count} documents, covers and reading rules PASS`);
}
