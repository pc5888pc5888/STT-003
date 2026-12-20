import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { EDITION, readPublicationPackage } from './import-legal-insights-20261221.mjs';

const manifest = JSON.parse(await fs.readFile('public/data/article-assets.json', 'utf8'));
// The supplied edition is an explicit local-only whitelist. Verify all of its
// original bytes before any network worker starts; missing or altered supplied
// images must fail rather than be replaced by a URL fetch.
const publication = readPublicationPackage();
assert.equal(publication.edition, EDITION);
assert.equal(publication.assets.length, 52);
const sourceLockedAssets = new Map(publication.assets.map(item => [item.path, item]));
assert.equal(sourceLockedAssets.size, 52);
assert.equal(new Set(manifest.map(item => item.path)).size, manifest.length, 'Duplicate original image path');
const registeredAssets = new Map(manifest.map(item => [item.path, item]));
for (const [assetPath, approved] of sourceLockedAssets) assert.deepEqual(registeredAssets.get(assetPath), approved, 'Source-locked image registration changed: ' + assetPath);
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
const valid = (data, item) => data.length === item.bytes && hash(data) === item.sha256;
let cursor = 0, downloaded = 0, cached = 0;
async function worker() {
  while (cursor < manifest.length) {
    const item = manifest[cursor++];
    const sourceLocked = sourceLockedAssets.has(item.path);
    const originalLocalCover = /^\/article-images\/legal-ai-202612(?:14|18)-(0[1-9]|1[0-2])\.(?:webp|jpeg)$/i.test(item.path);
    if (!sourceLocked && !originalLocalCover && !/^\/article-images\/[a-f0-9]+\.(?:png|jpg|jpeg|webp)$/i.test(item.path)) throw new Error('Invalid image path');
    const target = path.join('public', item.path);
    const existing = await fs.readFile(target).catch(() => null);
    if (existing && valid(existing, item)) { cached++; continue; }
    if (sourceLocked) throw new Error('Source-locked publication image missing or modified: ' + item.path);
    if (originalLocalCover) throw new Error('Original user-uploaded image missing or modified: ' + item.path);
    const url = new URL(item.sourceUrl);
    if (url.protocol !== 'https:' || !['chuyi-mmedia.s3.ap-southeast-1.amazonaws.com', 'stt-003.vercel.app', 'uploads.posu.tw'].includes(url.hostname)) throw new Error('Unexpected original image host');
    let bytes;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
        if (!response.ok) throw new Error(`Original image HTTP ${response.status}`);
        bytes = Buffer.from(await response.arrayBuffer());
        if (!valid(bytes, item)) throw new Error(`Original image hash mismatch: ${item.path}`);
        break;
      } catch (error) { if (attempt === 2) throw error; }
    }
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, bytes);
    downloaded++;
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
console.log(`Article images: ${manifest.length} original files verified (${cached} cached, ${downloaded} fetched).`);
