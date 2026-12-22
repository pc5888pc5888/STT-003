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

## Owner-authorized qualification wording — 2026-12-22

The owner subsequently instructed: 「請依照以上，請修正 STT 網站和學會網站中，莊博士的介紹」. This supersedes the earlier candidate-only content status for the requested introduction update. The following approved qualification wording supersedes the prior display terminology; original source data and provenance remain unchanged. Release execution remains with root, and this scoped edit performs no commit, push, deployment or alias operation.

Approved Traditional Chinese summary:

「截至 2026 年 12 月 22 日，莊鈞翔博士已完成 32 門 Anthropic／Claude Academy 人工智慧專業課程與研修，其中 29 項取得官方課程完成證明（Course Completion Badges），另 3 項為已完成之專題研修。另具 Google for Education｜Gemini Certified Educator 教育應用資格，以及四項永續、減碳與法遵管理資格，合計 37 項專業資格與研修。」

The 29 item labels are now `課程完成證明` / `Course completion record`; the three thematic-study labels are `專題研修｜已完成` / `Thematic study | Completed`. Classification summaries use `專題研修` / `thematic studies`. The English summary first expands the record type as `official course completion records (Course Completion Badges)`.

The single explanatory note is:

「課程完成證明記錄課程層級的修習成果；上述三項專題研修依課程安排不設測驗。課程研修、教育應用資格與管理資格，均依各自性質分項呈現。」

The English note states that the three thematic studies do not include quizzes under their course arrangements. Prior no-assessment display labels are no longer used. No badges, badge images, verification links, new claims of personal certification or changes to the 32 / 29 / 3 / 37 totals are introduced.

Only `src/components/GCSDAFounderProfile.tsx` and this CR entry are changed in this wording pass. The existing `scripts/validate-presentation.mjs` is retained byte-for-byte from candidate `e11e65629e93438110a81672668243f11081cf7b`, including all previously approved 32 / 29 / 3 / 37 and source-count gates; no new exact-wording token guards are added. The shared facts, original course names, hero, founding vision, portraits, six positions and publications remain untouched. The full build and deployment are handled by root.

Focused SSR checks passed: static React rendering in both languages confirmed 32 course entries, exactly 29 approved course-completion labels, exactly three approved thematic-study labels, four categories, the full approved summary and one explanatory note. No superseded display labels appeared. SHA-256 comparisons confirmed the shared facts and both page-composition files are unchanged from immediately before this wording pass. `git diff --check` passed. Root reported the full build passed; no deployment was performed in this scoped pass.

## Newsletter and LinkedIn entry update — 2026-12-22

The owner additionally requested removal of the website entry `LINE TODAY｜策略智庫電子報` and its destination `https://liff.line.me/1454987169-1WAXAP3K/v3/user/UZGV6KM4?utm_source=copyshare`, and replacement of the label `莊鈞翔博士的 LinkedIn` with `LinkedIn STT Governance NEWS｜策略智庫電子報` while retaining `https://www.linkedin.com/in/stt-governance/`. Official GCSDA and STT LINE account entries are to be retained. The current candidate reference supplied by root is `dc1ff38ba904047c8830ae8e4cb1b7fbba158fc5`.

The GCSDA working tree was searched throughout `src` and `public`, including ignored/hidden text files, for the exact labels and URLs and broader case-insensitive LinkedIn, LIFF, LINE TODAY and newsletter variants. Both founder-page compositions, their shared profile component and the shared institutional footer were reviewed. No matching website entry, label or target URL exists in this GCSDA implementation; no new entry is added and no frontend source change is needed.

The only broader matches were a generic LinkedIn example in the membership form's public-profile URL placeholder and a generic newsletter sentence in a book-page alert. Neither is the requested entry or destination, and both remain unchanged. The GCSDA official LINE URL `https://line.me/R/ti/p/%40387nbnjs` and the existing STT website link remain unchanged. No article text, official LINE account, source record, image or profile content was modified in this pass.

This pass changes only this CR file. No commit, push, build, deployment or alias action was performed.

## Release preflight

Root completed the existing full GCSDA build with the formal site origin and the TypeScript check successfully. The original presentation validator remains byte-identical to candidate `e11e65629e93438110a81672668243f11081cf7b` and passed again. The revised content at `dc1ff38ba904047c8830ae8e4cb1b7fbba158fc5` built to READY on Vercel and was read in both Chinese and English; the live course record contains 32 items, 29 course completion records and three thematic studies with the approved summary and no horizontal overflow. The additional newsletter instruction changes this record only because no matching GCSDA entry exists. Publication uses the existing `gcsda-release-20261005` branch integration and its independent formal alias; it is not promoted to the STT production target.
