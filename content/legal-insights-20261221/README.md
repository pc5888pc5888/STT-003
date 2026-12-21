# STT Legal Insights — 2026-12-21 publication source

The publication source is the latest user-selected **STT_36_new_layout (1)(1).zip** (including the space before the filename suffix). It supersedes the previously selected `STT_36_new_layout(2).zip`; the previous source bytes and manifest remain in Git history. The latest explicit selection determines the source version, not the number in the filename.

- ZIP SHA-256: `787c6f731ba787e4d72ab0bedbc251f490f9d2beccdb096dbe9d75744ad22f4e`
- ZIP size: 975,447 bytes
- `source/01.html` through `source/36.html` retain the exact bytes of the 36 supplied HTML files.
- `supporting/` retains the three supplied CSV reference tables, with original filenames and hashes recorded in the manifest.
- `manifest.json` records each article's original filename, title, subtitle, original-byte hash, canonical URL, image provenance, original dimensions, source-section text hashes, and deterministic output hashes.
- `referencedAssets` lists the 43 existing historical images selected by this revision's related-reading cards. Each record is an exact copy from the immutable preservation baseline; the original historical source URL and registry record are retained.

## Mechanical import

From the repository root:

```sh
node scripts/import-legal-insights-20261221.mjs --check
node scripts/import-legal-insights-20261221.mjs
```

The first command validates the complete package without writing article outputs. The second command upserts this edition's documents, index entries, reading rules, and asset records. In the existing build sequence, run this importer immediately after `import-press-20261218.mjs` so the older importer cannot supersede the current edition.

The importer preserves article wording, links, tables, source CSS, cover metadata, research statements, and the complete author module with its copyright. It moves the single supplied title and subtitle into the site's article header, changes the nested `main` element to `div`, resolves every original image to an unchanged local file, and adds heading IDs for the contents navigation. The original top hero is retained as provenance but is replaced in presentation by the separately supplied common poster through `columnArtwork` at the article bottom.

Each article has 11 images in its imported HTML. The 36 distinct news covers and the shared column poster are separate document fields. The latest source specifies its related-reading cards with existing `/article-images/` paths and retains the six-image clickable service panel. All 52 edition assets remain unchanged, including the five earlier related-reading images retained for provenance. The 43 historical references reuse existing registry entries, leaving the full asset registry at 394 entries. Original image files remain byte-for-byte intact; the importer performs no image generation, cropping, resizing, or recompression.

Before fetching, the importer validates the 52 supplied edition files and every historical-reference record against the immutable baseline. Existing local historical files are also checked immediately. Clean builds obtain any missing historical images through the existing fetch step, after which the complete archive gate validates all 394 file hashes. Browser verification checks HTTP delivery for the 95 edition and referenced image paths.

The first 24 articles retain their existing IDs and canonical URLs. The final 12 use `legal-insights-20261221-25` through `legal-insights-20261221-36`, with canonical URLs `/columns/articles/000034` through `/columns/articles/000045`. Unrelated articles, assets, and rules are retained. Running the importer again produces the same outputs.
