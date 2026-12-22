# GCSDA owner-supplied portrait replacement — 2026-12-22

## Authorization and scope

The owner requested that the four images uploaded in the current conversation replace corresponding existing portraits on the STT and GCSDA websites. This change applies only the two GCSDA matches, using each supplied WebP unchanged. Existing content, institutional identity, routes, forms, navigation, group photographs and build validators are retained.

Base: `gcsda-release-20261005` at `be72ecb312d8b27827ac4f2b84ec3aca448af23e`.

| Existing placement | New source | Published asset |
| --- | --- | --- |
| `/founder-chairman`, `/en/founder-chairman` | `image_158e89c8.webp`, hands in pockets, 1344 × 756 | `/visual-approved/portraits-20261222/gcsda-founder-hands-in-pockets-original.webp` |
| `/`, `/en`, `#institutional-knowledge` | `image_acb06921.webp`, seated pointing, 1472 × 697 | `/visual-approved/portraits-20261222/gcsda-home-pointing-original.webp` |

Previous assets are preserved at their existing paths. New dated paths allow rollback without overwriting historical originals.

## Implementation

- Founder image source, HTML dimensions and CSS ratio use the exact new 16:9 source. The existing image-safe `contain` rendering, left copy area and mobile image-before-copy layout remain.
- Founder fallback registries, runtime metadata and build-generated OG/Person images point to the same new source.
- The shared bilingual home closing uses the new clean original and exact intrinsic dimensions. The previous overlay that hid baked-in lettering is removed because the new source contains no lettering.
- No portrait generation, image recompression, resizing, cropping, face modification or copy rewriting was performed.

## Byte integrity

| Source / published filename | Bytes | SHA-256 |
| --- | ---: | --- |
| `image_158e89c8.webp` / `gcsda-founder-hands-in-pockets-original.webp` | 39994 | `b8ba0550b8fb9e0f8e824cb79ed5c5143233514bc1902b789b426a4dede763d8` |
| `image_acb06921.webp` / `gcsda-home-pointing-original.webp` | 31500 | `c4e74e2cb9ab335842c51368016390f4645af40182c77ad168b50a2e6bd3cbb6` |

## Validation and publication status

- Source-to-published asset byte equality and intrinsic dimensions checked locally.
- Existing `npm run build` gate passed with the verified GCSDA site origin: presentation/profile identity, English foundation, institutional navigator and LINE webhook validators; Vite production build; server bundle. No validator was modified.
- Built founder HTML metadata and both copied output assets were checked against the intended source paths and exact bytes.
- Candidate browser checks and final public URL checks: pending.
- This file records the local change only; it does not claim a commit, deployment, alias update or complete site QA.

GCSDA is published from its dedicated branch under the shared Vercel project. Its deployment must retain the `gcsda-governance.vercel.app` alias; it must not replace the STT production deployment.
