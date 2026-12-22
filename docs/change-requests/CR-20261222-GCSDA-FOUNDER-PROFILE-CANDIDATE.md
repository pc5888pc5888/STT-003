# GCSDA founder profile candidate — 2026-12-22

Status: reviewable candidate; new narrative and English explanatory translations are not approved final copy. This change does not authorize a formal-branch update, official alias reassignment or production promotion.

## Authority and source

The current instruction authorizes preparation of a bilingual candidate for review after comparison with the newly supplied digital profile. The baseline is `85dc85c30619bd80d233b48a8405cd73bb0d70c5`, which contains the separately authorized original portrait replacement.

Source: owner-supplied `Pasted markdown.md`, read in full. SHA-256: `a8d74b3c536708f9bc75b8c5e7cc20b3cd3d97189178f0cf8097571fdf9d2a5d`. The shared `src/data/founderProfileFacts20261222.json` retains the source identity, six current positions, all course names, completion types and qualifications.

## Candidate scope

Only `/founder-chairman` and `/en/founder-chairman` gain the new professional introduction, six current positions and updated qualification record. The complete existing hero leads remain verbatim. The Chinese founding vision, six governance domains, five selected publications, professional-background disclosure introduction and institutional-boundary text remain verbatim. The existing English founding-vision and institutional-boundary text also remains verbatim.

The page sequence is: existing hero; professional introduction; current positions; founding vision; six governance fields; professional background and complete training record; five selected works; institutional boundary.

English receives substantive parity: professional positioning, six positions, six governance fields, five works, summary figures and all 32 original course names. Chinese course names without a supplied English name remain Chinese. English organization labels and publication descriptions are explanatory translations for review, not claims of official English names or new editions. New association-context narrative is candidate editorial copy, not newly approved institutional policy or a claim of completed partnerships.

GCSDA remains a separate organization with its own brand, membership, bylaws and governance. STT is identified only in the founder's position and institutional relationship. M Media remains an external third party. No STT service funnel or product copy is introduced.

## Counting and qualification boundaries

- 32 Anthropic courses comprise 29 completion badges and 3 completed no-assessment courses.
- Group counts are 3 / 12 / 12 / 5; badge counts are 3 / 11 / 10 / 5.
- 37 is the combined number of professional qualifications and learning items: 32 courses + 1 Google education application qualification + 4 management qualifications. It is not a certification count, and badges are not added twice.
- Google is presented as `Gemini 教育應用資格`, not an expert designation.
- The TÜV Rheinland reference applies only to the associated Cross-Strait Labor Relations and Legal Affairs Management training course. It is not generalized to other courses or presented as a personal TÜV certification.
- The completion record is based on the supplied profile, dated 2026-12-22. No independent badge-platform verification or new credential evidence link is claimed.

The six current positions supersede the previous eight-position display for this candidate. No old position is relabeled as a past role. Existing academic background or historical credentials absent from the new source are not deleted from the underlying author record. The unchanged `authorProfile.json` and Git history preserve that earlier information.

## Presentation and guardrails

The two portrait assets remain byte-for-byte unchanged. No new images, image crops, hero text changes, logo changes, navigation changes, routes, forms, external services or dependencies are introduced. CSS is scoped to the two founder-page wrappers. Native details/summary controls make all course names available without a long initial page; they retain keyboard operation and visible focus.

The former presentation guard for the 21-course number is replaced by a stronger shared-data count guard for 32 / 29 / 3 / 1 / 4 / 37, group membership, distinct completion types, unique course IDs, six positions, Google scope, TÜV scope and the original names of the three no-assessment items. All other pre-existing presentation checks and the complete English, navigator and LINE build gates remain in place. The English service-reference guard remains unchanged: the founder component renders static qualifications and does not call an AI service.

## Validation status

- `VITE_GCSDA_SITE_ORIGIN=https://gcsda-governance.vercel.app npm run build`: PASS. Presentation, English foundation, institutional navigator, LINE webhook, Vite and server bundling all passed.
- `npm run lint` / TypeScript: PASS.
- `git diff --check`: PASS.
- Baseline source comparison: all non-founder Chinese and English source remains unchanged; Chinese founding vision, six-field section, five-publication section and institutional boundary remain verbatim; both hero leads and all existing English vision/boundary paragraphs remain verbatim.
- Original portrait SHA-256 comparison: both assets match the approved originals exactly.
- Static React render checks: each language produces 32 course entries, four categories, six current positions and all three original no-assessment course names; the English page additionally produces six governance fields and five selected works.
- Independent source audit: counts, qualification scope, original names, preserved copy, portrait bytes and unchanged guardrails passed.

Browser review of both founder routes at desktop, tablet and mobile sizes, course-expansion interaction, keyboard focus, actual deployment metadata and final editorial approval remain pending. A successful build is not a declaration of full-site QA or approval to publish. No commit, push, deployment or alias action was performed for this candidate.
