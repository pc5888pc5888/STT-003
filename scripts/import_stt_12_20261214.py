#!/usr/bin/env python3
"""One-time, source-locked addition of 12 STT articles + user-supplied WebP covers.

This changes no existing articles, images, book pages, logos, or other site content.
The import is intentionally strict: unexpected baseline or mismatched hashes aborts.
"""
from pathlib import Path
from hashlib import sha256
import json
import sys
import zipfile

REPO = Path(__file__).resolve().parents[1]
ZIP = REPO / 'stt-legal-ai-12-20261214.zip'
PREFIX = 'legal-ai-20261214-'
BASE_ARTICLES = 279
BASE_ASSETS = 318

def check(condition, explanation):
    if not condition:
        raise SystemExit('STT original-source import rejected: ' + explanation)

def read(path):
    return (REPO / path).read_text(encoding='utf-8')

def sha(data):
    return sha256(data).hexdigest()

def one_replace(text, before, after, label):
    check(text.count(before) == 1, 'unexpected live source for ' + label)
    return text.replace(before, after, 1)

def write_json(obj):
    return (json.dumps(obj, ensure_ascii=False, indent=2) + '\n').encode('utf-8')

check(ZIP.is_file(), 'please upload stt-legal-ai-12-20261214.zip at repository root')
old_index = json.loads(read('public/data/article-index.json'))
old_assets = json.loads(read('public/data/article-assets.json'))
old_rules = json.loads(read('src/data/articleReadingRules.json'))
check(len(old_index) == BASE_ARTICLES, 'the existing article count is no longer 279')
check(len(old_assets) == BASE_ASSETS, 'the existing image count is no longer 318')
check(len(old_rules) == BASE_ARTICLES, 'the existing display-rule count has changed')
check(not any(e['id'].startswith(PREFIX) for e in old_index), 'one or more requested articles are already present')
check(not any(x['path'].startswith('/article-images/'+PREFIX) for x in old_assets), 'one or more requested covers are already present')

with zipfile.ZipFile(ZIP) as z:
    check(z.testzip() is None, 'ZIP CRC check failed')
    new_index=json.loads(z.read('article-index-additions.json'))
    new_assets=json.loads(z.read('article-assets-additions.json'))
    new_rules=json.loads(z.read('article-reading-rules-additions.json'))
    manifest=json.loads(z.read('source-manifest.json'))
    check(len(new_index)==len(new_assets)==len(new_rules)==len(manifest)==12, 'must be exactly twelve entries')
    new_ids={f'{PREFIX}{i:02}' for i in range(1,13)}
    check({e['id'] for e in new_index}==new_ids, 'article IDs differ from original twelve')
    check(set(new_rules)==new_ids, 'reading rules differ from original twelve')
    check({e['path'] for e in new_index}=={f'/columns/articles/{i:06}' for i in range(10,22)}, 'new public URL paths changed')
    check(not {x['path'] for x in old_index}&{x['path'] for x in new_index}, 'conflicts with original public URL')
    check(not {x['id'] for x in old_index}&new_ids, 'conflicts with original article IDs')
    check(not {x['path'] for x in old_assets}&{x['path'] for x in new_assets}, 'conflicts with original images')
    docs={}
    for i in range(1,13):
        aid=f'{PREFIX}{i:02}'
        rel_doc=f'public/data/articles/{aid}.json'
        rel_img=f'public/article-images/{aid}.webp'
        raw_doc=z.read(rel_doc)
        raw_img=z.read(rel_img)
        doc=json.loads(raw_doc)
        entry=new_index[i-1]
        asset=new_assets[i-1]
        source=manifest[i-1]
        rule=new_rules[aid]
        check(doc['id']==entry['id']==source['articleId']==aid, 'article or manifest ID mismatch')
        check(doc['title']==entry['title']==source['title']==rule['intro']['title'], 'article title mismatch')
        check(doc['path']==entry['path']==f'/columns/articles/{i+9:06}', 'article path mismatch')
        check(doc['cover']==entry['cover'], 'cover metadata mismatch')
        check(doc['cover']['src']=='/'+rel_img[len('public/'):], 'cover path mismatch')
        check(doc['sourceRelation']=='stt' and doc['series']=='legal', 'article classification mismatch')
        check(doc['sourcePublisher']=='STT Governance｜策略智庫智慧治理', 'publication attribution mismatch')
        check(doc['sourceUrl']=='https://stt-003.vercel.app'+doc['path'], 'publication URL mismatch')
        check(doc['bodyImageCount']==0, 'source must contain only the separately supplied cover')
        check(sha(doc['html'].encode('utf-8'))==doc['sourceHtmlHash']==rule['sourceSha256']==rule['resultSha256'], 'full-article original-text hash changed')
        check(len(doc['html'].encode('utf-16-le'))//2==rule['sourceLength'], 'display source length mismatch')
        check(rule['edits']==[] and rule['removedTocIds']==[], 'original article must have no editorial alteration')
        check(rule['intro']['editorialNotes']==[], 'unapproved editorial notes')
        check(raw_img[:4]==b'RIFF' and raw_img[8:12]==b'WEBP', 'not an original uploaded WebP cover')
        check(sha(raw_img)==source['imageSha256']==asset['sha256'], 'uploaded cover SHA-256 changed')
        check(len(raw_img)==source['imageBytes']==asset['bytes'], 'uploaded cover byte count changed')
        check(asset['path']==doc['cover']['src'], 'image asset index mismatch')
        for name, content in [(rel_doc,raw_doc),(rel_img,raw_img)]:
            check(not (REPO/name).exists(), 'refusing to overwrite ' + name)
            docs[name]=content

check(set(new_rules).isdisjoint(old_rules), 'overwriting an existing display rule')

validator=read('scripts/validate-article-archive.mjs')
for before, after in [
    ('assert.equal(articles.length, 279);','assert.equal(articles.length, 291);'),
    ('assert.equal(new Set(articles.map(x => x.id)).size, 279);','assert.equal(new Set(articles.map(x => x.id)).size, 291);'),
    ('assert.equal(new Set(articles.map(x => x.path)).size, 279);','assert.equal(new Set(articles.map(x => x.path)).size, 291);'),
    ("assert.equal(articles.filter(x => x.sourceRelation === 'stt').length, 9);", "assert.equal(articles.filter(x => x.sourceRelation === 'stt').length, 21);"),
    ('assert.equal(assets.length, 318);','assert.equal(assets.length, 330);'),
    ('Article archive: 279 documents (270 external + 9 approved STT), 318 original-image hashes', 'Article archive: 291 documents (270 external + 21 STT), 330 original-image hashes'),
]:
    validator=one_replace(validator,before,after,'archive counts')
validator=one_replace(validator,
    "const nativeById = new Map(nativeImport.map(x => [x.id, x]));",
    "const nativeById = new Map(nativeImport.map(x => [x.id, x]));\nconst readingRules = JSON.parse(fs.readFileSync('src/data/articleReadingRules.json', 'utf8'));",
    'archive reading rules')
start=validator.index("  if (article.sourceRelation === 'stt') {")
end=validator.index("  } else {",start)
old_stt=validator[start:end]
check('const approved = nativeById.get(article.id)' in old_stt, 'original STT archive verification changed')
new_stt=(
    "  if (article.sourceRelation === 'stt') {\n"
    "    if (/^legal-ai-20261214-(0[1-9]|1[0-2])$/.test(article.id)) {\n"
    "      const number = 9 + Number(article.id.slice(-2));\n"
    "      assert.equal(article.path, '/columns/articles/' + String(number).padStart(6, '0'));\n"
    "      assert.equal(article.sourcePublisher, 'STT Governance｜策略智庫智慧治理');\n"
    "      assert.equal(article.sourceUrl, 'https://stt-003.vercel.app' + article.path);\n"
    "      assert.equal(article.cover.src, '/article-images/' + article.id + '.webp');\n"
    "      const rule = readingRules[article.id];\n"
    "      assert.ok(rule && rule.intro.title === article.title);\n"
    "      assert.equal(crypto.createHash('sha256').update(article.html).digest('hex'), rule.sourceSha256);\n"
    "      assert.equal(rule.resultSha256, rule.sourceSha256);\n"
    "      assert.equal(article.html.length, rule.sourceLength);\n"
    "      assert.deepEqual(rule.edits, []);\n"
    "      assert.equal(article.bodyImageCount, 0);\n"
    "    } else {\n"
)
old_lines=old_stt.splitlines(keepends=True)
assert old_lines[0].strip()=="if (article.sourceRelation === 'stt') {"
new_stt+=''.join('  '+line for line in old_lines[1:])
new_stt+='    }\n'
validator=validator[:start]+new_stt+validator[end:]

asset_fetch=read('scripts/fetch-article-images.mjs')
asset_fetch=one_replace(asset_fetch,
    "    if (!/^\\/article-images\\/[a-f0-9]+\\.(?:png|jpg|jpeg|webp)$/i.test(item.path)) throw new Error('Invalid image path');",
    "    const originalLocalCover = /^\\/article-images\\/legal-ai-20261214-(0[1-9]|1[0-2])\\.webp$/i.test(item.path);\n    if (!originalLocalCover && !/^\\/article-images\\/[a-f0-9]+\\.(?:png|jpg|jpeg|webp)$/i.test(item.path)) throw new Error('Invalid image path');",
    'file image path policy')
asset_fetch=one_replace(asset_fetch,
    "    const url = new URL(item.sourceUrl);\n    if (url.protocol !== 'https:' || !['chuyi-mmedia.s3.ap-southeast-1.amazonaws.com', 'stt-003.vercel.app', 'uploads.posu.tw'].includes(url.hostname)) throw new Error('Unexpected original image host');\n    const target = path.join('public', item.path);\n    const existing = await fs.readFile(target).catch(() => null);\n    if (existing && valid(existing, item)) { cached++; continue; }",
    "    const target = path.join('public', item.path);\n    const existing = await fs.readFile(target).catch(() => null);\n    if (existing && valid(existing, item)) { cached++; continue; }\n    if (originalLocalCover) throw new Error('Original user-uploaded image missing or modified: ' + item.path);\n    const url = new URL(item.sourceUrl);\n    if (url.protocol !== 'https:' || !['chuyi-mmedia.s3.ap-southeast-1.amazonaws.com', 'stt-003.vercel.app', 'uploads.posu.tw'].includes(url.hostname)) throw new Error('Unexpected original image host');",
    'never replace new upload images')
archive_view=read('src/pages/ArticleArchive.tsx')
archive_view=one_replace(archive_view,
    '  const artwork = COLUMN_ARTWORK[article.series as keyof typeof COLUMN_ARTWORK];',
    "  const artwork = source.id.startsWith('legal-ai-20261214-') ? undefined : COLUMN_ARTWORK[article.series as keyof typeof COLUMN_ARTWORK];",
    'do not add unrelated cover image to newly uploaded articles')

updated={
    'public/data/article-index.json':write_json(old_index+new_index),
    'public/data/article-assets.json':write_json(old_assets+new_assets),
    'src/data/articleReadingRules.json':(json.dumps({**old_rules,**new_rules},ensure_ascii=False,separators=(',',':'))+'\n').encode('utf-8'),
    'scripts/validate-article-archive.mjs':validator.encode('utf-8'),
    'scripts/fetch-article-images.mjs':asset_fetch.encode('utf-8'),
    'src/pages/ArticleArchive.tsx':archive_view.encode('utf-8'),
}
for name,data in docs.items():
    path=REPO/name
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_bytes(data)
for name,data in updated.items():
    (REPO/name).write_bytes(data)
print('VERIFIED AND INSTALLED: 12 original articles + 12 unmodified uploaded WebP images, URLs 000010–000021.')
print('Existing 279 articles, 318 images, 279 source reading rules and all unrelated site settings preserved.')
