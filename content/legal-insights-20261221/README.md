# STT Legal Insights — 2026-12-21 publication source

The publication source is the user-selected **STT_36_new_layout.zip**, without a numeric filename suffix.

- ZIP SHA-256: `c4bda11e5ef9831219307a54998389a11d550eeb96b9aeec6a6fc53416810864`
- ZIP size: 957,162 bytes
- `source/01.html` through `source/36.html` retain the exact bytes of the 36 supplied HTML files.
- `supporting/` retains the three supplied CSV reference tables, with original filenames and hashes recorded in the manifest.
- `manifest.json` records each article's original filename, title, subtitle, original-byte hash, canonical URL, image provenance, original dimensions, source-section text hashes, and deterministic output hashes.

## Mechanical import

From the repository root:

```sh
node scripts/import-legal-insights-20261221.mjs --check
node scripts/import-legal-insights-20261221.mjs
```

The first command validates the complete package without writing article outputs. The second command upserts this edition's documents, index entries, reading rules, and asset records. In the existing build sequence, run this importer immediately after `import-press-20261218.mjs` so the older importer cannot supersede the current edition.

The importer preserves article wording, links, tables, source CSS, cover metadata, research statements, and the complete author module with its copyright. It moves the single supplied title and subtitle into the site's article header, changes the nested `main` element to `div`, resolves every original image to an unchanged local file, and adds heading IDs for the contents navigation. The original top hero is retained as provenance but is replaced in presentation by the separately supplied common poster through `columnArtwork` at the article bottom.

Each article has 11 images in its imported HTML. The 36 distinct news covers and the shared column poster are separate document fields. The latest source uses the original `rel_` related-reading images and the revised six-image clickable service panel. Original image files remain byte-for-byte intact; the importer performs no image generation, cropping, resizing, or recompression.

The first 24 articles retain their existing IDs and canonical URLs. The final 12 use `legal-insights-20261221-25` through `legal-insights-20261221-36`, with canonical URLs `/columns/articles/000034` through `/columns/articles/000045`. Unrelated articles, assets, and rules are retained. Running the importer again produces the same outputs.
