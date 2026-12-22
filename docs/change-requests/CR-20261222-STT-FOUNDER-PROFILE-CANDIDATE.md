# STT founder profile content candidate — 2026-12-22

Status: proposed content and preview only; pending owner review. This record does not authorize a production branch update or an alias change.

## Scope and source

The owner provided the complete `Pasted markdown.md` and asked for analysis and a plan to adjust the two founder profiles, followed by a request for next steps. The next concrete deliverable is a reviewable website candidate. Baseline: STT main `1defbd4b585a01484ecdf56b9267c19b1721c8ff`.

The new master retains the entire original text. Source SHA-256: `a8d74b3c536708f9bc75b8c5e7cc20b3cd3d97189178f0cf8097571fdf9d2a5d`. The shared facts preserve the six positions, eight expertise areas, four pillars, 32 Anthropic study items, 29 completion badges, three no-assessment items, one Google education credential and four management qualifications. Counts are based on the owner-provided document; no claim of external certificate validation is made.

## Proposed changes

- Scope to `/eric-chuang` and its English, Japanese and Korean counterparts, plus their relevant metadata.
- Keep the existing hero title, full hero lead, image paths, image bytes and hero geometry.
- Organize the Chinese page into overview, positions, expertise, existing research/publications, qualifications, professional presence and engagement.
- Preserve unique source paragraphs in the page or native expandable reading sections. Retain the original master separately for exact source recovery.
- Keep the English-name kicker once on each rendered profile. Consolidate repeated signature blocks and replace the redundant full English-name insertion in the LinkedIn introduction with its existing Chinese name and ERIC CHUANG alias.
- Preserve the eight existing publications and the existing research destination. No publication titles, articles, books or images are rewritten.
- Update the localized profiles from the same facts, retaining original course names. The three study resources without supplied English names retain their Chinese names alongside clearly labeled descriptive translations.
- Render the supplied Markdown links as actual links. Remove four pasted attachment filename residues from the display version only.
- Retain the established STT LINE destination without publishing an unverified `@stt-group` identifier. The source-master text still preserves the original identifier for review.
- No degrees, dates of appointment, badge validation URLs, certificate numbers or claimed qualifications beyond the supplied material are introduced.

## Retained controls

Existing build, image/archive integrity, identity, language, navigation, webhook and interview gates remain in place. No STT validator is relaxed or removed. Preview deployment must use the supported explicit redeploy option if branch build filtering skips this candidate; project settings and production aliases must remain unchanged.

## Review and release

Review all four profile languages and representative desktop/tablet/mobile layouts, native expandable sections, source-backed counts, publications, links, metadata and the unchanged portraits. Record validation separately from owner approval. Production remains on the baseline until the owner approves the concrete candidate.

## Candidate validation

The existing full build and TypeScript checks passed. An independent source audit confirmed all 95 substantive source paragraphs longer than 45 characters, the remaining short statements and all source-backed facts are retained in the Chinese page or expandable reading sections. The eight existing works and all four original portrait files remain unchanged.

The initial preview was reviewed at 1440, 834 and 390 CSS-pixel widths in all four STT profile languages. No horizontal document overflow was observed; course lists contain 32 entries, with 29 completion badges and three no-assessment items. Native biography and course expansion and keyboard activation were checked. This is scoped profile validation, not a claim of complete site-wide QA.

Preview inspection identified that the existing language switcher retains the current URL fragment. Six corresponding section IDs were therefore added to the localized profile sections, with the same fixed-header scroll offset, so switching languages can retain the chosen profile section. This change adds navigation targets only and does not change any prose or order.

Live verification additionally found that each localized shell always resets its route to the top. Its existing scroll callback now resolves only these six allowed fragments on its exact founder-profile route; all other routes, missing targets and unrecognized fragments retain the original top-of-page behavior. No text, navigation labels, form behavior or other page layout is changed by this scoped scroll correction.

## Owner-authorized release and terminology refinement — 2026-12-22

The owner subsequently instructed: 「請依照以上，請修正STT網站和學會網站中，莊博士的介紹」. This authorizes the two profile updates and their formal publication after the existing checks. It supersedes the earlier preview-only status; the historical candidate and validation entries above remain for traceability.

Approved public terminology is 「官方課程完成證明（Course Completion Badges）」 at first introduction, 「課程完成證明」 for the 29 course records and 「專題研修｜已完成」 for the three thematic studies. A single explanatory note states that the three studies do not include quizzes under their course arrangements. Course-level learning outcomes, the Google education application credential and the four management qualifications remain separate. The aggregate is 37 qualifications and learning items, not 37 certifications. English, Japanese and Korean profiles convey the same distinctions.

The original source master, provenance hash, factual course classifications and all course names remain unchanged. Display-only overrides replace the old wording in the qualification summary and its expandable explanatory paragraphs. No badge graphics, badge verification links, new qualifications or independent credential-validation claims are introduced.

Release remains scoped to the already reviewed founder profiles and corresponding language/metadata support. Production update uses the existing main branch with an expected-head lease; the existing site, image bytes, publications, forms, navigation and project build controls are retained. The final revised candidate must pass the existing full build and TypeScript checks, followed by live verification of the formal profile pages.

Revised-candidate validation: `npm run build` and `npm run lint -- --pretty false` passed. Independent rendering checks of all six STT/GCSDA profile editions confirmed the 32 / 29 / 3 classification, one first-use official English term, one no-quiz explanation, no superseded public labels or badge links, all source course names, six current positions, and retained publication lists. The source master remains identical to the supplied document. Live formal-page verification remains a separate release step.

## Additional owner instruction: public newsletter entries — 2026-12-22

The owner requested removal of the `LINE TODAY｜策略智庫電子報` wording and its LIFF newsletter link from the websites, and replacement of `莊鈞翔博士的 LinkedIn` with `LinkedIn STT Governance NEWS｜策略智庫電子報`, retaining the explicitly supplied `https://www.linkedin.com/in/stt-governance/` destination. This extends the content scope to the existing shared public-profile anchors and their publication translations, including site footers and generated article footers. The original article bodies, source records and official STT/GCSDA LINE account links remain unchanged.

The shared LINE TODAY entry is removed. The LinkedIn label and English/Japanese/Korean equivalents are updated together. The Chinese profile's LinkedIn heading and displayed link label follow the same naming through a display mapping; the uploaded raw master remains intact. No new LinkedIn destination or newsletter URL is introduced.

Release uses the existing authenticated GitHub branch integration with Vercel. Project settings, deployment access controls and build-validation gates remain unchanged. The final content revision requires the existing complete build, including article generation and publication-translation checks, and focused rendering checks before the authorized production update; official URLs are then verified separately.

Final local preflight passed after the additional newsletter instruction: the complete build and TypeScript check both exited successfully; archive validation retained 315 documents and 394 original-image records, and all 15 publication translations passed with the revised shared footer. Focused four-language profile/shell rendering confirmed the new LinkedIn label and unchanged destination, no LINE TODAY entry, retained Vocus/Substack and official STT LINE links, and the unchanged 32 / 29 / 3 / 37 profile facts. No validators or release access controls were relaxed.

## Live release verification and scoped contrast correction

The authorized formal release `2e80be4ee2b14968fc37080717893e6d31dc51a0` reached READY and its official domain. All four formal profile languages showed the approved 32 / 29 / 3 / 37 record, the revised LinkedIn names and original URL, no retired LINE TODAY link and correct language/canonical metadata. Language changes retained the selected training section. The mobile profile and course expansion had no horizontal overflow; the mobile footer's existing expandable contact section displayed the new link correctly.

Live mobile inspection identified one concrete contrast defect in the newly added profile engagement button: the shared `.stt-inst-body a` important rule overrode the intended white text, producing `rgb(128, 91, 50)` on `rgb(121, 86, 44)`. The scoped profile-button rule now gives its existing white text matching cascade priority. Only the text-color declaration changes; the button text, destination, background, dimensions, other links and all profile content remain unchanged. The existing full build and a live computed-color/readability check apply to this correction.
